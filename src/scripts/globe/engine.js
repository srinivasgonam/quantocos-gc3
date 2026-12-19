/**
 * Ascend globe engine (moved here from AscendPlanet.astro in the PageSpeed pass, 2026-12-18;
 * revert: sh _backups/REVERT-PAGESPEED.sh). Same scene, shaders, motion and settings as before.
 *
 * It runs in a Web Worker on an OffscreenCanvas (src/scripts/globe/worker.js), so shader compiling,
 * the 6000px texture uploads and every frame stay off the page's main thread: scrolling, Lenis, the
 * hero stagger and the other animations never wait on the globe. Browsers without OffscreenCanvas
 * WebGL run the same engine on the page (see src/scripts/globe/host.js).
 *
 * The engine touches no window/document. The host passes `env`:
 *   { canvas, width, height, dpr, gpu, reduced, state: { scrollY, maxScroll, width, hidden }, raf, idle }
 * and calls the returned resize(w, h, dpr) on viewport changes.
 */
import * as THREE from 'three143';
import { EffectComposer } from 'three143/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three143/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three143/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three143/examples/jsm/postprocessing/ShaderPass.js';
import { GammaCorrectionShader } from 'three143/examples/jsm/shaders/GammaCorrectionShader.js';
import { CopyShader } from 'three143/examples/jsm/shaders/CopyShader.js';
import { GLTFLoader } from 'three143/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three143/examples/jsm/loaders/DRACOLoader.js';

const IN_WORKER = typeof self.document === 'undefined';

// A 2D canvas for reading texture pixels (markers): OffscreenCanvas in a worker, <canvas> on the page.
function makeCanvas(w, h) {
  if (IN_WORKER) return new OffscreenCanvas(w, h);
  const c = self.document.createElement('canvas'); c.width = w; c.height = h; return c;
}

// The clouds PNG. Workers have no <img>, so decode with createImageBitmap there, pre-flipped and
// unpremultiplied to match what TextureLoader uploads on the page.
function loadTexture(THREE, url, onLoad) {
  if (!IN_WORKER) { new THREE.TextureLoader().load(url, onLoad); return; }
  fetch(url, { mode: 'cors' })
    .then((r) => r.blob())
    .then((blob) => createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }))
    .then((bmp) => { const tex = new THREE.Texture(bmp); tex.flipY = false; tex.needsUpdate = true; onLoad(tex); })
    .catch((e) => console.warn('[ascend] clouds skipped', e));
}

