/**
 * The first screen as a short film:
 * the hour before dawn, light runs over the solid gold mark and it flares,
 * the mark goes to its corner while the sun rises over the mountains and the villa;
 * then the door opens and the products come out in turn, never more than one at a time,
 * each one takes its place in a dim room, does its work, and the room lights up;
 * then it goes back into the house before the next one appears.
 * After the last one the mark and the slogan meet beside the house and stay there.
 */
import * as THREE from "three";
import { ACTS } from "./acts";
import { BLADE, makeBlade } from "./blade";
import { flashTexture, makeLogo } from "./gold";
import { GOODS } from "./goods";
import { loadItem } from "./item3d";
import { makeVilla } from "./villa";

export type HeroScene = { play: () => void; start: () => void; state: () => string; seek: (s: number) => void; setPaused: (p: boolean) => void; dispose: () => void };

type Layout = { logo: number; last: [x: number, y: number, size: number]; start: [number, number, number]; focus: [number, number, number]; macro: [from: [number, number, number], to: [number, number, number]]; focusSize: [w: number, h: number]; doorSize: number };

/** Product codes in the order of the close-up show. */
export const SHOW = ["0001", "0254", "0038", "0051", "0304"];

const WIDE: Layout = {
  logo: 0.82, // size in the corner
  last: [-0.44, 1.35, 1.12], // the last picture: across (-1 to 1), height, size; the house stays in view
  start: [0, 0.35, 5.2],
  focus: [1.35, 0.2, 5.4],
  macro: [
    [1.75, -0.4, 9.2],
    [1.35, 0.4, 9.5],
  ],
  focusSize: [4, 4],
  doorSize: 1, // of a product when it leaves the door
};
const TALL: Layout = {
  logo: 0.6,
  last: [0, 3.85, 0.94],
  start: [0, 1.2, 1.4],
  focus: [0, 0.62, 5],
  macro: [
    [0.25, -0.15, 8.2],
    [-0.2, 0.15, 8.7],
  ],
  focusSize: [3.05, 3],
  doorSize: 0.6,
};

const GLINT = 1.7; // the mark flares
const LEAVE = 2.6; // and goes to its corner, the sun rises
const SHOW_FROM = 4.4; // the first product comes out
const SHOW_STEP = 10.2;
// the show of one product, seconds after the door has let it out
const HIT = 0.85; // it brakes right in front of the viewer
const PLACE = [1.35, 2.5]; // it flies to its place in the room
const WORK = [2.7, 3.95]; // does its work, the light follows
const BACK = 5.7; // the finished room has been seen
const LAND = 6.55; // daylight comes back, the product is seen as a whole
const GO = 9; // home
const END = SHOW_FROM + SHOW.length * SHOW_STEP; // the show is over, the mark and the slogan meet beside the house
const CAM = 16;
const TURN = Math.PI * 2;
const DOOR_Z = -4;
const PLACE_Z = 2; // depth at which the goods stand in the room
const UP = new THREE.Vector3(0, 1, 0);

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const inOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
};

