"use client";

import { useEffect, useRef } from "react";
import { GLOBE_LAND_COORDS } from "./globe-land";

const COM = `precision highp float;uniform vec2 C;uniform vec2 S;uniform float T;uniform float P;uniform float I;`;

const VP =
  COM +
  `attribute vec3 p;attribute vec4 k;uniform mat3 M;varying vec4 c;
void main(){
  float me=k.x<.5?clamp(I*1.7-k.y*.7,0.,1.):1.;
  me=1.-pow(1.-me,3.);
  float far=(1.-me)*(1.2+2.6*fract(k.y*7.31));
  float sw=far*.9;
  vec3 o=vec3(p.x*cos(sw)+p.z*sin(sw),p.y,p.z*cos(sw)-p.x*sin(sw))*(1.+far);
  vec3 q=M*o;
  float D=3.4,sil=1./sqrt(D*D-1.);
  vec2 s=q.xy/max(.35,D-q.z);
  float hid=(q.z<1./D&&length(s)<sil)?1.:0.;
  gl_Position=vec4(C+s/sil*S,0.,1.);
  float lit=clamp(dot(normalize(q),normalize(vec3(.6,.5,.62)))*.65+.5,.12,1.);
  if(k.x<.5){
    float tw=.75+.25*sin(T*1.3+k.y*40.);
    c=vec4(mix(vec3(.13,.45,.45),vec3(.55,.96,.92),lit*lit),lit*tw*(hid>.5?.07:.95)*me);
    gl_PointSize=P*(hid>.5?.8:1.)*(.75+.5*lit);
  } else {
    float h=fract(T*k.w+k.z)*1.5-.25,d=h-k.y;
    float g=d>0.?exp(-d*13.):exp(d*160.);
    vec3 a=k.x<1.5?vec3(.41,.85,.82):vec3(.98,.73,.42);
    c=vec4(mix(a,vec3(1.,.93,.8),g*.7),(.34+g)*(hid>.5?.05:1.)*smoothstep(.72,1.,I));
    gl_PointSize=P*(.5+1.35*g);
  }
}`;

const FP = `precision mediump float;varying vec4 c;void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,.28,r)*c.a;gl_FragColor=vec4(c.rgb*a,a);}`;

const VS =
  COM +
  `attribute vec2 p;varying vec2 u;void main(){u=p*1.5;gl_Position=vec4(C+u*S,0.,1.);}`;

const FS = `precision highp float;varying vec2 u;uniform float I;void main(){
  float r=length(u);
  float l=clamp(dot(u/max(r,1.),normalize(vec2(.78,.62)))*.5+.5,0.,1.);
  l*=l;
  vec3 t=vec3(.3,.86,.82);
  if(r<1.){
    float f=pow(r,7.);
    vec3 b=mix(vec3(.022,.052,.056),vec3(.035,.13,.135),l*(1.-r*.4));
    gl_FragColor=vec4((b+t*f*(.08+.62*l)),1.)*smoothstep(.1,.9,I);
  } else {
    float g=exp(-(r-1.)*8.)*(.05+.5*l)*smoothstep(1.5,1.2,r);
    gl_FragColor=vec4(t*g,g*.55)*smoothstep(.3,1.,I);
  }
}`;

function toVec3(lon: number, lat: number, r = 1): [number, number, number] {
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
}: {
  onWebGLUnavailable?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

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
      const dot = Math.min(1, home[0] * b[0] + home[1] * b[1] + home[2] * b[2]);
      const w = Math.acos(dot);
      const steps = Math.round(120 + w * 190);
      const sinW = Math.sin(w);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = Math.sin((1 - t) * w) / sinW;
        const y = Math.sin(t * w) / sinW;
        const r = 1.004 + Math.sin(Math.PI * t) * w * 0.17;
        add(
          [
            (home[0] * x + b[0] * y) * r,
            (home[1] * x + b[1] * y) * r,
            (home[2] * x + b[2] * y) * r,
          ],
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

    // Land coordinates from option-1-globe.html
    for (let i = 0; i < GLOBE_LAND_COORDS.length; i += 2) {
      add(
        toVec3(GLOBE_LAND_COORDS[i] / 10, GLOBE_LAND_COORDS[i + 1] / 10),
        0,
        (i * 0.309) % 1,
        0,
        0
      );
    }

    const pb = gl.createBuffer();
    const qb = gl.createBuffer();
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
    let I = 0;
    let spin = 0;
    let vel = 0;
    let held = false;
    let px = 0;
    let disposed = false;

    const spPosLoc = gl.getAttribLocation(sp, "p");
    const ppPosLoc = gl.getAttribLocation(pp, "p");
    const ppKeyLoc = gl.getAttribLocation(pp, "k");

    const draw = (now: number) => {
      raf = 0;
      if (disposed) return;

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (I < 1) I = Math.min(1, I + dt / 1.9);
      if (!held) {
        spin += vel;
        vel *= 0.95;
      }
      T += dt;
      ex += (mx - ex) * 0.05;
      ey += (my - ey) * 0.05;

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

      const small = w <= 900;
      const R = small ? Math.min(w * 0.56, 330) : Math.min(h * 0.45, w * 0.31);
      const cx = small ? w * 0.58 : w * 0.755;
      const cy = small ? h - R * 0.92 : h * 0.5;

      const a = -0.72 - T * 0.045 + ex * 0.35 + spin - (1 - I) * (1 - I) * 1.5;
      const b = 0.36 + ey * 0.2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const cb = Math.cos(b);
      const sb = Math.sin(b);
      const M = new Float32Array([ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]);

      // Sphere pass
      gl.useProgram(sp);
      gl.uniform2f(getU(sp, "C"), (cx / w) * 2 - 1, 1 - (cy / h) * 2);
      gl.uniform2f(getU(sp, "S"), (R / w) * 2, (R / h) * 2);
      gl.uniform1f(getU(sp, "T"), T);
      gl.uniform1f(getU(sp, "I"), I);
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
      gl.uniformMatrix3fv(getU(pp, "M"), false, M);
      gl.bindBuffer(gl.ARRAY_BUFFER, pb);
      gl.enableVertexAttribArray(ppPosLoc);
      gl.enableVertexAttribArray(ppKeyLoc);
      gl.vertexAttribPointer(ppPosLoc, 3, gl.FLOAT, false, 28, 0);
      gl.vertexAttribPointer(ppKeyLoc, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.POINTS, 0, count);

      if (on) {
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

    const io = new IntersectionObserver((entries) => {
      on = entries[0]?.isIntersecting ?? true;
      if (on) go();
    });
    io.observe(cv);

    const ro = new ResizeObserver(go);
    ro.observe(cv);

    window.addEventListener("pointermove", onPointerMoveWindow);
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
      cv.removeEventListener("pointerdown", onPointerDown);
      cv.removeEventListener("pointermove", onPointerMove);
      cv.removeEventListener("pointerup", onPointerUp);
      cv.removeEventListener("pointercancel", onPointerUp);
      gl.deleteBuffer(pb);
      gl.deleteBuffer(qb);
      gl.deleteProgram(pp);
      gl.deleteProgram(sp);
    };
  }, [onWebGLUnavailable]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full cursor-grab touch-pan-y"
    />
  );
}