export function runGlobe(env) {
const ASSET_BASE_URL = 'https://api.getlayers.ai/storage/v1/object/public/public/assets/ascend-d9857ad1f2';
const PLANET_GLB = `${ASSET_BASE_URL}/planet.glb`;
const PLANET_LIGHTS_GLB = `${ASSET_BASE_URL}/planet-lights.glb`;
const PLANET_CLOUDS_PNG = `${ASSET_BASE_URL}/planet-clouds.png`;

const CONFIG = {
  rimColor:'#c1faff', rimPower:2.4, nightLights:10, terrainDepth:0.33, terrainShade:1.3,
  oceanGlint:0.45, oceanDeep:0.12, oceanFlow:3, oceanFlowSpeed:0.8, oceanFlowScale:2.1,
  glowColor:'#3a6cff', glowIntensity:3.35, planetRadius:1.95, spin:0.03, initRotation:2.07,
  tilt:0.37, autoRotate:0,
  cloud1Height:1.005, cloud1Opacity:0.6, cloud1Spin:0.06,
  cloud2Height:1.03, cloud2Opacity:0.5, cloud2Spin:0.14,
  cloud3Height:1.075, cloud3Opacity:0.5, cloud3Spin:0.1,
  bgColor:'#040a1e', flameColor:'#3a6cff', flameColor2:'#c1faff', flameAmt:0.15,
  atmoColor:'#9fc4ff', atmoCount:320, atmoSize:22, atmoSpeed:0.8,
  starColor:'#cfe0ff', starCount:1400, starSize:1.6, starFlicker:1,
  markerColor:'#ffd27a', markerCount:60, markerSize:16, markerSpeed:0.5,
};
const LAYERS = { NONE:0, TORUS_SCENE:1, BLOOM_SCENE:2, ENTIRE_SCENE:3 };

const STOPS_X = [{p:0,v:0},{p:0.32,v:-3.1},{p:0.64,v:3.2},{p:1,v:0}];
const STOPS_Y = [{p:0,v:-4.5},{p:0.32,v:0.55},{p:0.64,v:0.45},{p:1,v:0.15}];
const STOPS_S = [{p:0,v:2.15},{p:0.32,v:1.0},{p:0.64,v:0.92},{p:1,v:1.12}];
const ENTRY_DUR = 1.0, /* 2026-12-08: was 1.9 s */ ENTRY_START_Y = -6.5;

const reduced = !!env.reduced;

/* ---------- helpers ---------- */
const Lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
function hexToVec3(hex) {
  const n =parseInt(hex.replace('#', ''), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}
function sample(stops, p) {
  if (p <= stops[0].p) return stops[0].v;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    if (p <= b.p) {
      let t = (p - a.p) / (b.p - a.p);
      t = t * t * (3 - 2 * t);
      return Lerp(a.v, b.v, t);
    }
  }
  return stops[stops.length - 1].v;
}

const SNOISE = `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + 1.0 * C.xxx; vec3 x2 = x0 - i2 + 2.0 * C.xxx; vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0; vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ *ns.x + ns.yyyy; vec4 y = y_ *ns.x + ns.yyyy; vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0; vec4 s1 = floor(b1)*2.0 + 1.0; vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy,h.x); vec3 p1 = vec3(a0.zw,h.y); vec3 p2 = vec3(a1.xy,h.z); vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0); m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

/* ---------- renderer / scene / camera ---------- */
const canvas = env.canvas;
const state = env.state; // { scrollY, maxScroll, width, hidden }, kept current by the host
let W = env.width, H = env.height, hostDPR = env.dpr || 1;
// Perf (2026-12-08): cap the pixel ratio — a full-screen background at 2–3× DPR is the
// single biggest GPU cost; 1.5× is visually indistinguishable behind the page.
// On top of that, an adaptive scaler (see applyQuality) steps the globe's render scale down
// on GPUs that can't hold ~60 fps, and back up when there's headroom.
const QUALITY_STEPS = [1, 0.85, 0.7, 0.58, 0.5];
// Phones / low-end machines start two steps down (0.7×) — still crisp behind the glass panels.
// Smoothness pass 2026-12-19: integrated graphics (env.igpu) also start at 0.7x. They used to start
// at 1x and step down a level at a time, and every step re-allocates the render targets (a visible
// hitch) — on Iris Xe it always ended at the bottom step anyway.
let qualityIdx = (env.gpu === 'low' || env.igpu) ? 2 : 0;
const capDPR = () => Math.min(hostDPR, 1.5) * QUALITY_STEPS[qualityIdx];
const DPR = capDPR();

// Perf: antialias off (the composer renders offscreen, so MSAA on the screen buffer did nothing);
// shadow maps off (no object casts or receives shadows).
const renderer = new THREE.WebGL1Renderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(DPR);
renderer.setSize(W, H, false);
renderer.outputEncoding = THREE.sRGBEncoding;

// Smoothness pass 2026-12-19 (revert: sh _backups/REVERT-SMOOTH.sh): shader compiles without freezing
// the page. three r143 queries every program right after gl.linkProgram (link status, then uniform
// locations), and each query makes Chrome's GPU process wait for the D3D compile to finish. That
// process also composites the whole page, so the planet's ~2 s compile froze ALL scrolling and
// animation. With KHR_parallel_shader_compile the compile runs on a background thread; here, in the
// worker, any query on a program that is still linking first waits (on this worker thread only)
// until the driver reports it complete. The page keeps compositing meanwhile; the globe's own loop
// pauses for that moment, which is before the planet is shown anyway.
// Shader error logging is off (the queries it makes would block the same way); the shaders are fixed.
if (IN_WORKER) {
  const glc = renderer.getContext();
  const pcx = glc.getExtension('KHR_parallel_shader_compile');
  if (pcx) {
    renderer.debug.checkShaderErrors = false;
    const linking = new WeakSet();
    const rawParam = glc.getProgramParameter.bind(glc);
    const rawLink = glc.linkProgram.bind(glc);
    const settle = (p) => {
      const t0 = performance.now();
      while (!rawParam(p, pcx.COMPLETION_STATUS_KHR) && performance.now() - t0 < 15000) {
        const until = performance.now() + 3; while (performance.now() < until) { /* ~3 ms between polls */ }
      }
      linking.delete(p);
    };
    glc.linkProgram = (p) => { rawLink(p); linking.add(p); };
    glc.getProgramParameter = (p, pname) => {
      if (pname !== pcx.COMPLETION_STATUS_KHR && p && linking.has(p)) settle(p);
      return rawParam(p, pname);
    };
    for (const fn of ['getActiveUniform', 'getActiveAttrib', 'getUniformLocation', 'getAttribLocation', 'getProgramInfoLog', 'useProgram']) {
      const raw = glc[fn].bind(glc);
      glc[fn] = (p, ...rest) => { if (p && linking.has(p)) settle(p); return raw(p, ...rest); };
    }
  }
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 200);
camera.position.set(0, 0, 8);
camera.layers.enable(LAYERS.TORUS_SCENE);
camera.layers.enable(LAYERS.BLOOM_SCENE);
camera.layers.enable(LAYERS.ENTIRE_SCENE);
scene.add(camera);

const ambient = new THREE.AmbientLight(0xffffff, 1.8);
ambient.layers.set(LAYERS.ENTIRE_SCENE);
scene.add(ambient);
const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(0, 10, 2);
dirLight.layers.set(LAYERS.ENTIRE_SCENE);
scene.add(dirLight);

const onEntire = (obj) => obj.traverse(o => o.layers.set(LAYERS.ENTIRE_SCENE));

/* ---------- composers ---------- */
const torusComposer = new EffectComposer(renderer);
torusComposer.renderToScreen = false;
torusComposer.addPass(new RenderPass(scene, camera));
torusComposer.addPass(new ShaderPass(GammaCorrectionShader));
torusComposer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.22, 0.2, 0));
torusComposer.addPass(new ShaderPass(CopyShader));

const bloomComposer = new EffectComposer(renderer);
bloomComposer.renderToScreen = false;
bloomComposer.addPass(new RenderPass(scene, camera));
bloomComposer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.5, 0.6, 0));
bloomComposer.addPass(new ShaderPass(GammaCorrectionShader));

const FinalPass = {
  uniforms: {
    iTime:{value:0}, tDiffuse:{value:null}, torusTexture:{value:null}, bloomTexture:{value:null}, haloTexture:{value:null},
    uBg:{value:hexToVec3(CONFIG.bgColor)}, uFlameA:{value:hexToVec3(CONFIG.flameColor)},
    uFlameB:{value:hexToVec3(CONFIG.flameColor2)}, uFlameAmt:{value:CONFIG.flameAmt},
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
  fragmentShader: `
    uniform float iTime; uniform sampler2D tDiffuse; uniform sampler2D bloomTexture; uniform sampler2D torusTexture; uniform sampler2D haloTexture;
    uniform vec3 uBg; uniform vec3 uFlameA; uniform vec3 uFlameB; uniform float uFlameAmt;
    varying vec2 vUv;
    vec3 warp3d(vec3 pos, float t){ float curv=.8,a=1.9,b=0.7; pos*=2.;
      pos.x+=curv*sin(t+a*pos.y)+t*b; pos.y+=curv*cos(t+a*pos.x);
      pos.y+=curv*sin(t+a*pos.z)+t*b; pos.z+=curv*cos(t+a*pos.y);
      pos.z+=curv*sin(t+a*pos.x)+t*b; pos.x+=curv*cos(t+a*pos.z);
      return 0.5+0.5*cos(pos.xyz+vec3(1,2,4)); }
    void main(){
      vec2 uv = 2.*vUv - 1.;
      vec3 w = pow(warp3d(vec3(uv.x, sin(uv.y), uv.y), iTime*1.5), vec3(1.5));
      vec3 flame = 1.5*uFlameA*w.x; flame*=w.y; flame += uFlameB*w.z;
      flame *= smoothstep(0.25, 1., abs(uv.y));
      float md = smoothstep(-0.7, 1., -uv.y*uv.x); flame *= md*md;
      vec3 bg = uBg * (1.0 - 0.4 * length(uv));
      vec3 halo = texture2D(haloTexture, vUv).xyz;
      gl_FragColor = vec4(bg + flame*uFlameAmt + texture2D(bloomTexture, vUv).xyz + texture2D(torusTexture, vUv).xyz + texture2D(tDiffuse, vUv).xyz + halo, 1.);
    }`,
};

const finalComposer = new EffectComposer(renderer);
finalComposer.addPass(new RenderPass(scene, camera));
const finalPass = new ShaderPass(FinalPass);
finalPass.uniforms.bloomTexture.value = bloomComposer.renderTarget1.texture;
finalPass.uniforms.torusTexture.value = torusComposer.renderTarget1.texture;
finalComposer.addPass(finalPass);

// OrbitControls was disabled with autoRotateSpeed 0, so its only effect was keeping the camera aimed
// at the origin. Same view without it (it needs a DOM element, which a worker doesn't have).
camera.lookAt(0, 0, 0);

/* ---------- hierarchy ---------- */
const worldGroup = new THREE.Group();
worldGroup.position.set(STOPS_X[0].v, STOPS_Y[0].v, 0);
worldGroup.scale.setScalar(STOPS_S[0].v);
scene.add(worldGroup);

const planetGroup = new THREE.Group();
planetGroup.rotation.z = CONFIG.tilt;
worldGroup.add(planetGroup);

const cloudGroup = new THREE.Group();
cloudGroup.rotation.z = CONFIG.tilt;
cloudGroup.visible = false;
worldGroup.add(cloudGroup);

/* ---------- atmosphere halo ---------- */
const glowMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({
    uniforms: { uGlow: { value: hexToVec3(CONFIG.glowColor) }, uIntensity: { value: CONFIG.glowIntensity } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 uGlow; uniform float uIntensity; varying vec2 vUv;
      void main(){
        float d = length(vUv - 0.5) * 2.0;
        float a = pow(clamp(1.0 - d, 0.0, 1.0), 2.2);
        gl_FragColor = vec4(uGlow * a * uIntensity, a);
      }`,
    transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
  })
);
glowMesh.scale.setScalar(CONFIG.planetRadius * 2.3);
onEntire(glowMesh);
worldGroup.add(glowMesh);

