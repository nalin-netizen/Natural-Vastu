const round = (value: number) => Math.round(value * 100) / 100;

/** Point on a circle, with 0° at north and angles running clockwise, as on a compass. */
export function polar(centre: number, radius: number, degrees: number): [number, number] {
  const angle = (degrees * Math.PI) / 180;
  return [round(centre + radius * Math.sin(angle)), round(centre - radius * Math.cos(angle))];
}

/** Ring segment between two radii, centred on `degrees`. */
export function sector(centre: number, inner: number, outer: number, degrees: number, sweep = 45): string {
  const [from, to] = [degrees - sweep / 2, degrees + sweep / 2];
  const [a, b, c, d] = [
    polar(centre, outer, from),
    polar(centre, outer, to),
    polar(centre, inner, to),
    polar(centre, inner, from),
  ];
  return `M${a} A${outer} ${outer} 0 0 1 ${b} L${c} A${inner} ${inner} 0 0 0 ${d}Z`;
}

/** Next cumulative rotation that reaches `degrees` the short way round, so 315° to 0° turns 45°, not back through 315°. */
export function turnTo(rotation: number, degrees: number): number {
  const delta = (((degrees - rotation) % 360) + 360) % 360;
  return rotation + (delta > 180 ? delta - 360 : delta);
}
