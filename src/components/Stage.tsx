"use client";

import { useEffect, useRef } from "react";
import { COUNT, getForm, hasForm, HOT, keepForm, portrait, SHAPES, words, type Form } from "@/lib/forms";
import { POSE, RISE, scene } from "@/lib/scenes";

const VERT = `#version 300 es
in vec3 v; in vec3 n; in vec4 pA; in vec4 pB; in vec4 cA; in vec4 cB; in vec4 q; in vec3 s;
uniform vec2 R; uniform vec4 SA; uniform vec4 SB; uniform vec2 P; uniform float K; uniform vec3 Q; uniform float G; uniform float m; uniform float T; uniform vec2 M;
out vec4 col; out vec3 nor; out vec2 uv;
mat3 ry(float a){float c=cos(a),d=sin(a);return mat3(c,0,-d,0,1,0,d,0,c);}
mat3 rx(float a){float c=cos(a),d=sin(a);return mat3(1,0,0,0,c,d,0,-d,c);}
// Blocks with a negative alpha travel along x, vanish at both ends, and show their colour only past the checkpoint.
vec4 go(vec4 p,vec4 c){if(c.a>=0.)return p;float x=mod(p.x-T*c.a,4.9);return vec4(x-4.22,p.yz,p.w*smoothstep(0.,.1,x)*smoothstep(4.9,4.82,x));}
vec3 ink(vec4 p,vec4 c){return c.a<0.&&p.x<.32?vec3(.96,.94,.91):c.rgb;}
void main(){
  vec4 a=go(pA,cA),b=go(pB,cB);
  float t=clamp(m*1.75-s.x*.75,0.,1.); t=t*t*(3.-2.*t);
  // G builds the opening name from left to right.
  float up=smoothstep(0.,.3,G-a.x-.5-s.y*.12); a.w*=up; a.y-=(1.-up)*.12;
  // Q is a shockwave: where it started and how far it has rolled.
  vec2 away=b.xy*SB.z+SB.xy-Q.xy; float reach=length(away);
  float hit=Q.z>0.?exp(-pow((reach-Q.z)/120.,2.))*clamp(cB.a,0.,1.):0.;
  float k=sin(3.14159*t);
  vec3 c=mix(rx(P.x)*ry(SA.w)*a.xyz*SA.z+vec3(SA.xy,0.),rx(P.y)*ry(SB.w)*b.xyz*SB.z+vec3(SB.xy,0.),t);
  c+=(s-.5)*k*R.y*.75*K; c.z+=k*180.*K;
  c.xy+=away/max(reach,1.)*hit*16.*(.3+s.x); c.z+=hit*90.*(.25+s.y);
  float size=mix(a.w*SA.z,b.w*SB.z,t);
  col=vec4(mix(ink(a,cA),ink(b,cB),t),clamp(mix(cA.a,cB.a,t),0.,1.));
  float d=distance(c.xy,M);
  float lift=exp(-d*d/16000.)*(1.-k);
  c.z+=lift*(col.a>.5?45.:26.)*(.4+s.y);
  c.xy+=sin(T*.5+s.yz*40.)*(1.-col.a)*(1.-k)*1.2;
  mat3 rot=rx(mix(P.x,P.y,t))*ry(mix(SA.w,SB.w,t)+(k*K*9.+hit*1.2)*(s.y-.5)+lift*col.a*(s.z-.5)*.5)*rx((k*K*9.+hit*1.2)*(s.z-.5)+lift*col.a*(s.x-.5)*.5);
  vec3 w=c+rot*(v*size*mix(.94,1.,col.a));
  float p=(1500.-w.z)/1500.;
  gl_Position=vec4(w.xy*2./R,-w.z/5000.*p,p);
  nor=rot*n;
  uv=n.z>.5?q.xy+vec2(v.x+.5,.5-v.y)*q.zw:q.xy+q.zw*.5;
}`;
const FRAG = `#version 300 es
precision highp float;
in vec4 col; in vec3 nor; in vec2 uv; uniform sampler2D I; out vec4 o;
void main(){
  vec3 N=normalize(nor);
  float L=.34+.66*max(0.,dot(N,normalize(vec3(-.45,.6,.8))))+.12*max(0.,N.x);
  vec4 px=texture(I,uv);
  vec3 c=mix(col.rgb*L*1.12,px.rgb*mix(1.,L*1.15,step(N.z,.985)),clamp(col.a,0.,1.));
  float a=mix(1.,px.a,clamp(col.a,0.,1.)); // see-through around the hair, so the page itself is the background
  o=vec4(c*a,a);
}`;