/* ---------- time uniforms ---------- */
const planetTime = { value: 0 };
const cloudTime = { value: 0 };
const starTime = { value: 0 };
const markerTime = { value: 0 };
const resUniform = { value: new THREE.Vector2(W * DPR, H * DPR) };

/* ---------- clouds ---------- */
const cloudMeshes = [];
loadTexture(THREE, PLANET_CLOUDS_PNG, (tex) => {
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  const layers = [
    { h: CONFIG.cloud1Height, o: CONFIG.cloud1Opacity, s: 'cloud1Spin', ry: 0.0, phase: 0.0 },
    { h: CONFIG.cloud2Height, o: CONFIG.cloud2Opacity, s: 'cloud2Spin', ry: 2.2, phase: 13.0 },
    { h: CONFIG.cloud3Height, o: CONFIG.cloud3Opacity, s: 'cloud3Spin', ry: 4.3, phase: 27.0 },
  ];
  layers.forEach(layer => {
    const geo = new THREE.SphereGeometry(CONFIG.planetRadius * layer.h, 64, 64);
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = cloudTime;
      shader.uniforms.noiseScale = { value: 20 };
      shader.uniforms.uSpeedX = { value: 1 };
      shader.uniforms.uSpeedY = { value: 2 };
      shader.uniforms.uSpeedZ = { value: 2 };
      shader.uniforms.uOpacity = { value: layer.o };
      shader.uniforms.uPhase = { value: layer.phase };
      shader.vertexShader = 'varying vec2 vCloudUv;\n' + shader.vertexShader.replace(
        'void main() {', 'void main() {\n  vCloudUv = uv;');
      shader.fragmentShader = `
        uniform float uTime; uniform float noiseScale; uniform float uSpeedX; uniform float uSpeedY; uniform float uSpeedZ;
        uniform float uOpacity; uniform float uPhase;
        varying vec2 vCloudUv;
        ${SNOISE}
      ` + shader.fragmentShader.replace('#include <dithering_fragment>', `
        #include <dithering_fragment>
        gl_FragColor.rgb = vec3(1.0);
        float cloudNoise = snoise(vec3(vCloudUv.x * noiseScale + uTime * uSpeedX + uPhase, vCloudUv.y * noiseScale - uTime * uSpeedY + uPhase, uTime * uSpeedZ + uPhase));
        float cloudNdv = max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0);
        float cloudEdge = pow(1.0 - cloudNdv, 3.0);
        float cloudMod = mix(cloudNoise, 1.0, cloudEdge);
        float cloudNdl = dot(normalize(vNormal), normalize(vec3(-0.9, 0.18, 0.4)));
        float cloudDay = 1.0 - smoothstep(0.30, -0.30, cloudNdl) * 0.9;
        gl_FragColor.a *= cloudMod * uOpacity * cloudDay;
      `);
    };
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.y = layer.ry;
    mesh.renderOrder = 2;
    mesh.userData.spinKey = layer.s;
    onEntire(mesh);
    cloudGroup.add(mesh);
    cloudMeshes.push(mesh);
  });
});

