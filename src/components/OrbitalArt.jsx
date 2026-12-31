import { useEffect, useRef } from "react";

// An original, projected 3D torus-knot. No external video or 3D assets required.
export default function OrbitalArt() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, frame = 0, last = 0, phase = 0;
    let px = 0, py = 0, targetX = 0, targetY = 0;
    const strands = [];
    const tau = Math.PI * 2;
    for (let j = 0; j < 22; j++) {
      const v = tau * j / 22;
      const points = [];
      for (let i = 0; i <= 180; i++) {
        const t = tau * i / 180;
        const r = 1.72 + 0.53 * Math.cos(3 * t);
        const x = r * Math.cos(2 * t), y = r * Math.sin(2 * t);
        const z = 0.53 * Math.sin(3 * t);
        const tube = 0.23 + 0.045 * Math.sin(3 * t);
        points.push([
          x + tube * Math.cos(v) * Math.cos(2 * t),
          y + tube * Math.cos(v) * Math.sin(2 * t),
          z + tube * Math.sin(v),
        ]);
      }
      strands.push(points);
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced.matches) draw(0);
    }
    function draw(time) {
      if (!width || !height) return;
      if (!reduced.matches && last) phase += Math.min(time - last, 60) * 0.00032;
      last = time;
      px += (targetX - px) * 0.06; py += (targetY - py) * 0.06;
      const ax = 0.63 + py, ay = phase + 0.35 + px, az = -0.3;
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      const cz = Math.cos(az), sz = Math.sin(az);
      const scale = Math.min(width / 6.3, height / 5.2);
      ctx.clearRect(0, 0, width, height);
      const projected = strands.map(points => points.map(([x,y,z]) => {
        const y1 = y * cx - z * sx, z1 = y * sx + z * cx;
        const x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
        const x3 = x2 * cz - y1 * sz, y3 = x2 * sz + y1 * cz;
        const perspective = 7 / (7 - z2);
        return [width * .5 + x3 * scale * perspective, height * .5 + y3 * scale * perspective, z2];
      }));
      const chunks = [];
      projected.forEach((points, j) => {
        for (let i = 0; i < 180; i += 10) {
          chunks.push({ points, j, start:i, z:points[i + 5][2] });
        }
      });
      chunks.sort((a,b) => a.z - b.z);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (const {points,j,start,z} of chunks) {
        const light = Math.max(0, Math.min(1, (z + 2.5) / 5));
        const glint = (Math.sin(j * .73 + start * .04) + 1) / 2;
        const r = Math.round(25 + light * 72 + glint * 20);
        const g = Math.round(55 + light * 100 + glint * 30);
        const b = Math.round(140 + light * 110);
        ctx.beginPath(); ctx.moveTo(points[start][0], points[start][1]);
        for (let k = start + 1; k <= start + 10; k++) ctx.lineTo(points[k][0], points[k][1]);
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.42 + light * .56})`;
        ctx.lineWidth = Math.max(1, scale * .023);
        ctx.stroke();
      }
    }
    function tick(time) {
      draw(time);
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    function motionChange() {
      cancelAnimationFrame(frame); last = 0; targetX = targetY = 0;
      frame = requestAnimationFrame(tick);
    }
    function move(e) {
      if (reduced.matches) return;
      const r = canvas.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - .5) * .65;
      targetY = ((e.clientY - r.top) / r.height - .5) * .45;
    }
    function leave() { targetX = targetY = 0; }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas); resize(); motionChange();
    canvas.parentElement.addEventListener("pointermove", move);
    canvas.parentElement.addEventListener("pointerleave", leave);
    reduced.addEventListener("change", motionChange);
    const parent = canvas.parentElement;
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
      reduced.removeEventListener("change", motionChange);
    };
  }, []);
  return <canvas className="orbital-canvas" ref={ref} aria-hidden="true" />;
}
