(() => {
  'use strict';

  const canvas = document.getElementById('system-visual');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const TAU = Math.PI * 2;
  const ivory = '#fff4d8';
  const orange = '#ff754a';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointerMedia = window.matchMedia('(pointer: fine)');
  const root = document.documentElement;
  let width = 0, height = 0, dpr = 1;
  let time = 0, frame = 0, last = 0, onScreen = true;
  let targetX = 0, targetY = 0, tiltX = 0, tiltY = 0;

  const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const paused = () => root.dataset.motion
    ? root.dataset.motion === 'paused'
    : reduce.matches;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    render(paused() ? Math.max(time, 1.8) : time);
    schedule();
  }

  function path(points, fill, stroke, lineWidth = 1) {
    if (!points.length) return;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function line(a, b, color, weight = 1) {
    path([a, b], null, color, weight);
  }

  function disc(p, radius, color, edge, weight = 1) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, TAU);
    if (color) { ctx.fillStyle = color; ctx.fill(); }
    if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = weight; ctx.stroke(); }
  }

  function glow(p, radius, inner, outer) {
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    disc(p, radius, g);
  }

  function render(t) {
    if (!width || !height) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // The photograph-like pool of blue light anchors the transparent object.
    const background = ctx.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, '#102ba9');
    background.addColorStop(.5, '#2346e8');
    background.addColorStop(1, '#1028a3');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
    const center = { x: width * .5, y: height * .49 };
    glow(center, Math.max(width, height) * .58, 'rgba(114,153,255,.30)', 'rgba(37,64,232,0)');
    const scale = Math.min(width / 545, height / 365);
    ctx.save();
    ctx.translate(center.x, center.y);
    ctx.scale(scale, scale);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const progress = ease(t / 1.8);
    const elapsed = Math.max(0, t - 1.8);
    const expansion = (1 - Math.cos(elapsed * TAU / 6.2)) / 2;
    const yaw = .58 + elapsed * .24 + tiltX * .17;
    const pitch = .48 + tiltY * .095;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);

    function project(x, y, z) {
      const u = x * cy - y * sy;
      const depth = x * sy + y * cy;
      const factor = 920 / (920 - depth * cp - z * sp);
      return { x: u * factor, y: (depth * sp - z * cp) * factor, depth: depth * cp + z * sp, factor };
    }

    function polygon(points, fill, stroke, weight) {
      path(points.map(p => project(...p)), fill, stroke, weight);
    }

    function loop(radiusX, radiusY, z, color, weight, start = 0, span = TAU) {
      const points = [];
      for (let i = 0; i <= 100; i++) {
        const a = start + span * i / 100;
        points.push(project(Math.cos(a) * radiusX, Math.sin(a) * radiusY, z));
      }
      path(points, null, color, weight);
    }

    // Faint engraved poster frame and a perspective grid under the stack.
    const halfW = width / (2 * scale) - 25;
    const halfH = height / (2 * scale) - 24;
    ctx.strokeStyle = 'rgba(216,232,255,.13)';
    ctx.lineWidth = .7;
    ctx.strokeRect(-halfW, -halfH, halfW * 2, halfH * 2);
    for (const x of [-halfW, halfW]) for (const y of [-halfH, halfH]) {
      line({ x: x - 6, y }, { x: x + 6, y }, 'rgba(255,244,216,.6)', 1.1);
      line({ x, y: y - 6 }, { x, y: y + 6 }, 'rgba(255,244,216,.6)', 1.1);
    }

    const layers = Array.from({ length: 4 }, (_, i) => {
      const offset = 1 - progress;
      return {
        x: offset * [12, -18, 22, -16][i],
        y: offset * [-12, 20, -20, 9][i],
        z: (i - 1.5) * (mix(77, 43, progress) + 21 * expansion),
        w: [139, 126, 130, 115][i],
        h: [95, 87, 91, 80][i]
      };
    });

    const floor = -131;
    const shadow = project(0, 0, floor + 4);
    ctx.save();
    ctx.translate(shadow.x, shadow.y);
    ctx.scale(1, .35);
    glow({ x: 0, y: 0 }, 235, 'rgba(4,13,95,.48)', 'rgba(4,13,95,0)');
    ctx.restore();

    for (let i = -4; i <= 4; i++) {
      polygon([[i * 39, -156, floor], [i * 39, 156, floor]], null, 'rgba(201,219,255,.12)', .65);
      polygon([[-156, i * 39, floor], [156, i * 39, floor]], null, 'rgba(201,219,255,.12)', .65);
    }
    loop(210, 150, floor, 'rgba(207,225,255,.24)', .9);
    loop(233, 166, floor, 'rgba(180,209,255,.12)', .6);
    loop(188, 133, floor + 1, 'rgba(255,244,216,.2)', .7);

    // The suspended stack is held by slim vertical vias. Two outer paths
    // suggest data moving independently of the central transaction lane.
    for (let i = 0; i < layers.length - 1; i++) {
      const a = layers[i], b = layers[i + 1];
      for (const [x, y] of [[-82, -53], [82, -53], [-82, 53], [82, 53]]) {
        const p = project(a.x + x, a.y + y, a.z + 2);
        const q = project(b.x + x, b.y + y, b.z - 4);
        line(p, q, 'rgba(170,212,255,.37)', .75);
        disc(p, 2, '#a6caff', 'rgba(249,248,226,.8)', .5);
      }
    }
    ctx.setLineDash([3, 6]);
    loop(198, 140, -22, 'rgba(210,232,255,.33)', .9, -.65, TAU * .84);
    ctx.setLineDash([]);
    loop(198, 140, -22, 'rgba(228,243,255,.42)', .85, -.65, .55);
    loop(198, 140, -22, 'rgba(255,154,100,.72)', 1.2, 2.7, .35);

    const outlines = (w, h, inset = 0) => {
      const a = w - inset, b = h - inset, c = Math.min(17, a * .15);
      return [[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]];
    };

    function plate(layer, index) {
      const { x, y, z, w, h } = layer;
      const p = (a, b, c = 0) => project(x + a, y + b, z + c);
      const ring = (inset, dz = 0) => outlines(w, h, inset).map(([a, b]) => p(a, b, dz));
      const top = ring(0), bottom = ring(0, -7);
      const faces = top.map((v, i) => ({ i, next: (i + 1) % top.length, depth: v.depth + top[(i + 1) % top.length].depth }));
      faces.sort((a, b) => a.depth - b.depth);

      path([...bottom, bottom[0]], 'rgba(13,38,139,.53)', 'rgba(165,203,255,.36)', .65);
      for (const { i, next } of faces.slice(4)) {
        const face = [top[i], top[next], bottom[next], bottom[i], top[i]];
        const g = ctx.createLinearGradient(top[i].x, top[i].y, bottom[i].x, bottom[i].y);
        g.addColorStop(0, 'rgba(178,216,255,.36)');
        g.addColorStop(1, 'rgba(66,109,237,.28)');
        path(face, g, 'rgba(222,236,255,.58)', .75);
      }

      const g = ctx.createLinearGradient(top[0].x, top[0].y, top[4].x, top[4].y);
      g.addColorStop(0, 'rgba(211,231,255,.23)');
      g.addColorStop(.5, index === 3 ? 'rgba(132,179,255,.27)' : 'rgba(96,145,252,.14)');
      g.addColorStop(1, 'rgba(203,225,255,.06)');
      path([...top, top[0]], g, ivory, 1.35);
      const inner = ring(8, .6);
      path([...inner, inner[0]], null, 'rgba(219,234,255,.47)', .7);

      // Etched traces: alternating orthogonal routes, solder pads, and tiny
      // combs are drawn in plane coordinates, so they remain genuinely 3D.
      for (const side of [-1, 1]) {
        for (let j = 0; j < 5; j++) {
          const yy = (j - 2) * 17;
          const start = side * (w - 13), bump = side * (72 + (j % 2) * 7), end = side * 32;
          const target = yy * .53 + ((j + index) % 3 - 1) * 7;
          const trace = [p(start, yy, 1), p(bump, yy, 1), p(bump * .75, target, 1), p(end, target, 1)];
          path(trace, null, j === (index + 1) % 5 ? 'rgba(255,244,216,.7)' : 'rgba(199,224,255,.33)', .75);
          disc(trace[0], 2.2, 'rgba(235,241,255,.72)');
          disc(trace[3], 1.55, 'rgba(224,243,255,.7)');
        }
        for (let k = 0; k < 7; k++) {
          const xx = (k - 3) * 12;
          line(p(xx, side * (h - 12), 1), p(xx, side * (h - 23), 1), 'rgba(235,240,255,.49)', .8);
          disc(p(xx, side * (h - 12), 1), 1.25, ivory);
        }
      }

      for (const side of [-1, 1]) for (const offset of [-1, 1]) {
        const node = p(side * (w - 22), offset * (h - 22), 1.2);
        disc(node, 4.1, 'rgba(23,57,167,.68)', 'rgba(255,244,216,.78)', .9);
        disc(node, 1.3, ivory);
      }

      // Each transaction plane has its own small central aperture.
      const chip = [[-25, -22], [25, -22], [31, -16], [31, 16], [25, 22], [-25, 22], [-31, 16], [-31, -16], [-25, -22]].map(([a, b]) => p(a, b, 2));
      path(chip, 'rgba(13,35,148,.57)', 'rgba(255,244,216,.86)', 1.15);
      const port = [[-13, -10], [13, -10], [13, 10], [-13, 10], [-13, -10]].map(([a, b]) => p(a, b, 3));
      path(port, 'rgba(108,158,255,.30)', 'rgba(255,244,216,.54)', .7);
      const node = p(0, 0, 3.7);
      glow(node, 12, 'rgba(255,240,210,.36)', 'rgba(255,240,210,0)');
      disc(node, 2.4, ivory);

      // A moving pulse along one physical trace makes the plane feel active.
      const pulse = (t * .49 + index * .29) % 1;
      const pulsePoint = p(mix(-w + 17, -34, pulse), -17 + (index % 3) * 13, 3);
      glow(pulsePoint, 9, 'rgba(158,220,255,.58)', 'rgba(158,220,255,0)');
      disc(pulsePoint, 1.8, '#e8ffff');
    }

    layers.forEach(plate);

    // The orange packet follows the same central apertures of all four
    // plates. The bright head moves from the inlet to the uppermost plane.
    const route = [
      [layers[0].x - 84, layers[0].y + 34, layers[0].z - 22],
      [layers[0].x, layers[0].y, layers[0].z],
      ...layers.slice(1).map(layer => [layer.x, layer.y, layer.z]),
      [layers[3].x + 70, layers[3].y - 36, layers[3].z + 5],
      [layers[3].x + 101, layers[3].y - 36, layers[3].z + 5]
    ];
    const projected = route.map(v => project(...v));
    ctx.setLineDash([3, 4]);
    path(projected, null, 'rgba(255,165,109,.58)', 1.2);
    ctx.setLineDash([]);
    const stage = ((Math.max(0, t - .6) * .37 + .21) % 1) * (route.length - 1);
    const segment = Math.min(Math.floor(stage), route.length - 2);
    const a = route[segment], b = route[segment + 1];
    const q = a.map((v, i) => mix(v, b[i], stage - segment));
    const head = project(...q);
    const tail = project(...a.map((v, i) => mix(v, b[i], Math.max(0, stage - segment - .40))));
    line(tail, head, 'rgba(255,127,72,.25)', 8);
    line(tail, head, 'rgba(255,147,90,.85)', 2.2);
    glow(head, 26, 'rgba(255,111,58,.80)', 'rgba(255,111,58,0)');
    disc(head, 5, orange, '#ffecd1', .95);
    disc(head, 1.6, '#fff8df');

    // Sparse satellites orbit outside the architecture, in alternating planes.
    for (let i = 0; i < 13; i++) {
      const a = i * TAU / 13 + t * (.10 + (i % 3) * .035);
      const altitude = -22 + Math.sin(a * 2 + i) * 17;
      const p = project(Math.cos(a) * (198 + i % 3 * 5), Math.sin(a) * (140 + i % 2 * 5), altitude);
      const opacity = .36 + .57 * (Math.sin(a + i) * .5 + .5);
      const warm = i === 2;
      const tint = warm ? `rgba(255,143,82,${opacity})` : `rgba(232,247,255,${opacity})`;
      if (i % 3 === 0) glow(p, 8, tint, 'rgba(190,221,255,0)');
      disc(p, warm ? 3.2 : (i % 3 === 0 ? 2.3 : 1.35), tint);
    }
    ctx.restore();
  }

  function tick(now) {
    frame = 0;
    if (paused() || !onScreen || document.hidden) { last = 0; return; }
    if (last) time += Math.min((now - last) / 1000, .045);
    last = now;
    tiltX = mix(tiltX, targetX, .075);
    tiltY = mix(tiltY, targetY, .075);
    render(time);
    schedule();
  }

  function schedule() {
    if (paused() || !onScreen || document.hidden || !width || !height) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      return;
    }
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function motionChanged() {
    if (paused()) {
      time = Math.max(time, 1.8);
      targetX = targetY = tiltX = tiltY = 0;
      render(time);
    }
    schedule();
  }

  canvas.addEventListener('pointermove', event => {
    if (!pointerMedia.matches || paused()) return;
    const rect = canvas.getBoundingClientRect();
    targetX = clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
    targetY = clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1);
  });
  canvas.addEventListener('pointerleave', () => { targetX = targetY = 0; });
  document.addEventListener('portfolio:motion', motionChanged);
  document.addEventListener('visibilitychange', schedule);
  if (reduce.addEventListener) reduce.addEventListener('change', motionChanged);
  else reduce.addListener(motionChanged);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting;
      schedule();
    }, { threshold: 0 }).observe(canvas);
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  resize();
})();
