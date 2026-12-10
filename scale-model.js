/* SCALE MODEL board: an isometric miniature city drawn as one SVG.
   ScaleModel.mount(svg) returns { show({ installed, focus, lit, extra }) }. */
(function () {
  var C = { top: '#1A5146', left: '#0B2A25', right: '#0F342D', chip: '#26302F', chipL: '#121617', chipR: '#1B2222', copper: '#C8743C', gold: '#E8B94A', coral: '#F05D4A', mint: '#72E4C5', paper: '#F4EEE1', paperD: '#CFC4AD', paperR: '#E2D8C4' };
  var O = { x: 500, y: 118, s: 23 };
  function p(x, y, z) { z = z || 0; return [O.x + (x - y) * 0.866 * O.s, O.y + (x + y) * 0.5 * O.s - z * O.s]; }
  function pts(a) { return a.map(function (q) { var r = p(q[0], q[1], q[2]); return r[0].toFixed(1) + ',' + r[1].toFixed(1); }).join(' '); }
  function poly(a, fill, cls) { return '<polygon points="' + pts(a) + '" fill="' + fill + '"' + (cls ? ' class="' + cls + '"' : '') + '/>'; }
  function box(x, y, w, d, h, c, z) {
    z = z || 0; c = c || [C.chip, C.chipL, C.chipR];
    return poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], c[1]) +
      poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], c[2]) +
      poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], c[0]);
  }
  function windows(x, y, w, d, h, rows, cols, z) {
    z = z || 0; var out = '', i, j, gx = w / cols, gz = h / rows;
    for (i = 0; i < rows; i++) for (j = 0; j < cols; j++) {
      var a = x + j * gx + gx * .24, b = a + gx * .52, c = z + i * gz + gz * .28, e = c + gz * .46;
      out += poly([[a, y + d, c], [b, y + d, c], [b, y + d, e], [a, y + d, e]], '#34403E', 'win');
    }
    for (i = 0; i < rows; i++) for (j = 0; j < Math.max(2, cols - 1); j++) {
      var n = Math.max(2, cols - 1), gy = d / n, f = y + j * gy + gy * .24, g = f + gy * .52, k = z + i * gz + gz * .28, m = k + gz * .46;
      out += poly([[x + w, f, k], [x + w, g, k], [x + w, g, m], [x + w, f, m]], '#34403E', 'win');
    }
    return out;
  }
  function led(x, y, z, color) { var q = p(x, y, z); return '<circle class="led" cx="' + q[0] + '" cy="' + q[1] + '" r="3.2" fill="' + (color || C.mint) + '"/>'; }
  function worker(x, y, color) {
    var q = p(x, y), bx = q[0], by = q[1];
    return '<g class="worker"><ellipse cx="' + bx + '" cy="' + by + '" rx="7" ry="3.5" fill="#071F1B" opacity=".6"/><path d="M' + (bx - 5) + ' ' + by + 'q0 -15 5 -16q5 1 5 16q-5 3 -10 0z" fill="' + color + '"/><circle cx="' + bx + '" cy="' + (by - 20) + '" r="5" fill="' + C.paper + '"/></g>';
  }
  function trace(a) {
    var d = a.map(function (q, i) { var r = p(q[0], q[1], 0); return (i ? 'L' : 'M') + r[0].toFixed(1) + ' ' + r[1].toFixed(1); }).join('');
    var s = p(a[0][0], a[0][1]), e = p(a[a.length - 1][0], a[a.length - 1][1]);
    return '<path d="' + d + '" fill="none" stroke="' + C.copper + '" stroke-width="5" stroke-linejoin="round"/><path class="pulse" d="' + d + '" fill="none" stroke="' + C.gold + '" stroke-width="2"/>' +
      '<ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="7" ry="4" fill="' + C.gold + '"/><ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="7" ry="4" fill="' + C.gold + '"/>';
  }
  function barrier(x, y, color) {
    var a = p(x - 1, y, 0), b = p(x - 1, y, 1.05), c = p(x + 1, y, .86);
    return '<g><line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + C.paper + '" stroke-width="4"/><line x1="' + b[0] + '" y1="' + b[1] + '" x2="' + c[0] + '" y2="' + c[1] + '" stroke="' + color + '" stroke-width="5" stroke-dasharray="7 4"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.5" fill="' + C.gold + '"/></g>';
  }

  var parts = {
    harness: function () {
      return trace([[10, 10.5], [10, 19.3]]) + trace([[7, 8.5], [4.2, 8.5], [4.2, 5.8]]) + trace([[12.5, 8], [18.5, 8]]) + trace([[8, 10.5], [6, 10.5], [6, 12]]) + trace([[12, 10.5], [14.5, 10.5], [14.5, 13]]) + trace([[12, 6.2], [15.5, 6.2], [15.5, 5.5]]) + barrier(10, 12.7, C.coral) + barrier(15.6, 8, C.coral);
    },
    skills: function () {
      var o = box(1.6, 2, 5.2, 3, .35, [C.paperD, '#8E8571', '#AAA08B']), cols = [C.copper, C.mint, C.gold, C.coral];
      cols.forEach(function (c, i) { o += box(2 + i * 1.18, 2.45, .86, 2.1, 1.25, [C.paper, c, c], .35); });
      return o + led(6.5, 5, .35, C.gold);
    },
    context: function () {
      return box(13.2, 2.4, 3.8, 2.8, .16, [C.copper, '#7E4522', '#A25D30'], .95) + box(13.35, 4.8, .25, .25, .95, [C.paperD, '#6B4A32', '#7E4522']) + box(16.6, 4.8, .25, .25, .95, [C.paperD, '#6B4A32', '#7E4522']) + box(16.6, 2.55, .25, .25, .95, [C.paperD, '#6B4A32', '#7E4522']) + box(14, 2.9, 1.2, 1.5, .05, [C.paper, C.paperD, C.paperD], 1.11) + box(15.4, 3.2, .9, 1.2, .04, [C.gold, C.paperD, C.paperD], 1.11);
    },
    model: function () {
      var o = box(7, 4, 5.6, 6, .35, ['#30403D', '#101614', '#182220']) + box(7.5, 4.5, 4.6, 5, 2.4, null, .35) + windows(7.5, 4.5, 4.6, 5, 2.4, 3, 6, .35) + box(8.5, 5.5, 2.6, 3, .55, [C.gold, '#A17B22', '#C49A36'], 2.75);
      for (var i = 0; i < 7; i++) o += box(7.25 + i * .75, 9.95, .24, .55, .12, [C.gold, '#9A7420', '#B58C2E']);
      return o + led(12, 9.6, .35, C.mint);
    },
    tools: function () {
      var o = '';
      [3, 6, 9, 12, 15].forEach(function (y, i) { o += box(18.3, y, 1.4, 1.5, .85, ['#D7D9D5', '#71797A', '#969D9C']) + box(19.56, y + .3, .18, .9, .45, ['#111', '#111', '#111'], .18) + led(18.6, y + .35, .85, i % 2 ? C.gold : C.mint); });
      return o;
    },
    agent: function () { return worker(13.1, 6.1, C.mint) + box(13, 5.8, .01, .01, .01); },
    memory: function () {
      var o = box(2.2, 12, 4.6, 4.2, 2.9, [C.paperD, '#8E8571', '#AAA08B']), r, c;
      for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) o += poly([[2.45 + c * 1.1, 16.2, .2 + r * .68], [3.35 + c * 1.1, 16.2, .2 + r * .68], [3.35 + c * 1.1, 16.2, .72 + r * .68], [2.45 + c * 1.1, 16.2, .72 + r * .68]], (r + c) % 3 === 0 ? C.copper : '#5D4A36', 'drawer');
      return o + box(2.2, 12, 4.6, 4.2, .18, [C.copper, '#7E4522', '#A25D30'], 2.9);
    },
    evals: function () {
      var o = box(12.6, 13.1, 4.5, 3.4, .22, ['#D7D9D5', '#71797A', '#969D9C']) + box(13, 13.5, .5, 2.6, 2.3, [C.gold, '#9A7420', '#B58C2E'], .22) + box(16.2, 13.5, .5, 2.6, 2.3, [C.gold, '#9A7420', '#B58C2E'], .22) + box(13, 13.5, 3.7, 2.6, .42, [C.gold, '#9A7420', '#B58C2E'], 2.5);
      for (var i = 0; i < 9; i++) o += poly([[13.2 + i * .38, 16.1, 2.56], [13.27 + i * .38, 16.1, 2.56], [13.27 + i * .38, 16.1, i % 2 ? 2.72 : 2.84], [13.2 + i * .38, 16.1, i % 2 ? 2.72 : 2.84]], C.graphite || '#191C1D');
      return o + box(14.4, 14.3, .9, 1, .55, [C.mint, '#2A8C74', '#49B59A'], .22);
    },
    safety: function () {
      var o = box(7.6, 18.1, .8, .8, 1.9, [C.coral, '#963426', '#BE4737']) + box(11.7, 18.1, .8, .8, 1.9, [C.coral, '#963426', '#BE4737']) + box(8.4, 18.33, 3.3, .3, .24, [C.paper, C.coral, C.paper], 1.25);
      [14, 15.1, 16.2].forEach(function (x) { o += box(x, 18, .75, 1.3, .55, ['#E9E4D5', C.copper, '#A25D30']); });
      return o + led(8, 18.5, 1.9, C.coral) + led(12.1, 18.5, 1.9, C.coral);
    },
    fioh: function () {
      var o = '', g = [[10, 14.3], [10, 16.3], [10, 18.2]];
      g.forEach(function (q) { o += barrier(q[0], q[1], C.coral); });
      o += barrier(16.6, 8, C.coral) + barrier(14.6, 8, C.coral);
      o += worker(8.6, 12.8, C.gold) + worker(11.7, 12.5, C.mint) + worker(11.8, 15.4, C.coral);
      var b = p(9.8, 7, 3.3);
      return o + '<image href="fioh-icon.svg" x="' + (b[0] - 32) + '" y="' + (b[1] - 58) + '" width="64" height="64"/>';
    }
  };
  var order = ['harness', 'skills', 'context', 'model', 'tools', 'agent', 'memory', 'evals', 'safety', 'fioh'];
  var install = ['model', 'agent', 'skills', 'context', 'memory', 'tools', 'harness', 'evals', 'safety'];
  var focus = { all: [500, 372, 1], model: [505, 245, 1.75], agent: [598, 248, 2.15], skills: [395, 170, 2], context: [705, 200, 2.05], memory: [270, 360, 1.85], tools: [805, 370, 1.65], harness: [500, 370, 1.12], evals: [530, 480, 1.85], safety: [400, 550, 1.75], fioh: [500, 372, 1.08] };

  function board() {
    var o = box(0, 0, 20, 20, .55, [C.top, C.left, C.right], -.55), i;
    for (i = 2; i < 20; i += 2) { var a = p(i, 0), b = p(i, 20), c = p(0, i), d = p(20, i); o += '<path d="M' + a + 'L' + b + 'M' + c + 'L' + d + '" stroke="#2B6A5C" stroke-width=".7"/>'; }
    [[.8, .8], [19.2, .8], [.8, 19.2], [19.2, 19.2]].forEach(function (q) { var r = p(q[0], q[1]); o += '<ellipse cx="' + r[0] + '" cy="' + r[1] + '" rx="9" ry="5.2" fill="#071F1B" stroke="' + C.gold + '" stroke-width="2"/>'; });
    var t = p(1.4, 18.6);
    o += '<text transform="matrix(.866 -.5 .866 .5 ' + t[0] + ' ' + t[1] + ')" fill="#8FC3B3" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.5">SCALE MODEL  REV 1.0</text>';
    var u = p(18.4, 1);
    o += '<text transform="matrix(.866 .5 -.866 .5 ' + (u[0] - 72) + ' ' + (u[1] - 36) + ')" fill="#8FC3B3" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.5">SCALE 1:87</text>';
    return o;
  }

  window.ScaleModel = {
    installOrder: install,
    mount: function (svg) {
      svg.setAttribute('viewBox', '0 0 1000 720');
      svg.innerHTML = '<g class="cam">' + board() + order.map(function (n) { return '<g class="part" data-part="' + n + '">' + parts[n]() + '</g>'; }).join('') + '</g>';
      var cam = svg.querySelector('.cam');
      return {
        show: function (s) {
          var n = s.installed === 'all' ? install.length : s.installed || 0;
          var on = install.slice(0, n);
          if (s.fioh) on = on.concat('fioh');
          svg.querySelectorAll('.part').forEach(function (g) {
            var name = g.getAttribute('data-part');
            g.classList.toggle('on', on.indexOf(name) > -1);
            g.classList.toggle('focus', s.focus === name);
            g.classList.toggle('dim', !!s.focus && s.focus !== 'all' && s.focus !== 'fioh' && s.focus !== name);
          });
          svg.classList.toggle('lit', !!s.lit);
          var f = focus[s.focus || 'all'] || focus.all;
          cam.style.transform = 'translate(500px,360px) scale(' + f[2] + ') translate(' + (-f[0]) + 'px,' + (-f[1]) + 'px)';
        }
      };
    }
  };
})();
