'use strict';
import * as fs from 'fs';

const SWITCH_INFO_TTL = 300;
const LINK_SPEED_LABELS = ['禁用', '离线', '10M', '100M', '1000M', '500M', '10G', '2.5G', '5G'];

function run_cmd(cmd) {
	try {
		let p = fs.popen(cmd, 'r');
		if (!p)
			return '';
		let out = p.read('all') ?? '';
		p.close();
		return out;
	} catch (e) {
		return '';
	}
}

function parse_json(s) {
	try {
		return json(s);
	} catch (e) {
		return null;
	}
}

function hex_to_num(v) {
	if (type(v) == 'int' || type(v) == 'double')
		return v;
	if (type(v) != 'string' || !length(v))
		return null;
	let s = lc(trim(v));
	if (substr(s, 0, 2) == '0x')
		s = substr(s, 2);
	if (!match(s, /^[0-9a-f]+$/))
		return null;
	let acc = 0.0;
	for (let i = 0; i < length(s); i++) {
		let c = ord(s, i);
		let d = (c >= 48 && c <= 57) ? (c - 48) : (c - 87);
		acc = acc * 16.0 + d;
	}
	return acc;
}

function read_mem_resident() {
	let raw = fs.readfile('/proc/meminfo');
	if (!raw)
		return null;
	let anon = null, slab = null;
	for (let line in split(raw, '\n')) {
		let m1 = match(line, /^AnonPages:\s+(\d+)\s+kB/);
		if (m1)
			anon = +m1[1];
		let m2 = match(line, /^Slab:\s+(\d+)\s+kB/);
		if (m2)
			slab = +m2[1];
	}
	if (anon == null && slab == null)
		return null;
	return {
		anon_kb: anon ?? 0,
		slab_kb: slab ?? 0,
		resident_kb: (anon ?? 0) + (slab ?? 0)
	};
}

function state_label(st) {
	if (st == 2) return 'MASTER';
	if (st == 1) return 'BACKUP';
	if (st == 3) return 'FAULT';
	if (st == 0) return 'INIT';
	return 'UNKNOWN';
}

export function read_keepalived() {
	let mem = read_mem_resident();
	let raw = fs.readfile('/tmp/keepalived.json');
	let instances = [];
	if (raw) {
		let parsed = parse_json(raw);
		if (type(parsed) == 'array') {
			for (let item in parsed) {
				let d = item?.data;
				if (type(d) != 'object')
					continue;
				let vips = [];
				for (let v in (d.vips ?? [])) {
					if (type(v) == 'string') {
						let m = match(v, /^(\d+\.\d+\.\d+\.\d+(\/\d+)?)/);
						push(vips, m ? m[1] : v);
					}
				}
				let st = d.state;
				push(instances, {
					iname: d.iname ?? 'VRRP',
					state: st,
					state_name: state_label(st),
					vrid: d.vrid,
					base_priority: d.base_priority,
					effective_priority: d.effective_priority,
					vipset: !!d.vipset,
					vips,
					last_transition: d.last_transition,
					advert_rcvd: item?.stats?.advert_rcvd ?? 0,
					advert_sent: item?.stats?.advert_sent ?? 0,
					become_master: item?.stats?.become_master ?? 0
				});
			}
		}
	}
	if (!length(instances) && fs.access('/var/run/keepalived.pid')) {
		let br_out = run_cmd('ip -4 -o addr show dev br-lan 2>/dev/null');
		let has_vip = index(br_out, '192.168.1.1/') >= 0;
		push(instances, {
			iname: 'VI_LAN',
			state: has_vip ? 2 : 1,
			state_name: has_vip ? 'MASTER' : 'BACKUP',
			vrid: 51,
			base_priority: null,
			effective_priority: null,
			vipset: has_vip,
			vips: has_vip ? ['192.168.1.1/24'] : [],
			last_transition: null,
			advert_rcvd: 0,
			advert_sent: 0,
			become_master: 0
		});
	}
	if (!length(instances) && !mem)
		return null;
	return {
		running: length(instances) > 0,
		instances,
		memory: mem
	};
};

function s16_val(raw) {
	let n = +raw;
	if (n != n)
		return null;
	return (int(n) & 0x8000) ? (n - 0x10000) : n;
}

function approx_log10(x) {
	if (x <= 0.0)
		return null;
	let k = 0.0;
	let v = x * 1.0;
	while (v >= 10.0) { v /= 10.0; k += 1.0; }
	while (v < 1.0) { v *= 10.0; k -= 1.0; }
	let z = v / 3.1622776601683795;
	let u = (z - 1.0) / (z + 1.0);
	let u2 = u * u;
	let term = u;
	let ln_z = 0.0;
	for (let i = 1; i <= 13; i += 2) {
		ln_z += term / i;
		term *= u2;
	}
	ln_z *= 2.0;
	return k + 0.5 + ln_z / 2.302585092994046;
}

function dbm_from_raw(raw) {
	let n = +raw;
	if (n != n || n <= 0)
		return null;
	let l10 = approx_log10(n * 0.0001);
	if (l10 == null)
		return null;
	let dbm = 10.0 * l10;
	return int(dbm * 100.0 + (dbm >= 0 ? 0.5 : -0.5)) / 100.0;
}

export function read_pon_optical() {
	let raw = fs.readfile('/sys/kernel/debug/rtl9617c-pon/optical');
	if (!raw)
		return null;
	let vals = {};
	for (let tok in split(trim(raw), /\s+/)) {
		let m = match(tok, /^([a-zA-Z0-9_]+)=([^\s]+)$/);
		if (m)
			vals[m[1]] = m[2];
	}
	let t_raw = vals.temperature_raw != null ? s16_val(vals.temperature_raw) : null;
	let v_raw = vals.voltage_raw != null ? +vals.voltage_raw : null;
	let b_raw = vals.bias_raw != null ? +vals.bias_raw : null;
	return {
		temp_c: t_raw != null ? int((t_raw / 256.0) * 10.0 + 0.5) / 10.0 : null,
		voltage_v: (v_raw != null && v_raw > 0) ? int((v_raw * 0.0001) * 1000.0 + 0.5) / 1000.0 : null,
		bias_ma: (b_raw != null && b_raw > 0) ? int((b_raw * 0.002) * 100.0 + 0.5) / 100.0 : null,
		tx_dbm: dbm_from_raw(vals.tx_power_raw),
		rx_dbm: dbm_from_raw(vals.rx_power_raw),
		rx_los: vals.rx_los == '1'
	};
};

