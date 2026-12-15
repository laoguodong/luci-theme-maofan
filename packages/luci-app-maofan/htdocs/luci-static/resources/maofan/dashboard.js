'use strict';
'require baseclass';
'require maofan.core as core';
'require maofan.overlays as overlays';

var VERSION = '1.3.0';
var SVG_NS = 'http://www.w3.org/2000/svg';
var DEFAULT_VISIBLE_DEVICES = 6;

var ICONS = {
	down: 'M12 5v14M6 13l6 6 6-6',
	up: 'M12 19V5M6 11l6-6 6 6',
	link: 'M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10.7 5.2M14 11a5 5 0 0 0-7.07 0L4.8 13.12a5 5 0 0 0 7.07 7.07l1.4-1.4',
	nat: 'M12 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM5 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM19 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10.5 7.5L6.5 16M13.5 7.5l4 8.5',
	refresh: 'M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16M16 16h5v5',
	reboot: 'M12 3v7M6.8 6.2a8 8 0 1 0 10.4 0',
	chart: 'M4 19V11M9.5 19V6M15 19v-8M20.5 19V4',
	globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18',
	devices: 'M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v9A1.5 1.5 0 0 1 19.5 16h-15A1.5 1.5 0 0 1 3 14.5v-9zM8 20h8M12 16v4',
	router: 'M4 14h16a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2zM7 17h.01M11 17h.01M16 14V6M12 14V9M8 14v-3',
	clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2',
	wifi: 'M5 12.5a10 10 0 0 1 14 0M8.2 15.8a5.5 5.5 0 0 1 7.6 0M12 19h.01',
	wired: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
	tv: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v9A1.5 1.5 0 0 1 19.5 17h-15A1.5 1.5 0 0 1 3 15.5v-9zM8 20h8',
	laptop: 'M4 6a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 20 6v9H4V6zM2 18h20',
	phone: 'M7.5 3h9A1.5 1.5 0 0 1 18 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19.5v-15A1.5 1.5 0 0 1 7.5 3zM12 17.5h.01',
	tablet: 'M5.5 3.5h13A1.5 1.5 0 0 1 20 5v14a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V5a1.5 1.5 0 0 1 1.5-1.5zM12 17.5h.01',
	nas: 'M4 4h16v6H4zM4 14h16v6H4zM7.5 7h.01M7.5 17h.01',
	speaker: 'M7 3h10a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 17 21H7a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 7 3zM12 7.5h.01M12 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
	thermometer: 'M14 14.8V5a2 2 0 0 0-4 0v9.8a3.5 3.5 0 1 0 4 0z',
	disk: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zM4 15h16M8 17.5h.01',
	check: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8.5 12.5l2.3 2.3 4.7-4.8',
	alert: 'M12 3L2.5 19.5h19L12 3zM12 9.5v4.5M12 17h.01',
	info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01',
	exclaim: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16.3h.01',
	sort: 'M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3',
	chevDown: 'M6 9l6 6 6-6',
	settings: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.08a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'
};

function el(tag, cls, text) {
	var n = document.createElement(tag);
	if (cls)
		n.className = cls;
	if (text != null)
		n.textContent = String(text);
	return n;
}

function add(parent, children) {
	children.forEach(function(n) {
		if (n)
			parent.appendChild(n);
	});
	return parent;
}

function setText(node, value) {
	var text = value == null ? '—' : String(value);
	if (node.textContent !== text)
		node.textContent = text;
}

function svgNode(tag, attrs) {
	var n = document.createElementNS(SVG_NS, tag);
	Object.keys(attrs || {}).forEach(function(k) {
		n.setAttribute(k, attrs[k]);
	});
	return n;
}

function icon(name, cls) {
	var svg = svgNode('svg', {
		viewBox: '0 0 24 24',
		'aria-hidden': 'true',
		class: 'mf-ico' + (cls ? ' ' + cls : '')
	});
	var d = ICONS[name] || (overlays.EXTRA_ICONS && overlays.EXTRA_ICONS[name]) || ICONS.info;
	svg.appendChild(svgNode('path', { d: d }));
	return svg;
}

function button(text, fn, cls, iconName) {
	var b = el('button', cls || 'mf-btn');
	b.type = 'button';
	if (iconName)
		b.appendChild(icon(iconName, 'mf-btn-ico'));
	b.appendChild(el('span', '', text));
	b.onclick = fn;
	return b;
}

function cardHeader(iconName, title, iconCls, extra) {
	var left = add(el('div', 'mf-card-title-left'), [
		iconName ? icon(iconName, 'mf-card-ico ' + (iconCls || '')) : null,
		el('h3', '', title)
	]);
	var head = add(el('div', 'mf-card-head'), [left]);
	if (extra)
		head.appendChild(extra);
	return head;
}

function formatUptime(v) {
	if (v == null)
		return '—';
	var d = Math.floor(v / 86400);
	var h = Math.floor((v % 86400) / 3600);
	var m = Math.floor((v % 3600) / 60);
	if (d > 0)
		return d + ' 天 ' + h + ' 小时';
	return h + ' 小时 ' + m + ' 分钟';
}

function formatClock(unixSec, withSeconds) {
	var d = new Date(unixSec * 1000);
	var hh = String(d.getHours()).padStart(2, '0');
	var mm = String(d.getMinutes()).padStart(2, '0');
	if (!withSeconds)
		return hh + ':' + mm;
	var ss = String(d.getSeconds()).padStart(2, '0');
	return hh + ':' + mm + ':' + ss;
}

function formatLastSeen(ts, nowSec) {
	if (!ts || !Number.isFinite(ts))
		return '近期曾在线';
	var diff = Math.max(0, (nowSec || Math.floor(Date.now() / 1000)) - ts);
	var d = new Date(ts * 1000);
	var hh = String(d.getHours()).padStart(2, '0');
	var mm = String(d.getMinutes()).padStart(2, '0');
	if (diff < 120)
		return '刚刚离线';
	if (diff < 3600)
		return Math.floor(diff / 60) + ' 分钟前 · ' + hh + ':' + mm;
	if (diff < 86400)
		return Math.floor(diff / 3600) + ' 小时前 · ' + hh + ':' + mm;
	var days = Math.floor(diff / 86400);
	if (days === 1)
		return '昨天 ' + hh + ':' + mm;
	return days + ' 天前 · ' + (d.getMonth() + 1) + '-' + d.getDate();
}

function guessDeviceIcon(name) {
	var s = String(name || '').toLowerCase();
	if (/tv|appletv|mitv|sony|lg|bravia|roku|firetv|chromecast|电视|投影/.test(s))
		return 'tv';
	if (/ps5|ps4|playstation|xbox|switch|nintendo|steamdeck|游戏机/.test(s))
		return 'game';
	if (/camera|ipc|ezviz|tapo|imou|hikvision|dahua|cam\b|监控|摄像/.test(s))
		return 'camera';
	if (/printer|epson|canon|brother|hp-?laser|hp-?desk|hp-?envy|打印/.test(s))
		return 'printer';
	if (/gree|midea|haier|daikin|aircon|aircondition|washer|fridge|hisense-?ac|空调|冰箱|洗衣|洗碗/.test(s))
		return 'ac';
	if (/desktop|imac|workstation|win-|pc\b/.test(s))
		return 'desktop';
	if (/docker|proxmox|pve|qemu|esxi|lxc|k8s|ubuntu|debian|centos|alpine|vm-|容器|宿主机|虚拟机|推理|\bct\d+\b/.test(s))
		return 'docker';
	if (/ipad|tablet|pad|平板/.test(s))
		return 'tablet';
	if (/soundbox|homepod|echo|speaker|xiaoai|mi?ai|小爱|音箱|音响/.test(s))
		return 'speaker';
	if (/iphone|xiaomi|redmi|huawei|honor|oppo|vivo|oneplus|pixel|galaxy|phone|android|手机/.test(s))
		return 'phone';
	if (/nas|synology|qnap|fnos|truenas|unraid|ds\d+/.test(s))
		return 'nas';
	if (/router|openwrt|immortalwrt|mesh|ap-|ax\d+|be\d+|路由|交换机|\bap\b/.test(s))
		return 'router';
	if (/lumi|aqara|mijia|yeelight|plug|sensor|esp|tuya|iot|smart|米家|云米|插座|传感器|网关|云丁|扫地|净水|微波|窗帘|智能/.test(s))
		return 'iot';
	if (/mac|macbook|laptop|thinkpad|surface|book|笔记本/.test(s))
		return 'laptop';
	return 'devices';
}

function formatCores(n) {
	if (!n)
		return '';
	var zh = { 1: '单核', 2: '双核', 4: '四核', 6: '六核', 8: '八核', 12: '十二核', 16: '十六核' };
	return zh[n] || (n + ' 核');
}

function formatWanProto(proto) {
	var p = String(proto || '').toLowerCase();
	if (p === 'pppoe')
		return 'PPPoE 拨号';
	if (p === 'dhcp')
		return 'DHCP 动态';
	if (p === 'static')
		return '静态 IP';
	if (p === 'dhcpv6')
		return 'DHCPv6';
	return p ? p.toUpperCase() : '未知协议';
}

function formatHtmode(mode) {
	var s = String(mode || '').trim().toUpperCase();
	if (!s)
		return '';
	if (s === 'NOHT')
		return '基础模式 · 20 MHz';
	var m = s.match(/^(EHT|HE|VHT|HT)(\d+)/);
	if (m) {
		var genMap = { EHT: 'Wi-Fi 7', HE: 'Wi-Fi 6', VHT: 'Wi-Fi 5', HT: 'Wi-Fi 4' };
		return genMap[m[1]] + ' · ' + m[2] + ' MHz';
	}
	return mode;
}

function formatPortSpeed(speed, up) {
	if (!up)
		return '未连接';
	if (speed == null || speed <= 0)
		return '已连接';
	if (speed >= 10000)
		return (speed / 1000).toFixed(0) + 'G';
	if (speed >= 1000)
		return (speed % 1000 === 0 ? (speed / 1000).toFixed(0) : (speed / 1000).toFixed(1)) + 'G';
	return speed + 'M';
}

