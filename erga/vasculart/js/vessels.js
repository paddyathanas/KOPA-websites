/* TheVasculArt 3D vessels.
   heart(canvas)            the logo, rebuilt from its own outlines as 3D vessels
   stage(canvas, names, o)  glass vessels with blood flow; each scene goes from healthy (t=0) to diseased (t=1) */
(function () {
  if (!window.THREE) return;
  const T = THREE, V3 = (x, y, z) => new T.Vector3(x, y, z);
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VEIN = 0x7fb2f5, ARTERY = VEIN;
  const G = (x, m, w) => Math.exp(-(((x - m) / w) ** 2));
  const G3 = (x, m, w) => Math.exp(-(Math.abs((x - m) / w) ** 3));
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const mix = (a, b, k) => a + (b - a) * k;
  const lin = h => new T.Color(h).convertSRGBToLinear();
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  /* ---------- shared plumbing ---------- */
  function boot(canvas, fov) {
    let r;
    try { r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
    catch (e) { canvas.hidden = true; return null; }
    r.outputEncoding = T.sRGBEncoding; r.setClearColor(0, 0);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(fov, 1, .02, 60);
    const pm = new T.PMREMGenerator(r), room = new T.Scene();
    const panel = (c, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c, side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
    room.background = new T.Color(0x8b97a8);
    panel(0xffffff, 7, 3, 0, 6, 3); panel(0xffffff, 2, 7, 6, 1, 4); panel(0xdfe9f6, 2, 6, -6, 0, 3); panel(0x39455a, 12, 6, 0, -6, 0);
    scene.environment = pm.fromScene(room, .03).texture; pm.dispose();
    const key = new T.DirectionalLight(0xffffff, .9); key.position.set(2.5, 4, 5); scene.add(key);
    return { r, scene, cam, w: 0, h: 0 };
  }
  function loop(canvas, b, draw, o) {
    let seen = false, on = true, dead = false, raf = 0, last = 0, clock = 0, slow = 0, q = 1, first = true;
    const paint = dt => { draw(clock, dt); b.r.render(b.scene, b.cam); if (first) { first = false; ready(); } };
    /* the picture counts as live only when the graphics card has really finished it: the first time it may need seconds to prepare */
    const ready = () => {
      const gl = b.r.getContext(), f = gl.fenceSync && gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); let n = 0;
      const ask = () => { if (dead) return; if (f && !gl.isContextLost() && gl.getSyncParameter(f, gl.SYNC_STATUS) !== gl.SIGNALED) return setTimeout(ask, 40); if (n++ < 2) { paint(0); return requestAnimationFrame(ask); } o.live && o.live(); };
      setTimeout(ask, 0);
    };
    const size = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h || dead) return;
      b.w = w; b.h = h; b.r.setPixelRatio(Math.max(.6, Math.min(devicePixelRatio || 1, 2, Math.sqrt(o.budget / (w * h))) * q)); b.r.setSize(w, h, false);
      b.cam.aspect = w / h; o.size && o.size(w, h); b.cam.updateProjectionMatrix(); paint(0); kick();
    };
    const tick = ts => {
      raf = 0; if (!seen || !on || dead || !b.w || window.__freeze) return;
      raf = requestAnimationFrame(tick); const real = (ts - (last || ts)) / 1000;
      if (last && real < .0145) return; /* 120 and 144 Hz screens do not need twice the work */
      last = ts; clock += Math.min(.3, real);
      if (real > .034 && real < .3) { if (++slow > 14 && q > .5) { slow = 0; q *= .78; size(); } } else slow = Math.max(0, slow - 1);
      paint(Math.min(.05, real)); if (REDUCE && !o.busy()) { cancelAnimationFrame(raf); raf = 0; }
    };
    const kick = () => { if (!raf && seen && on && !dead) { last = 0; raf = requestAnimationFrame(tick); } };
    const io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; seen && kick(); }, { rootMargin: '120px' });
    const ro = new ResizeObserver(() => { if (canvas.clientWidth !== b.w || canvas.clientHeight !== b.h) size(); });
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!dead) { api.kill(); o.lost && o.lost(); } });
    const api = {
      poke: kick, size, run(v) { if (v !== on) { on = v; kick(); } },
      shot(c, dt = .016) { clock = c; paint(dt); },
      kill() { if (dead) return; dead = true; io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); b.r.dispose(); b.r.forceContextLoss && b.r.forceContextLoss(); }
    };
    io.observe(canvas); ro.observe(canvas); size(); (window.__stages = window.__stages || []).push(api); return api;
  }
  /* drag to turn; vertical swipes still scroll the page */
  function turn(el) {
    const s = { x: 0, y: 0, tx: 0, ty: 0, on: false }; let px, py;
    el.style.touchAction = 'pan-y';
    el.addEventListener('pointerdown', e => { s.on = true; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
    el.addEventListener('pointermove', e => { if (!s.on) return; s.tx += (e.clientX - px) * .009; s.ty = clamp(s.ty + (e.clientY - py) * .004, -.6, .6); px = e.clientX; py = e.clientY; s.moved && s.moved(); });
    const up = () => { s.on = false; el.classList.remove('drag'); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    s.step = () => { s.x += (s.tx - s.x) * .12; s.y += (s.ty - s.y) * .12; if (!s.on) s.ty *= .97; };
    return s;
  }

  /* ---------- a tube whose centre line and radius may change every frame ---------- */
  class Tube {
    constructor(P, R, seg = 110, rad = 26) {
      Object.assign(this, { P, R, seg, rad, C: [], N: [], B: [] });
      for (let i = 0; i <= seg; i++) { this.C.push(V3()); this.N.push(V3()); this.B.push(V3()); }
      const g = this.geo = new T.BufferGeometry(), n = (seg + 1) * (rad + 1), idx = [];
      g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('aS', new T.BufferAttribute(new Float32Array(n), 1));
      for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, c = a + rad + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); }
      g.setIndex(idx); this.last = null;
    }
    frames(t) {
      const { C, N, B, seg, P } = this, tan = V3(), prev = V3();
      for (let i = 0; i <= seg; i++) P(i / seg, t, C[i]);
      for (let i = 0; i <= seg; i++) {
        tan.subVectors(C[Math.min(seg, i + 1)], C[Math.max(0, i - 1)]).normalize();
        if (!i) { N[0].set(0, 0, 1); N[0].addScaledVector(tan, -N[0].dot(tan)).normalize(); }
        else N[i].copy(N[i - 1]).addScaledVector(tan, -N[i - 1].dot(tan)).normalize();
        B[i].crossVectors(tan, N[i]); prev.copy(tan);
      }
    }
    update(t) {
      if (this.last !== null && Math.abs(t - this.last) < .0015) return; this.last = t;
      this.frames(t); if (this.ghost) return;
      const { C, N, B, seg, rad, R, geo } = this, p = geo.attributes.position.array, n = geo.attributes.normal.array, a = geo.attributes.aS.array;
      let k = 0, m = 0; const tan = V3(), v = V3();
      for (let i = 0; i <= seg; i++) {
        const s = i / seg, s0 = Math.max(0, s - .004), s1 = Math.min(1, s + .004);
        const len = C[Math.max(0, i - 1)].distanceTo(C[Math.min(seg, i + 1)]) * seg / (Math.min(seg, i + 1) - Math.max(0, i - 1));
        tan.subVectors(C[Math.min(seg, i + 1)], C[Math.max(0, i - 1)]).normalize();
        for (let j = 0; j <= rad; j++) {
          const th = j / rad * Math.PI * 2, c = Math.cos(th), q = Math.sin(th), r = R(s, th, t), dr = (R(s1, th, t) - R(s0, th, t)) / ((s1 - s0) * len);
          v.set(N[i].x * c + B[i].x * q, N[i].y * c + B[i].y * q, N[i].z * c + B[i].z * q);
          p[k] = C[i].x + v.x * r; p[k + 1] = C[i].y + v.y * r; p[k + 2] = C[i].z + v.z * r;
          v.addScaledVector(tan, -dr).normalize(); n[k] = v.x; n[k + 1] = v.y; n[k + 2] = v.z; k += 3; a[m++] = s;
        }
      }
      geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = geo.attributes.aS.needsUpdate = true;
    }
    at(s, out, n, b) { const f = clamp(s) * this.seg, i = Math.min(this.seg - 1, f | 0), k = f - i; out.lerpVectors(this.C[i], this.C[i + 1], k); n.lerpVectors(this.N[i], this.N[i + 1], k); b.lerpVectors(this.B[i], this.B[i + 1], k); }
  }
  const line = (...pts) => { const c = new T.CatmullRomCurve3(pts.map(p => V3(...p))); return (s, t, o) => c.getPoint(s, o); };

  /* ---------- glass wall ---------- */
  const glassMat = (col, side) => new T.ShaderMaterial({
    transparent: true, depthWrite: false, side,
    uniforms: { uC: { value: new T.Color(col) }, uO: { value: 1 }, uGrow: { value: 9 }, uA: { value: [0, 1, 2].map(() => V3(99, 99, 99)) }, uB: { value: [0, 1, 2].map(() => V3(99, 98, 99)) }, uR: { value: [0, 0, 0] } },
    vertexShader: `attribute float aS; varying vec3 vN,vV,vP; varying float vS;
      void main(){ vP=position; vS=aS; vec4 m=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-m.xyz; gl_Position=projectionMatrix*m; }`,
    fragmentShader: `uniform vec3 uC; uniform float uO,uGrow; uniform vec3 uA[3],uB[3]; uniform float uR[3]; varying vec3 vN,vV,vP; varying float vS;
      float cap(vec3 p,vec3 a,vec3 b,float r){ vec3 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r; }
      void main(){
        if(vS>uGrow) discard;
        for(int i=0;i<3;i++) if(uR[i]>0. && cap(vP,uA[i],uB[i],uR[i])<0.) discard;
        vec3 n=normalize(vN),v=normalize(vV); if(!gl_FrontFacing) n=-n;
        float f=pow(1.-abs(dot(n,v)),2.1);
        vec3 h=normalize(normalize(vec3(.45,.8,.75))+v); float sp=pow(max(dot(n,h),0.),70.)*(gl_FrontFacing?1.:.25);
        vec3 h2=normalize(normalize(vec3(-.8,.1,.5))+v); sp+=.35*pow(max(dot(n,h2),0.),26.)*(gl_FrontFacing?1.:0.);
        vec3 c=mix(uC*.72,mix(uC,vec3(1.),.5),f)+sp;
        float ends=smoothstep(0.,.07,vS)*smoothstep(0.,.07,1.-vS);
        gl_FragColor=vec4(c,clamp(.15+.8*f+sp*.7,0.,1.)*uO*ends);
      }`
  });
  const cellGeo = new T.LatheGeometry([[0, -.13], [.45, -.17], [.8, -.25], [.97, -.13], [.97, .13], [.8, .25], [.45, .17], [0, .13]].map(p => new T.Vector2(Math.max(p[0], .0001), p[1])), 14);

  /* ---------- scene parts ---------- */
  class Scene3 {
    constructor() { this.g = new T.Group(); this.tubes = []; this.solids = []; this.flows = []; this.walls = []; this.extra = []; this.o = 1; }
    wall(P, R, col, seg, rad) {
      const tb = new Tube(P, R, seg, rad), mats = [glassMat(col, T.BackSide), glassMat(col, T.FrontSide)];
      mats.forEach((m, i) => { const me = new T.Mesh(tb.geo, m); me.renderOrder = i ? 4 : 1; me.frustumCulled = false; this.g.add(me); this.walls.push(m); });
      tb.mats = mats; this.tubes.push(tb); return tb;
    }
    cut(tb, i, a, b, r) { tb.mats.forEach(m => { m.uniforms.uA.value[i].set(...a); m.uniforms.uB.value[i].set(...b); m.uniforms.uR.value[i] = r; }); }
    ghost(P, R, seg) { const tb = new Tube(P, R, seg || 90, 3); tb.ghost = true; this.tubes.push(tb); return tb; }
    solid(P, R, thick, col) {
      const tb = new Tube(P, R, 110, 44), m = new T.MeshStandardMaterial({ color: lin(col), roughness: .5, metalness: 0, emissive: lin(0x6b4a12), envMapIntensity: .5, side: T.DoubleSide, transparent: true });
      const me = new T.Mesh(tb.geo, m); me.renderOrder = 2; me.frustumCulled = false; this.g.add(me); this.tubes.push(tb); this.solids.push(m);
      /* hide the parts where nothing has built up */
      const up = tb.update.bind(tb); tb.update = t => { const l = tb.last; up(t); if (l === tb.last) return; const a = tb.geo.attributes.aS.array; let k = 0; for (let i = 0; i <= 110; i++) for (let j = 0; j <= 44; j++) a[k++] = thick(i / 110, j / 44 * Math.PI * 2, t); };
      m.onBeforeCompile = s => { s.vertexShader = 'attribute float aS; varying float vK;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=aS;'); s.fragmentShader = 'varying float vK;\n' + s.fragmentShader.replace('void main() {', 'void main() { if(vK<.045 || dot(normalize(vNormal),normalize(vViewPosition))>.62) discard;'); };
      return tb;
    }
    flow(tube, n, lum, speed, size = .11) {
      const m = new T.MeshStandardMaterial({ color: lin(0xd3281f), roughness: .4, envMapIntensity: .75, metalness: 0, transparent: true }), im = new T.InstancedMesh(cellGeo, m, n);
      im.renderOrder = 3; im.frustumCulled = false; this.g.add(im); this.solids.push(m);
      const c = []; for (let i = 0; i < n; i++) c.push({ u: (i + rnd()) / n, a: rnd() * 6.283, d: Math.sqrt(rnd()) * .86, s: size * (.85 + rnd() * .3), q: new T.Quaternion().setFromEuler(new T.Euler(rnd() * 6, rnd() * 6, rnd() * 6)), w: V3(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), k: .75 + rnd() * .5, r: rnd() });
      this.flows.push({ tube, lum, speed, im, c });
    }
    step(t, clock, dt) {
      this.tubes.forEach(b => b.update(t)); this.extra.forEach(f => f(t, clock));
      const p = V3(), n = V3(), b = V3(), M = new T.Matrix4(), S = V3(), dq = new T.Quaternion();
      this.flows.forEach(f => {
        f.c.forEach((c, i) => {
          const lr = f.lum(c.u, t), v = f.speed(c.u, t, clock, c); c.u += v * c.k * dt; if (c.u > 1) c.u -= 1; if (c.u < 0) c.u += 1;
          f.tube.at(c.u, p, n, b); const rr = Math.max(0, lr - c.s * .9) * c.d, ca = Math.cos(c.a), sa = Math.sin(c.a);
          p.addScaledVector(n, rr * ca).addScaledVector(b, rr * sa);
          dq.setFromAxisAngle(c.w, dt * (.5 + Math.abs(v) * 8)); c.q.premultiply(dq);
          const e = c.s * smooth(0, .05, c.u) * smooth(1, .95, c.u) * (f.show ? f.show(c, t) : 1); S.set(e, e, e); M.compose(p, c.q, S); f.im.setMatrixAt(i, M);
        }); f.im.instanceMatrix.needsUpdate = true;
      });
    }
    fade(o) { this.g.visible = o > .01; this.walls.forEach(m => m.uniforms.uO.value = o); this.solids.forEach(m => m.opacity = o); }
  }
  const PLAQUE = 0xe6bd62;
  const S = {
    /* tortuous, swollen vein */
    varicose() {
      const s = new Scene3(), w = x => G(x, .5, .25);
      const P = (x, t, o) => o.set(.12 * Math.sin(x * 4) + t * w(x) * .5 * Math.sin(x * 27), 3 - 6 * x, t * w(x) * .38 * Math.cos(x * 21 + 1)), R = (x, th, t) => .3 * (1 + t * w(x) * .6 * (.5 + .5 * Math.sin(x * 37)));
      const v = s.wall(P, R, VEIN, 170); s.flow(v, 170, R0(R), (u, t) => -mix(.12, .025, t));
      const br = (a, b, c, d, r, ph) => { const l = line(a, b, c, d); const q = s.wall((x, t, o) => { l(x, t, o); const k = t * Math.sin(x * Math.PI) * .16; o.x += k * Math.sin(x * 30 + ph); o.z += k * Math.cos(x * 24); }, (x, th, t) => r * (1.1 - .55 * x) * (1 + t * .35 * Math.sin(x * 38 + ph)), VEIN, 90, 16); return q; };
      br([-.02, 2.35, 0], [.6, 1.95, .1], [1.05, 1.3, .1], [1.15, .3, 0], .13, 0); br([-.05, .5, 0], [-.6, .1, .1], [-.95, -.9, .05], [-1.35, -1.9, .1], .11, 2); br([.75, 1.8, .1], [1.2, 1.7, 0], [1.55, 1.35, -.1], [1.8, .75, -.1], .06, 1);
      s.anchor = [.55, -.75, .3]; return s;
    },
    /* fine web under the skin */
    spider() {
      const s = new Scene3(); seed = 23; const grow = [];
      const main = (x, t, o) => o.set(-1.5 + .25 * Math.sin(x * 5), 3 - 6 * x, -.3); const v = s.wall(main, () => .17, VEIN, 90); s.flow(v, 46, () => .16, () => -.09, .06);
      const twig = (a, ang, len, r, d) => {
        const pts = [a]; let x = a[0], y = a[1], z = a[2], an = ang; for (let i = 0; i < 4; i++) { an += (rnd() - .5) * .75; x += Math.cos(an) * len / 4; y += Math.sin(an) * len / 4; z += (rnd() - .5) * .07; pts.push([x, y, z]); }
        const tb = s.wall(line(...pts), q => r * (1 - .6 * q), VEIN, 40, 10); grow.push([tb, d]);
        if (d < 4) { const n = d < 2 ? 3 : 2; for (let i = 0; i < n; i++) twig(pts[1 + ((i + 1) % 4)], an + (i % 2 ? .75 : -.75) * (.7 + rnd() * .5), len * .68, r * .62, d + 1); }
      };
      twig([-1.4, 1.3, -.3], -.35, 1.9, .085, 0); twig([-1.3, -.5, -.3], .1, 1.9, .08, 0); twig([-1.5, -1.6, -.3], .5, 1.5, .07, 1);
      s.extra.push(t => grow.forEach(([b, d]) => b.mats.forEach(m => m.uniforms.uGrow.value = d ? clamp(t * 5.2 - d * .85 + .1, 0, 1.01) : 1.01)));
      s.anchor = [.1, -2.3, .1]; return s;
    },
    /* clot in a deep vein */
    clot() {
      const s = new Scene3(), P = (x, t, o) => o.set(.18 * Math.sin(x * 5), 3 - 6 * x, 0), R = (x, th, t) => .46 * (1 + t * .16 * G(x, .5, .16)); const v = s.wall(P, R, VEIN);
      const geo = new T.IcosahedronGeometry(1, 24), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const a = V3().fromBufferAttribute(p, i), k = 1 + .09 * Math.sin(a.x * 4.1 + 1) * Math.sin(a.y * 6.3) + .07 * Math.sin(a.z * 6.7 + 2) * Math.cos(a.y * 5.2 + a.x * 3) + .025 * Math.sin(a.x * 15) * Math.sin(a.y * 17) * Math.sin(a.z * 16); a.multiplyScalar(k); p.setXYZ(i, a.x, a.y, a.z); } geo.computeVertexNormals();
      const m = new T.MeshStandardMaterial({ color: lin(0x8a1420), roughness: .55, envMapIntensity: .6, transparent: true }), me = new T.Mesh(geo, m); me.renderOrder = 2; me.position.set(.12, .05, 0); s.g.add(me); s.solids.push(m);
      s.extra.push(t => { const k = smooth(.05, 1, t); me.visible = k > .02; me.scale.set(.06 + .37 * k, .1 + .78 * k, .06 + .36 * k); });
      s.flow(v, 210, x => .44, (u, t) => -mix(.13, .13 * (1 - .93 * G(u, .5, .4)), t)); s.flows[0].show = (c, t) => 1 - smooth(.1, .5, t) * (Math.abs(c.u - .5) < .13 ? 1 : 0);
      s.anchor = [.62, .1, .2]; return s;
    },
    /* valves that no longer close */
    valve() {
      const s = new Scene3(), P = (x, t, o) => o.set(0, 3 - 6 * x, 0), R = (x, th, t) => .46 * (1 + t * .3 * G(x, .56, .3) + .1 * G(x, .47, .05)); const v = s.wall(P, R, VEIN);
      const leaf = (y, side) => {
        const nu = 26, nv = 14, g = new T.PlaneGeometry(1, 1, nu, nv), m = new T.MeshStandardMaterial({ color: lin(0xbcd6f7), roughness: .4, side: 2, envMapIntensity: .35, transparent: true }), me = new T.Mesh(g, m); me.renderOrder = 2; s.g.add(me); s.solids.push(m);
        s.extra.push((t, c) => { const beat = .5 + .5 * Math.sin(c * 2.1), gap = mix(mix(.015, .2, beat), .27, t), r = .46 * (1 + t * .28), a = g.attributes.position; let k = 0; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const f = (i / nu - .5) * Math.PI * .98, q = j / nv, e = Math.sin(q * Math.PI / 2), bx = Math.cos(f) * r * .97, z = Math.sin(f) * r * .97 * (1 - .06 * e); a.setXYZ(k++, side * (mix(bx, gap * (.35 + .65 * Math.cos(f)), e) + .05 * Math.sin(q * 3.14)), y - .42 * Math.cos(f) * (1 - q) + q * (.36 - t * .14 * (side > 0 ? 1 : .3)), z); } a.needsUpdate = true; g.computeVertexNormals(); });
      }; [1.15, -.75].forEach(y => { leaf(y, 1); leaf(y, -1); });
      s.flow(v, 200, R0(R), (u, t, c, q) => { const b = .5 + .5 * Math.sin(c * 2.1); const up = -.2 * b; return q.r < t * .75 ? mix(up, .1, smooth(.2, .8, t)) : up * mix(1, .45, t); });
      s.anchor = [.62, 1.35, .2]; return s;
    },
    /* plaque in a leg artery */
    stenosis() {
      const s = new Scene3(), P = (x, t, o) => o.set(.22 * Math.sin(x * 4.4 - .6), 3 - 6 * x, 0), k = (x, th) => (.62 + .38 * Math.cos(th - 1.5)) * G(x, .48 + .03 * Math.sin(th * 2), .125) * (1 + .12 * Math.sin(th * 5 + x * 60));
      const v = s.wall(P, () => .5, ARTERY); const lum = (x, th, t) => .485 * (1 - .8 * t * k(x, th)); s.solid(P, lum, (x, th, t) => .8 * t * k(x, th), PLAQUE);
      s.flow(v, 230, (x, t) => .47 * (1 - .74 * t * G(x, .48, .125)), (u, t) => .2 * mix(1, .4, t) * (1 + 2.4 * t * G(u, .48, .1)));
      s.anchor = [.62, .1, .2]; return s;
    },
    /* small foot arteries */
    distal() {
      const s = new Scene3(); const tr = s.wall(line([0, 3, 0], [.05, 1.8, 0], [0, .75, 0]), () => .34, ARTERY, 60);
      const legs = [[-1, 1], [0, .9], [1, 1.1]].map(([d, k]) => { const l = line([0, .95, 0], [d * .5, .1, .1 * d], [d * .85, -1.1, .15], [d * 1.25, -3, .3]), kk = (x, th) => G(x, .4 + d * .06, .16) * (.65 + .35 * Math.cos(th)), r = .2; const w = s.wall(l, x => r * (1 - .25 * x), ARTERY, 90, 20); s.cut(w, 0, [0, 3, 0], [0, .78, 0], .335); s.cut(tr, d + 1, [0, .95, 0], [d * .5, .1, .1 * d], r * .98); s.solid(l, (x, th, t) => r * (1 - .25 * x) * .96 * (1 - .86 * t * k * kk(x, th)), (x, th, t) => .86 * t * k * kk(x, th), PLAQUE); s.flow(w, 34, (x, t) => r * .8 * (1 - .75 * t * G(x, .4 + d * .06, .16)), (u, t) => .26 * mix(1, .18, t), .06); return w; });
      s.flow(tr, 34, () => .32, (u, t) => .3 * mix(1, .3, t), .07); s.anchor = [1.15, -.7, .2]; return s;
    },
    /* abdominal aorta */
    aneurysm() {
      const s = new Scene3(), P = (x, t, o) => o.set(.06 * Math.sin(x * 6) + .1 * t * G(x, .62, .2), 3 - 4.1 * x, 0), R = (x, th, t) => .37 * (1 - .06 * x) + t * .66 * G3(x, .62, .2) * (.86 + .2 * Math.cos(th - .8));
      const a = s.wall(P, R, ARTERY, 130, 34); s.flow(a, 210, R0(R), (u, t) => .22 * (1 - .72 * t * G(u, .62, .16)), .105);
      [-1, 1].forEach((d, i) => { const l = line([d * .06, -.75, 0], [d * .36, -1.4, .04], [d * .75, -2.2, .06], [d * 1.05, -3.1, 0]); const w = s.wall(l, x => .235 - .03 * x, ARTERY, 60, 22); s.cut(w, 0, [0, 0, 0], [0, -1.0, 0], .335); s.cut(w, 1, [-d * .06, -.75, 0], [-d * .36, -1.4, .04], .225); s.cut(a, i, [d * .06, -.8, 0], [d * .36, -1.4, .04], .225); s.flow(w, 34, () => .21, () => .3, .075); });
      [-1, 1].forEach(d => { const w = s.wall(line([0, 1.75, 0], [d * .7, 1.62, -.1], [d * 1.5, 1.35, -.2]), () => .12, ARTERY, 40, 16); s.cut(w, 0, [0, 3, 0], [0, 0, 0], .36); });
      s.anchor = [1.0, .45, .3]; return s;
    },
    /* thoracic aorta: arch and descending part */
    arch() {
      const s = new Scene3(), l = line([.95, -1.2, .3], [1.0, .1, .25], [.75, 1.15, .1], [.05, 1.55, -.1], [-.6, 1.1, -.25], [-.8, .1, -.3], [-.78, -1.4, -.3], [-.75, -3.1, -.3]), R = (x, th, t) => .4 - .07 * x + t * .58 * G3(x, .7, .13) * (.86 + .2 * Math.cos(th + 2));
      const a = s.wall(l, R, ARTERY, 150, 34); s.flow(a, 230, R0(R), (u, t) => .17 * (1 - .7 * t * G(u, .7, .11)), .105);
      [[.62, 1.2, 1.0], [.12, 1.5, .25], [-.32, 1.35, -.6]].forEach(([x, y, e]) => { const w = s.wall(line([x, y, 0], [x + (e - x) * .3, 2.2, 0], [e, 3.1, .05]), () => .125, ARTERY, 40, 16); s.cut(w, 0, [.8, 1.05, .1], [.05, 1.53, -.1], .37); s.cut(w, 1, [.05, 1.53, -.1], [-.6, 1.1, -.25], .36); });
      s.anchor = [-1.3, -.2, .1, 1]; return s;
    },
    /* carotid fork */
    carotid() {
      const s = new Scene3(), c = s.wall(line([0, -3, 0], [.02, -1.6, 0], [0, -.35, 0]), x => .36 + .05 * x * x, ARTERY, 70, 28);
      const li = line([-.06, -.62, 0], [-.34, .1, .05], [-.52, 1.1, .02], [-.42, 3.1, 0]), le = line([.06, -.6, 0], [.4, .1, -.05], [.62, 1.1, 0], [.95, 3.1, .1]);
      const Ri = x => .27 + .09 * G(x, .16, .12) - .04 * x, i = s.wall(li, Ri, ARTERY, 110, 28), e = s.wall(le, x => .22 - .04 * x, ARTERY, 90, 22);
      s.cut(i, 0, [0, -3, 0], [0, -.62, 0], .385); s.cut(i, 1, [.06, -.6, 0], [.4, .1, -.05], .215); s.cut(e, 0, [0, -3, 0], [0, -.62, 0], .385); s.cut(e, 1, [-.06, -.62, 0], [-.34, .1, .05], .3); s.cut(c, 0, [-.06, -.62, 0], [-.34, .1, .05], .31); s.cut(c, 1, [.06, -.6, 0], [.4, .1, -.05], .21);
      const k = (x, th) => G(x, .27, .13) * (.66 + .34 * Math.cos(th - 2.2)) * (1 + .12 * Math.sin(th * 5 + x * 50)); s.solid(li, (x, th, t) => Ri(x) * .97 * (1 - .84 * t * k(x, th)), (x, th, t) => .84 * t * k(x, th), PLAQUE);
      s.flow(c, 60, () => .34, (u, t) => .26 * mix(1, .75, t), .08); s.flow(i, 60, (x, t) => Ri(x) * .92 * (1 - .76 * t * G(x, .27, .13)), (u, t) => .24 * mix(1, .35, t), .075); s.flow(e, 38, () => .19, () => .24, .07);
      s.anchor = [-.72, .3, .2, 1]; return s;
    },
    /* arteriovenous fistula */
    fistula() {
      const s = new Scene3(), b = y => .3 * G(y, -.2, .8);
      const Pa = (x, t, o) => { const y = 3 - 6 * x; o.set(-.62 + b(y), y, 0); }, Pv = (x, t, o) => { const y = 3 - 6 * x; o.set(.68 - b(y) + t * .22 * smooth(-.4, 1.2, y), y, .02); }, Rv = (x, th, t) => { const y = 3 - 6 * x; return .21 + t * (.24 * smooth(-1, .7, y) + .03 * Math.sin(y * 4)); };
      const a = s.wall(Pa, () => .25, ARTERY), v = s.wall(Pv, Rv, VEIN);
      const l = line([-.32, -.32, 0], [0, -.12, .02], [.42, .1, .02]), j = s.wall(l, (x, th, t) => .02 + .17 * smooth(.05, .6, t) + .05 * t * x, VEIN, 40, 22); s.cut(j, 0, [-.33, .8, 0], [-.33, -1.2, 0], .235); s.cut(j, 1, [.4, .5, 0], [.4, -1.2, 0], .2);
      s.flow(a, 80, () => .23, (u, t) => .2, .075); s.flow(v, 90, R0(Rv), (u, t) => -mix(.07, .17, t), .08);
      const g = s.ghost((x, t, o) => { if (x < .42) Pa(x / .42 * .55, t, o); else if (x < .54) l((x - .42) / .12, t, o); else Pv(mix(.485, 0, (x - .54) / .46), t, o); }, () => .1, 120);
      s.flow(g, 70, (x, t) => x < .54 ? .13 : .13 + .16 * t, (u, t) => .26, .078); s.flows[2].show = (c, t) => smooth(.35, .7, t);
      s.anchor = [.95, -.1, .2]; return s;
    }
  };
  function R0(R) { return (x, t) => Math.min(R(x, 0, t), R(x, 3.1, t), R(x, 1.6, t)) * .95; }

  function stage(canvas, names, o = {}) {
    const b = boot(canvas, 34); if (!b) return null;
    const spin = turn(canvas), v = V3(), labels = o.labels || [], list = [];
    let idx = o.index || 0, manual = o.single ? 0 : 1, dir = 1, hold = !o.single, moving = true;
    const build = i => { if (list[i]) return list[i]; seed = 7; const s = list[i] = S[names[i]](); s.op = 0; s.t = 0; s.fade(0); b.scene.add(s.g); return s; };
    build(idx);
    const size = (w, h) => { b.cam.position.set(0, 0, 9.4 * Math.max(1, .92 / (w / h))); };
    const L = loop(canvas, b, (clock, dt) => {
      spin.step(); build(idx); moving = false; const narrow = innerWidth < 900;
      names.forEach((_, i) => {
        const s = list[i], lb = labels[i]; if (!s) return; const act = i === idx, ease = k => REDUCE || o.now ? 1 : 1 - Math.exp(-dt * k);
        s.op += ((act ? 1 : 0) - s.op) * ease(act ? 7 : 13); if (act && s.op > .995) s.op = 1;
        if (o.single) s.t += (manual - s.t) * ease(8); else if (!act) { if (s.op < .02) { s.op = 0; s.t = 0; } } else if (!hold && s.op > .25) s.t = REDUCE || o.now ? 1 : Math.min(1, s.t + dt / 1.7);
        if (s.op !== (act ? 1 : 0) || (act && s.t < 1)) moving = true;
        s.fade(s.op); if (s.op) {
          s.g.position.set(narrow ? (s.anchor[3] ? .7 : -.95) : 0, (act ? -1 : 1) * dir * (1 - s.op) * 1.3, 0);
          s.g.rotation.set(spin.y + .1, spin.x + .28 * Math.sin(clock * .28 + i), 0); s.step(o.single ? s.t : smooth(0, 1, s.t), clock, dt);
        }
        if (lb) { const vis = act && s.op > .6 && s.t > .55; lb.classList.toggle('on', vis); if (vis) { s.g.updateMatrixWorld(); v.set(s.anchor[0], s.anchor[1], s.anchor[2]).applyMatrix4(s.g.matrixWorld).project(b.cam); const lf = s.anchor[3]; lb.classList.toggle('l', !!lf); lb.style.transform = `translate(${((v.x + 1) / 2 * b.w).toFixed(1)}px,${((1 - v.y) / 2 * b.h).toFixed(1)}px)` + (lf ? ' translateX(-100%)' : ''); } }
      });
    }, { budget: 1.15e6, size, lost: o.lost, live: o.live, busy: () => moving });
    spin.moved = L.poke;
    /* get the other scenes ready while nothing is happening */
    const idle = window.requestIdleCallback || (f => setTimeout(f, 120)); let n = 0;
    const next = () => { while (n < names.length && list[n]) n++; if (n < names.length && !L.dead && !window.__freeze) { build(n); idle(next, { timeout: 900 }); } else if (!L.dead && !window.__freeze) b.r.compile(b.scene, b.cam); }; names.length > 1 && idle(next);
    return { go(i) { if (i !== idx) { dir = i > idx ? 1 : -1; idx = i; L.poke(); } }, start(on) { if (hold === !on) return; hold = !on; if (hold) list[idx].t = 0; L.poke(); }, amount(x) { manual = x; L.poke(); }, run: L.run, kill() { L.dead = true; L.kill(); } };
  }

  /* ---------- the logo as vessels ---------- */
  function heart(canvas, paths, o) {
    const api = { free: false };
    const b = boot(canvas, 30); if (!b) return null;
    const cup = (x, y) => -.42 * (x * x) + .1, placed = [], group = new T.Group(); b.scene.add(group);
    const u = { uG: { value: 9 }, uT: { value: 0 } };
    const mat = c => new T.ShaderMaterial({
      uniforms: { uC: { value: new T.Color(c) }, uG: u.uG, uT: u.uT },
      vertexShader: `attribute float aS; uniform float uT; varying float vS; varying vec3 vN,vV;
        void main(){ vS=aS; float w=mod(uT*.55-aS*.42,1.9); vec3 p=position+normal*.009*(exp(-pow((w-.25)/.07,2.))+.55*exp(-pow((w-.45)/.07,2.)));
          vec4 m=modelViewMatrix*vec4(p,1.); vN=normalMatrix*normal; vV=-m.xyz; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform vec3 uC; uniform float uG; varying float vS; varying vec3 vN,vV;
        void main(){ if(vS>uG) discard; vec3 n=normalize(vN),v=normalize(vV);
          float d=.5+.5*dot(n,normalize(vec3(.35,.75,.6))), f=pow(1.-max(dot(n,v),0.),3.);
          vec3 h=normalize(normalize(vec3(.62,.5,.6))+v), h2=normalize(normalize(vec3(-.95,-.1,.3))+v);
          float s=pow(max(dot(n,h),0.),60.)*.62, s2=pow(max(dot(n,h2),0.),40.)*.2;
          vec3 c=uC*(.5+.72*d); c=mix(c,uC*1.5+.12,f*.45); c+=s*mix(vec3(1.),uC,.25)+s2; gl_FragColor=vec4(c,1.); }`
    });
    const mats = { v: mat(0x003f8a), a: mat(0x4f9f38) }; let dive = null, maxS = 0;
    paths.forEach(e => {
      let q = e.p.map(a => a.slice()); for (let k = 0; k < 3; k++) q = q.map((a, i) => i && i < q.length - 1 ? a.map((v, j) => (q[i - 1][j] + 2 * v + q[i + 1][j]) / 4) : a); const crescent = q.some(a => Math.abs(a[0]) > .82); let d0 = 0, z0 = 0, away = 0;
      const ends = [q[0], q[q.length - 1]].map(a => { let m = [9]; placed.forEach(c => { if (c.c === e.c && !c.cr) { const k = Math.hypot(c.x - a[0], c.y - a[1]); if (k < m[0]) m = [k, c]; } }); return m; });
      let bridge = null;
      if (!crescent && Math.min(ends[0][0], ends[1][0]) < .09) { if (ends[1][0] < ends[0][0]) { q.reverse(); ends.reverse(); } const c = ends[0][1]; d0 = c.s; z0 = c.z; away = (q[q.length - 1][0] * 3 % 1 > 0 ? 1 : -1) * .32 * (placed.length % 2 ? 1 : -1); q[0] = [c.x, c.y, Math.min(q[0][2], c.r * .97)]; if (ends[1][0] < .06 && ends[1][1].id !== c.id) { bridge = ends[1][1]; q[q.length - 1] = [bridge.x, bridge.y, Math.min(q[q.length - 1][2], bridge.r * .8)]; } }
      else if (q[0][1] > q[q.length - 1][1]) q.reverse();
      let len = 0; const pts = q.map((a, i) => { if (i) len += Math.hypot(a[0] - q[i - 1][0], a[1] - q[i - 1][1]); const z = bridge ? mix(z0, bridge.z, i / (q.length - 1)) : crescent ? cup(a[0]) : d0 || away ? z0 + away * 1.5 * len * len / (len + .12) : (e.c === 'v' ? 1 : -1) * .13 * Math.sin(a[1] * 2.6); const o = { c: e.c, x: a[0], y: a[1], z, s: d0 + len, r: a[2], cr: crescent, id: e }; return o; });
      placed.push(...pts); const cv = new T.CatmullRomCurve3(pts.map(a => V3(a.x, a.y, a.z))), n = pts.length - 1;
      const rAt = s => { const f = s * n, i = Math.min(n - 1, f | 0), k = f - i, r = mix(pts[i].r, pts[i + 1].r, k), capE = r / (len || 1), t0 = clamp(s / capE), t1 = clamp((1 - s) / capE); return r * (d0 ? 1 : Math.sqrt(1 - (1 - t0) ** 2)) * Math.sqrt(1 - (1 - t1) ** 2) + .0001; };
      const tb = new Tube((s, t, o) => { const f = s * n, i = Math.min(n - 1, f | 0); cv.getPoint(s, o); }, s => rAt(s), Math.max(14, Math.round(len * 110)), len > .5 ? 20 : 10); tb.update(0);
      const a = tb.geo.attributes.aS.array; for (let i = 0; i < a.length; i++) a[i] = d0 + a[i] * len; maxS = Math.max(maxS, d0 + len);
      const me = new T.Mesh(tb.geo, mats[e.c]); me.frustumCulled = false; group.add(me);
      if (e.c === 'v' && !crescent && !d0 && !dive) { dive = pts.reduce((m, p) => p.r > m.r ? p : m, pts[0]); }
    });
    const spin = turn(canvas); let d = 0, mx = 0, my = 0, ex = 0, ey = 0, z0 = 5, cx = 0, cy = 0, unit = 1, calm = 0; const look = V3(), TAN = Math.tan(Math.PI / 12);
    if (matchMedia('(hover:hover)').matches) canvas.closest('section').addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    const size = (w, h) => { const f = o.frame(w, h); unit = Math.min(f.h / 2.06, f.w / 1.86); z0 = h / 2 / (unit * TAN); cx = f.x; cy = f.y; };
    const L = loop(canvas, b, (clock, dt) => {
      if (api.free) calm = Math.min(1, calm + dt / 1.6); const m = smooth(0, 1, calm); u.uT.value = REDUCE ? -9 : clock;
      spin.step(); ex += (mx - ex) * .06; ey += (my - ey) * .06; const k = d;
      group.rotation.set((spin.y + ey * .25 * m) * (1 - k), (spin.x + m * (ex * .7 + (REDUCE ? 0 : .32 * Math.sin(clock * .5)))) * (1 - k), 0);
      const z = Math.exp(mix(Math.log(z0), Math.log(.13), k)); look.set(dive.x * k, dive.y * k, dive.z * k); b.cam.position.set(look.x, look.y, look.z + z); b.cam.rotation.set(0, 0, 0);
      const f = 1 - smooth(0, .75, k); b.cam.setViewOffset(b.w, b.h, (b.w / 2 - cx) * f, (b.h / 2 - cy) * f, b.w, b.h);
    }, { budget: 1.7e6, size, lost: o.lost, live: o.live, busy: () => false });
    spin.moved = L.poke; const rect = () => ({ x: cx, y: cy, h: unit * 1.991 * 1.015 });
    api.set = x => { d = clamp(x); L.poke(); }; api.rect = rect; api.run = L.run; api.kill = L.kill; api.size = L.size; return api;
  }
  window.Vessels = { stage, heart, REDUCE };
})();
