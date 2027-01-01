"use client";

import { useEffect, useRef } from "react";
import { GLOBE_LAND_COORDS } from "./globe-land";
import {
  GLOBE_SCENES,
  INTRO_SECONDS,
  LOGO_PATHS,
  SCENE_LABEL_TIMES,
  SCENE_SECONDS,
} from "./globe-scenes";

const COM = `precision highp float;uniform vec2 C;uniform vec2 S;uniform float T;uniform float P;uniform float I;uniform float J;uniform float F;`;

const VP =
  COM +
  `attribute vec3 p;attribute vec4 k;uniform mat3 M;varying vec4 c;
void main(){
  vec3 q=M*p;
  float D=3.4,sil=1./sqrt(D*D-1.);
  vec2 s=q.xy/max(.35,D-q.z);
  float hid=(q.z<1./D&&length(s)<sil)?1.:0.;
  vec2 pos=s/sil;
  float e=1.,ga=1.;
  if(k.x<.5){
    // k.zw is this dot's place in the logo: gather there first, then move to the globe.
    ga=1.-pow(1.-clamp(I*3.4-k.y*.3,0.,1.),3.);
    e=clamp((I-.5)*2.7-k.y*.3,0.,1.);
    e=e*e*(3.-2.*e);
    vec2 dir=vec2(cos(k.y*251.),sin(k.y*251.));
    pos=mix(k.zw+dir*(1.-ga)*2.,pos,e)+dir*sin(3.1416*e)*(.2+.6*fract(k.y*7.31));
  }
  gl_Position=vec4(C+pos*S,0.,1.);
  float lit=clamp(dot(normalize(q),normalize(vec3(.6,.5,.62)))*.65+.5,.12,1.);
  if(k.x<.5){
    float tw=.75+.25*sin(T*1.3+k.y*40.);
    c=vec4(mix(vec3(.16,.5,.5),vec3(.72,1.,.97),lit*lit),(.3+.7*lit)*tw*(1.-hid));
    c=mix(vec4(k.x<.1?vec3(.41,.85,.82):vec3(.9,.93,.95),ga*.95),c,e);
    gl_PointSize=P*mix(1.25,(hid>.5?.8:1.)*(.85+.5*lit),e);
  } else if(k.x>3.5){
    c=vec4(.3,.68,.68,(.14+.4*lit*lit)*(1.-hid)*smoothstep(.8,1.,I));
    gl_PointSize=P*.62;
  } else if(k.x>2.5){
    float d=J-k.y,g=d<0.?exp(d*220.):exp(-d*11.);
    c=vec4(mix(vec3(.41,.85,.82),vec3(1.),g),((d<0.?.16:.8)+g)*F*(1.-hid));
    gl_PointSize=P*(d<0.?.65:1.05+1.9*g);
  } else {
    float h=fract(T*k.w+k.z)*1.5-.25,d=h-k.y;
    float g=d>0.?exp(-d*13.):exp(d*160.);
    vec3 a=k.x<1.5?vec3(.3,.72,.7):vec3(.72,.77,.8);
    c=vec4(mix(a,vec3(.9,1.,1.),g*.6),(.13+g*.5)*(1.-hid)*smoothstep(.86,1.,I));
    gl_PointSize=P*(.5+1.35*g);
  }
}`;

const FP = `precision mediump float;varying vec4 c;void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,.28,r)*c.a;gl_FragColor=vec4(c.rgb*a,a);}`;

const VS =
  COM +
  `attribute vec2 p;varying vec2 u;void main(){u=p*1.5;gl_Position=vec4(C+u*S,0.,1.);}`;

const FS = `precision highp float;varying vec2 u;uniform float I;uniform float E;void main(){
  float r=length(u);
  float l=clamp(dot(u/max(r,1.),normalize(vec2(.78,.62)))*.5+.5,0.,1.);
  l*=l;
  vec3 t=vec3(.3,.86,.82);
  float g=exp(-(max(r,1.)-1.)*11.)*(.03+.34*l)*smoothstep(1.5,1.2,r);

  vec3 n=vec3(u,sqrt(max(0.,1.-r*r)));
  vec3 sun=normalize(vec3(.6,.5,.62));
  float lit=smoothstep(-.35,1.,dot(n,sun));
  vec3 body=mix(vec3(.014,.034,.039),vec3(.024,.098,.105),lit*lit);
  body+=vec3(.25,.6,.6)*pow(max(0.,dot(n,normalize(sun+vec3(0.,0.,1.)))),18.)*.025;
  body+=t*pow(min(r,1.),12.)*(.05+.4*l);

  // A little noise hides the bands a dark gradient shows on most screens.
  body+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/170.;
  gl_FragColor=mix(vec4(body,1.),vec4(t*g,g*.55),smoothstep(1.-E,1.+E*.5,r))*smoothstep(.6,1.,I);
}`;

