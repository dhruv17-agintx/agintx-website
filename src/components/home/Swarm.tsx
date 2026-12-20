"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Swarm.module.css";

// Draw a small atlas of lit faces once, then reuse it for every voxel.
function cube(lightness: number) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 64;
  const ctx = tile.getContext("2d")!;
  const face = (points: number[], light: number, hue: number) => {
    const color = ctx.createLinearGradient(8, 0, 52, 64);
    color.addColorStop(0, `hsl(${hue} 98% ${light + 5}%)`);
    color.addColorStop(1, `hsl(${hue + 4} 96% ${light - 4}%)`);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
  };
  face([2, 10, 23, 20, 23, 62, 2, 52], lightness - 15, 224);
  face([23, 20, 62, 12, 62, 54, 23, 62], lightness, 218);
  face([2, 10, 41, 2, 62, 12, 23, 20], lightness + 18, 211);
  return tile;
}

function buildSwarm() {
  // A repeatable distribution keeps the silhouette stable between visits.
  let seed = 148;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const atlas = Array.from({ length: 60 }, (_, i) => cube(i + 30));
  const swarm = [];
  for (let y = -13; y <= 13; y++) {
    for (let x = -16; x <= 16; x++) {
      for (let z = -2; z <= 2; z++) {
        const edge = Math.abs(Math.abs(x) - Math.abs(y) * 0.94);
        const loose = edge > 4;
        if (loose && random() > 0.11) continue;
        const end = Math.pow(Math.abs(y) / 13, 3);
        const spread = loose ? 125 : 2 + (end * 130 + 10 * edge) * random() ** 4;
        const dust = loose || spread > 32;
        const a = x * 14 + (random() - 0.5) * spread * 2.7;
        const b = y * 14 + (random() - 0.5) * spread * 1.6;
        const c = z * 14 + (random() - 0.5) * spread;
        const px = a * 0.89 - c * 0.45;
        const py = b * 0.96 - a * 0.17 - c * 0.23;
        const depth = a * 0.45 + c * 0.89 + b * 0.28;
        if (Math.abs(px) > 338 || Math.abs(py) > 282) continue;
        const size = dust ? 2 + random() ** 2 * 13 : 14 + random() * 5;
        const shade = 21 + z * 3 - y * 0.8 + (random() - 0.5) * 22 + (dust ? 17 : 0);
        swarm.push({
          px,
          py,
          depth,
          size,
          dust,
          offsetX: 0,
          offsetY: 0,
          phase: random() * Math.PI * 2,
          sprite: atlas[Math.min(59, Math.max(0, Math.floor(shade)))],
          drift: (random() - 0.5) * 120,
        });
      }
    }
  }
  return swarm.sort((a, b) => a.depth - b.depth);
}

export default function Swarm({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const playback = useRef<(value: boolean) => void>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const swarm = buildSwarm();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      time = 0,
      last = 0,
      visible = false,
      stopped = motion.matches;
    let tx = 0,
      ty = 0,
      mx = 0,
      my = 0,
      strength = 0,
      target = 0,
      tapUntil = 0;

    function move(event: PointerEvent) {
      if (stopped || !event.isPrimary) return;
      const rect = canvas.getBoundingClientRect();
      tx = ((event.clientX - rect.left) / rect.width) * 700 - 350;
      ty = ((event.clientY - rect.top) / rect.height) * 600 - 300;
      if (!target) {
        mx = tx;
        my = ty;
      }
      target = 1;
      // A short tap can begin and end between two paint frames.
      if (event.pointerType === "touch") tapUntil = performance.now() + 165;
    }
    function leave() {
      target = 0;
    }
    const draw = (stamp: number) => {
      const animate = !stopped && visible;
      if (animate) frame = requestAnimationFrame(draw);
      // Follow the pointer at 60fps, then halve the work once the cubes settle.
      const active = target || stamp < tapUntil;
      const interactive = active || strength > 0.01;
      if (animate && stamp - last < (interactive ? 15 : 30)) return;
      const dt = animate ? Math.min(50, stamp - last) / 1000 : 0;
      time += dt;
      last = stamp;
      const follow = 1 - Math.exp(-dt * 32);
      const recover = 1 - Math.exp(-dt * 10);
      mx += (tx - mx) * follow;
      my += (ty - my) * follow;
      strength += active ? (1 - strength) * follow : -strength * recover;
      const start = animate ? Math.max(0, 1 - time / 1.15) ** 3 : 0;
      const yaw = Math.sin(time * 0.65) * 0.075 + mx * 0.00048 * strength;
      const pitch = Math.cos(time * 0.57) * 0.046 + my * 0.00038 * strength;
      ctx.clearRect(0, 0, 700, 600);
      for (const p of swarm) {
        const phase = p.phase + time * 0.72;
        const wave = Math.sin(time * 1.4 - p.py * 0.016 + p.px * 0.012);
        let x = p.px + p.depth * yaw + p.drift * start + Math.cos(phase) * (p.dust ? 10 : 1.2);
        let y =
          p.py + p.depth * pitch + wave * 4 + Math.sin(phase) * (p.dust ? 10 : 1.4) + start * p.py * 0.2;
        const dx = x - mx,
          dy = y - my;
        // Part the cubes around the pointer, leaving a short, soft wake.
        const distance = Math.sqrt(dx * dx + dy * dy);
        const push = active ? Math.max(0, 1 - distance / 152) ** 2 : 0;
        const spread = (58 + p.drift * 0.34) / Math.max(2, distance);
        const ease = push > 0 ? follow : recover;
        p.offsetX += ((dx * spread + p.drift * 0.36) * push - p.offsetX) * ease;
        p.offsetY += ((dy * spread + Math.sin(p.phase) * 22) * push - p.offsetY) * ease;
        x += p.offsetX;
        y += p.offsetY;
        const size = p.size * (1 + wave * 0.05);
        ctx.drawImage(p.sprite, x + 350 - size / 2, y + 300 - size / 2, size, size);
      }
    };
    function refresh() {
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    }
    playback.current = (pause) => {
      stopped = pause;
      leave();
      setPaused(pause);
      if (pause) cancelAnimationFrame(frame);
      else refresh();
    };
    const syncMotion = () => playback.current?.(motion.matches);
    syncMotion();
    const resize = new ResizeObserver(() => {
      canvas.width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
      canvas.height = Math.round((canvas.width * 6) / 7);
      ctx.setTransform(canvas.width / 700, 0, 0, canvas.height / 600, 0, 0);
      refresh();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    resize.observe(canvas);
    motion.addEventListener("change", syncMotion);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", syncMotion);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      window.removeEventListener("blur", leave);
      playback.current = null;
    };
  }, []);

  return (
    <div className={`${s.swarm} ${className}`}>
      <canvas ref={ref} width="700" height="600" aria-hidden="true" />
      <button
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => playback.current?.(!paused)}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2v12l10-6z" : "M4 2h2.5v12H4zM9.5 2H12v12H9.5z"} />
        </svg>
      </button>
    </div>
  );
}