/* ---------- ambient motes ---------- */
const atmo = (() => {
  const n = CONFIG.atmoCount;
  const pos = new Float32Array(n * 3), size = new Float32Array(n), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = Math.random() * 2 - 1; pos[i * 3 + 1] = Math.random() * 2 - 1; pos[i * 3 + 2] = Math.random() * 2 - 1;
    size[i] = CONFIG.atmoSize * (0.4 + Math.random());
    seed[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uRes: resUniform, uColor: { value: new THREE.Color(CONFIG.atmoColor) } },
    vertexShader: `
      attribute float size; attribute float seed; uniform float uTime; uniform vec2 uRes;
      varying float vA;
      vec3 warp(vec3 p, float t){ float c=0.9,a=1.9,b=0.02,s=0.05; p*=2.;
        p.x+=c*sin(s*t+a*p.y)+t*b; p.y+=c*cos(s*t+a*p.x); p.y+=c*sin(s*t+a*p.z)+t*b;
        p.z+=c*cos(s*t+a*p.y); p.z+=c*sin(s*t+a*p.x)+t*b; p.x+=c*cos(s*t+a*p.z);
        return cos(p+vec3(1,2,4)); }
      void main(){
        vec3 v = position*4.0 + warp(position, uTime)*1.2;
        vec4 mv = modelViewMatrix * vec4(v, 1.0);
        float r = length(v); float farF = 1.0 - smoothstep(5.0, 6.5, r); float nearF = smoothstep(0.0, 0.5, -mv.z);
        vA = farF * nearF;
        gl_PointSize = size * uRes.y / 900.0 / -mv.z; gl_PointSize = max(gl_PointSize, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor; varying float vA;
      void main(){ vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
        float tex = smoothstep(0.5, 0.0, l); gl_FragColor = vec4(uColor * tex, tex * vA * 0.55); }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.onBeforeRender = () => {
    const now = performance.now() / 1000;
    mat.uniforms.uTime.value = now * CONFIG.atmoSpeed * 8;
    finalPass.uniforms.iTime.value = now;
  };
  onEntire(pts);
  scene.add(pts);
  return pts;
})();

/* ---------- starfield ---------- */
(() => {
  const n = CONFIG.starCount;
  const pos = new Float32Array(n * 3), seed = new Float32Array(n), bright = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    pos[i * 3] = 90 * s * Math.cos(th); pos[i * 3 + 1] = 90 * u; pos[i * 3 + 2] = 90 * s * Math.sin(th);
    seed[i] = Math.random() * Math.PI * 2;
    bright[i] = 0.35 + Math.random() * 0.65;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('bright', new THREE.BufferAttribute(bright, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: starTime, uSize: { value: CONFIG.starSize }, uFlicker: { value: CONFIG.starFlicker },
      uColor: { value: new THREE.Color(CONFIG.starColor) }, uRes: resUniform },
    vertexShader: `
      attribute float seed; attribute float bright;
      uniform float uTime; uniform float uSize; uniform float uFlicker; uniform vec2 uRes;
      varying float vTw;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float tw = 0.6 + 0.4 * sin(uTime * uFlicker + seed);
        vTw = bright * tw;
        gl_PointSize = max(uSize * uRes.y / 900.0 * (90.0 / max(-mv.z, 1.0)), 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor; varying float vTw;
      void main(){
        vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
        float core = smoothstep(0.5, 0.0, l);
        gl_FragColor = vec4(uColor, core * vTw);
      }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  onEntire(pts);
  scene.add(pts);
})();

/* ---------- land markers ---------- */
function buildMarkers(mesh) {
  const geo = mesh.geometry;
  const posA = geo.attributes.position, uvA = geo.attributes.uv, idx = geo.index;
  const img = mesh.material.map && mesh.material.map.image;
  if (!uvA || !img) return;
  // Perf (2026-12-18): sample land/ocean from a ≤512 px copy of the texture. Reading the full-size
  // texture back with getImageData was a multi-second main-thread freeze; marker placement only
  // needs a coarse land mask, so the result looks the same.
  const ds = Math.min(1, 512 / Math.max(img.width, img.height));
  const cw = Math.max(1, Math.round(img.width * ds)), ch = Math.max(1, Math.round(img.height * ds));
  const cnv = makeCanvas(cw, ch);
  const ctx = cnv.getContext('2d', { willReadFrequently: true });
  let data;
  try { ctx.drawImage(img, 0, 0, cw, ch); data = ctx.getImageData(0, 0, cw, ch).data; } catch (e) { return; }

  const triCount = idx ? idx.count / 3 : posA.count / 3;
  const vi = (t, k) => idx ? idx.getX(t * 3 + k) : t * 3 + k;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const ab = new THREE.Vector3(), ac = new THREE.Vector3();
  const cum = new Float64Array(triCount);
  let total = 0;
  for (let t = 0; t < triCount; t++) {
    a.fromBufferAttribute(posA, vi(t, 0)); b.fromBufferAttribute(posA, vi(t, 1)); c.fromBufferAttribute(posA, vi(t, 2));
    total += ab.subVectors(b, a).cross(ac.subVectors(c, a)).length() * 0.5;
    cum[t] = total;
  }
  const out = [], seeds = [];
  const p = new THREE.Vector3();
  let tries = 0;
  while (out.length / 3 < CONFIG.markerCount && tries < CONFIG.markerCount * 400) {
    tries++;
    const r = Math.random() * total;
    let lo = 0, hi = triCount - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cum[mid] < r) lo = mid + 1; else hi = mid; }
    const t = lo;
    let u = Math.random(), v = Math.random();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const w = 1 - u - v;
    const i0 = vi(t, 0), i1 = vi(t, 1), i2 = vi(t, 2);
    const tu = uvA.getX(i0) * w + uvA.getX(i1) * u + uvA.getX(i2) * v;
    const tv = uvA.getY(i0) * w + uvA.getY(i1) * u + uvA.getY(i2) * v;
    const px = clamp(Math.floor((tu - Math.floor(tu)) * cw), 0, cw - 1);
    const py = clamp(Math.floor((tv - Math.floor(tv)) * ch), 0, ch - 1);
    const o = (py * cw + px) * 4;
    const cr = data[o], cg = data[o + 1], cb = data[o + 2];
    if (cb > cr + 6 && cb > cg + 6) continue; // ocean
    a.fromBufferAttribute(posA, i0); b.fromBufferAttribute(posA, i1); c.fromBufferAttribute(posA, i2);
    p.set(0, 0, 0).addScaledVector(a, w).addScaledVector(b, u).addScaledVector(c, v).multiplyScalar(1.012);
    out.push(p.x, p.y, p.z);
    seeds.push(Math.random());
  }
  const mg = new THREE.BufferGeometry();
  mg.setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
  mg.setAttribute('seed', new THREE.Float32BufferAttribute(seeds, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: markerTime, uColor: { value: new THREE.Color(CONFIG.markerColor) },
      uSize: { value: CONFIG.markerSize }, uSpeed: { value: CONFIG.markerSpeed }, uRes: resUniform },
    vertexShader: `
      attribute float seed; uniform float uSize; uniform vec2 uRes;
      varying float vSeed; varying float vFade;
      void main(){
        vSeed = seed;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 vn = normalize(normalMatrix * normalize(position));
        vec3 vd = normalize(-mv.xyz);
        vFade = smoothstep(0.15, 0.5, dot(vn, vd));
        gl_PointSize = max(uSize * uRes.y / 900.0 * (7.0 / max(-mv.z, 1.0)), 2.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform float uTime; uniform float uSpeed;
      varying float vSeed; varying float vFade;
      void main(){
        if (vFade <= 0.001) discard;
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p) * 2.0;
        if (d > 1.0) discard;
        float core = smoothstep(0.30, 0.0, d) * 1.2;
        float ph = fract(uTime * uSpeed + vSeed);
        float ring = smoothstep(0.07, 0.0, abs(d - ph)) * (1.0 - ph);
        gl_FragColor = vec4(uColor, clamp(core + ring, 0.0, 1.0) * vFade);
      }`,
    transparent: true, blending: THREE.AdditiveBlending, depthTest: true, depthWrite: false,
  });
  const pts = new THREE.Points(mg, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 1;
  onEntire(pts);
  mesh.add(pts);
}

