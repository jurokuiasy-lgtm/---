/** Everything made of solid gold: the mark with the company name, screws, nuts and bricks. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeVertices, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MARK_H, MARK_K, MARK_STRIPES, MARK_W, SLOGAN } from "./brand";
import { canvasTexture } from "./draw";

export const goldMetal = (roughness = 0.17) => new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(1, 0.72, 0.3), metalness: 1, roughness });

/** The brand paths use only absolute M, L, H, V and Z. */
function outline(d: string, k: number) {
  const out: THREE.Vector2[] = [];
  const tokens = d.match(/[A-Z]|-?[\d.]+/g) ?? [];
  let x = 0;
  let y = 0;
  let cmd = "L";
  for (let i = 0; i < tokens.length; i++) {
    if (/[A-Z]/.test(tokens[i])) {
      cmd = tokens[i];
      continue;
    }
    if (cmd === "V") y = Number(tokens[i]);
    else {
      x = Number(tokens[i]);
      if (cmd !== "H") y = Number(tokens[++i]);
    }
    out.push(new THREE.Vector2((x - MARK_W / 2) * k, (MARK_H / 2 - y) * k));
  }
  return out;
}

/** Flat faces mirror a single point of the studio; a slight curve of the normals lets light flow across them. */
function curve(geo: THREE.BufferGeometry, kx: number, ky: number) {
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    if (n.getZ(i) < 0.9) continue;
    v.set(n.getX(i) + p.getX(i) * kx, n.getY(i) + p.getY(i) * ky, n.getZ(i)).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
}

/** «КӨРКӨМ ЧАТЫР» in the letter shapes of the business card: capitals 100 tall, the line 970 long. */
function drawName(c: CanvasRenderingContext2D) {
  const T = 23;
  const line = (width: number, ...pts: number[]) => {
    c.lineWidth = width;
    c.beginPath();
    for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.stroke();
  };
  const bowl = (top: number, right: number, bottom: number, r: number) => {
    c.lineWidth = T;
    c.beginPath();
    c.moveTo(11.5, top);
    c.arcTo(right, top, right, bottom, r);
    c.arcTo(right, bottom, 11.5, bottom, r);
    c.lineTo(11.5, bottom);
    c.stroke();
  };
  const shape = (...outlines: number[][]) => {
    c.beginPath();
    for (const o of outlines) {
      c.moveTo(o[0], o[1]);
      for (let i = 2; i < o.length; i += 2) c.lineTo(o[i], o[i + 1]);
      c.closePath();
    }
    c.fill("evenodd");
  };
  const K = () => {
    line(T, 11.5, 0, 11.5, 100);
    line(T, 17, 63, 64, -8);
    line(T, 30, 40, 65, 108);
  };
  const O = () => {
    c.lineWidth = T;
    c.beginPath();
    // the same as roundRect, which older phones do not know
    c.moveTo(38.5, 11.5);
    c.arcTo(65.5, 11.5, 65.5, 88.5, 23);
    c.arcTo(65.5, 88.5, 11.5, 88.5, 23);
    c.arcTo(11.5, 88.5, 11.5, 11.5, 23);
    c.arcTo(11.5, 11.5, 65.5, 11.5, 23);
    c.closePath();
    c.stroke();
    line(16, 12, 50, 65, 50);
  };
  const R = () => {
    line(T, 11.5, 0, 11.5, 100);
    bowl(11.5, 57, 57, 19);
  };
  const M = () => shape([0, 0, 22, 0, 43.5, 43, 65, 0, 87, 0, 87, 100, 65, 100, 65, 38, 50.5, 69, 36.5, 69, 22, 38, 22, 100, 0, 100]);
  const Ch = () => {
    line(T, 57.5, 0, 57.5, 100);
    c.beginPath();
    c.moveTo(11.5, 0);
    c.arcTo(11.5, 55, 57, 55, 19);
    c.lineTo(57, 55);
    c.stroke();
  };
  const A = () => shape([0, 100, 29, 0, 52, 0, 81, 100, 57, 100, 52.4, 84, 28.6, 84, 24, 100], [33.4, 67, 47.6, 67, 40.5, 33]);
  const Te = () => {
    line(22, 0, 11, 70, 11);
    line(T, 35, 0, 35, 100);
  };
  const Y = () => {
    line(T, 11.5, 0, 11.5, 100);
    bowl(47, 50, 88.5, 17);
    line(T, 81, 0, 81, 100);
  };
  const row: [number, () => void][] = [[0, K], [80, O], [170, R], [247, K], [327, O], [417, M], [551, Ch], [636, A], [717, Te], [798, Y], [901.5, R]];
  for (const [x, letter] of row) {
    c.save();
    c.translate(x, 0);
    c.beginPath();
    c.rect(-5, 0, 110, 100);
    c.clip();
    letter();
    c.restore();
  }
}

