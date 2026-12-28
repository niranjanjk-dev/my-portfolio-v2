import { useEffect, useRef } from 'react';
import { Mesh, Program, Renderer, Triangle } from 'ogl';

export interface SideRaysProps {
  /** Primary ray color as [r, g, b] in 0..1 */
  color?: [number, number, number];
  /** Origin side of the light rays */
  side?: 'left' | 'right';
  /** Animation speed multiplier */
  speed?: number;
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
uniform vec3 uColor;
uniform float uSide;
uniform float uIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float rayStrength(vec2 origin, vec2 dir, vec2 coord, float seedA, float seedB, float speed) {
  vec2 toCoord = coord - origin;
  float dist = length(toCoord);
  vec2 norm = toCoord / max(dist, 0.0001);

  float cosAngle = dot(norm, dir);
  float spread = pow(max(cosAngle, 0.0), 3.4);

  float angle = atan(norm.y, norm.x);
  float rays = 0.5 + 0.5 * sin(angle * seedA + uTime * speed + noise(vec2(angle * 3.0, uTime * 0.2)) * 2.5);
  float rays2 = 0.5 + 0.5 * sin(angle * seedB - uTime * speed * 0.7);

  float falloff = smoothstep(1.9, 0.05, dist);
  float core = exp(-dist * 1.45);

  return (rays * 0.55 + rays2 * 0.45) * spread * falloff + core * 0.28;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 coord = vec2(uv.x * aspect, uv.y);

  // Anchor just off-screen on left or right side
  float originX = uSide < 0.5 ? -0.18 * aspect : 1.18 * aspect;
  vec2 origin = vec2(originX, 0.58 + (uMouse.y - 0.5) * 0.14);

  vec2 target = vec2(0.5 * aspect + (uMouse.x - 0.5) * 0.22, 0.42);
  vec2 dir = normalize(target - origin);

  float r1 = rayStrength(origin, dir, coord, 18.0, 9.0, 0.35);
  float r2 = rayStrength(origin, normalize(dir + vec2(0.0, -0.14)), coord, 12.0, 23.0, 0.24);
  float r3 = rayStrength(origin, normalize(dir + vec2(0.0, 0.16)), coord, 7.0, 15.0, 0.18);

  float beam = (r1 * 0.55 + r2 * 0.35 + r3 * 0.30) * uIntensity;

  // Soft atmospheric haze around the rays
  float d = length(coord - origin);
  float haze = exp(-d * 1.15) * 0.25 * uIntensity;

  // Subtle film grain to prevent gradient banding
  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.02;

  vec3 base = vec3(0.027, 0.027, 0.035);
  vec3 warmTint = mix(uColor, vec3(0.92, 0.85, 0.78), 0.18);
  vec3 col = base + uColor * beam * 0.85 + warmTint * haze * 0.7 + grain;

  // Gentle vignette at top/bottom edges
  float vig = smoothstep(0.0, 0.28, uv.y) * smoothstep(1.0, 0.72, uv.y);
  col = mix(base, col, 0.45 + 0.55 * vig);

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

export function SideRays({
  color = [0.49, 0.61, 1.0],
  side = 'right',
  speed = 1.0,
  intensity = 1.0,
  className = '',
}: SideRaysProps) {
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
        uColor: { value: color },
        uSide: { value: side === 'left' ? 0 : 1 },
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
  }, [color, side, speed, intensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
