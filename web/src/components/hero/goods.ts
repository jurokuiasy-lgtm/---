/** Goods cut out of their product photos: size and half thickness in photo pixels. tone: darker for white goods, fit: share of the usual size, lean: tilt, lit: a lamp that lights up in the dark, face: how much it may turn away from the viewer, blade: a tape measure that shows its blade, scene: it works in a room of its own, see acts.ts. */
export const GOODS: Record<string, { w: number; h: number; depth: number; tone?: number; fit?: number; lean?: number; lit?: boolean; face?: number; blade?: boolean; scene?: boolean }> = {
  "0001": { w: 204, h: 1177, depth: 88, fit: 1.3, lean: -0.62, scene: true },
  "0254": { w: 957, h: 1008, depth: 86, fit: 0.9, lit: true, face: 0.15, scene: true },
  "0038": { w: 735, h: 690, depth: 110, fit: 0.76, blade: true, scene: true },
  "0304": { w: 1057, h: 443, depth: 62, lean: 0.18, scene: true },
  "0051": { w: 1039, h: 495, depth: 75, scene: true },
};