type Vec3 = [number, number, number];

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const ease = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

/** Points along the raised path between two places on the globe. */
function arcBetween(a: Vec3, b: Vec3, base: number, lift: number) {
  const w = Math.acos(Math.max(-1, Math.min(1, dot(a, b))));
  const at = (t: number): Vec3 => {
    const x = Math.sin((1 - t) * w) / Math.sin(w);
    const y = Math.sin(t * w) / Math.sin(w);
    const r = base + Math.sin(Math.PI * t) * w * lift;
    return [(a[0] * x + b[0] * y) * r, (a[1] * x + b[1] * y) * r, (a[2] * x + b[2] * y) * r];
  };
  return { w, at };
}

/** Evenly spaced dots filling the logo: [x, y, which R]. */
function logoDots(shift: number): Vec3[] {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return [];
  const shapes = LOGO_PATHS.map((d) => new Path2D(d));
  const dots: Vec3[] = [];
  for (let y = 200; y < 526; y += 5) {
    for (let x = 114; x < 594; x += 5) {
      shapes.forEach((shape, n) => {
        if (ctx.isPointInPath(shape, x, y)) {
          dots.push([((x - 354) / 242) * 0.64 + shift, (-(y - 362) / 242) * 0.64, n]);
        }
      });
    }
  }
  return dots;
}

/** Faint, evenly spread dots for the sea, leaving out places that already have land dots. */
function seaDots(land: Vec3[]): Vec3[] {
  const key = (v: Vec3) => v.map((n) => Math.round(n / SEA_GAP)).join();
  const cells = new Map<string, Vec3[]>();
  for (const v of land) cells.set(key(v), [...(cells.get(key(v)) ?? []), v]);

  const nearLand = ([x, y, z]: Vec3) => {
    for (let i = 0; i < 27; i++) {
      const near: Vec3 = [
        x + ((i % 3) - 1) * SEA_GAP,
        y + ((Math.floor(i / 3) % 3) - 1) * SEA_GAP,
        z + (Math.floor(i / 9) - 1) * SEA_GAP,
      ];
      const found = cells
        .get(key(near))
        ?.some((l) => Math.hypot(l[0] - x, l[1] - y, l[2] - z) < SEA_GAP);
      if (found) return true;
    }
    return false;
  };

  return Array.from({ length: SEA_DOTS }, (_, i): Vec3 => {
    const y = 1 - (2 * (i + 0.5)) / SEA_DOTS;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  }).filter((v) => !nearLand(v));
}

const SEA_DOTS = 9000;
/** Smallest distance between a sea dot and a land dot, on a globe of radius 1. */
const SEA_GAP = 0.035;

const SCENE_DOTS = 421;

/** Width where the hero puts the globe under the text (Tailwind md). */
const STACKED_BELOW = 768;

function toVec3(lon: number, lat: number, r = 1): Vec3 {
  const a = (lon * Math.PI) / 180;
  const b = (lat * Math.PI) / 180;
  return [
    r * Math.cos(b) * Math.sin(a),
    r * Math.sin(b),
    r * Math.cos(b) * Math.cos(a),
  ];
}

