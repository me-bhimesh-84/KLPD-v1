import { useEffect, useRef, useState } from "react";
import { createFullscreenProgram } from "../lib/webgl";

// Footage graded into the poster palette and rendered as a 45° halftone screen.
// A pointer-driven lens reveals the photographic frame, while weave, aberration,
// light leaks, scratches, grain and flicker give it a projected-film feel.
const fragment = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vUv;
uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform vec2 uImageSize;
uniform vec2 uMouse;
uniform float uTime;
uniform float uReveal;
uniform float uDot;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

vec2 cover(vec2 uv) {
  float screen = uResolution.x / uResolution.y;
  float media = uImageSize.x / uImageSize.y;
  vec2 scale = screen > media ? vec2(1.0, media / screen) : vec2(screen / media, 1.0);
  return (uv - 0.5) * scale + 0.5;
}

vec2 frameUv(vec2 uv) {
  float zoom = 1.1 + 0.035 * sin(uTime * 0.07);
  vec2 weave = vec2(noise(vec2(uTime * 2.0, 1.0)) - 0.5, noise(vec2(3.0, uTime * 1.7)) - 0.5) * 0.0025;
  vec2 drift = (uMouse - 0.5) * 0.018;
  return cover((uv - 0.5) / zoom + 0.5 + weave + drift);
}

vec3 grade(float l) {
  vec3 ink = vec3(0.078, 0.043, 0.18);
  vec3 violet = vec3(0.545, 0.239, 1.0);
  vec3 magenta = vec3(1.0, 0.18, 0.604);
  vec3 cyan = vec3(0.133, 0.894, 0.961);
  vec3 color = mix(ink, violet, smoothstep(0.04, 0.42, l));
  color = mix(color, magenta, smoothstep(0.38, 0.72, l));
  return mix(color, cyan, smoothstep(0.76, 1.0, l) * 0.6);
}

