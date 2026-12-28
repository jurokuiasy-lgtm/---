/** The steel blade of a tape measure: it shoots out of the case, winds around it once and snaps back. */
import * as THREE from "three";
import { canvasTexture } from "./draw";

const CM = 0.327; // one centimetre in the units of the case
const WIDTH = 1.9 * CM;
const LONG = 35; // centimetres outside the case
export const BLADE = LONG * CM; // the same in the units of the case
const STEPS = 220;
const RADIUS = 1.58;
const MOUTH = new THREE.Vector3(1.1, -1.02, 0);

/** Yellow blade with millimetres and centimetres, zero on the left. */
function scale(small: boolean) {
  const w = small ? 2048 : 4096;
  const cm = w / LONG;
  const h = Math.round(cm * 1.9);
  return canvasTexture(w, h, (c) => {
    c.fillStyle = "#ffd21f";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#17130a";
    for (let mm = 0; mm < LONG * 10; mm++) {
      const len = mm % 10 === 0 ? 0.52 : mm % 5 === 0 ? 0.36 : 0.24;
      const x = (mm * cm) / 10;
      const thick = cm * (mm % 10 === 0 ? 0.045 : 0.028);
      c.fillRect(x - thick / 2, 0, thick, h * len * 0.62);
      c.fillRect(x - thick / 2, h * (1 - len * 0.34), thick, h * len * 0.34);
    }
    c.textAlign = "right";
    c.font = `800 ${cm * 0.74}px Arial, sans-serif`;
    for (let i = 1; i < LONG; i++) {
      c.fillStyle = i % 10 === 0 ? "#c8161d" : "#17130a";
      c.fillText(String(i), i * cm - cm * 0.07, h * 0.74);
    }
  });
}

const ease = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

/** share: 0 — inside the case, 1 — fully drawn; bend: 1 — winds around the case, 0 — straight like a ruler */
export function makeBlade(small: boolean) {
  const group = new THREE.Group();
  const rows = 5;
  const count = (STEPS + 1) * rows;
  const pos = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const nor = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const uv = new THREE.BufferAttribute(new Float32Array(count * 2), 2).setUsage(THREE.DynamicDrawUsage);
  const idx: number[] = [];
  for (let i = 0; i < STEPS; i++)
    for (let r = 0; r < rows - 1; r++) {
      const a = i * rows + r;
      const b = a + rows;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", pos);
  geo.setAttribute("normal", nor);
  geo.setAttribute("uv", uv);
  geo.setIndex(idx);
  const map = scale(small);
  map.anisotropy = 16;
  const steel = { roughness: 0.32, metalness: 0.15 };
  const face = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ ...steel, map, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 0.3 }));
  const back = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ ...steel, color: "#e9b913", emissive: "#e9b913", emissiveIntensity: 0.16, side: THREE.BackSide }));
  const hook = new THREE.Mesh(new THREE.BoxGeometry(0.035, WIDTH * 0.94, 0.12), new THREE.MeshStandardMaterial({ color: "#f1f3f5", roughness: 0.22, metalness: 0.25, emissive: "#c9ced4", emissiveIntensity: 0.3 }));
  face.frustumCulled = back.frustumCulled = false;
  group.add(face, back, hook);

  // straight out of the mouth, then once around the case: under it in front, up behind it, over the right shoulder
  const path = (u: number, to: THREE.Vector3, bend: number) => {
    const turn = Math.max(0, u - 0.3) / RADIUS * bend;
    const w = ease(0, 1.5, u) * bend;
    const y = MOUTH.y - 0.1 * ease(0, 1.3, turn) + 2.45 * ease(1.7, 6.6, turn);
    return to.set((MOUTH.x + u) * (1 - w) + Math.cos(turn) * RADIUS * w, y, Math.sin(turn) * RADIUS * w);
  };
  const p = new THREE.Vector3();
  const q = new THREE.Vector3();
  const along = new THREE.Vector3();
  const wide = new THREE.Vector3();
  const out = new THREE.Vector3();
  const basis = new THREE.Matrix4();

  const set = (share: number, bend = 1) => {
    group.visible = share > 0.004;
    if (!group.visible) return;
    const len = LONG * CM * share;
    const ruler = bend === 0; // the scale looks at the viewer and starts at the case
    for (let i = 0; i <= STEPS; i++) {
      const u = (len * i) / STEPS;
      path(u, p, bend);
      path(u + 0.02, q, bend);
      along.subVectors(q, p).normalize();
      const up = ease(0.05, 1.3, u); // it leaves the case lying flat and turns its scale to the viewer
      wide.set(0, ruler ? -up : up, 1 - up);
      wide.addScaledVector(along, -wide.dot(along)).normalize();
      out.crossVectors(wide, along);
      for (let r = 0; r < rows; r++) {
        const k = r / (rows - 1) - 0.5;
        const n = i * rows + r;
        const hollow = 0.05 * (4 * k * k - 1); // the blade is slightly curved across
        pos.setXYZ(n, p.x + wide.x * k * WIDTH + out.x * hollow, p.y + wide.y * k * WIDTH + out.y * hollow, p.z + wide.z * k * WIDTH + out.z * hollow);
        nor.setXYZ(n, out.x - wide.x * k * 0.7, out.y - wide.y * k * 0.7, out.z - wide.z * k * 0.7);
        if (ruler) uv.setXY(n, u / (LONG * CM), 0.5 - k);
        else uv.setXY(n, (len - u) / (LONG * CM), k + 0.5);
      }
    }
    pos.needsUpdate = nor.needsUpdate = uv.needsUpdate = true;
    hook.position.copy(p).addScaledVector(out, -0.06);
    hook.quaternion.setFromRotationMatrix(basis.makeBasis(along, wide, out.crossVectors(along, wide)));
  };
  set(0);
  return { group, set };
}
