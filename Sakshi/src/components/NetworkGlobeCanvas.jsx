import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Globe } from 'lucide-react';

export default function NetworkGlobeCanvas() {
  const canvasRef = useRef(null);
  const [blockedCount, setBlockedCount] = useState(1428);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = canvas.parentElement?.clientWidth || 460);
    let height = (canvas.height = 420);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = Math.min(440, Math.max(340, width * 0.85));
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Fibonacci sphere points
    const totalPoints = 88;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalPoints; i++) {
      const y = 1 - (i / (totalPoints - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const isThreatNode = i % 19 === 4;
      const isSecureHub = i % 11 === 0 && !isThreatNode;
      points.push({ x, y, z, isThreatNode, isSecureHub });
    }

    // Build neighbor edges on sphere
    const edges = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = Math.hypot(
          points[i].x - points[j].x,
          points[i].y - points[j].y,
          points[i].z - points[j].z
        );
        if (d < 0.56) {
          edges.push([i, j]);
        }
      }
    }

    // Active global signal packets along sphere routes
    const globePackets = Array.from({ length: 16 }, (_, idx) => {
      const edge = edges[idx % Math.max(1, edges.length)] || [0, 1];
      const encrypted = idx % 2 === 0;
      return {
        edge,
        t: Math.random(),
        speed: 0.012 + Math.random() * 0.014,
        color: encrypted ? '#00d084' : '#00f0ff'
      };
    });

    // Hostile incoming red attack packets intercepted by blue perimeter shield
    const attacks = [];
    const shieldBursts = [];
    let spawnTimer = 0;

    let rotY = 0.4;
    let rotX = 0.22;
    let velY = 0.0045;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let tick = 0;
    let rafId;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.004;
      velX = dy * 0.004;
      rotY += dx * 0.008;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.008));
    };
    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const project = (p, radius, cx, cy) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const perspective = 2.6 / (2.6 - z2 * 0.75);
      return {
        sx: cx + x1 * radius * perspective,
        sy: cy + y2 * radius * perspective,
        z: z2,
        scale: perspective
      };
    };

    const render = () => {
      tick += 0.03;
      spawnTimer += 1;
      ctx.clearRect(0, 0, width, height);

      if (!dragging) {
        rotY += velY;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
        velY = velY * 0.96 + 0.0042 * 0.04;
        velX *= 0.92;
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.34;

      // Outer Blue Security Shield Halo
      const shieldRadius = radius * 1.24;
      const activeShieldGlow = shieldBursts.length > 0 ? 0.65 : 0.25;
      ctx.beginPath();
      ctx.arc(cx, cy, shieldRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 240, 255, ${activeShieldGlow})`;
      ctx.lineWidth = shieldBursts.length > 0 ? 2.2 : 1.2;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -tick * 8;
      ctx.stroke();
      ctx.setLineDash([]);

      // Ambient Globe Core Glow
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, shieldRadius);
      grad.addColorStop(0, 'rgba(0, 240, 255, 0.14)');
      grad.addColorStop(0.7, 'rgba(14, 58, 138, 0.08)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, shieldRadius, 0, Math.PI * 2);
      ctx.fill();

      const projected = points.map((p) => ({
        ...project(p, radius, cx, cy),
        isThreatNode: p.isThreatNode,
        isSecureHub: p.isSecureHub
      }));

      // Draw globe edges
      for (let e = 0; e < edges.length; e++) {
        const [i, j] = edges[e];
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        if (avgZ < -0.35) continue;

        const alpha = Math.max(0.08, (avgZ + 1) * 0.26);
        const lit = shieldBursts.length > 0 ? 0.2 : 0;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(0, 220, 255, ${Math.min(0.85, alpha + lit)})`;
        ctx.lineWidth = avgZ > 0.2 ? 1.25 : 0.7;
        ctx.stroke();
      }

      // Draw packets along secure routes
      for (let p = 0; p < globePackets.length; p++) {
        const pkt = globePackets[p];
        pkt.t += pkt.speed;
        if (pkt.t >= 1) {
          pkt.t = 0;
          pkt.edge = edges[(p * 11 + Math.floor(tick * 15)) % edges.length] || [0, 1];
        }
        const a = projected[pkt.edge[0]];
        const b = projected[pkt.edge[1]];
        if (!a || !b || (a.z < -0.2 && b.z < -0.2)) continue;

        const px = a.sx + (b.sx - a.sx) * pkt.t;
        const py = a.sy + (b.sy - a.sy) * pkt.t;

        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw globe nodes
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        if (pt.z < -0.45) continue;

        const depthAlpha = Math.max(0.2, (pt.z + 1) * 0.48);
        if (pt.isThreatNode) {
          const pulse = 5 + Math.sin(tick * 3 + i) * 3;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pulse, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 59, 48, ${depthAlpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, (pt.isSecureHub ? 3.4 : pt.isThreatNode ? 3.2 : 2.1) * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = pt.isThreatNode
          ? '#ff3b30'
          : pt.isSecureHub
          ? '#00d084'
          : `rgba(0, 240, 255, ${depthAlpha})`;
        ctx.fill();
      }

      // Spawn incoming hostile red packet every ~90 frames
      if (spawnTimer % 85 === 0) {
        const angle = Math.random() * Math.PI * 2;
        const startDist = shieldRadius + 75;
        attacks.push({
          angle,
          dist: startDist,
          speed: 1.7 + Math.random() * 0.8
        });
      }

      // Advance red attack packets and intercept at Blue Security Shield
      for (let a = attacks.length - 1; a >= 0; a--) {
        const atk = attacks[a];
        atk.dist -= atk.speed;
        const ax = cx + Math.cos(atk.angle) * atk.dist;
        const ay = cy + Math.sin(atk.angle) * atk.dist;
        const tx = cx + Math.cos(atk.angle) * (atk.dist + 18);
        const ty = cy + Math.sin(atk.angle) * (atk.dist + 18);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(ax, ay);
        ctx.strokeStyle = '#ff3b30';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ax, ay, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ff3b30';
        ctx.shadowColor = '#ff3b30';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (atk.dist <= shieldRadius) {
          shieldBursts.push({
            x: cx + Math.cos(atk.angle) * shieldRadius,
            y: cy + Math.sin(atk.angle) * shieldRadius,
            angle: atk.angle,
            r: 4,
            alpha: 1
          });
          attacks.splice(a, 1);
          setBlockedCount((c) => c + 1);
        }
      }

      // Render shield deflection arcs & threat detection pulse
      for (let s = shieldBursts.length - 1; s >= 0; s--) {
        const burst = shieldBursts[s];
        burst.r += 1.4;
        burst.alpha -= 0.03;
        if (burst.alpha <= 0) {
          shieldBursts.splice(s, 1);
          continue;
        }

        // Impact ring
        ctx.beginPath();
        ctx.arc(burst.x, burst.y, burst.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 240, 255, ${burst.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Shield arc flash
        ctx.beginPath();
        ctx.arc(cx, cy, shieldRadius, burst.angle - 0.35, burst.angle + 0.35);
        ctx.strokeStyle = `rgba(56, 248, 255, ${burst.alpha})`;
        ctx.lineWidth = 3.5;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <div className="relative w-full rounded-3xl bg-[#050b18]/80 border border-cyan-500/30 backdrop-blur-xl p-4 shadow-[0_0_50px_rgba(0,240,255,0.16)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10 mb-2">
        <span className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-300">
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          GLOBAL DEFENSE GLOBE · DRAG TO ROTATE
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          MITIGATED: {blockedCount.toLocaleString()}
        </span>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full cursor-grab active:cursor-grabbing touch-none"
        aria-label="Interactive 3D network defense globe"
      />

      {/* Traffic Legend */}
      <div className="mt-2 pt-2 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 text-[10px] font-mono text-gray-300">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" />
          Blue: Normal Traffic
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#00d084] shadow-[0_0_8px_#00d084]" />
          Green: Encrypted TLS
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#ff3b30] shadow-[0_0_8px_#ff3b30]" />
          Red: Blocked Attack
        </span>
      </div>
    </div>
  );
}
