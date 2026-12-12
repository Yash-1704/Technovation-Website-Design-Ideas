import React, { useState, useEffect } from 'react';
import {
  Terminal,
  ArrowRight,
  Sparkles,
  Users,
  Network,
  Calendar,
  FolderGit2,
  Cpu,
  Radio,
  ShieldCheck
} from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import NetworkGlobeCanvas from './NetworkGlobeCanvas';
import SecurityGlassCard from './SecurityGlassCard';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const duration = 1400;
    let rafId;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

const NODE_SHORTCUTS = [
  { label: 'Domains', href: '#domains', icon: Network, color: '#00f0ff' },
  { label: 'Events', href: '#events', icon: Calendar, color: '#ff4d1c' },
  { label: 'Projects', href: '#projects', icon: FolderGit2, color: '#00d084' },
  { label: 'Team', href: '#team', icon: Users, color: '#f72585' }
];

export default function Hero({ onOpenJoinModal, onOpenTerminal }) {
  const [cliInput, setCliInput] = useState('ssh join@technovation.abesec');
  const [cliFeedback, setCliFeedback] = useState(
    'Press ENTER or click EXECUTE to initiate recruitment handshake.'
  );

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();

    if (cmd.includes('join') || cmd.includes('ssh') || cmd === '') {
      setCliFeedback('Handshake verified → Opening recruitment pipeline...');
      onOpenJoinModal();
    } else if (cmd.includes('domain') || cmd.includes('radar')) {
      setCliFeedback('Routing to Domain Radar...');
      document.getElementById('domains')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.includes('event') || cmd.includes('typo') || cmd.includes('cyber')) {
      setCliFeedback('Routing to Holographic Event Portals...');
      document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.includes('project') || cmd.includes('repo')) {
      setCliFeedback('Routing to Open-Source Repos...');
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.includes('team') || cmd.includes('node')) {
      setCliFeedback('Routing to Human Mesh...');
      document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.includes('shell') || cmd.includes('help') || cmd.includes('sudo')) {
      setCliFeedback('Launching NetShell Terminal...');
      onOpenTerminal();
    } else {
      setCliFeedback(
        `Unknown route "${cliInput}". Try "join", "domains", "events", "projects", or "shell".`
      );
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#0d0818]/70"
    >
      {/* Background Ambient Glows & Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] bg-gradient-to-br from-cyan-600/15 via-blue-600/10 to-indigo-900/0 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -left-32 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0, 240, 255, 0.2) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(0, 240, 255, 0.2) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(circle at 50% 40%, black 20%, transparent 80%)'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        {/* Split Command Center Grid: Left Narrative/CTA + Right 3D Defense Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 px-4 py-1.5 rounded-full bg-[#0a1224]/85 border border-cyan-500/40 text-cyan-300 text-[11px] sm:text-xs font-mono tracking-wider mb-5 shadow-[0_0_25px_rgba(0,240,255,0.2)] backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{CLUB_INFO.heroSignal}</span>
            </div>

            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#090f1d]/90 border border-cyan-500/30 shadow-xl backdrop-blur-sm mb-5">
              <img
                src="/assets/technovation-crest.png"
                alt="Technovation Crest"
                className="w-11 h-11 object-contain drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/assets/technovation-logo.png';
                }}
              />
              <div className="text-left">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400">
                  {CLUB_INFO.brandTheme} · CYBER COMMAND CENTER
                </div>
                <div className="text-xs sm:text-sm font-bold text-white tracking-wide">
                  CSE Dept · ABES Engineering College
                </div>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white mb-5 leading-[1.08]">
              WHERE CONNECTIONS SPARK{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 drop-shadow-[0_0_35px_rgba(0,240,255,0.4)]">
                CYBER INNOVATION.
              </span>
            </h1>

            <p className="max-w-2xl text-gray-300 text-sm sm:text-base font-light leading-relaxed mb-6">
              {CLUB_INFO.tagline}{' '}
              <span className="text-gray-400">
                Real-time packet defense, zero-trust architecture, cybersecurity CTFs, and student-engineered distributed systems at ABESEC.
              </span>
            </p>

            {/* Hub Node Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
              <span className="text-[11px] font-mono text-gray-500 uppercase tracking-widest flex items-center gap-1.5 mr-1">
                <Radio className="w-3.5 h-3.5 text-cyan-400" />
                NODES:
              </span>
              {NODE_SHORTCUTS.map((node) => {
                const Icon = node.icon;
                return (
                  <a
                    key={node.label}
                    href={node.href}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#091122]/85 border border-white/10 hover:border-cyan-400/60 text-xs font-mono text-gray-300 hover:text-white transition-all"
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: node.color }} />
                    <span>{node.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Terminal Prompt CTA */}
            <div className="w-full max-w-2xl mb-7 rounded-2xl bg-[#060b16]/90 border border-cyan-500/35 shadow-[0_0_40px_rgba(0,240,255,0.16)] backdrop-blur-xl overflow-hidden text-left">
              <div className="flex items-center justify-between px-4 py-2 bg-white/[0.03] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[11px] font-mono text-gray-400">
                    soc@technovation.abesec:~/connect
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="text-[10px] font-mono text-cyan-400 hover:text-cyan-200 flex items-center gap-1"
                >
                  <Cpu className="w-3 h-3" />
                  NETSHELL (`~`)
                </button>
              </div>

              <form
                onSubmit={handleTerminalSubmit}
                className="p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#03060d] border border-white/10 focus-within:border-cyan-400/60 font-mono text-xs sm:text-sm">
                  <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400 shrink-0">$</span>
                  <input
                    type="text"
                    value={cliInput}
                    onChange={(e) => setCliInput(e.target.value)}
                    aria-label="Terminal prompt command"
                    className="w-full bg-transparent text-cyan-100 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold tracking-wider text-[#050811] bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.45)] hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 shrink-0"
                >
                  <span>EXECUTE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="px-4 pb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gray-400">
                <span>{cliFeedback}</span>
                <div className="flex items-center gap-1.5">
                  {[
                    { label: 'join', cmd: 'ssh join@technovation.abesec' },
                    { label: 'domains', cmd: 'explore --domains' },
                    { label: 'events', cmd: 'events --portals' }
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setCliInput(preset.cmd)}
                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-cyan-500/20 text-cyan-300 transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#domains"
                className="px-6 py-3 rounded-xl font-mono text-xs font-bold tracking-wider text-[#050811] bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:scale-[1.02] transition-all flex items-center gap-2 group"
              >
                EXPLORE SECURITY LABS
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#events"
                className="px-6 py-3 rounded-xl font-mono text-xs font-semibold tracking-wider text-cyan-300 bg-[#0a1222]/80 border border-cyan-500/30 hover:border-cyan-400 hover:text-white transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                EVENT PORTALS
              </a>
              <button
                type="button"
                onClick={onOpenJoinModal}
                className="px-6 py-3 rounded-xl font-mono text-xs font-semibold tracking-wider text-gray-200 bg-white/5 border border-white/10 hover:border-emerald-400/50 hover:text-white transition-all flex items-center gap-2"
              >
                <Users className="w-4 h-4 text-emerald-400" />
                JOIN RECRUITMENT
              </button>
            </div>
          </div>

          {/* Right Column: Interactive 3D Network Defense Globe */}
          <div className="lg:col-span-5">
            <NetworkGlobeCanvas />
          </div>
        </div>

        {/* Command Center Dashboard Metrics Strip (Glassmorphic Security Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CLUB_INFO.metrics.map((metric, idx) => (
            <SecurityGlassCard
              key={idx}
              accent="#00f0ff"
              className="p-4 sm:p-5 rounded-2xl bg-[#090f1d]/75 border border-cyan-500/25 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  SOC TELEMETRY
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400">
                <AnimatedCounter target={metric.target} suffix={metric.suffix} />
              </div>
              <div className="text-[11px] font-mono text-gray-400 uppercase tracking-widest mt-0.5">
                {metric.label}
              </div>
            </SecurityGlassCard>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#040711] to-transparent pointer-events-none" />
    </section>
  );
}