export function read_pon(ubus_call) {
	let opt = read_pon_optical();
	if (fs.access('/usr/sbin/pon-status', 'x')) {
		let raw = run_cmd('/usr/sbin/pon-status 2>/dev/null');
		let d = parse_json(raw);
		if (type(d) == 'object' && (d.mode || d.summary)) {
			return {
				mode: d.mode ?? null,
				ploam_state: d.summary?.ploam_state ?? null,
				onu_id: d.summary?.onu_id ?? null,
				omcc: d.summary?.omcc ?? null,
				link_up: !!d.summary?.pon_omci_link_up,
				olt_vendor: d.itu?.omci?.olt_vendor ?? null,
				omci_rx: d.summary?.omci_rx ?? null,
				omci_tx: d.summary?.omci_tx ?? null,
				optical: opt
			};
		}
	}
	if (ubus_call) {
		let st = ubus_call('luci.rtl9617c-pon', 'status');
		if (type(st) == 'object' && st.activation) {
			return {
				mode: 'pon',
				ploam_state: st.activation?.omcc == '1' ? 'O5' : null,
				onu_id: st.activation?.omcc_onu_id ? +st.activation.omcc_onu_id : null,
				omcc: st.activation?.omcc ? +st.activation.omcc : null,
				link_up: st.activation?.omcc == '1',
				olt_vendor: st.omci?.olt_vendor ?? null,
				omci_rx: st.omci?.rx != null ? +st.omci.rx : null,
				omci_tx: st.omci?.tx != null ? +st.omci.tx : null,
				optical: opt
			};
		}
	}
	return opt ? { mode: 'pon', ploam_state: null, onu_id: null, omcc: null, link_up: !opt.rx_los, olt_vendor: null, omci_rx: null, omci_tx: null, optical: opt } : null;
};

export function read_mwan3(ubus_call) {
	if (!ubus_call)
		return null;
	let st = ubus_call('mwan3', 'status');
	if (type(st) != 'object' || type(st.interfaces) != 'object')
		return null;
	let ifaces = [];
	for (let name, info in st.interfaces) {
		if (type(info) != 'object')
			continue;
		let tracks = info.track_ip ?? [];
		let track_up = 0;
		for (let t in tracks) {
			if (t?.status == 'up')
				track_up++;
		}
		push(ifaces, {
			name,
			status: info.status ?? 'unknown',
			up: !!info.up,
			running: !!info.running,
			tracking: info.tracking ?? null,
			online: info.online ?? 0,
			uptime: info.uptime ?? 0,
			score: info.score ?? null,
			lost: info.lost ?? 0,
			track_up,
			track_total: length(tracks)
		});
	}
	let policies = {};
	if (type(st.policies) == 'object') {
		for (let pname, plist in st.policies) {
			if (type(plist) == 'array') {
				let members = [];
				for (let m in plist) {
					if (m?.interface)
						push(members, { interface: m.interface, percent: m.percent ?? 0 });
				}
				policies[pname] = members;
			}
		}
	}
	return { interfaces: ifaces, policies };
};

export function get_local_ips(wan_info) {
	let ips = {};
	for (let item in (wan_info?.dump_list ?? [])) {
		for (let a in (item?.['ipv4-address'] ?? [])) {
			if (type(a?.address) == 'string')
				ips[a.address] = true;
		}
	}
	return ips;
};

function read_num_file(path) {
	let v = fs.readfile(path);
	return v == null ? null : +trim(v);
}

function format_link_speed(mbps, up) {
	if (!up)
		return '未连接';
	if (mbps == null || mbps <= 0)
		return '已连接';
	if (mbps >= 10000)
		return (mbps / 1000) + 'G';
	if (mbps == 2500)
		return '2.5G';
	if (mbps == 5000)
		return '5G';
	return mbps + 'M';
}

