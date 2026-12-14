// A 3D Lissajous figure (x, y, z each a sine) turning slowly in space, drawn as SVG paths.
// Segments are sorted by depth into back / mid / front so far lines can be drawn dim and thin.
export function figure(a: number, b: number, c: number, seed: number, ph: number, n = 900, r = 86): [string, string, string] {
  const out = ['', '', ''];
  const ry = ph * 0.9 + seed, rx = 0.45 + 0.25 * Math.sin(ph * 0.5 + seed);
  const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  let px = '', py = '', pz = 0;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const x = Math.sin(a * t + ph * 0.6 + seed), y = Math.sin(b * t), z = Math.sin(c * t + seed * 0.7);
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    const p = 1 / (1 - z2 * 0.28);
    const qx = (x1 * r * p).toFixed(1), qy = (y2 * r * p).toFixed(1);
    if (i) { const zz = (pz + z2) / 2; out[zz < -0.33 ? 0 : zz < 0.33 ? 1 : 2] += `M${px} ${py}L${qx} ${qy}`; }
    px = qx; py = qy; pz = z2;
  }
  return out as [string, string, string];
}
// The home figure's shape and starting phase.
export const HOME_FIGURE = { a: 2, b: 3, c: 5, seed: 1.1, ph: 0.42 } as const;
