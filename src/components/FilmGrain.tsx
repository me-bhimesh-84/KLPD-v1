import { useEffect, useRef } from "react";
import { createFullscreenProgram } from "../lib/webgl";

// Half-resolution grain, dust specks and exposure flicker at a projected 24 fps.
const fragment = `
precision mediump float;
uniform vec2 uResolution;
uniform float uTime;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float frame = mod(floor(uTime * 24.0), 64.0);
  float grain = hash(gl_FragCoord.xy + frame * 13.17);
  vec2 dustGrid = uv * vec2(uResolution.x / uResolution.y, 1.0) * 9.0;
  vec2 id = floor(dustGrid);
  vec2 offset = vec2(hash(id + frame), hash(id + frame + 7.0)) - 0.5;
  float dust = step(0.975, hash(id + frame * 0.37))
    * (1.0 - smoothstep(0.015, 0.035, length(fract(dustGrid) - 0.5 - offset * 0.6)));
  float flicker = 0.035 * (hash(vec2(frame, 2.0)) - 0.5);
  float value = 0.5 + (grain - 0.5) * 0.55 + flicker - dust * 0.45;
  gl_FragColor = vec4(vec3(value), 1.0);
}
`;

export default function FilmGrain({ reduced }: { reduced: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    let shader: ReturnType<typeof createFullscreenProgram>;
    try {
      shader = createFullscreenProgram(gl, fragment);
    } catch {
      return;
    }
    const resolution = gl.getUniformLocation(shader.program, "uResolution");
    const time = gl.getUniformLocation(shader.program, "uTime");
    const start = performance.now();
    let raf = 0;
    let lastFrame = 0;

    const draw = (seconds: number) => {
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      canvas.width = Math.max(1, Math.round(window.innerWidth * 0.5));
      canvas.height = Math.max(1, Math.round(window.innerHeight * 0.5));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      draw((performance.now() - start) / 1000);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || now - lastFrame < 1000 / 24) return;
      lastFrame = now;
      draw((now - start) / 1000);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      shader.dispose();
    };
  }, [reduced]);

  return (
    <>
      <div className="film-vignette" aria-hidden="true" />
      <canvas ref={canvasRef} className="film-grain" aria-hidden="true" />
    </>
  );
}
