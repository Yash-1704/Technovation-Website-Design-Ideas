import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CLUB_INFO, TIMELINE_MILESTONES, VISION_MISSION } from '../data/clubData';
import { BookOpen, Compass, CheckCircle2, GitCommit, Radio, Layers, Shield } from 'lucide-react';

function FirewallGateWidget() {
  const canvasRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [stats, setStats] = useState({ passed: 312, dropped: 48 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.parentElement?.clientWidth || 680);
    const height = (canvas.height = 175);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
    };
    window.addEventListener('resize', handleResize);

    const packets = [];
    const rejections = [];
    let frame = 0;
    let scanFlash = 0;
    let rafId;

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      const gateX = width * 0.5;

      if (frame % 22 === 0) {
        const isHostile = Math.random() < 0.34;
        packets.push({
          x: 16,
          y: 28 + Math.random() * (height - 56),
          vx: 2.3 + Math.random() * 1.3,
          hostile: isHostile,
          scanned: false
        });
      }

      // Draw lane guide lines
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      [42, 88, 134].forEach((ly) => {
        ctx.beginPath();
        ctx.moveTo(0, ly);
        ctx.lineTo(width, ly);
        ctx.stroke();
      });

      // Draw Firewall Gate Beam
      const glowAlpha = scanFlash > 0 ? 0.9 : 0.45;
      if (scanFlash > 0) scanFlash -= 0.06;

      ctx.beginPath();
      ctx.moveTo(gateX, 12);
      ctx.lineTo(gateX, height - 12);
      ctx.strokeStyle = `rgba(0, 240, 255, ${glowAlpha})`;
      ctx.lineWidth = scanFlash > 0 ? 5 : 3;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = scanFlash > 0 ? 22 : 12;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Advance & draw packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.x += p.vx;

        if (!p.scanned && p.x >= gateX - 6) {
          p.scanned = true;
          scanFlash = 1;
          if (p.hostile) {
            rejections.push({ x: gateX - 6, y: p.y, r: 4, alpha: 1 });
            packets.splice(i, 1);
            setStats((s) => ({ ...s, dropped: s.dropped + 1 }));
            continue;
          } else {
            setStats((s) => ({ ...s, passed: s.passed + 1 }));
          }
        }

        if (p.x > width + 12) {
          packets.splice(i, 1);
          continue;
        }

        const color = p.hostile ? '#ff3b30' : '#00d084';
        ctx.beginPath();
        ctx.moveTo(p.x - 16, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw red rejection bursts at gate
      for (let r = rejections.length - 1; r >= 0; r--) {
        const rej = rejections[r];
        rej.r += 1.1;
        rej.alpha -= 0.04;
        if (rej.alpha <= 0) {
          rejections.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rej.x, rej.y, rej.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 59, 48, ${rej.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mb-20 p-6 rounded-3xl bg-[#070d1d]/90 border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_40px_rgba(0,240,255,0.12)] relative overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base sm:text-lg font-extrabold text-white font-mono">
            ZERO-TRUST FIREWALL GATE
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono">
          <span className="text-emerald-400">ENCRYPTED PASS: {stats.passed}</span>
          <span className="text-rose-400">THREATS DROPPED: {stats.dropped}</span>
        </div>
      </div>

      <div className="relative rounded-2xl bg-[#03060f] border border-white/10 overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-[175px] block" />

        <div className="absolute top-2 left-3 text-[10px] font-mono text-gray-400">
          INGRESS STREAM (EXTERNAL)
        </div>
        <div className="absolute top-2 right-3 text-[10px] font-mono text-emerald-400">
          ABESEC PROTECTED MESH
        </div>

        {/* Hover Deep Packet Inspection Overlay */}
        {hovered && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#07142b]/95 border border-cyan-400/50 text-[11px] font-mono text-cyan-200 shadow-[0_0_20px_rgba(0,240,255,0.35)] whitespace-nowrap animate-fadeIn">
            DPI ACTIVE · ALLOW: TLS 1.3 GREEN · DROP: SYN-FLOOD / MALICIOUS RED
          </div>
        )}
      </div>
    </div>
  );
}

export default function AboutSection() {
  const { manifesto } = CLUB_INFO;

  return (
    <section id="about" className="relative py-28 bg-[#100a1d] overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Compass className="w-3.5 h-3.5" />
            FOUNDATIONS & GENESIS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            THE ARCHITECTURE OF{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              DISRUPTION
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            {CLUB_INFO.motto}
          </p>
        </div>

        {/* Firewall Gate Animation */}
        <FirewallGateWidget />

        {/* Story Spread Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-24">
          <div className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-[#090f1e]/80 border border-cyan-500/20 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
            <div>
              <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Origin Annals · Established {CLUB_INFO.establishedYear}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                {manifesto.title}
              </h3>
              <p className="text-cyan-200/90 text-base sm:text-lg font-medium leading-relaxed mb-6">
                {manifesto.lead}
              </p>
              {manifesto.paragraphs.map((p, idx) => (
                <p key={idx} className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4">
                  {p}
                </p>
              ))}
            </div>

            <div className="pt-6 border-t border-white/5 flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                Department of CSE Affiliated
              </span>
              <span>•</span>
              <span>ABES Engineering College, Ghaziabad</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#0c142b] to-[#070b16] border border-cyan-500/30 flex flex-col items-center text-center relative overflow-hidden">
              <div className="w-24 h-24 mb-4 rounded-2xl p-2 bg-black/40 border border-cyan-500/30 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                <img
                  src="/assets/technovation-logo.png"
                  alt="Technovation Logo"
                  className="w-full h-full object-cover rounded-xl"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/technovation-crest.png';
                  }}
                />
              </div>
              <h4 className="text-xl font-bold text-white mb-1">TECHNOVATION</h4>
              <p className="text-xs font-mono text-cyan-300 uppercase tracking-widest mb-4">
                {CLUB_INFO.brandTheme} · ABESEC
              </p>
              <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
                Official contact:{' '}
                <a href={`mailto:${CLUB_INFO.email}`} className="text-cyan-400 hover:underline">
                  {CLUB_INFO.email}
                </a>
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0a1222]/60 border border-white/10 backdrop-blur-md">
              <p className="text-gray-300 text-sm italic font-serif leading-relaxed mb-3">
                "The most groundbreaking ideas never emerge from solitary silos; they ignite when divergent minds collide."
              </p>
              <div className="text-xs font-mono text-cyan-400 tracking-wider">
                — Founders Council Annals, MMXX
              </div>
            </div>
          </div>
        </div>

        {/* Vision + Mission Node Cards Connected with Animated Signal Lines */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono tracking-widest mb-3">
              <Radio className="w-3.5 h-3.5" />
              VISION & MISSION TOPOLOGY
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              CONNECTED PURPOSE NODES
            </h3>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0b1630] to-[#070d1c] border border-cyan-400/50 shadow-[0_0_40px_rgba(0,240,255,0.2)] text-center relative z-10"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-[10px] font-mono font-bold tracking-widest text-cyan-300 mb-3">
                {VISION_MISSION.vision.code}
              </span>
              <h4 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                {VISION_MISSION.vision.title}
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {VISION_MISSION.vision.statement}
              </p>
            </motion.div>

            <div className="hidden lg:block h-16 max-w-4xl mx-auto relative">
              <svg viewBox="0 0 800 80" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M 400 0 L 400 34 L 130 34 L 130 80"
                  fill="none"
                  stroke="#00f0ff"
                  strokeWidth="2"
                  className="animate-dash-flow opacity-70"
                />
                <path
                  d="M 400 0 L 400 80"
                  fill="none"
                  stroke="#00d084"
                  strokeWidth="2"
                  className="animate-dash-flow opacity-70"
                />
                <path
                  d="M 400 0 L 400 34 L 670 34 L 670 80"
                  fill="none"
                  stroke="#f72585"
                  strokeWidth="2"
                  className="animate-dash-flow opacity-70"
                />
              </svg>
            </div>

            <div className="lg:hidden w-0.5 h-8 bg-gradient-to-b from-cyan-400 to-purple-500 mx-auto" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {VISION_MISSION.missions.map((mission, idx) => (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.12 }}
                  className="p-6 rounded-2xl bg-[#080f1f]/90 border backdrop-blur-xl hover:scale-[1.02] transition-all relative"
                  style={{
                    borderColor: `${mission.accent}45`,
                    boxShadow: `0 0 25px ${mission.accent}18`
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[10px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: mission.accent,
                        borderColor: `${mission.accent}45`,
                        backgroundColor: `${mission.accent}15`
                      }}
                    >
                      {mission.code}
                    </span>
                    <span
                      className="w-2.5 h-2.5 rounded-full animate-pulse"
                      style={{ backgroundColor: mission.accent }}
                    />
                  </div>
                  <h5 className="text-lg font-bold text-white mb-2">{mission.title}</h5>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {mission.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Network & Achievement Vertical Timeline */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono tracking-widest mb-3">
              <GitCommit className="w-3.5 h-3.5" />
              NETWORK & ACHIEVEMENT TIMELINE
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              PROTOCOL EVOLUTION (2019 – 2026)
            </h3>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-emerald-400 to-pink-500 sm:-translate-x-1/2 opacity-40" />

            <div className="space-y-10">
              {TIMELINE_MILESTONES.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={item.nodeId}
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className={`relative flex items-start sm:items-center ${
                      isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}
                  >
                    <div
                      className="absolute left-5 sm:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-[#050811] z-10 flex items-center justify-center"
                      style={{
                        backgroundColor: item.accent,
                        boxShadow: `0 0 16px ${item.accent}`
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>

                    <div className={`ml-12 sm:ml-0 sm:w-[46%] ${isLeft ? 'sm:pr-8' : 'sm:pl-8'}`}>
                      <div
                        className="p-5 sm:p-6 rounded-2xl bg-[#091022]/90 border backdrop-blur-xl hover:bg-[#0d1730] transition-colors"
                        style={{ borderColor: `${item.accent}40` }}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span
                            className="font-mono text-sm font-black"
                            style={{ color: item.accent }}
                          >
                            {item.year}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10">
                            {item.tag}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* The 4 Sacred Pillars */}
        <div>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
              <Layers className="w-3.5 h-3.5" />
              CORE DOCTRINE
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              OUR FOUR SACRED PILLARS
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-2 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {manifesto.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 rounded-2xl bg-[#090f1d]/70 border border-white/5 hover:border-cyan-500/30 hover:bg-[#0c152b] transition-all duration-300 group"
              >
                <div className="font-mono text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-600 mb-3 group-hover:scale-105 transition-transform">
                  {pillar.number}
                </div>
                <h4 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