/** Mark, name and slogan, 4 units wide, in the proportions of the business card. Returns points where the gold flashes. */
export function makeLogo(font: string, small: boolean) {
  const group = new THREE.Group();
  const gold = goldMetal();
  const NAME = 4; // width of the name; everything else is measured from it
  const k = (NAME * 0.64) / MARK_W;
  for (const d of [MARK_K, ...MARK_STRIPES]) {
    const raw = new THREE.ExtrudeGeometry(new THREE.Shape(outline(d, k)), { depth: 0.15, bevelEnabled: true, bevelSize: 0.022, bevelThickness: 0.03, bevelOffset: -0.022, bevelSegments: 5 });
    raw.translate(0, 0.51, -0.075);
    raw.deleteAttribute("uv");
    raw.deleteAttribute("normal");
    const geo = toCreasedNormals(mergeVertices(raw, 1e-4), 0.5);
    curve(geo, 0.4, 0.68);
    group.add(new THREE.Mesh(geo, gold));
  }
  // the name: smooth-edged letters of even gold on a thin dark side, so it stays sharp at any size
  const w = small ? 1536 : 2048;
  const h = w / 8;
  const letters = canvasTexture(w, h, (ctx) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = "#fff";
    ctx.miterLimit = 20;
    const scale = (w * 0.97) / 971;
    ctx.translate(w * 0.015, h / 2 - 50 * scale);
    ctx.scale(scale, scale);
    drawName(ctx);
  }, false);
  letters.anisotropy = 16;
  const plate = new THREE.PlaneGeometry(NAME / 0.97, NAME / 0.97 / 8);
  const sides = 4;
  for (let i = 0; i <= sides; i++) {
    const front = i === sides;
    const m = new THREE.ShaderMaterial({
      uniforms: { uText: { value: letters }, uTime: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: front
        ? `varying vec2 vUv; uniform sampler2D uText; uniform float uTime;
           void main(){
             float a=texture2D(uText,vUv).r; if(a<.01) discard;
             float y=clamp((vUv.y-.1)/.8,0.,1.); // from the foot of the letters to their top
             vec3 c=mix(vec3(.80,.50,.14),vec3(1.,.80,.40),smoothstep(0.,.55,y));
             c=mix(c,vec3(1.,.93,.70),smoothstep(.5,1.,y));
             float d=fract(uTime*.17)*2.2-.6-vUv.x-vUv.y*.05;
             c+=vec3(.35,.32,.24)*exp(-d*d*180.);
             gl_FragColor=vec4(c,a);
           }`
        : "varying vec2 vUv; uniform sampler2D uText; void main(){ float a=texture2D(uText,vUv).r; if(a<.01) discard; gl_FragColor=vec4(.30,.17,.03,a); }",
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    const p = new THREE.Mesh(plate, m);
    p.position.set(0, -0.445, 0.01 + i * 0.013);
    p.renderOrder = 1 + i * 0.1;
    if (front) p.onBeforeRender = () => void (m.uniforms.uTime.value = performance.now() / 1000);
    group.add(p);
  }
  const lines = [-1, 1].map((side) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(NAME * 0.46, 0.016, 0.02, 2, 0.007), gold);
    m.position.set(side * NAME * 0.27, -0.8, 0.03);
    return m;
  });
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065), new THREE.MeshBasicMaterial({ color: "#ecc06a", toneMapped: false }));
  gem.position.set(0, -0.8, 0.03);
  const slogan = new THREE.Mesh(
    new THREE.PlaneGeometry(NAME / 0.97, NAME / 0.97 / 12),
    new THREE.MeshBasicMaterial({
      map: canvasTexture(w, Math.round(w / 12), (ctx) => {
        const text = SLOGAN.toUpperCase();
        ctx.fillStyle = "#f8dfa6";
        ctx.font = `600 100px ${font}`;
        ctx.letterSpacing = "11px";
        const size = (100 * w * 0.97) / (ctx.measureText(text).width - 11);
        ctx.font = `600 ${size}px ${font}`;
        ctx.letterSpacing = `${size * 0.11}px`;
        ctx.fillText(text, w * 0.015, w / 24 + size * 0.36);
      }),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  slogan.position.set(0, -1.03, 0.03);
  group.add(...lines, gem, slogan);
  const flashes = [
    [118, 46],
    [139, 0],
    [231, 150],
    [278, 0],
    [371, 150],
    [185, 0],
  ].map(([x, y]) => new THREE.Vector3((x - MARK_W / 2) * k, (MARK_H / 2 - y) * k + 0.51, 0.13));
  flashes.push(new THREE.Vector3(-1.95, -0.27, 0.1), new THREE.Vector3(1.95, -0.62, 0.1));
  return { group, flashes };
}

/** Four-pointed flash of light on polished metal. */
export function flashTexture() {
  return canvasTexture(256, 256, (ctx, w) => {
    const c = w / 2;
    const glow = ctx.createRadialGradient(c, c, 0, c, c, c * 0.45);
    glow.addColorStop(0, "rgba(255,248,226,1)");
    glow.addColorStop(0.16, "rgba(255,226,160,.6)");
    glow.addColorStop(1, "rgba(255,190,90,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, w);
    ctx.globalCompositeOperation = "lighter";
    for (const [len, thick] of [
      [c, c * 0.035],
      [c * 0.8, c * 0.03],
    ]) {
      const ray = ctx.createRadialGradient(0, 0, 0, 0, 0, len);
      ray.addColorStop(0, "rgba(255,250,235,1)");
      ray.addColorStop(1, "rgba(255,214,140,0)");
      ctx.save();
      ctx.translate(c, c);
      if (len < c) ctx.rotate(Math.PI / 2);
      ctx.fillStyle = ray;
      ctx.beginPath();
      ctx.ellipse(0, 0, len, thick, 0, 0, 7);
      ctx.fill();
      ctx.restore();
    }
  });
}

/** Roofing screw, hex nut and brick cast in gold. */
export function makePiece(kind: "screw" | "nut" | "brick", gold: THREE.Material): THREE.Object3D {
  if (kind === "brick") return new THREE.Mesh(new RoundedBoxGeometry(1.25, 0.4, 0.6, 5, 0.05), gold);
  if (kind === "nut") {
    const s = new THREE.Shape();
    for (let i = 0; i < 6; i++) s[i ? "lineTo" : "moveTo"](Math.cos((i * Math.PI) / 3) * 0.32, Math.sin((i * Math.PI) / 3) * 0.32);
    s.holes.push(new THREE.Path().absarc(0, 0, 0.165, 0, Math.PI * 2, true));
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 28 });
    g.translate(0, 0, -0.1);
    return new THREE.Mesh(g, gold);
  }
  const g = new THREE.Group();
  const pts = [new THREE.Vector2(0.001, -1.02)];
  for (let i = 16; i >= 0; i--) {
    const y = -0.08 - i * 0.05;
    const r = i > 13 ? 0.085 - (i - 13) * 0.021 : 0.085;
    pts.push(new THREE.Vector2(r * 0.66, y - 0.044), new THREE.Vector2(r, y - 0.022), new THREE.Vector2(r * 0.66, y));
  }
  pts.push(new THREE.Vector2(0.065, 0));
  const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 32), gold);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.14, 6), gold);
  head.position.y = 0.09;
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 24), gold), washer, head);
  return g;
}