function createPortSvg(media) {
	var svg = svgNode('svg', { viewBox: '0 0 28 24', 'aria-hidden': 'true', class: 'mf-port-svg' });
	if (media === 'usb') {
		svg.appendChild(svgNode('line', { x1: 14, y1: 19.5, x2: 14, y2: 5.5, stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
		svg.appendChild(svgNode('path', { d: 'M11.5 7.5L14 4.5l2.5 3', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
		svg.appendChild(svgNode('path', { d: 'M14 15.5l-5-3.2V9.8', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
		svg.appendChild(svgNode('circle', { cx: 9, cy: 9, r: 1.6, fill: 'currentColor' }));
		svg.appendChild(svgNode('path', { d: 'M14 13.5l5-2.6V9.2', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
		svg.appendChild(svgNode('rect', { x: 17.5, y: 7.4, width: 3, height: 3, rx: 0.6, fill: 'currentColor' }));
		svg.appendChild(svgNode('circle', { cx: 14, cy: 19.5, r: 2, fill: 'currentColor' }));
	} else if (media === 'sfp') {
		svg.appendChild(svgNode('rect', { x: 2, y: 4, width: 24, height: 16, rx: 2.5, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8 }));
		svg.appendChild(svgNode('rect', { x: 6, y: 8, width: 6, height: 8, rx: 1, fill: 'currentColor', opacity: '0.85' }));
		svg.appendChild(svgNode('rect', { x: 16, y: 8, width: 6, height: 8, rx: 1, fill: 'currentColor', opacity: '0.85' }));
		svg.appendChild(svgNode('line', { x1: 14, y1: 5, x2: 14, y2: 19, stroke: 'currentColor', 'stroke-width': 1.3, opacity: '0.5' }));
	} else {
		svg.appendChild(svgNode('path', {
			d: 'M4 5.5C4 4.4 4.9 3.5 6 3.5h16c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2h-3.5l-1.5 2.5h-6L9.5 17.5H6c-1.1 0-2-.9-2-2v-10z',
			fill: 'none',
			stroke: 'currentColor',
			'stroke-width': 1.8,
			'stroke-linejoin': 'round'
		}));
		[8.5, 11.5, 14.5, 17.5, 19.5].forEach(function(px) {
			svg.appendChild(svgNode('line', { x1: px, y1: 6.5, x2: px, y2: 11, stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linecap': 'round' }));
		});
	}
	return svg;
}

function createSparkline(values, colorVar) {
	var w = 60, h = 17;
	var svg = svgNode('svg', { viewBox: '0 0 ' + w + ' ' + h, 'aria-hidden': 'true', class: 'mf-spark' });
	var pts = (values || []).filter(function(v) { return v != null && Number.isFinite(v); });
	if (pts.length < 2) {
		svg.appendChild(svgNode('line', {
			x1: 2,
			x2: w - 2,
			y1: h - 3,
			y2: h - 3,
			stroke: 'var(--mf-border)',
			'stroke-width': 1.4,
			'stroke-linecap': 'round'
		}));
		return svg;
	}
	var max = Math.max.apply(null, pts);
	if (max <= 0)
		max = 1;
	var d = '';
	pts.forEach(function(v, idx) {
		var x = 2 + (idx / (pts.length - 1)) * (w - 4);
		var y = (h - 2.5) - (v / max) * (h - 5);
		d += (idx === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
	});
	svg.appendChild(svgNode('path', {
		d: d,
		fill: 'none',
		stroke: colorVar,
		'stroke-width': 1.6,
		'stroke-linecap': 'round',
		'stroke-linejoin': 'round'
	}));
	return svg;
}

function buildDetailText(client) {
	var parts = ['MAC ' + client.mac, '状态 ' + client.state];
	if (client.ipv6 && client.ipv6 !== client.ip)
		parts.push('IPv6 ' + client.ipv6);
	if (client.signal != null)
		parts.push('无线信号 ' + client.signal + ' dBm');
	parts.push('速率按 30 秒周期估算，受硬件加速影响');
	return parts.join('　·　');
}

function createTrafficChart(container) {
	var state = { mode: 'line', samples: [], seconds: 300, start: 0, end: 0, max: 10, hoverX: null, barSig: null };
	var svg = svgNode('svg', { viewBox: '0 0 720 218', role: 'img', class: 'mf-chart-svg' });
	var tooltip = el('div', 'mf-chart-tip');
	tooltip.style.display = 'none';
	add(container, [svg, tooltip]);

	var X0 = 58, X1 = 706, W = X1 - X0, Y0 = 18, Y1 = 178, H = Y1 - Y0;
	function setAxisLeft(val) {
		X0 = val;
		W = X1 - X0;
	}

	// Build reusable defs & layers
	var defs = svgNode('defs');
	var gDown = svgNode('linearGradient', { id: 'mf-grad-down', x1: '0', y1: '0', x2: '0', y2: '1' });
	gDown.appendChild(svgNode('stop', { offset: '0%', 'stop-color': 'var(--mf-down)', 'stop-opacity': '0.26' }));
	gDown.appendChild(svgNode('stop', { offset: '100%', 'stop-color': 'var(--mf-down)', 'stop-opacity': '0.01' }));
	var gUp = svgNode('linearGradient', { id: 'mf-grad-up', x1: '0', y1: '0', x2: '0', y2: '1' });
	gUp.appendChild(svgNode('stop', { offset: '0%', 'stop-color': 'var(--mf-up)', 'stop-opacity': '0.16' }));
	gUp.appendChild(svgNode('stop', { offset: '100%', 'stop-color': 'var(--mf-up)', 'stop-opacity': '0.01' }));
	defs.appendChild(gDown);
	defs.appendChild(gUp);

	var gridLayer = svgNode('g');
	var areaLayer = svgNode('g');
	var lineLayer = svgNode('g');
	var axisLayer = svgNode('g');
	var hoverLayer = svgNode('g');

	var hoverLine = svgNode('line', { y1: Y0, y2: Y1, stroke: 'var(--mf-muted)', 'stroke-width': 1, 'stroke-dasharray': '3,3', opacity: '0.65' });
	var dotDown = svgNode('circle', { r: 4, fill: 'var(--mf-down)', stroke: 'var(--mf-card)', 'stroke-width': 2 });
	var dotUp = svgNode('circle', { r: 4, fill: 'var(--mf-up)', stroke: 'var(--mf-card)', 'stroke-width': 2 });
	hoverLayer.style.display = 'none';
	hoverLayer.appendChild(hoverLine);
	hoverLayer.appendChild(dotDown);
	hoverLayer.appendChild(dotUp);

	svg.appendChild(defs);
	svg.appendChild(gridLayer);
	svg.appendChild(areaLayer);
	svg.appendChild(lineLayer);
	svg.appendChild(axisLayer);
	svg.appendChild(hoverLayer);

	function calcY(bytesPerSec) {
		var mbps = Math.min(state.max, Math.max(0, (bytesPerSec || 0) * 8 / 1e6));
		return Y1 - (mbps / state.max) * H;
	}

	// Monotone cubic Hermite spline (Fritsch-Carlson): silky smooth and never overshoots below 0
	function buildSmoothPath(pts) {
		if (!pts.length) return '';
		if (pts.length === 1) return 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1);
		var m = [];
		var d = [];
		for (var i = 0; i < pts.length - 1; i++) {
			var dx = pts[i + 1].x - pts[i].x || 1;
			d.push((pts[i + 1].y - pts[i].y) / dx);
		}
		m.push(d[0]);
		for (var j = 1; j < pts.length - 1; j++) {
			if (d[j - 1] * d[j] <= 0)
				m.push(0);
			else
				m.push((d[j - 1] + d[j]) / 2);
		}
		m.push(d[d.length - 1]);
		for (var k = 0; k < d.length; k++) {
			if (d[k] === 0) {
				m[k] = 0;
				m[k + 1] = 0;
			} else {
				var a = m[k] / d[k], b = m[k + 1] / d[k];
				var s = a * a + b * b;
				if (s > 9) {
					var t = 3 / Math.sqrt(s);
					m[k] = t * a * d[k];
					m[k + 1] = t * b * d[k];
				}
			}
		}
		var path = 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1);
		for (var p = 0; p < pts.length - 1; p++) {
			var step = (pts[p + 1].x - pts[p].x) / 3;
			var cp1x = pts[p].x + step;
			var cp1y = Math.max(Y0, Math.min(Y1, pts[p].y + m[p] * step));
			var cp2x = pts[p + 1].x - step;
			var cp2y = Math.max(Y0, Math.min(Y1, pts[p + 1].y - m[p + 1] * step));
			path += 'C' + cp1x.toFixed(1) + ',' + cp1y.toFixed(1) +
				' ' + cp2x.toFixed(1) + ',' + cp2y.toFixed(1) +
				' ' + pts[p + 1].x.toFixed(1) + ',' + pts[p + 1].y.toFixed(1);
		}
		return path;
	}

	function updateHover(clientX) {
		if (state.mode !== 'line')
			return;
		var rect = svg.getBoundingClientRect();
		if (!rect.width)
			return;
		var svgX = ((clientX - rect.left) / rect.width) * 720;
		if (svgX < X0 || svgX > X1 || !state.samples.length) {
			hideHover();
			return;
		}
		var targetTime = state.start + ((svgX - X0) / W) * state.seconds;
		var best = null;
		var bestDist = Infinity;
		state.samples.forEach(function(s) {
			if (s.time < state.start || s.rx == null)
				return;
			var dist = Math.abs(s.time - targetTime);
			if (dist < bestDist) {
				bestDist = dist;
				best = s;
			}
		});
		if (!best || bestDist > Math.max(15, state.seconds / 25)) {
			hideHover();
			return;
		}
		var px = X0 + ((best.time - state.start) / state.seconds) * W;
		var yDown = calcY(best.rx);
		var yUp = calcY(best.tx);

		hoverLine.setAttribute('x1', px.toFixed(1));
		hoverLine.setAttribute('x2', px.toFixed(1));
		dotDown.setAttribute('cx', px.toFixed(1));
		dotDown.setAttribute('cy', yDown.toFixed(1));
		dotUp.setAttribute('cx', px.toFixed(1));
		dotUp.setAttribute('cy', yUp.toFixed(1));
		hoverLayer.style.display = '';

		tooltip.replaceChildren(
			el('div', 'mf-tip-time', formatClock(best.time, true)),
			add(el('div', 'mf-tip-row'), [el('i', 'mf-tip-dot down'), el('span', '', '下载'), el('strong', '', core.rate(best.rx))]),
			add(el('div', 'mf-tip-row'), [el('i', 'mf-tip-dot up'), el('span', '', '上传'), el('strong', '', core.rate(best.tx))])
		);
		tooltip.style.display = '';
		var leftPct = (px / 720) * 100;
		tooltip.style.left = leftPct > 72 ? '' : (leftPct + '%');
		tooltip.style.right = leftPct > 72 ? ((100 - leftPct) + '%') : '';
		tooltip.classList.toggle('is-right', leftPct > 72);
	}

	function hideHover() {
		state.hoverX = null;
		hoverLayer.style.display = 'none';
		tooltip.style.display = 'none';
	}

	svg.addEventListener('mousemove', function(e) {
		if (state.mode !== 'line')
			return;
		state.hoverX = e.clientX;
		updateHover(e.clientX);
	});
	svg.addEventListener('mouseleave', hideHover);

	function niceByteCeiling(peakBytes) {
		if (peakBytes <= 0)
			return 8 * 1048576;
		// Leave ~12% headroom above peak and pick 4-divisible nice ticks so charts stay full & readable
		var targetMb = (peakBytes * 1.12) / 1048576;
		var steps = [
			4, 8, 12, 20, 40, 80, 120, 200, 400, 600, 800,
			1024, 2048, 4096, 6144, 8192, 10240, 12288, 16384, 20480,
			28672, 32768, 40960, 49152, 61440, 81920, 102400,
			122880, 163840, 204800, 286720, 409600, 614400, 819200, 1024000
		];
		for (var i = 0; i < steps.length; i++) {
			if (targetMb <= steps[i])
				return steps[i] * 1048576;
		}
		return Math.ceil(targetMb / 204800) * 204800 * 1048576;
	}

	function formatAxisBytes(b) {
		if (b <= 0)
			return '0 MB';
		if (b >= 1073741824) {
			var g = b / 1073741824;
			var gs = (g >= 10 || Math.abs(g - Math.round(g)) < 0.05) ? String(Math.round(g)) : g.toFixed(1);
			return gs + ' GB';
		}
		var m = b / 1048576;
		var ms = (m >= 10 || Math.abs(m - Math.round(m)) < 0.05) ? String(Math.round(m)) : m.toFixed(1);
		return ms + ' MB';
	}

	function updateBars(mode, stats) {
		var rows = [];
		var labels = [];
		var tipTitles = [];
		var curIdx = -1;
		if (mode === 'today') {
			var hourly = (stats && Array.isArray(stats.hourly) && stats.hourly.length === 24) ? stats.hourly : [];
			curIdx = stats && stats.current_hour != null ? stats.current_hour : -1;
			for (var h = 0; h < 24; h++) {
				var pair = hourly[h] || [0, 0];
				var hh = String(h).padStart(2, '0');
				var hhNext = String((h + 1) % 24).padStart(2, '0');
				rows.push([pair[0] || 0, pair[1] || 0]);
				labels.push(h % 3 === 0 || h === 23 ? (hh + ':00') : '');
				tipTitles.push('今日 ' + hh + ':00 - ' + hhNext + ':00');
			}
		} else {
			var dates = (stats && Array.isArray(stats.dates)) ? stats.dates : [];
			var daily = (stats && Array.isArray(stats.daily)) ? stats.daily : [];
			curIdx = 6;
			for (var d = 0; d < 7; d++) {
				var dp = daily[d] || [0, 0];
				var ds = dates[d] || '';
				rows.push([dp[0] || 0, dp[1] || 0]);
				labels.push(d === 6 ? '今日' : (ds.length >= 10 ? ds.slice(5) : ds));
				tipTitles.push(d === 6 && ds ? ('今日 · ' + ds.slice(5)) : (ds || ('第 ' + (d + 1) + ' 天')));
			}
		}

		var sig = mode + '|' + curIdx + '|' + JSON.stringify(rows) + '|' + JSON.stringify(labels);
		if (state.mode === mode && state.barSig === sig)
			return;
		state.mode = mode;
		state.barSig = sig;
		hideHover();

		svg.setAttribute('aria-label', mode === 'today' ? '今日全家庭每小时上下行流量' : '最近 7 天全家庭每日上下行流量');
		gridLayer.replaceChildren();
		areaLayer.replaceChildren();
		lineLayer.replaceChildren();
		axisLayer.replaceChildren();

		var peak = 0;
		rows.forEach(function(r) {
			if (r[0] > peak) peak = r[0];
			if (r[1] > peak) peak = r[1];
		});
		var maxBytes = niceByteCeiling(peak);
		setAxisLeft(formatAxisBytes(maxBytes).length >= 7 ? 62 : 58);

		for (var i = 0; i < 5; i++) {
			var y = Y0 + (i / 4) * H;
			gridLayer.appendChild(svgNode('line', {
				x1: X0, x2: X1, y1: y.toFixed(1), y2: y.toFixed(1),
				stroke: 'var(--mf-border)', 'stroke-dasharray': i === 4 ? '' : '3,3', 'stroke-width': 1
			}));
			var val = maxBytes * (1 - i / 4);
			var yt = svgNode('text', { x: X0 - 8, y: (y + 4).toFixed(1), 'font-size': 11, 'text-anchor': 'end', fill: 'var(--mf-muted)' });
			yt.textContent = formatAxisBytes(val);
			axisLayer.appendChild(yt);
		}

		var n = rows.length;
		var slotW = W / n;

		function showTipAt(idx, cx, rx, tx) {
			tooltip.replaceChildren(
				el('div', 'mf-tip-time', tipTitles[idx]),
				add(el('div', 'mf-tip-row'), [el('i', 'mf-tip-dot down'), el('span', '', '下载'), el('strong', '', core.bytes(rx))]),
				add(el('div', 'mf-tip-row'), [el('i', 'mf-tip-dot up'), el('span', '', '上传'), el('strong', '', core.bytes(tx))]),
				add(el('div', 'mf-tip-row mf-tip-total'), [el('span', '', '全家合计'), el('strong', '', core.bytes(rx + tx))])
			);
			tooltip.style.display = '';
			var leftPct = (cx / 720) * 100;
			tooltip.style.left = leftPct > 68 ? '' : (leftPct + '%');
			tooltip.style.right = leftPct > 68 ? ((100 - leftPct) + '%') : '';
			tooltip.classList.toggle('is-right', leftPct > 68);
		}

		var isToday = mode === 'today';
		var lastActive = isToday ? ((curIdx >= 0 && curIdx < n) ? curIdx : (n - 1)) : (n - 1);
		if (isToday) {
			for (var hi = n - 1; hi > lastActive; hi--) {
				if (rows[hi][0] > 0 || rows[hi][1] > 0) {
					lastActive = hi;
					break;
				}
			}
		}
		var rxPts = [], txPts = [];
		for (var idx = 0; idx <= lastActive; idx++) {
			var cx = X0 + slotW * (idx + 0.5);
			var ry = Y1 - (rows[idx][0] / maxBytes) * H;
			var ty = Y1 - (rows[idx][1] / maxBytes) * H;
			rxPts.push({ x: cx, y: Math.max(Y0, Math.min(Y1, ry)) });
			txPts.push({ x: cx, y: Math.max(Y0, Math.min(Y1, ty)) });
		}

		var guideLine = svgNode('line', {
			y1: Y0, y2: Y1, stroke: 'var(--mf-muted)', 'stroke-dasharray': '3,3', 'stroke-width': 1, opacity: '0.6'
		});
		guideLine.style.display = 'none';
		var hoverR = isToday ? 4 : 5.2;
		var dotRx = svgNode('circle', { r: hoverR, fill: 'var(--mf-down)', stroke: 'var(--mf-card)', 'stroke-width': 2 });
		var dotTx = svgNode('circle', { r: hoverR, fill: 'var(--mf-up)', stroke: 'var(--mf-card)', 'stroke-width': 2 });
		dotRx.style.display = 'none';
		dotTx.style.display = 'none';

		[[rxPts, 'url(#mf-grad-down)', 'var(--mf-down)'], [txPts, 'url(#mf-grad-up)', 'var(--mf-up)']].forEach(function(series) {
			var pts = series[0];
			if (!pts.length) return;
			var lineD = buildSmoothPath(pts);
			if (pts.length >= 2) {
				var areaD = lineD + 'L' + pts[pts.length - 1].x.toFixed(1) + ',' + Y1 + 'L' + pts[0].x.toFixed(1) + ',' + Y1 + 'Z';
				areaLayer.appendChild(svgNode('path', { d: areaD, fill: series[1] }));
			}
			lineLayer.appendChild(svgNode('path', {
				d: lineD,
				fill: 'none',
				stroke: series[2],
				'stroke-width': 2.2,
				'stroke-linejoin': 'round',
				'stroke-linecap': 'round'
			}));
			if (!isToday) {
				// 7-day curve: show crisp anchor dots on every day for effortless date alignment
				pts.forEach(function(pt) {
					lineLayer.appendChild(svgNode('circle', {
						cx: pt.x.toFixed(1),
						cy: pt.y.toFixed(1),
						r: 3.6,
						fill: series[2],
						stroke: 'var(--mf-card)',
						'stroke-width': 2
					}));
				});
			} else if (pts.length === 1) {
				lineLayer.appendChild(svgNode('circle', { cx: pts[0].x.toFixed(1), cy: pts[0].y.toFixed(1), r: 3.2, fill: series[2] }));
			}
		});
		lineLayer.appendChild(guideLine);
		lineLayer.appendChild(dotRx);
		lineLayer.appendChild(dotTx);

		rows.forEach(function(pair, i) {
			var cx = X0 + slotW * (i + 0.5);
			if (labels[i]) {
				var xl = svgNode('text', {
					x: cx.toFixed(1),
					y: 204,
					'font-size': 11,
					'text-anchor': 'middle',
					fill: i === curIdx ? 'var(--mf-ink)' : 'var(--mf-muted)',
					'font-weight': i === curIdx ? '650' : '400'
				});
				xl.textContent = labels[i];
				axisLayer.appendChild(xl);
			}
			var hit = svgNode('rect', {
				x: (X0 + slotW * i).toFixed(1),
				y: Y0 - 4,
				width: slotW.toFixed(1),
				height: H + 30,
				fill: 'transparent',
				class: 'mf-bar-hover-slot'
			});
			function focusSlot() {
				guideLine.setAttribute('x1', cx.toFixed(1));
				guideLine.setAttribute('x2', cx.toFixed(1));
				guideLine.style.display = '';
				if (i <= lastActive) {
					dotRx.setAttribute('cx', cx.toFixed(1));
					dotRx.setAttribute('cy', rxPts[i].y.toFixed(1));
					dotTx.setAttribute('cx', cx.toFixed(1));
					dotTx.setAttribute('cy', txPts[i].y.toFixed(1));
					dotRx.style.display = '';
					dotTx.style.display = '';
				} else {
					dotRx.style.display = 'none';
					dotTx.style.display = 'none';
				}
				showTipAt(i, cx, pair[0], pair[1]);
			}
			hit.addEventListener('mouseenter', focusSlot);
			hit.addEventListener('click', focusSlot);
			lineLayer.appendChild(hit);
		});

		if (peak <= 0) {
			var emptyNote = svgNode('text', { x: 380, y: 102, 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--mf-muted)' });
			emptyNote.textContent = isToday ? '今日按小时统计已启动，随家庭流量自动累积' : '近 7 天统计已启动，随家庭流量自动累积';
			axisLayer.appendChild(emptyNote);
		}

		svg.onmouseleave = function() {
			guideLine.style.display = 'none';
			dotRx.style.display = 'none';
			dotTx.style.display = 'none';
			tooltip.style.display = 'none';
		};
	}

	function update(samples, seconds) {
		state.mode = 'line';
		state.barSig = null;
		svg.onmouseleave = null;
		state.samples = samples;
		state.seconds = seconds;
		svg.setAttribute('aria-label', '最近 ' + (seconds / 60) + ' 分钟上下行流量曲线');

		gridLayer.replaceChildren();
		areaLayer.replaceChildren();
		lineLayer.replaceChildren();
		axisLayer.replaceChildren();

		var valid = samples.filter(function(s) { return s.rx != null; });
		if (!valid.length) {
			var emptyText = svgNode('text', { x: 360, y: 108, 'font-size': 13, 'text-anchor': 'middle', fill: 'var(--mf-muted)' });
			emptyText.textContent = '正在采集真实流量…';
			axisLayer.appendChild(emptyText);
			hideHover();
			return;
		}

		var end = samples[samples.length - 1].time;
		var start = end - seconds;
		var inWindow = valid.filter(function(s) { return s.time >= start; });
		var peakBytes = inWindow.length
			? Math.max.apply(null, inWindow.map(function(s) { return Math.max(s.rx || 0, s.tx || 0); }))
			: 0;
		var peakMbps = peakBytes * 8 / 1e6;
		var max = peakMbps <= 0.1 ? 0.2
			: peakMbps <= 0.25 ? 0.4
			: peakMbps <= 0.5 ? 0.8
			: peakMbps <= 1 ? 1.2
			: peakMbps <= 2 ? 2
			: peakMbps <= 5 ? 5
			: peakMbps <= 10 ? 10
			: peakMbps <= 100 ? Math.ceil(peakMbps / 10) * 10
			: peakMbps <= 400 ? Math.ceil(peakMbps / 40) * 40
			: Math.ceil(peakMbps / 100) * 100;

		state.start = start;
		state.end = end;
		state.max = max;
		setAxisLeft(max >= 1000 ? 64 : (max < 1 ? 66 : (max >= 100 ? 65 : 58)));

		// Horizontal dashed grid + Y labels
		for (var i = 0; i < 5; i++) {
			var y = Y0 + (i / 4) * H;
			gridLayer.appendChild(svgNode('line', {
				x1: X0,
				x2: X1,
				y1: y.toFixed(1),
				y2: y.toFixed(1),
				stroke: 'var(--mf-border)',
				'stroke-dasharray': i === 4 ? '' : '3,3',
				'stroke-width': 1
			}));
			var labelVal = max * (1 - i / 4);
			var labelText;
			if (labelVal >= 1000) {
				var gbps = labelVal / 1000;
				labelText = (gbps >= 10 ? Math.round(gbps) : gbps.toFixed(1).replace(/\.0$/, '')) + ' Gbps';
			} else if (max < 1) {
				labelText = Math.round(labelVal * 1000) + ' Kbps';
			} else {
				labelText = (max <= 2 ? labelVal.toFixed(1) : Math.round(labelVal)) + ' Mbps';
			}
			var t = svgNode('text', { x: X0 - 8, y: (y + 4).toFixed(1), 'font-size': 11, 'text-anchor': 'end', fill: 'var(--mf-muted)' });
			t.textContent = labelText;
			axisLayer.appendChild(t);
		}

		// Split into continuous segments and render smooth spline area + stroke + live endpoint glow
		var gapLimit = Math.max(15, seconds / 20);
		['rx', 'tx'].forEach(function(key) {
			var segments = [];
			var seg = [];
			samples.forEach(function(s) {
				if (s.time < start || s[key] == null) {
					if (seg.length) {
						segments.push(seg);
						seg = [];
					}
					return;
				}
				if (seg.length && (s.time - seg[seg.length - 1].time) > gapLimit) {
					segments.push(seg);
					seg = [];
				}
				seg.push(s);
			});
			if (seg.length)
				segments.push(seg);

			var colorVar = key === 'rx' ? 'var(--mf-down)' : 'var(--mf-up)';
			var lastAnchor = null;
			segments.forEach(function(pts) {
				var coords = pts.map(function(s) {
					return {
						x: X0 + ((s.time - start) / seconds) * W,
						y: calcY(s[key])
					};
				});
				var lineD = buildSmoothPath(coords);
				var firstX = coords[0].x;
				var lastPt = coords[coords.length - 1];
				lastAnchor = lastPt;
				if (coords.length >= 2) {
					var areaD = lineD + 'L' + lastPt.x.toFixed(1) + ',' + Y1 + 'L' + firstX.toFixed(1) + ',' + Y1 + 'Z';
					areaLayer.appendChild(svgNode('path', {
						d: areaD,
						fill: key === 'rx' ? 'url(#mf-grad-down)' : 'url(#mf-grad-up)'
					}));
				}
				lineLayer.appendChild(svgNode('path', {
					d: lineD,
					fill: 'none',
					stroke: colorVar,
					'stroke-width': 2.3,
					'stroke-linejoin': 'round',
					'stroke-linecap': 'round'
				}));
			});
			if (lastAnchor) {
				lineLayer.appendChild(svgNode('circle', {
					cx: lastAnchor.x.toFixed(1),
					cy: lastAnchor.y.toFixed(1),
					r: 5.5,
					fill: colorVar,
					opacity: '0.24'
				}));
				lineLayer.appendChild(svgNode('circle', {
					cx: lastAnchor.x.toFixed(1),
					cy: lastAnchor.y.toFixed(1),
					r: 3.2,
					fill: colorVar,
					stroke: 'var(--mf-card)',
					'stroke-width': 1.6
				}));
			}
		});

		// X-axis clock labels
		var ticks = 5;
		for (var k = 0; k <= ticks; k++) {
			var txPos = X0 + (k / ticks) * W;
			var ts = Math.round(start + (k / ticks) * seconds);
			var anchor = k === 0 ? 'start' : (k === ticks ? 'end' : 'middle');
			var xLabel = svgNode('text', {
				x: txPos.toFixed(1),
				y: 204,
				'font-size': 11,
				'text-anchor': anchor,
				fill: 'var(--mf-muted)'
			});
			xLabel.textContent = formatClock(ts, false);
			axisLayer.appendChild(xLabel);
		}

		if (state.hoverX != null)
			updateHover(state.hoverX);
	}

	return { update: update, updateBars: updateBars };
}

function mount(root, api) {
	var deviceBase = null;
	var fallbackDeviceRates = {};
	var last = null;
	var lastWanDevice = null;
	var selectedWanName = null;
	var samples = [];
	var wanSamplesMap = {};
	var trafficIface = 'all'; // 'all' | wan name
	var trafficView = '15m'; // '5m' | '15m' | 'today' | '7d'
	var showAllDevices = false;
	var clientTabMode = 'online'; // 'online' | 'offline'
	var clientSortMode = 'rate'; // 'rate' | 'traffic' | 'name' (#36)
	try {
		var savedSort = localStorage.getItem('maofan.clientSort');
		if (savedSort === 'rate' || savedSort === 'traffic' || savedSort === 'name')
			clientSortMode = savedSort;
	} catch (e) {}
	var wifiFilter = null; // { device, ssid, band } (#31)
	var trafficPeriodMode = 'today'; // 'today' | 'period' (month)
	var stopped = false;
	var busy = false;
	var first = true;
	var needHistory = true;
	var lastTickTime = 0;
	var timer = null;
	var latest = null;
	var errorText = '';
	var ui = null;
	var rowMap = new Map();
	var latestDeviceList = [];
	var allDeviceList = [];
	var selectedMac = null;
	var connModal = null;
	var deviceDrawer = null;
	var updateChecked = false;
	var showFullPortsGrid = false;
	var topoInspectKey = null;
	var sankeyFilter = null;
	var sankeyHideOther = false;
	var sankeyHoverTip = '';
	var updateModal = null;
	var settingsModal = null;
	var settingsEpoch = 0;
	var latestUpdateInfo = null;

	var css = document.createElement('link');
	css.rel = 'stylesheet';
	css.href = (typeof L !== 'undefined' ? L.resource() : '/resources') + '/maofan/dashboard.css?v=' + VERSION + '-25';
	document.head.appendChild(css);
	root.classList.add('mf-dashboard');

	var observer = new MutationObserver(function() {
		if (!root.isConnected && !first)
			cleanup();
	});
	observer.observe(document.body, { childList: true, subtree: true });

	function closeSortMenu() {
		if (ui && ui.sortWrap)
			ui.sortWrap.classList.remove('is-open');
	}

	function onDocClick(ev) {
		if (ui && ui.sortWrap && ui.sortWrap.classList.contains('is-open') && !ui.sortWrap.contains(ev.target))
			closeSortMenu();
	}
	document.addEventListener('click', onDocClick);

	function onKeyDown(ev) {
		if (ev.key === 'Escape') {
			closeSortMenu();
			if (settingsModal && settingsModal.isOpen())
				(settingsModal.handleEscape ? settingsModal.handleEscape() : settingsModal.close());
			else if (updateModal && updateModal.isOpen())
				updateModal.close();
			else if (connModal && connModal.isOpen())
				(connModal.handleEscape ? connModal.handleEscape() : connModal.close());
			else if (deviceDrawer && deviceDrawer.isOpen())
				deviceDrawer.close();
		}
	}
	document.addEventListener('keydown', onKeyDown);

	function onVisibilityChange() {
		if (stopped || document.hidden)
			return;
		var nowSec = Math.floor(Date.now() / 1000);
		if (lastTickTime && (nowSec - lastTickTime) > 15)
			needHistory = true;
		schedule(100);
	}
	document.addEventListener('visibilitychange', onVisibilityChange);

	function onOpenSettingsEvent(ev) {
		if (ev && typeof ev.preventDefault === 'function')
			ev.preventDefault();
		if (settingsModal)
			settingsModal.open();
	}
	window.addEventListener('maofan-open-settings', onOpenSettingsEvent);

	function cleanup() {
		stopped = true;
		clearTimeout(timer);
		observer.disconnect();
		document.removeEventListener('visibilitychange', onVisibilityChange);
		document.removeEventListener('keydown', onKeyDown);
		document.removeEventListener('click', onDocClick);
		window.removeEventListener('maofan-open-settings', onOpenSettingsEvent);
		if (settingsModal)
			settingsModal.close();
		if (updateModal)
			updateModal.close();
		if (connModal && connModal.destroy)
			connModal.destroy();
		else if (connModal)
			connModal.close();
		if (deviceDrawer)
			deviceDrawer.close();
	}

	function normalizeUpdatePayload(raw) {
		if (!raw || typeof raw !== 'object')
			return null;
		var ver = String(raw.version || raw.tag_name || '').trim().replace(/^v/i, '');
		if (!ver)
			return null;
		var notes = [];
		if (Array.isArray(raw.notes)) {
			notes = raw.notes.filter(Boolean).map(String);
		} else if (typeof raw.body === 'string' && raw.body.trim()) {
			notes = raw.body.split(/\r?\n/).map(function(line) {
				return line.replace(/^\s*[-*•]\s*/, '').trim();
			}).filter(Boolean).slice(0, 8);
		}
		var date = String(raw.date || (raw.published_at ? String(raw.published_at).slice(0, 10) : '') || '').trim();
		var releaseUrl = String(raw.release_url || raw.html_url || '').trim();
		var installCmd = String(raw.install_cmd || '').trim();
		return {
			version: ver,
			date: date,
			notes: notes,
			release_url: /^https?:\/\//i.test(releaseUrl) ? releaseUrl : '',
			install_cmd: installCmd
		};
	}

	function copyText(text) {
		var str = String(text || '');
		if (!str)
			return Promise.resolve(false);
		function fallbackCopy() {
			try {
				var ta = document.createElement('textarea');
				ta.value = str;
				ta.setAttribute('readonly', '');
				ta.style.position = 'fixed';
				ta.style.top = '0';
				ta.style.left = '-9999px';
				ta.style.fontSize = '16px';
				ta.style.opacity = '0';
				document.body.appendChild(ta);
				ta.focus({ preventScroll: true });
				ta.select();
				ta.setSelectionRange(0, str.length);
				var ok = false;
				try {
					ok = document.execCommand('copy');
				} catch (e) {
					ok = false;
				}
				document.body.removeChild(ta);
				return ok;
			} catch (e) {
				return false;
			}
		}
		if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
			return navigator.clipboard.writeText(str).then(function() {
				return true;
			}).catch(function() {
				return fallbackCopy();
			});
		}
		return Promise.resolve(fallbackCopy());
	}

	function selectElementText(node) {
		try {
			var range = document.createRange();
			range.selectNodeContents(node);
			var sel = window.getSelection();
			if (sel) {
				sel.removeAllRanges();
				sel.addRange(range);
			}
		} catch (e) {}
	}

	function createUpdateModal() {
		var openState = false;
		var currentInfo = null;
		var upgrading = false;
		var pollTimer = null;
		var reloadTimer = null;
		var backdrop = el('div', 'mf-overlay-backdrop mf-modal-backdrop');
		backdrop.style.display = 'none';

		var modal = el('div', 'mf-modal mf-update-modal');
		modal.setAttribute('role', 'dialog');
		modal.setAttribute('aria-modal', 'true');
		modal.setAttribute('aria-label', '发现新版本');

		var titleEl = el('h3', '', '发现新版本');
		var closeBtn = el('button', 'mf-icon-btn');
		closeBtn.type = 'button';
		closeBtn.setAttribute('aria-label', '关闭');
		closeBtn.appendChild(icon('close', 'mf-ico'));
		var head = add(el('div', 'mf-modal-head'), [
			add(el('div', 'mf-modal-title-wrap'), [titleEl]),
			closeBtn
		]);

		var verBadge = el('span', 'mf-badge-sm ok', '');
		var dateEl = el('span', 'mf-note', '');
		var notesList = el('ul', 'mf-upd-notes');

		// Web online upgrade controls & live progress panel
		var mirrorCheck = document.createElement('input');
		mirrorCheck.type = 'checkbox';
		mirrorCheck.className = 'mf-set-checkbox';
		mirrorCheck.checked = true;
		var mirrorRow = add(el('label', 'mf-set-check-row mf-upg-mirror'), [
			mirrorCheck,
			el('span', '', '使用国内加速镜像（ghfast.top，失败自动切换直连）')
		]);

		var upgStageEl = el('span', 'mf-upg-stage', '');
		var upgPctEl = el('strong', 'mf-upg-pct', '0%');
		var upgFillEl = el('div', 'mf-bar-fill mf-bar-down');
		var upgLogEl = el('pre', 'mf-upg-log', '');
		var upgBox = add(el('div', 'mf-upg-box'), [
			add(el('div', 'mf-upg-head'), [upgStageEl, upgPctEl]),
			add(el('div', 'mf-bar-track mf-upg-bar'), [upgFillEl]),
			upgLogEl
		]);
		upgBox.style.display = 'none';

		var cmdLabel = el('div', 'mf-upg-cmd-label', '或通过 SSH 手动升级：');
		var cmdBox = el('div', 'mf-upd-cmd-box');
		var cmdCode = el('code', 'mf-upd-cmd-code', '');
		var copyCmdBtn = el('button', 'mf-btn mf-btn-xs', '复制');
		copyCmdBtn.type = 'button';
		add(cmdBox, [cmdCode, copyCmdBtn]);
		var cmdWrap = add(el('div', 'mf-upg-cmd-wrap'), [cmdLabel, cmdBox]);
		cmdWrap.style.display = 'none';

		var body = add(el('div', 'mf-upd-body'), [
			add(el('div', 'mf-upd-meta'), [verBadge, dateEl]),
			notesList,
			mirrorRow,
			upgBox,
			cmdWrap
		]);

		var ignoreBtn = el('button', 'mf-btn mf-btn-sm', '忽略此版本');
		ignoreBtn.type = 'button';
		var goLink = el('a', 'mf-btn mf-btn-sm mf-upd-go', '发布页 ↗');
		goLink.target = '_blank';
		goLink.rel = 'noreferrer';
		var upgBtn = el('button', 'mf-btn mf-btn-sm mf-primary', '立即在线升级');
		upgBtn.type = 'button';
		var foot = add(el('div', 'mf-upd-foot mf-upg-foot'), [
			add(el('div', 'mf-upg-foot-left'), [ignoreBtn, goLink]),
			upgBtn
		]);

		add(modal, [head, body, foot]);
		backdrop.appendChild(modal);
		root.appendChild(backdrop);

		function stopPolling() {
			clearTimeout(pollTimer);
			pollTimer = null;
		}

		function setUpgradingUI(active) {
			upgrading = !!active;
			mirrorCheck.disabled = upgrading;
			ignoreBtn.disabled = upgrading;
			upgBtn.disabled = upgrading;
		}

		function renderUpgradeState(st) {
			if (!st || st.state === 'idle')
				return;
			upgBox.style.display = '';
			var pct = Math.max(0, Math.min(100, Number(st.percent) || 0));
			setText(upgStageEl, st.message || (st.state === 'running' ? '正在执行在线升级…' : ''));
			setText(upgPctEl, pct + '%');
			upgFillEl.style.width = pct + '%';
			if (st.log) {
				upgLogEl.textContent = st.log;
				upgLogEl.style.display = '';
				upgLogEl.scrollTop = upgLogEl.scrollHeight;
			} else {
				upgLogEl.style.display = 'none';
			}

			if (st.state === 'running') {
				setUpgradingUI(true);
				upgBox.className = 'mf-upg-box is-running';
				upgFillEl.className = 'mf-bar-fill mf-bar-down';
				setText(upgBtn, '升级中…');
				clearTimeout(pollTimer);
				pollTimer = setTimeout(pollUpgradeStatus, 1000);
			} else if (st.state === 'done') {
				stopPolling();
				setUpgradingUI(false);
				upgBox.className = 'mf-upg-box is-done';
				upgFillEl.className = 'mf-bar-fill mf-bar-ok';
				upgFillEl.style.width = '100%';
				setText(upgPctEl, '100%');
				setText(upgBtn, '立即刷新页面');
				upgBtn.onclick = function() {
					clearTimeout(reloadTimer);
					window.location.reload();
				};
				try {
					localStorage.removeItem('maofan-update-cache');
					localStorage.removeItem('maofan-update-dismissed');
				} catch (e) {}
				clearTimeout(reloadTimer);
				reloadTimer = setTimeout(function() {
					window.location.reload();
				}, 3200);
			} else if (st.state === 'error') {
				stopPolling();
				setUpgradingUI(false);
				upgBox.className = 'mf-upg-box is-err';
				upgFillEl.className = 'mf-bar-fill mf-bar-danger';
				setText(upgBtn, '重试在线升级');
				upgBtn.onclick = startOnlineUpgrade;
			}
		}

		async function pollUpgradeStatus() {
			if (!openState || !api.upgradeStatus)
				return;
			try {
				var st = await api.upgradeStatus();
				if (!openState)
					return;
				if (st && st.ok !== false)
					renderUpgradeState(st);
			} catch (e) {
				if (upgrading && openState) {
					// During rpcd reload right at completion, keep polling gently
					clearTimeout(pollTimer);
					pollTimer = setTimeout(pollUpgradeStatus, 1500);
				}
			}
		}

		async function startOnlineUpgrade() {
			if (upgrading || !api.upgradeStart)
				return;
			clearTimeout(reloadTimer);
			setUpgradingUI(true);
			upgBox.style.display = '';
			upgBox.className = 'mf-upg-box is-running';
			upgFillEl.className = 'mf-bar-fill mf-bar-down';
			upgFillEl.style.width = '8%';
			setText(upgPctEl, '8%');
			setText(upgStageEl, '正在启动后台升级任务…');
			upgLogEl.textContent = '';
			upgLogEl.style.display = 'none';
			setText(upgBtn, '升级中…');
			try {
				var res = await api.upgradeStart({
					use_mirror: !!mirrorCheck.checked,
					target: (currentInfo && currentInfo.version) ? currentInfo.version : ''
				});
				if (!res || res.ok === false)
					throw Error((res && res.error) || '无法启动在线升级');
				clearTimeout(pollTimer);
				pollTimer = setTimeout(pollUpgradeStatus, 700);
			} catch (e) {
				renderUpgradeState({
					state: 'error',
					percent: 0,
					message: '启动失败：' + (e.message || e),
					log: ''
				});
			}
		}

		upgBtn.onclick = startOnlineUpgrade;

		function close() {
			if (!openState)
				return;
			openState = false;
			stopPolling();
			backdrop.classList.remove('is-open');
			setTimeout(function() {
				if (!openState)
					backdrop.style.display = 'none';
			}, 180);
		}

		closeBtn.onclick = close;
		backdrop.onclick = function(ev) {
			if (ev.target === backdrop && !upgrading)
				close();
		};

		copyCmdBtn.onclick = function() {
			var txt = cmdCode.textContent || '';
			if (!txt)
				return;
			copyText(txt).then(function(ok) {
				if (ok) {
					setText(copyCmdBtn, '已复制 ✓');
				} else {
					selectElementText(cmdCode);
					setText(copyCmdBtn, '请手动复制');
				}
				setTimeout(function() { setText(copyCmdBtn, '复制'); }, 1800);
			});
		};

		ignoreBtn.onclick = function() {
			if (latestUpdateInfo && latestUpdateInfo.version) {
				try { localStorage.setItem('maofan-update-dismissed', latestUpdateInfo.version); } catch (e) {}
			}
			if (ui && ui.updatePill)
				ui.updatePill.style.display = 'none';
			close();
		};

		return {
			open: function(info) {
				if (!info)
					return;
				currentInfo = info;
				var canOnline = !!(api.upgradeStart && api.upgradeStatus);
				mirrorRow.style.display = canOnline ? '' : 'none';
				upgBtn.style.display = canOnline ? '' : 'none';
				if (!upgrading) {
					upgBox.style.display = 'none';
					setText(upgBtn, '立即在线升级');
					upgBtn.onclick = startOnlineUpgrade;
				}
				setText(verBadge, 'v' + VERSION + ' → v' + info.version);
				setText(dateEl, info.date ? ('发布于 ' + info.date) : '');
				var lis = (info.notes && info.notes.length ? info.notes : ['包含界面优化与问题修复，建议升级到最新版本。']).map(function(item) {
					return el('li', '', item);
				});
				notesList.replaceChildren.apply(notesList, lis);
				if (info.install_cmd) {
					setText(cmdCode, info.install_cmd);
					cmdWrap.style.display = '';
				} else {
					cmdWrap.style.display = 'none';
				}
				if (info.release_url) {
					goLink.href = info.release_url;
					goLink.style.display = '';
				} else {
					goLink.style.display = 'none';
				}
				openState = true;
				backdrop.style.display = 'flex';
				requestAnimationFrame(function() {
					backdrop.classList.add('is-open');
				});
				if (canOnline) {
					api.upgradeStatus().then(function(st) {
						if (openState && st && st.state === 'running')
							renderUpgradeState(st);
					}).catch(function() {});
				}
			},
			close: close,
			isOpen: function() { return openState; }
		};
	}

	function createSettingsModal() {
		var openState = false;
		var saving = false;
		var importing = false;
		var backdrop = el('div', 'mf-overlay-backdrop mf-modal-backdrop');
		backdrop.style.display = 'none';
		var modal = el('div', 'mf-modal mf-update-modal mf-set-modal');
		modal.setAttribute('role', 'dialog');
		modal.setAttribute('aria-modal', 'true');
		modal.setAttribute('aria-label', 'MaoFan 主题与仪表盘设置');

		var closeBtn = el('button', 'mf-icon-btn');
		closeBtn.type = 'button';
		closeBtn.setAttribute('aria-label', '关闭');
		closeBtn.appendChild(icon('close', 'mf-ico'));
		var head = add(el('div', 'mf-modal-head'), [
			add(el('div', 'mf-modal-title-wrap'), [
				icon('settings', 'mf-ico'),
				el('h3', '', 'MaoFan 主题与仪表盘设置')
			]),
			closeBtn
		]);

		var wanSelect = el('select', 'mf-set-input');
		var wanCustomInput = el('input', 'mf-set-input mf-set-sub-input');
		wanCustomInput.type = 'text';
		wanCustomInput.placeholder = '例如：wan1,wan2 或 eth0 对应接口名';
		wanCustomInput.style.display = 'none';
		var wanHint = el('p', 'mf-set-hint', '自动识别单/多 WAN，旁路由自动回退到 LAN，也可手动指定接口。');

		wanSelect.onchange = function() {
			wanCustomInput.style.display = wanSelect.value === '__custom__' ? '' : 'none';
		};

		var navSelect = el('select', 'mf-set-input');
		[
			['side', '左侧边栏（默认，支持 68px 折叠图标栏）'],
			['top', '顶部导航栏（桌面端横排菜单，正文全宽展示）']
		].forEach(function(opt) {
			var o = document.createElement('option');
			o.value = opt[0];
			o.textContent = opt[1];
			navSelect.appendChild(o);
		});

		var tempSelect = el('select', 'mf-set-input');
		[
			['grid', '双列并排（默认，紧凑单行）'],
			['stack', '纵向对齐（与 CPU / 内存 / 存储等宽对齐）']
		].forEach(function(opt) {
			var o = document.createElement('option');
			o.value = opt[0];
			o.textContent = opt[1];
			tempSelect.appendChild(o);
		});

		var brandInput = el('input', 'mf-set-input');
		brandInput.type = 'text';
		brandInput.maxLength = 48;
		brandInput.placeholder = '留空自动读取系统固件名（如 OpenWrt / ImmortalWrt）';

		var wpSelect = el('select', 'mf-set-input');
		[
			['bing', '必应每日 4K 风景（默认）'],
			['local', '本地目录轮播（/www/luci-static/maofan/background/）'],
			['gradient', '内置纯流体渐变（零网络请求）']
		].forEach(function(opt) {
			var o = document.createElement('option');
			o.value = opt[0];
			o.textContent = opt[1];
			wpSelect.appendChild(o);
		});

		var updCheck = document.createElement('input');
		updCheck.type = 'checkbox';
		updCheck.className = 'mf-set-checkbox';
		var updLabel = add(el('label', 'mf-set-check-row'), [
			updCheck,
			el('span', '', '开启静默版本更新提醒（每 24 小时检查一次）')
		]);

		var exportBtn = el('button', 'mf-set-link-btn', '下载备份');
		exportBtn.type = 'button';
		var importBtn = el('button', 'mf-set-link-btn', '从备份恢复');
		importBtn.type = 'button';
		var importInput = document.createElement('input');
		importInput.type = 'file';
		importInput.accept = '.json,application/json';
		importInput.style.display = 'none';

		var backupInfoBtn = el('button', 'mf-set-help-btn');
		backupInfoBtn.type = 'button';
		backupInfoBtn.setAttribute('aria-label', '查看配置备份说明');
		backupInfoBtn.setAttribute('aria-expanded', 'false');
		backupInfoBtn.setAttribute('aria-controls', 'mf-set-backup-pop');
		backupInfoBtn.title = '查看备份说明';
		backupInfoBtn.appendChild(icon('exclaim', 'mf-set-help-ico'));

		var backupPop = el('div', 'mf-set-help-pop', '备份自定义设备名称、图标、接入方式，以及已保存的主题和仪表盘设置。重装或换路由器后，可用此 JSON 文件恢复。');
		backupPop.id = 'mf-set-backup-pop';
		backupPop.setAttribute('role', 'note');
		backupPop.hidden = true;

		function setBackupPop(show) {
			var next = !!show;
			backupPop.hidden = !next;
			backupInfoBtn.setAttribute('aria-expanded', String(next));
			backupInfoBtn.classList.toggle('is-active', next);
		}

		backupInfoBtn.onclick = function(ev) {
			ev.stopPropagation();
			setBackupPop(backupPop.hidden);
		};
		backupPop.onclick = function(ev) {
			ev.stopPropagation();
		};
		modal.addEventListener('click', function() {
			if (!backupPop.hidden)
				setBackupPop(false);
		});

		var backupRow = add(el('div', 'mf-set-backup-row'), [
			add(el('span', 'mf-set-backup-title'), [
				el('span', 'mf-set-label', '配置备份与恢复'),
				backupInfoBtn
			]),
			exportBtn,
			el('span', 'mf-set-sep', '·'),
			importBtn,
			importInput,
			backupPop
		]);

		var msgEl = el('div', 'mf-set-msg', '');
		msgEl.style.display = 'none';
		msgEl.setAttribute('role', 'status');

		exportBtn.onclick = async function() {
			if (!api.configExport) {
				setMsg('当前后端暂不支持导出', true);
				return;
			}
			exportBtn.disabled = true;
			try {
				var res = await api.configExport();
				if (!res || !res.ok)
					throw Error((res && res.error) || '导出失败');
				var payload = {
					schema: res.schema || 'maofan-backup-v1',
					exported_at: res.exported_at || Math.floor(Date.now() / 1000),
					settings: res.settings || {},
					devices: res.devices || []
				};
				var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
				var url = URL.createObjectURL(blob);
				var a = document.createElement('a');
				var dt = new Date();
				var stamp = dt.getFullYear() + String(dt.getMonth() + 1).padStart(2, '0') + String(dt.getDate()).padStart(2, '0');
				a.href = url;
				a.download = 'maofan-backup-' + stamp + '.json';
				document.body.appendChild(a);
				a.click();
				document.body.removeChild(a);
				setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
				setMsg('已导出主题配置与 ' + payload.devices.length + ' 条自定义设备记录', false);
			} catch (e) {
				setMsg('导出失败：' + (e.message || e), true);
			} finally {
				exportBtn.disabled = false;
			}
		};

		importBtn.onclick = function() {
			if (saving || importing)
				return;
			importInput.value = '';
			importInput.click();
		};
		importInput.onchange = async function() {
			var file = importInput.files && importInput.files[0];
			if (!file || saving || importing)
				return;
			if (file.size > 65536) {
				setMsg('备份文件过大（上限 64 KB）', true);
				return;
			}
			if (!api.configImport) {
				setMsg('当前后端暂不支持导入', true);
				return;
			}
			importing = true;
			importBtn.disabled = true;
			var canSave = !saveBtn.disabled;
			saveBtn.disabled = true;
			setMsg('', false);
			try {
				var parsed = JSON.parse(await file.text());
				if (!parsed || (!Array.isArray(parsed.devices) &&
					(!parsed.settings || typeof parsed.settings !== 'object' || Array.isArray(parsed.settings))))
					throw Error('JSON 缺少 devices 或 settings 字段');
				var res = await api.configImport(JSON.stringify(parsed));
				if (!res || !res.ok)
					throw Error((res && res.error) || '导入失败');
				settingsEpoch++;
				needHistory = true;
				schedule(120);
				var note = '导入成功：已恢复 ' + (res.imported_devices || 0) + ' 条自定义设备记录';
				if (res.updated_settings) {
					canSave = false;
					var st = res.settings;
					if (!st && api.configExport) {
						try {
							var exported = await api.configExport();
							st = exported && exported.ok && exported.settings;
						} catch (e) {}
					}
					note += '及主题配置';
					if (st) {
						applySettings(st);
						populateForm(Object.assign({}, latest && latest.settings, st));
						canSave = true;
					} else {
						note += '。请重新打开设置查看已恢复的值';
					}
				}
				setMsg(note, false);
			} catch (e) {
				setMsg('导入失败：' + (e.message || e), true);
			} finally {
				importing = false;
				importBtn.disabled = false;
				saveBtn.disabled = !canSave;
			}
		};

		function makeField(title, nodes) {
			var f = el('div', 'mf-set-field');
			f.appendChild(el('label', 'mf-set-label', title));
			nodes.forEach(function(n) { f.appendChild(n); });
			return f;
		}

		var body = add(el('div', 'mf-upd-body mf-set-body'), [
			makeField('监控上联接口', [wanSelect, wanCustomInput, wanHint]),
			makeField('导航栏位置', [navSelect]),
			makeField('温度显示方式', [tempSelect]),
			makeField('自定义品牌标题', [brandInput]),
			makeField('登录页壁纸模式', [wpSelect]),
			updLabel,
			backupRow,
			msgEl
		]);

		var verMeta = el('span', 'mf-set-ver', 'v' + VERSION);
		var ghSvg = svgNode('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', class: 'mf-gh-ico' });
		ghSvg.appendChild(svgNode('path', {
			fill: 'currentColor',
			d: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z'
		}));
		var ghLink = el('a', 'mf-set-link mf-set-gh');
		ghLink.href = 'https://github.com/huladabang/luci-theme-maofan';
		ghLink.target = '_blank';
		ghLink.rel = 'noreferrer';
		ghLink.title = '查看 MaoFan 主题 GitHub 项目主页';
		ghLink.setAttribute('aria-label', 'GitHub 项目主页');
		ghLink.appendChild(ghSvg);

		var heartSvg = svgNode('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', class: 'mf-heart-ico' });
		heartSvg.appendChild(svgNode('path', {
			fill: 'none',
			stroke: 'currentColor',
			'stroke-width': '1.5',
			'stroke-linecap': 'round',
			'stroke-linejoin': 'round',
			d: 'M8 13.7S2 9.8 2 5.4A3.2 3.2 0 0 1 8 3.6a3.2 3.2 0 0 1 6 1.8c0 4.4-6 8.3-6 8.3z'
		}));
		var sponsorLink = el('a', 'mf-set-link mf-set-sponsor');
		sponsorLink.href = 'https://mao.fan/fadian';
		sponsorLink.target = '_blank';
		sponsorLink.rel = 'noreferrer';
		sponsorLink.title = '为爱发电 · 请作者喝杯咖啡';
		sponsorLink.setAttribute('aria-label', '赞赏支持');
		sponsorLink.appendChild(heartSvg);

		var checkUpdBtn = el('button', 'mf-set-link-btn', '检查更新');
		checkUpdBtn.type = 'button';
		var footMeta = add(el('div', 'mf-set-foot-meta'), [
			add(el('span', 'mf-set-ver-group'), [ghLink, verMeta]),
			el('span', 'mf-set-sep', '·'),
			checkUpdBtn,
			el('span', 'mf-set-sep', '·'),
			sponsorLink
		]);

		var cancelBtn = el('button', 'mf-btn mf-btn-sm', '取消');
		cancelBtn.type = 'button';
		var saveBtn = el('button', 'mf-btn mf-btn-sm mf-primary', '保存并应用');
		saveBtn.type = 'button';
		var foot = add(el('div', 'mf-upd-foot mf-set-foot'), [
			footMeta,
			add(el('div', 'mf-set-foot-actions'), [cancelBtn, saveBtn])
		]);

		checkUpdBtn.onclick = async function() {
			if (checkUpdBtn.disabled)
				return;
			checkUpdBtn.disabled = true;
			setText(checkUpdBtn, '检查中…');
			setMsg('', false);
			try {
				var updUrl = (latest && latest.update && latest.update.url) || 'https://mao.fan/openwrt/theme/latest.json';
				var info = await fetchUpdateInfo(updUrl);
				if (!info)
					throw Error('未能解析版本信息');
				if (core.compareVersion(info.version, VERSION) > 0) {
					try { localStorage.removeItem('maofan-update-dismissed'); } catch (e) {}
					applyUpdateInfo(info);
					close();
					if (updateModal)
						updateModal.open(info);
				} else {
					setMsg('当前已是最新版本 v' + VERSION, false);
				}
			} catch (e) {
				setMsg('检查更新失败，请确认外网连接后重试', true);
			} finally {
				checkUpdBtn.disabled = false;
				setText(checkUpdBtn, '检查更新');
			}
		};

		add(modal, [head, body, foot]);
		backdrop.appendChild(modal);
		root.appendChild(backdrop);

		function close() {
			setBackupPop(false);
			if (!openState)
				return;
			openState = false;
			backdrop.classList.remove('is-open');
			setTimeout(function() {
				if (!openState)
					backdrop.style.display = 'none';
			}, 180);
		}

		function populateWanOptions(curWan, ifaces) {
			wanSelect.replaceChildren();
			var known = {};
			function addOpt(val, label) {
				if (known[val])
					return;
				known[val] = true;
				var o = document.createElement('option');
				o.value = val;
				o.textContent = label;
				wanSelect.appendChild(o);
			}
			addOpt('auto', '自动识别（推荐：支持单/多 WAN 与旁路由）');
			(ifaces || []).forEach(function(it) {
				if (!it || !it.name)
					return;
				var meta = [];
				if (it.proto) meta.push(formatWanProto(it.proto));
				meta.push(it.up ? '在线' : '未连接');
				var suffix = it.name === 'lan' ? '（旁路由模式 · ' + meta.join(' / ') + '）' : ('（' + meta.join(' / ') + '）');
				addOpt(it.name, it.name + ' ' + suffix);
			});
			addOpt('lan', 'lan（强制旁路由模式）');
			addOpt('__custom__', '自定义多接口列表（如 wan1,wan2）…');

			var val = String(curWan || 'auto').trim() || 'auto';
			if (known[val] && val !== '__custom__') {
				wanSelect.value = val;
				wanCustomInput.value = '';
				wanCustomInput.style.display = 'none';
			} else {
				wanSelect.value = '__custom__';
				wanCustomInput.value = val;
				wanCustomInput.style.display = '';
			}
		}

		function setMsg(text, isErr) {
			if (!text) {
				msgEl.style.display = 'none';
				return;
			}
			msgEl.className = 'mf-set-msg ' + (isErr ? 'is-err' : 'is-ok');
			setText(msgEl, text);
			msgEl.style.display = '';
		}

		function populateForm(st) {
			populateWanOptions(st.wan || 'auto', st.interfaces || []);
			navSelect.value = st.nav_layout === 'top' ? 'top' : 'side';
			tempSelect.value = st.temp_layout === 'stack' ? 'stack' : 'grid';
			brandInput.value = st.brand_title || '';
			var wm = st.wallpaper_mode || 'bing';
			wpSelect.value = (wm === 'local' || wm === 'gradient') ? wm : 'bing';
			updCheck.checked = st.update_check !== false;
		}

		function applySettings(st) {
			if (latest)
				latest.settings = Object.assign({}, latest.settings || {}, st);
			if (st.nav_layout === 'top') {
				document.documentElement.setAttribute('data-nav', 'top');
				document.querySelectorAll('#topmenu li.mf-branch.mf-open').forEach(function(b) {
					b.classList.remove('mf-open');
				});
			} else {
				document.documentElement.removeAttribute('data-nav');
			}
			if (typeof st.brand_title === 'string') {
				var nextBrand = st.brand_title || (latest && latest.board && latest.board.release && latest.board.release.distribution) || 'OpenWrt';
				document.querySelectorAll('.mf-brand-name').forEach(function(n) {
					setText(n, nextBrand);
				});
			}
			if (latest)
				updateView(latest);
		}

		closeBtn.onclick = close;
		cancelBtn.onclick = close;
		backdrop.onclick = function(ev) {
			if (ev.target === backdrop)
				close();
		};

		saveBtn.onclick = async function() {
			if (saving || importing || saveBtn.disabled || !api.settingsSave)
				return;
			var wanVal = wanSelect.value === '__custom__'
				? String(wanCustomInput.value || '').trim()
				: wanSelect.value;
			if (!wanVal)
				wanVal = 'auto';
			saving = true;
			saveBtn.disabled = true;
			setText(saveBtn, '保存中…');
			setMsg('', false);
			try {
				var res = await api.settingsSave({
					wan: wanVal,
					nav_layout: navSelect.value === 'top' ? 'top' : 'side',
					temp_layout: tempSelect.value === 'stack' ? 'stack' : 'grid',
					brand_title: String(brandInput.value || '').trim(),
					wallpaper_mode: wpSelect.value || 'bing',
					update_check: !!updCheck.checked
				});
				if (!res || res.ok === false)
					throw Error((res && res.error) || '保存失败');
				settingsEpoch++;
				setMsg('已保存并生效' + (res.restarted ? '，正在重新采集上联数据…' : ''), false);
				if (res.settings)
					applySettings(res.settings);
				selectedWanName = null;
				needHistory = true;
				samples = [];
				schedule(300);
				setTimeout(close, 700);
			} catch (e) {
				setMsg('保存失败：' + (e.message || e), true);
			} finally {
				saving = false;
				saveBtn.disabled = false;
				setText(saveBtn, '保存并应用');
			}
		};

		return {
			open: function() {
				populateForm((latest && latest.settings) || {});
				saveBtn.disabled = saving || importing;
				setBackupPop(false);
				setMsg('', false);
				openState = true;
				backdrop.style.display = 'flex';
				requestAnimationFrame(function() {
					backdrop.classList.add('is-open');
				});
			},
			close: close,
			handleEscape: function() {
				if (!backupPop.hidden) {
					setBackupPop(false);
					return;
				}
				close();
			},
			isOpen: function() { return openState; }
		};
	}

	function applyUpdateInfo(info) {
		if (!info || !ui || !ui.updatePill)
			return;
		if (core.compareVersion(info.version, VERSION) <= 0) {
			ui.updatePill.style.display = 'none';
			return;
		}
		var dismissed = '';
		try { dismissed = localStorage.getItem('maofan-update-dismissed') || ''; } catch (e) {}
		if (dismissed === info.version) {
			ui.updatePill.style.display = 'none';
			return;
		}
		latestUpdateInfo = info;
		setText(ui.updatePill, '新版本 v' + info.version + ' ↑');
		ui.updatePill.style.display = '';
	}

	function fetchUpdateInfo(url) {
		if (typeof fetch !== 'function' || !/^https?:\/\//i.test(String(url || '').trim()))
			return Promise.reject(Error('无法请求更新源'));
		var cleanUrl = String(url).trim();
		var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
		var tId = ctrl ? setTimeout(function() { ctrl.abort(); }, 4500) : null;
		return fetch(cleanUrl, {
			method: 'GET',
			cache: 'no-store',
			signal: ctrl ? ctrl.signal : undefined
		}).then(function(resp) {
			if (!resp.ok)
				throw Error('HTTP ' + resp.status);
			return resp.json();
		}).then(function(data) {
			var info = normalizeUpdatePayload(data);
			try {
				localStorage.setItem('maofan-update-cache', JSON.stringify({
					url: cleanUrl,
					ts: Date.now(),
					info: info
				}));
			} catch (e) {}
			return info;
		}).finally(function() {
			if (tId)
				clearTimeout(tId);
		});
	}

	function maybeCheckUpdate(cfgObj) {
		if (updateChecked || !cfgObj || cfgObj.enabled === false || !cfgObj.url)
			return;
		updateChecked = true;
		var url = String(cfgObj.url).trim();
		if (!/^https?:\/\//i.test(url))
			return;

		var nowMs = Date.now();
		try {
			var cachedRaw = localStorage.getItem('maofan-update-cache');
			if (cachedRaw) {
				var cached = JSON.parse(cachedRaw);
				if (cached && cached.url === url && (nowMs - (cached.ts || 0)) < 86400000) {
					if (cached.info)
						applyUpdateInfo(cached.info);
					return;
				}
			}
		} catch (e) {}

		if (typeof fetch !== 'function')
			return;

		setTimeout(function() {
			if (stopped)
				return;
			fetchUpdateInfo(url).then(function(info) {
				if (info && !stopped)
					applyUpdateInfo(info);
			}).catch(function() {
				// Quietly ignore offline / 404 / timeout without disturbing the user
			});
		}, 1500);
	}

	async function triggerNat() {
		try {
			await api.nat();
			errorText = '';
			schedule(300);
		} catch (e) {
			errorText = '无法开始检测：' + (e.message || e);
			if (latest)
				updateView(latest);
		}
	}

	function ensureSkeleton() {
		if (ui)
			return ui;

		root.replaceChildren();

		// Top bar: Model + optional Update Pill + Reboot
		var modelEl = el('strong', 'mf-model', 'OpenWrt');
		var updatePill = el('button', 'mf-update-pill', '');
		updatePill.type = 'button';
		updatePill.style.display = 'none';
		updatePill.title = '查看新版本更新说明';
		updatePill.onclick = function() {
			if (latestUpdateInfo && updateModal)
				updateModal.open(latestUpdateInfo);
		};
		var topLeft = add(el('div', 'mf-top-left'), [modelEl, updatePill]);
		var rebootBtn = button('重启路由器', async function() {
			try {
				await api.reboot();
			} catch (e) {
				errorText = '重启失败：' + (e.message || e);
				if (latest)
					updateView(latest);
			}
		}, 'mf-btn mf-primary mf-reboot-btn', 'reboot');
		var top = add(el('div', 'mf-top'), [topLeft, rebootBtn]);
		top.style.display = 'none';

		// Status banner
		var statusDot = el('span', 'mf-pulse-dot');
		var statusWanText = el('strong', '', '网络检测中');
		var statusDevText = el('span', '', '0 台已发现设备');
		var statusUptimeText = el('span', '', '已运行 —');
		var statusHaSep = el('span', 'mf-status-sep', '');
		var statusHaBadge = el('span', 'mf-status-pill', '');
		var statusHaItem = add(el('span', 'mf-status-item'), [statusHaBadge]);
		statusHaSep.style.display = 'none';
		statusHaItem.style.display = 'none';
		var statusPonSep = el('span', 'mf-status-sep', '');
		var statusPonBadge = el('span', 'mf-status-pill is-info', '');
		var statusPonItem = add(el('span', 'mf-status-item'), [statusPonBadge]);
		statusPonSep.style.display = 'none';
		statusPonItem.style.display = 'none';
		var statusEl = add(el('div', 'mf-status'), [
			add(el('span', 'mf-status-item'), [statusDot, statusWanText]),
			el('span', 'mf-status-sep', ''),
			add(el('span', 'mf-status-item'), [icon('devices', 'mf-status-ico'), statusDevText]),
			el('span', 'mf-status-sep', ''),
			add(el('span', 'mf-status-item'), [icon('clock', 'mf-status-ico'), statusUptimeText]),
			statusHaSep,
			statusHaItem,
			statusPonSep,
			statusPonItem
		]);
		statusEl.style.display = 'none';

		var errorEl = el('div', 'mf-notice warn', '');
		errorEl.style.display = 'none';

		// 4 KPI metric cards
		function makeRateCard(title, iconName, colorCls, noteText) {
			var c = el('section', 'mf-card mf-kpi');
			var head = add(el('div', 'mf-kpi-head'), [
				icon(iconName, 'mf-kpi-ico ' + colorCls),
				el('span', 'mf-kpi-title', title)
			]);
			var numEl = el('span', 'mf-kpi-num ' + colorCls, '—');
			var unitEl = el('span', 'mf-kpi-unit', '');
			var valWrap = add(el('div', 'mf-kpi-val'), [numEl, unitEl]);
			var noteEl = el('div', 'mf-note', noteText);
			add(c, [head, valWrap, noteEl]);
			return { card: c, numEl: numEl, unitEl: unitEl, noteEl: noteEl };
		}

		var downCard = makeRateCard('下载速率', 'down', 'mf-down', 'WAN 实际接收速率');
		var upCard = makeRateCard('上传速率', 'up', 'mf-up', 'WAN 实际发送速率');

		// Connections KPI card (clickable to open live connections monitor)
		var connCard = el('section', 'mf-card mf-kpi mf-kpi-clickable');
		connCard.setAttribute('role', 'button');
		connCard.setAttribute('tabindex', '0');
		connCard.title = '点击查看实时连接明细';
		var connHead = add(el('div', 'mf-kpi-head'), [
			icon('link', 'mf-kpi-ico'),
			el('span', 'mf-kpi-title', '连接数'),
			el('span', 'mf-kpi-link', '查看明细 ›')
		]);
		var connNumEl = el('span', 'mf-kpi-num', '—');
		var connMaxEl = el('span', 'mf-kpi-max', '');
		var connValWrap = add(el('div', 'mf-kpi-val'), [connNumEl, connMaxEl]);
		var connFill = el('div', 'mf-bar-fill mf-bar-down');
		var connPctEl = el('span', 'mf-bar-pct', '0%');
		var connBarWrap = add(el('div', 'mf-bar-row'), [
			add(el('div', 'mf-bar-track'), [connFill]),
			connPctEl
		]);
		add(connCard, [connHead, connValWrap, connBarWrap]);
		connCard.onclick = function() {
			if (connModal)
				connModal.open('');
		};
		connCard.onkeydown = function(ev) {
			if (ev.key === 'Enter' || ev.key === ' ') {
				ev.preventDefault();
				if (connModal)
					connModal.open('');
			}
		};

		// NAT KPI card with capsule badge + compact refresh button
		var natCard = el('section', 'mf-card mf-kpi');
		var natBtn = button('刷新', triggerNat, 'mf-btn mf-btn-xs', 'refresh');
		natBtn.title = '重新检测 NAT 类型';
		var natTitleEl = el('span', 'mf-kpi-title', 'NAT 类型');
		var natHead = add(el('div', 'mf-kpi-head'), [
			icon('nat', 'mf-kpi-ico'),
			natTitleEl,
			natBtn
		]);
		var natBadge = el('span', 'mf-badge muted', '尚未检测');
		var natValWrap = add(el('div', 'mf-kpi-val mf-kpi-badge-wrap'), [natBadge]);
		var natNote = el('span', 'mf-note', '等待检测');
		var natExtLink = el('a', 'mf-kpi-ext-link', '测 NAT ↗');
		natExtLink.href = 'https://mao.fan/mynat';
		natExtLink.target = '_blank';
		natExtLink.rel = 'noreferrer';
		natExtLink.title = '前往 mao.fan/mynat 在线检测 NAT 类型';
		var natFoot = add(el('div', 'mf-nat-foot'), [natNote, natExtLink]);
		add(natCard, [natHead, natValWrap, natFoot]);

		var metrics = add(el('div', 'mf-metrics'), [
			downCard.card,
			upCard.card,
			connCard,
			natCard
		]);

		// Full-width Hardware Ports Strip Card (Ethernet + USB)
		var portsCard = el('section', 'mf-card mf-ports-bar-card');
		var portsActivePill = el('span', 'mf-pill-muted', '');
		var portsHeadLeft = add(el('div', 'mf-card-title-left'), [
			icon('wired', 'mf-card-ico'),
			el('h3', '', '物理接口'),
			portsActivePill
		]);
		var portsLegend = add(el('span', 'mf-ports-legend'), [
			add(el('span', 'mf-legend-item'), [el('i', 'mf-dot is-up'), document.createTextNode('已连接')]),
			add(el('span', 'mf-legend-item'), [el('i', 'mf-dot is-down'), document.createTextNode('未连接')])
		]);
		var portsCardHead = add(el('div', 'mf-card-head mf-ports-card-head'), [portsHeadLeft, portsLegend]);
		var ethStripEl = el('div', 'mf-eth-strip');
		var portsDivider = el('div', 'mf-ports-divider');
		var usbStripEl = el('div', 'mf-usb-strip');
		var hwPortsRow = add(el('div', 'mf-hwports-row'), [ethStripEl, portsDivider, usbStripEl]);
		add(portsCard, [portsCardHead, hwPortsRow]);

		// Traffic chart card (5m / 15m real-time rate + Today 24h / 7-day whole-home totals)
		var trafficCard = el('section', 'mf-card mf-equal-card');
		var trafficSubEl = el('span', 'mf-title-sub', '');
		trafficSubEl.style.display = 'none';
		var trafficHeadLeft = add(el('div', 'mf-card-title-left'), [
			icon('chart', 'mf-card-ico mf-down'),
			el('h3', '', '实时流量'),
			trafficSubEl
		]);
		var trafficViewBtns = {};
		function makeTrafficBtn(key, label) {
			var b = el('button', 'mf-seg-btn' + (key === '15m' ? ' is-active' : ''), label);
			b.type = 'button';
			b.onclick = function() {
				trafficView = key;
				renderTrafficChart();
			};
			trafficViewBtns[key] = b;
			return b;
		}
		var trafficIfaceSeg = el('div', 'mf-seg mf-seg-xs mf-traffic-iface-seg');
		trafficIfaceSeg.style.display = 'none';
		var trafficTools = add(el('div', 'mf-traffic-tools'), [
			trafficIfaceSeg,
			add(el('span', 'mf-legend-pair'), [
				add(el('span', 'mf-legend-chip'), [el('i', 'mf-line-mark down'), document.createTextNode('下载')]),
				add(el('span', 'mf-legend-chip'), [el('i', 'mf-line-mark up'), document.createTextNode('上传')])
			]),
			add(el('div', 'mf-seg'), [
				makeTrafficBtn('5m', '5 分钟'),
				makeTrafficBtn('15m', '15 分钟'),
				makeTrafficBtn('today', '今日'),
				makeTrafficBtn('7d', '7 天')
			])
		]);
		var trafficLiveDown = el('strong', 'mf-down', '—');
		var trafficLiveUp = el('strong', 'mf-up', '—');
		var trafficPeakEl = el('strong', '', '—');
		var trafficAvgEl = el('strong', '', '—');
		var trafficSampleInfo = el('span', 'mf-note mf-traffic-pulse', '实时采样');
		var trafficStatsStrip = add(el('div', 'mf-traffic-stats'), [
			add(el('div', 'mf-tstat-item'), [el('span', 'mf-note', '当前 ↓'), trafficLiveDown]),
			add(el('div', 'mf-tstat-item'), [el('span', 'mf-note', '当前 ↑'), trafficLiveUp]),
			add(el('div', 'mf-tstat-item'), [el('span', 'mf-note', '窗口峰值 ↓/↑'), trafficPeakEl]),
			add(el('div', 'mf-tstat-item'), [el('span', 'mf-note', '窗口均值 ↓/↑'), trafficAvgEl]),
			trafficSampleInfo
		]);
		var chartWrap = el('div', 'mf-chart-wrap');
		var chartCtrl = createTrafficChart(chartWrap);
		add(trafficCard, [add(el('div', 'mf-card-head'), [trafficHeadLeft, trafficTools]), trafficStatsStrip, chartWrap]);

		// Internet info card (aligned strictly to match Traffic chart height)
		var internetCard = el('section', 'mf-card mf-equal-card mf-internet-card');
		var wanTabsEl = el('div', 'mf-seg mf-seg-xs mf-wan-tabs');
		wanTabsEl.style.display = 'none';
		var wanProtoDot = el('i', 'mf-proto-dot');
		var wanProtoText = el('span', '', '');
		var wanProtoPill = add(el('span', 'mf-inet-pill'), [wanProtoDot, wanProtoText]);
		var internetHeadExtra = add(el('div', 'mf-inet-head-extra'), [wanTabsEl, wanProtoPill]);

		function makeInfoRow(label) {
			var labelEl = el('span', 'mf-row-label', label);
			var valEl = el('strong', 'mf-row-val', '—');
			var rowEl = add(el('div', 'mf-row'), [labelEl, valEl]);
			return { row: rowEl, labelEl: labelEl, valEl: valEl };
		}
		var wanIpRow = makeInfoRow('WAN IPv4');
		var pubIpRow = makeInfoRow('公网 IPv4');
		var gwRow = makeInfoRow('默认网关');
		var gwLatPill = el('span', 'mf-badge-sm muted mf-gw-lat-pill', '—');
		var gwLatRow = add(el('div', 'mf-row'), [
			el('span', 'mf-row-label', '网关延迟'),
			gwLatPill
		]);
		var dnsValEl = el('div', 'mf-dns-list');
		var dnsRow = {
			row: add(el('div', 'mf-row'), [el('span', 'mf-row-label', 'DNS 服务器'), dnsValEl]),
			valEl: dnsValEl
		};
		var ipv6ValEl = el('div', 'mf-ipv6-val');
		var ipv6Row = {
			row: add(el('div', 'mf-row mf-row-ipv6'), [el('span', 'mf-row-label', 'IPv6'), ipv6ValEl]),
			valEl: ipv6ValEl
		};
		var wanSessionRow = makeInfoRow('会话累计');
		var wanOverviewStrip = el('div', 'mf-wan-overview-strip');
		wanOverviewStrip.style.display = 'none';
		var internetRows = add(el('div', 'mf-internet-rows'), [
			wanIpRow.row,
			pubIpRow.row,
			gwRow.row,
			gwLatRow,
			dnsRow.row,
			ipv6Row.row,
			wanSessionRow.row
		]);

		add(internetCard, [
			cardHeader('globe', '上网信息', '', internetHeadExtra),
			wanOverviewStrip,
			internetRows
		]);

		// Clients card (Online / Offline tabs + Month / Today traffic period switch)
		var devicesCard = el('section', 'mf-card mf-devices-card');
		var tabOnlineBtn = el('button', 'mf-seg-btn is-active', '在线 0');
		tabOnlineBtn.type = 'button';
		tabOnlineBtn.onclick = function() {
			clientTabMode = 'online';
			showAllDevices = false;
			if (latest) updateView(latest);
		};
		var tabOfflineBtn = el('button', 'mf-seg-btn', '离线 0');
		tabOfflineBtn.type = 'button';
		tabOfflineBtn.onclick = function() {
			clientTabMode = 'offline';
			wifiFilter = null;
			showAllDevices = false;
			if (latest) updateView(latest);
		};
		// #36: Compact sort dropdown button (replaces bulky 3-segment strip)
		var SORT_OPTS = [
			['rate', '按速率', '按实时速率', '活跃优先 · 待机防跳动'],
			['traffic', '按流量', '按累计流量', '按今日 / 本月总流量降序'],
			['name', '按名称', '按设备名称', '字母顺序固定不变']
		];
		var sortLabelEl = el('span', '', '按速率');
		var sortTrigger = add(el('button', 'mf-sort-trigger'), [
			icon('sort', 'mf-sort-ico'),
			sortLabelEl,
			icon('chevDown', 'mf-sort-chev')
		]);
		sortTrigger.type = 'button';
		sortTrigger.title = '切换客户端排序方式';
		var sortMenu = el('div', 'mf-sort-menu');
		var sortWrap = add(el('div', 'mf-sort-wrap'), [sortTrigger, sortMenu]);
		var sortBtns = {};
		SORT_OPTS.forEach(function(item) {
			var checkMark = el('span', 'mf-sort-check', '✓');
			var optBtn = add(el('button', 'mf-sort-opt' + (clientSortMode === item[0] ? ' is-active' : '')), [
				add(el('span', 'mf-sort-opt-main'), [
					el('strong', '', item[2]),
					el('span', 'mf-sort-opt-sub', item[3])
				]),
				checkMark
			]);
			optBtn.type = 'button';
			optBtn.onclick = function(ev) {
				ev.stopPropagation();
				clientSortMode = item[0];
				try { localStorage.setItem('maofan.clientSort', clientSortMode); } catch (e) {}
				sortWrap.classList.remove('is-open');
				if (latest) updateView(latest);
			};
			sortBtns[item[0]] = { btn: optBtn, shortLabel: item[1] };
			sortMenu.appendChild(optBtn);
		});
		sortTrigger.onclick = function(ev) {
			ev.stopPropagation();
			sortWrap.classList.toggle('is-open');
		};

		var periodBtnToday = el('button', 'mf-seg-btn is-active', '今日');
		periodBtnToday.type = 'button';
		periodBtnToday.onclick = function() {
			trafficPeriodMode = 'today';
			if (latest) updateView(latest);
		};
		var periodBtnMonth = el('button', 'mf-seg-btn', '本月');
		periodBtnMonth.type = 'button';
		periodBtnMonth.onclick = function() {
			trafficPeriodMode = 'period';
			if (latest) updateView(latest);
		};
		var devHeadRight = add(el('div', 'mf-dev-head-right'), [
			sortWrap,
			add(el('div', 'mf-seg mf-seg-xs'), [periodBtnToday, periodBtnMonth])
		]);
		var wifiFilterText = el('span', '', '');
		var wifiFilterClear = el('button', 'mf-wf-filter-clear', '清除筛选 ×');
		wifiFilterClear.type = 'button';
		wifiFilterClear.onclick = function() {
			wifiFilter = null;
			if (latest) updateView(latest);
		};
		var wifiFilterBar = add(el('div', 'mf-wf-filter-bar'), [
			icon('wifi', 'mf-wf-filter-ico'),
			wifiFilterText,
			wifiFilterClear
		]);
		wifiFilterBar.style.display = 'none';
		var devHeaderLeft = add(el('div', 'mf-card-title-left'), [
			icon('devices', 'mf-card-ico'),
			el('h3', '', '客户端'),
			add(el('div', 'mf-seg mf-seg-xs mf-client-tabs'), [tabOnlineBtn, tabOfflineBtn])
		]);
		var devHead = add(el('div', 'mf-card-head'), [devHeaderLeft, devHeadRight]);

		var tableWrap = el('div', 'mf-table-wrap');
		var table = el('table', 'mf-table');
		var headRow = el('tr');
		var colAccessTh = el('th', '', '接入方式');
		var colDownTh = el('th', '', '下载');
		var colUpTh = el('th', '', '上传');
		var colLastSeenTh = el('th', '', '最后在线');
		colLastSeenTh.style.display = 'none';
		var totalColTh = el('th', 'is-right', '今日流量');
		add(headRow, [el('th', '', '设备'), colAccessTh, colDownTh, colUpTh, colLastSeenTh, totalColTh]);
		table.appendChild(add(el('thead'), [headRow]));
		var tableBody = el('tbody');
		table.appendChild(tableBody);
		tableWrap.appendChild(table);

		var emptyClientsEl = el('p', 'mf-note mf-empty', '暂无已发现设备');
		emptyClientsEl.style.display = 'none';
		var toggleMoreBtn = el('button', 'mf-more-btn', '');
		toggleMoreBtn.type = 'button';
		toggleMoreBtn.style.display = 'none';
		toggleMoreBtn.onclick = function() {
			showAllDevices = !showAllDevices;
			if (latest)
				updateView(latest);
		};
		var nlbwNoticeEl = add(el('div', 'mf-notice warn'), [
			icon('alert', 'mf-notice-svg'),
			el('span', '', '暂未检测到 nlbwmon 或内核 conntrack 流量计数，单设备流量暂不可用。')
		]);
		nlbwNoticeEl.style.display = 'none';

		var offloadDismissed = false;
		try { offloadDismissed = sessionStorage.getItem('maofan-offload-notice-dismissed') === '1'; } catch (e) {}
		var offloadCloseBtn = el('button', 'mf-notice-close', '×');
		offloadCloseBtn.type = 'button';
		offloadCloseBtn.title = '本次会话不再提示';
		offloadCloseBtn.setAttribute('aria-label', '关闭提示');
		var offloadNoticeText = el('span', '', '');
		var offloadNoticeEl = add(el('div', 'mf-notice info mf-notice-dismissible'), [
			icon('info', 'mf-notice-svg'),
			offloadNoticeText,
			offloadCloseBtn
		]);
		offloadNoticeEl.style.display = 'none';
		offloadCloseBtn.onclick = function() {
			offloadDismissed = true;
			offloadNoticeEl.style.display = 'none';
			try { sessionStorage.setItem('maofan-offload-notice-dismissed', '1'); } catch (e) {}
		};

		add(devicesCard, [devHead, wifiFilterBar, tableWrap, emptyClientsEl, toggleMoreBtn, nlbwNoticeEl, offloadNoticeEl]);

		// Router hardware status card (strict 4-column alignment for bar metrics)
		var hwCard = el('section', 'mf-card mf-hw-card');

		var cpuPctEl = el('strong', 'mf-hw-pct', '—');
		var cpuSegs = [];
		var cpuSegBox = el('div', 'mf-cpu-segs');
		for (var ci = 0; ci < 6; ci++) {
			var seg = el('span', 'mf-cpu-seg');
			cpuSegs.push(seg);
			cpuSegBox.appendChild(seg);
		}
		var cpuSpecEl = el('span', 'mf-note mf-hw-right', '');
		var hwCpuRow = add(el('div', 'mf-hw-row mf-hw-metric-grid'), [
			el('span', 'mf-hw-label', 'CPU'),
			cpuPctEl,
			cpuSegBox,
			cpuSpecEl
		]);

		var memPctEl = el('strong', 'mf-hw-pct', '—');
		var memBarFill = el('div', 'mf-bar-fill mf-bar-down');
		var memDetailEl = el('span', 'mf-note mf-hw-right', '');
		var hwMemRow = add(el('div', 'mf-hw-row mf-hw-metric-grid'), [
			el('span', 'mf-hw-label', '内存'),
			memPctEl,
			add(el('div', 'mf-bar-track mf-hw-bar'), [memBarFill]),
			memDetailEl
		]);

		var storagePctEl = el('strong', 'mf-hw-pct', '—');
		var storageFill = el('div', 'mf-bar-fill mf-bar-down');
		var storageValEl = el('span', 'mf-note mf-hw-right', '—');
		var hwStorageRow = add(el('div', 'mf-hw-row mf-hw-metric-grid'), [
			el('span', 'mf-hw-label', '存储'),
			storagePctEl,
			add(el('div', 'mf-bar-track mf-hw-bar'), [storageFill]),
			storageValEl
		]);

		var tempGrid = el('div', 'mf-temp-grid');
		var hwTempBlock = add(el('div', 'mf-hw-row mf-hw-temp-grid'), [
			el('span', 'mf-hw-label', '温度'),
			tempGrid
		]);

		var featuresWrap = el('div', 'mf-features-row');

		add(hwCard, [
			cardHeader('router', '路由器状态', ''),
			hwCpuRow,
			hwMemRow,
			hwStorageRow,
			hwTempBlock,
			featuresWrap
		]);

		// Wireless Summary Card (auto falls back to Quick Links on wired/x86 routers)
		var urls = api.urls || {};
		var wifiCard = el('section', 'mf-card mf-wifi-card');
		var wifiManageLink = el('a', 'mf-card-link', '管理 ›');
		wifiManageLink.href = urls.wireless || '/cgi-bin/luci/admin/network/wireless';
		var wifiCardHead = cardHeader('wifi', '无线网络', 'mf-down', wifiManageLink);
		var wifiListEl = el('div', 'mf-wifi-list');
		add(wifiCard, [wifiCardHead, wifiListEl]);

		var quickCard = el('section', 'mf-card mf-quick-card');
		var quickGrid = add(el('div', 'mf-quick-grid'), [
			add(el('a', 'mf-quick-item'), [icon('wired', 'mf-ico'), el('span', '', '网络接口')]),
			add(el('a', 'mf-quick-item'), [icon('alert', 'mf-ico'), el('span', '', '防火墙')]),
			add(el('a', 'mf-quick-item'), [icon('clock', 'mf-ico'), el('span', '', '系统日志')]),
			add(el('a', 'mf-quick-item'), [icon('disk', 'mf-ico'), el('span', '', '软件包')])
		]);
		quickGrid.children[0].href = urls.network || '/cgi-bin/luci/admin/network/network';
		quickGrid.children[1].href = urls.firewall || '/cgi-bin/luci/admin/network/firewall';
		quickGrid.children[2].href = urls.syslog || '/cgi-bin/luci/admin/status/syslog';
		quickGrid.children[3].href = urls.software || '/cgi-bin/luci/admin/system/package-manager';
		add(quickCard, [cardHeader('devices', '常用入口', ''), quickGrid]);
		quickCard.style.display = 'none';

		var rightBottomCol = add(el('div', 'mf-col-right-bottom'), [
			hwCard,
			wifiCard,
			quickCard
		]);

		var rowMid = add(el('div', 'mf-row-mid'), [
			trafficCard,
			internetCard
		]);
		var rowBottom = add(el('div', 'mf-row-bottom is-aligned'), [
			devicesCard,
			rightBottomCol
		]);

		// HA Cluster & MWAN3 summary + Compact Merged Topology + Rich QoS/Audit Sankey Card
		var haCard = el('section', 'mf-card mf-ha-card');
		var haRolePill = el('span', 'mf-badge muted', '未运行');
		var haCardHead = cardHeader('router', '双机高可用与多线策略', 'mf-up', haRolePill);
		var haBody = el('div', 'mf-ha-grid-body');
		add(haCard, [haCardHead, haBody]);
		haCard.style.display = 'none';

		var switchCard = el('section', 'mf-card mf-topo-card');
		var switchModelPill = el('span', 'mf-pill-muted', '');
		var switchOnlinePill = el('span', 'mf-badge muted', '检测中');
		var switchDetailBtn = el('button', 'mf-topo-port-toggle', '端口列表 ▾');
		switchDetailBtn.type = 'button';
		var switchOpenLink = el('a', 'mf-kpi-ext-link', '交换机管理 ↗');
		switchOpenLink.target = '_blank';
		switchOpenLink.rel = 'noreferrer';
		var switchHeadRight = add(el('div', 'mf-sw-head-right'), [switchOnlinePill, switchDetailBtn, switchOpenLink]);
		var switchHeadLeft = add(el('div', 'mf-card-title-left'), [
			icon('wired', 'mf-card-ico mf-down'),
			el('h3', '', '全屋网络拓扑与三机端口'),
			switchModelPill
		]);
		var switchCardHead = add(el('div', 'mf-card-head'), [switchHeadLeft, switchHeadRight]);
		var topoSvgWrap = el('div', 'mf-topo-svg-wrap');
		var topoInspector = el('div', 'mf-topo-inspector', '悬停拓扑图中任意端口查看实时收发速率与累计流量 · 点击有线口可标注对端设备');
		var switchPortsGrid = el('div', 'mf-all-ports-cols');
		switchPortsGrid.style.display = 'none';
		var switchFootNote = el('div', 'mf-note mf-sw-foot', '');
		switchFootNote.style.display = 'none';
		add(switchCard, [switchCardHead, topoSvgWrap, topoInspector, switchPortsGrid, switchFootNote]);
		switchCard.style.display = 'none';

		var qosCard = el('section', 'mf-card mf-qos-viz-card');
		var qosCardHead = el('div', 'mf-card-head');
		var qosBody = el('div', 'mf-qos-viz-card');
		add(qosCard, [qosCardHead, qosBody]);
		qosCard.style.display = 'none';

		var rowCluster = add(el('div', 'mf-row-cluster-stack'), [
			haCard,
			switchCard,
			qosCard
		]);
		rowCluster.style.display = 'none';

		add(root, [top, statusEl, errorEl, metrics, rowMid, rowCluster, rowBottom, portsCard]);

		var overlayHelpers = {
			icon: icon,
			guessIcon: guessDeviceIcon
		};
		updateModal = createUpdateModal();
		settingsModal = createSettingsModal();
		connModal = overlays.createConnectionsModal(root, api, overlayHelpers);
		deviceDrawer = overlays.createDeviceDrawer(root, api, overlayHelpers, {
			onViewConnections: function(target) {
				if (connModal)
					connModal.open(target);
			},
			onSaved: function() {
				schedule(80);
			},
			onChange: function(mac) {
				selectedMac = mac;
				rowMap.forEach(function(entry, key) {
					entry.tr.classList.toggle('is-selected', key === selectedMac);
				});
			}
		});

		ui = {
			modelEl: modelEl,
			updatePill: updatePill,
			statusEl: statusEl,
			statusDot: statusDot,
			statusWanText: statusWanText,
			statusDevText: statusDevText,
			statusUptimeText: statusUptimeText,
			statusHaSep: statusHaSep,
			statusHaItem: statusHaItem,
			statusHaBadge: statusHaBadge,
			statusPonSep: statusPonSep,
			statusPonItem: statusPonItem,
			statusPonBadge: statusPonBadge,
			errorEl: errorEl,
			downNum: downCard.numEl,
			downUnit: downCard.unitEl,
			downNote: downCard.noteEl,
			upNum: upCard.numEl,
			upUnit: upCard.unitEl,
			upNote: upCard.noteEl,
			connNum: connNumEl,
			connMax: connMaxEl,
			connFill: connFill,
			connPct: connPctEl,
			natBadge: natBadge,
			natNote: natNote,
			natBtn: natBtn,
			natCard: natCard,
			natTitleEl: natTitleEl,
			portsCard: portsCard,
			portsActivePill: portsActivePill,
			hwPortsRow: hwPortsRow,
			ethStripEl: ethStripEl,
			portsDivider: portsDivider,
			usbStripEl: usbStripEl,
			trafficSubEl: trafficSubEl,
			trafficViewBtns: trafficViewBtns,
			trafficIfaceSeg: trafficIfaceSeg,
			trafficStatsStrip: trafficStatsStrip,
			trafficLiveDown: trafficLiveDown,
			trafficLiveUp: trafficLiveUp,
			trafficPeakEl: trafficPeakEl,
			trafficAvgEl: trafficAvgEl,
			trafficSampleInfo: trafficSampleInfo,
			chart: chartCtrl,
			wanTabsEl: wanTabsEl,
			wanOverviewStrip: wanOverviewStrip,
			wanSessionEl: wanSessionRow.valEl,
			wanProtoPill: wanProtoPill,
			wanProtoDot: wanProtoDot,
			wanProtoText: wanProtoText,
			wanIpLabel: wanIpRow.labelEl,
			wanIpEl: wanIpRow.valEl,
			pubIpEl: pubIpRow.valEl,
			gwEl: gwRow.valEl,
			gwLatPill: gwLatPill,
			dnsEl: dnsRow.valEl,
			ipv6El: ipv6Row.valEl,
			devicesCard: devicesCard,
			tabOnlineBtn: tabOnlineBtn,
			tabOfflineBtn: tabOfflineBtn,
			sortWrap: sortWrap,
			sortLabelEl: sortLabelEl,
			sortBtns: sortBtns,
			wifiFilterBar: wifiFilterBar,
			wifiFilterText: wifiFilterText,
			periodBtnMonth: periodBtnMonth,
			periodBtnToday: periodBtnToday,
			colAccessTh: colAccessTh,
			colDownTh: colDownTh,
			colUpTh: colUpTh,
			colLastSeenTh: colLastSeenTh,
			totalColTh: totalColTh,
			tableBody: tableBody,
			emptyClientsEl: emptyClientsEl,
			toggleMoreBtn: toggleMoreBtn,
			nlbwNoticeEl: nlbwNoticeEl,
			offloadNoticeEl: offloadNoticeEl,
			offloadNoticeText: offloadNoticeText,
			isOffloadDismissed: function() { return offloadDismissed; },
			rowBottom: rowBottom,
			hwCard: hwCard,
			cpuPctEl: cpuPctEl,
			cpuSegs: cpuSegs,
			cpuSpecEl: cpuSpecEl,
			memPctEl: memPctEl,
			memBarFill: memBarFill,
			memDetailEl: memDetailEl,
			storagePctEl: storagePctEl,
			storageValEl: storageValEl,
			storageFill: storageFill,
			tempGrid: tempGrid,
			featuresWrap: featuresWrap,
			wifiCard: wifiCard,
			wifiListEl: wifiListEl,
			quickCard: quickCard,
			rowCluster: rowCluster,
			haCard: haCard,
			haRolePill: haRolePill,
			haBody: haBody,
			switchCard: switchCard,
			switchModelPill: switchModelPill,
			switchOnlinePill: switchOnlinePill,
			switchDetailBtn: switchDetailBtn,
			switchOpenLink: switchOpenLink,
			topoSvgWrap: topoSvgWrap,
			topoInspector: topoInspector,
			switchPortsGrid: switchPortsGrid,
			switchFootNote: switchFootNote,
			qosCard: qosCard,
			qosCardHead: qosCardHead,
			qosBody: qosBody
		};
		switchDetailBtn.onclick = function() {
			showFullPortsGrid = !showFullPortsGrid;
			switchDetailBtn.textContent = showFullPortsGrid ? '收起列表 ▴' : '端口列表 ▾';
			switchPortsGrid.style.display = showFullPortsGrid ? '' : 'none';
			switchFootNote.style.display = showFullPortsGrid ? '' : 'none';
		};
		return ui;
	}

	function renderTrafficChart() {
		if (!ui)
			return;
		Object.keys(ui.trafficViewBtns).forEach(function(k) {
			ui.trafficViewBtns[k].classList.toggle('is-active', trafficView === k);
		});
		var wanList = (latest && Array.isArray(latest.wans)) ? latest.wans : [];
		var isLine = (trafficView === '5m' || trafficView === '15m');
		if (isLine && wanList.length > 1) {
			var opts = [{ key: 'all', label: '全网' }].concat(wanList.map(function(w) { return { key: w.name, label: w.label || w.name }; }));
			if (!opts.some(function(o) { return o.key === trafficIface; }))
				trafficIface = 'all';
			var sig = opts.map(function(o) { return o.key + ':' + (o.key === trafficIface ? 1 : 0); }).join('|');
			if (ui.trafficIfaceSeg.dataset.sig !== sig) {
				ui.trafficIfaceSeg.dataset.sig = sig;
				ui.trafficIfaceSeg.replaceChildren.apply(ui.trafficIfaceSeg, opts.map(function(o) {
					var btn = el('button', 'mf-seg-btn' + (o.key === trafficIface ? ' is-active' : ''), o.label);
					btn.type = 'button';
					btn.onclick = function() {
						trafficIface = o.key;
						renderTrafficChart();
					};
					return btn;
				}));
			}
			ui.trafficIfaceSeg.style.display = '';
		} else {
			ui.trafficIfaceSeg.style.display = 'none';
		}

		var stats = latest && latest.traffic_stats;
		if (trafficView === 'today' || trafficView === '7d') {
			ui.trafficStatsStrip.style.display = 'none';
			var arr = trafficView === 'today'
				? ((stats && stats.hourly) || [])
				: ((stats && stats.daily) || []);
			var sumAll = 0;
			arr.forEach(function(p) { sumAll += (p[0] || 0) + (p[1] || 0); });
			setText(ui.trafficSubEl, (trafficView === 'today' ? '今日共 ' : '7 天共 ') + core.bytes(sumAll));
			ui.trafficSubEl.style.display = '';
			ui.chart.updateBars(trafficView, stats);
		} else {
			var winSec = trafficView === '5m' ? 300 : 900;
			var activeSamples = (trafficIface !== 'all' && wanSamplesMap[trafficIface]) ? wanSamplesMap[trafficIface] : samples;
			var valid = activeSamples.filter(function(pt) { return pt.rx != null && (!latest || !latest.time || pt.time >= latest.time - winSec); });
			var lastPt = valid.length ? valid[valid.length - 1] : null;
			var pRx = 0, pTx = 0, sRx = 0, sTx = 0;
			valid.forEach(function(pt) {
				if ((pt.rx || 0) > pRx) pRx = pt.rx || 0;
				if ((pt.tx || 0) > pTx) pTx = pt.tx || 0;
				sRx += (pt.rx || 0);
				sTx += (pt.tx || 0);
			});
			var nPts = valid.length;
			setText(ui.trafficLiveDown, lastPt ? core.rate(lastPt.rx) : '—');
			setText(ui.trafficLiveUp, lastPt ? core.rate(lastPt.tx) : '—');
			setText(ui.trafficPeakEl, nPts ? (core.rate(pRx) + ' / ' + core.rate(pTx)) : '—');
			setText(ui.trafficAvgEl, nPts ? (core.rate(sRx / nPts) + ' / ' + core.rate(sTx / nPts)) : '—');
			var iv = (latest && latest.collector && latest.collector.interval) ? (latest.collector.interval + 's 采样') : '5s 采样';
			setText(ui.trafficSampleInfo, (trafficIface === 'all' ? '聚合' : trafficIface) + ' · ' + nPts + ' 点 · ' + iv);
			ui.trafficStatsStrip.style.display = '';
			ui.trafficSubEl.style.display = 'none';
			ui.chart.update(activeSamples, winSec);
		}
	}

	function createDeviceRow(mac, initialIconKey) {
		var tr = el('tr');

		var devIcoBox = add(el('span', 'mf-dev-ico-box'), [icon(initialIconKey, 'mf-dev-ico')]);
		var nameStrong = el('strong', 'mf-dev-name', '');
		var ipSmall = el('small', 'mf-note', '');
		var nameTd = el('td');
		nameTd.appendChild(add(el('div', 'mf-dev-cell'), [
			devIcoBox,
			add(el('div', 'mf-dev-meta'), [nameStrong, ipSmall])
		]));

		var accessIcoWrap = el('span', 'mf-access-ico');
		var accessText = el('span', '', '');
		var accessTd = el('td');
		accessTd.appendChild(add(el('div', 'mf-access-cell'), [accessIcoWrap, accessText]));

		var downSpark = el('span', 'mf-spark-wrap');
		var downText = el('span', 'mf-rate-num mf-down', '—');
		var downTd = el('td');
		downTd.appendChild(add(el('div', 'mf-rate-cell'), [downSpark, downText]));

		var upSpark = el('span', 'mf-spark-wrap');
		var upText = el('span', 'mf-rate-num mf-up', '—');
		var upTd = el('td');
		upTd.appendChild(add(el('div', 'mf-rate-cell'), [upSpark, upText]));

		var lastSeenTd = el('td', 'mf-lastseen-cell', '—');
		lastSeenTd.style.display = 'none';

		var totalTd = el('td', 'is-right mf-total-cell', '—');

		add(tr, [nameTd, accessTd, downTd, upTd, lastSeenTd, totalTd]);

		tr.onclick = function() {
			var found = allDeviceList.find(function(item) { return item.client.mac === mac; });
			if (found && deviceDrawer)
				deviceDrawer.open(found);
		};

		return {
			tr: tr,
			iconKey: initialIconKey,
			devIcoBox: devIcoBox,
			nameStrong: nameStrong,
			ipSmall: ipSmall,
			accessType: null,
			accessIcoWrap: accessIcoWrap,
			accessText: accessText,
			downTd: downTd,
			downSpark: downSpark,
			downText: downText,
			upTd: upTd,
			upSpark: upSpark,
			upText: upText,
			lastSeenTd: lastSeenTd,
			totalTd: totalTd
		};
	}

	function updateDevicesTable(list, isOfflineTab, nowSec, accountingAvailable) {
		latestDeviceList = list;
		var tbody = ui.tableBody;
		var limit = showAllDevices ? list.length : DEFAULT_VISIBLE_DEVICES;
		var visible = list.slice(0, limit);
		var activeMacs = new Set();
		var desiredNodes = [];

		setText(ui.colAccessTh, isOfflineTab ? '上次接入' : '接入方式');
		ui.colDownTh.style.display = isOfflineTab ? 'none' : '';
		ui.colUpTh.style.display = isOfflineTab ? 'none' : '';
		ui.colLastSeenTh.style.display = isOfflineTab ? '' : 'none';

		visible.forEach(function(d) {
			var mac = d.client.mac;
			activeMacs.add(mac);
			var newIconKey = d.client.icon || guessDeviceIcon(d.client.name);
			var entry = rowMap.get(mac);
			if (!entry) {
				entry = createDeviceRow(mac, newIconKey);
				rowMap.set(mac, entry);
			}

			if (entry.iconKey !== newIconKey) {
				entry.iconKey = newIconKey;
				entry.devIcoBox.replaceChildren(icon(newIconKey, 'mf-dev-ico'));
			}

			entry.tr.classList.toggle('is-selected', mac === selectedMac);
			entry.tr.classList.toggle('mf-row-offline', isOfflineTab);
			setText(entry.nameStrong, d.client.name);
			entry.nameStrong.title = (d.client.hostname && d.client.hostname !== d.client.name && d.client.hostname !== d.client.mac)
				? ('主机名: ' + d.client.hostname)
				: '';
			setText(entry.ipSmall, d.client.ip || d.client.mac);

			var rawAccess = d.client.access || d.client.device || '';
			var isWifi = rawAccess.indexOf('Wi-Fi') !== -1;
			var isHist = rawAccess === '历史记录';
			var accessKind = isWifi ? 'wifi' : (isHist ? 'clock' : 'wired');
			if (entry.accessType !== accessKind) {
				entry.accessType = accessKind;
				entry.accessIcoWrap.replaceChildren(icon(accessKind, 'mf-acc-svg'));
			}
			var accessLabel = isWifi ? (rawAccess.replace(/^Wi-Fi\s*·?\s*/i, '') || 'Wi-Fi') : (isHist ? '历史记录' : '有线');
			setText(entry.accessText, accessLabel);
			entry.accessText.parentNode.title = d.client.signal != null
				? (rawAccess + ' · 信号 ' + d.client.signal + ' dBm')
				: rawAccess;

			entry.downTd.style.display = isOfflineTab ? 'none' : '';
			entry.upTd.style.display = isOfflineTab ? 'none' : '';
			entry.lastSeenTd.style.display = isOfflineTab ? '' : 'none';

			if (isOfflineTab) {
				setText(entry.lastSeenTd, formatLastSeen(d.client.last_seen, nowSec));
			} else {
				var hist = d.history || [];
				var rxHist = hist.map(function(pt) { return pt[0]; });
				var txHist = hist.map(function(pt) { return pt[1]; });
				entry.downSpark.replaceChildren(createSparkline(rxHist, 'var(--mf-down)'));
				entry.upSpark.replaceChildren(createSparkline(txHist, 'var(--mf-up)'));
				setText(entry.downText, core.rate(d.rx));
				setText(entry.upText, core.rate(d.tx));
			}

			var showT = trafficPeriodMode === 'today' ? d.todayT : d.t;
			var hasTraffic = showT && (accountingAvailable || (showT.rx + showT.tx) > 0);
			setText(entry.totalTd, hasTraffic ? core.bytes(showT.rx + showT.tx) : '—');

			desiredNodes.push(entry.tr);
		});

		Array.from(rowMap.keys()).forEach(function(mac) {
			if (!activeMacs.has(mac)) {
				var old = rowMap.get(mac);
				if (old.tr.parentNode)
					old.tr.remove();
				rowMap.delete(mac);
			}
		});

		var cursor = tbody.firstChild;
		desiredNodes.forEach(function(node) {
			if (cursor === node) {
				cursor = cursor.nextSibling;
			} else {
				tbody.insertBefore(node, cursor);
			}
		});
		while (cursor) {
			var next = cursor.nextSibling;
			tbody.removeChild(cursor);
			cursor = next;
		}

		if (list.length > DEFAULT_VISIBLE_DEVICES) {
			ui.toggleMoreBtn.style.display = '';
			setText(
				ui.toggleMoreBtn,
				showAllDevices ? '收起列表' : ('展开全部' + (isOfflineTab ? '离线' : '在线') + '客户端（共 ' + list.length + ' 台）')
			);
		} else {
			ui.toggleMoreBtn.style.display = 'none';
		}

		if (ui.rowBottom)
			ui.rowBottom.classList.toggle('is-aligned', !showAllDevices);

		if (deviceDrawer)
			deviceDrawer.sync(allDeviceList);
	}

	function makePortNode(p) {
		var up = !!p.up;
		var isUsb = p.media === 'usb';
		var slow = !isUsb && up && p.speed > 0 && p.speed <= 100;
		var item = el('div', 'mf-port-item ' + (up ? 'is-up' : 'is-down') + (slow ? ' is-slow' : ''));
		var iconBox = el('div', 'mf-port-icon');
		iconBox.appendChild(createPortSvg(p.media));
		if (p.role === 'wan')
			iconBox.appendChild(el('span', 'mf-port-wan-badge', 'W'));
		var label = p.label || p.name;
		var duplexText = p.duplex === 'full' ? '全双工' : (p.duplex === 'half' ? '半双工' : '');
		var speedText = isUsb
			? (up ? (p.usb_gen || '已连接') : '未连接')
			: formatPortSpeed(p.speed, up);
		if (isUsb) {
			item.title = label + ' · ' + (up ? ('已连接 · ' + (p.product || 'USB 设备')) : '未插入设备');
		} else {
			item.title = label + ' (' + p.name + ') · ' + (up ? '已连接' : '未连接') +
				(p.speed > 0 ? (' · ' + p.speed + ' Mbps') : '') +
				(duplexText ? (' · ' + duplexText) : '');
		}
		add(item, [
			iconBox,
			el('span', 'mf-port-name', label),
			el('span', 'mf-port-speed', speedText)
		]);
		return item;
	}

	function updatePorts(ports, usbPorts) {
		var ethList = ports || [];
		var usbList = usbPorts || [];
		var total = ethList.length + usbList.length;
		if (!total) {
			ui.portsCard.style.display = 'none';
			return;
		}
		ui.portsCard.style.display = '';
		var upCnt = ethList.filter(function(p) { return p.up; }).length +
			usbList.filter(function(p) { return p.up; }).length;
		setText(ui.portsActivePill, '已连接 ' + upCnt + ' / ' + total);

		ui.ethStripEl.replaceChildren.apply(ui.ethStripEl, ethList.map(makePortNode));
		ui.ethStripEl.style.setProperty('--mf-port-cnt', String(Math.max(1, ethList.length)));
		ui.ethStripEl.style.display = ethList.length ? '' : 'none';
		if (usbList.length) {
			ui.portsDivider.style.display = ethList.length ? '' : 'none';
			ui.usbStripEl.style.display = '';
			ui.usbStripEl.style.setProperty('--mf-port-cnt', String(usbList.length));
			ui.usbStripEl.replaceChildren.apply(ui.usbStripEl, usbList.map(makePortNode));
		} else {
			ui.portsDivider.style.display = 'none';
			ui.usbStripEl.style.display = 'none';
			ui.usbStripEl.style.removeProperty('--mf-port-cnt');
		}
	}

	function updateRadios(radios) {
		var list = (radios || []).filter(function(r) {
			// #31: hide empty backhaul/mesh virtual radios so primary SSIDs stay clean
			return !(r.is_backhaul && !(r.clients > 0));
		});
		if (!list.length) {
			ui.wifiCard.style.display = 'none';
			ui.quickCard.style.display = '';
			return;
		}
		ui.wifiCard.style.display = '';
		ui.quickCard.style.display = 'none';
		var rows = list.map(function(r) {
			var is6g = r.band === '6 GHz';
			var is5g = r.band === '5 GHz';
			var bandLabel = is6g ? '6G' : (is5g ? '5G' : '2.4G');
			var badgeCls = is6g ? 'warn' : (is5g ? 'info' : 'ok');
			var badge = el('span', 'mf-badge-sm ' + badgeCls, bandLabel);
			var subParts = [];
			if (r.channel != null) subParts.push('信道 ' + r.channel);
			if (r.htmode) subParts.push(formatHtmode(r.htmode));
			var ssidLine = add(el('div', 'mf-wifi-ssid-row'), [
				el('strong', 'mf-wifi-ssid', r.ssid),
				r.encryption ? el('span', 'mf-wifi-enc' + (r.encryption === '无加密' ? ' is-open' : ''), r.encryption) : null
			]);
			var mid = add(el('div', 'mf-wifi-mid'), [
				ssidLine,
				el('span', 'mf-note', subParts.join(' · ') || r.band)
			]);
			var cntVal = r.clients || 0;
			var isFiltered = wifiFilter && (
				(r.device && wifiFilter.device === r.device) ||
				(!r.device && wifiFilter.ssid === r.ssid && wifiFilter.band === r.band)
			);
			var cnt;
			if (cntVal > 0) {
				cnt = el('button', 'mf-wifi-cnt is-clickable' + (isFiltered ? ' is-active' : ''), cntVal + ' 台 ›');
				cnt.type = 'button';
				cnt.title = isFiltered ? '点击取消筛选，显示全部在线设备' : ('点击查看连接在 ' + r.ssid + ' (' + bandLabel + ') 下的设备');
				cnt.onclick = function() {
					if (isFiltered) {
						wifiFilter = null;
					} else {
						clientTabMode = 'online';
						showAllDevices = true;
						wifiFilter = { device: r.device || '', ssid: r.ssid || '', band: r.band || '' };
						if (ui.devicesCard && ui.devicesCard.scrollIntoView)
							ui.devicesCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
					}
					if (latest) updateView(latest);
				};
			} else {
				cnt = el('span', 'mf-wifi-cnt', '0 台');
			}
			return add(el('div', 'mf-wifi-row'), [badge, mid, cnt]);
		});
		ui.wifiListEl.replaceChildren.apply(ui.wifiListEl, rows);
	}

	function ingestSamples(s) {
		var wanKey = (Array.isArray(s.wans) && s.wans.length > 1)
			? s.wans.map(function(w) { return w.name; }).join(',')
			: (s.wan && s.wan.device);
		if (lastWanDevice != null && wanKey != null && wanKey !== lastWanDevice) {
			samples = [];
			wanSamplesMap = {};
		}
		if (wanKey != null)
			lastWanDevice = wanKey;

		if (s.history && Array.isArray(s.history.wan)) {
			samples = core.mergeHistory(samples, s.history.wan, s.time, 900);
			if (s.history.wans && typeof s.history.wans === 'object') {
				Object.keys(s.history.wans).forEach(function(wn) {
					wanSamplesMap[wn] = core.mergeHistory(wanSamplesMap[wn] || [], s.history.wans[wn], s.time, 900);
				});
			}
			needHistory = false;
		}

		var prev = s._previous || null;
		var dt = prev ? s.uptime - prev.uptime : 0;
		var rx = core.delta(s.counters && s.counters.rx, prev && prev.counters && prev.counters.rx, dt);
		var tx = core.delta(s.counters && s.counters.tx, prev && prev.counters && prev.counters.tx, dt);

		var pointTime = s.time;
		if (rx == null && s.latest_rate && s.latest_rate.rx != null) {
			rx = s.latest_rate.rx;
			tx = s.latest_rate.tx;
			if (s.latest_rate.time)
				pointTime = s.latest_rate.time;
		}

		if (rx != null || !samples.length)
			samples = core.mergeHistory(samples, [{ time: pointTime, rx: rx, tx: tx }], s.time, 900);

		if (Array.isArray(s.wans)) {
			var prevWans = {};
			if (prev && Array.isArray(prev.wans)) {
				prev.wans.forEach(function(pw) { if (pw && pw.name) prevWans[pw.name] = pw; });
			}
			s.wans.forEach(function(w) {
				if (!w || !w.name) return;
				var pw = prevWans[w.name];
				var wrx = core.delta(w.counters && w.counters.rx, pw && pw.counters && pw.counters.rx, dt);
				var wtx = core.delta(w.counters && w.counters.tx, pw && pw.counters && pw.counters.tx, dt);
				var wt = s.time;
				if (wrx == null && w.rate && w.rate.rx != null) {
					wrx = w.rate.rx;
					wtx = w.rate.tx;
					if (w.rate.time) wt = w.rate.time;
				}
				if (wrx != null || !wanSamplesMap[w.name])
					wanSamplesMap[w.name] = core.mergeHistory(wanSamplesMap[w.name] || [], [{ time: wt, rx: wrx, tx: wtx }], s.time, 900);
			});
		}

		return { rx: rx, tx: tx };
	}

	function resolveDeviceRates(s) {
		var totals = (s.accounting && s.accounting.totals) || {};
		var cachedRates = s.accounting && s.accounting.rates;

		if (cachedRates && typeof cachedRates === 'object' && Object.keys(cachedRates).length > 0)
			return cachedRates;

		if (!deviceBase || s.uptime < deviceBase.uptime) {
			deviceBase = s;
			fallbackDeviceRates = {};
		} else if (s.uptime - deviceBase.uptime >= 30) {
			var sec = s.uptime - deviceBase.uptime;
			var prevTotals = (deviceBase.accounting && deviceBase.accounting.totals) || {};
			(s.clients || []).forEach(function(client) {
				var t = totals[client.mac];
				var p = prevTotals[client.mac];
				fallbackDeviceRates[client.mac] = {
					rx: core.delta(t && t.rx, p && p.rx, sec, 120),
					tx: core.delta(t && t.tx, p && p.tx, sec, 120),
					h: []
				};
			});
			deviceBase = s;
		}
		return fallbackDeviceRates;
	}

	function updateView(s) {
		ensureSkeleton();
		var rates = (s === latest)
			? (samples.length ? samples[samples.length - 1] : { rx: null, tx: null })
			: ingestSamples(s);

		latest = s;

		var modelName = (s.board && s.board.model) || 'OpenWrt';
		setText(ui.modelEl, modelName);
		if (s.update)
			maybeCheckUpdate(s.update);

		var wanSummary = core.summarizeWans(s.wans, s.wan);
		var isMultiWan = wanSummary.total > 1;
		var activeWan = core.pickActiveWan(wanSummary.list, selectedWanName, s.wan) || s.wan;
		selectedWanName = activeWan ? activeWan.name : null;
		var activeNat = isMultiWan
			? (activeWan && activeWan.nat)
			: ((activeWan && activeWan.nat !== undefined) ? activeWan.nat : s.nat);
		var uplink = core.uplink(activeWan || s.wan);

		ui.statusEl.classList.toggle('is-down', wanSummary.state === 'down');
		ui.statusEl.classList.toggle('is-warn', wanSummary.state === 'partial');
		ui.statusDot.classList.toggle('is-down', wanSummary.state === 'down');
		ui.statusDot.classList.toggle('is-warn', wanSummary.state === 'partial');
		var statusWanText;
		if (isMultiWan) {
			if (wanSummary.state === 'ok')
				statusWanText = wanSummary.total === 2 ? '双 WAN 正常' : ('多 WAN 正常（' + wanSummary.online + '/' + wanSummary.total + '）');
			else if (wanSummary.state === 'partial')
				statusWanText = 'WAN 部分在线（' + wanSummary.online + '/' + wanSummary.total + ' · ' + wanSummary.offlineNames.join(', ') + ' 离线）';
			else
				statusWanText = 'WAN 均未连接';
		} else {
			statusWanText = uplink.status;
		}
		setText(ui.statusWanText, statusWanText);
		setText(ui.wanIpLabel, isMultiWan ? 'WAN IPv4' : uplink.ipLabel);
		setText(ui.natTitleEl, isMultiWan ? 'NAT 类型' : uplink.natTitle);
		setText(ui.statusDevText, (s.clients || []).length + ' 台在线客户端');
		setText(ui.statusUptimeText, '已运行 ' + formatUptime(s.uptime));

		var haInst = (s.ha && Array.isArray(s.ha.instances) && s.ha.instances.length) ? s.ha.instances[0] : null;
		if (haInst) {
			var haState = haInst.state_name || 'UNKNOWN';
			var haVipTxt = haInst.vipset && s.ha.vip ? (' · VIP ' + s.ha.vip) : '';
			setText(ui.statusHaBadge, 'HA ' + haState + haVipTxt);
			ui.statusHaBadge.className = 'mf-status-pill ' + (haState === 'MASTER' ? 'is-ok' : (haState === 'BACKUP' ? 'is-info' : 'is-warn'));
			ui.statusHaSep.style.display = '';
			ui.statusHaItem.style.display = '';
		} else {
			ui.statusHaSep.style.display = 'none';
			ui.statusHaItem.style.display = 'none';
		}

		if (s.pon && (s.pon.ploam_state || s.pon.mode)) {
			var ponMode = s.pon.mode ? String(s.pon.mode).toUpperCase() : 'PON';
			var ponSt = s.pon.ploam_state || (s.pon.link_up ? 'UP' : 'DOWN');
			setText(ui.statusPonBadge, ponMode + ' ' + ponSt);
			ui.statusPonBadge.className = 'mf-status-pill ' + (s.pon.link_up ? 'is-ok' : 'is-warn');
			ui.statusPonSep.style.display = '';
			ui.statusPonItem.style.display = '';
		} else {
			ui.statusPonSep.style.display = 'none';
			ui.statusPonItem.style.display = 'none';
		}

		if (errorText) {
			setText(ui.errorEl, errorText);
			ui.errorEl.style.display = '';
		} else {
			ui.errorEl.style.display = 'none';
		}

		// KPI: Download & Upload with separated numeric/unit typography
		var downP = core.rateParts(rates.rx);
		setText(ui.downNum, downP.num);
		setText(ui.downUnit, downP.unit);

		var upP = core.rateParts(rates.tx);
		setText(ui.upNum, upP.num);
		setText(ui.upUnit, upP.unit);

		if (!isMultiWan) {
			ui.downNote.className = 'mf-note';
			ui.upNote.className = 'mf-note';
			setText(ui.downNote, uplink.rxNote);
			setText(ui.upNote, uplink.txNote);
			ui.downNote.removeAttribute('title');
			ui.upNote.removeAttribute('title');
		} else {
			var downParts = [];
			var upParts = [];
			var hasPerWanRate = false;
			wanSummary.list.forEach(function(w) {
				var lbl = w.label || w.name;
				if (!w.up) {
					downParts.push(lbl + ' 离线');
					upParts.push(lbl + ' 离线');
				} else if (w.rate && w.rate.rx != null) {
					hasPerWanRate = true;
					downParts.push(lbl + ' ' + core.rate(w.rate.rx));
					upParts.push(lbl + ' ' + core.rate(w.rate.tx));
				}
			});
			ui.downNote.className = 'mf-note mf-kpi-note-multi';
			ui.upNote.className = 'mf-note mf-kpi-note-multi';
			var downNoteText = hasPerWanRate ? downParts.join(' · ') : '多 WAN 聚合接收速率';
			var upNoteText = hasPerWanRate ? upParts.join(' · ') : '多 WAN 聚合发送速率';
			setText(ui.downNote, downNoteText);
			setText(ui.upNote, upNoteText);
			ui.downNote.title = downNoteText;
			ui.upNote.title = upNoteText;
		}

		// KPI: Connections with progress bar
		var cCount = s.connections && s.connections.count;
		var cMax = s.connections && s.connections.max;
		setText(ui.connNum, cCount == null ? '—' : cCount.toLocaleString());
		setText(ui.connMax, cMax ? (' / ' + cMax.toLocaleString()) : '');
		var cPct = (cCount != null && cMax > 0) ? Math.min(100, (cCount / cMax) * 100) : 0;
		ui.connFill.style.width = Math.max(cPct > 0 ? 2 : 0, cPct).toFixed(1) + '%';
		ui.connFill.className = 'mf-bar-fill ' + (cPct >= 85 ? 'mf-bar-danger' : (cPct >= 65 ? 'mf-bar-warn' : 'mf-bar-down'));
		setText(ui.connPct, cPct < 1 && cPct > 0 ? cPct.toFixed(1) + '%' : Math.round(cPct) + '%');

		// KPI: NAT badge (unified Chinese labels, no hover tooltip)
		var natMap = {
			open: { text: '公网直连', cls: 'ok' },
			'full-cone': { text: 'NAT1 · 全锥形', cls: 'ok' },
			restricted: { text: 'NAT2 · 受限锥形', cls: 'info' },
			'port-restricted': { text: 'NAT3 · 端口受限', cls: 'warn' },
			symmetric: { text: 'NAT4 · 对称形', cls: 'danger' },
			unknown: { text: '无法完整判定', cls: 'muted' }
		};
		var natInfo;
		if (s.nat_running)
			natInfo = { text: '检测中…', cls: 'info' };
		else if (activeNat && s.time - activeNat.time > 86400)
			natInfo = { text: '检测已过期', cls: 'muted' };
		else if (activeNat && activeNat.type === 'unknown' && activeNat.error && activeNat.error.indexOf('maofan-stun') >= 0)
			natInfo = { text: '需在线检测', cls: 'muted' };
		else
			natInfo = natMap[(activeNat || {}).type] || { text: '尚未检测', cls: 'muted' };

		var longNatBadge = natInfo.text.length >= 16;
		ui.natBadge.className = 'mf-badge ' + natInfo.cls + (longNatBadge ? ' is-compact' : '');
		setText(ui.natBadge, natInfo.text);
		var natScope = isMultiWan ? (activeWan.label || activeWan.name) : uplink.natNote;
		var natNote = natScope + ' · ' + (s.nat_running ? '检测中' : ((!activeWan || !activeWan.up) ? '未联网' : '待检测'));
		if (activeNat && activeNat.time) {
			var ageMin = Math.max(0, Math.floor((s.time - activeNat.time) / 60));
			var ageText = ageMin < 1 ? '刚刚' : (ageMin < 60 ? (ageMin + ' 分钟前') : (Math.floor(ageMin / 60) + ' 小时前'));
			natNote = natScope + ' · ' + ageText;
		}
		setText(ui.natNote, natNote);
		ui.natBtn.disabled = !!s.nat_running;
		ui.natBtn.classList.toggle('is-spinning', !!s.nat_running);
		ui.natCard.removeAttribute('title');

		renderTrafficChart();

		// Hardware ports full-width bar
		updatePorts(s.ports, s.usb_ports);

		// Internet info (PPPoE = green, DHCP/Static = yellow, offline = red)
		if (isMultiWan) {
			var tabsSig = wanSummary.list.map(function(w) {
				return w.name + ':' + (w.up ? 1 : 0) + ':' + (w.name === selectedWanName ? 1 : 0);
			}).join('|');
			if (ui.wanTabsEl.dataset.sig !== tabsSig) {
				ui.wanTabsEl.dataset.sig = tabsSig;
				ui.wanTabsEl.replaceChildren.apply(ui.wanTabsEl, wanSummary.list.map(function(w) {
					var active = w.name === selectedWanName;
					var btn = el('button', 'mf-seg-btn mf-wan-tab-btn' + (active ? ' is-active' : ''));
					btn.type = 'button';
					btn.title = w.name + (w.up ? '（在线）' : '（离线）');
					add(btn, [
						el('i', 'mf-wan-tab-dot ' + (w.up ? 'is-up' : 'is-down')),
						el('span', '', w.label || w.name)
					]);
					btn.onclick = function() {
						selectedWanName = w.name;
						if (latest)
							updateView(latest);
					};
					return btn;
				}));
			}
			ui.wanTabsEl.style.display = '';
		} else {
			ui.wanTabsEl.style.display = 'none';
		}

		var wanUp = !!(activeWan && activeWan.up);
		var isPppoe = String((activeWan && activeWan.proto) || '').toLowerCase() === 'pppoe';
		ui.wanProtoPill.classList.toggle('is-down', !wanUp);
		ui.wanProtoPill.classList.toggle('is-warn', wanUp && !isPppoe && !uplink.bypass);
		ui.wanProtoDot.classList.toggle('is-up', wanUp);
		setText(ui.wanProtoText, !wanUp ? '未联网' : (uplink.proto || formatWanProto(activeWan && activeWan.proto)));
		ui.wanProtoPill.title = uplink.role === 'lan'
			? ('旁路由：经 LAN 口接入上游网络 · ' + formatWanProto(activeWan && activeWan.proto))
			: ('上网方式：' + formatWanProto(activeWan && activeWan.proto));
		setText(ui.wanIpEl, activeWan && activeWan.ip);
		setText(ui.pubIpEl, activeNat && activeNat.public_ip);
		setText(ui.gwEl, activeWan && activeWan.gateway);
		var lat = activeWan && activeWan.gateway_latency_ms;
		if (lat != null && Number.isFinite(lat)) {
			var latText = lat < 1 ? '<1 ms' : (Math.round(lat) + ' ms');
			var latCls = lat <= 15 ? 'ok' : (lat <= 50 ? 'warn' : 'danger');
			ui.gwLatPill.className = 'mf-badge-sm mf-gw-lat-pill ' + latCls;
			setText(ui.gwLatPill, latText);
			ui.gwLatPill.title = '路由器到默认网关 ' + activeWan.gateway + ' 的 ICMP 往返延迟';
		} else {
			ui.gwLatPill.className = 'mf-badge-sm muted mf-gw-lat-pill';
			setText(ui.gwLatPill, wanUp ? '检测中' : '—');
			ui.gwLatPill.title = '等待首次网关延迟探测';
		}
		var dnsList = ((activeWan && activeWan.dns) || []).slice(0, 2);
		var dnsKey = dnsList.join(',');
		if (ui.dnsEl.dataset.dnsKey !== dnsKey) {
			ui.dnsEl.dataset.dnsKey = dnsKey;
			if (dnsList.length) {
				ui.dnsEl.replaceChildren.apply(ui.dnsEl, dnsList.map(function(ip) {
					return el('span', 'mf-dns-chip', ip);
				}));
			} else {
				ui.dnsEl.replaceChildren(el('span', 'mf-row-val is-muted', '—'));
			}
		}
		var v6Addr = (activeWan && activeWan.ipv6_addr) || null;
		var v6Prefix = (activeWan && activeWan.ipv6_prefix) || null;
		var v6Primary = v6Addr || v6Prefix || (activeWan && activeWan.ipv6) || null;
		var v6Key = (v6Primary || '') + '|' + (v6Prefix || '');
		if (ui.ipv6El.dataset.v6Key !== v6Key) {
			ui.ipv6El.dataset.v6Key = v6Key;
			if (v6Primary) {
				var addrBtn = el('button', 'mf-ipv6-addr', v6Primary);
				addrBtn.type = 'button';
				addrBtn.title = '点击复制 IPv6 地址';
				addrBtn.onclick = function() {
					copyText(v6Primary).then(function(ok) {
						if (!ok) return;
						var orig = v6Primary;
						addrBtn.classList.add('is-copied');
						setText(addrBtn, '已复制 ✓');
						setTimeout(function() {
							addrBtn.classList.remove('is-copied');
							setText(addrBtn, orig);
						}, 1400);
					});
				};
				var nodes = [addrBtn];
				if (v6Prefix && v6Prefix !== v6Primary) {
					var prefBtn = el('button', 'mf-ipv6-prefix', 'PD ' + v6Prefix);
					prefBtn.type = 'button';
					prefBtn.title = '点击复制 IPv6 PD 前缀';
					prefBtn.onclick = function() {
						copyText(v6Prefix).then(function(ok) {
							if (!ok) return;
							var origP = 'PD ' + v6Prefix;
							prefBtn.classList.add('is-copied');
							setText(prefBtn, '已复制前缀 ✓');
							setTimeout(function() {
								prefBtn.classList.remove('is-copied');
								setText(prefBtn, origP);
							}, 1400);
						});
					};
					nodes.push(prefBtn);
				}
				ui.ipv6El.replaceChildren.apply(ui.ipv6El, nodes);
			} else {
				ui.ipv6El.replaceChildren(el('span', 'mf-row-val is-muted', '未获取地址'));
			}
		}

		var status = core.ipStatus(activeWan, activeNat, s.time);
		ui.pubIpEl.title = status.text;

		var sessC = activeWan && activeWan.counters;
		var sessParts = [];
		if (sessC && sessC.rx != null) sessParts.push('收 ' + core.bytes(sessC.rx));
		if (sessC && sessC.tx != null) sessParts.push('发 ' + core.bytes(sessC.tx));
		if (activeWan && activeWan.uptime > 0) sessParts.push('在线 ' + formatUptime(activeWan.uptime));
		setText(ui.wanSessionEl, sessParts.join(' · ') || '—');

		if (isMultiWan) {
			ui.wanOverviewStrip.style.display = '';
			ui.wanOverviewStrip.replaceChildren.apply(ui.wanOverviewStrip, wanSummary.list.map(function(w) {
				var isSel = w.name === selectedWanName;
				var natShort = w.nat ? (w.nat.type === 'open' ? '公网' : (w.nat.type === 'full-cone' ? 'NAT1' : (w.nat.type === 'restricted' ? 'NAT2' : (w.nat.type === 'port-restricted' ? 'NAT3' : 'NAT?')))) : '—';
				var latTxt = (w.gateway_latency_ms != null && Number.isFinite(w.gateway_latency_ms)) ? ((w.gateway_latency_ms < 1 ? '<1' : Math.round(w.gateway_latency_ms)) + 'ms') : '—';
				var wr = w.rate && w.rate.rx != null ? ('↓' + formatBpsCompact(w.rate.rx * 8)) : (w.up ? '在线' : '离线');
				var pill = el('button', 'mf-wan-mini' + (isSel ? ' is-selected' : '') + (w.up ? '' : ' is-down'));
				pill.type = 'button';
				pill.onclick = function() {
					selectedWanName = w.name;
					if (w.name && wanSamplesMap[w.name] && (trafficView === '5m' || trafficView === '15m'))
						trafficIface = w.name;
					if (latest) updateView(latest);
				};
				add(pill, [
					add(el('span', 'mf-wan-mini-top'), [
						el('i', 'mf-dot ' + (w.up ? 'is-up' : 'is-down')),
						el('strong', '', w.label || w.name),
						el('span', 'mf-wan-mini-nat ' + (natShort === '公网' || natShort === 'NAT1' ? 'is-ok' : 'is-warn'), natShort)
					]),
					el('span', 'mf-wan-mini-sub', wr + ' · ' + latTxt)
				]);
				return pill;
			}));
		} else {
			ui.wanOverviewStrip.style.display = 'none';
		}

		// Clients (Online & Offline)
		var acc = s.accounting || {};
		var periodLabel = acc.period || '本月';
		setText(ui.periodBtnMonth, periodLabel);
		ui.periodBtnMonth.classList.toggle('is-active', trafficPeriodMode === 'period');
		ui.periodBtnToday.classList.toggle('is-active', trafficPeriodMode === 'today');
		setText(ui.totalColTh, (trafficPeriodMode === 'today' ? '今日' : periodLabel) + '流量');

		var totals = acc.totals || {};
		var todayTotals = acc.today || {};
		var dailyDates = (acc.daily && acc.daily.dates) || [];
		var dailyByMac = (acc.daily && acc.daily.by_mac) || {};
		var deviceRates = resolveDeviceRates(s);

		function wrapClientItem(client, isOff) {
			var t = totals[client.mac];
			var todayT = todayTotals[client.mac] || { rx: 0, tx: 0 };
			var r = isOff ? {} : (deviceRates[client.mac] || {});
			return {
				client: client,
				t: t,
				todayT: todayT,
				nowSec: s.time,
				periodLabel: periodLabel,
				dailyDates: dailyDates,
				dailySeries: dailyByMac[client.mac] || [],
				rx: r.rx,
				tx: r.tx,
				history: r.h || []
			};
		}

		function itemTrafficBytes(item) {
			return trafficPeriodMode === 'today'
				? (item.todayT.rx + item.todayT.tx)
				: (item.t ? (item.t.rx + item.t.tx) : 0);
		}
		function compareClientName(a, b) {
			var na = String((a.client && a.client.name) || '').toLowerCase();
			var nb = String((b.client && b.client.name) || '').toLowerCase();
			if (na !== nb) return na < nb ? -1 : 1;
			var ia = String((a.client && a.client.ip) || '');
			var ib = String((b.client && b.client.ip) || '');
			return ia < ib ? -1 : (ia > ib ? 1 : 0);
		}

		// #36: Sort modes (rate with 10 KB/s idle anti-jitter floor, traffic, or fixed name)
		var IDLE_RATE_FLOOR = 10240;
		var onlineList = (s.clients || []).map(function(c) { return wrapClientItem(c, false); }).sort(function(a, b) {
			if (clientSortMode === 'name')
				return compareClientName(a, b);
			if (clientSortMode === 'traffic') {
				var td = itemTrafficBytes(b) - itemTrafficBytes(a);
				return td !== 0 ? td : compareClientName(a, b);
			}
			var ra = (a.rx || 0) + (a.tx || 0);
			var rb = (b.rx || 0) + (b.tx || 0);
			var effA = ra >= IDLE_RATE_FLOOR ? ra : 0;
			var effB = rb >= IDLE_RATE_FLOOR ? rb : 0;
			if (effB !== effA)
				return effB - effA;
			var diffT = itemTrafficBytes(b) - itemTrafficBytes(a);
			return diffT !== 0 ? diffT : compareClientName(a, b);
		});

		var offlineList = (s.offline_clients || []).map(function(c) { return wrapClientItem(c, true); });
		allDeviceList = onlineList.concat(offlineList);

		setText(ui.tabOnlineBtn, '在线 ' + onlineList.length);
		setText(ui.tabOfflineBtn, '离线 ' + offlineList.length);
		ui.tabOnlineBtn.classList.toggle('is-active', clientTabMode === 'online');
		ui.tabOfflineBtn.classList.toggle('is-active', clientTabMode === 'offline');
		Object.keys(ui.sortBtns).forEach(function(k) {
			ui.sortBtns[k].btn.classList.toggle('is-active', clientSortMode === k);
		});
		if (ui.sortBtns[clientSortMode])
			setText(ui.sortLabelEl, ui.sortBtns[clientSortMode].shortLabel);

		var isOfflineTab = clientTabMode === 'offline';
		ui.sortWrap.style.display = isOfflineTab ? 'none' : '';
		var activeList = isOfflineTab ? offlineList : onlineList;
		if (!isOfflineTab && wifiFilter) {
			activeList = onlineList.filter(function(item) {
				var w = item.client && item.client.wireless;
				if (!w) return false;
				if (wifiFilter.device && w.device)
					return w.device === wifiFilter.device;
				if (wifiFilter.ssid && w.ssid)
					return w.ssid === wifiFilter.ssid && (!wifiFilter.band || w.band === wifiFilter.band);
				return !wifiFilter.band || w.band === wifiFilter.band;
			});
			var wfBand = wifiFilter.band === '6 GHz' ? '6G' : (wifiFilter.band === '5 GHz' ? '5G' : '2.4G');
			setText(ui.wifiFilterText, '当前仅显示连入 ' + (wifiFilter.ssid || wifiFilter.device) + ' (' + wfBand + ') 的 ' + activeList.length + ' 台设备');
			ui.wifiFilterBar.style.display = '';
		} else {
			ui.wifiFilterBar.style.display = 'none';
		}
		var acctAvail = !!(s.accounting && s.accounting.available);
		updateDevicesTable(activeList, isOfflineTab, s.time, acctAvail);
		setText(ui.emptyClientsEl, isOfflineTab ? '暂无离线客户端记录' : (wifiFilter ? '该无线网络下暂无在线设备' : '暂无在线客户端'));
		ui.emptyClientsEl.style.display = activeList.length ? 'none' : '';
		ui.nlbwNoticeEl.style.display = (s.accounting && s.accounting.available) ? 'none' : '';
		var offFeat = (s.features && s.features.offload) || {};
		var hasBypassAccel = offFeat.mode === 'hw' || offFeat.mode === 'sfe' || !!offFeat.hw_flows;
		if (hasBypassAccel && !ui.isOffloadDismissed()) {
			var accelName = offFeat.mode === 'sfe' ? 'SFE 快速转发' : '硬件流卸载';
			setText(ui.offloadNoticeText, '已开启' + accelName + '，部分加速流量可能绕过内核统计，导致实时速率或单设备流量偏低/偏高。');
			ui.offloadNoticeEl.style.display = '';
		} else {
			ui.offloadNoticeEl.style.display = 'none';
		}

		// Router hardware status
		var prev = s._previous || null;
		var cpuVal = core.cpu(s.cpu, prev && prev.cpu);
		if (cpuVal == null && s.cpu_percent != null)
			cpuVal = s.cpu_percent;
		setText(ui.cpuPctEl, cpuVal == null ? '—' : cpuVal.toFixed(0) + '%');
		var activeSegs = cpuVal == null ? 0 : Math.max(cpuVal > 0 ? 1 : 0, Math.round((cpuVal / 100) * ui.cpuSegs.length));
		var cpuTone = cpuVal >= 80 ? 'danger' : (cpuVal >= 60 ? 'warn' : 'down');
		ui.cpuSegs.forEach(function(seg, idx) {
			seg.className = 'mf-cpu-seg' + (idx < activeSegs ? (' is-on tone-' + cpuTone) : '');
		});
		var cpuSpecParts = [];
		if (s.cpu_cores) cpuSpecParts.push(s.cpu_cores + ' 核');
		if (s.cpu_freq_mhz) {
			cpuSpecParts.push(s.cpu_freq_mhz >= 1000
				? (s.cpu_freq_mhz / 1000).toFixed(1) + ' GHz'
				: s.cpu_freq_mhz + ' MHz');
		}
		setText(ui.cpuSpecEl, cpuSpecParts.join(' · ') || '—');

		function formatUsedTotal(used, total) {
			if (used == null || total == null)
				return '—';
			var uStr = core.bytes(used);
			var tStr = core.bytes(total);
			var um = /^([0-9.]+)\s*(\S+)$/.exec(uStr);
			var tm = /^([0-9.]+)\s*(\S+)$/.exec(tStr);
			if (um && tm && um[2] === tm[2])
				return um[1] + ' / ' + tm[1] + ' ' + tm[2];
			return uStr + ' / ' + tStr;
		}

		var memory = s.memory || {};
		var memAvail = memory.available == null ? memory.free : memory.available;
		var memUsedBytes = memory.total && memAvail != null ? Math.max(0, memory.total - memAvail) : null;
		var memPct = (memory.total && memUsedBytes != null) ? (memUsedBytes / memory.total) * 100 : null;
		setText(ui.memPctEl, memPct == null ? '—' : memPct.toFixed(0) + '%');
		ui.memBarFill.style.width = memPct == null ? '0%' : Math.min(100, memPct).toFixed(1) + '%';
		ui.memBarFill.className = 'mf-bar-fill ' + (memPct >= 85 ? 'mf-bar-danger' : (memPct >= 70 ? 'mf-bar-warn' : 'mf-bar-down'));
		setText(ui.memDetailEl, formatUsedTotal(memUsedBytes, memory.total));
		if (memUsedBytes != null && memory.total)
			ui.memDetailEl.title = '已用 ' + core.bytes(memUsedBytes) + ' · 可用 ' + core.bytes(memAvail) + ' · 总计 ' + core.bytes(memory.total);

		var storage = s.storage;
		var availBytes = storage ? storage.bavail * storage.frsize : null;
		var totalBytes = (storage && storage.btotal) ? storage.btotal * storage.frsize : null;
		var usedStorageBytes = (totalBytes != null && availBytes != null) ? Math.max(0, totalBytes - availBytes) : null;
		var storageLow = availBytes != null && availBytes < 2 * 1048576;
		var usedStoragePct = (totalBytes && usedStorageBytes != null)
			? Math.min(100, Math.max(2, (usedStorageBytes / totalBytes) * 100))
			: null;
		setText(ui.storagePctEl, usedStoragePct != null ? usedStoragePct.toFixed(0) + '%' : '—');
		ui.storageFill.style.width = usedStoragePct != null ? usedStoragePct.toFixed(1) + '%' : '0%';
		ui.storageFill.className = 'mf-bar-fill ' + (storageLow ? 'mf-bar-danger' : (usedStoragePct >= 80 ? 'mf-bar-warn' : 'mf-bar-down'));
		var storageText = (usedStorageBytes != null && totalBytes)
			? (formatUsedTotal(usedStorageBytes, totalBytes) + (storageLow ? ' (空间不足)' : ''))
			: (availBytes != null ? ('剩余 ' + core.bytes(availBytes)) : '—');
		setText(ui.storageValEl, storageText);
		ui.storageValEl.className = 'mf-note mf-hw-right' + (storageLow ? ' is-warn' : '');
		if (usedStorageBytes != null && totalBytes)
			ui.storageValEl.title = '已用 ' + core.bytes(usedStorageBytes) + ' · 剩余 ' + core.bytes(availBytes) + ' · 总计 ' + core.bytes(totalBytes);

		// Temperature display: 'grid' (default classic 2-col) or 'stack' (B-mode aligned with CPU/Mem/Storage)
		var tempLayout = (s.settings && s.settings.temp_layout === 'stack') ? 'stack' : 'grid';
		var temps = s.temperatures || { cpu: s.temperature, wifi: null, wifi_details: [] };
		var tempNodes = [];
		function makeTempGauge(gridLabel, stackLabel, val, tip) {
			var lvl = val >= 75 ? 'danger' : (val >= 62 ? 'warn' : 'ok');
			var pct = Math.max(8, Math.min(100, ((val - 20) / 70) * 100));
			var fill = el('div', 'mf-temp-fill');
			fill.style.clipPath = 'inset(0 ' + (100 - pct).toFixed(1) + '% 0 0 round 999px)';
			var gauge;
			if (tempLayout === 'stack') {
				gauge = add(el('div', 'mf-temp-gauge tone-' + lvl), [
					el('strong', 'mf-temp-v', val.toFixed(1) + '℃'),
					add(el('div', 'mf-temp-track'), [fill]),
					el('span', 'mf-temp-k', stackLabel)
				]);
			} else {
				gauge = add(el('div', 'mf-temp-gauge tone-' + lvl), [
					add(el('div', 'mf-temp-g-head'), [
						el('span', 'mf-temp-k', gridLabel),
						el('strong', 'mf-temp-v', val.toFixed(1) + '℃')
					]),
					add(el('div', 'mf-temp-track'), [fill])
				]);
			}
			if (tip) gauge.title = tip;
			return gauge;
		}
		if (temps.cpu != null)
			tempNodes.push(makeTempGauge('CPU', 'CPU 核心', temps.cpu, 'CPU 传感器温度（健康区间 < 62℃）'));
		if (temps.wifi != null) {
			var wTip = (temps.wifi_details || []).map(function(d) {
				return d.band + ': ' + d.temp + '℃';
			}).join(' · ');
			tempNodes.push(makeTempGauge('Wi-Fi', 'Wi-Fi 射频', temps.wifi, (wTip ? (wTip + ' · ') : '') + '无线射频芯片温度'));
		}
		if (!tempNodes.length)
			tempNodes.push(el('span', 'mf-note', '此设备未提供温度'));
		ui.hwCard.classList.toggle('is-temp-stack', tempLayout === 'stack');
		ui.tempGrid.className = 'mf-temp-grid' + (tempLayout === 'stack' ? ' is-stack' : (tempNodes.length <= 1 ? ' is-single' : ''));
		ui.tempGrid.replaceChildren.apply(ui.tempGrid, tempNodes);

		// 3-column Acceleration, Congestion Control & FullCone status tiles (hw=green, sw/sfe=yellow, off=dashed gray)
		var feat = s.features || {};
		function makeFeatTile(title, valueText, stateCls, tip) {
			var tile = add(el('div', 'mf-feat-tile ' + stateCls), [
				el('span', 'mf-feat-k', title),
				add(el('div', 'mf-feat-v-row'), [
					el('i', 'mf-feat-dot'),
					el('span', 'mf-feat-v', valueText)
				])
			]);
			if (tip) tile.title = tip;
			return tile;
		}
		var off = feat.offload || {};
		var offLabelMap = { hw: '硬件加速', sfe: 'SFE 加速', sw: '软件卸载' };
		var offText = off.enabled ? (offLabelMap[off.mode] || off.label || '已开启') : '已关闭';
		var offCls = !off.enabled ? 'is-off' : (off.mode === 'hw' ? 'is-on' : 'is-warn');
		var cca = feat.congestion || {};
		var ccaAlgoRaw = cca.algo ? String(cca.algo).toLowerCase() : '';
		var ccaAlgo = ccaAlgoRaw ? ccaAlgoRaw.toUpperCase() : '未检测';
		var ccaText = cca.enabled ? (ccaAlgo + ' 加速') : (ccaAlgoRaw ? (ccaAlgo + ' 默认') : '未检测');
		var ccaCls = cca.enabled ? 'is-on' : (ccaAlgoRaw === 'cubic' ? 'is-info' : 'is-off');
		var fc = feat.fullcone || {};
		var fcOn = !!fc.enabled;

		ui.featuresWrap.replaceChildren(
			makeFeatTile('流量加速', offText, offCls, off.mode === 'hw' ? '已开启硬件流量加速（最佳性能）' : (off.enabled ? ('当前为' + (off.label || offText) + '（软件加速，未开启硬件加速）') : '未开启硬件加速、SFE 或软件流量卸载')),
			makeFeatTile('拥塞控制', ccaText, ccaCls, cca.enabled ? ('已启用 ' + ccaAlgo + ' TCP 拥塞控制算法') : (ccaAlgoRaw ? ('当前使用内核默认算法 ' + ccaAlgo + '，未开启 BBR') : '未检测到 TCP 拥塞控制算法')),
			makeFeatTile('FullCone NAT', fcOn ? '已开启' : '已关闭', fcOn ? 'is-on' : 'is-off', fcOn ? '全锥形 NAT 已开启' : '全锥形 NAT 当前已关闭')
		);
		ui.featuresWrap.style.display = '';

		updateRadios(s.radios);
		updateClusterAndSwitch(s);
	}

	function formatBpsCompact(bps) {
		if (bps == null || !isFinite(bps) || bps < 0)
			return '—';
		if (bps >= 1e9)
			return (bps / 1e9).toFixed(2) + ' Gbps';
		if (bps >= 1e6)
			return (bps / 1e6).toFixed(1) + ' Mbps';
		if (bps >= 1e3)
			return (bps / 1e3).toFixed(0) + ' Kbps';
		return Math.round(bps) + ' bps';
	}

	var PORT_PEER_LS_KEY = 'maofan_port_peers_v1';
	function loadPortPeers() {
		try {
			var raw = window.localStorage && window.localStorage.getItem(PORT_PEER_LS_KEY);
			return raw ? JSON.parse(raw) : {};
		} catch (e) {
			return {};
		}
	}
	function savePortPeer(key, val) {
		try {
			var map = loadPortPeers();
			if (val) map[key] = val;
			else delete map[key];
			if (window.localStorage)
				window.localStorage.setItem(PORT_PEER_LS_KEY, JSON.stringify(map));
		} catch (e) {}
	}

	function defaultPortPeer(devKey, portName, peerPon, swPorts, detectedPeer) {
		if (detectedPeer)
			return detectedPeer;
		if (portName === 'pon0')
			return (peerPon && peerPon.olt_vendor) ? ('OLT ' + peerPon.olt_vendor) : 'OLT 光纤上联';
		if (portName === 'lan1') {
			var matchSw = (swPorts || []).find(function(sp) { return sp.detected_ip === devKey; });
			return matchSw ? ('交换机 P' + matchSw.port_num) : '交换机 .99';
		}
		return '';
	}

	function renderPortInspectorText(info) {
		if (!ui || !ui.topoInspector)
			return;
		if (!info) {
			ui.topoInspector.replaceChildren(
				el('span', '', '悬停拓扑图任意端口查看实时速率与累计流量'),
				el('span', 'mf-topo-insp-hint', '点击有线端口可标注连接设备')
			);
			return;
		}
		ui.topoInspector.replaceChildren(
			el('strong', '', info.title),
			el('span', '', info.details),
			el('span', 'mf-topo-insp-hint', '点击有线口可标注连接')
		);
	}

	function renderTopologySvg(peers, sw, peerMap, easytier, s) {
		var p0 = peers[0] || { ip: '192.168.1.97', hostname: 'PT1500-UNICOM', online: false, ports: [] };
		var p1 = peers[1] || { ip: '192.168.1.98', hostname: 'PT1500-CMCC', online: false, ports: [] };
		var p0Pon = p0.pon || (s && s.pon) || {};
		var p1Pon = p1.pon || {};
		var p0Lan1 = (p0.ports || []).find(function(x) { return x.name === 'lan1'; }) || {};
		var p1Lan1 = (p1.ports || []).find(function(x) { return x.name === 'lan1'; }) || {};
		var p0PonPort = (p0.ports || []).find(function(x) { return x.name === 'pon0'; }) || {};
		var p1PonPort = (p1.ports || []).find(function(x) { return x.name === 'pon0'; }) || {};
		var swPorts = (sw && sw.ports) || [];
		var hasEt = !!(easytier && easytier.up);
		var inspectEntries = {};

		var svg = svgNode('svg', { viewBox: '0 0 1200 326', class: 'mf-topo-svg', role: 'img', 'aria-label': '全屋网络物理拓扑与三机端口详情图' });

		var defs = svgNode('defs', {});
		var filt = svgNode('filter', { id: 'mfTopoShadow', x: '-6%', y: '-10%', width: '112%', height: '128%' });
		filt.appendChild(svgNode('feDropShadow', { dx: '0', dy: '3', stdDeviation: '5', 'flood-color': '#0f172a', 'flood-opacity': '0.08' }));
		defs.appendChild(filt);
		svg.appendChild(defs);

		function drawFiberIcon(parent, x, y, active) {
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')' });
			g.appendChild(svgNode('rect', { x: 0, y: 0, width: 28, height: 28, rx: 8, class: 'mf-topo-ico-box ' + (active ? 'is-ok' : 'is-warn') }));
			g.appendChild(svgNode('path', {
				d: 'M8.8 18.2h10.4a3.4 3.4 0 0 0 .6-6.7A4.5 4.5 0 0 0 10.5 10.4 3.6 3.6 0 0 0 8.8 18.2z',
				class: 'mf-topo-ico-stroke ' + (active ? 'is-ok' : 'is-warn')
			}));
			parent.appendChild(g);
		}

		function drawRouterIcon(parent, x, y, tone) {
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')' });
			g.appendChild(svgNode('rect', { x: 0, y: 0, width: 34, height: 34, rx: 9, class: 'mf-topo-ico-box ' + tone }));
			g.appendChild(svgNode('path', { d: 'M10.5 15V8.5M23.5 15V8.5', class: 'mf-topo-ico-stroke ' + tone }));
			g.appendChild(svgNode('rect', { x: 6.5, y: 15, width: 21, height: 10.5, rx: 2.8, class: 'mf-topo-ico-stroke ' + tone }));
			g.appendChild(svgNode('circle', { cx: 11.5, cy: 20.2, r: 1.4, class: 'mf-topo-ico-dot ' + tone }));
			g.appendChild(svgNode('circle', { cx: 16.5, cy: 20.2, r: 1.4, class: 'mf-topo-ico-dot ' + tone }));
			g.appendChild(svgNode('line', { x1: 20.5, y1: 20.2, x2: 24.5, y2: 20.2, class: 'mf-topo-ico-stroke ' + tone }));
			parent.appendChild(g);
		}

		function drawSwitchIcon(parent, x, y, active) {
			var tone = active ? 'is-ok' : 'is-warn';
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')' });
			g.appendChild(svgNode('rect', { x: 0, y: 0, width: 30, height: 30, rx: 8, class: 'mf-topo-ico-box ' + tone }));
			g.appendChild(svgNode('rect', { x: 5, y: 9.5, width: 20, height: 11, rx: 2.2, class: 'mf-topo-ico-stroke ' + tone }));
			for (var k = 0; k < 4; k++) {
				g.appendChild(svgNode('rect', { x: 7.5 + k * 4, y: 13.2, width: 2.4, height: 3.6, rx: 0.5, class: 'mf-topo-ico-dot ' + tone }));
			}
			parent.appendChild(g);
		}

		function drawLeafIcon(parent, x, y, kind, tone) {
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')' });
			g.appendChild(svgNode('rect', { x: 0, y: 0, width: 28, height: 28, rx: 8, class: 'mf-topo-ico-box ' + tone }));
			if (kind === 'mesh') {
				g.appendChild(svgNode('circle', { cx: 14, cy: 8.5, r: 2, class: 'mf-topo-ico-dot ' + tone }));
				g.appendChild(svgNode('circle', { cx: 8.5, cy: 19, r: 2, class: 'mf-topo-ico-dot ' + tone }));
				g.appendChild(svgNode('circle', { cx: 19.5, cy: 19, r: 2, class: 'mf-topo-ico-dot ' + tone }));
				g.appendChild(svgNode('path', { d: 'M14 10.5L9.8 17M14 10.5L18.2 17M10.5 19H17.5', class: 'mf-topo-ico-stroke ' + tone }));
			} else if (kind === 'ap') {
				g.appendChild(svgNode('path', { d: 'M7.5 11.5a9.2 9.2 0 0 1 13 0', class: 'mf-topo-ico-stroke ' + tone }));
				g.appendChild(svgNode('path', { d: 'M10.2 14.3a5.5 5.5 0 0 1 7.6 0', class: 'mf-topo-ico-stroke ' + tone }));
				g.appendChild(svgNode('circle', { cx: 14, cy: 16.8, r: 1.2, class: 'mf-topo-ico-dot ' + tone }));
				g.appendChild(svgNode('rect', { x: 6, y: 19.5, width: 16, height: 4.5, rx: 1.8, class: 'mf-topo-ico-stroke ' + tone }));
				g.appendChild(svgNode('circle', { cx: 18.5, cy: 21.75, r: 0.9, class: 'mf-topo-ico-dot ' + tone }));
			} else {
				g.appendChild(svgNode('rect', { x: 7, y: 7.5, width: 14, height: 9, rx: 1.8, class: 'mf-topo-ico-stroke ' + tone }));
				g.appendChild(svgNode('path', { d: 'M10.5 19.5h7M14 16.5v3', class: 'mf-topo-ico-stroke ' + tone }));
			}
			parent.appendChild(g);
		}

		function addCurve(d, active, cls) {
			svg.appendChild(svgNode('path', {
				d: d,
				class: 'mf-topo-edge ' + (active ? 'is-up' : 'is-down') + (cls ? (' ' + cls) : '')
			}));
		}
		function addPortDot(x, y, active) {
			svg.appendChild(svgNode('circle', { cx: x, cy: y, r: 3.5, class: 'mf-topo-pdot ' + (active ? 'is-up' : 'is-down') }));
		}
		function addEdgeTag(x, y, text, active) {
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')' });
			var w = Math.max(66, text.length * 6.3 + 16);
			g.appendChild(svgNode('rect', { x: -w / 2, y: -9.5, width: w, height: 19, rx: 9.5, class: 'mf-topo-tag-bg ' + (active ? 'is-up' : 'is-down') }));
			var t = svgNode('text', { x: 0, y: 3.2, 'text-anchor': 'middle', class: 'mf-topo-tag-txt' });
			t.textContent = text;
			g.appendChild(t);
			svg.appendChild(g);
		}

		var swX = hasEt ? 360 : 230;
		var swP0Idx = swPorts.findIndex(function(sp) { return sp.detected_ip === p0.ip; });
		var swP1Idx = swPorts.findIndex(function(sp) { return sp.detected_ip === p1.ip; });
		var swP0X = swP0Idx >= 0 ? (swX + 14 + swP0Idx * 119 + 56) : (swX + 190);
		var swP1X = swP1Idx >= 0 ? (swX + 14 + swP1Idx * 119 + 56) : (swX + 430);
		var swP0Tag = swP0Idx >= 0 ? ('LAN1 ↔ P' + swPorts[swP0Idx].port_num + ' · ' + (p0Lan1.speed_label || '2.5G')) : ('LAN1 · ' + (p0Lan1.speed_label || '2.5G'));
		var swP1Tag = swP1Idx >= 0 ? ('LAN1 ↔ P' + swPorts[swP1Idx].port_num + ' · ' + (p1Lan1.speed_label || '2.5G')) : ('LAN1 · ' + (p1Lan1.speed_label || '2.5G'));
		var p0Lan1AnchorX = 162;
		var p1Lan1AnchorX = 862;

		// Tier 1->2 & 2->3 paths
		addCurve('M 250 46 L 250 64', !!p0Pon.link_up, '');
		addCurve('M 950 46 L 950 64', !!p1Pon.link_up, '');
		addCurve('M 480 100 L 720 100', !!(p0.online && p1.online), 'is-vrrp');
		addCurve('M ' + p0Lan1AnchorX + ' 156 C ' + p0Lan1AnchorX + ' 172, ' + swP0X + ' 162, ' + swP0X + ' 176', !!p0Lan1.up, '');
		addCurve('M ' + p1Lan1AnchorX + ' 156 C ' + p1Lan1AnchorX + ' 172, ' + swP1X + ' 162, ' + swP1X + ' 176', !!p1Lan1.up, '');

		// Tier 3->4 downstream AP branches & EasyTier planar mesh branch
		var p1Idx = swPorts.findIndex(function(sp) { return sp.port_num === 1; });
		var p3Idx = swPorts.findIndex(function(sp) { return sp.port_num === 3; });
		var p1Sw = p1Idx >= 0 ? swPorts[p1Idx] : null;
		var p3Sw = p3Idx >= 0 ? swPorts[p3Idx] : null;
		var p1PortX = swX + 14 + (p1Idx >= 0 ? p1Idx : 0) * 119 + 56;
		var p3PortX = swX + 14 + (p3Idx >= 0 ? p3Idx : 2) * 119 + 56;
		var etLayout = hasEt ? { x: 20, w: 320, cx: 180 } : null;
		var ap1Layout = hasEt ? { x: 360, w: 400, cx: 560 } : { x: 140, w: 430, cx: 355 };
		var ap3Layout = hasEt ? { x: 780, w: 400, cx: 980 } : { x: 630, w: 430, cx: 845 };
		if (hasEt)
			addCurve('M 70 156 C 70 218, ' + etLayout.cx + ' 218, ' + etLayout.cx + ' 280', true, 'is-vrrp');
		addCurve('M ' + p1PortX + ' 258 C ' + p1PortX + ' 272, ' + ap1Layout.cx + ' 268, ' + ap1Layout.cx + ' 280', !!(p1Sw && p1Sw.up), '');
		addCurve('M ' + p3PortX + ' 258 C ' + p3PortX + ' 272, ' + ap3Layout.cx + ' 268, ' + ap3Layout.cx + ' 280', !!(p3Sw && p3Sw.up), '');

		// Tier 1: Compact OLT Nodes (with optical RX telemetry)
		function drawOltCard(x, y, title, sub, state, active) {
			var tone = active ? 'is-ok' : 'is-warn';
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')', filter: 'url(#mfTopoShadow)' });
			g.appendChild(svgNode('rect', { x: 0, y: 0, width: 420, height: 42, rx: 11, class: 'mf-topo-node ' + tone }));
			drawFiberIcon(g, 9, 7, active);
			var t1 = svgNode('text', { x: 46, y: 18, class: 'mf-topo-node-title' });
			t1.textContent = title;
			var t2 = svgNode('text', { x: 46, y: 33, class: 'mf-topo-node-sub' });
			t2.textContent = sub;
			g.appendChild(t1);
			g.appendChild(t2);
			var bw = 44;
			g.appendChild(svgNode('rect', { x: 420 - bw - 10, y: 11, width: bw, height: 20, rx: 10, class: 'mf-topo-badge ' + tone }));
			var tb = svgNode('text', { x: 420 - bw / 2 - 10, y: 24.5, 'text-anchor': 'middle', class: 'mf-topo-badge-txt ' + tone });
			tb.textContent = state || '—';
			g.appendChild(tb);
			svg.appendChild(g);
		}
		var p0OptStr = (p0Pon.optical && p0Pon.optical.rx_dbm != null) ? (' · Rx ' + p0Pon.optical.rx_dbm + 'dBm') : '';
		var p1OptStr = (p1Pon.optical && p1Pon.optical.rx_dbm != null) ? (' · Rx ' + p1Pon.optical.rx_dbm + 'dBm') : '';
		drawOltCard(40, 4, '联通 OLT · ' + (p0Pon.olt_vendor || 'HWTC'), 'XGPON · ONU #' + (p0Pon.onu_id != null ? p0Pon.onu_id : '—') + p0OptStr, p0Pon.ploam_state, !!p0Pon.link_up);
		drawOltCard(740, 4, '移动 OLT · ' + (p1Pon.olt_vendor || 'ZTEG'), 'XGPON · ONU #' + (p1Pon.onu_id != null ? p1Pon.onu_id : '—') + p1OptStr, p1Pon.ploam_state, !!p1Pon.link_up);

		// Tier 2: Wide Router Cards with 5 spacious inline Port Micro-Chips
		function compactRateMini(bps) {
			return formatBpsCompact(bps).replace(/\s+/g, '').replace(/bps$/i, '');
		}
		function drawRouterCard(x, y, roleTitle, peer, ponObj, tone) {
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')', filter: 'url(#mfTopoShadow)' });
			var st = (peer.ha && peer.ha.state_name) || (peer.online ? '在线' : '离线');
			var sub = peer.ip +
				(peer.memory ? (' · ' + (peer.memory.resident_kb / 1024).toFixed(0) + 'MB') : '') +
				(st === 'MASTER' ? ' · VIP .1' : '') +
				(ponObj.optical && ponObj.optical.temp_c != null ? (' · ' + ponObj.optical.temp_c + '℃') : '');
			g.appendChild(svgNode('rect', { x: 0, y: 0, width: 460, height: 92, rx: 13, class: 'mf-topo-node ' + tone }));
			g.appendChild(svgNode('rect', { x: 0, y: 10, width: 4, height: 72, rx: 2, class: 'mf-topo-accent ' + tone }));
			drawRouterIcon(g, 12, 8, tone);
			var t1 = svgNode('text', { x: 54, y: 21, class: 'mf-topo-node-title' });
			t1.textContent = roleTitle + ' · ' + (peer.hostname || '');
			var t2 = svgNode('text', { x: 54, y: 37, class: 'mf-topo-node-sub' });
			t2.textContent = sub;
			g.appendChild(t1);
			g.appendChild(t2);
			var bw = Math.max(54, st.length * 7.2 + 14);
			g.appendChild(svgNode('rect', { x: 460 - bw - 10, y: 9, width: bw, height: 19, rx: 9.5, class: 'mf-topo-badge ' + tone }));
			var tb = svgNode('text', { x: 460 - bw / 2 - 10, y: 22, 'text-anchor': 'middle', class: 'mf-topo-badge-txt ' + tone });
			tb.textContent = st;
			g.appendChild(tb);

			var rPorts = Array.isArray(peer.ports) && peer.ports.length ? peer.ports.slice(0, 5) : [
				{ name: 'pon0', label: 'PON 光口', up: !!ponObj.link_up, speed_label: ponObj.ploam_state || 'O5' },
				{ name: 'lan1', label: 'LAN1', up: false, speed_label: '未连接' },
				{ name: 'lan2', label: 'LAN2', up: false, speed_label: '未连接' },
				{ name: 'lan3', label: 'LAN3', up: false, speed_label: '未连接' },
				{ name: 'lan4', label: 'LAN4', up: false, speed_label: '未连接' }
			];
			rPorts.forEach(function(pt, idx) {
				var px = 12 + idx * 88;
				var py = 49;
				var isUp = !!pt.up;
				var pKey = peer.ip + ':' + pt.name;
				var shortId = pt.name === 'pon0' ? 'PON' : ('L' + pt.name.replace(/^lan/, ''));
				var spd = isUp ? (pt.name === 'pon0' ? (ponObj.ploam_state || 'O5') : (pt.speed_label || 'UP')) : '未连';
				var peerText = peerMap[pKey] || defaultPortPeer(peer.ip, pt.name, ponObj, swPorts, null);
				var subLine = isUp
					? (pt.rx_bps != null ? ('↓' + compactRateMini(pt.rx_bps) + ' ↑' + compactRateMini(pt.tx_bps)) : (peerText || '在线'))
					: (peerText || '未连');
				var pg = svgNode('g', { class: 'mf-topo-rport-g' });
				pg.appendChild(svgNode('rect', { x: px, y: py, width: 84, height: 35, rx: 7, class: 'mf-topo-rport ' + (isUp ? 'is-ok' : 'is-down') }));
				pg.appendChild(svgNode('circle', { cx: px + 8, cy: py + 11, r: 2.5, class: 'mf-topo-pdot ' + (isUp ? 'is-up' : 'is-down') }));
				var tl = svgNode('text', { x: px + 15, y: py + 14, class: 'mf-topo-rport-id' });
				tl.textContent = shortId + ' ' + spd;
				var ts = svgNode('text', { x: px + 42, y: py + 28, 'text-anchor': 'middle', class: isUp && pt.rx_bps != null ? 'mf-topo-swp-rate' : 'mf-topo-rport-sub' });
				ts.textContent = String(subLine).slice(0, 12);
				pg.appendChild(tl);
				pg.appendChild(ts);

				var detailParts = [isUp ? (pt.speed_label || '在线') : '未连接'];
				if (isUp && pt.rx_bps != null)
					detailParts.push('↓' + formatBpsCompact(pt.rx_bps) + ' ↑' + formatBpsCompact(pt.tx_bps));
				if (pt.rx_bytes != null && pt.tx_bytes != null)
					detailParts.push('收 ' + core.bytes(pt.rx_bytes) + ' / 发 ' + core.bytes(pt.tx_bytes));
				if (pt.name === 'pon0' && ponObj.optical && ponObj.optical.rx_dbm != null)
					detailParts.push('光强 ' + ponObj.optical.rx_dbm + 'dBm');
				if (peerText)
					detailParts.push('对端 → ' + peerText);
				var inspectSpec = { title: roleTitle + ' ' + (pt.label || pt.name) + '：', details: detailParts.join(' · ') };
				inspectEntries[pKey] = inspectSpec;
				pg.addEventListener('mouseenter', function() {
					topoInspectKey = pKey;
					renderPortInspectorText(inspectSpec);
				});
				if (pt.name !== 'pon0') {
					pg.addEventListener('click', function() {
						var next = window.prompt('输入 ' + roleTitle + ' ' + (pt.label || pt.name) + ' 连接的设备名称（留空清除）：', peerText || '');
						if (next !== null) {
							savePortPeer(pKey, next.trim());
							if (latest) updateView(latest);
						}
					});
				}
				g.appendChild(pg);
			});
			svg.appendChild(g);
		}
		var p0St = (p0.ha && p0.ha.state_name) || (p0.online ? '在线' : '离线');
		var p1St = (p1.ha && p1.ha.state_name) || (p1.online ? '在线' : '离线');
		drawRouterCard(20, 64, '#1 主路由', p0, p0Pon, p0St === 'MASTER' ? 'is-ok' : 'is-info');
		drawRouterCard(720, 64, '#2 备路由', p1, p1Pon, p1St === 'MASTER' ? 'is-ok' : (p1.online ? 'is-info' : 'is-warn'));

		// Tier 3: Wide Switch Chassis Card (740px) with 6 Spacious Interactive Ports
		var swInfo = (sw && sw.info) || {};
		var swTone = (sw && sw.online) ? 'is-ok' : 'is-warn';
		var swRxSum = 0, swTxSum = 0;
		swPorts.forEach(function(sp) { if (sp.up) { swRxSum += (sp.rx_bps || 0); swTxSum += (sp.tx_bps || 0); } });
		var swG = svgNode('g', { transform: 'translate(' + swX + ', 176)', filter: 'url(#mfTopoShadow)' });
		swG.appendChild(svgNode('rect', { x: 0, y: 0, width: 740, height: 82, rx: 13, class: 'mf-topo-node ' + swTone }));
		swG.appendChild(svgNode('rect', { x: 0, y: 10, width: 4, height: 62, rx: 2, class: 'mf-topo-accent ' + swTone }));
		drawSwitchIcon(swG, 12, 6, !!(sw && sw.online));
		var swT1 = svgNode('text', { x: 50, y: 19, class: 'mf-topo-node-title' });
		swT1.textContent = '核心交换机 · ' + (swInfo.hw_ver || 'SWGT024 V2.0');
		var swT2 = svgNode('text', { x: 50, y: 33, class: 'mf-topo-node-sub' });
		swT2.textContent = (swInfo.ip_address || '192.168.1.99') + ' · 4×2.5G + 2×10G SFP+' + ((swRxSum > 0 || swTxSum > 0) ? (' · 总吞吐 ↓' + formatBpsCompact(swRxSum) + ' ↑' + formatBpsCompact(swTxSum)) : '');
		swG.appendChild(swT1);
		swG.appendChild(swT2);
		swG.appendChild(svgNode('rect', { x: 682, y: 9, width: 46, height: 19, rx: 9.5, class: 'mf-topo-badge ' + swTone }));
		var swB = svgNode('text', { x: 705, y: 22, 'text-anchor': 'middle', class: 'mf-topo-badge-txt ' + swTone });
		swB.textContent = (sw && sw.online) ? '在线' : '离线';
		swG.appendChild(swB);

		swPorts.slice(0, 6).forEach(function(sp, i) {
			var px = 14 + i * 119;
			var pKey = 'sw99:P' + sp.port_num;
			var apMini = sp.ap_info && sp.ap_info.name ? sp.ap_info.name : '';
			var fullPeer = peerMap[pKey] || sp.detected_peer || '';
			var shortLbl = peerMap[pKey] || apMini || sp.detected_peer || '';
			var cls = !sp.enabled ? 'is-off' : (sp.up ? 'is-ok' : 'is-down');
			var sg = svgNode('g', { class: 'mf-topo-rport-g' });
			sg.appendChild(svgNode('rect', { x: px, y: 39, width: 112, height: 37, rx: 7, class: 'mf-topo-swp ' + cls }));
			sg.appendChild(svgNode('rect', { x: px + 6, y: 44, width: 10, height: 7.5, rx: 1.8, class: 'mf-topo-sw-jack ' + cls }));
			var pt1 = svgNode('text', { x: px + 20, y: 50.5, class: 'mf-topo-swp-txt' });
			pt1.textContent = 'P' + sp.port_num + ' ' + (sp.up ? sp.speed_label : (sp.enabled ? '断' : '禁'));
			var pt2 = svgNode('text', { x: px + 56, y: 61.5, 'text-anchor': 'middle', class: 'mf-topo-swp-sub' });
			pt2.textContent = shortLbl ? shortLbl.slice(0, 10) : (sp.is_sfp ? 'SFP+' : 'RJ45');
			var pt3 = svgNode('text', { x: px + 56, y: 71.5, 'text-anchor': 'middle', class: sp.up ? 'mf-topo-swp-rate' : 'mf-topo-swp-sub' });
			pt3.textContent = sp.up
				? ('↓' + compactRateMini(sp.rx_bps) + ' ↑' + compactRateMini(sp.tx_bps))
				: (sp.enabled ? '未连接' : '已禁用');
			sg.appendChild(pt1);
			sg.appendChild(pt2);
			sg.appendChild(pt3);

			var sParts = [sp.up ? (sp.speed_label || '在线') : (!sp.enabled ? '已禁用' : '未连接')];
			if (sp.up && sp.rx_bps != null)
				sParts.push('↓' + formatBpsCompact(sp.rx_bps) + ' ↑' + formatBpsCompact(sp.tx_bps));
			if (sp.rx_bytes != null && sp.tx_bytes != null)
				sParts.push('收 ' + core.bytes(sp.rx_bytes) + ' / 发 ' + core.bytes(sp.tx_bytes));
			if (fullPeer)
				sParts.push('对端 → ' + fullPeer);
			if (sp.ap_info && sp.ap_info.client_count != null)
				sParts.push('下联 ' + sp.ap_info.client_count + ' 终端');
			var swSpec = { title: '交换机 Port ' + sp.port_num + ' (' + (sp.is_sfp ? 'SFP+' : 'RJ45') + ')：', details: sParts.join(' · ') };
			inspectEntries[pKey] = swSpec;
			sg.addEventListener('mouseenter', function() {
				topoInspectKey = pKey;
				renderPortInspectorText(swSpec);
			});
			sg.addEventListener('click', function() {
				var next = window.prompt('输入 交换机 Port ' + sp.port_num + ' 连接的设备名称（留空清除）：', fullPeer || '');
				if (next !== null) {
					savePortPeer(pKey, next.trim());
					if (latest) updateView(latest);
				}
			});
			swG.appendChild(sg);
		});
		svg.appendChild(swG);

		// Tier 4: Dual Wi-Fi AP Nodes & EasyTier Overlay Mesh
		function drawLeafCard(x, y, w, kind, title, sub, badge, tone, inspectSpec) {
			var g = svgNode('g', { transform: 'translate(' + x + ',' + y + ')', filter: 'url(#mfTopoShadow)', class: inspectSpec ? 'mf-topo-rport-g' : '' });
			g.appendChild(svgNode('rect', { x: 0, y: 0, width: w, height: 42, rx: 11, class: 'mf-topo-node ' + tone }));
			g.appendChild(svgNode('rect', { x: 0, y: 8, width: 4, height: 26, rx: 2, class: 'mf-topo-accent ' + tone }));
			drawLeafIcon(g, 9, 7, kind, tone);
			var t1 = svgNode('text', { x: 45, y: 18, class: 'mf-topo-node-title' });
			t1.textContent = title;
			var t2 = svgNode('text', { x: 45, y: 34, class: 'mf-topo-node-sub' });
			t2.textContent = sub;
			g.appendChild(t1);
			g.appendChild(t2);
			if (badge) {
				var bw = Math.max(42, badge.length * 7 + 14);
				g.appendChild(svgNode('rect', { x: w - bw - 9, y: 6, width: bw, height: 18, rx: 9, class: 'mf-topo-badge ' + tone }));
				var tb = svgNode('text', { x: w - bw / 2 - 9, y: 18.5, 'text-anchor': 'middle', class: 'mf-topo-badge-txt ' + tone });
				tb.textContent = badge;
				g.appendChild(tb);
			}
			if (inspectSpec) {
				g.addEventListener('mouseenter', function() {
					topoInspectKey = inspectSpec.key;
					renderPortInspectorText(inspectSpec);
				});
			}
			svg.appendChild(g);
		}
		function buildApCardSpec(swPort, customKey, defaultTitle, defaultIp, extraHint) {
			var ap = (swPort && swPort.ap_info) || null;
			var up = !!(swPort && swPort.up);
			var liveIp = (ap && ap.ip) || defaultIp;
			var staticIp = (ap && ap.static_ip) || defaultIp;
			var pending = !!(ap && ap.pending_renew && staticIp && liveIp && liveIp !== staticIp);
			var title = peerMap[customKey] || (ap && ap.name) || defaultTitle;
			var cnt = (ap && ap.client_count != null) ? ap.client_count : (swPort && swPort.mac_count > 1 ? swPort.mac_count - 1 : null);
			var cntStr = (cnt != null && cnt > 0) ? (' · ' + cnt + '终端') : (extraHint ? (' · ' + extraHint) : '');
			var rateStr = up ? (' · ↓' + formatBpsCompact(swPort.rx_bps) + ' ↑' + formatBpsCompact(swPort.tx_bps)) : ' · 离线';
			var badge = !up ? '离线' : (pending ? ('待→.' + staticIp.split('.')[3]) : '在线');
			var tone = !up ? 'is-warn' : (pending ? 'is-info' : 'is-ok');
			var spec = {
				key: 'ap:' + customKey,
				title: title + ' (' + liveIp + ')：',
				details: '交换机 Port ' + (swPort ? swPort.port_num : '?') +
					(ap && ap.mac ? (' · MAC ' + ap.mac) : '') +
					(pending ? (' · 已配置静态 ' + staticIp) : '') +
					(cnt != null ? (' · 下联 ' + cnt + ' 终端') : '') +
					(up && swPort.rx_bytes != null ? (' · 收 ' + core.bytes(swPort.rx_bytes) + ' / 发 ' + core.bytes(swPort.tx_bytes)) : '')
			};
			inspectEntries[spec.key] = spec;
			return {
				title: title,
				sub: liveIp + cntStr + rateStr,
				badge: badge,
				tone: tone,
				spec: spec
			};
		}
		var ap1 = buildApCardSpec(p1Sw, 'sw99:P1', '主卧 AP', '192.168.1.96', 'TL-7DR6560');
		var ap3 = buildApCardSpec(p3Sw, 'sw99:P3', '客厅 AP', '192.168.1.95', '含PVE/IoT');
		if (hasEt) {
			var etPeers = easytier.peers || [];
			var etMain = etPeers.find(function(ep) { return ep.ipv4 === '10.144.144.2'; }) || etPeers[0];
			var etSub = (easytier.self_ip || '10.144.144.5') + ' · ' + etPeers.length + '节点' + (etMain && etMain.lat_ms != null ? (' · 办公室 ' + Math.round(etMain.lat_ms) + 'ms') : '');
			drawLeafCard(etLayout.x, 280, etLayout.w, 'mesh', 'EasyTier 组网', etSub, 'et0', 'is-info', null);
		}
		drawLeafCard(ap1Layout.x, 280, ap1Layout.w, 'ap', ap1.title, ap1.sub, ap1.badge, ap1.tone, ap1.spec);
		drawLeafCard(ap3Layout.x, 280, ap3Layout.w, 'ap', ap3.title, ap3.sub, ap3.badge, ap3.tone, ap3.spec);

		// Connection dots & live throughput tags
		addPortDot(250, 46, !!p0Pon.link_up);
		addPortDot(250, 64, !!p0Pon.link_up);
		addPortDot(950, 46, !!p1Pon.link_up);
		addPortDot(950, 64, !!p1Pon.link_up);
		addPortDot(p0Lan1AnchorX, 156, !!p0Lan1.up);
		addPortDot(swP0X, 176, !!p0Lan1.up);
		addPortDot(p1Lan1AnchorX, 156, !!p1Lan1.up);
		addPortDot(swP1X, 176, !!p1Lan1.up);
		if (hasEt) {
			addPortDot(70, 156, true);
			addPortDot(etLayout.cx, 280, true);
		}
		addPortDot(p1PortX, 258, !!(p1Sw && p1Sw.up));
		addPortDot(ap1Layout.cx, 280, !!(p1Sw && p1Sw.up));
		addPortDot(p3PortX, 258, !!(p3Sw && p3Sw.up));
		addPortDot(ap3Layout.cx, 280, !!(p3Sw && p3Sw.up));

		var p0PonRate = p0PonPort.rx_bps != null ? ('↓' + formatBpsCompact(p0PonPort.rx_bps) + ' ↑' + formatBpsCompact(p0PonPort.tx_bps)) : (p0PonPort.speed_label || 'XGPON');
		var p1PonRate = p1PonPort.rx_bps != null ? ('↓' + formatBpsCompact(p1PonPort.rx_bps) + ' ↑' + formatBpsCompact(p1PonPort.tx_bps)) : (p1PonPort.speed_label || 'XGPON');
		addEdgeTag(250, 55, p0PonRate, !!p0Pon.link_up);
		addEdgeTag(950, 55, p1PonRate, !!p1Pon.link_up);
		addEdgeTag(600, 100, 'VRRP ' + (p1.rtt_ms != null ? (p1.rtt_ms.toFixed(1) + 'ms') : '心跳'), !!(p0.online && p1.online));
		addEdgeTag(Math.round((p0Lan1AnchorX + swP0X) / 2), 166, swP0Tag, !!p0Lan1.up);
		addEdgeTag(Math.round((p1Lan1AnchorX + swP1X) / 2), 166, swP1Tag, !!p1Lan1.up);
		if (hasEt)
			addEdgeTag(Math.round((70 + etLayout.cx) / 2), 218, 'et0 隧道', true);
		addEdgeTag(Math.round((p1PortX + ap1Layout.cx) / 2), 269, 'P1 ↔ ' + ((p1Sw && p1Sw.speed_label) || '2.5G'), !!(p1Sw && p1Sw.up));
		addEdgeTag(Math.round((p3PortX + ap3Layout.cx) / 2), 269, 'P3 ↔ ' + ((p3Sw && p3Sw.speed_label) || '2.5G'), !!(p3Sw && p3Sw.up));

		if (topoInspectKey && inspectEntries[topoInspectKey])
			renderPortInspectorText(inspectEntries[topoInspectKey]);
		else
			renderPortInspectorText(null);

		return svg;
	}

	var VIZ_PALETTE = ['#5e72e4', '#10b981', '#0ea5e9', '#f97316', '#8b5cf6', '#ef4444', '#f59e0b', '#3b82f6', '#ec4899', '#14b8a6'];
	var ENGINE_LABEL = { tls_sni: 'TLS', audit_sni: 'SNI', http_host: 'HTTP', quic_sni: 'QUIC', audit_dns: 'DNS' };

	function renderAuditSankeySvg(sankeyData, onFilterChange, tipEl) {
		var rawDevs = (sankeyData && sankeyData.devices) || [];
		var rawTgts = (sankeyData && sankeyData.targets) || [];
		var rawLinks = (sankeyData && sankeyData.links) || [];
		var tgts = [];
		var tgtRemap = {};
		rawTgts.forEach(function(t, i) {
			if (sankeyHideOther && t.id === 'unclassified')
				return;
			tgtRemap[i] = tgts.length;
			tgts.push({ id: t.id, name: t.name, is_app: t.is_app, grp: t.grp, count: 0 });
		});

		var filteredLinks = [];
		var devCounts = rawDevs.map(function() { return 0; });
		rawLinks.forEach(function(lk) {
			if (tgtRemap[lk.dst] === undefined)
				return;
			var ndst = tgtRemap[lk.dst];
			var cnt = Number(lk.count || 0);
			if (cnt <= 0)
				return;
			filteredLinks.push({ src: lk.src, dst: ndst, count: cnt });
			devCounts[lk.src] = (devCounts[lk.src] || 0) + cnt;
			tgts[ndst].count += cnt;
		});

		var devs = [];
		var devRemap = {};
		rawDevs.forEach(function(d, i) {
			if (devCounts[i] <= 0)
				return;
			devRemap[i] = devs.length;
			devs.push({ name: d.name, ip: d.ip, mac: d.mac, count: devCounts[i] });
		});
		var links = filteredLinks.map(function(lk) {
			return { src: devRemap[lk.src], dst: lk.dst, count: lk.count };
		}).filter(function(lk) { return lk.src !== undefined; });

		if (!devs.length || !tgts.length || !links.length)
			return null;

		var W = 640, H = 304;
		var leftX = 128, rightX = 466, nodeW = 12;
		var topY = 6, botY = H - 6, usableH = botY - topY, gap = 5;
		function layoutCol(items) {
			var tot = 0;
			items.forEach(function(it) { tot += Math.max(1, it.count); });
			var availH = Math.max(40, usableH - gap * Math.max(0, items.length - 1));
			var y = topY;
			var boxes = items.map(function(it, i) {
				var h = Math.max(11, (Math.max(1, it.count) / Math.max(1, tot)) * availH);
				var box = { y: y, h: h, off: 0, color: VIZ_PALETTE[i % VIZ_PALETTE.length] };
				y += h + gap;
				return box;
			});
			var lastBox = boxes[boxes.length - 1];
			if (lastBox && lastBox.y + lastBox.h > botY) {
				var scale = usableH / ((lastBox.y + lastBox.h) - topY);
				boxes.forEach(function(b) {
					b.y = topY + (b.y - topY) * scale;
					b.h = Math.max(8, b.h * scale);
				});
			}
			return boxes;
		}

		var devBoxes = layoutCol(devs);
		var tgtBoxes = layoutCol(tgts);
		var svg = svgNode('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'mf-sankey-svg', role: 'img', 'aria-label': '终端与应用行为流向桑基图' });
		var linkEls = [];
		var devEls = [];
		var tgtEls = [];
		var x1 = leftX + nodeW;
		var x2 = rightX;
		var midX = (x1 + x2) / 2;

		function applyHighlight(kind, key) {
			if (!kind || kind === 'none') {
				linkEls.forEach(function(o) { o.el.setAttribute('class', 'mf-sankey-link'); });
				devEls.forEach(function(o) { o.el.setAttribute('class', 'mf-sankey-node'); });
				tgtEls.forEach(function(o) { o.el.setAttribute('class', 'mf-sankey-node'); });
				return;
			}
			var activeDevs = {}, activeTgts = {};
			linkEls.forEach(function(o, li) {
				var hit = (kind === 'dev' && o.devName === key) ||
					(kind === 'tgt' && o.tgtId === key) ||
					(kind === 'link' && li === key);
				o.el.setAttribute('class', 'mf-sankey-link ' + (hit ? 'is-hi' : 'is-dim'));
				if (hit) {
					activeDevs[o.lk.src] = true;
					activeTgts[o.lk.dst] = true;
				}
			});
			devEls.forEach(function(o, i) { o.el.setAttribute('class', 'mf-sankey-node' + (activeDevs[i] ? '' : ' is-dim')); });
			tgtEls.forEach(function(o, i) { o.el.setAttribute('class', 'mf-sankey-node' + (activeTgts[i] ? '' : ' is-dim')); });
		}

		function restoreActiveState() {
			if (sankeyFilter)
				applyHighlight(sankeyFilter.kind, sankeyFilter.key);
			else
				applyHighlight('none');
			if (tipEl) {
				tipEl.replaceChildren(el('span', '', sankeyFilter
					? ('当前筛选：' + sankeyFilter.label + '（再次点击或点「清除筛选」还原）')
					: (sankeyHoverTip || '悬停终端、应用或连线查看行为占比 · 点击节点即可联动过滤右侧域名')));
			}
		}

		links.forEach(function(lk, li) {
			var db = devBoxes[lk.src];
			var tb = tgtBoxes[lk.dst];
			if (!db || !tb) return;
			var sh = Math.max(2, (lk.count / Math.max(1, devs[lk.src].count)) * db.h);
			var th = Math.max(2, (lk.count / Math.max(1, tgts[lk.dst].count)) * tb.h);
			var y1a = db.y + db.off;
			var y1b = Math.min(db.y + db.h, y1a + sh);
			db.off += sh;
			var y2a = tb.y + tb.off;
			var y2b = Math.min(tb.y + tb.h, y2a + th);
			tb.off += th;

			var dPath = [
				'M', x1.toFixed(1), y1a.toFixed(1),
				'C', midX.toFixed(1), y1a.toFixed(1), midX.toFixed(1), y2a.toFixed(1), x2.toFixed(1), y2a.toFixed(1),
				'L', x2.toFixed(1), y2b.toFixed(1),
				'C', midX.toFixed(1), y2b.toFixed(1), midX.toFixed(1), y1b.toFixed(1), x1.toFixed(1), y1b.toFixed(1),
				'Z'
			].join(' ');
			var pEl = svgNode('path', {
				d: dPath,
				fill: db.color,
				'fill-opacity': '0.32',
				class: 'mf-sankey-link'
			});
			var dev = devs[lk.src];
			var tgt = tgts[lk.dst];
			var pct = Math.round((lk.count / Math.max(1, dev.count)) * 100);
			pEl.addEventListener('mouseenter', function() {
				applyHighlight('link', li);
				if (tipEl)
					tipEl.replaceChildren(el('strong', '', dev.name + ' → ' + tgt.name), el('span', '', lk.count + ' 次命中（占该终端 ' + pct + '%）'));
			});
			pEl.addEventListener('mouseleave', restoreActiveState);
			pEl.addEventListener('click', function() {
				if (sankeyFilter && sankeyFilter.kind === 'dev' && sankeyFilter.key === dev.name)
					sankeyFilter = null;
				else
					sankeyFilter = { kind: 'dev', key: dev.name, label: dev.name };
				onFilterChange();
			});
			linkEls.push({ el: pEl, lk: lk, devName: dev.name, tgtId: tgt.id });
			svg.appendChild(pEl);
		});

		devs.forEach(function(d, i) {
			var b = devBoxes[i];
			var ng = svgNode('g', { class: 'mf-sankey-node' });
			ng.appendChild(svgNode('rect', { x: leftX, y: b.y, width: nodeW, height: b.h, rx: 4, fill: b.color }));
			var lbl = svgNode('text', { x: leftX - 9, y: b.y + b.h / 2 + 4, 'text-anchor': 'end', class: 'mf-sankey-lbl' });
			lbl.textContent = d.name.length > 15 ? (d.name.slice(0, 14) + '…') : d.name;
			ng.appendChild(lbl);
			ng.addEventListener('mouseenter', function() {
				applyHighlight('dev', d.name);
				if (tipEl)
					tipEl.replaceChildren(el('strong', '', d.name), el('span', '', d.count + ' 次审计捕获' + (d.ip ? (' · ' + d.ip) : '') + ' · 点击按终端筛选'));
			});
			ng.addEventListener('mouseleave', restoreActiveState);
			ng.addEventListener('click', function() {
				if (sankeyFilter && sankeyFilter.kind === 'dev' && sankeyFilter.key === d.name)
					sankeyFilter = null;
				else
					sankeyFilter = { kind: 'dev', key: d.name, label: d.name };
				onFilterChange();
			});
			devEls.push({ el: ng, dev: d });
			svg.appendChild(ng);
		});

		tgts.forEach(function(t, i) {
			var b = tgtBoxes[i];
			var ng = svgNode('g', { class: 'mf-sankey-node' });
			var col = t.id === 'unclassified' ? '#6366f1' : VIZ_PALETTE[(i + 2) % VIZ_PALETTE.length];
			ng.appendChild(svgNode('rect', { x: rightX, y: b.y, width: nodeW, height: b.h, rx: 4, fill: col }));
			var lbl = svgNode('text', { x: rightX + nodeW + 9, y: b.y + b.h / 2 + 4, 'text-anchor': 'start', class: 'mf-sankey-lbl is-right' });
			lbl.textContent = t.name + ' (' + t.count + ')';
			ng.appendChild(lbl);
			ng.addEventListener('mouseenter', function() {
				applyHighlight('tgt', t.id);
				if (tipEl) {
					if (t.id === 'unclassified' && sankeyData && Array.isArray(sankeyData.unclass_hosts) && sankeyData.unclass_hosts.length) {
						var topUn = sankeyData.unclass_hosts.slice(0, 4).map(function(u) { return u.host + '(' + u.count + ')'; }).join('、');
						tipEl.replaceChildren(el('strong', '', t.name + ' (' + t.count + ')'), el('span', '', '包含：' + topUn));
					} else {
						tipEl.replaceChildren(el('strong', '', t.name), el('span', '', t.count + ' 次会话记录 · 点击筛选该分类域名'));
					}
				}
			});
			ng.addEventListener('mouseleave', restoreActiveState);
			ng.addEventListener('click', function() {
				if (sankeyFilter && sankeyFilter.kind === 'tgt' && sankeyFilter.key === t.id)
					sankeyFilter = null;
				else
					sankeyFilter = { kind: 'tgt', key: t.id, label: t.name };
				onFilterChange();
			});
			tgtEls.push({ el: ng, tgt: t });
			svg.appendChild(ng);
		});

		restoreActiveState();
		return svg;
	}

	function updateQosCard(s, forceRedraw) {
		if (!ui || !ui.qosCard)
			return;
		var qa = s && s.qos_audit;
		if (!qa) {
			ui.qosCard.style.display = 'none';
			ui.qosCard.dataset.sig = '';
			return;
		}
		ui.qosCard.style.display = '';
		var nextSig = JSON.stringify([
			qa.global_enabled ? 1 : 0,
			qa.dpi_enabled ? 1 : 0,
			qa.dos_enabled ? 1 : 0,
			qa.audit_enabled ? 1 : 0,
			qa.dom_rules || 0,
			qa.flows_tracked || 0,
			qa.flows_classified || 0,
			qa.audit_events || 0,
			qa.mib_total_bytes || 0,
			(qa.sankey && qa.sankey.dns_reclassified) || 0,
			(qa.sankey && qa.sankey.unclassified_count) || 0,
			sankeyHideOther ? 1 : 0,
			sankeyFilter ? (sankeyFilter.kind + ':' + sankeyFilter.key) : ''
		]);
		if (!forceRedraw && ui.qosCard.dataset.sig === nextSig)
			return;
		ui.qosCard.dataset.sig = nextSig;
		var qosUrl = (typeof L !== 'undefined' && L.url) ? L.url('admin/network/rtl9617c_qos_v2/cockpit') : '/cgi-bin/luci/admin/network/rtl9617c_qos_v2/cockpit';
		var auditUrl = (typeof L !== 'undefined' && L.url) ? L.url('admin/network/rtl9617c_audit') : '/cgi-bin/luci/admin/network/rtl9617c_audit';
		var qosLink = el('a', 'mf-ha-open', '流控面板 ↗');
		qosLink.href = qosUrl;
		qosLink.target = '_blank';
		qosLink.rel = 'noreferrer';
		var auditLink = el('a', 'mf-ha-open', '审计日志 ↗');
		auditLink.href = auditUrl;
		auditLink.target = '_blank';
		auditLink.rel = 'noreferrer';

		var headLeft = add(el('div', 'mf-card-title-left'), [
			icon('chart', 'mf-card-ico mf-up'),
			el('h3', '', '硬件流控与 DPI 行为流向审计'),
			el('span', 'mf-pill-muted', qa.kmod_loaded ? (qa.dom_rules + ' 规则 · ' + qa.apps_count + ' 应用') : '纯硬件队列')
		]);
		var headRight = add(el('div', 'mf-qos-links'), [
			el('span', 'mf-ha-peer-badge ' + (qa.global_enabled ? 'is-ok' : 'is-off'), '硬件流控 ' + (qa.global_enabled ? '开' : '关')),
			el('span', 'mf-ha-peer-badge ' + (qa.dpi_enabled ? 'is-ok' : 'is-off'), 'DPI 分类 ' + (qa.dpi_enabled ? '开' : '关')),
			el('span', 'mf-ha-peer-badge ' + (qa.dos_enabled ? 'is-ok' : 'is-off'), 'ASIC DoS ' + (qa.dos_enabled ? '开' : '关')),
			el('span', 'mf-ha-peer-badge ' + (qa.audit_enabled ? 'is-info' : 'is-off'), '流量审计 ' + (qa.audit_enabled ? '开' : '关')),
			qosLink,
			auditLink
		]);
		ui.qosCardHead.replaceChildren(headLeft, headRight);

		var bodyNodes = [];
		var kpiChips = [];
		if (qa.kmod_loaded) {
			kpiChips.push('追踪流 ' + qa.flows_tracked);
			kpiChips.push('已分类 ' + qa.flows_classified);
			kpiChips.push('累计审计 ' + qa.audit_events + (qa.audit_ring_count ? (' (环缓 ' + qa.audit_ring_count + ')') : ''));
			if (qa.unique_devices)
				kpiChips.push('活跃终端 ' + qa.unique_devices + ' 台');
			if (qa.unique_hosts)
				kpiChips.push('捕获域名 ' + qa.unique_hosts + ' 个');
			var src = qa.sources || {};
			if (qa.sni_hits || src.tls_sni)
				kpiChips.push('TLS SNI ' + (src.tls_sni || qa.sni_hits));
			if (src.http_host || qa.http_hits)
				kpiChips.push('HTTP ' + (src.http_host || qa.http_hits));
			if (src.audit_dns)
				kpiChips.push('DNS ' + src.audit_dns);
			if (src.quic_sni || qa.quic_hits)
				kpiChips.push('QUIC ' + (src.quic_sni || qa.quic_hits));
			kpiChips.push('大象流 ' + (qa.elephant_hits || 0) + ' · BT ' + (qa.bt_hits || 0) + ' · PPS防护 ' + (qa.pps_guard_hits || 0));
		}
		if (kpiChips.length) {
			bodyNodes.push(add(el('div', 'mf-qos-kpi-strip'), kpiChips.map(function(txt) {
				return el('span', 'mf-mini-chip', txt);
			})));
		}

		// Left: Interactive Sankey box | Right: POL2 Category Traffic Bars + Top Apps/Domains
		var sankeyBox = el('div', 'mf-sankey-box');
		var sankeyCtrls = el('div', 'mf-sankey-controls');
		if (sankeyFilter) {
			var clearBtn = el('button', 'mf-sankey-btn is-active', '筛选: ' + sankeyFilter.label + ' ×');
			clearBtn.type = 'button';
			clearBtn.onclick = function() {
				sankeyFilter = null;
				updateQosCard(s, true);
			};
			sankeyCtrls.appendChild(clearBtn);
		}
		var hideOtherBtn = el('button', 'mf-sankey-btn' + (sankeyHideOther ? ' is-active' : ''), sankeyHideOther ? '已隐藏未标注' : '隐藏未标注');
		hideOtherBtn.type = 'button';
		hideOtherBtn.onclick = function() {
			sankeyHideOther = !sankeyHideOther;
			if (sankeyFilter && sankeyFilter.kind === 'tgt' && sankeyFilter.key === 'unclassified' && sankeyHideOther)
				sankeyFilter = null;
			updateQosCard(s, true);
		};
		sankeyCtrls.appendChild(hideOtherBtn);
		sankeyCtrls.appendChild(el('span', 'mf-sankey-hint', '• 悬停高亮 · 点击筛选'));

		var sankeyHead = add(el('div', 'mf-sankey-head'), [
			el('span', 'mf-ha-subtitle', '终端 ↔ 应用/分类 行为流向桑基图'),
			sankeyCtrls
		]);
		var tipBar = el('div', 'mf-sankey-tipbar');
		var sk = qa.sankey || {};
		var reCount = sk.dns_reclassified || 0;
		var unList = Array.isArray(sk.unclass_hosts) ? sk.unclass_hosts : [];
		if (unList.length || reCount > 0) {
			sankeyHoverTip = (reCount > 0 ? ('已按规则库补标 ' + reCount + ' 条 DNS/SNI') : '') +
				(unList.length ? (' · 未标注含: ' + unList.slice(0, 3).map(function(u) { return u.host + '(' + u.count + ')'; }).join(' / ')) : '');
		} else {
			sankeyHoverTip = '';
		}
		var sankeySvg = qa.sankey ? renderAuditSankeySvg(qa.sankey, function() { updateQosCard(s, true); }, tipBar) : null;
		var engWrap = null;
		var srcMap = qa.sources || {};
		var engRows = [
			{ name: 'DNS', val: srcMap.audit_dns || 0, color: '#0ea5e9' },
			{ name: 'TLS SNI', val: srcMap.tls_sni || qa.sni_hits || 0, color: '#5e72e4' },
			{ name: 'Audit SNI', val: srcMap.audit_sni || 0, color: '#8b5cf6' },
			{ name: 'HTTP', val: srcMap.http_host || qa.http_hits || 0, color: '#10b981' },
			{ name: 'QUIC', val: srcMap.quic_sni || qa.quic_hits || 0, color: '#f97316' }
		].filter(function(r) { return r.val > 0; });
		var engTot = engRows.reduce(function(acc, r) { return acc + r.val; }, 0);
		if (engTot > 0) {
			var track = add(el('div', 'mf-eng-track'), engRows.map(function(r) {
				var seg = el('div', 'mf-eng-seg');
				seg.style.width = ((r.val / engTot) * 100).toFixed(2) + '%';
				seg.style.background = r.color;
				seg.title = r.name + ': ' + r.val;
				return seg;
			}));
			var legend = add(el('div', 'mf-eng-legend'), engRows.map(function(r) {
				var dot = el('i', 'mf-eng-dot');
				dot.style.background = r.color;
				return add(el('span', 'mf-eng-item'), [
					dot,
					el('span', '', r.name + ' ' + Math.round((r.val / engTot) * 100) + '%')
				]);
			}));
			engWrap = add(el('div', 'mf-eng-bar-wrap'), [track, legend]);
		}
		if (sankeySvg) {
			add(sankeyBox, [sankeyHead, sankeySvg, engWrap, tipBar]);
		} else {
			add(sankeyBox, [
				sankeyHead,
				el('div', 'mf-note', sankeyHideOther ? '当前仅含未标注流量，点击「已隐藏未标注」可切换显示全部流向。' : '暂未采集到终端行为流向数据，等待内核 DPI 环缓记录。'),
				engWrap
			]);
		}

		var sideBox = el('div', 'mf-qos-side-box');
		var mibGroups = Array.isArray(qa.mib_groups) ? qa.mib_groups : [];
		if (mibGroups.length) {
			var mibMax = mibGroups[0].total_bytes || 1;
			var mibRows = mibGroups.slice(0, 5).map(function(g, gi) {
				var pct = Math.max(4, Math.round((g.total_bytes / mibMax) * 100));
				var fill = el('div', 'mf-mib-fill');
				fill.style.width = pct + '%';
				fill.style.background = VIZ_PALETTE[gi % VIZ_PALETTE.length];
				var valText = core.bytes(g.total_bytes) + ' (↓' + core.bytes(g.dl_bytes) + ')';
				return add(el('div', 'mf-mib-row'), [
					add(el('div', 'mf-mib-meta'), [
						el('span', 'mf-mib-name', g.name || g.label),
						el('span', 'mf-mib-val', valText)
					]),
					add(el('div', 'mf-mib-track'), [fill])
				]);
			});
			sideBox.appendChild(add(el('div', 'mf-qos-subpanel'), [
				add(el('div', 'mf-ha-subhead'), [
					el('span', 'mf-ha-subtitle', 'POL2 硬件分类流量分布'),
					el('span', 'mf-note', qa.mib_total_bytes ? ('累计 ' + core.bytes(qa.mib_total_bytes)) : '')
				]),
				add(el('div', 'mf-mib-list'), mibRows)
			]));
		} else if (Array.isArray(qa.top_apps) && qa.top_apps.length) {
			sideBox.appendChild(add(el('div', 'mf-qos-subpanel'), [
				el('span', 'mf-ha-subtitle', '热门应用识别'),
				add(el('div', 'mf-qos-kpi-strip'), qa.top_apps.slice(0, 8).map(function(ap) {
					return el('span', 'mf-mini-chip', ap.name + ' · ' + core.bytes(ap.bytes));
				}))
			]));
		}

		var domains = Array.isArray(qa.top_domains) ? qa.top_domains : [];
		var filteredDoms = domains.filter(function(dm) {
			if (!sankeyFilter)
				return true;
			if (sankeyFilter.kind === 'dev')
				return dm.devs && dm.devs[sankeyFilter.key] > 0;
			if (sankeyFilter.kind === 'tgt') {
				if (sankeyFilter.key === 'unclassified')
					return !dm.app_name;
				return ('app:' + dm.app_name) === sankeyFilter.key;
			}
			return true;
		}).slice(0, 5);

		if (filteredDoms.length) {
			var domRows = filteredDoms.map(function(dm) {
				var cntVal = (sankeyFilter && sankeyFilter.kind === 'dev' && dm.devs && dm.devs[sankeyFilter.key])
					? dm.devs[sankeyFilter.key]
					: dm.count;
				var meta = [];
				if (dm.app_name)
					meta.push(el('span', 'mf-note', dm.app_name));
				else if (dm.top_dev && !sankeyFilter)
					meta.push(el('span', 'mf-note', dm.top_dev));
				meta.push(el('span', 'mf-dom-eng', ENGINE_LABEL[dm.source] || dm.source || 'DPI'));
				meta.push(el('span', 'mf-mib-val', cntVal + '次'));
				return add(el('div', 'mf-dom-row'), [
					el('span', 'mf-dom-host', dm.host),
					add(el('span', 'mf-dom-meta'), meta)
				]);
			});
			sideBox.appendChild(add(el('div', 'mf-qos-subpanel'), [
				add(el('div', 'mf-ha-subhead'), [
					el('span', 'mf-ha-subtitle', sankeyFilter ? ('高频域名 · ' + sankeyFilter.label) : '高频捕获域名 Top'),
					el('span', 'mf-note', filteredDoms.length + ' 条')
				]),
				add(el('div', 'mf-dom-list'), domRows)
			]));
		} else if (Array.isArray(qa.top_apps) && qa.top_apps.length) {
			sideBox.appendChild(add(el('div', 'mf-qos-subpanel'), [
				el('span', 'mf-ha-subtitle', '热门应用统计'),
				add(el('div', 'mf-qos-kpi-strip'), qa.top_apps.slice(0, 8).map(function(ap) {
					return el('span', 'mf-mini-chip', ap.name + ' · ' + core.bytes(ap.bytes));
				}))
			]));
		}

		if (Array.isArray(qa.top_apps) && qa.top_apps.length && mibGroups.length) {
			sideBox.appendChild(add(el('div', 'mf-qos-subpanel'), [
				el('span', 'mf-ha-subtitle', '应用字节 Top 6'),
				add(el('div', 'mf-qos-kpi-strip'), qa.top_apps.slice(0, 6).map(function(ap) {
					return el('span', 'mf-mini-chip', ap.name + ' · ' + core.bytes(ap.bytes));
				}))
			]));
		}

		bodyNodes.push(add(el('div', 'mf-qos-viz-grid'), [sankeyBox, sideBox]));
		ui.qosBody.replaceChildren.apply(ui.qosBody, bodyNodes);
	}
	function updateClusterAndSwitch(s) {
		var hasHaOrPon = !!(s.ha || s.pon || (s.mwan3 && Array.isArray(s.mwan3.interfaces) && s.mwan3.interfaces.length) || s.easytier);
		var hasSwitch = !!(s.switch_panel && (s.switch_panel.url || (s.switch_panel.ports && s.switch_panel.ports.length)));
		var peerPortGroups = (s.ha && Array.isArray(s.ha.peers))
			? s.ha.peers.filter(function(p) { return Array.isArray(p.ports) && p.ports.length; })
			: [];
		var hasAnyPortsCard = hasSwitch || peerPortGroups.length > 0;
		ui.rowCluster.style.display = (hasHaOrPon || hasAnyPortsCard || !!s.qos_audit) ? '' : 'none';
		if (hasAnyPortsCard && (!s.usb_ports || !s.usb_ports.length))
			ui.portsCard.style.display = 'none';

		if (!hasHaOrPon) {
			ui.haCard.style.display = 'none';
		} else {
			ui.haCard.style.display = '';
			var ha = s.ha || {};
			var inst = (Array.isArray(ha.instances) && ha.instances.length) ? ha.instances[0] : null;
			if (inst) {
				var stName = inst.state_name || 'UNKNOWN';
				setText(ui.haRolePill, stName + (inst.vipset ? ' · 持有 VIP ' + (ha.vip || '') : ' · 待机'));
				ui.haRolePill.className = 'mf-badge ' + (stName === 'MASTER' ? 'ok' : (stName === 'BACKUP' ? 'info' : 'warn'));
			} else if (s.pon) {
				setText(ui.haRolePill, (s.pon.mode ? String(s.pon.mode).toUpperCase() : 'PON') + ' ' + (s.pon.ploam_state || ''));
				ui.haRolePill.className = 'mf-badge ' + (s.pon.link_up ? 'ok' : 'warn');
			} else {
				setText(ui.haRolePill, '多线网关');
				ui.haRolePill.className = 'mf-badge muted';
			}

			var cols = [];
			if (inst || (Array.isArray(ha.peers) && ha.peers.length)) {
				var vrrpMeta = [];
				if (inst) {
					vrrpMeta.push((inst.iname || 'VI_LAN') + ' · VRID ' + (inst.vrid != null ? inst.vrid : '51'));
					if (inst.effective_priority != null)
						vrrpMeta.push('权重 ' + inst.effective_priority);
				}
				var col1Head = add(el('div', 'mf-ha-subhead'), [
					el('span', 'mf-ha-subtitle', '双机 VRRP 热备'),
					el('span', 'mf-note', vrrpMeta.join(' · '))
				]);
				var col1Items = [col1Head];
				if (Array.isArray(ha.peers) && ha.peers.length) {
					var peerNodes = ha.peers.map(function(p, idx) {
						var roleLabel = idx === 0 ? '#1 主路由' : (idx === 1 ? '#2 备路由' : ('节点 ' + (idx + 1)));
						var hostLabel = p.hostname || (idx === 0 ? 'PT1500-UNICOM' : 'PT1500-CMCC');
						var badgeTxt = p.is_self ? '本机' : (p.online ? (p.rtt_ms != null ? p.rtt_ms.toFixed(1) + ' ms' : '在线') : '离线');
						var link = el('a', 'mf-ha-peer-link', '管理 ↗');
						link.href = 'http://' + p.ip;
						link.target = '_blank';
						link.rel = 'noreferrer';
						var stateStr = (p.ha && p.ha.state_name) ? p.ha.state_name : (p.online ? '在线' : '离线');
						var memStr = (p.memory && p.memory.resident_kb != null) ? ('常驻 ' + (p.memory.resident_kb / 1024).toFixed(0) + 'MB') : '';
						var upStr = p.uptime ? ('运行 ' + formatUptime(p.uptime)) : '';
						var ponOpt = p.pon && p.pon.optical;
						var optStr = (p.pon && p.pon.ploam_state ? ('PON ' + p.pon.ploam_state) : '') +
							(ponOpt && ponOpt.rx_dbm != null ? (' · Rx ' + ponOpt.rx_dbm + 'dBm') : '') +
							(ponOpt && ponOpt.tx_dbm != null ? (' / Tx +' + ponOpt.tx_dbm + 'dBm') : '') +
							(ponOpt && ponOpt.temp_c != null ? (' · ' + ponOpt.temp_c + '℃') : '');
						return add(el('div', 'mf-ha-peer-card ' + (stateStr === 'MASTER' ? 'is-master' : (p.online ? 'is-online' : 'is-offline'))), [
							add(el('div', 'mf-ha-peer-top'), [
								add(el('span', 'mf-ha-peer-left'), [
									el('i', 'mf-dot ' + (p.online ? 'is-up' : 'is-down')),
									el('strong', 'mf-ha-peer-name', roleLabel)
								]),
								add(el('span', 'mf-ha-peer-badges'), [
									el('span', 'mf-ha-peer-badge ' + (p.is_self ? 'is-self' : (p.online ? 'is-ok' : 'is-down')), badgeTxt),
									el('span', 'mf-ha-peer-badge ' + (stateStr === 'MASTER' ? 'is-ok' : (p.online ? 'is-info' : 'is-down')), stateStr)
								])
							]),
							add(el('div', 'mf-ha-peer-bot'), [
								el('span', 'mf-note', hostLabel + ' · ' + p.ip),
								link
							]),
							el('div', 'mf-note', [memStr, upStr].filter(Boolean).join(' · ')),
							optStr ? el('div', 'mf-note mf-ha-peer-opt', optStr) : null
						]);
					});
					col1Items.push(add(el('div', 'mf-ha-peers-stack'), peerNodes));
				}
				cols.push(add(el('div', 'mf-ha-col'), col1Items));
			}

			if (s.mwan3 && Array.isArray(s.mwan3.interfaces) && s.mwan3.interfaces.length) {
				var wanByName = {};
				(s.wans || []).forEach(function(w) { if (w && w.name) wanByName[w.name] = w; });
				var polWeights = {};
				var polObj = (s.mwan3 && s.mwan3.policies) || {};
				var mainPol = polObj.balanced || polObj[Object.keys(polObj)[0]] || [];
				if (Array.isArray(mainPol)) {
					mainPol.forEach(function(m) { if (m && m.interface) polWeights[m.interface] = m.percent; });
				}

				var mwanItems = s.mwan3.interfaces.map(function(mi) {
					var cls = mi.up ? 'is-up' : 'is-down';
					var wi = wanByName[mi.name];
					var rateStr = (wi && wi.rate && wi.rate.rx != null) ? ('↓' + formatBpsCompact(wi.rate.rx * 8) + ' ↑' + formatBpsCompact(wi.rate.tx * 8)) : '';
					var latStr = (wi && wi.gateway_latency_ms != null) ? ((wi.gateway_latency_ms < 1 ? '<1' : Math.round(wi.gateway_latency_ms)) + 'ms') : '';
					var wtPct = polWeights[mi.name];
					var line1Parts = [mi.up ? ('在线 ' + formatUptime(mi.online)) : '离线'];
					if (mi.score != null) line1Parts.push('评分 ' + mi.score);
					var line2Parts = [];
					if (mi.track_total > 0) line2Parts.push('探测 ' + mi.track_up + '/' + mi.track_total);
					if (latStr) line2Parts.push('延迟 ' + latStr);
					return add(el('div', 'mf-mwan-item ' + cls), [
						add(el('div', 'mf-mwan-top'), [
							add(el('span', 'mf-ha-peer-left'), [
								el('i', 'mf-dot ' + cls),
								el('strong', '', mi.name),
								wtPct != null ? el('span', 'mf-sw-type', wtPct + '%') : null
							]),
							el('span', 'mf-ha-peer-badge ' + (mi.up ? 'is-ok' : 'is-down'), mi.up ? '在线' : '离线')
						]),
						rateStr ? el('div', 'mf-mwan-rate', rateStr) : null,
						el('div', 'mf-note', line1Parts.join(' · ')),
						line2Parts.length ? el('div', 'mf-note', line2Parts.join(' · ')) : null
					]);
				});
				cols.push(add(el('div', 'mf-ha-col'), [
					add(el('div', 'mf-ha-subhead'), [
						el('span', 'mf-ha-subtitle', 'MWAN3 多线策略'),
						el('span', 'mf-note', s.mwan3.interfaces.length + ' 条追踪链路')
					]),
					add(el('div', 'mf-mwan-grid'), mwanItems)
				]));
			}

			if (s.easytier && Array.isArray(s.easytier.peers) && s.easytier.peers.length) {
				var et = s.easytier;
				var etHead = add(el('div', 'mf-ha-subhead'), [
					add(el('span', 'mf-ha-peer-left'), [
						el('span', 'mf-ha-subtitle', 'EasyTier 异地组网'),
						el('span', 'mf-note', et.self_ip || 'et0'),
						et.self_nat ? el('span', 'mf-ha-peer-badge is-info', et.self_nat) : null
					]),
					el('span', 'mf-note', et.peers.length + ' 节点在线' +
						(et.rx_bytes != null && et.tx_bytes != null ? (' · 累计 收 ' + core.bytes(et.rx_bytes) + ' / 发 ' + core.bytes(et.tx_bytes)) : ''))
				]);
				var etCards = et.peers.map(function(ep) {
					var costStr = ep.cost ? String(ep.cost).toUpperCase() : 'P2P';
					var protoStr = (ep.tunnel_proto && ep.tunnel_proto !== '-') ? String(ep.tunnel_proto).toUpperCase() : '';
					var tagTxt = protoStr ? (costStr + ' · ' + protoStr) : costStr;
					var meta = [];
					if (ep.lat_ms != null) meta.push('延迟 ' + Math.round(ep.lat_ms) + 'ms');
					if (ep.loss_rate) meta.push('丢包 ' + ep.loss_rate);
					if (ep.rx_bytes && ep.tx_bytes) meta.push('收 ' + ep.rx_bytes + ' / 发 ' + ep.tx_bytes);
					return add(el('div', 'mf-et-card'), [
						add(el('div', 'mf-ha-peer-top'), [
							add(el('span', 'mf-ha-peer-left'), [
								el('i', 'mf-dot is-up'),
								el('strong', '', ep.hostname || ep.ipv4),
								ep.ipv4 ? el('span', 'mf-note', ep.ipv4) : null
							]),
							el('span', 'mf-ha-peer-badge is-ok', tagTxt)
						]),
						meta.length ? el('div', 'mf-note', meta.join(' · ')) : null
					]);
				});
				cols.push(add(el('div', 'mf-qos-strip'), [
					etHead,
					add(el('div', 'mf-et-grid'), etCards)
				]));
			}

			ui.haBody.replaceChildren.apply(ui.haBody, cols);
		}

		updateQosCard(s, false);

		if (!hasAnyPortsCard) {
			ui.switchCard.style.display = 'none';
		} else {
			ui.switchCard.style.display = '';
			ui.switchPortsGrid.style.display = showFullPortsGrid ? '' : 'none';
			ui.switchFootNote.style.display = showFullPortsGrid ? '' : 'none';
			var sw = s.switch_panel || {};
			var swInfo = sw.info || {};
			var peerMap = loadPortPeers();
			setText(ui.switchModelPill, (peerPortGroups.length + (hasSwitch ? 1 : 0)) + ' 台设备');
			setText(ui.switchOnlinePill, hasSwitch ? (sw.online ? '交换机在线' : '交换机离线') : '路由器端口');
			ui.switchOnlinePill.className = 'mf-badge ' + (hasSwitch ? (sw.online ? 'ok' : 'warn') : 'info');
			if (sw.url) {
				ui.switchOpenLink.href = sw.url;
				ui.switchOpenLink.style.display = '';
			} else {
				ui.switchOpenLink.style.display = 'none';
			}

			ui.topoSvgWrap.replaceChildren(renderTopologySvg((s.ha && s.ha.peers) || [], sw, peerMap, s.easytier, s));

			var groups = [];
			function makePortRow(devKey, portId, portTitle, typeLabel, speedLabel, up, disabled, rxBps, txBps, rxBytes, txBytes, peerPon, detectedPeer) {
				var pKey = devKey + ':' + portId;
				var peerText = peerMap[pKey] || defaultPortPeer(devKey, portId, peerPon, sw.ports, detectedPeer);
				var stateCls = disabled ? 'is-disabled' : (up ? 'is-up' : 'is-down');
				var rateTxt = up
					? ('↓ ' + formatBpsCompact(rxBps) + '  ↑ ' + formatBpsCompact(txBps))
					: (disabled ? '已禁用' : '未连接');
				var totalTxt = (rxBytes != null && txBytes != null)
					? ('收 ' + core.bytes(rxBytes) + ' · 发 ' + core.bytes(txBytes))
					: '';
				var optExtra = (portId === 'pon0' && peerPon && peerPon.optical && peerPon.optical.rx_dbm != null)
					? (' · 光强 ' + peerPon.optical.rx_dbm + 'dBm')
					: '';

				var peerBtn = el('button', 'mf-port-peer-btn' + (peerText ? ' has-peer' : ''), peerText ? ('→ ' + peerText) : '+ 标注连接');
				peerBtn.type = 'button';
				peerBtn.title = '点击标注该端口连接的设备';
				peerBtn.onclick = function() {
					var next = window.prompt('输入 ' + portTitle + ' 连接的设备名称（留空清除）：', peerText || '');
					if (next !== null) {
						savePortPeer(pKey, next.trim());
						if (latest) updateView(latest);
					}
				};

				var showFoot = up || (rxBytes > 0 || txBytes > 0);
				return add(el('div', 'mf-topo-port-row ' + stateCls + (showFoot ? '' : ' is-compact')), [
					add(el('div', 'mf-sw-port-head'), [
						add(el('span', 'mf-sw-port-id'), [
							el('i', 'mf-dot ' + (up ? 'is-up' : 'is-down')),
							el('strong', '', portTitle),
							el('span', 'mf-sw-type', typeLabel),
							peerBtn
						]),
						el('span', 'mf-sw-speed ' + stateCls, speedLabel || '—')
					]),
					showFoot ? add(el('div', 'mf-topo-port-foot'), [
						el('span', 'mf-sw-rate', rateTxt),
						el('span', 'mf-note', totalTxt + optExtra)
					]) : null
				]);
			}

			peerPortGroups.forEach(function(p, idx) {
				var roleName = idx === 0 ? '#1 主路由' : (idx === 1 ? '#2 备路由' : ('节点 ' + (idx + 1)));
				var gTitle = roleName + ' (' + p.ip + ')';
				var rows = p.ports.map(function(pt) {
					var tLabel = pt.type === 'pon' ? 'PON' : 'RJ45';
					return makePortRow(p.ip, pt.name, pt.label || pt.name, tLabel, pt.speed_label, !!pt.up, false, pt.rx_bps, pt.tx_bps, pt.rx_bytes, pt.tx_bytes, p.pon);
				});
				groups.push(add(el('div', 'mf-dev-ports-col'), [
					add(el('div', 'mf-dev-ports-head'), [
						el('span', 'mf-ha-subtitle', gTitle),
						el('span', 'mf-ha-peer-badge ' + (p.ha && p.ha.state_name === 'MASTER' ? 'is-ok' : 'is-self'), (p.ha && p.ha.state_name) ? p.ha.state_name : (p.online ? '在线' : '离线'))
					]),
					add(el('div', 'mf-dev-ports-list'), rows)
				]));
			});

			if (hasSwitch) {
				var swTitle = '交换机 (' + (swInfo.ip_address || '192.168.1.99') + ')';
				var swRows = (sw.ports || []).map(function(p) {
					var typeLabel = p.is_sfp ? 'SFP+' : 'RJ45';
					var portTitle = p.name ? (p.name + ' (P' + p.port_num + ')') : ('Port ' + p.port_num);
					return makePortRow('sw99', 'P' + p.port_num, portTitle, typeLabel, p.speed_label, !!p.up, !p.enabled, p.rx_bps, p.tx_bps, p.rx_bytes, p.tx_bytes, null, p.detected_peer);
				});
				groups.push(add(el('div', 'mf-dev-ports-col'), [
					add(el('div', 'mf-dev-ports-head'), [
						el('span', 'mf-ha-subtitle', swTitle),
						el('span', 'mf-ha-peer-badge ' + (sw.online ? 'is-ok' : 'is-down'), sw.online ? '在线' : '离线')
					]),
					add(el('div', 'mf-dev-ports-list'), swRows)
				]));
			}

			ui.switchPortsGrid.replaceChildren.apply(ui.switchPortsGrid, groups);
			var footParts = [];
			if (swInfo.hw_ver) footParts.push('交换机 ' + swInfo.hw_ver);
			if (swInfo.sw_ver) footParts.push('固件 ' + swInfo.sw_ver);
			if (swInfo.mac_address) footParts.push('MAC ' + swInfo.mac_address);
			footParts.push('点击端口上的「+ 标注连接」可自定义连接设备名');
			setText(ui.switchFootNote, footParts.join(' · '));
		}
	}
	function schedule(ms) {
		clearTimeout(timer);
		if (!stopped)
			timer = setTimeout(tick, ms);
	}

	async function tick() {
		if (stopped || busy)
			return;
		if (document.hidden) {
			schedule(5000);
			return;
		}
		busy = true;
		var myEpoch = settingsEpoch;
		var t0 = Date.now();
		try {
			var askHistory = needHistory;
			var s = await api.snapshot(askHistory);
			if (myEpoch !== settingsEpoch)
				return;
			if (!s || !s.board || !s.wan)
				throw Error('数据接口不可用');
			errorText = '';
			s._previous = last;
			updateView(s);
			last = Object.assign({}, s, { _previous: null, history: null });
			lastTickTime = s.time || Math.floor(Date.now() / 1000);
			if (first && window.location && window.location.hash === '#settings') {
				if (window.history && window.history.replaceState)
					window.history.replaceState(null, '', window.location.pathname + window.location.search);
				if (settingsModal)
					settingsModal.open();
			}
			first = false;
		} catch (e) {
			if (myEpoch !== settingsEpoch)
				return;
			errorText = '数据更新失败：' + (e.message || e);
			if (latest) {
				updateView(latest);
			} else {
				root.replaceChildren(el('div', 'mf-notice warn', errorText));
			}
		} finally {
			busy = false;
			// #39: keep 3s refresh on fast routers, gently adapt on slower CPUs
			var elapsed = Math.max(0, Date.now() - t0);
			var nextMs = Math.max(3000, Math.min(10000, Math.round(elapsed * 2.5)));
			schedule(myEpoch !== settingsEpoch ? 80 : nextMs);
		}
	}

	root.appendChild(el('p', 'mf-note', '正在读取路由器数据…'));
	tick();
	return cleanup;
}

return baseclass.extend({ mount: mount });