export default function OptionGlobe({
  onWebGLUnavailable,
  variant = "hero",
}: {
  onWebGLUnavailable?: () => void;
  /** "contact" is a quiet globe rising from the bottom, without the logo or labels. */
  variant?: "hero" | "contact";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const tagLayer = tagsRef.current;
    if (!cv) return;
    const hero = variant === "hero";

    const gl = cv.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });

    if (!gl) {
      onWebGLUnavailable?.();
      return;
    }

    const compileProgram = (vsSrc: string, fsSrc: string) => {
      const p = gl.createProgram();
      if (!p) return null;
      for (const [type, src] of [
        [gl.VERTEX_SHADER, vsSrc],
        [gl.FRAGMENT_SHADER, fsSrc],
      ] as const) {
        const shader = gl.createShader(type);
        if (!shader) continue;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.error(gl.getShaderInfoLog(shader));
        }
        gl.attachShader(p, shader);
      }
      gl.linkProgram(p);
      return p;
    };

    const pp = compileProgram(VP, FP);
    const sp = compileProgram(VS, FS);
    if (!pp || !sp) return;

    const getU = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);

    const data: number[] = [];
    const add = (v: number[], k: number, y: number, o: number, s: number) => {
      data.push(v[0], v[1], v[2], k, y, o, s);
    };

    // Light paths radiating from Hyderabad, Pakistan outward globally
    const home = toVec3(68.4, 25.4);
    const targets: [number, number][] = [
      [0, 51.5],
      [-74, 40.7],
      [55.3, 25.2],
      [103.8, 1.3],
      [-79.4, 43.7],
      [13.4, 52.5],
      [151.2, -33.9],
      [46.7, 24.7],
      [36.8, -1.3],
      [139.7, 35.7],
      [18.4, -33.9],
      [28.9, 41],
    ];

    targets.forEach((coord, n) => {
      const b = toVec3(coord[0], coord[1]);
      const { w, at } = arcBetween(home, b, 1.004, 0.17);
      const steps = Math.round(120 + w * 190);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        add(
          at(t),
          n % 3 === 1 ? 2 : 1,
          t,
          (n * 0.381) % 1,
          0.11 + (n % 4) * 0.018
        );
      }
    });

    // Orbital ring
    for (let i = 0; i < 1500; i++) {
      const a = (i / 1500) * Math.PI * 2;
      const x = Math.cos(a) * 1.3;
      const z = Math.sin(a) * 1.3;
      add([x * 0.92, x * 0.39 + z * 0.16, z], 2, i / 1500, 0.2, 0.045);
    }

    const land: Vec3[] = [];
    const logo = logoDots(cv.clientWidth >= STACKED_BELOW ? 0.1 : -0.1);
    for (let i = 0; i < GLOBE_LAND_COORDS.length; i += 2) {
      const v = toVec3(GLOBE_LAND_COORDS[i] / 10, GLOBE_LAND_COORDS[i + 1] / 10);
      // A prime stride spreads neighbouring land dots across the whole logo.
      const [x, y, n] = logo[((i / 2) * 7919) % logo.length] ?? [0, 0, 0];
      land.push(v);
      add(v, n ? 0.25 : 0, (i * 0.309) % 1, x, y);
    }
    seaDots(land).forEach((v) => add(v, 4, 0, 0, 0));

    const pb = gl.createBuffer();
    const qb = gl.createBuffer();
    const sceneBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    const count = data.length / 7;

    gl.bindBuffer(gl.ARRAY_BUFFER, qb);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    let T = 5;
    let last = 0;
    let raf = 0;
    let on = true;
    let mx = 0;
    let my = 0;
    let ex = 0;
    let ey = 0;
    let W = 0;
    let H = 0;
    let D = 1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let I = still || !hero ? 1 : 0;
    let spin = 0;
    let vel = 0;
    let held = false;
    let px = 0;
    let disposed = false;

    const spPosLoc = gl.getAttribLocation(sp, "p");
    const ppPosLoc = gl.getAttribLocation(pp, "p");
    const ppKeyLoc = gl.getAttribLocation(pp, "k");

    let M = new Float32Array(9);
    let scene = -1;
    let sceneTime = 0;
    let stops: Vec3[] = [];
    const tags = Array.from(tagLayer?.children ?? [], (el) => {
      const box = el.firstElementChild as HTMLElement;
      return { el: el as HTMLElement, box, width: 0 };
    });

    /** The land dot nearest to a point on the side of the globe facing the visitor. */
    const landAt = (x: number, y: number): Vec3 => {
      const z = Math.sqrt(1 - x * x - y * y);
      const v = [0, 3, 6].map((i) => M[i] * x + M[i + 1] * y + M[i + 2] * z) as Vec3;
      let best = v;
      let closest = 0.93;
      for (const l of land) {
        const d = dot(l, v);
        if (d > closest) {
          closest = d;
          best = l;
        }
      }
      return best;
    };

    const startNextScene = () => {
      scene = (scene + 1) % GLOBE_SCENES.length;
      sceneTime = 0;
      const { steps, from, to } = GLOBE_SCENES[scene];
      // The bottom of the globe is cut off on small screens.
      const toY = cv.clientWidth < STACKED_BELOW ? to[1] * 0.55 : to[1];
      const { at } = arcBetween(landAt(...from), landAt(to[0], toY), 1.006, 0.16);

      const path: number[] = [];
      for (let i = 0; i < SCENE_DOTS; i++) {
        const t = i / (SCENE_DOTS - 1);
        path.push(...at(t), 3, t, 0, 0);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, sceneBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(path), gl.DYNAMIC_DRAW);
      stops = [at(0), at(0.5), at(1)];

      tags.forEach((tag, i) => {
        tag.box.children[0].textContent = `${i + 1}. ${steps[i].label}`;
        tag.box.children[1].textContent = steps[i].detail;
        tag.width = tag.box.offsetWidth;
      });
    };

    const placeTags = (cx: number, cy: number, R: number, w: number) => {
      tags.forEach((tag, i) => {
        const p = stops[i];
        const [qx, qy, qz] = [0, 1, 2].map(
          (r) => M[r] * p[0] + M[r + 3] * p[1] + M[r + 6] * p[2]
        );
        const scale = (Math.sqrt(3.4 * 3.4 - 1) / (3.4 - qz)) * R;
        const x = cx + qx * scale;
        const y = cy - qy * scale;
        const on =
          sceneTime > SCENE_LABEL_TIMES[i] && sceneTime < SCENE_SECONDS - 0.45 && qz > 0.18;
        const left = -tag.width - 18;
        const dx = x + 18 + tag.width > w - 10 ? Math.max(10 - x, left) : 18;
        tag.el.dataset.on = String(on);
        tag.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        tag.box.style.setProperty("--dx", `${dx.toFixed(1)}px`);
        tag.box.style.setProperty("--dy", dx === 18 || dx === left ? "-50%" : "16px");
      });
    };

    const draw = (now: number) => {
      raf = 0;
      if (disposed) return;

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (I < 1) I = Math.min(1, I + dt / INTRO_SECONDS);
      if (!held) {
        spin += vel;
        vel *= 0.95;
      }
      if (!still) {
        T += dt;
        ex += (mx - ex) * 0.05;
        ey += (my - ey) * 0.05;
      }

      const w = cv.clientWidth || 1;
      const h = cv.clientHeight || 1;
      const d = Math.min(window.devicePixelRatio || 1, 2);
      if (w !== W || h !== H || d !== D) {
        W = w;
        H = h;
        D = d;
        cv.width = Math.round(w * d);
        cv.height = Math.round(h * d);
      }

      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const small = w < STACKED_BELOW;
      let R = small ? Math.min(w * 0.56, 330) : Math.min(h * 0.45, w * 0.31);
      let cx = small ? w * 0.58 : w * 0.755;
      let cy = small ? h - R * 1.2 : h * 0.5;
      if (!hero) {
        R = w * (small ? 0.6 : 0.31);
        cx = w * (small ? 0.5 : 0.23);
        cy = small ? h + R * 0.35 : h * 1.3;
      }

      const a = -0.72 - T * 0.045 + ex * 0.35 + spin - (1 - I) * (1 - I) * 1.5;
      const b = 0.36 + ey * 0.2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const cb = Math.cos(b);
      const sb = Math.sin(b);
      M = new Float32Array([ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]);

      if (hero && I >= 1) {
        if (scene < 0) {
          startNextScene();
          if (still) sceneTime = 5;
        } else if (!still && !held) {
          sceneTime += dt;
          if (sceneTime > SCENE_SECONDS) startNextScene();
        }
        placeTags(cx, cy, R, w);
      }
      const progress =
        0.5 * ease((sceneTime - 0.5) / 1.2) + 0.5 * ease((sceneTime - 2.3) / 1.2);
      const fade =
        scene < 0
          ? 0
          : Math.min(1, sceneTime * 3, Math.max(0, (SCENE_SECONDS - sceneTime) * 2.5));

      // Sphere pass
      gl.useProgram(sp);
      gl.uniform2f(getU(sp, "C"), (cx / w) * 2 - 1, 1 - (cy / h) * 2);
      gl.uniform2f(getU(sp, "S"), (R / w) * 2, (R / h) * 2);
      gl.uniform1f(getU(sp, "T"), T);
      gl.uniform1f(getU(sp, "I"), I);
      gl.uniform1f(getU(sp, "E"), 1.5 / (R * D));
      gl.uniform1f(getU(sp, "P"), Math.max(1.7, R / 125) * D);
      gl.bindBuffer(gl.ARRAY_BUFFER, qb);
      gl.enableVertexAttribArray(spPosLoc);
      gl.vertexAttribPointer(spPosLoc, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Points pass
      gl.useProgram(pp);
      gl.uniform2f(getU(pp, "C"), (cx / w) * 2 - 1, 1 - (cy / h) * 2);
      gl.uniform2f(getU(pp, "S"), (R / w) * 2, (R / h) * 2);
      gl.uniform1f(getU(pp, "T"), T);
      gl.uniform1f(getU(pp, "I"), I);
      gl.uniform1f(getU(pp, "P"), Math.max(1.7, R / 125) * D);
      gl.uniform1f(getU(pp, "J"), progress);
      gl.uniform1f(getU(pp, "F"), fade);
      gl.uniformMatrix3fv(getU(pp, "M"), false, M);
      gl.bindBuffer(gl.ARRAY_BUFFER, pb);
      gl.enableVertexAttribArray(ppPosLoc);
      gl.enableVertexAttribArray(ppKeyLoc);
      gl.vertexAttribPointer(ppPosLoc, 3, gl.FLOAT, false, 28, 0);
      gl.vertexAttribPointer(ppKeyLoc, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.POINTS, 0, count);

      if (scene >= 0) {
        gl.bindBuffer(gl.ARRAY_BUFFER, sceneBuffer);
        gl.vertexAttribPointer(ppPosLoc, 3, gl.FLOAT, false, 28, 0);
        gl.vertexAttribPointer(ppKeyLoc, 4, gl.FLOAT, false, 28, 12);
        gl.drawArrays(gl.POINTS, 0, SCENE_DOTS);
      }

      if (on && (!still || I < 1 || Math.abs(vel) > 0.0004)) {
        raf = requestAnimationFrame(draw);
      }
    };

    const go = () => {
      if (!raf && !disposed) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    };

    const onPointerMoveWindow = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      held = true;
      px = e.clientX;
      vel = 0;
      cv.setPointerCapture(e.pointerId);
      cv.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!held) return;
      vel = (e.clientX - px) * 0.005;
      spin += vel;
      px = e.clientX;
      go();
    };

    const onPointerUp = () => {
      held = false;
      cv.style.cursor = "grab";
      go();
    };

    // Dragging the globe would otherwise select text elsewhere on the page.
    const onMouseDown = (e: MouseEvent) => e.preventDefault();

    const io = new IntersectionObserver((entries) => {
      on = entries[0]?.isIntersecting ?? true;
      if (on) go();
    });
    io.observe(cv);

    const ro = new ResizeObserver(go);
    ro.observe(cv);

    window.addEventListener("pointermove", onPointerMoveWindow);
    cv.addEventListener("mousedown", onMouseDown);
    cv.addEventListener("pointerdown", onPointerDown);
    cv.addEventListener("pointermove", onPointerMove);
    cv.addEventListener("pointerup", onPointerUp);
    cv.addEventListener("pointercancel", onPointerUp);

    go();
    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMoveWindow);
      cv.removeEventListener("mousedown", onMouseDown);
      cv.removeEventListener("pointerdown", onPointerDown);
      cv.removeEventListener("pointermove", onPointerMove);
      cv.removeEventListener("pointerup", onPointerUp);
      cv.removeEventListener("pointercancel", onPointerUp);
      gl.deleteBuffer(pb);
      gl.deleteBuffer(qb);
      gl.deleteBuffer(sceneBuffer);
      gl.deleteProgram(pp);
      gl.deleteProgram(sp);
    };
  }, [onWebGLUnavailable, variant]);

  if (variant === "contact") {
    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-40 md:opacity-60 pointer-events-none"
      />
    );
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full cursor-grab touch-pan-y select-none"
      />
      <div ref={tagsRef} aria-hidden="true" className="rr-globe-tags">
        {SCENE_LABEL_TIMES.map((time) => (
          <div key={time} className="rr-globe-tag">
            <div>
              <b />
              <span />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
