import React, { useEffect, useRef } from 'react';

const HUB_DEFINITIONS = [
  { label: 'DOMAINS', rx: 0.14, ry: 0.28, color: '#00e5ff' },
  { label: 'EVENTS', rx: 0.86, ry: 0.26, color: '#8b5cf6' },
  { label: 'PROJECTS', rx: 0.16, ry: 0.74, color: '#1677ff' },
  { label: 'TEAM', rx: 0.84, ry: 0.72, color: '#ec4899' }
];

const PACKET_COLORS = {
  normal: '#00e5ff',
  encrypted: '#a855f7',
  attack: '#ec4899'
};

export default function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const nodeCount = Math.min(Math.floor(width / 26), 58);
    const nodes = [];

    HUB_DEFINITIONS.forEach((hub, idx) => {
      nodes.push({
        x: hub.rx * width,
        y: hub.ry * height,
        vx: (idx % 2 === 0 ? 1 : -1) * 0.2,
        vy: (idx < 2 ? 1 : -1) * 0.16,
        radius: 4.5,
        color: hub.color,
        label: hub.label,
        isHub: true,
        anchorX: hub.rx,
        anchorY: hub.ry
      });
    });

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 1.8 + 1.1,
        color:
          i % 3 === 0
            ? 'rgba(0, 229, 255, 0.75)'
            : i % 3 === 1
            ? 'rgba(168, 85, 247, 0.68)'
            : 'rgba(22, 119, 255, 0.7)',
        isHub: false
      });
    }

    // Persistent packet stream objects travelling across edges with varied speeds
    const packets = Array.from({ length: 28 }, (_, idx) => {
      const kind = idx % 7 === 0 ? 'attack' : idx % 2 === 0 ? 'encrypted' : 'normal';
      return {
        fromIdx: idx % nodes.length,
        toIdx: (idx * 5 + 3) % nodes.length,
        t: Math.random(),
        speed: 0.008 + Math.random() * 0.015,
        kind,
        color: PACKET_COLORS[kind]
      };
    });

    const shields = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let tick = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      const maxDistance = 155;
      const hoverRadius = 210;
      const activeEdges = [];

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            activeEdges.push([i, j]);
            const midX = (nodes[i].x + nodes[j].x) * 0.5;
            const midY = (nodes[i].y + nodes[j].y) * 0.5;
            const dMouse = Math.hypot(mouseX - midX, mouseY - midY);
            const hoverBoost = dMouse < hoverRadius ? 1 - dMouse / hoverRadius : 0;

            const baseAlpha = (1 - dist / maxDistance) * 0.16;
            const alpha = Math.min(0.85, baseAlpha + hoverBoost * 0.6);

            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle =
              hoverBoost > 0.15
                ? `rgba(0, 229, 255, ${alpha})`
                : i % 4 === 0
                ? `rgba(139, 92, 246, ${alpha})`
                : `rgba(22, 119, 255, ${alpha})`;
            ctx.lineWidth = hoverBoost > 0.15 ? 1.5 : 0.75;
            ctx.stroke();
          }
        }
      }

      // Draw & advance colorful traffic packets across active network links.
      if (activeEdges.length > 0) {
        for (let p = 0; p < packets.length; p++) {
          const pkt = packets[p];
          pkt.t += pkt.speed;
          if (pkt.t >= 1) {
            const edge = activeEdges[(p * 7 + Math.floor(tick * 10)) % activeEdges.length];
            pkt.fromIdx = edge[0];
            pkt.toIdx = edge[1];
            pkt.t = 0;
          }

          const a = nodes[pkt.fromIdx];
          const b = nodes[pkt.toIdx];
          if (!a || !b) continue;

          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > maxDistance * 1.4) {
            pkt.t = 1;
            continue;
          }

          const px = a.x + (b.x - a.x) * pkt.t;
          const py = a.y + (b.y - a.y) * pkt.t;
          const tailT = Math.max(0, pkt.t - 0.14);
          const tx = a.x + (b.x - a.x) * tailT;
          const ty = a.y + (b.y - a.y) * tailT;

          // Neon trail
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.strokeStyle = pkt.color;
          ctx.lineWidth = pkt.kind === 'attack' ? 2 : 1.5;
          ctx.stroke();

          // Packet head
          ctx.beginPath();
          ctx.arc(px, py, pkt.kind === 'attack' ? 2.6 : 2.1, 0, Math.PI * 2);
          ctx.fillStyle = pkt.color;
          ctx.shadowColor = pkt.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Attack packet blocked at destination node by blue security shield pulse
          if (pkt.kind === 'attack' && pkt.t > 0.85 && shields.length < 6) {
            shields.push({ x: b.x, y: b.y, r: 4, alpha: 0.9 });
            pkt.t = 1;
          }
        }
      }

      // Draw shield block pulses
      for (let s = shields.length - 1; s >= 0; s--) {
        const sh = shields[s];
        sh.r += 0.9;
        sh.alpha -= 0.035;
        if (sh.alpha <= 0) {
          shields.splice(s, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, sh.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${sh.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Update & draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;

        if (node.isHub) {
          node.x += (node.anchorX * width - node.x) * 0.004;
          node.y += (node.anchorY * height - node.y) * 0.004;
        } else {
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        const dxMouse = mouseX - node.x;
        const dyMouse = mouseY - node.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        const nearMouse = distMouse < 180;

        if (nearMouse && distMouse > 1) {
          node.x += (dxMouse / distMouse) * 0.35;
          node.y += (dyMouse / distMouse) * 0.35;
        }

        if (node.isHub) {
          const pulse = 10 + Math.sin(tick * 2 + i) * 3;
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulse, 0, Math.PI * 2);
          ctx.strokeStyle = `${node.color}${nearMouse ? 'aa' : '44'}`;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.font = '600 10px "Space Mono", monospace';
          ctx.fillStyle = nearMouse ? '#ffffff' : `${node.color}cc`;
          ctx.fillText(node.label, node.x + 14, node.y + 3);
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, nearMouse ? node.radius * 1.45 : node.radius, 0, Math.PI * 2);
        ctx.fillStyle = nearMouse ? '#ffffff' : node.color;
        ctx.shadowColor = node.isHub ? node.color : 'rgba(0, 229, 255, 0.7)';
        ctx.shadowBlur = nearMouse || node.isHub ? 14 : 7;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="network-background-canvas fixed inset-0 pointer-events-none z-[-1]"
      aria-hidden="true"
    />
  );
}
