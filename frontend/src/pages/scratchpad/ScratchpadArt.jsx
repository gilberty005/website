import React from 'react';

const ink = 'var(--nb-ink)';
const red = 'var(--nb-red)';
const blue = 'var(--nb-blue)';
const pencil = 'var(--nb-muted)';
const page = 'var(--nb-photo)';

/* The paths below are the clean drawings. Ink redraws each one the way a pen
   would: every stroke is a steady line with a slight bow, the pen lifts at
   long corners so lines run a little past each other, loops come back around
   without quite closing, and the line swells and thins with pressure.
   It is seeded from the path itself, so it is the same on every render. */

const ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, Z: 0 };
const TURN = Math.PI * 2;

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Flatten a path into subpaths of closely spaced points. The third value
   marks a point where the pen changes direction sharply. */
function trace(d) {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g) || [];
  const subs = [];
  let cur = null;
  let cmd = 'M';
  let last = '';
  let x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0;

  const open = () => {
    if (!cur) {
      cur = { pts: [[x, y, 0]], closed: false };
      subs.push(cur);
    }
  };
  const line = (tx, ty) => {
    open();
    const dist = Math.hypot(tx - x, ty - y);
    if (!dist) return;
    const n = Math.max(1, Math.round(dist / 5));
    for (let j = 1; j <= n; j++) {
      cur.pts.push([x + ((tx - x) * j) / n, y + ((ty - y) * j) / n, j === n ? 1 : 0]);
    }
    x = tx; y = ty;
  };
  const curve = (x1, y1, x2, y2, tx, ty) => {
    open();
    const span = Math.hypot(x1 - x, y1 - y) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(tx - x2, ty - y2);
    const n = Math.max(3, Math.ceil(span / 4));
    for (let j = 1; j <= n; j++) {
      const t = j / n;
      const u = 1 - t;
      cur.pts.push([
        u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * tx,
        u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * ty,
        j === n ? 1 : 0,
      ]);
    }
    x = tx; y = ty;
  };

  for (let i = 0; i < tokens.length;) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const up = cmd.toUpperCase();
    const a = tokens.slice(i, i + ARGS[up]).map(Number);
    i += ARGS[up];
    const ox = cmd === up ? 0 : x;
    const oy = cmd === up ? 0 : y;

    if (up === 'M') {
      x = sx = a[0] + ox;
      y = sy = a[1] + oy;
      cur = null;
      open();
      cmd = cmd === 'M' ? 'L' : 'l';
    } else if (up === 'L') {
      line(a[0] + ox, a[1] + oy);
    } else if (up === 'H') {
      line(a[0] + ox, y);
    } else if (up === 'V') {
      line(x, a[0] + oy);
    } else if (up === 'C') {
      cx = a[2] + ox; cy = a[3] + oy;
      curve(a[0] + ox, a[1] + oy, cx, cy, a[4] + ox, a[5] + oy);
    } else if (up === 'S') {
      const smooth = last === 'C' || last === 'S';
      const rx = smooth ? 2 * x - cx : x;
      const ry = smooth ? 2 * y - cy : y;
      cx = a[0] + ox; cy = a[1] + oy;
      curve(rx, ry, cx, cy, a[2] + ox, a[3] + oy);
    } else if (up === 'Q' || up === 'T') {
      const smooth = last === 'Q' || last === 'T';
      const qx = up === 'Q' ? a[0] + ox : smooth ? 2 * x - cx : x;
      const qy = up === 'Q' ? a[1] + oy : smooth ? 2 * y - cy : y;
      const tx = (up === 'Q' ? a[2] : a[0]) + ox;
      const ty = (up === 'Q' ? a[3] : a[1]) + oy;
      curve(x + ((qx - x) * 2) / 3, y + ((qy - y) * 2) / 3, tx + ((qx - tx) * 2) / 3, ty + ((qy - ty) * 2) / 3, tx, ty);
      cx = qx; cy = qy;
    } else if (up === 'Z' && cur) {
      line(sx, sy);
      cur.closed = true;
      cur = null;
    }
    last = up;
  }

  // Only joints that really turn stay sharp; the rest get smoothed over.
  subs.forEach(({ pts, closed }) => {
    const end = pts.length - 1;
    for (let j = 1; j <= end; j++) {
      if (!pts[j][2]) continue;
      const next = j < end ? pts[j + 1] : closed ? pts[1] : null;
      if (!next) continue;
      const ax = pts[j][0] - pts[j - 1][0], ay = pts[j][1] - pts[j - 1][1];
      const bx = next[0] - pts[j][0], by = next[1] - pts[j][1];
      const cos = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by) || 1);
      if (cos > 0.82) pts[j][2] = 0;
    }
  });
  return subs;
}

