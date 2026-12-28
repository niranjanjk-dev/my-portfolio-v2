import { useEffect, useRef } from 'react';
import { Mesh, Program, Renderer, Triangle } from 'ogl';

export interface DarkVeilProps {
  /** Hue shift in radians (0 = cool indigo/violet) */
  hueShift?: number;
  /** Animation speed multiplier */
  speed?: number;
  /** Subtle film grain amount */
  noiseIntensity?: number;
  /** Overall brightness multiplier */
  intensity?: number;
  /** Additional CSS class */
  className?: string;
}

const VERT = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uHueShift;
uniform float uNoise;
uniform float uIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

mat2 rot(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

vec3 hueRotate(vec3 col, float angle) {
  const vec3 k = vec3(0.57735);
  float c = cos(angle);
  return col * c + cross(k, col) * sin(angle) + k * dot(k, col) * (1.0 - c);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * 0.35;
  uv -= m * 0.4;

  vec2 p = uv * 1.15;
  float t = uTime * 0.28;

  // Domain-warped silky folds
  for (float i = 1.0; i <= 5.0; i++) {
    p += vec2(
      sin(p.y * i * 1.45 + t * (0.9 + i * 0.12)) * (0.34 / i),
      cos(p.x * i * 1.35 - t * (0.8 + i * 0.1)) * (0.32 / i)
    );
    p *= rot(0.14);
  }

  float wave = 0.5 + 0.5 * sin(p.x * 2.1 + p.y * 1.4 - t);
  float ridge = pow(1.0 - abs(sin(p.y * 1.8 + cos(p.x * 1.2 + t))), 4.0);
  float glow = smoothstep(1.35, 0.05, length(uv * vec2(0.85, 1.05)));

  vec3 base = vec3(0.024, 0.024, 0.034);
  vec3 deepIndigo = vec3(0.12, 0.15, 0.34);
  vec3 silkHighlight = vec3(0.45, 0.56, 0.98);

  vec3 col = base;
  col += deepIndigo * wave * glow * 0.85 * uIntensity;
  col += silkHighlight * ridge * glow * 0.52 * uIntensity;
  col = hueRotate(col, uHueShift);

  // Subtle scan-sheen + grain
  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 50.0) - 0.5) * uNoise;
  col += grain;

  // Edge fade into site background
  float edge = smoothstep(1.45, 0.35, length(uv * vec2(0.7, 0.9)));
  col = mix(base, col, edge);

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

export function DarkVeil({
  hueShift = 0.0,
  speed = 1.0,
  noiseIntensity = 0.025,
  intensity = 1.0,
  className = '',
}: DarkVeilProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({
      alpha: false,
      antialias: false,
      dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      powerPreference: 'high-performance',
    });
    const gl = renderer.gl;
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth, container.clientHeight] },
        uMouse: { value: [0.5, 0.5] },
        uHueShift: { value: hueShift },
        uNoise: { value: noiseIntensity },
        uIntensity: { value: intensity },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      renderer.setSize(width, height);
      program.uniforms.uResolution.value = [width, height];
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      mouse.ty = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    resize();

    let rafId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      program.uniforms.uTime.value = ((now - start) * 0.001) * speed;
      program.uniforms.uMouse.value = [mouse.x, mouse.y];
      renderer.render({ scene: mesh });
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      if (gl.canvas.parentElement === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [hueShift, speed, noiseIntensity, intensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