export function read_local_ports(pon) {
	let ports = [];
	if (fs.access('/sys/class/net/pon0/operstate')) {
		let op = lc(trim(fs.readfile('/sys/class/net/pon0/operstate') ?? ''));
		let up = (op == 'up') || !!(pon?.link_up);
		let pmode = pon?.mode ? uc(pon.mode) : 'PON';
		let pstate = pon?.ploam_state ? (' ' + pon.ploam_state) : '';
		push(ports, {
			name: 'pon0',
			label: 'PON 光口',
			type: 'pon',
			up,
			speed_label: up ? (pmode + pstate) : '未注册',
			rx_bytes: read_num_file('/sys/class/net/pon0/statistics/rx_bytes'),
			tx_bytes: read_num_file('/sys/class/net/pon0/statistics/tx_bytes')
		});
	}
	let lan_devs = [];
	for (let p in (fs.glob('/sys/class/net/lan*') ?? [])) {
		let b = replace(p, /^.*\//, '');
		if (match(b, /^lan[0-9]+$/))
			push(lan_devs, b);
	}
	sort(lan_devs);
	for (let dev in lan_devs) {
		let op = lc(trim(fs.readfile('/sys/class/net/' + dev + '/operstate') ?? ''));
		let up = (op == 'up');
		let spd = read_num_file('/sys/class/net/' + dev + '/speed');
		push(ports, {
			name: dev,
			label: uc(dev),
			type: 'rj45',
			up,
			speed_label: format_link_speed(spd, up),
			rx_bytes: read_num_file('/sys/class/net/' + dev + '/statistics/rx_bytes'),
			tx_bytes: read_num_file('/sys/class/net/' + dev + '/statistics/tx_bytes')
		});
	}
	return ports;
};

function attach_port_rates(ports, prev_ports, dt) {
	if (type(ports) != 'array')
		return [];
	let prev_map = {};
	for (let pp in (prev_ports ?? [])) {
		if (pp?.name)
			prev_map[pp.name] = pp;
	}
	let out = [];
	for (let p in ports) {
		let prev = prev_map[p.name];
		let rx_bps = null, tx_bps = null;
		if (dt > 0 && dt <= 60 && prev) {
			if (p.rx_bytes != null && prev.rx_bytes != null && p.rx_bytes >= prev.rx_bytes)
				rx_bps = ((p.rx_bytes - prev.rx_bytes) * 8.0) / dt;
			if (p.tx_bytes != null && prev.tx_bytes != null && p.tx_bytes >= prev.tx_bytes)
				tx_bps = ((p.tx_bytes - prev.tx_bytes) * 8.0) / dt;
		}
		push(out, {
			name: p.name,
			label: p.label,
			type: p.type,
			up: p.up,
			speed_label: p.speed_label,
			rx_bytes: p.rx_bytes,
			tx_bytes: p.tx_bytes,
			rx_bps,
			tx_bps
		});
	}
	return out;
}

function fetch_json(full_url) {
	let cmd = 'uclient-fetch -q -T 2 -O - ' + full_url + ' 2>/dev/null';
	let raw = run_cmd(cmd);
	let parsed = parse_json(raw);
	if (parsed != null)
		return parsed;
	raw = run_cmd('curl -fsS --max-time 2 ' + full_url + ' 2>/dev/null || wget -q -T 2 -O - ' + full_url + ' 2>/dev/null');
	return parse_json(raw);
}

export function probe_ha_peers(peers_raw, local_ips, prev_peers, now, local_self) {
	if (type(peers_raw) != 'string' || !length(trim(peers_raw)))
		return [];
	let prev_map = {};
	for (let pp in (prev_peers ?? [])) {
		if (pp?.ip)
			prev_map[pp.ip] = pp;
	}
	let out = [];
	let seen = {};
	for (let tok in split(trim(peers_raw), /[ \t\r\n,]+/)) {
		if (!match(tok, /^\d{1,3}(\.\d{1,3}){3}$/) || seen[tok])
			continue;
		seen[tok] = true;
		let prev = prev_map[tok];
		let dt = (now && prev?.updated && now > prev.updated) ? (now - prev.updated) : 0;
		if (local_ips?.[tok]) {
			let lports = attach_port_rates(local_self?.ports ?? [], prev?.ports, dt);
			push(out, {
				ip: tok,
				is_self: true,
				online: true,
				rtt_ms: 0,
				updated: now ?? time(),
				hostname: local_self?.hostname ?? null,
				uptime: local_self?.uptime ?? null,
				ha: local_self?.ha ?? null,
				memory: local_self?.memory ?? null,
				pon: local_self?.pon ?? null,
				ports: lports
			});
			continue;
		}
		let raw = run_cmd('ping -c 1 -W 1 ' + tok + ' 2>/dev/null');
		let m = match(raw, /time=([0-9.]+)\s*ms/);
		let ok = (index(raw, '1 packets received') >= 0 || index(raw, '1 received') >= 0 || m != null);
		let peer_info = ok ? fetch_json('http://' + tok + '/cgi-bin/maofan-peer') : null;
		let rports = type(peer_info?.ports) == 'array'
			? attach_port_rates(peer_info.ports, prev?.ports, dt)
			: (prev?.ports ?? []);
		push(out, {
			ip: tok,
			is_self: false,
			online: ok,
			rtt_ms: m ? (+m[1]) : null,
			updated: now ?? time(),
			hostname: peer_info?.hostname ?? prev?.hostname ?? null,
			uptime: peer_info?.uptime ?? prev?.uptime ?? null,
			ha: peer_info?.ha ?? prev?.ha ?? null,
			memory: peer_info?.memory ?? prev?.memory ?? null,
			pon: peer_info?.pon ?? prev?.pon ?? null,
			ports: rports
		});
	}
	return out;
};

function hex_to_int(v) {
	let n = hex_to_num(v);
	return n == null ? null : int(n);
}

function read_ip_neigh_macs() {
	let mac_to_ip = {};
	let stale_mac = {};
	let raw = run_cmd('ip neigh show dev br-lan 2>/dev/null');
	for (let line in split(raw, '\n')) {
		let m = match(line, /^(\d+\.\d+\.\d+\.\d+)\s+lladdr\s+([0-9a-fA-F:]{17})\s+(\S+)/);
		if (m && m[3] != 'FAILED') {
			let mac = lc(m[2]);
			let ip = m[1];
			let is_stale = (m[3] == 'STALE');
			if (!mac_to_ip[mac] || (!is_stale && stale_mac[mac])) {
				mac_to_ip[mac] = ip;
				stale_mac[mac] = is_stale;
			}
		}
	}
	let leases = fs.readfile('/tmp/dhcp.leases');
	if (leases) {
		for (let line in split(leases, '\n')) {
			let f = split(trim(line), /\s+/);
			if (length(f) >= 3 && length(f[1]) == 17) {
				let mac = lc(f[1]);
				if (!mac_to_ip[mac])
					mac_to_ip[mac] = f[2];
			}
		}
	}
	for (let dev in ['br-lan', 'lan1']) {
		let lmac = lc(trim(fs.readfile('/sys/class/net/' + dev + '/address') ?? ''));
		if (length(lmac) == 17 && !mac_to_ip[lmac]) {
			let br = run_cmd('ip -4 -o addr show dev br-lan 2>/dev/null');
			let m = match(br, /inet\s+(\d+\.\d+\.\d+\.\d+)\//);
			if (m) mac_to_ip[lmac] = m[1];
		}
	}
	return mac_to_ip;
}

export function read_qos_device_aliases(cfg) {
	let by_mac = {};
	let by_ip = {};
	try {
		let cur = cfg;
		if (!cur) {
			let uci_mod = require('uci');
			cur = uci_mod ? uci_mod.cursor() : null;
		}
		if (cur) {
			cur.load('rtl9617c_qos_v2');
			for (let sec in ['host', 'audit_device']) {
				cur.foreach('rtl9617c_qos_v2', sec, (s) => {
					let nm = trim('' + (s?.name ?? ''));
					if (!length(nm))
						return;
					let mac = lc(trim('' + (s?.mac ?? '')));
					let ip = trim('' + (s?.ip ?? ''));
					if (length(mac) == 17)
						by_mac[mac] = nm;
					if (length(ip))
						by_ip[ip] = nm;
				});
			}
		}
	} catch (e) {}
	return { by_mac, by_ip };
}

function read_lan_ap_meta() {
	let ap_by_mac = {};
	let host_by_mac = {};
	let alias_by_mac = read_qos_device_aliases(null).by_mac;
	try {
		let uci_mod = require('uci');
		let cur = uci_mod ? uci_mod.cursor() : null;
		if (cur) {
			cur.load('dhcp');
			cur.foreach('dhcp', 'host', (s) => {
				let mac = lc(trim('' + (s?.mac ?? '')));
				if (length(mac) == 17) {
					host_by_mac[mac] = {
						name: trim('' + (s?.name ?? '')),
						static_ip: trim('' + (s?.ip ?? ''))
					};
				}
			});
		}
	} catch (e) {}

	let all_macs = {};
	for (let k in keys(host_by_mac)) all_macs[k] = true;
	for (let k in keys(alias_by_mac)) all_macs[k] = true;
	for (let mac in keys(all_macs)) {
		let h = host_by_mac[mac];
		let aname = alias_by_mac[mac] ?? '';
		let hname = lc(h?.name ?? '');
		let is_ap = (substr(hname, 0, 3) == 'ap-') ||
			!!match(aname, /(主卧|客厅|书房|次卧|二楼|三楼|楼上|楼下|走廊)\s*AP/);
		if (!is_ap)
			continue;
		let label = length(aname) ? aname :
			(hname == 'ap-master-bedroom' ? '主卧 AP' :
			(hname == 'ap-livingroom' ? '客厅 AP' : (h?.name || '无线 AP')));
		ap_by_mac[mac] = {
			mac,
			name: label,
			hostname: length(h?.name ?? '') ? h.name : null,
			static_ip: length(h?.static_ip ?? '') ? h.static_ip : null
		};
	}
	return ap_by_mac;
}

function fetch_switch_l2(url, log_to_phys, mac_to_ip) {
	let by_port = {};
	let seen_idx = {};
	let idx = 0;
	for (let page = 0; page < 10; page++) {
		let batch = fetch_json(url + '/l2.json?idx=' + idx);
		if (type(batch) != 'array' || !length(batch))
			break;
		let dup = false;
		let last_idx = idx;
		for (let e in batch) {
			let eidx = hex_to_int(e?.idx);
			if (eidx == null)
				continue;
			last_idx = eidx;
			if (seen_idx['' + eidx]) {
				dup = true;
				continue;
			}
			seen_idx['' + eidx] = true;
			let pnum = log_to_phys['' + e.port] ?? e.port;
			if (pnum == 9)
				continue;
			let key = '' + pnum;
			if (!by_port[key])
				by_port[key] = { macs: {}, ips: {} };
			let mac = lc('' + (e.mac ?? ''));
			if (length(mac) == 17) {
				by_port[key].macs[mac] = true;
				let ip = mac_to_ip[mac];
				if (ip)
					by_port[key].ips[ip] = true;
			}
		}
		if (dup)
			break;
		idx = last_idx + 1;
	}
	return by_port;
}

export function fetch_switch(switch_url, prev_switch, now, ha_peers) {
	let url = trim('' + (switch_url ?? ''));
	if (!length(url) || !match(url, /^https?:\/\/[A-Za-z0-9._:-]+$/))
		return null;
	url = replace(url, /\/+$/, '');

	let info = prev_switch?.info ?? null;
	let info_at = prev_switch?.info_at ?? 0;
	if (!info || (now - info_at) >= SWITCH_INFO_TTL) {
		let iparsed = fetch_json(url + '/information.json');
		if (type(iparsed) == 'object') {
			info = {
				hw_ver: iparsed.hw_ver ?? null,
				sw_ver: iparsed.sw_ver ?? null,
				ip_address: iparsed.ip_address ?? null,
				mac_address: iparsed.mac_address ?? null
			};
			info_at = now;
		}
	}

	let sparsed = fetch_json(url + '/status.json');
	if (type(sparsed) != 'array') {
		return {
			online: false,
			url,
			info,
			info_at,
			updated: now,
			ports: prev_switch?.ports ?? []
		};
	}

	let log_to_phys = {};
	for (let item in sparsed) {
		if (type(item) == 'object' && item.logPort != null && item.portNum != null)
			log_to_phys['' + item.logPort] = +item.portNum;
	}

	let mac_to_ip = read_ip_neigh_macs();
	let ap_meta = read_lan_ap_meta();
	let l2_by_port = prev_switch?.l2_by_port ?? null;
	let l2_at = prev_switch?.l2_at ?? 0;
	if (!l2_by_port || (now - l2_at) >= 15) {
		l2_by_port = fetch_switch_l2(url, log_to_phys, mac_to_ip);
		l2_at = now;
	}

	let peer_ip_label = {};
	for (let i = 0; i < length(ha_peers ?? []); i++) {
		let hp = ha_peers[i];
		if (hp?.ip)
			peer_ip_label[hp.ip] = (i == 0 ? '主路由 ' : (i == 1 ? '备路由 ' : '节点 ')) + replace(hp.ip, /^192\.168\.1\./, '.');
	}

	let prev_by_port = {};
	for (let p in (prev_switch?.ports ?? [])) {
		if (p?.port_num != null)
			prev_by_port['' + p.port_num] = p;
	}
	let dt = (prev_switch?.updated && now > prev_switch.updated) ? (now - prev_switch.updated) : 0;

	let ports = [];
	for (let item in sparsed) {
		if (type(item) != 'object' || item.portNum == null)
			continue;
		let pnum = +item.portNum;
		let lidx = +(item.link ?? 0);
		let enabled = !!item.enabled;
		let up = enabled && lidx >= 1;
		let speed_label = !enabled ? '禁用' : (LINK_SPEED_LABELS[lidx + 1] ?? '未知');
		let rx_bytes = hex_to_num(item.rxBytes);
		let tx_bytes = hex_to_num(item.txBytes);
		let prev = prev_by_port['' + pnum];
		let rx_bps = null, tx_bps = null;
		if (dt > 0 && dt <= 60 && prev) {
			if (rx_bytes != null && prev.rx_bytes != null && rx_bytes >= prev.rx_bytes)
				rx_bps = ((rx_bytes - prev.rx_bytes) * 8.0) / dt;
			if (tx_bytes != null && prev.tx_bytes != null && tx_bytes >= prev.tx_bytes)
				tx_bps = ((tx_bytes - prev.tx_bytes) * 8.0) / dt;
		}
		let l2p = l2_by_port['' + pnum];
		let port_macs = l2p ? keys(l2p.macs) : [];
		let mac_count = length(port_macs);
		let port_ips = l2p ? keys(l2p.ips) : [];
		for (let pmac in port_macs) {
			let pip = mac_to_ip[pmac];
			if (pip && index(port_ips, pip) < 0)
				push(port_ips, pip);
		}
		let detected_peer = null;
		let detected_ip = null;
		let ap_info = null;
		for (let pip in port_ips) {
			if (peer_ip_label[pip]) {
				detected_peer = peer_ip_label[pip];
				detected_ip = pip;
				break;
			}
		}
		for (let pmac in port_macs) {
			let am = ap_meta[pmac];
			if (!am)
				continue;
			let live_ip = mac_to_ip[pmac] ?? am.static_ip ?? null;
			let pending_renew = !!(am.static_ip && live_ip && live_ip != am.static_ip);
			ap_info = {
				mac: pmac,
				name: am.name,
				hostname: am.hostname,
				ip: live_ip,
				static_ip: am.static_ip,
				pending_renew,
				client_count: (mac_count > 1) ? (mac_count - 1) : 0
			};
			if (!detected_peer) {
				let short_ip = live_ip ? replace(live_ip, /^192\.168\.1\./, '.') : '';
				let sfx = (pending_renew && am.static_ip) ? ('→' + replace(am.static_ip, /^192\.168\.1\./, '.')) : '';
				detected_peer = am.name + (length(short_ip) ? (' ' + short_ip) : '') + sfx;
				detected_ip = live_ip;
			}
			break;
		}
		if (!detected_peer && mac_count > 0)
			detected_peer = mac_count + ' 台设备';

		push(ports, {
			port_num: pnum,
			log_port: item.logPort ?? pnum,
			name: trim('' + (item.name ?? '')),
			is_sfp: !!item.isSFP,
			enabled,
			link: lidx,
			up,
			speed_label,
			mac_count,
			detected_peer,
			detected_ip,
			ap_info,
			rx_bytes,
			tx_bytes,
			rx_bps,
			tx_bps
		});
	}
	sort(ports, (a, b) => a.port_num - b.port_num);

	return {
		online: true,
		url,
		info,
		info_at,
		l2_at,
		l2_by_port,
		updated: now,
		ports
	};
};

const QOS_AUDIT_CACHE_PATH = '/tmp/maofan-audit-cache.json';

const MIB_LABEL_CN = {
	other: '常规/未分组',
	video_live: '影音直播',
	custom: '自定义应用',
	im_chat: '即时通讯',
	finance: '金融支付',
	download_bulk: '下载/网盘',
	mobile_game: '手游加速',
	pc_game: '端游/主机',
	voice_meeting: '语音会议',
	remote_desk: '远程桌面',
	education: '在线教育',
	bt_dpi: 'BT / P2P',
	elephant: '大象流',
	pps_guard: 'UDP 防护',
	manual: '手动限速/优先',
	console_game: '主机游戏',
	classify_custom: '自定义分类'
};

function friendly_mib_name(lbl) {
	if (!length(lbl))
		return '其他分类';
	if (MIB_LABEL_CN[lbl])
		return MIB_LABEL_CN[lbl];
	if (substr(lbl, 0, 4) == 'oaf_' || substr(lbl, 0, 4) == 'oaf:')
		return 'OAF · ' + substr(lbl, 4);
	return lbl;
}

function read_te_audit_mib() {
	let raw = fs.readfile('/sys/kernel/debug/rtl9617c_te/audit');
	if (!raw)
		return { groups: [], total_bytes: 0 };
	let groups = [];
	let total_bytes = 0;
	for (let line in split(raw, '\n')) {
		let s = trim(line);
		if (substr(s, 0, 4) != 'grp=')
			continue;
		let gm = match(s, /\bgrp=(\d+)/);
		let lm = match(s, /\blabel=(\S+)/);
		let ubm = match(s, /\bul_bytes=(\d+)/);
		let dbm = match(s, /\bdl_bytes=(\d+)/);
		let upm = match(s, /\bul_pkts=(\d+)/);
		let dpm = match(s, /\bdl_pkts=(\d+)/);
		let udm = match(s, /\bul_drop=(\d+)/);
		let ddm = match(s, /\bdl_drop=(\d+)/);
		if (!gm)
			continue;
		let ul_b = ubm ? +ubm[1] : 0;
		let dl_b = dbm ? +dbm[1] : 0;
		let tb = ul_b + dl_b;
		let tp = (upm ? +upm[1] : 0) + (dpm ? +dpm[1] : 0);
		if (tb <= 0 && tp <= 0)
			continue;
		total_bytes += tb;
		let lbl = lm ? lm[1] : ('grp_' + gm[1]);
		push(groups, {
			grp: +gm[1],
			label: lbl,
			name: friendly_mib_name(lbl),
			ul_bytes: ul_b,
			dl_bytes: dl_b,
			total_bytes: tb,
			total_pkts: tp,
			drop_pkts: (udm ? +udm[1] : 0) + (ddm ? +ddm[1] : 0)
		});
	}
	sort(groups, (a, b) => (b.total_bytes != a.total_bytes ? (b.total_bytes - a.total_bytes) : (b.total_pkts - a.total_pkts)));
	if (length(groups) > 8)
		groups = slice(groups, 0, 8);
	return { groups, total_bytes };
}

function load_dpi_dom_map() {
	let dmap = {};
	let raw = fs.readfile('/etc/rtl9617c-qos-v2/app_signatures.json') ??
		fs.readfile('/usr/share/rtl9617c-qos-v2/app_signatures.json');
	let parsed = parse_json(raw);
	if (type(parsed?.apps) == 'array') {
		for (let ap in parsed.apps) {
			let aname = trim('' + (ap?.name ?? ''));
			if (!length(aname) || type(ap?.domains) != 'array')
				continue;
			for (let dom in ap.domains) {
				let d = lc(trim('' + (dom ?? '')));
				if (length(d) && !dmap[d])
					dmap[d] = aname;
			}
		}
	}
	return dmap;
}

function match_dom_app(host, dmap, eng) {
	if (!length(host))
		return eng == 'elephant' ? '大象流(无域名)' : '';
	let ch = replace(lc(trim(host)), /\.(lan|home|local|internal)$/, '');
	if (length(ch)) {
		let parts = split(ch, '.');
		let n = length(parts);
		for (let i = 0; i < n; i++) {
			let sub = join('.', slice(parts, i));
			if (dmap[sub])
				return dmap[sub];
		}
		if (ch == 'localhost')
			return '本地回环(localhost)';
		if (match(ch, /\.(in-addr|ip6)\.arpa$/))
			return 'DNS反向解析(PTR)';
		if (match(ch, /^198\.18\./))
			return '代理FakeIP(198.18)';
		if (match(ch, /^(192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[01])\.)/))
			return '内网直连访问';
		if (match(ch, /^\d+\.\d+\.\d+\.\d+$/))
			return '直连IP(无域名)';
	}
	if (eng == 'elephant')
		return '大象流(无域名)';
	return '';
}

function build_audit_visual_cache(cfg, audit_events) {
	let now = time();
	let cached = parse_json(fs.readfile(QOS_AUDIT_CACHE_PATH));
	if (type(cached) == 'object' && cached.v == 2 && cached.audit_events == audit_events && (now - (cached.ts ?? 0)) < 6)
		return cached;

	let aliases = read_qos_device_aliases(cfg);
	let alias_by_mac = aliases.by_mac;
	let alias_by_ip = aliases.by_ip;
	let host_by_mac = {};
	let host_by_ip = {};
	try {
		let cur = cfg;
		if (!cur) {
			let uci_mod = require('uci');
			cur = uci_mod ? uci_mod.cursor() : null;
		}
		if (cur) {
			cur.load('dhcp');
			cur.foreach('dhcp', 'host', (s) => {
				let nm = trim('' + (s?.name ?? ''));
				if (!length(nm))
					return;
				let mac = lc(trim('' + (s?.mac ?? '')));
				let ip = trim('' + (s?.ip ?? ''));
				if (length(mac) == 17)
					host_by_mac[mac] = nm;
				if (length(ip))
					host_by_ip[ip] = nm;
			});
		}
	} catch (e) {}

	let ip_to_mac = {};
	let nraw = run_cmd('ip neigh show dev br-lan 2>/dev/null');
	for (let line in split(nraw, '\n')) {
		let m = match(line, /^(\d+\.\d+\.\d+\.\d+)\s+lladdr\s+([0-9a-fA-F:]{17})\s+(\S+)/);
		if (m && m[3] != 'FAILED')
			ip_to_mac[m[1]] = lc(m[2]);
	}
	let lease_by_ip = {};
	let lraw = fs.readfile('/tmp/dhcp.leases');
	if (lraw) {
		for (let line in split(lraw, '\n')) {
			let f = split(trim(line), /\s+/);
			if (length(f) >= 4 && length(f[1]) == 17) {
				let mac = lc(f[1]);
				if (!ip_to_mac[f[2]])
					ip_to_mac[f[2]] = mac;
				if (f[3] != '*' && f[3] != '-')
					lease_by_ip[f[2]] = f[3];
			}
		}
	}

	let dpi_dom_map = load_dpi_dom_map();
	let sources = { tls_sni: 0, quic_sni: 0, http_host: 0, audit_sni: 0, audit_dns: 0, other: 0 };
	let dev_totals = {};
	let dev_sample = {};
	let tgt_totals = {};
	let tgt_meta = {};
	let pair_counts = {};
	let dom_map = {};
	let unclass_hosts = {};
	let dns_reclassified = 0;
	let uniq_hosts = {};
	let uniq_raw_devs = {};
	let ring_count = 0;

	let alog = fs.readfile('/proc/rtl9617c_dpi/audit_log');
	if (alog) {
		for (let line in split(alog, '\n')) {
			let s = trim(line);
			if (!length(s))
				continue;
			let f = split(s, '\t');
			if (length(f) < 16)
				continue;
			ring_count++;
			let src = f[4];
			let raw_mac = f[8] == '-' ? '' : lc(f[8]);
			if (length(raw_mac) && (substr(src, 0, 11) == '10.144.144.' || match(raw_mac, /^4[0-9a-f]:00:[0-9a-f]{2}:(06|11|01):/)))
				raw_mac = '';
			let mac = length(raw_mac) ? raw_mac : (ip_to_mac[src] ?? '');
			let dev_id = length(mac) ? mac : src;
			uniq_raw_devs[dev_id] = true;

			let dname = alias_by_ip[src] ?? (length(mac) ? alias_by_mac[mac] : null) ??
				host_by_ip[src] ?? (length(mac) ? host_by_mac[mac] : null) ??
				lease_by_ip[src] ?? src;
			if (!length(dname))
				dname = src || 'unknown';

			dev_totals[dname] = (dev_totals[dname] || 0) + 1;
			if (!dev_sample[dname])
				dev_sample[dname] = { ip: src, mac };

			let eng = f[10];
			if (exists(sources, eng))
				sources[eng]++;
			else
				sources.other++;

			let host = f[14] == '-' ? '' : trim('' + f[14]);
			let app_name = f[13] == '-' ? '' : f[13];
			if (!length(app_name)) {
				let fb = match_dom_app(host, dpi_dom_map, eng);
				if (length(fb)) {
					app_name = fb;
					dns_reclassified++;
				}
			}
			let grp = +(f[11] || 0);
			let t_id = length(app_name) ? ('app:' + app_name) : 'unclassified';
			let t_name = length(app_name) ? app_name : '未标注域名';
			tgt_totals[t_id] = (tgt_totals[t_id] || 0) + 1;
			if (!tgt_meta[t_id])
				tgt_meta[t_id] = { id: t_id, name: t_name, is_app: length(app_name) > 0, grp };

			if (!length(app_name)) {
				let uk = length(host) ? replace(lc(host), /\.lan$/, '') : '(无域名/纯IP流)';
				unclass_hosts[uk] = (unclass_hosts[uk] || 0) + 1;
			}

			let pk = dname + '\t' + t_id;
			pair_counts[pk] = (pair_counts[pk] || 0) + 1;

			if (length(host)) {
				uniq_hosts[host] = true;
				if (!dom_map[host]) {
					dom_map[host] = {
						host,
						count: 0,
						app_name,
						grp,
						source: eng,
						devs: {}
					};
				}
				let dm = dom_map[host];
				dm.count++;
				dm.devs[dname] = (dm.devs[dname] || 0) + 1;
				if (!length(dm.app_name) && length(app_name))
					dm.app_name = app_name;
			}
		}
	}

	let dkeys = keys(dev_totals);
	sort(dkeys, (a, b) => dev_totals[b] - dev_totals[a]);
	if (length(dkeys) > 7)
		dkeys = slice(dkeys, 0, 7);
	let dev_idx = {};
	let devices = [];
	for (let i = 0; i < length(dkeys); i++) {
		let nm = dkeys[i];
		dev_idx[nm] = i;
		push(devices, {
			name: nm,
			count: dev_totals[nm],
			ip: dev_sample[nm]?.ip ?? '',
			mac: dev_sample[nm]?.mac ?? ''
		});
	}

	let tkeys = keys(tgt_totals);
	sort(tkeys, (a, b) => tgt_totals[b] - tgt_totals[a]);
	let sel_tkeys = [];
	if (tgt_totals['unclassified'])
		push(sel_tkeys, 'unclassified');
	for (let tk in tkeys) {
		if (tk == 'unclassified')
			continue;
		if (length(sel_tkeys) >= 12)
			break;
		push(sel_tkeys, tk);
	}
	sort(sel_tkeys, (a, b) => tgt_totals[b] - tgt_totals[a]);
	let tgt_idx = {};
	let targets = [];
	for (let i = 0; i < length(sel_tkeys); i++) {
		let tk = sel_tkeys[i];
		let tm = tgt_meta[tk];
		tgt_idx[tk] = i;
		push(targets, {
			id: tk,
			name: tm.name,
			is_app: tm.is_app,
			grp: tm.grp,
			count: tgt_totals[tk]
		});
	}

	let links = [];
	for (let di = 0; di < length(dkeys); di++) {
		for (let ti = 0; ti < length(sel_tkeys); ti++) {
			let c = pair_counts[dkeys[di] + '\t' + sel_tkeys[ti]] || 0;
			if (c > 0)
				push(links, { src: di, dst: ti, count: c });
		}
	}
	sort(links, (a, b) => b.count - a.count);

	let top_domains = [];
	for (let h in keys(dom_map)) {
		let dm = dom_map[h];
		let top_dev = '';
		let top_dc = -1;
		for (let dn in keys(dm.devs)) {
			if (dm.devs[dn] > top_dc) {
				top_dc = dm.devs[dn];
				top_dev = dn;
			}
		}
		push(top_domains, {
			host: dm.host,
			count: dm.count,
			app_name: dm.app_name,
			grp: dm.grp,
			source: dm.source,
			top_dev,
			devs: dm.devs
		});
	}
	sort(top_domains, (a, b) => b.count - a.count);
	if (length(top_domains) > 20)
		top_domains = slice(top_domains, 0, 20);

	let udom_keys = keys(unclass_hosts);
	sort(udom_keys, (a, b) => unclass_hosts[b] - unclass_hosts[a]);
	let top_unclass_hosts = [];
	for (let uk in slice(udom_keys, 0, 8)) {
		push(top_unclass_hosts, { host: uk, count: unclass_hosts[uk] });
	}

	let mib = read_te_audit_mib();
	let out = {
		v: 2,
		audit_events,
		ts: now,
		ring_count,
		unique_devices: length(keys(uniq_raw_devs)),
		unique_hosts: length(keys(uniq_hosts)),
		sources,
		mib_groups: mib.groups,
		mib_total_bytes: mib.total_bytes,
		sankey: {
			devices,
			targets,
			links,
			dns_reclassified,
			unclassified_count: tgt_totals['unclassified'] ?? 0,
			unclass_hosts: top_unclass_hosts
		},
		top_domains
	};
	try {
		fs.writefile(QOS_AUDIT_CACHE_PATH + '.tmp', sprintf('%J', out));
		fs.rename(QOS_AUDIT_CACHE_PATH + '.tmp', QOS_AUDIT_CACHE_PATH);
	} catch (e) {}
	return out;
}

export function read_qos_audit(cfg) {
	let global_en = false, dos_en = false, dpi_en = false, audit_en = false;
	if (cfg) {
		try {
			cfg.load('rtl9617c_qos_v2');
			global_en = cfg.get('rtl9617c_qos_v2', 'global', 'enabled') == '1';
			dos_en = cfg.get('rtl9617c_qos_v2', 'global', 'dos_enabled') == '1';
			dpi_en = cfg.get('rtl9617c_qos_v2', 'dpi', 'enabled') == '1';
			audit_en = cfg.get('rtl9617c_qos_v2', 'audit', 'enabled') == '1';
		} catch (e) {}
	}
	let raw = fs.readfile('/proc/rtl9617c_dpi/status');
	let kmod_loaded = raw != null;
	if (!kmod_loaded && !global_en && !dos_en && !dpi_en && !audit_en)
		return null;
	let st = {};
	if (raw) {
		for (let line in split(raw, '\n')) {
			let m = match(trim(line), /^([a-zA-Z0-9_]+)=(.+)$/);
			if (m)
				st[m[1]] = +m[2];
		}
	}
	let top_apps = [];
	let apps_raw = fs.readfile('/proc/rtl9617c_dpi/apps');
	if (apps_raw) {
		for (let line in split(apps_raw, '\n')) {
			let f = split(trim(line), '\t');
			if (length(f) < 8)
				continue;
			let pkts = +f[5], by = +f[6];
			if (pkts <= 0 && by <= 0)
				continue;
			push(top_apps, {
				id: f[1],
				name: f[2],
				cos: +f[3],
				source: f[4],
				packets: pkts,
				bytes: by,
				grp: +f[7]
			});
		}
		sort(top_apps, (a, b) => (b.bytes != a.bytes ? (b.bytes - a.bytes) : (b.packets - a.packets)));
		if (length(top_apps) > 8)
			top_apps = slice(top_apps, 0, 8);
	}
	let viz = kmod_loaded ? build_audit_visual_cache(cfg, st.audit_events ?? 0) : null;
	return {
		global_enabled: global_en,
		dos_enabled: dos_en,
		dpi_enabled: dpi_en || st.enabled == 1,
		audit_enabled: audit_en || st.audit_enabled == 1,
		kmod_loaded,
		dom_rules: st.dom_rules ?? 0,
		sig_rules: st.sig_rules ?? 0,
		apps_count: st.apps_count ?? 0,
		flows_tracked: st.flows_tracked ?? 0,
		flows_classified: st.flows_classified ?? 0,
		audit_events: st.audit_events ?? 0,
		sni_hits: st.sni_hits ?? 0,
		quic_hits: st.quic_hits ?? 0,
		http_hits: st.http_hits ?? 0,
		oaf_hits: st.oaf_hits ?? 0,
		pkts_inspected: st.pkts_inspected ?? 0,
		bt_hits: st.bt_hits ?? 0,
		elephant_hits: st.elephant_hits ?? 0,
		pps_guard_hits: st.pps_guard_hits ?? 0,
		blocked_flows: st.blocked_flows ?? 0,
		top_apps,
		audit_ring_count: viz?.ring_count ?? 0,
		unique_devices: viz?.unique_devices ?? 0,
		unique_hosts: viz?.unique_hosts ?? 0,
		sources: viz?.sources ?? null,
		mib_groups: viz?.mib_groups ?? [],
		mib_total_bytes: viz?.mib_total_bytes ?? 0,
		sankey: viz?.sankey ?? null,
		top_domains: viz?.top_domains ?? []
	};
};

export function read_easytier() {
	if (!fs.access('/sys/class/net/et0') || !fs.access('/usr/bin/easytier-cli', 'x'))
		return null;
	let raw = run_cmd('timeout 2 /usr/bin/easytier-cli -o json peer 2>/dev/null');
	let arr = parse_json(raw);
	if (type(arr) != 'array')
		return null;
	let self_node = null;
	let peers = [];
	for (let item in arr) {
		if (type(item) != 'object')
			continue;
		if (item.cost == 'Local') {
			self_node = {
				ipv4: item.ipv4 ?? null,
				hostname: item.hostname ?? null,
				nat_type: item.nat_type ?? null,
				version: item.version ?? null
			};
			continue;
		}
		let hn = '' + (item.hostname ?? '');
		if (!length(item.ipv4) && substr(hn, 0, 12) == 'PublicServer')
			continue;
		let lat = (item.lat_ms != null && item.lat_ms != '-') ? +item.lat_ms : null;
		push(peers, {
			ipv4: item.ipv4 ?? null,
			cidr: item.cidr ?? null,
			hostname: item.hostname ?? null,
			cost: item.cost ?? null,
			lat_ms: (lat == lat) ? lat : null,
			loss_rate: item.loss_rate ?? null,
			rx_bytes: item.rx_bytes ?? null,
			tx_bytes: item.tx_bytes ?? null,
			tunnel_proto: item.tunnel_proto ?? null,
			nat_type: item.nat_type ?? null
		});
	}
	let rx_b = read_num_file('/sys/class/net/et0/statistics/rx_bytes');
	let tx_b = read_num_file('/sys/class/net/et0/statistics/tx_bytes');
	return {
		up: true,
		self_ip: self_node?.ipv4 ?? null,
		self_hostname: self_node?.hostname ?? null,
		self_nat: self_node?.nat_type ?? null,
		rx_bytes: rx_b,
		tx_bytes: tx_b,
		peers
	};
};
