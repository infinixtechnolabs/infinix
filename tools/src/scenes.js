/* Three.js scenes: "arm" (gateway), "lab" (Technolabs hero) and "car" (Game Studio garage).
   Rebuild: npm i three@0.180 esbuild && npx esbuild tools/src/scenes.js --bundle --minify --format=iife --outfile=assets/vendor/scenes.js */
import { WebGLRenderer, Scene, PerspectiveCamera, PMREMGenerator, Group, Mesh, PlaneGeometry, MeshBasicMaterial, CanvasTexture, Color, DirectionalLight, ACESFilmicToneMapping, Points, BufferGeometry, Float32BufferAttribute, PointsMaterial, LineSegments, LineBasicMaterial, AdditiveBlending, Box3, Vector3, MathUtils, MeshStandardMaterial, BoxGeometry, BackSide, PointLight } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const models = {};
function model(name, root) {
  return models[name] || (models[name] = new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = root + 'assets/models/' + name + '.js'; s.onerror = no;
    s.onload = () => { const b = atob(self.INFINIX_MODELS[name]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); delete self.INFINIX_MODELS[name]; new GLTFLoader().parse(u.buffer, '', g => ok(g.scene), no); };
    document.head.appendChild(s);
  }));
}
const blob = (r, g, b, a) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), k = x.createRadialGradient(64, 64, 4, 64, 64, 64); k.addColorStop(0, `rgba(${r},${g},${b},${a})`); k.addColorStop(1, `rgba(${r},${g},${b},0)`); x.fillStyle = k; x.fillRect(0, 0, 128, 128); return new CanvasTexture(c); };
const shadow = (w, d, a = .5) => { const m = new Mesh(new PlaneGeometry(w, d), new MeshBasicMaterial({ map: blob(6, 24, 60, a), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .01; return m; };
/* strip-light studio for the car */
function garageEnv() {
  const s = new Scene(); s.add(new Mesh(new BoxGeometry(20, 10, 20), new MeshBasicMaterial({ color: 0x05070d, side: BackSide })));
  const strip = (x, y, z, w, h, d, c, k) => { const m = new MeshBasicMaterial(); m.color.set(c).multiplyScalar(k); const o = new Mesh(new BoxGeometry(w, h, d), m); o.position.set(x, y, z); s.add(o); };
  strip(0, 4.8, 0, 1.4, .1, 14, '#ffffff', 9); strip(-4, 4.6, 0, .5, .1, 14, '#cfe2ff', 6); strip(4, 4.6, 0, .5, .1, 14, '#cfe2ff', 6); strip(-9.8, 1.6, 0, .1, .6, 16, '#1e8bff', 8); strip(9.8, 1.6, 0, .1, .6, 16, '#ff2d6b', 7); strip(0, 1.4, -9.8, 16, .4, .1, '#8fb8ff', 4); return s;
}
export function mount(canvas, kind, o) {
  const dark = kind === 'car', R = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = dark ? 1.05 : 1.0; let dpr = Math.min(devicePixelRatio || 1, matchMedia('(pointer:coarse)').matches ? 1.5 : 1.75);
  const S = new Scene(), cam = new PerspectiveCamera(30, 1, .1, 100), pm = new PMREMGenerator(R); S.environment = pm.fromScene(dark ? garageEnv() : new RoomEnvironment(), .03).texture; S.environmentIntensity = dark ? 1.1 : .75; pm.dispose();
  const key = new DirectionalLight(0xffffff, dark ? .6 : 1.9); key.position.set(5, 9, 6); S.add(key);
  const root = new Group(); S.add(root); let tick = () => {}, layout = () => {}, alive = true, on = true, raf = 0, last = 0, t = 1.2, slow = 0, frames = 0; const mouse = { x: 0, y: 0, sx: 0, sy: 0 }, api = {};
  const mv = e => { const b = canvas.getBoundingClientRect(); mouse.x = MathUtils.clamp((e.clientX - b.left) / b.width * 2 - 1, -1.5, 1.5); mouse.y = MathUtils.clamp((e.clientY - b.top) / b.height * 2 - 1, -1.5, 1.5); }; if (!o.reduced) addEventListener('pointermove', mv, { passive: true });

  const armRig = arm => { const j = [1, 2, 3, 4].map(i => { let f; arm.traverse(n => { if (n.name === 'J_e00' + i || n.name === 'J_e.00' + i) f = n; }); return f; }); return (time, mx = 0) => { const s = Math.sin, k = time * .55; j[0].rotation.y = -.75 + .55 * s(k) + mx * .35; j[1].rotation.x = .28 + .22 * s(k * 1.3 + 1); j[2].rotation.x = 1.15 + .3 * s(k * .9 + 2); j[3].rotation.x = .95 + .3 * s(k * 1.6); }; };
  const ready = kind === 'car' ? model('car', o.root).then(g => {
    const car = g.clone(true), pt = []; car.traverse(n => { if (n.isMesh && /paint/.test(n.material.name)) { n.material = n.material.clone(); pt.push(n.material); } }); car.rotation.y = 0; root.add(car);
    const sh = shadow(3.4, 6.4, 1); root.add(sh); const glow = new Mesh(new PlaneGeometry(11, 11), new MeshBasicMaterial({ map: blob(40, 110, 255, .28), transparent: true, depthWrite: false, blending: AdditiveBlending })); glow.rotation.x = -Math.PI / 2; root.add(glow);
    api.set = c => { pt.forEach(m => m.color.set(c)); draw(); }; if (o.paint) api.set(o.paint);
    let yaw = 2.45, vel = 0, drag = null, idle = 0; const dn = e => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.classList.add('grab'); }, mm = e => { if (drag != null) { vel = (e.clientX - drag) * .006; yaw += vel; drag = e.clientX; idle = 0; if (o.reduced) { root.rotation.y = yaw; draw(); } } }, up = () => { drag = null; canvas.classList.remove('grab'); };
    canvas.addEventListener('pointerdown', dn); canvas.addEventListener('pointermove', mm); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); api.turn = d => { yaw += d; idle = 0; root.rotation.y = yaw; draw(); };
    tick = (time, dt) => { if (drag == null) { vel *= .94; yaw += vel; idle += dt; if (idle > 1.2) yaw += dt * .16; } root.rotation.y = yaw; };
    layout = a => { const wide = a > 1.35; cam.position.set(0, 1.7, wide ? 10.2 : MathUtils.clamp(13 / Math.max(a, .5), 10, 20)); cam.lookAt(wide ? -1.75 : 0, wide ? .55 : .5, 0); };
  }) : model('kit', o.root).then(g => {
    const get = n => g.getObjectByName(n).clone(true), arm = get('J_e'); const rig = armRig(arm);
        const fit = (n, s) => { const m = get(n), b = new Box3().setFromObject(m), c = b.getCenter(new Vector3()), z = b.getSize(new Vector3()), k = s / Math.max(z.x, z.y, z.z), w = new Group(); m.position.sub(c); const i = new Group(); i.scale.setScalar(k); i.add(m); w.add(i); return w; };
    if (kind === 'arm') { const pcb = fit('PCB', 1.75), gear = fit('GEAR', 1.15); gear.children[0].rotation.x = Math.PI / 2; arm.position.set(.55, 0, 0); const s0 = shadow(6, 6, .55); s0.position.x = .55; root.add(arm, s0, pcb, gear); tick = time => { rig(time, mouse.sx); root.rotation.y = mouse.sx * .1; pcb.position.set(-1.75, 3.25 + Math.sin(time * .9) * .12, .4); pcb.rotation.set(.75, .5 + Math.sin(time * .4) * .2, .1); gear.position.set(-2.3, 5.0 + Math.sin(time * .7 + 1) * .1, 0); gear.rotation.set(.1, .45, time * .5); }; layout = a => { const small = canvas.clientWidth < 460; pcb.visible = gear.visible = !small; cam.position.set(0, 3.8, small ? 13.5 / Math.min(1, Math.max(a, .45) / .62) : 14.6); cam.lookAt(small ? .55 : -.25, small ? 2.6 : 2.75, 0); }; return; }
    arm.position.set(1.7, 0, -1); const pcb = fit('PCB', 2.9), gear = fit('GEAR', 1.5), imp = fit('IMPELLER', 1.6); gear.children[0].rotation.x = Math.PI / 2; pcb.position.set(-.75, .75, 1.9); gear.position.set(-1.5, 4.5, -.6); imp.position.set(4.1, 1.0, 1.7); const s1 = shadow(6, 6, .5), s2 = shadow(4.6, 3.6, .4), s3 = shadow(2.4, 2.4, .4); s1.position.set(1.7, .01, -1); s2.position.set(-.75, .02, 1.9); s3.position.set(4.1, .02, 1.7);
    /* AI layer: a small node network behind the arm */
    const N = 46, P = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; for (let i = 0; i < N; i++) P.push(new Vector3((rnd() - .5) * 9 + 1.2, .8 + rnd() * 5.6, -2.6 - rnd() * 2.4)); const L = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (P[i].distanceTo(P[j]) < 1.7) L.push(P[i], P[j]);
    const pg = new BufferGeometry().setFromPoints(P), lg = new BufferGeometry().setFromPoints(L), dot = blob(10, 107, 216, 1); const net = new Group(); net.add(new Points(pg, new PointsMaterial({ size: .2, map: dot, transparent: true, depthWrite: false })), new LineSegments(lg, new LineBasicMaterial({ color: 0x0a6bd8, transparent: true, opacity: .22 }))); const pulse = new Points(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(new Float32Array(24), 3)), new PointsMaterial({ size: .34, color: 0x1e8bff, map: dot, transparent: true, depthWrite: false })); net.add(pulse);
    /* scan line over the board */
    const scan = new Mesh(new PlaneGeometry(.04, 2.1), new MeshBasicMaterial({ color: 0x1e8bff, transparent: true, opacity: .8 })); scan.rotation.x = -Math.PI / 2; const sg = new Mesh(new PlaneGeometry(.8, 2.3), new MeshBasicMaterial({ map: blob(30, 139, 255, .5), transparent: true, depthWrite: false })); sg.rotation.x = -Math.PI / 2; const scanG = new Group(); scanG.add(scan, sg); scanG.position.y = -.02; pcb.add(scanG);
    root.add(arm, pcb, gear, imp, s1, s2, s3, net);
    tick = time => { rig(time, mouse.sx); root.rotation.y = -.18 + mouse.sx * .1; root.rotation.x = mouse.sy * .02; pcb.position.y = .95 + Math.sin(time * .9) * .09; pcb.rotation.set(.16, .35, 0); gear.rotation.z = time * .5; gear.rotation.y = .35; gear.position.y = 4.5 + Math.sin(time * .7 + 1) * .12; imp.rotation.y = time * .8; imp.position.y = 1.05 + Math.sin(time * .8 + 2) * .08; scanG.position.x = Math.sin(time * .8) * 1.4; const a = pulse.geometry.attributes.position; for (let i = 0; i < 8; i++) { const q = ((time * .5 + i * .37) % 1), k = (Math.floor(time * .5 + i * .37) * 13 + i * 29) % (L.length / 2) * 2; const v = L[k], w = L[k + 1]; a.setXYZ(i, v.x + (w.x - v.x) * q, v.y + (w.y - v.y) * q, v.z + (w.z - v.z) * q); } a.needsUpdate = true; };
    layout = a => { const z = a < .75 ? 24 : a < 1.1 ? 20 : a > 1.6 ? 16.5 : 17.5; cam.position.set(0, 4.6, z); cam.lookAt(a < 1.1 ? 1.2 : .9, 2.6, 0); };
  });
  const draw = () => R.render(S, cam);
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; R.setPixelRatio(dpr); R.setSize(w, h, false); cam.aspect = w / h; layout(cam.aspect); cam.updateProjectionMatrix(); draw(); };
  const loop = n => { raf = 0; if (!alive || !on) return; const dt = Math.min(.05, (n - last) / 1000 || .016), real = n - last; last = n; t += dt; mouse.sx += (mouse.x - mouse.sx) * .05; mouse.sy += (mouse.y - mouse.sy) * .05; tick(t, dt); draw(); if (real > 34 && real < 400) slow++; if (++frames === 90) { if (slow > 45 && dpr > .8) { dpr *= .7; size(); } frames = slow = 0; } raf = requestAnimationFrame(loop); };
  const go = () => { if (!raf && alive && on && !o.reduced && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const io = new IntersectionObserver(e => { on = e[0].isIntersecting; go(); }), ro = new ResizeObserver(size); document.addEventListener('visibilitychange', go);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); alive = false; o.fail && o.fail(); });
  ready.then(() => { if (!alive) return; tick(t, 0); size(); ro.observe(canvas); io.observe(canvas); canvas.classList.add('ready'); go(); }).catch(e => { alive = false; o.fail && o.fail(e); });
  api.ready = ready; api.destroy = () => { alive = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', mv); document.removeEventListener('visibilitychange', go); R.dispose(); R.forceContextLoss(); };
  return api;
}
self.INFINIX_SCENES = { mount };
