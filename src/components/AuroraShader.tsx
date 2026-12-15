"use client";

import { getDeviceTier } from "@/lib/device";
import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + 11.7;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = uv;
  p.x *= uRes.x / uRes.y;

  float t = uTime * 0.14;
  vec2 q = vec2(p.x * 1.6 + t, p.y * 2.0 - t * 0.6);
  float n = fbm(q + fbm(q * 1.3 + t) * 0.8);
  float n2 = fbm(q * 1.8 - t * 0.5 + vec2(3.1, 1.7));

  vec3 base = vec3(0.008, 0.024, 0.059);
  vec3 cyan = vec3(0.133, 0.827, 0.933);
  vec3 blue = vec3(0.145, 0.388, 0.922);
  vec3 teal = vec3(0.055, 0.475, 0.557);

  vec3 col = base;
  col += cyan * pow(smoothstep(0.42, 0.85, n), 2.0) * 0.40;
  col += blue * pow(smoothstep(0.50, 0.92, n2), 2.0) * 0.34;
  col += teal * smoothstep(0.30, 0.80, n * n2) * 0.22;

  vec2 m = uMouse / uRes;
  m.x *= uRes.x / uRes.y;
  float md = distance(p, m);
  col += cyan * smoothstep(0.45, 0.0, md) * 0.16;

  float vig = distance(uv, vec2(0.5));
  col *= 1.0 - smoothstep(0.35, 0.95, vig) * 0.6;

  gl_FragColor = vec4(col, 1.0);
}`;

export default function AuroraShader({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    let width = 1;
    let height = 1;
    let raf = 0;
    let visible = true;
    let started = performance.now();
    const mouse = { x: 0.5, y: 0.5 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const low = getDeviceTier() === "low";

    const resize = () => {
      const dpr = low ? 0.5 : Math.min(window.devicePixelRatio || 1, 1.25);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const render = (now: number) => {
      const t = (now - started) / 1000;
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x * width, mouse.y * height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let last = 0;
    const loop = (now: number) => {
      if (!low || now - last >= 1000 / 25) {
        last = now;
        render(now);
      }
      raf = requestAnimationFrame(loop);
    };

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) return;
      mouse.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.y = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    };

    resize();
    render(performance.now());

    if (!reduced) {
      const observer = new IntersectionObserver(
        (entries) => {
          const next = entries[0]?.isIntersecting ?? false;
          if (next === visible) return;
          visible = next;
          if (visible) {
            started = performance.now() - 1;
            raf = requestAnimationFrame(loop);
          } else {
            cancelAnimationFrame(raf);
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(canvas);
      raf = requestAnimationFrame(loop);
      window.addEventListener("resize", resize);
      window.addEventListener("mousemove", onMouse, { passive: true });

      return () => {
        cancelAnimationFrame(raf);
        observer.disconnect();
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", onMouse);
      };
    }

    window.addEventListener("resize", () => {
      resize();
      render(performance.now());
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
