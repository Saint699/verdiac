"use client";

import React, { useEffect, useRef, useState } from "react";

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2((a_pos.x + 1.0) * 0.5, (1.0 - a_pos.y) * 0.5);
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Real-time pure-white sky key tailored for hero-windmills-loop.mp4:
// - Pure sky is RGB >= 254 (minC >= 0.996), sunlit tower/blade highlights stay <= 237 (0.929).
// - Below horizon (v_uv.y >= 0.664) is forced 100% opaque green crop field.
// - Un-premultiplies anti-aliased edge pixels against white so zero white halo appears on #C2F86D or text.
const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D u_tex;
  varying vec2 v_uv;
  void main() {
    vec3 c = texture2D(u_tex, v_uv).rgb;
    float minC = min(c.r, min(c.g, c.b));
    float maxC = max(c.r, max(c.g, c.b));
    float chroma = maxC - minC;

    float skyWhiteness = smoothstep(0.92, 0.98, minC) * (1.0 - smoothstep(0.025, 0.08, chroma));
    float aboveHorizon = 1.0 - smoothstep(0.654, 0.664, v_uv.y);
    float alpha = clamp(1.0 - skyWhiteness * aboveHorizon, 0.0, 1.0);

    vec3 fg = c;
    if (alpha > 0.02 && alpha < 0.995) {
      float inv = 1.0 - alpha;
      fg = clamp((c - vec3(inv)) / max(alpha, 0.2), 0.0, 1.0);
    }
    gl_FragColor = vec4(fg * alpha, alpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WindmillVideoLayer({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [liveFrameReady, setLiveFrameReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!video || !canvas || !container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let disposed = false;
    let rafId = 0;
    let isVisible = true;
    let firstPainted = false;

    // Try WebGL1 GPU path first
    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    let drawFrame: (() => void) | null = null;
    let cleanupGpu: (() => void) | null = null;

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      const program = gl.createProgram();

      if (vs && fs && program) {
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);

          const posBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );
          const aPos = gl.getAttribLocation(program, "a_pos");
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

          const tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.clearColor(0, 0, 0, 0);

          drawFrame = () => {
            if (video.readyState < 2) return;
            if (
              video.videoWidth > 0 &&
              video.videoHeight > 0 &&
              (canvas.width !== video.videoWidth ||
                canvas.height !== video.videoHeight)
            ) {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
              gl.viewport(0, 0, canvas.width, canvas.height);
            }
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texImage2D(
              gl.TEXTURE_2D,
              0,
              gl.RGBA,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              video
            );
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            if (!firstPainted) {
              firstPainted = true;
              setLiveFrameReady(true);
            }
          };

          cleanupGpu = () => {
            gl.deleteTexture(tex);
            gl.deleteBuffer(posBuf);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
          };
        }
      }
    }

    // Minimal 2D canvas fallback only if WebGL is unavailable
    if (!drawFrame) {
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        const smoothstep = (e0: number, e1: number, x: number) => {
          const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
          return t * t * (3 - 2 * t);
        };
        const workW = 960;
        const workH = 540;
        canvas.width = workW;
        canvas.height = workH;
        drawFrame = () => {
          if (video.readyState < 2) return;
          ctx.drawImage(video, 0, 0, workW, workH);
          const frame = ctx.getImageData(0, 0, workW, workH);
          const d = frame.data;
          for (let y = 0; y < workH; y++) {
            const above = 1 - smoothstep(0.654, 0.664, y / workH);
            if (above <= 0) continue;
            for (let x = 0; x < workW; x++) {
              const i = (y * workW + x) * 4;
              const r = d[i] / 255;
              const g = d[i + 1] / 255;
              const b = d[i + 2] / 255;
              const minC = Math.min(r, g, b);
              const chroma = Math.max(r, g, b) - minC;
              const skyW =
                smoothstep(0.92, 0.98, minC) *
                (1 - smoothstep(0.025, 0.08, chroma));
              const a = Math.max(0, Math.min(1, 1 - skyW * above));
              if (a < 0.995) {
                d[i + 3] = Math.round(a * 255);
              }
            }
          }
          ctx.putImageData(frame, 0, 0);
          if (!firstPainted) {
            firstPainted = true;
            setLiveFrameReady(true);
          }
        };
      }
    }

    const startPlay = () => {
      video.muted = true;
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    };
    startPlay();

    const loop = () => {
      if (disposed) return;
      if (isVisible && !document.hidden && drawFrame) {
        drawFrame();
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const onVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else if (isVisible) {
        startPlay();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = entry ? entry.isIntersecting : true;
          if (isVisible && !document.hidden) startPlay();
          else video.pause();
        },
        { threshold: 0.02 }
      );
      io.observe(container);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      if (io) io.disconnect();
      if (cleanupGpu) cleanupGpu();
      video.pause();
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative h-full w-full ${className}`}>
      {/* Pre-keyed transparent frame 0 for instant SSR paint & reduced-motion fallback */}
      <img
        src="/images/hero-windmills-poster.webp"
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          liveFrameReady ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Hidden source video decoded straight to GPU texture */}
      <video
        ref={videoRef}
        src="/videos/hero-windmills-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute h-px w-px opacity-0"
      />

      {/* Live WebGL-keyed transparent windmill canvas */}
      <canvas
        ref={canvasRef}
        width={1920}
        height={1080}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover block transition-opacity duration-200 ${
          liveFrameReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