const f = (n) => +n.toFixed(1);
const at = (p) => `${f(p[0])} ${f(p[1])}`;

/* Carry on from the current point through the rest of the list, smoothly. */
function through(list) {
  const n = list.length - 1;
  if (n === 1) return `L${at(list[1])}`;
  let d = '';
  for (let m = 1; m < n; m++) {
    const to = m === n - 1 ? list[n] : [(list[m][0] + list[m + 1][0]) / 2, (list[m][1] + list[m + 1][1]) / 2];
    d += `Q${at(list[m])} ${at(to)}`;
  }
  return d;
}

/* The outline of one pen mark: a centre line and how wide the line is at each point. */
function mark(c, h) {
  const n = c.length - 1;
  const left = [];
  const right = [];
  c.forEach((p, j) => {
    const a = c[Math.max(j - 1, 0)];
    const b = c[Math.min(j + 1, n)];
    const dist = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / dist) * h[j];
    const ny = ((b[0] - a[0]) / dist) * h[j];
    left.push([p[0] + nx, p[1] + ny]);
    right.unshift([p[0] - nx, p[1] - ny]);
  });
  const cap = (r, to) => `A${f(r)} ${f(r)} 0 0 0 ${at(to)}`;
  return `M${at(left[0])}${through(left)}${cap(h[n], right[0])}${through(right)}${cap(h[0], left[0])}Z`;
}