// One cube: position and normal for the 4 corners of each side, and the order that draws them.
const CUBE = (() => {
  const out: number[] = [];
  for (const [ax, sg] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]]) {
    const n = [0, 0, 0]; n[ax] = sg;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const p = [0, 0, 0]; p[ax] = sg / 2; p[(ax + 1) % 3] = a / 2; p[(ax + 2) % 3] = b / 2;
      out.push(...p, ...n);
    }
  }
  return new Float32Array(out);
})();
const ORDER = Uint8Array.from({ length: 36 }, (_, i) => Math.floor(i / 6) * 4 + [0, 1, 2, 0, 2, 3][i % 6]);
const SCENES = ["path", "net:flood", "crowd:today", "crowd:better", "crowd:final"];

type Pose = { name: string; el: HTMLElement | null; whole?: boolean };

/**
 * The one 3D object that runs through the page. Any element with data-form is a slot for it:
 * when a slot reaches the middle of the screen, the blocks fly there and become that form.
 * It also carries the page colour (data-bg) and brings text in as it is reached (data-in).
 */
export default function Stage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const back = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll("[data-in]").forEach((e) => seen.observe(e));
    const tone = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) back.current!.style.backgroundColor = (e.target as HTMLElement).dataset.bg!; }), { rootMargin: "-50% 0px -49% 0px" });
    // A story changes its colour while it stays on screen.
    const turn = new MutationObserver((ms) => ms.forEach(({ target }) => { tone.unobserve(target as HTMLElement); tone.observe(target as HTMLElement); }));
    document.querySelectorAll("[data-bg]").forEach((e) => { tone.observe(e); turn.observe(e, { attributeFilter: ["data-bg"] }); });
    // The ringing phone rests while it is out of sight. An endless animation keeps the whole page busy.
    const live = new IntersectionObserver(([e]) => e.target.classList.toggle("live", e.isIntersecting));
    live.observe(document.querySelector("#thehro")!);
    return () => { seen.disconnect(); tone.disconnect(); turn.disconnect(); live.disconnect(); };
  }, []);

  useEffect(() => {
    const c = canvas.current!;
    const gl = c.getContext("webgl2", { antialias: true, alpha: true });
    const root = document.documentElement.classList, still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Only a fresh visit to the top of the page gets the opening. Everyone else, and anyone on a slow connection, gets the page at once.
    if (!gl || still || scrollY > 10 || location.hash) root.add("on");
    const late = setTimeout(() => { if (!root.contains("gl")) root.add("on"); }, Math.max(0, 1800 - performance.now()));
    if (!gl) return () => clearTimeout(late); // without 3D the plain photo stays in place
    const img = new Image();
    let raf = 0, dead = false;
    const worker = new Worker(new URL("../lib/forms.worker.ts", import.meta.url));
    worker.onmessage = (e) => keepForm(e.data.name, e.data.form);
    worker.postMessage(Object.keys(SHAPES));
    // The hero already downloads a small version of the photo, so the blocks reuse that file.
    const shown = document.querySelector<HTMLImageElement>(".photo img")!;
    // decode() also fails when the browser swaps to another size meanwhile, so load whichever file it settled on.
    shown.decode().catch(() => {}).then(() => { img.src = shown.currentSrc || "/affan.webp"; return Promise.all([img.decode(), document.fonts.ready]); }).then(() => !dead && start()).catch((e) => { root.add("on"); console.error(e); });

    const start = () => {
      const prog = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const sh = gl.createShader(type)!;
        gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { root.add("on"); return console.error(gl.getProgramInfoLog(prog)); }
      gl.useProgram(prog);
      const loc = (a: string) => gl.getAttribLocation(prog, a), uni = (u: string) => gl.getUniformLocation(prog, u);
      const U = Object.fromEntries(["R", "SA", "SB", "P", "K", "Q", "G", "m", "T", "M"].map((u) => [u, uni(u)]));

      const cube = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, cube);
      gl.bufferData(gl.ARRAY_BUFFER, CUBE, gl.STATIC_DRAW);
      for (const [a, off] of [["v", 0], ["n", 12]] as const) { gl.enableVertexAttribArray(loc(a)); gl.vertexAttribPointer(loc(a), 3, gl.FLOAT, false, 24, off); }

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ORDER, gl.STATIC_DRAW);

      const slot = (a: string, size: number) => {
        const buf = gl.createBuffer(), l = loc(a);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, COUNT * size * 4, gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(l, 1);
        return (d: Float32Array) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d); };
      };
      const put = { pA: slot("pA", 4), pB: slot("pB", 4), cA: slot("cA", 4), cB: slot("cB", 4), q: slot("q", 4), s: slot("s", 3) };
      put.s(Float32Array.from({ length: COUNT * 3 }, () => Math.random()));

      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.enable(gl.DEPTH_TEST);

      const small = document.createElement("canvas"), side = 128;
      small.width = small.height = side;
      const pen = small.getContext("2d")!;
      pen.drawImage(img, 0, 0, side, side);
      const mask = pen.getImageData(0, 0, side, side).data;
      const solid = (u: number, v: number) => (u < 0 || v < 0 || u >= 1 || v >= 1 ? 0 : mask[(Math.floor(v * side) * side + Math.floor(u * side)) * 4 + 3] / 255);

      let W = 0, H = 0, face: ReturnType<typeof portrait> | null = null, faceKey = "", m = 1, last = performance.now();
      let opening = false, shot = 0, wave = -1, ox = 0, oy = 0; // the shockwave runs from 0 to 1, and -1 means there is none
      const touch = matchMedia("(pointer: coarse)").matches, least = touch ? 0.75 : 1;
      let detail = touch ? 1 : 1.25, slow = 0; // sharpness, lowered on devices that cannot keep up
      const slots = [...document.querySelectorAll<HTMLElement>("[data-form]")].map((el) => [el, el.closest("section, footer")!] as const);
      let want: Pose, looked = -1, wait = 0;
      let mx = -9999, my = -9999, tx = 0, tilt = 0;
      let A: Pose = { name: "cloud", el: null }, B: Pose = A;

      const load = (p: Pose, pos: "pA" | "pB", col: "cA" | "cB") => {
        let f: Form;
        if (p.name === "portrait" && p.el) {
          const r = p.el.getBoundingClientRect(), key = `${Math.round(r.width)}x${Math.round(r.height)}`;
          if (key !== faceKey || !face) { face = portrait(r.width, r.height, img.width, img.height, W >= 1024 ? "left" : "bottom", solid); faceKey = key; }
          put.q(face.uv);
          f = p.whole ? face.whole : face.form;
        } else if (/^(text|bad):/.test(p.name)) f = words(p.name.slice(p.name.indexOf(":") + 1), getComputedStyle(document.querySelector("h1")!).fontFamily, p.name[0] === "b" ? HOT : undefined);
        else f = scene(p.name) ?? getForm(p.name);
        put[pos](f.pos); put[col](f.col);
      };
      const place = (p: Pose, t: number): [number, number, number, number] => {
        if (!p.el || !p.el.isConnected) return [0, 0, Math.max(W, H), 0];
        const r = p.el.getBoundingClientRect(), x = r.left + r.width / 2 - W / 2, y = H / 2 - r.top - r.height / 2;
        if (p.name === "portrait") return [x, y, r.height, tilt * 0.12];
        const held = POSE[family(p)], grow = +(p.el.dataset.grow ?? 1), base = Math.min(r.width, r.height) * 0.94 * (held?.[2] ?? 1);
        // Words may outgrow the height of their slot, but never the width of the screen.
        const size = family(p) === "text" ? Math.min(base * grow, r.width * 0.94) : W >= 1024 ? base * grow : base;
        if (p.name === "path") { const u = +p.el.dataset.at!; return [x - u * size, y - u * RISE * Math.cos(held[1]) * size, size, 0]; }
        if (held) return [x, y, size, held[0] + (still ? 0 : Math.sin(t / 2600) * 0.07) + tilt * 0.25];
        return [x, y, size, (still ? 0.35 : Math.sin(t / 2600) * 0.5) + tilt * 0.5];
      };
      const family = (p: Pose) => p.name.split(":")[0].replace(/^(doc|access|bad).*/, (_, n) => (n === "bad" ? "text" : n));
      const choose = (): Pose => {
        let best: HTMLElement | null = null, near = H * 0.7;
        slots.forEach(([el, home]) => {
          const s = home.getBoundingClientRect();
          if (s.bottom < 0 || s.top > H) return; // measuring a slot far away would lay out its whole section
          const r = el.getBoundingClientRect();
          if (!r.width) return;
          const d = Math.abs(r.top + r.height / 2 - H / 2);
          if (d < near) { near = d; best = el; }
        });
        const el = best as HTMLElement | null;
        return el && hasForm(el.dataset.form!) ? { name: el.dataset.form!, el } : { name: "cloud", el: null };
      };
      const size = () => {
        const d = Math.min(devicePixelRatio, detail), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d);
        if (c.width === w && c.height === h && W) return; // a phone hiding its address bar also reports a resize
        W = c.clientWidth; H = c.clientHeight;
        c.width = w; c.height = h;
        gl.viewport(0, 0, c.width, c.height);
        if (A.name === "portrait") load(A, "pA", "cA");
        if (B.name === "portrait") load(B, "pB", "cB");
      };
      const move = (e: PointerEvent) => { mx = e.clientX - W / 2; my = H / 2 - e.clientY; tx = mx / W; };
      const away = () => { mx = my = -9999; tx = 0; };

      // A click on the photo sends a shock through it, and the words "what breaks" crack.
      const strike = (from: { left: number; top: number; width: number; height: number }) => {
        ox = from.left + from.width / 2 - W / 2; oy = H / 2 - from.top - from.height / 2; wave = 0;
        root.remove("hit"); void c.offsetWidth; root.add("hit");
      };
      const tap = (e: MouseEvent) => { if (!opening && !still && B.name === "portrait" && !(e.target as HTMLElement).closest("a")) strike({ left: e.clientX, top: e.clientY, width: 0, height: 0 }); };

      const frame = (now: number) => {
        // A hot phone slows down, so it draws 60 frames a second at most, and 30 while nothing moves.
        const calm = touch && m >= 1 && wave < 0 && scrollY === looked;
        if (calm) setTimeout(() => { if (!dead) raf = requestAnimationFrame(frame); }, 24);
        else raf = requestAnimationFrame(frame);
        if (touch && now - last < 10) return;
        const dt = Math.min(wave >= 0 || opening ? 0.05 : 0.2, (now - last) / 1000); // a busy moment slows the wave instead of making it jump
        // About a second of slow frames, ignoring the long pauses of a hidden tab, costs one step of sharpness.
        slow = !calm && now - last > 24 && now - last < 120 ? slow + 1 : Math.max(0, slow - 0.5);
        if (slow > (touch ? 15 : 40) && detail > least) { detail -= 0.25; slow = 0; size(); }
        last = now;
        tilt += (tx - tilt) * 0.06;
        // Measuring every slot is slow on a phone, so only do it while scrolling, and now and then for a changed form.
        if (scrollY !== looked || --wait < 0) { want = choose(); looked = scrollY; wait = 6; }
        if (m >= 1 && (want.name !== B.name || want.el !== B.el)) {
          A = B; B = want;
          load(A, "pA", "cA"); load(B, "pB", "cB");
          m = still ? 1 : 0;
        }
        // If the visitor has already moved on, hurry through this change to catch up.
        // Within one story the blocks walk to their next place. Between projects they fly.
        const same = family(A) === family(B);
        if (wave >= 0 && (wave += dt / (want.el === B.el ? 1.5 : 0.3)) >= 1) wave = -1;
        gl.uniform3f(U.Q, ox, oy, wave < 0 ? -1 : (1 - (1 - wave) ** 1.7) * Math.hypot(W, H) * 1.15);
        // The opening: his name builds up and turns to face the visitor, then the same blocks become his portrait.
        const from = place(A, now);
        if (opening) {
          shot += dt;
          from[2] = Math.min(W * 0.86, H * 1.3);
          from[3] = -0.75 * Math.max(0, 1 - shot / 1.1) ** 3;
          if (m > 0.5 || want.el !== B.el) root.add("on", "film");
          if (m >= 1) { opening = false; root.add("hit"); }
        }
        gl.uniform1f(U.G, opening ? shot * 1.9 : 9);
        if (!opening || shot > 1.25 || want.el !== B.el) m = Math.min(1, m + dt / (want.el === B.el && want.name === B.name ? (same ? 1.3 : 0.85) : 0.22));
        gl.uniform1f(U.K, opening ? 0.3 : !same ? 1 : B.name === "portrait" ? 0 : 0.07); // the face itself never scatters while its edges come apart
        gl.uniform2f(U.P, POSE[family(A)]?.[1] ?? 0, POSE[family(B)]?.[1] ?? 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(U.R, W, H);
        gl.uniform4f(U.SA, ...from); gl.uniform4f(U.SB, ...place(B, now));
        gl.uniform1f(U.m, m); gl.uniform1f(U.T, still ? 0 : now / 1000); gl.uniform2f(U.M, mx, my);
        gl.drawElementsInstanced(gl.TRIANGLES, 36, gl.UNSIGNED_BYTE, 0, COUNT);
      };

      size();
      B = want = choose();
      opening = B.name === "portrait" && !root.contains("on");
      if (!opening) root.add("on");
      // Without the opening, the blocks take over from the plain photo in the same place.
      A = opening ? { name: "text:AFFAN", el: c } : B.name === "portrait" ? { ...B, whole: true } : B;
      m = still || A === B ? 1 : 0;
      load(A, "pA", "cA"); load(B, "pB", "cB");
      const top = document.querySelector<HTMLElement>("#top")!;
      top.addEventListener("click", tap);
      window.addEventListener("resize", size);
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", away);
      document.documentElement.classList.add("gl");
      raf = requestAnimationFrame(frame);
      // Build the acting models one at a time after the opening, not in the middle of a scroll.
      const ahead = setTimeout(function next(i = 0) { if (dead || !SCENES[i]) return; scene(SCENES[i]); setTimeout(next, 120, i + 1); }, 3000);
      stop = () => { clearTimeout(ahead); top.removeEventListener("click", tap); window.removeEventListener("resize", size); window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", away); };
    };
    let stop = () => {};
    return () => { clearTimeout(late); dead = true; worker.terminate(); cancelAnimationFrame(raf); stop(); document.documentElement.classList.remove("gl"); };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh]">
      <div ref={back} className="absolute inset-0 transition-colors duration-500" style={{ backgroundColor: "#8f1829" }} />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