/** Rays that a crystal lamp throws on a ceiling. */
function raysTexture() {
  const S = 256;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const ctx = c.getContext("2d")!;
  const px = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const dx = (x + 0.5) / S - 0.5;
      const dy = (y + 0.5) / S - 0.5;
      const r = Math.hypot(dx, dy) * 2;
      const a = Math.atan2(dy, dx);
      const ray = Math.pow(0.5 + 0.5 * Math.sin(a * 22 + Math.sin(a * 5) * 1.4), 3) * (0.55 + 0.45 * Math.sin(a * 7 + 1));
      const fall = Math.max(0, 1 - r);
      const v = Math.min(1, fall * fall * (0.75 + 1.5 * ray * Math.min(1, r * 2)));
      const i = (y * S + x) * 4;
      px.data[i] = 255;
      px.data[i + 1] = 150 + 60 * v;
      px.data[i + 2] = 52 + 90 * v;
      px.data[i + 3] = 255 * v;
    }
  ctx.putImageData(px, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Jeweller's light: long warm strips with darkness between them, so gold gets deep contrast. */
function studio(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color("#0b0906");
  const box = (color: string, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  box("#fff4dd", 11, 1.3, 13, -6, 2, 8);
  box("#ffffff", 9, 0.8, 13, -2.2, 1, 10);
  box("#fff1d2", 8, 1.6, 13, 5.5, 2, 8);
  box("#ffe2ab", 2.2, 5, 7, 2, -4, 10);
  box("#fffaf0", 7, 11, 2.4, 0, 10, 4);
  box("#ffc46a", 6, 11, 2, 0, -10, 3);
  box("#ffd89a", 7, 2.5, 9, 10, 2, -3);
  box("#ffb95c", 5, 2.5, 10, -10, 0, -4);
  const gen = new THREE.PMREMGenerator(renderer);
  const env = gen.fromScene(s, 0.012).texture;
  gen.dispose();
  return env;
}

export async function createHero(canvas: HTMLCanvasElement, opts: { font: string; reduced: boolean; onFocus: (id: string | null) => void; onTold: () => void; onEnd: (over: boolean) => void }): Promise<HeroScene> {
  const box = canvas.parentElement!;
  const small = box.clientWidth < 768;
  const tall = small || box.clientWidth / box.clientHeight < 0.95;
  const L = tall ? TALL : WIDE;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping; // keeps the real colours of the goods
  renderer.toneMappingExposure = 1.05;

  const loader = new THREE.TextureLoader();
  // the film starts with the villa and the first product, the others come while it is running
  const [villa, first] = await Promise.all([makeVilla(loader, tall), loadItem(SHOW[0], loader)]);

  const scene = new THREE.Scene();
  const env = studio(renderer);
  scene.add(villa.mesh);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const key = new THREE.DirectionalLight("#fff7ec", 1.6);
  key.position.set(5, 7, 10);
  const rim = new THREE.DirectionalLight("#ffe3b8", 2.4);
  rim.position.set(3, -3, -6); // morning sun from behind
  const lamp = new THREE.PointLight("#fff2d0", 0, 0, 1.4); // runs in front of the mark
  scene.add(key, rim, lamp);

  const { group: logo, flashes } = makeLogo(opts.font, small);
  scene.add(logo);
  const flashMap = flashTexture();
  const stars = flashes.map((p, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashMap, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, toneMapped: false }));
    s.position.copy(p);
    s.renderOrder = 5;
    logo.add(s);
    return { s, at: i * 0.83, every: 5.2 + (i % 3) * 0.9 };
  });

  /* the products: only the one whose turn it is can be seen */
  const make = ({ mesh: obj, light }: Awaited<ReturnType<typeof loadItem>>, i: number) => {
    const box = new THREE.Box3().setFromObject(obj).getSize(new THREE.Vector3());
    obj.visible = false;
    scene.add(obj);
    const blade = GOODS[SHOW[i]].blade ? makeBlade(small) : null;
    if (blade) obj.add(blade.group);
    obj.traverse((o) => {
      const m = (o as THREE.Mesh).material;
      if (!(m instanceof THREE.MeshStandardMaterial) || m.metalness === 1) return;
      m.envMap = env;
      m.envMapIntensity = 0.2;
    });
    return {
      blade,
      id: SHOW[i],
      obj,
      light,
      scale: L.doorSize / Math.max(box.x, box.y),
      focusScale: Math.min(L.focusSize[0] / box.x, L.focusSize[1] / box.y) * (tall ? Math.min(1.08, GOODS[SHOW[i]].fit ?? 1) : (GOODS[SHOW[i]].fit ?? 1)),
      width: box.x,
      height: box.y,
      act: ACTS[SHOW[i]],
      place: new THREE.Vector3(), // where it stands in the room now, and its size and turn there
      placeScale: 1,
      placeTurn: new THREE.Quaternion(),
      photo: (obj.material as THREE.MeshPhysicalMaterial).map,
    };
  };
  const items = [make(first, 0)];
  const ready = SHOW.map(() => "wait" as "wait" | "yes" | "no");

  /* a ribbon of golden light flies around the product, behind it and in front of it */
  const ribbon = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 0.6, 200, 1, true),
    new THREE.ShaderMaterial({
      uniforms: { uHead: { value: 0 }, uPower: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader:
        "varying vec2 vUv; uniform float uHead,uPower; void main(){ float d=abs(vUv.y-.5)*2.; float behind=fract(uHead-vUv.x); float tail=exp(-behind*3.2)*smoothstep(0.,.035,behind); float w=mix(330.,110.,exp(-behind*14.)); float a=(exp(-d*d*w)+exp(-d*d*14.)*.3*smoothstep(1.,.6,d))*tail+exp(-d*d*900.)*.16; gl_FragColor=vec4(mix(vec3(1.,.66,.24),vec3(1.,.95,.8),exp(-behind*9.))*2.2,a*uPower); }",
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  ribbon.frustumCulled = false;
  scene.add(ribbon);
  // flat echoes of the photo right behind the flying product: the eye reads them as speed
  const echoes = Array.from({ length: 7 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.34 * (1 - i / 7), alphaTest: 0.01 }));
    m.visible = false;
    scene.add(m);
    return m;
  });
  const sparkle = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashMap, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, toneMapped: false }));
  sparkle.renderOrder = 6;
  scene.add(sparkle);
  const rays = new THREE.Sprite(new THREE.SpriteMaterial({ map: raysTexture(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
  scene.add(rays);
  const spot = new THREE.PointLight("#fffaf2", 0, 0, 1.6); // circles around the product like in a jeweller's window
  scene.add(spot);

  // gold and goods take different amounts of the studio light
  const golden: THREE.MeshStandardMaterial[] = [];
  scene.traverse((o) => {
    const m = (o as THREE.Mesh).material;
    if (!(m instanceof THREE.MeshStandardMaterial) || m.envMap) return;
    m.envMap = env;
    if (m.metalness === 1) golden.push(m);
    else m.envMapIntensity = 0.2;
  });

  let raf = 0;
  let still = opts.reduced;
  let gone = false;
  let sharp = 1; // less than 1 on devices that cannot draw the full size in time
  let pace = 16; // usual time between two frames
  let counted = 0;
  let late = 0; // how many of them came too late
  let paused = false;
  let started: number | null = null;
  let time = 0;
  let last = 0;
  let shown: string | null = null;
  let told = false;
  let ended = false;
  let wound = -1; // the product that seek has shown last
  let halfW = 1; // half of the visible width
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const corner = new THREE.Vector2(); // the mark rests in the upper left corner
  const doorway = new THREE.Vector3(); // where the goods come from
  const focus = new THREE.Vector3(...L.focus);
  const tmp = new THREE.Vector3();
  const way = new THREE.Vector3();
  const at = new THREE.Vector3();
  const macro = [new THREE.Vector3(...L.macro[0]), new THREE.Vector3(...L.macro[1])];
  const eul = new THREE.Euler();
  const turning = new THREE.Quaternion();

  /** Where one product is at a moment of its show. */
  const pose = (it: ReturnType<typeof make>, obj: THREE.Object3D, t: number) => {
    const fly = clamp01(t / HIT);
    const near = clamp01((t - HIT) / 2.6);
    const pull = inOut((t - BACK) / (LAND - BACK));
    const gone = clamp01((t - GO) / (SHOW_STEP - GO));
    const home = clamp01((gone - 0.22) / 0.78) ** 1.9;
    // straight at the viewer, a soft spring when it brakes, a slow glide past the lens, back to full view
    at.lerpVectors(macro[0], macro[1], near * near * (3 - 2 * near));
    if (t > HIT) at.z += 0.4 * Math.exp(-(t - HIT) * 3.2) * Math.sin((t - HIT) * 4);
    const there = inOut((t - PLACE[0]) / (PLACE[1] - PLACE[0])) * (1 - pull); // 1: stands in its place in the room
    at.lerp(focus, pull);
    if (it.blade) at.y += 0.42 * pull; // room for the blade under the case
    at.y += Math.sin((t - LAND) * 1.5) * 0.07 * pull;
    at.z += 1.1 * Math.sin(clamp01(gone / 0.45) * Math.PI); // takes a run before it flies home
    at.lerp(it.place, there);
    at.z += 0.9 * Math.sin(there * Math.PI); // in an arc, not in a straight line
    const c = t < HIT ? fly ** 1.25 : 1 - home;
    way.set(doorway.x * 0.7 + at.x * 0.3, at.y + 1.1, 3);
    obj.position.copy(doorway).multiplyScalar((1 - c) ** 2).addScaledVector(way, 2 * c * (1 - c)).addScaledVector(at, c * c);
    const face = GOODS[it.id].face ?? 1; // round things must look round
    const sway = (0.12 + 0.4 * Math.sin((t - BACK) * 1.25) * smooth(BACK, LAND + 0.5, t)) * face;
    const yaw = t < HIT ? -0.5 - TURN * (1 - fly) : t < BACK ? -0.5 + 0.62 * near : sway + TURN * pull + TURN * 1.5 * gone ** 2;
    const lean = GOODS[it.id].lean ?? 0;
    const pitch = t < HIT ? 0.7 * (1 - fly) + 0.16 : (0.16 - 0.3 * near + 0.24 * pull + 0.1 * Math.sin((t - LAND) * 1.1) * pull) * (1 - (1 - face) * pull);
    const roll = lean + (t < HIT ? 0.9 * (1 - fly) + 0.2 : 0.2 * (1 - pull)) + 0.5 * home;
    obj.quaternion.setFromEuler(eul.set(pitch, yaw, roll, "XZY"));
    if (there > 0) obj.quaternion.slerp(it.placeTurn, there);
    const k = there > 0 ? it.focusScale * (it.placeScale / it.focusScale) ** there : it.scale + (it.focusScale - it.scale) * smooth(0, 0.55, c);
    return k * smooth(0, 0.04, c);
  };

  /** A point that is seen at the same spot of the screen as out, at the depth z. */
  const under = (out: THREE.Vector3, z: number) => {
    out.unproject(camera).sub(camera.position);
    return out.multiplyScalar((z - camera.position.z) / out.z).add(camera.position);
  };
  /** Finds the place of a product in the room and moves the light. */
  const work = (it: ReturnType<typeof make>, t: number) => {
    const spot = tall ? it.act.tall : it.act.wide;
    const [W, H] = tall ? [864, 1536] : [1536, 864];
    const e = smooth(WORK[0], WORK[1], t);
    const to = spot.to ?? spot.at;
    const x = spot.at[0] + (to[0] - spot.at[0]) * e;
    const y = spot.at[1] + (to[1] - spot.at[1]) * e;
    under(villa.spot(x / W, y / H, it.place), PLACE_Z);
    // it stands parallel to the screen like the picture, so its far end stays in place when the mouse moves the camera
    camera.getWorldDirection(way);
    villa.spot((x + 100) / W, y / H, tmp).unproject(camera).sub(camera.position);
    tmp.multiplyScalar(at.subVectors(it.place, camera.position).dot(way) / tmp.dot(way)).add(camera.position);
    it.placeScale = (tmp.distanceTo(it.place) * spot.size) / 100 / Math.max(it.width, it.height);
    const [pitch, yaw, roll] = it.act.turn;
    // presses on for a moment when it touches the place
    const press = Math.exp(-(((t - PLACE[1] - 0.08) / 0.12) ** 2));
    it.placeScale *= 1 - 0.05 * press;
    it.placeTurn.setFromEuler(eul.set(pitch + (it.act.tilt ?? 0) * e, yaw, roll + (spot.roll ?? 0), "XYZ")).premultiply(camera.quaternion);
    tmp.set(it.act.hold[0] * it.width, it.act.hold[1] * it.height, 0).applyQuaternion(it.placeTurn).multiplyScalar(it.placeScale);
    it.place.sub(tmp);
    if (it.act.spin) it.placeTurn.multiply(turning.setFromAxisAngle(UP, TURN * it.act.spin * smooth(PLACE[1] - 0.1, WORK[1] - 0.2, t)));
    // front of the light in heights of the picture
    let front: number;
    if (it.act.light === "around") front = t < WORK[0] + 0.25 ? -9 : 2.3 * smooth(WORK[0] + 0.25, WORK[1] + 0.9, t);
    else {
            const path = spot.blade ? (spot.blade * BLADE * spot.size) / Math.max(it.width, it.height) / H : it.act.light === "right" ? (to[0] - spot.at[0]) / H : (to[1] - spot.at[1]) / H;
      front = t < PLACE[1] - 0.3 ? -9 : -0.75 * (1 - smooth(PLACE[1] - 0.3, WORK[0] + 0.1, t)) + path * e + (it.act.light === "down" ? 0.02 : 0.1) + 1.6 * smooth(WORK[1] - 0.2, WORK[1] + 0.9, t);
    }
    villa.light([spot.at[0] / W, spot.at[1] / H], it.act.light, front);
  };

  const frame = (s: number) => {
    const over = s >= END;
    const slot = Math.min(SHOW.length - 1, Math.floor((s - SHOW_FROM) / SHOW_STEP));
    const local = Math.min(SHOW_STEP, s - SHOW_FROM - slot * SHOW_STEP);
    const last = inOut((s - END - 0.1) / 1.9); // they meet
    const close = s < SHOW_FROM ? 0 : smooth(0.2, HIT, local) * (1 - smooth(GO, SHOW_STEP - 0.2, local));
    const studio = s < SHOW_FROM ? 0 : smooth(HIT - 0.25, HIT + 0.12, local) * (1 - smooth(LAND - 0.35, LAND, local));
    const active = s < SHOW_FROM || over ? null : SHOW[slot];
    const on = smooth(GLINT - 0.15, GLINT + 0.8, s);
    const lights = smooth(LEAVE - 0.1, LEAVE + 2, s); // the sun rises when the mark has left it

    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    // the door opens for every product
    const open = s < SHOW_FROM ? smooth(SHOW_FROM - 0.8, SHOW_FROM, s) : 1 - smooth(1.3, 2, local) * (1 - smooth(SHOW_STEP - 1.4, SHOW_STEP - 0.8, local));
    villa.calm(last);
    const shut = 1 - smooth(END + 0.2, END + 1.4, s); // for the last time
    villa.set(time, 1 - 0.35 * smooth(0, 0.9, s) - 0.35 * on - 0.3 * lights, lights, close, mouse.x, mouse.y, 1.16 - 0.1 * smooth(0, 6, s) + Math.sin(time * 0.11) * 0.012 + 0.03 * close, open * shut, s < SHOW_FROM ? s - SHOW_FROM + 0.8 : slot === 0 ? local + 0.8 : local < SHOW_STEP - 1.4 ? local + 1.4 : local - SHOW_STEP + 1.4);

    // gold: a narrow gleam at first, then the full light of the studio, which keeps turning
    const shine = 0.45 + 1.15 * smooth(0.1, GLINT, s);
    const around = 1.9 * (1 - smooth(0, 3.4, s)) + Math.sin(time * 0.42) * 0.55;
    for (const m of golden) {
      m.envMapIntensity = shine;
      m.envMapRotation.set(Math.sin(time * 0.31) * 0.12, around, 0);
    }
    key.intensity = 1.5 * on;
    rim.intensity = 2.4 * on;

    const home = inOut((s - LEAVE + 0.35) / 1.7);
    const pop = Math.exp(-Math.max(0, s - GLINT) * 5) * (s > GLINT ? 1 : 0);
    tmp.set(L.start[0], L.start[1], L.start[2] - 1.2 * (1 - smooth(0, 1.2, s)));
    logo.position.set(tmp.x + (corner.x - tmp.x) * home, tmp.y + (corner.y - tmp.y) * home + Math.sin(time * 0.7) * 0.03, tmp.z * (1 - home) + pop * 0.7);
    logo.position.lerp(tmp.set(L.last[0] * halfW, L.last[1] + Math.sin(time * 0.7) * 0.03, 0), last);
    if (!tall) logo.position.z += 0.8 * Math.sin(last * Math.PI);
    const flare = Math.exp(-Math.max(0, s - END - 2) * 2.2) * smooth(END + 1.7, END + 2, s); // the gold flares when it arrives
    logo.scale.setScalar(1 + (L.logo - 1) * home + (L.last[2] - L.logo) * last);
    logo.rotation.set(-0.05 + mouse.y * 0.1, -0.55 * (1 - smooth(0, 1.5, s)) + Math.sin(time * 0.5) * (0.2 - 0.13 * home) + mouse.x * 0.08, 0);
    const run = ((time * 0.24) % 1) * 9 - 4.5;
    lamp.position.set(logo.position.x + run, logo.position.y + 0.9, logo.position.z + 1.6);
    lamp.intensity = 14;
    for (const { s: star, at, every } of stars) {
      const t = ((time + at * 1.7) % every) / 0.75;
      const a = (t < 1 ? Math.sin(t * Math.PI) ** 2 : 0) * (0.35 + 0.65 * on) * (1 - 0.7 * close) + pop * 0.8 + flare * 0.7;
      star.scale.setScalar(0.25 + a * 1.25);
      star.material.opacity = a;
      star.material.rotation = t * 0.35;
    }

    const shock = over ? s - END - 2 < 0 ? 9 : s - END - 2 : s < SHOW_FROM || local < HIT ? 9 : local < LAND ? local - HIT : local - LAND;
    const sink = local < LAND ? 0.05 * shock * 4 * Math.exp(1 - shock * 4) : 0; // the picture gives way a little, no trembling
    camera.position.set(mouse.x * 0.9 + Math.sin(time * 0.26) * 0.3, -mouse.y * 0.5 + sink, CAM - 0.8 * smooth(GLINT, LEAVE, s) * (1 - home));
    camera.lookAt(mouse.x * 0.15, 0, 0);
    camera.updateMatrixWorld();
    under(villa.door(doorway), DOOR_Z);

    // one product at a time
    const room = active && GOODS[active].scene ? smooth(HIT + 0.1, HIT + 1.2, local) * (1 - smooth(LAND - 0.4, LAND, local)) : 0;
    villa.room(active ?? "", room);
    const burst = Math.exp(-(((local - LAND) / 0.17) ** 2));
    ribbon.visible = sparkle.visible = rays.visible = false;
    for (const e of echoes) e.visible = false;
    spot.intensity = 0;
    way.copy(focus);
    for (const it of items) {
      it.obj.visible = it.id === active;
      if (!it.obj.visible) continue;
      work(it, local);
      const fast = local < HIT + 0.12 || local > GO + 0.3;
      echoes.forEach((e, i) => {
        const t = local - (i + 1) * 0.022;
        e.visible = fast && t > 0.02;
        if (!e.visible) return;
        const k = pose(it, e, t);
        e.scale.set(k * it.width, k * it.height, 1);
        if (e.material.map !== it.photo) {
          e.material.map = it.photo;
          e.material.needsUpdate = true;
        }
      });
      it.obj.scale.setScalar(Math.max(0.0001, pose(it, it.obj, local)));
      it.light.dark.value = studio * (1 - 0.8 * room) * (1 - smooth(PLACE[0], PLACE[1], local));
      it.light.glow.value = close * (1 + 1.6 * studio);
      if (GOODS[it.id].lit) {
        // dark crystal first, then the lamp is switched on
        const lit = smooth(WORK[0], WORK[0] + 0.5, local); // first it sits in the ceiling, then it is switched on
        it.light.lit.value = lit;
        it.light.dark.value = studio * (1 - 0.92 * lit);
        it.light.glow.value *= 1 - 0.55 * lit;
        rays.visible = lit > 0;
        rays.position.copy(it.obj.position);
        rays.position.z -= 0.6;
        const size = it.obj.scale.x * it.width * (1.75 + 0.35 * lit + Math.sin(local * 1.7) * 0.04);
        rays.scale.set(size, size, 1);
        rays.material.opacity = lit * (0.3 + 0.6 * studio) * (1 - smooth(GO, GO + 0.6, local));
      }
      it.light.gleam.value = local < BACK + 0.3 ? 0.05 + 1.3 * clamp01((local - HIT) / 2.2) : -0.5 + 2.4 * smooth(LAND, LAND + 1.3, local);

      const r = Math.min(Math.max(it.width, it.height * 0.45) * it.focusScale * 0.64, tall ? 1.72 : 2.7);
      // the blade shoots out as the case stops turning and snaps back before it flies home
      if (it.blade) {
        const t = clamp01((local - LAND + 0.2) / 1.5);
        const spot = tall ? it.act.tall : it.act.wide;
        const measured = smooth(WORK[0], WORK[1], local) * (1 - clamp01((local - BACK + 0.55) / 0.45) ** 2);
        if (local < BACK) it.blade.set((spot.blade ?? 0) * measured, 0);
        else it.blade.set((1 - (1 - t) ** 3) * (1 - clamp01((local - GO + 0.6) / 0.45) ** 2));
      }
      ribbon.visible = !it.blade && local > LAND - 0.2;
      ribbon.position.copy(it.obj.position);
      ribbon.rotation.set(0.34 + Math.sin(local * 0.9) * 0.08, 0, -0.35 + 0.07 * local, "ZXY");
      ribbon.scale.set(r, 1, r);
      ribbon.material.uniforms.uHead.value = local * 0.4 + 1.2 * (1 - Math.exp(-Math.max(0, local - LAND) * 2.5));
      ribbon.material.uniforms.uPower.value = smooth(LAND - 0.15, LAND + 0.2, local) * (1 - smooth(GO - 0.5, GO, local));
      const turn = local * 1.9;
      spot.position.set(it.obj.position.x + Math.cos(turn) * 3, it.obj.position.y + 1.3, it.obj.position.z + 2.2 + Math.sin(turn) * 0.8);
      spot.intensity = (5 + 14 * burst) * close * (1 - studio);
      sparkle.visible = true;
      sparkle.position.set(focus.x + r * 0.55, focus.y + it.focusScale * it.height * 0.28, focus.z + 1.2);
      sparkle.scale.setScalar(0.3 + burst * 3);
      sparkle.material.opacity = burst;
      sparkle.material.rotation = local * 0.5;
      way.copy(it.obj.position);
    }
    if (over) way.copy(logo.position);
    way.project(camera);
    villa.fx(way.x / 2 + 0.5, way.y / 2 + 0.5, over ? 0 : studio, shock, over ? shut : s < SHOW_FROM ? open : Math.max(Math.exp(-local * 1.6) * (1 - studio), smooth(GO, SHOW_STEP, local)));
    const name = active && local > LAND - 0.1 && local < GO + 0.2 ? active : null;
    if (name !== shown) {
      shown = name;
      opts.onFocus(name);
    }

    if (!told && s > LEAVE + 0.9 && (still || started !== null)) {
      told = true;
      opts.onTold(); // now the words may appear
    }

    if (over !== ended) {
      ended = over;
      opts.onEnd(over); // the words go there too
    }

    renderer.render(scene, camera);
  };

  const REST = SHOW_FROM + LAND + 0.8; // the still picture for people who ask for less motion
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 10 && now >= last) return; // 120 and 144 Hz screens get every second frame: the eye sees no difference, the graphics chip rests
    const took = Math.min(250, Math.max(0, now - last)); // a frame may be stamped before `last`
    last = now;
    pace += (took - pace) * 0.08;
    // a single late frame must not make the picture jump, a slow device must not turn the film into slow motion
    time += Math.min(pace > 40 ? 250 : 50, took) / 1000;
    if (took > 40) late++;
    if (++counted === 30) {
      // most of the frames, not a few stops while something loads
      if (late > 20 && sharp > 0.35) {
        sharp *= 0.72;
        resize();
      }
      counted = late = 0;
    }
    if (started !== null) {
      // the next product is still on its way: the open door waits for it; one that cannot come is left out
      const i = Math.floor((time - started - SHOW_FROM) / SHOW_STEP);
      if (i >= 0 && ready[i] === "wait") started = time - SHOW_FROM - i * SHOW_STEP;
      if (ready[i] === "no") started -= SHOW_STEP;
    }
    frame(started === null ? 0 : time - started);
  };
  let onScreen = true;
  const sync = () => {
    cancelAnimationFrame(raf);
    if (still || paused || !onScreen || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const px = Math.min(window.devicePixelRatio, small ? 2 : 1.75) * sharp;
    renderer.setPixelRatio(px);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // the whole composition stays in view on every screen
    const visH = tall ? Math.max(5.2 / camera.aspect, 10.4) : Math.max(15.2 / camera.aspect, 8);
    camera.fov = (2 * Math.atan(visH / 2 / CAM) * 180) / Math.PI;
    camera.updateProjectionMatrix();
    halfW = (visH * camera.aspect) / 2;
    corner.set(-halfW + halfW * (tall ? 0.09 : 0.1) + 2 * L.logo, visH / 2 - (tall ? 0.32 : 0.5) - L.logo);
    villa.resize(camera.aspect);
    if (still || paused) frame(still ? REST : started === null ? 0 : time - started);
  };
  const move = (e: PointerEvent) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting; // several may be queued, only the last one is current
    sync();
  });
  io.observe(canvas);
  window.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("visibilitychange", sync);
  resize();
  const enough = () => new Promise((r) => setTimeout(r, 4000)); // some phones never report that a shader is ready
  await Promise.race([renderer.compileAsync(scene, camera), enough()]);
  // the product is drawn once, so that its texture is ready before the show starts
  if (!still) frame(SHOW_FROM + 0.5 * SHOW_STEP);
  frame(still ? REST : 0);
  sync();
  void (async () => {
    for (let i = 0; i < SHOW.length && !gone; i++) {
      const room = villa.loadRoom(SHOW[i], (t) => gone || renderer.initTexture(t));
      try {
        if (i) {
          const it = make(await loadItem(SHOW[i], loader), i);
          if (gone) return;
          if (it.photo) renderer.initTexture(it.photo);
          await Promise.race([renderer.compileAsync(it.obj, camera, scene), enough()]);
          items.push(it);
        }
        await room;
        ready[i] = "yes";
      } catch (e) {
        console.error("no product", SHOW[i], e);
        ready[i] = "no";
      }
    }
  })();

  return {
    play: () => {
      started = time;
    },
    // someone who asked for less motion wants to see the film after all
    start: () => {
      still = false;
      started = time;
      sync();
    },
    state: () => `${Math.round(1000 / pace)} fps, x${renderer.getPixelRatio().toFixed(2)}, ${started === null ? "-" : (time - started).toFixed(1)} s, ${ready.join(" ")}`,
    // shows one moment of the film and stops there, for checks
    seek: (s) => {
      paused = true;
      sync();
      time = s;
      started = 0;
      const turn = Math.floor((s - SHOW_FROM) / SHOW_STEP);
      const from = SHOW_FROM + turn * SHOW_STEP;
      // after a jump the room has to come in from the dark first
      if (turn >= 0 && turn !== wound) for (const t of [from + 0.3, from + HIT + 0.2]) if (t < s) frame(t);
      wound = turn;
      frame(s);
    },
    setPaused: (p) => {
      paused = p;
      sync();
    },
    dispose: () => {
      gone = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        for (const mat of m.material ? [m.material].flat() : []) {
          for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
          mat.dispose();
        }
      });
      env.dispose();
      renderer.dispose();
    },
  };
}