/* Draw one subpath. Returns the ink and, for filled shapes, the area inside it. */
function pen({ pts, closed }, rand, amount, w, dash) {
  const end = pts.length - 1;
  const run = [0];
  for (let j = 1; j <= end; j++) {
    run[j] = run[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
  }
  const len = run[end];
  const sharpStart = closed && !!pts[end][2];

  // The pen lifts at a corner only when the lines on both sides are long;
  // small zigzags are drawn in one go.
  const corners = [];
  for (let j = 1; j < end; j++) if (pts[j][2]) corners.push(j);
  const stops = [0, ...corners, end];
  const lifts = [0, ...corners.filter((j, i) => run[j] - run[stops[i]] >= 20 && run[stops[i + 2]] - run[j] >= 20), end];

  let line = '';
  let body = '';
  for (let s = 0; s < lifts.length - 1; s++) {
    const a = lifts[s];
    const b = lifts[s + 1];
    const span = run[b] - run[a];
    const loop = closed && !sharpStart && lifts.length === 2;

    // a steady hand: one slow bow along the stroke, nothing faster
    const k = amount * Math.min(1, span / 60);
    const bow = () => {
      const amp = (0.55 + rand() * 0.7) * k, l = 150 + rand() * 130, p = rand() * TURN;
      return (t) => amp * Math.sin((t / l) * TURN + p);
    };
    const wx = bow();
    const wy = bow();
    // a loop drifts, so it comes back beside where it started
    const drift = loop ? Math.min(2, 0.2 + span * 0.022) * amount : 0;
    const heading = rand() * TURN;
    const place = (p, t) => [
      p[0] + wx(t) + (Math.cos(heading) * drift * t) / (span || 1),
      p[1] + wy(t) + (Math.sin(heading) * drift * t) / (span || 1),
    ];

    const c = [];
    const t = [];
    const joint = [];
    for (let j = a; j <= b; j++) {
      c.push(place(pts[j], run[j] - run[a]));
      t.push(run[j] - run[a]);
      joint.push(j > a && j < b && !!pts[j][2]);
    }
    if (closed && !sharpStart && b === end) {
      const over = Math.min(len * 0.12, 3 + rand() * 5);
      for (let j = 1; j < end && run[j] <= over; j++) {
        c.push(place(pts[j], span + run[j]));
        t.push(span + run[j]);
        joint.push(false);
      }
    }
    body += `${body ? 'L' : 'M'}${c.map(at).join('L')}`;

    // where the pen lifted, the line runs past the corner or stops just short
    const reach = amount * Math.min(1, span / 14);
    [[0, 1, a > 0 || sharpStart], [c.length - 1, c.length - 2, b < end || sharpStart]].forEach(([tip, back, lifted]) => {
      if (c.length < 2 || (closed && !lifted)) return;
      const dx = c[tip][0] - c[back][0], dy = c[tip][1] - c[back][1];
      const dist = Math.hypot(dx, dy);
      if (!dist) return;
      const extra = Math.max(-0.4 * dist, (lifted ? rand() * 3.2 - 0.8 : rand() * 1.8 - 0.5) * reach);
      c[tip] = [c[tip][0] + (dx / dist) * extra, c[tip][1] + (dy / dist) * extra];
    });

    // pressure: the pen lands, leans in and out, and thins as it lifts away
    const total = t[t.length - 1];
    const base = 0.9 + rand() * 0.2, lw = 60 + rand() * 90, pw = rand() * TURN;
    const tail = Math.min(12, total * 0.3);
    const press = (v) => {
      let h = (w / 2) * base * (1 + 0.13 * Math.sin((v / lw) * TURN + pw));
      if (total > 9 && !dash) h *= (0.78 + 0.22 * Math.min(1, v / 4)) * (0.56 + 0.44 * Math.min(1, (total - v) / tail));
      return h;
    };

    if (dash) {
      // dashes are dabbed on one at a time, so no two are the same length
      const point = (v) => {
        let j = 1;
        while (j < t.length - 1 && t[j] < v) j++;
        const m = (v - t[j - 1]) / (t[j] - t[j - 1] || 1);
        return [c[j - 1][0] + (c[j][0] - c[j - 1][0]) * m, c[j - 1][1] + (c[j][1] - c[j - 1][1]) * m];
      };
      for (let v = 0; v < total;) {
        const stop = Math.min(total, v + dash[0] * (0.7 + rand() * 0.6));
        const piece = [point(v), ...c.filter((_, j) => t[j] > v && t[j] < stop), point(stop)];
        const h = press((v + stop) / 2);
        line += mark(piece, piece.map((_, j) => h * (j === piece.length - 1 ? 0.75 : 1)));
        v = stop + dash[1] * (0.8 + rand() * 0.45);
      }
      continue;
    }

    let from = 0;
    for (let j = 1; j < c.length; j++) {
      if (!joint[j] && j < c.length - 1) continue;
      line += mark(c.slice(from, j + 1), t.slice(from, j + 1).map(press));
      from = j;
    }
  }
  return { line, body: `${body}Z` };
}

/* One pass of the pen. `rough` scales how far the line strays (keep it low on faces). */
function Ink({ d, color = ink, w = 2.3, fill, dash, opacity, rough = 1, seed = 0 }) {
  const rand = rng(hash(d) + seed * 7919);
  const gaps = dash && dash.split(' ').map(Number);
  let line = '';
  let body = '';
  trace(d).forEach((sub) => {
    const drawn = pen(sub, rand, rough, w, gaps);
    line += drawn.line;
    body += drawn.body;
  });
  return (
    <g opacity={opacity}>
      {fill && <path d={body} fill={fill} />}
      <path d={line} fill={color} />
    </g>
  );
}

/* A circle the way a hand draws one: started at the top and not quite closed. */
function ring(cx, cy, rx, ry = rx) {
  const kx = rx * 0.55;
  const ky = ry * 0.55;
  return `M${cx} ${cy - ry} C${cx + kx} ${cy - ry} ${cx + rx} ${cy - ky} ${cx + rx} ${cy}`
    + ` S${cx + kx} ${cy + ry} ${cx} ${cy + ry} S${cx - rx} ${cy + ky} ${cx - rx} ${cy}`
    + ` S${cx - kx} ${cy - ry} ${cx} ${cy - ry}Z`;
}

function Sketch({ children }) {
  return (
    <svg className="nb-scrap__sketch" viewBox="0 0 280 174" aria-hidden="true">
      {children}
    </svg>
  );
}

export function TravelSketch() {
  return (
    <Sketch>
      <g transform="rotate(-5 135 105)">
        {/* Unfolded map, with a second, lighter pass along the creases. */}
        <Ink d="M51 62 Q79 55 112 45 Q135 58 166 65 L218 50 Q224 94 237 132 L174 151 Q143 139 111 133 Q78 147 35 151 Q45 109 51 62Z" />
        <Ink color={pencil} w={1.3} d="M55 64 L112 48 M111 46 Q108 95 111 133 M166 65 Q168 112 174 151 M34 155 Q70 150 101 141 M221 55 Q225 85 228 92" />
        <Ink color={pencil} w={1.2} d="M42 145 L50 135 M48 146 L59 133 M56 146 L64 137 M214 129 L224 119 M221 132 L229 123" />
        <Ink d="M52 90 L65 71 L80 88 L89 79 L97 92 M61 78 l5 3 4 -4 M146 105 L153 94 L165 108 L173 95 L184 110" />
        <Ink color={blue} w={1.8} d="M120 51 Q126 62 120 75 T126 96 Q133 106 124 118 L136 139 M128 58 Q131 66 126 77 T132 96 Q138 106 131 118 L142 141 M193 120 q5 4 11 0 q5 4 10 0 M201 128 q5 4 11 0" />
        <Ink color={red} dash="5 6" d="M69 121 C78 130 103 130 98 112 C94 97 75 118 110 114 S152 64 189 83" />
        <Ink color={red} w={3} d="M59 113 L73 126 M72 112 L59 127" />
        <Ink color={red} w={3} fill={page} d="M194 85 C190 76 174 61 175 48 C176 25 214 22 214 48 Q214 60 194 85Z" />
        <Ink color={red} w={1.7} d="M195 40 C183 39 184 57 194 56 C205 56 206 41 195 40Z M180 49 Q181 38 189 36" />
        <Ink color={pencil} w={1.4} d="M186 87 q8 3 17 -1 M192 90 h6" />
      </g>
      <Ink color={pencil} w={1.8} dash="4 6" d="M26 70 C11 41 48 28 59 39 C76 56 34 49 65 25 Q78 15 103 26" />
      <Ink color={blue} d="M107 22 L163 14 L133 42 L128 29Z M128 29 L163 14 M120 27 L120 39 L128 30" />
    </Sketch>
  );
}

export function ResearchSketch() {
  return (
    <Sketch>
      <g transform="rotate(-8 135 88)">
        <Ink d="M73 24 Q133 22 193 24 L195 149 Q145 147 72 150 Q74 78 73 24Z" />
        <Ink w={1.5} d="M194 30 L199 30 Q198 86 201 154 Q152 152 78 155 L78 150 M197 39 L198 147 M82 152 L146 151" />
        <Ink color={red} w={1.5} opacity=".65" d="M96 26 L95 148" />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} transform={`translate(0 ${37 + i * 16}) rotate(${i % 2 ? 3 : -2} 74 0)`}>
            <Ink seed={i} color={blue} w={1.1} opacity=".33" d="M83 0 Q138 -1 190 0" />
            <Ink seed={i} w={1} fill={ink} rough={0.5} d={ring(84, 0, 2.2)} />
            <Ink seed={i} d="M84 0 C83 -8 60 -7 61 0 Q62 5 73 4" />
          </g>
        ))}
        <Ink d="M107 47 Q109 86 108 90 Q147 88 171 89 M106 50 l2 -5 4 5 M168 85 l6 4 -6 3" />
        <Ink color={blue} w={2.7} d="M111 81 Q120 79 130 68 Q140 58 148 66 T177 45" />
        <Ink color={red} w={1.9} d="M171 43 L179 42 L179 51 M148 58 C134 57 135 77 149 76 S163 57 146 56" />
        <Ink w={2} d="M106 109 q8 -10 6 -3 t7 -1 q4 -3 2 2 l9 -3 M137 106 l17 -1 M105 122 q8 -7 6 -2 l8 -2 9 3 12 -2 M107 136 l19 -1" />
      </g>
      <g transform="rotate(36 211 95)">
        <Ink fill={page} d="M202 28 Q209 24 218 28 L219 129 L211 151 L201 130Z" />
        <Ink w={1.6} d="M202 42 Q209 40 218 42 M202 49 L218 49 M202 130 l5 -3 5 3 6 -2 M207 129 L208 51 M213 51 L213 129" />
        <Ink w={1} fill={ink} rough={0.4} d="M206 143 L215 142 L211 151Z" />
        <Ink color={red} w={2.4} d="M205 37 L211 29 M212 38 L216 32" />
      </g>
      <Ink color={blue} w={2} d="M44 104 C19 115 39 134 44 121 C48 109 23 132 45 144 Q60 151 73 146 M65 140 L74 146 L67 154" />
      <Ink color={red} d="M198 26 l4 -12 M207 32 l10 -8 M210 40 l13 -3" />
    </Sketch>
  );
}

