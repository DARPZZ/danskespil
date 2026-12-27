import { useEffect, useRef } from "react";

const random = (low: number, high: number) => low + Math.random() * (high - low);
const duration = 2.8;
const maxReach = 1.06;
const maxGravity = 0.195;

function createBurst(x: number, y: number, radius: number, start: number) {
  const gold = Math.random() < 0.8;
  const willow = gold && Math.random() < 0.4;
  const sparks = Array.from({ length: Math.round(radius * 1.2) }, (_, i) => {
    // Project two shells onto the sky. The inner points burn out first.
    const inner = i % 4 === 0;
    const angle = i * 2.4 + random(-0.04, 0.04);
    const reach = radius * Math.sqrt(1 - random(-1, 1) ** 2)
      * (inner ? random(0.32, 0.5) : random(0.84, maxReach));
    return {
      dx: Math.cos(angle) * reach,
      dy: Math.sin(angle) * reach,
      life: inner ? random(0.7, 1.3) : random(1.5, duration),
      phase: random(0, Math.PI * 2),
    };
  });
  return {
    x, y, start, radius, sparks,
    gravity: willow ? maxGravity : 0.105,
    trail: willow ? 0.14 : 0.09,
    color: gold ? "#ffbf62" : "#a8ccff",
    tip: gold ? "#fff2c2" : "#e6f4ff",
  };
}

function paintBurst(ctx: CanvasRenderingContext2D, burst: ReturnType<typeof createBurst>, time: number) {
  const { x, y, radius, sparks, color, gravity, trail } = burst;
  const age = time - burst.start;
  if (age < 0) {
    // A slowing ascent from the rooftops before ignition.
    const rise = radius * (-age + 1.4 * age ** 2);
    const tail = ctx.createLinearGradient(x, y + rise, x, y + rise + 48);
    tail.addColorStop(0, burst.tip);
    tail.addColorStop(1, color + "00");
    ctx.globalAlpha = Math.min(0.78, (age + 0.7) * 4);
    ctx.fillStyle = tail;
    ctx.fillRect(x, y + rise, 1.2, 48);
    return;
  }

  if (age < 1.2) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, color);
    glow.addColorStop(0.12, color + "50");
    glow.addColorStop(0.5, color + "20");
    glow.addColorStop(1, color + "00");
    ctx.globalAlpha = 0.65 * (1 - age / 1.2) ** 2;
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  ctx.strokeStyle = color;
  ctx.fillStyle = burst.tip;
  // Sample the recent path of each spark with drag and gravity. Recompute
  // from elapsed time so speed and trail length stay independent of frame rate.
  for (let segment = 0; segment < 6; segment++) {
    const t = age - segment * trail;
    if (t <= 0) break;
    const prev = Math.max(0, t - trail);
    const reach = 1 - Math.exp(-2.2 * t);
    const lastReach = 1 - Math.exp(-2.2 * prev);
    const drop = radius * gravity * t * t;
    const lastDrop = radius * gravity * prev * prev;
    ctx.lineWidth = 1 - segment * 0.12;
    for (const { dx, dy, life, phase } of sparks) {
      if (age >= life) continue;
      const brightness = Math.min(1, life - age) * (0.78 + 0.22 * Math.sin(phase + age * 23));
      const tipX = x + dx * reach;
      const tipY = y + dy * reach + drop;
      ctx.globalAlpha = brightness * (0.85 - segment * 0.15);
      ctx.beginPath();
      ctx.moveTo(x + dx * lastReach, y + dy * lastReach + lastDrop);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
      if (!segment) {
        ctx.fillRect(tipX - 0.8, tipY - 0.8, 1.6, 1.6);
        ctx.globalAlpha *= 0.12;
        ctx.fillRect(tipX - 1.8, tipY - 1.8, 3.6, 3.6);
      }
    }
  }
}

export default function Fireworks({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (paused) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const hero = canvas?.parentElement;
    if (!canvas || !ctx || !hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dust = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: Math.random(), size: random(0.6, 2), speed: random(3, 10),
    }));
    let bursts: ReturnType<typeof createBurst>[] = [];
    let width = 0, height = 0, frame = 0, time = 0, next = 0, last = 0;
    let visible = false, right = false, mobile = false;

    const addBurst = (x: number, y: number, radius: number, start: number) => {
      // Allow for the longest spark, its halo and the falling trails.
      const margin = radius * maxReach + 5;
      const drop = radius * maxGravity * duration ** 2;
      const centerX = Math.max(margin, Math.min(x, width - margin));
      const centerY = Math.max(margin, Math.min(y, height - margin - drop));
      bursts.push(createBurst(centerX, centerY, radius, start));
    };

    const launchShell = (start: number) => {
      // Frame the crown without sending rockets through the text or the countdown.
      const x = mobile
        ? (right ? random(0.78, 0.86) : random(0.14, 0.22))
        : (right ? random(0.87, 0.93) : random(0.53, 0.62));
      const y = mobile ? random(0.72, 0.77) : random(0.16, 0.4);
      const radius = mobile ? Math.min(width * 0.18, height * 0.11) : Math.min(width * 0.105, height * 0.25, 135);
      addBurst(x * width, y * height, radius * random(0.65, 1), start);
      right = !right;
      next = time + random(1.7, 3.2);
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      mobile = width <= 720;
      const scale = Math.min(window.devicePixelRatio, 1.75, Math.sqrt(2_500_000 / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.globalCompositeOperation = "lighter";
      bursts = [];
      if (width && height) launchShell(time - 0.35);
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 1000 / 45 || !width || !height) return;
      time += Math.min(0.08, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffda8b";
      for (const { x, y, size, speed } of dust) {
        ctx.globalAlpha = 0.23 + 0.21 * Math.sin(time * speed * 0.28 + x * 30);
        ctx.fillRect(x * width + Math.sin(y * 10 + time * 0.45) * 9,
          (y * height + time * speed) % height, size, size);
      }

      bursts = bursts.filter((burst) => time - burst.start < duration);
      if (time >= next && bursts.length < 3) launchShell(time + 0.7);
      for (const burst of bursts) paintBurst(ctx, burst, time);
    };

    const launch = (event: MouseEvent) => {
      if (!frame || event.button !== 0 || bursts.length >= 3) return;
      if (event.target instanceof Element && event.target.closest("a, button, input, select, label")) return;
      const rect = canvas.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right) return;
      addBurst(event.clientX - rect.left, event.clientY - rect.top,
        Math.min(width, height, 650) * 0.2, time);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (visible && !document.hidden && !reduced.matches) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    visibility.observe(canvas);
    hero.addEventListener("click", launch);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      hero.removeEventListener("click", launch);
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      ctx.clearRect(0, 0, width, height);
    };
  }, [paused]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="speech-fireworks"
    />
  );
}
