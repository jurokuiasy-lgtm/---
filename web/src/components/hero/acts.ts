/**
 * What every product does in the room. The room is dim at first; the product takes its place,
 * does its work in one move, and the light follows it.
 * Points are pixels of the room picture: 1536 × 864 on wide screens, 864 × 1536 on tall ones.
 */
type Point = [x: number, y: number];
type Spot = {
  at: Point; // where the product works
  to?: Point; // the end of its stroke
  size: number; // of its longer side
  blade?: number; // how much of the tape measure comes out
  roll?: number; // follows the perspective of the picture
};
export type Act = {
  hold: Point; // the part of the product that touches the place, from -0.5 to 0.5, y up
  turn: [pitch: number, yaw: number, roll: number];
  spin?: number; // turns around its long axis while it works
  tilt?: number; // the hand leans it a little during the stroke
  light: "around" | "right" | "down"; // how the light goes through the room
  wide: Spot;
  tall: Spot;
};

export const ACTS: Record<string, Act> = {
  // the screwdriver fixes the kitchen front
  "0001": { hold: [0, 0.49], turn: [0.12, 0.1, 0.62], spin: 3, light: "around", wide: { at: [823, 236], size: 430 }, tall: { at: [428, 440], size: 500 } },
  // the lamp goes into the ceiling and is switched on; low enough for flat laptop screens, which cut off the top of the picture
  "0254": { hold: [0, 0], turn: [1.22, 0, 0], light: "around", wide: { at: [660, 163], size: 164 }, tall: { at: [500, 322], size: 215 } },
  // the tape measures the front of the cot: from the outer edge of the left post (477) to that of the right one (940)
  "0038": { hold: [0.449, -0.443], turn: [0, 0, 0], light: "right", wide: { at: [477, 546], size: 160, blade: 0.612, roll: 0.06 }, tall: { at: [232, 1035], size: 145, blade: 0.72 } },
  // one stroke over the wall
  "0051": { hold: [0, 0], turn: [0.1, -0.12, 0.05], light: "right", wide: { at: [270, 385], to: [850, 270], size: 400 }, tall: { at: [190, 600], to: [560, 570], size: 380 } },
  // the fold of the blade sits on the edge, one wing on each wall, the handle leads the stroke down
  "0304": { hold: [-0.3, 0.09], turn: [-0.3, 0, -1.386], tilt: 0.2, light: "down", wide: { at: [970, 95], to: [970, 455], size: 430 }, tall: { at: [577, 270], to: [577, 740], size: 400 } },
};