export function DiarySketch() {
  return (
    <Sketch>
      {/* Cards from the essay, with the birthday Psyduck up front. */}
      <g transform="rotate(-23 99 130)">
        <Ink d="M57 44 Q53 44 54 49 L54 147 Q55 155 61 154 L135 153 L135 43Z" />
        <Ink color={blue} w={1.7} d="M63 142 L61 51 L130 50 M62 148 L88 149 M68 65 L76 56 M69 75 L83 57" />
        <Ink d={ring(93, 98, 23, 22)} />
        <Ink d="M71 97 Q93 99 116 97 M71 102 H115" />
        <Ink fill={page} d={ring(93, 99, 7)} />
        <Ink color={red} w={1.6} d="M76 86 l5 -5 M74 93 l15 -15 M81 93 l14 -14" />
      </g>
      <g transform="rotate(23 183 132)">
        <Ink d="M145 43 L222 44 Q227 44 227 51 Q226 107 228 147 Q227 154 222 153 L146 153Z" />
        <Ink w={1.7} d="M159 69 L219 70 L218 119 L158 118Z M164 129 L208 129 M172 138 L199 139" />
        <Ink color={red} d={ring(213, 57, 4.5)} />
        <Ink color={blue} w={2} d="M194 78 C169 78 171 116 207 108 Q183 103 194 78Z M205 81 v13 M198 87 h13" />
      </g>
      <g transform="rotate(-5 140 86)">
        <Ink fill={page} d="M94 18 Q142 16 186 18 Q192 18 191 25 L192 149 Q192 155 187 155 Q146 153 94 156 Q88 155 89 149 L88 24 Q88 18 94 18Z" />
        <Ink color={pencil} w={1.3} d="M93 143 L93 23 Q144 20 176 22 M187 91 L188 149 L115 151" />
        <Ink w={2} d="M101 33 L131 32 M98 42 Q142 40 182 42 L181 110 Q133 109 99 111Z M120 122 L157 121 M166 121 H178 M102 139 L157 138" />
        <Ink color={blue} d={ring(106, 122, 5)} />
        <Ink color={red} d={ring(176, 31, 5)} />
        <Ink w={2.8} rough={0.7} d="M138 63 L132 54 M141 61 L141 50 M144 62 L151 53" />
        <Ink rough={0.7} d="M121 103 Q117 99 120 91 C111 74 123 61 140 61 C158 60 167 76 160 89 Q166 97 160 104" />
        <Ink rough={0.6} fill={page} d="M123 103 Q129 96 122 89 L118 79 L112 78 L113 82 Q102 81 111 94 Q114 103 123 103Z M156 103 Q150 96 157 89 L162 79 L167 78 L166 82 Q177 81 169 94 Q165 103 156 103Z" />
        <Ink w={1.8} rough={0.6} d={ring(129, 78, 7.6, 7)} />
        <Ink w={1.8} rough={0.6} d={ring(151, 78, 7.4, 7.2)} />
        <Ink w={1.8} rough={0.6} fill={page} d="M133 83 Q139 79 146 83 L153 90 C161 99 119 99 126 91Z" />
        <Ink w={2.6} rough={0.5} d="M129 78 h.6 M151 78 h.6 M138 86 h.2 M142 86 h.2" />
        <Ink color={blue} w={1.8} d="M106 103 Q128 101 143 104 T175 102 M104 97 l7 -1 M170 96 l6 1" />
      </g>
      <Ink color={red} w={1.8} d="M48 26 L55 50 L36 36 L60 35 L41 51 L49 27 M233 100 v18 M225 109 h16" />
      <Ink color={blue} d="M233 34 l9 -12 M238 42 l13 -4 M30 108 l10 9 M40 108 l-10 9" />
    </Sketch>
  );
}