/* ---------- planet ---------- */
let planetLoaded = false, entryT = 0;
const firstMesh = (root) => { let m = null; root.traverse(o => { if (!m && o.isMesh) m = o; }); return m; };

const draco = new DRACOLoader();
draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.5/');
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(draco);

gltfLoader.load(PLANET_LIGHTS_GLB, (lightsGltf) => {
  const lm = firstMesh(lightsGltf.scene);
  const nightTex = lm && lm.material ? lm.material.map : null;

  gltfLoader.load(PLANET_GLB, (gltf) => {
    const mesh = firstMesh(gltf.scene);
    if (!mesh) return;
    mesh.geometry.computeBoundingSphere();
    const bs = mesh.geometry.boundingSphere;
    const s = CONFIG.planetRadius / bs.radius;
    mesh.removeFromParent();
    mesh.scale.setScalar(s);
    mesh.position.copy(bs.center).multiplyScalar(-s);

    const mat = mesh.material.clone();
    mat.metalness = 0; mat.roughness = 1; mat.envMapIntensity = 0;
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        time: planetTime,
        noiseScale: { value: 30 }, speedX: { value: 1.5 }, speedY: { value: 2.0 }, speedZ: { value: 2.5 },
        rimColor: { value: new THREE.Color(CONFIG.rimColor) }, rimPower: { value: CONFIG.rimPower },
        nightBlendTexture: { value: nightTex }, nightLights: { value: CONFIG.nightLights },
        terrainDepth: { value: CONFIG.terrainDepth }, terrainShade: { value: CONFIG.terrainShade },
        oceanGlint: { value: CONFIG.oceanGlint }, oceanDeep: { value: CONFIG.oceanDeep },
        oceanFlow: { value: CONFIG.oceanFlow }, oceanFlowSpeed: { value: CONFIG.oceanFlowSpeed },
        oceanFlowScale: { value: CONFIG.oceanFlowScale },
      });
      shader.vertexShader = 'varying vec2 vCustomUv;\n' + shader.vertexShader.replace(
        'void main() {', 'void main() {\n  vCustomUv = uv;');
      shader.fragmentShader = `
        uniform float time; uniform float noiseScale; uniform float speedX; uniform float speedY; uniform float speedZ;
        uniform vec3 rimColor; uniform float rimPower; uniform sampler2D nightBlendTexture; uniform float nightLights;
        uniform float terrainDepth; uniform float terrainShade; uniform float oceanGlint; uniform float oceanDeep;
        uniform float oceanFlow; uniform float oceanFlowSpeed; uniform float oceanFlowScale;
        varying vec2 vCustomUv;
        ${SNOISE}
      ` + shader.fragmentShader.replace('#include <dithering_fragment>', `
        #include <dithering_fragment>
        vec3 normalizedNormal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);
        float rim = 1.0 - max(dot(viewDir, normalizedNormal), 0.0);
        rim = pow(rim, rimPower); rim = pow(rim, 1.5); rim *= 0.7;
        vec3 currentColor = gl_FragColor.rgb;
        float blueDom = currentColor.b - max(currentColor.r, currentColor.g);
        float waterMask = clamp(smoothstep(-0.005, 0.03, blueDom), 0.0, 1.0);
        float shimmer = snoise(vec3(vCustomUv.x * noiseScale + time * speedX, vCustomUv.y * noiseScale - time * speedY, time * speedZ));
        gl_FragColor.rgb += waterMask * shimmer * 0.025;
        float fT = time * oceanFlowSpeed * 4.0;
        float fS = 4.0 * oceanFlowScale;
        float warp = snoise(vec3(vCustomUv.x * fS - fT * 0.5, vCustomUv.y * fS + fT * 0.4, fT * 0.5));
        float flow = snoise(vec3(vCustomUv.x * fS * 2.0 + fT * 0.6 + warp, vCustomUv.y * fS * 2.0 - fT * 0.5, fT * 0.7));
        flow = warp * 0.6 + flow * 0.4;
        gl_FragColor.rgb += waterMask * flow * 0.12 * oceanFlow;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.01, 0.06, 0.16), waterMask * oceanDeep);
        vec3 finalColor = mix(gl_FragColor.rgb, rimColor, rim);
        gl_FragColor = vec4(finalColor, 1.0);
        vec3 surfPos = -vViewPosition;
        float terrH = dot(texture2D(map, vCustomUv).rgb, vec3(0.299, 0.587, 0.114));
        vec3 sigX = dFdx(surfPos), sigY = dFdy(surfPos);
        vec3 vR1 = cross(sigY, normalizedNormal), vR2 = cross(normalizedNormal, sigX);
        float fDet = dot(sigX, vR1);
        vec3 vGrad = sign(fDet) * (dFdx(terrH) * vR1 + dFdy(terrH) * vR2);
        vec3 bumpedNormal = normalize(abs(fDet) * normalizedNormal - terrainDepth * vGrad);
        vec3 shadeNormal = mix(bumpedNormal, normalizedNormal, waterMask);
        vec3 cityLights = texture2D(nightBlendTexture, vCustomUv).rgb * gl_FragColor.rgb * nightLights;
        vec3 viewSunDir = normalize(vec3(-0.9, 0.18, 0.4));
        float ndl = dot(normalizedNormal, viewSunDir);
        float dayAmt = smoothstep(-0.05, 0.35, ndl);
        float relief = dot(shadeNormal, viewSunDir) - ndl;
        gl_FragColor.rgb *= clamp(1.0 + relief * terrainShade * dayAmt, 0.55, 1.6);
        float nightFactor  = smoothstep(0.18, -0.30, ndl);
        float lightsFactor = smoothstep(0.30, -0.35, ndl);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.08, nightFactor);
        gl_FragColor.rgb += cityLights * lightsFactor;
        vec3 halfDir = normalize(viewSunDir + viewDir);
        float ripple = snoise(vec3(vCustomUv * 240.0, time * 4.0));
        float ndh = max(dot(normalizedNormal, halfDir) + ripple * 0.02, 0.0);
        float glint = pow(ndh, 140.0);
        gl_FragColor.rgb += glint * waterMask * dayAmt * oceanGlint * vec3(1.0, 0.97, 0.88);
      `);
    };
    mesh.material = mat;
    onEntire(mesh);
    planetGroup.add(mesh);

    // Perf (2026-12-18): place the markers in a separate idle task so the planet's first frame isn't held up.
    const placeMarkers = () => { try { buildMarkers(mesh); } catch (e) { console.warn('[ascend] markers skipped', e); } };
    env.idle(placeMarkers);

    cloudGroup.visible = true;
    planetLoaded = true;
    entryT = reduced ? ENTRY_DUR : 0;
  }, undefined, (e) => console.error('[ascend] planet load failed', e));
}, undefined, (e) => console.error('[ascend] lights load failed', e));

