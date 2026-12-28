/** A real product as a solid object: its cut-out photo is laid over a surface built from a thickness map. */
import * as THREE from "three";
import { again } from "./draw";
import { GOODS } from "./goods";

const UNIT = 1 / 300; // photo pixels to scene units

/** glow: strength of the gold edge and of the gleam, gleam: where the band of light is, from -0.5 to 1.9 */
export type Light = { glow: { value: number }; gleam: { value: number }; dark: { value: number }; lit: { value: number } };

async function readDepth(id: string) {
  const img = await again(() => new THREE.ImageLoader().loadAsync(`/hero/depth-${id}.png`));
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0);
  return { data: ctx.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height };
}

export async function loadItem(id: string, loader: THREE.TextureLoader): Promise<{ mesh: THREE.Mesh; light: Light }> {
  const [photo, d] = await Promise.all([again(() => loader.loadAsync(`/hero/item-${id}.webp`)), readDepth(id)]);
  photo.colorSpace = THREE.SRGBColorSpace;
  photo.anisotropy = 8;
  const g = GOODS[id];
  const at = (i: number, j: number) => (j * d.w + i) * 4;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const n = d.w * d.h;
  for (const side of [1, -1])
    for (let j = 0; j < d.h; j++)
      for (let i = 0; i < d.w; i++) {
        const u = (i + 0.5) / d.w;
        const v = (j + 0.5) / d.h;
        pos.push((u - 0.5) * g.w * UNIT, (0.5 - v) * g.h * UNIT, (side * d.data[at(i, j)] * g.depth * UNIT) / 255);
        uv.push(u, 1 - v);
      }
  for (let j = 0; j < d.h - 1; j++)
    for (let i = 0; i < d.w - 1; i++) {
      if (!(d.data[at(i, j) + 1] | d.data[at(i + 1, j) + 1] | d.data[at(i, j + 1) + 1] | d.data[at(i + 1, j + 1) + 1])) continue;
      const a = j * d.w + i;
      const c = a + d.w;
      idx.push(a, c, a + 1, a + 1, c, c + 1); // front
      idx.push(n + a, n + a + 1, n + c, n + a + 1, n + c + 1, n + c); // back
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // the photo already holds the real light of the product, the scene only adds gloss and depth
  const mat = new THREE.MeshPhysicalMaterial({ map: photo, alphaTest: 0.5, alphaToCoverage: true, roughness: 0.42, clearcoat: 0.85, clearcoatRoughness: 0.14, emissive: "#ffffff", emissiveMap: photo, emissiveIntensity: 0.46 });
  if (g.tone) {
    mat.color.setScalar(g.tone);
    mat.emissiveIntensity *= g.tone;
  }
  const light: Light = { glow: { value: 0 }, gleam: { value: -0.5 }, dark: { value: 0 }, lit: { value: 0 } };
  mat.onBeforeCompile = (s) => {
    s.uniforms.uGlow = light.glow;
    s.uniforms.uGleam = light.gleam;
    s.uniforms.uNight = light.dark;
    s.uniforms.uLit = light.lit;
    if (g.lit) s.defines = { ...s.defines, LAMP: 1 };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vAt; varying float vBack;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvAt=uv; vBack=step(position.z,-.0001);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vAt; varying float vBack; uniform float uGlow,uGleam,uNight,uLit;")
      // the back shows the colours of the product without its lettering, which would be mirrored there
      .replace("#include <map_fragment>", "vec4 own=texture2D(map,vMapUv); vec4 soft=texture2D(map,vMapUv,5.); diffuseColor*=vec4(mix(own.rgb,soft.rgb/max(soft.a,.3),vBack),own.a);")
      .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance*=diffuseColor.rgb/max(diffuse,vec3(.01));")
      .replace(
      "#include <opaque_fragment>",
      `float edge=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),4.);
       outgoingLight+=vec3(1.,.74,.36)*edge*uGlow*.45;
       float band=dot(vAt,vec2(.8,.6))-uGleam;
       outgoingLight*=1.-uNight*(1.-exp(-band*band*5.)*1.15)*.78;
       outgoingLight+=(outgoingLight*.55+vec3(.08,.075,.065))*(exp(-band*band*70.)+.45*exp(-pow(band+.2,2.)*600.))*uGlow;
       #ifdef LAMP
       float hot=smoothstep(.5,1.,dot(diffuseColor.rgb,vec3(.3,.6,.1)));
       outgoingLight=mix(outgoingLight*.5,outgoingLight*.45+diffuseColor.rgb*vec3(1.,.93,.8)*(.62+.75*hot),uLit);
       #endif
       #include <opaque_fragment>`,
    );
  };
  return { mesh: new THREE.Mesh(geo, mat), light };
}