export function NovelSketch() {
  return (
    <Sketch>
      {/* The rowboat and lantern from the cover, over the book's gutter. */}
      <Ink d="M30 103 Q91 83 139 109 Q187 83 250 101 L251 142 Q194 127 140 154 Q96 131 28 145Z" />
      <Ink d="M139 109 Q137 130 140 154 M29 112 L22 113 L21 151 Q93 139 136 160 L146 159 Q187 136 258 149 L257 111 L251 109" />
      <Ink color={pencil} w={1.6} d="M44 112 Q84 101 122 117 M44 122 Q87 112 117 125 M44 132 Q79 125 105 132 M156 118 Q191 102 235 112 M162 127 Q202 112 235 122 M175 133 Q202 122 233 131" />
      <Ink color={red} w={2.4} fill={page} d="M206 138 Q206 153 204 166 L213 158 L219 165 L220 138Z" />
      <g transform="rotate(-7 101 75)">
        <Ink d="M56 66 Q93 61 157 64 Q149 76 134 84 Q103 87 69 81Z" />
        <Ink w={1.8} d="M57 66 Q105 51 157 64 Q109 73 57 66 M82 61 L88 68 M116 59 L119 68 M65 73 Q100 81 145 74" />
        <Ink w={1.4} d="M75 80 L80 77 M82 81 L86 78 M90 82 L93 79 M97 82 L101 80 M110 84 L115 80" />
      </g>
      <Ink color={blue} w={2} d="M39 82 Q57 79 69 85 M63 90 Q99 96 130 86 T165 85 M113 96 Q139 88 163 92 M151 75 Q169 73 182 75 M207 81 Q225 79 238 82" />
      <Ink rough={0.8} d="M195 7 Q193 15 195 27 M178 41 L191 32 L198 32 L212 40Z M181 41 L186 69 L204 69 L209 41 M184 70 L206 70 L202 74 H188Z" />
      <Ink rough={0.6} d={ring(195, 30, 4)} />
      <Ink color={red} w={2} d="M194 47 Q182 66 195 65 Q206 65 194 47Z M169 51 L156 48 M173 36 L166 28 M173 64 L161 68 M220 49 L234 47 M218 62 L228 68 M217 36 L224 28 M180 82 Q194 84 206 81 M185 88 H200" />
      <Ink color={blue} w={1.9} d="M87 18 L94 42 L75 28 L99 27 L80 43 L88 19 M56 37 v13 M50 44 h12 M138 22 v11 M133 28 h10" />
    </Sketch>
  );
}