/* ---------- loop ---------- */
let curP = 0, curX = STOPS_X[0].v, curY = STOPS_Y[0].v, curS = STOPS_S[0].v, spinPhase = 0;
let last = performance.now();

// Perf: read the page height only when it changes, not every frame (avoids forced layout).
// (The host measures it and keeps state.maxScroll current.)

// Perf: the torus + bloom composers render layers that hold no objects, so their output is
// always black. Render them once (and after a resize) instead of every frame — same image,
// two fewer full-screen scene renders + bloom chains per frame.
let sideComposersDirty = true;

// Adaptive quality: average frame time over ~1 s windows; step render scale down if slow
// (> 22 ms ≈ under 45 fps), back up if consistently fast (< 14 ms). Waits for the planet.
let qAcc = 0, qFrames = 0, qCooldown = 0;
function applyQuality() {
  const dpr = capDPR();
  renderer.setPixelRatio(dpr);
  renderer.setSize(W, H, false);
  [torusComposer, bloomComposer, finalComposer].forEach(c => { c.setPixelRatio(dpr); c.setSize(W, H); });
  resUniform.value.set(W * dpr, H * dpr);
  sideComposersDirty = true;
}
function trackQuality(frameMs) {
  if (!planetLoaded || state.hidden) return;
  if (qCooldown > 0) { qCooldown--; return; }
  qAcc += frameMs; qFrames++;
  if (qFrames < 30) return; // ~0.5 s windows (2026-12-18: was 60) so a struggling GPU is helped within ~1 s
  const avg = qAcc / qFrames; qAcc = 0; qFrames = 0;
  // Step DOWN only: re-allocating the render targets is itself a visible hitch, so the scale
  // settles once instead of oscillating up and down. Long cooldown so one slow moment doesn't count.
  if (avg > 24 && qualityIdx < QUALITY_STEPS.length - 1) { qualityIdx++; applyQuality(); qCooldown = 40; }
  // Already at the lightest scale and still under ~22 fps: this device can't animate the globe
  // smoothly, so stop re-rendering it (it keeps its last frame) and give the page the frame budget.
  else if (avg > 45 && qualityIdx === QUALITY_STEPS.length - 1) { frozen = true; }
}