void main() {
  vec2 uv = vUv;
  vec2 st = frameUv(uv);
  float aberration = 0.0018 + 0.0045 * length(uv - 0.5);
  vec3 photo = vec3(
    texture2D(uTexture, st + vec2(aberration, 0.0)).r,
    texture2D(uTexture, st).g,
    texture2D(uTexture, st - vec2(aberration, 0.0)).b
  );
  float luma = dot(photo, vec3(0.299, 0.587, 0.114));

  float s = 0.70710678;
  vec2 px = uv * uResolution;
  vec2 grid = mat2(s, -s, s, s) * px / uDot;
  vec2 cellId = floor(grid);
  vec2 cell = fract(grid) - 0.5;
  vec2 centerPx = mat2(s, s, -s, s) * ((cellId + 0.5) * uDot);
  vec3 cellColor = texture2D(uTexture, frameUv(centerPx / uResolution)).rgb;
  float cellLuma = dot(cellColor, vec3(0.299, 0.587, 0.114));

  float aspect = uResolution.x / uResolution.y;
  float lens = smoothstep(0.34, 0.0, distance(uv * vec2(aspect, 1.0), uMouse * vec2(aspect, 1.0)));
  float radius = sqrt(cellLuma) * 0.7 * (1.0 + 0.35 * lens);
  float dotMask = 1.0 - smoothstep(radius - 0.06, radius + 0.06, length(cell));

  vec3 ink = vec3(0.078, 0.043, 0.18);
  vec3 halftone = mix(ink, grade(cellLuma) * 1.25, dotMask);
  vec3 tinted = mix(photo, grade(luma) * 1.15, 0.35);
  vec3 color = mix(halftone, tinted, lens * 0.85 + 0.1);

  float t = uTime;
  vec2 leakA = vec2(0.12 + 0.18 * sin(t * 0.11), 0.85);
  vec2 leakB = vec2(0.92, 0.2 + 0.2 * sin(t * 0.09 + 1.7));
  color += vec3(1.0, 0.22, 0.52) * smoothstep(0.75, 0.0, distance(uv, leakA)) * (0.22 + 0.12 * sin(t * 0.5));
  color += vec3(0.13, 0.85, 0.96) * smoothstep(0.6, 0.0, distance(uv, leakB)) * 0.14;

  float frame = mod(floor(t * 18.0), 997.0);
  float scratchX = hash(vec2(frame, 4.0));
  float scratchOn = step(0.82, hash(vec2(frame, 9.0)));
  color += scratchOn * (1.0 - smoothstep(0.0, 0.0012, abs(uv.x - scratchX))) * 0.22;

  color += (hash(px + fract(t * 7.0) * 91.0) - 0.5) * 0.08;
  color *= 0.95 + 0.05 * noise(vec2(t * 18.0, 0.0));
  color *= smoothstep(1.15, 0.3, length((uv - 0.5) * vec2(1.25, 1.0)));

  // Halftone dissolve: each dot cell cuts in at its own threshold.
  float threshold = hash(cellId) * 0.65 + distance(uv, vec2(0.5)) * 0.2;
  color = mix(ink, color, step(threshold, uReveal));

  gl_FragColor = vec4(color, 1.0);
}
`;

type ShaderBackdropProps = {
  image: string;
  play: boolean;
  reduced: boolean;
  className?: string;
  dotSize?: number;
};

export default function ShaderBackdrop({
  image,
  play,
  reduced,
  className = "",
  dotSize = 7,
}: ShaderBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playRef = useRef(play);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    playRef.current = play;
  }, [play]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    let shader: ReturnType<typeof createFullscreenProgram>;
    try {
      shader = createFullscreenProgram(gl, fragment);
    } catch {
      return;
    }
    const uniform = (name: string) => gl.getUniformLocation(shader.program, name);
    const u = {
      resolution: uniform("uResolution"),
      imageSize: uniform("uImageSize"),
      mouse: uniform("uMouse"),
      time: uniform("uTime"),
      reveal: uniform("uReveal"),
      dot: uniform("uDot"),
    };

    const texture = gl.createTexture();
    const media = new Image();
    const start = performance.now();
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, last: -Infinity };
    let loaded = false;
    let visible = true;
    let disposed = false;
    let raf = 0;
    let dpr = 1;
    let reveal = reduced ? 1 : 0;

    const draw = (time: number) => {
      gl.uniform2f(u.resolution, canvas.width, canvas.height);
      gl.uniform2f(u.imageSize, media.naturalWidth, media.naturalHeight);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.reveal, reveal);
      gl.uniform1f(u.dot, dotSize * dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!loaded || !visible || document.hidden || disposed) return;
      const time = (now - start) / 1000;
      // Without a pointer (touch, idle), the lens wanders on its own.
      if (now - mouse.last > 3500) {
        mouse.tx = 0.5 + Math.sin(time * 0.35) * 0.24;
        mouse.ty = 0.5 + Math.cos(time * 0.27) * 0.16;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      reveal += ((playRef.current ? 1 : 0) - reveal) * 0.035;
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const schedule = () => {
      if (!loaded || disposed) return;
      if (reduced) {
        reveal = 1;
        draw(12);
        return;
      }
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (reduced) schedule();
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (event.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (event.clientY - rect.top) / rect.height;
      mouse.last = performance.now();
    };

    media.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, media);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      loaded = true;
      setReady(true);
      schedule();
    };
    media.src = image;

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      schedule();
    });
    intersection.observe(canvas);
    document.addEventListener("visibilitychange", schedule);
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });
    resize();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("pointermove", onPointer);
      gl.deleteTexture(texture);
      shader.dispose();
    };
  }, [dotSize, image, reduced]);

  return (
    <div className={`shader-backdrop ${ready ? "is-ready" : ""} ${className}`} aria-hidden="true">
      <img src={image} alt="" />
      <canvas ref={canvasRef} />
    </div>
  );
}
