"use client";

import { useEffect, useRef } from "react";

interface InteractiveGridProps {
  className?: string;
  unitSize?: number;
}

function createMulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function InteractiveGrid({
  className = "",
  unitSize = 9,
}: InteractiveGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const seed = Math.floor(Math.random() * 0x7fffffff) || 4242;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let count = 0;

    let baseX = new Float32Array(0);
    let baseY = new Float32Array(0);
    let posX = new Float32Array(0);
    let posY = new Float32Array(0);
    let velX = new Float32Array(0);
    let velY = new Float32Array(0);

    let hEdges = new Uint8Array(0);
    let vEdges = new Uint8Array(0);

    let rafId = 0;
    let running = false;

    const mouse = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      active: false,
    };

    const buildGrid = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / unitSize) + 3;
      rows = Math.ceil(height / unitSize) + 3;
      count = cols * rows;

      baseX = new Float32Array(count);
      baseY = new Float32Array(count);
      posX = new Float32Array(count);
      posY = new Float32Array(count);
      velX = new Float32Array(count);
      velY = new Float32Array(count);

      for (let r = 0; r < rows; r++) {
        const y = (r - 1) * unitSize;
        const rowOff = r * cols;
        for (let c = 0; c < cols; c++) {
          const x = (c - 1) * unitSize;
          const idx = rowOff + c;
          baseX[idx] = x;
          baseY[idx] = y;
          posX[idx] = x;
          posY[idx] = y;
        }
      }

      // Tile with micro varied squares: 9px (1x), 18px (2x), and occasional 27px (3x)
      const cellRows = rows - 1;
      const cellCols = cols - 1;
      const occupied = new Uint8Array(cellRows * cellCols);
      hEdges = new Uint8Array(rows * cellCols);
      vEdges = new Uint8Array(cellRows * cols);

      const rand = createMulberry32(seed);

      const canFit = (r0: number, c0: number, size: number) => {
        if (r0 + size > cellRows || c0 + size > cellCols) return false;
        for (let dr = 0; dr < size; dr++) {
          const off = (r0 + dr) * cellCols;
          for (let dc = 0; dc < size; dc++) {
            if (occupied[off + c0 + dc]) return false;
          }
        }
        return true;
      };

      for (let r = 0; r < cellRows; r++) {
        for (let c = 0; c < cellCols; c++) {
          if (occupied[r * cellCols + c]) continue;

          const roll = rand();
          let desired = 1;
          if (roll < 0.07) desired = 3;
          else if (roll < 0.44) desired = 2;
          else desired = 1;

          let size = desired;
          while (size > 1 && !canFit(r, c, size)) {
            size--;
          }

          for (let dr = 0; dr < size; dr++) {
            const off = (r + dr) * cellCols;
            for (let dc = 0; dc < size; dc++) {
              occupied[off + c + dc] = 1;
            }
          }

          for (let k = 0; k < size; k++) {
            hEdges[r * cellCols + (c + k)] = 1;
            hEdges[(r + size) * cellCols + (c + k)] = 1;
            vEdges[(r + k) * cols + c] = 1;
            vEdges[(r + k) * cols + (c + size)] = 1;
          }
        }
      }
    };

    const startLoop = () => {
      if (!running && !reducedMotion) {
        running = true;
        rafId = requestAnimationFrame(draw);
      }
    };

    const applyImpulse = (
      cx: number,
      cy: number,
      strength: number,
      radius: number
    ) => {
      for (let i = 0; i < count; i++) {
        const dx = posX[i] - cx;
        if (dx > radius || dx < -radius) continue;
        const dy = posY[i] - cy;
        if (dy > radius || dy < -radius) continue;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && dist > 0.001) {
          const falloff = (1 - dist / radius) ** 2;
          velX[i] += (dx / dist) * strength * falloff;
          velY[i] += (dy / dist) * strength * falloff;
        }
      }
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (mouse.active) {
        const moveX = nx - mouse.prevX;
        const moveY = ny - mouse.prevY;
        const speed = Math.hypot(moveX, moveY);
        if (speed > 0.4) {
          const radius = 115;
          for (let i = 0; i < count; i++) {
            const dx = posX[i] - nx;
            if (dx > radius || dx < -radius) continue;
            const dy = posY[i] - ny;
            if (dy > radius || dy < -radius) continue;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              const falloff = 1 - dist / radius;
              velX[i] += moveX * 0.2 * falloff;
              velY[i] += moveY * 0.2 * falloff;
            }
          }
        }
      }
      mouse.prevX = nx;
      mouse.prevY = ny;
      mouse.x = nx;
      mouse.y = ny;
      mouse.active = true;
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      applyImpulse(e.clientX - rect.left, e.clientY - rect.top, 11, 165);
    };

    const onPointerLeave = () => {
      mouse.active = false;
      startLoop();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const spring = 0.085;
      const damping = 0.84;
      const repelRadius = 105;
      const glowRadius = 130;
      const cellCols = cols - 1;
      const cellRows = rows - 1;

      let maxMotion = 0;

      if (!reducedMotion) {
        const mx = mouse.x;
        const my = mouse.y;
        const isAct = mouse.active;

        for (let i = 0; i < count; i++) {
          let vx = velX[i];
          let vy = velY[i];
          const px = posX[i];
          const py = posY[i];

          if (isAct) {
            const dx = px - mx;
            if (dx < repelRadius && dx > -repelRadius) {
              const dy = py - my;
              if (dy < repelRadius && dy > -repelRadius) {
                const dist = Math.hypot(dx, dy);
                if (dist < repelRadius && dist > 0.001) {
                  const force = (1 - dist / repelRadius) * 1.25;
                  vx += (dx / dist) * force;
                  vy += (dy / dist) * force;
                }
              }
            }
          }

          const ox = baseX[i];
          const oy = baseY[i];
          vx = (vx + (ox - px) * spring) * damping;
          vy = (vy + (oy - py) * spring) * damping;

          const nx = px + vx;
          const ny = py + vy;
          velX[i] = vx;
          velY[i] = vy;
          posX[i] = nx;
          posY[i] = ny;

          const disp = Math.abs(nx - ox) + Math.abs(ny - oy) + Math.abs(vx) + Math.abs(vy);
          if (disp > maxMotion) maxMotion = disp;
        }
      }

      ctx.beginPath();
      ctx.strokeStyle = "rgba(0, 0, 0, 0.045)";
      ctx.lineWidth = 0.8;

      const hotSegments: number[] = [];
      const isAct = mouse.active;
      const mx = mouse.x;
      const my = mouse.y;

      for (let r = 0; r < rows; r++) {
        const edgeRow = r * cellCols;
        const nodeRow = r * cols;
        for (let c = 0; c < cellCols; c++) {
          if (!hEdges[edgeRow + c]) continue;
          const idxA = nodeRow + c;
          const idxB = idxA + 1;
          const ax = posX[idxA];
          const ay = posY[idxA];
          const bx = posX[idxB];
          const by = posY[idxB];

          let heat = 0;
          if (isAct) {
            const dx = (ax + bx) * 0.5 - mx;
            if (dx < glowRadius && dx > -glowRadius) {
              const dy = (ay + by) * 0.5 - my;
              if (dy < glowRadius && dy > -glowRadius) {
                const d = Math.hypot(dx, dy);
                if (d < glowRadius) heat = 1 - d / glowRadius;
              }
            }
          }

          if (heat > 0.04) {
            hotSegments.push(ax, ay, bx, by, heat);
          } else {
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
          }
        }
      }

      for (let r = 0; r < cellRows; r++) {
        const nodeRow = r * cols;
        for (let c = 0; c < cols; c++) {
          if (!vEdges[nodeRow + c]) continue;
          const idxA = nodeRow + c;
          const idxB = idxA + cols;
          const ax = posX[idxA];
          const ay = posY[idxA];
          const bx = posX[idxB];
          const by = posY[idxB];

          let heat = 0;
          if (isAct) {
            const dx = (ax + bx) * 0.5 - mx;
            if (dx < glowRadius && dx > -glowRadius) {
              const dy = (ay + by) * 0.5 - my;
              if (dy < glowRadius && dy > -glowRadius) {
                const d = Math.hypot(dx, dy);
                if (d < glowRadius) heat = 1 - d / glowRadius;
              }
            }
          }

          if (heat > 0.04) {
            hotSegments.push(ax, ay, bx, by, heat);
          } else {
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
          }
        }
      }
      ctx.stroke();

      for (let i = 0; i < hotSegments.length; i += 5) {
        const heat = hotSegments[i + 4];
        ctx.beginPath();
        ctx.moveTo(hotSegments[i], hotSegments[i + 1]);
        ctx.lineTo(hotSegments[i + 2], hotSegments[i + 3]);
        ctx.strokeStyle = `rgba(212, 23, 23, ${(0.06 + heat * 0.36).toFixed(3)})`;
        ctx.lineWidth = 0.85 + heat * 0.5;
        ctx.stroke();
      }

      if (!reducedMotion && (mouse.active || maxMotion > 0.02)) {
        rafId = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };

    buildGrid();
    draw();

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      draw();
    });
    resizeObserver.observe(parent);

    parent.addEventListener("pointermove", onPointerMove);
    parent.addEventListener("pointerdown", onPointerDown);
    parent.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      running = false;
      resizeObserver.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerdown", onPointerDown);
      parent.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [unitSize]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}