let frozen = false;
// Smoothness pass (2026-12-18): when the globe is settled (no scroll travel, entry finished) the only
// motion is the slow spin, cloud drift and star twinkle, which look identical at 30 fps. So it then
// draws every other display frame, halving its GPU load and leaving the page's compositor headroom.
// Any travel (scrolling, entry, resize) switches straight back to drawing every frame. All motion
// is time-based (dt), so speeds are unchanged either way.
const SETTLED = 0.0004; // scene units moved per tick, about a tenth of a pixel
let tick = 0;
function frame(now) {
  if (frozen) return;
  env.raf(frame);
  const rawMs = now - last;
  const dt = Math.min(rawMs / 1000, 0.05);
  last = now;
  trackQuality(rawMs);

  const prevX = curX, prevY = curY, prevS = curS;
  const pTarget = clamp(state.scrollY / Math.max(1, state.maxScroll), 0, 1);
  curP += (pTarget - curP) * Math.min(1, dt * 4.5);

  const sideScale = clamp(state.width / 1200, 0.5, 1);
  const k = Math.min(1, dt * 3.2);
  curX += (sample(STOPS_X, curP) * sideScale - curX) * k;
  curY += (sample(STOPS_Y, curP) - curY) * k;
  curS += (sample(STOPS_S, curP) - curS) * k;

  let entryY = ENTRY_START_Y;
  if (planetLoaded) {
    entryT = Math.min(ENTRY_DUR, entryT + dt);
    const t = entryT / ENTRY_DUR;
    const e = 1 - Math.pow(1 - t, 3);
    entryY = Lerp(ENTRY_START_Y, 0, e);
  } else if (reduced) {
    entryY = 0;
  }
  worldGroup.position.set(curX, curY + entryY, 0);
  worldGroup.scale.setScalar(curS);

  spinPhase += dt * CONFIG.spin;
  planetGroup.rotation.y = CONFIG.initRotation + spinPhase + curP * Math.PI * 1.6;

  cloudMeshes.forEach(m => { m.rotation.y += dt * CONFIG[m.userData.spinKey]; });

  planetTime.value += dt / 12;
  cloudTime.value += dt / 20;
  starTime.value += dt;
  markerTime.value += dt;

  glowMesh.quaternion.copy(camera.quaternion);
  atmo.position.copy(camera.position);

  const moving = sideComposersDirty || Math.abs(pTarget - curP) > 0.0005 ||
    Math.abs(curX - prevX) + Math.abs(curY - prevY) + Math.abs(curS - prevS) > SETTLED ||
    (planetLoaded && entryT < ENTRY_DUR);
  tick++;
  if (!moving && (tick & 1)) return; // settled: skip this draw (state above still advanced)

  if (sideComposersDirty) {
    sideComposersDirty = false;
    camera.layers.set(LAYERS.TORUS_SCENE); torusComposer.render();
    camera.layers.set(LAYERS.BLOOM_SCENE); bloomComposer.render();
  }
  camera.layers.set(LAYERS.ENTIRE_SCENE); finalComposer.render();
}
env.raf(frame);


/* ---------- resize (called by the host) ---------- */
function resize(w, h, dpr) {
  W = w; H = h; if (dpr) hostDPR = dpr;
  sideComposersDirty = true;
  const d = capDPR();
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(d);
  renderer.setSize(W, H, false);
  [torusComposer, bloomComposer, finalComposer].forEach(c => { c.setPixelRatio(d); c.setSize(W, H); });
  resUniform.value.set(W * d, H * d);
  if (frozen) { camera.layers.set(LAYERS.ENTIRE_SCENE); finalComposer.render(); }
}
return { resize };
}
