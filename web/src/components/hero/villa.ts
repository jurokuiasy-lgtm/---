/** The villa with a garden under the mountains: the sun rises over it, mist drifts in the valley, the front door opens and lets the goods out. */
import * as THREE from "three";
import { again } from "./draw";

export type Villa = { mesh: THREE.Mesh; set: (time: number, dark: number, lights: number, dim: number, mx: number, my: number, zoom: number, open: number, wave: number) => void; fx: (x: number, y: number, studio: number, shock: number, beam: number) => void; room: (id: string, amount: number) => void; calm: (last: number) => void; light: (from: [number, number], way: "around" | "right" | "down", front: number) => void; spot: (x: number, y: number, out: THREE.Vector3) => THREE.Vector3; loadRoom: (id: string, ready: (t: THREE.Texture) => void) => Promise<void>; door: (out: THREE.Vector3) => THREE.Vector3; resize: (aspect: number) => void };

export async function makeVilla(loader: THREE.TextureLoader, tall: boolean): Promise<Villa> {
  const map = await again(() => loader.loadAsync(`/hero/garden-${tall ? "tall" : "wide"}.webp`));
  const ratio = tall ? 9 / 16 : 16 / 9;
  // left, top, right and bottom of the front door as parts of the picture
  const door = tall ? new THREE.Vector4(0.456, 0.4199, 0.5451, 0.5059) : new THREE.Vector4(0.7923, 0.3657, 0.8665, 0.5694);
  const lift = tall ? 0.02 : 0.024; // moves the picture down, the peaks stay below the slogan
  const rooms: Record<string, THREE.Texture> = {};
  const u = {
    uDoor: { value: door },
    uOpen: { value: 0 },
    uWave: { value: 9 },
    uAt: { value: new THREE.Vector2(0.5, 0.5) },
    uStudio: { value: 0 },
    uShock: { value: 9 },
    uBeam: { value: 0 },
    room: { value: null as THREE.Texture | null },
    uRoom: { value: 0 },
    uFrom: { value: new THREE.Vector2() },
    uWay: { value: new THREE.Vector3() }, // direction of the light, z: it spreads in a circle
    uFront: { value: -9 },
    uShift: { value: new THREE.Vector2(0, lift) },
    uRatio: { value: ratio },
    map: { value: map },
    uTime: { value: 0 },
    uDark: { value: 1 },
    uLights: { value: 0 },
    uDim: { value: 0 },
    uZoom: { value: 1 },
    uMouse: { value: new THREE.Vector2() },
    uFit: { value: new THREE.Vector2(1, 1) },
    uShade: { value: tall ? new THREE.Vector4(0.3, 0.92, 0.75, 0.4) : new THREE.Vector4(0.16, 0.84, 0.34, 0.45) },
    uAspect: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    defines: tall ? { TALL: 1 } : {},
    depthTest: false,
    depthWrite: false,
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }",
    fragmentShader: /* glsl */ `
      uniform sampler2D map,room; uniform float uRoom,uFront; uniform vec2 uFrom; uniform vec3 uWay; uniform float uTime,uDark,uLights,uDim,uZoom; uniform vec2 uMouse,uFit; uniform vec4 uShade; uniform vec4 uDoor; uniform vec2 uShift; uniform float uAspect,uOpen,uRatio,uWave,uStudio,uShock,uBeam; uniform vec2 uAt; varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
      float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
      void main(){
        vec2 q=(vUv-.5)*uFit/uZoom+.5+uMouse*.008+uShift;
        // the air bends when the product brakes in front of the viewer
        vec2 sd=(vUv-uAt)*vec2(uAspect,1.); float sl=length(sd),sr=sl-uShock*1.35;
        q-=sd/max(sl,.001)*exp(-sr*sr*110.)*.016*exp(-uShock*2.);
        vec2 p=vec2(q.x,1.-q.y); // y goes down from the top
        // both leaves of the door fold towards their hinges
        vec2 dc=(p-uDoor.xy)/(uDoor.zw-uDoor.xy);
        float inside=step(0.,dc.x)*step(dc.x,1.)*step(0.,dc.y)*step(dc.y,1.);
        float side=dc.x*2.-1.,leaf=abs(side),gap=uOpen*.86;
        if(inside>.5&&leaf>gap) q.x+=(sign(side)*((leaf-gap)/(1.-gap)-leaf))*.5*(uDoor.z-uDoor.x);
        // like a lens that focuses on the product: the villa gets softer when the product is close
        vec3 c=texture2D(map,q,.9).rgb;
        if(uDim>.01){
          vec2 r=vec2(.0032,.0032*uRatio)*uDim; vec3 b=c;
          for(int i=0;i<8;i++){ float a=float(i)*.7854+.3; b+=texture2D(map,q+vec2(cos(a),sin(a))*r*(mod(float(i),2.)<.5?1.:.55),.9+uDim).rgb; }
          c=b/9.;
        }
        float l=dot(c,vec3(.3,.59,.11));
        // soft light of the morning walks over the lawn
        float green=smoothstep(.02,.1,c.g-max(c.r,c.b));
        c*=1.+green*(noise(vec2(p.x*3.+uTime*.12,p.y*5.))-.4)*.5;
        // mist drifts through the valley in front of the mountains and behind the trees
      #ifdef TALL
        float band=0.;
      #else
        float band=smoothstep(.47,.53,p.y)*smoothstep(.64,.58,p.y)*smoothstep(.5,.42,p.x);
      #endif
        float m=noise(vec2(p.x*5.-uTime*.05,p.y*16.))*.6+noise(vec2(p.x*13.-uTime*.09,p.y*34.))*.4;
        c=mix(c,vec3(.74,.8,.9),band*smoothstep(.4,.8,m)*smoothstep(.13,.24,l)*smoothstep(.0,.06,c.b-c.r)*.45);
        // before sunrise everything is deep blue; the sun touches the peaks first and goes down
        vec3 dawn=mix(c,l*vec3(.5,.75,1.35),.6)*.42;
        float sun=smoothstep(0.,1.,uLights*2.1-smoothstep(.25,.95,p.y)*1.1);
        c=mix(dawn,c,sun);
        c+=vec3(1.,.72,.62)*l*smoothstep(.55,.85,l)*sun*(1.-sun)*1.2;
        // calm deep sky behind the mark
        c=mix(c,vec3(.012,.085,.27),uShade.w*smoothstep(1.,.25,length((vUv-uShade.xy)/vec2(uShade.z,uShade.z*uAspect*.6))));
      #ifdef TALL
        float low=(uShade.w-.4)*10.; c*=mix(1.,.2,smoothstep(.62-.1*low,.86-.12*low,1.-vUv.y)); // quiet marble under the words, they stand higher in the last picture
      #else
        c*=mix(.8,1.,smoothstep(.12,.52,vUv.x+(vUv.y-.35)*.35));
        c*=1.-.62*smoothstep(1.,.15,length((vUv-vec2(.2,.17))/vec2(.42,.3))); // quiet lawn under the words
      #endif
        l=dot(c,vec3(.3,.59,.11)); c*=mix(mix(.86,.8,green),1.,smoothstep(.55,.8,l)); // sky and lawn are quiet, white walls and snow stay white
        c*=1.-uDim*mix(.12,.34,smoothstep(.75,.2,distance(vUv,vec2(.5))));
        c*=1.-uDark;
        // light of the hall: in the doorway, around it and on the steps
        vec2 mid=(uDoor.xy+uDoor.zw)*.5,away=(p-mid)*vec2(uRatio,1.);
        float hall=inside*smoothstep(gap+.03,gap-.03,leaf)*smoothstep(0.,.08,uOpen);
        c=mix(c,mix(vec3(1.,.95,.84),vec3(1.,.78,.5),smoothstep(.1,.75,length(dc-vec2(.5,.55)))),hall);
        float below=p.y-uDoor.w,spread=(uDoor.z-uDoor.x)*(.5+max(below,0.)*9.);
        float steps=step(0.,below)*exp(-below*17.)*smoothstep(1.,.3,abs(p.x-mid.x)/spread);
        c+=vec3(1.,.8,.52)*uOpen*(1.-.82*uLights)*(steps*.55+exp(-dot(away,away)*110.)*.3*(1.-hall));
        // when the door opens, light runs from the house along the gold lines of the garden
        vec3 g=texture2D(map,q).rgb; float inlay=smoothstep(.03,.12,g.r-g.g)*smoothstep(.16,.36,g.r-g.b)*smoothstep(.4,.6,g.r)*step(uDoor.w,p.y);
        float ring=length(away*vec2(.75,1.))-uWave*.42;
        c+=vec3(1.,.72,.3)*inlay*(exp(-ring*ring*90.)*.9*smoothstep(3.2,1.2,uWave)+.08*uLights);
        c+=vec3(1.,.84,.56)*exp(-sr*sr*420.)*.3*exp(-uShock*2.6);
        // beams of light out of the open door
        float rl=length(away); vec2 rd=away/max(rl,.001);
        c+=vec3(1.,.79,.48)*uBeam*(1.-hall)*exp(-rl*3.6)*(.1+.8*pow(noise(rd*4.5+uTime*.35),2.));
        // for the close-up the world goes dark like a photo studio, only a glow is left behind the product
        c*=1.-.9*uStudio;
        c+=uStudio*(vec3(.035,.1,.27)*exp(-sl*sl*3.)+vec3(.3,.18,.06)*exp(-sl*sl*9.)*.55);
        // warm light quietly spreads from the product and a cosy room comes out of the dark
        if(uRoom>.001){
          vec2 rq=(vUv-.5)*uFit/(1.1-.05*uRoom)+.5-uMouse*.006;
          vec3 k=texture2D(room,rq,1.2).rgb; vec2 e=vec2(.0022,.0022*uRatio);
          k=(k*2.+texture2D(room,rq+e,1.2).rgb+texture2D(room,rq-e,1.2).rgb+texture2D(room,rq+vec2(e.x,-e.y),1.2).rgb+texture2D(room,rq+vec2(-e.x,e.y),1.2).rgb)/6.;
          // dim and blue until the product has done its work, the light goes through the room right behind it
          vec2 rp=(vec2(rq.x,1.-rq.y)-uFrom)*vec2(uRatio,1.);
          float rd=mix(dot(rp,uWay.xy),length(rp),uWay.z)+.012*sin(rp.y*9.+rp.x*7.);
          float litUp=smoothstep(uFront,uFront-.16,rd);
          vec3 far=texture2D(room,rq,3.2).rgb;
          vec3 dusk=dot(far,vec3(.3,.59,.11))*vec3(.3,.4,.62)*.75;
          k=mix(dusk,k*1.12,litUp);
          float line=rd-uFront+.05;
          k+=(vec3(1.,.74,.36)*(exp(-line*line*1400.)*.42+exp(-line*line*90.)*.14))*smoothstep(1.7,.9,uFront)*step(-1.,uFront)*(.25+dot(far,vec3(1.4)));
        #ifdef TALL
          k*=mix(1.,.3,smoothstep(.72,.9,1.-vUv.y));
        #else
          k*=1.-.6*smoothstep(1.,.2,length((vUv-vec2(.2,.17))/vec2(.42,.3)));
        #endif
          k*=1.-.75*smoothstep(1.,.3,length((vUv-uShade.xy)/vec2(uShade.z,uShade.z*uAspect*.6))); // calm behind the mark
          float reach=smoothstep(uRoom*2.6,uRoom*2.6-1.1,sl);
          c=mix(c,k+c*.25,reach*smoothstep(0.,.35,uRoom));
        }
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return {
    mesh,
    set: (time, dark, lights, dim, mx, my, zoom, open, wave) => {
      u.uTime.value = time;
      u.uDark.value = dark;
      u.uLights.value = lights;
      u.uDim.value = dim;
      u.uMouse.value.set(mx, -my);
      u.uZoom.value = zoom;
      u.uOpen.value = open;
      u.uWave.value = wave;
    },
    fx: (x, y, studio, shock, beam) => {
      u.uAt.value.set(x, y);
      u.uStudio.value = studio;
      u.uShock.value = shock;
      u.uBeam.value = beam;
    },
    room: (id, amount) => {
      // a picture that comes late waits for the next round instead of popping up
      if (u.uRoom.value === 0 && amount > 0) u.room.value = amount < 0.1 ? (rooms[id] ?? null) : null;
      u.uRoom.value = u.room.value ? amount : 0;
    },
    // the quiet place behind the mark goes with it to the last picture
    calm: (last) => {
      if (tall) u.uShade.value.set(0.3 + 0.2 * last, 0.92 - 0.04 * last, 0.75, 0.4 + 0.1 * last);
      else u.uShade.value.set(0.16 + 0.11 * last, 0.84 - 0.3 * last, 0.34 + 0.12 * last, 0.45 + 0.2 * last);
    },
    light: (from, way, front) => {
      u.uFrom.value.set(from[0], from[1]);
      u.uWay.value.set(way === "right" ? 1 : 0, way === "down" ? 1 : 0, way === "around" ? 1 : 0);
      u.uFront.value = front;
    },
    // a point of the room picture on the screen, from -1 to 1
    spot: (x, y, out) => {
      const at = (q: number, mouse: number, fit: number) => ((q - 0.5 + mouse * 0.006) * (1.1 - 0.05 * u.uRoom.value) * 2) / fit;
      return out.set(at(x, u.uMouse.value.x, u.uFit.value.x), at(1 - y, u.uMouse.value.y, u.uFit.value.y), 0.5);
    },
    loadRoom: async (id, ready) => {
      try {
        const t = await again(() => loader.loadAsync(`/hero/scene-${id}-${tall ? "tall" : "wide"}.webp`));
        ready(t);
        rooms[id] = t;
      } catch {
        // without the picture the background simply stays dark
      }
    },
    // middle of the doorway on the screen, from -1 to 1
    door: (out) => {
      const at = (q: number, mouse: number, shift: number, fit: number) => ((q - 0.5 - mouse * 0.008 - shift) * u.uZoom.value * 2) / fit;
      return out.set(at((door.x + door.z) / 2, u.uMouse.value.x, u.uShift.value.x, u.uFit.value.x), at(1 - (door.y + door.w) / 2, u.uMouse.value.y, lift, u.uFit.value.y), 0.5);
    },
    resize: (aspect) => {
      u.uAspect.value = aspect;
      if (aspect > ratio) u.uFit.value.set(1, ratio / aspect);
      else u.uFit.value.set(aspect / ratio, 1);
      // on narrow screens the picture moves so that the door is not cut off
      if (!tall) u.uShift.value.x = Math.max(0, 0.33 - 0.4 * u.uFit.value.x);
    },
  };
}
