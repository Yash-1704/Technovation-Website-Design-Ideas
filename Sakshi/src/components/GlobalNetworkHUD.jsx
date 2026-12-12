import React, { useEffect, useState, useRef } from 'react';
import { Terminal, Wifi, X, Activity, Sparkles } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* A. Custom Glowing Node Cursor                                               */
/* -------------------------------------------------------------------------- */
export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return finePointer && !reducedMotion;
  });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let frameId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      const target = e.target;
      if (target && target.closest('a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      frameId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    frameId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(frameId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]" aria-hidden="true">
      {/* Outer Pulse Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-5 -mt-5 w-10 h-10 rounded-full border transition-all duration-150 ${
          isHovering
            ? 'scale-150 border-cyan-300 bg-cyan-400/10 shadow-[0_0_20px_rgba(0,240,255,0.55)]'
            : 'scale-100 border-cyan-400/50'
        } ${isClicking ? 'scale-75 border-emerald-400' : ''}`}
      />
      {/* Core Glowing Node */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1.5 -mt-1.5 w-3 h-3 rounded-full transition-colors duration-150 ${
          isHovering
            ? 'bg-white shadow-[0_0_14px_rgba(0,240,255,1)]'
            : 'bg-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.85)]'
        }`}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* B. Cyber Facility Launch Sequence Loader                                   */
/* -------------------------------------------------------------------------- */
const LAUNCH_STEPS = [
  'INIT KERNEL // TECHNOVATION SOC v4.2',
  'VERIFYING ZERO-TRUST FIREWALL GATE...',
  'ESTABLISHING AES-256 ENCRYPTED MESH...',
  'SECURE FACILITY CLEARANCE GRANTED'
];

export function SignalLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = Date.now();
    const duration = 1150;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 200);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (!visible) return null;

  const bars = [18, 36, 54, 72, 90];
  const activeStepIdx = Math.min(
    LAUNCH_STEPS.length - 1,
    Math.floor((progress / 100) * LAUNCH_STEPS.length)
  );

  return (
    <div className="fixed inset-0 z-[90] bg-[#02050b] flex flex-col items-center justify-center p-6 transition-opacity duration-300">
      {/* Signal Strength + Radar Ring */}
      <div className="relative flex items-center justify-center mb-6">
        <div className="w-28 h-28 rounded-full border border-cyan-500/30 animate-ping absolute opacity-30" />
        <div className="w-24 h-24 rounded-full border border-cyan-400/50 bg-[#061022] flex items-end justify-center gap-1.5 pb-6 shadow-[0_0_35px_rgba(0,240,255,0.3)]">
          {bars.map((threshold, idx) => {
            const active = progress >= threshold - 12;
            return (
              <div
                key={threshold}
                className={`w-2 rounded-t-sm transition-all duration-150 ${
                  active
                    ? 'bg-gradient-to-t from-cyan-500 to-emerald-300 shadow-[0_0_12px_rgba(0,240,255,0.75)]'
                    : 'bg-white/10'
                }`}
                style={{ height: `${(idx + 1) * 8}px` }}
              />
            );
          })}
        </div>
      </div>

      {/* Cyber Launch Sequence Log */}
      <div className="w-full max-w-md rounded-2xl bg-[#050a16] border border-cyan-500/30 p-4 mb-5 font-mono text-[11px] space-y-1.5 shadow-2xl">
        {LAUNCH_STEPS.map((step, idx) => {
          const done = idx < activeStepIdx || progress === 100;
          const current = idx === activeStepIdx && progress < 100;
          return (
            <div
              key={step}
              className={`flex items-center justify-between ${
                done
                  ? 'text-emerald-400'
                  : current
                  ? 'text-cyan-300'
                  : 'text-gray-600'
              }`}
            >
              <span>{`> ${step}`}</span>
              <span>{done ? '[OK]' : current ? '[...]' : '[WAIT]'}</span>
            </div>
          );
        })}
      </div>

      <div className="font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase mb-2">
        LAUNCH SEQUENCE · {progress}%
      </div>
      <div className="w-64 h-1 rounded-full bg-white/10 overflow-hidden mb-5">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-blue-500 transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        onClick={() => {
          setVisible(false);
          if (onComplete) onComplete();
        }}
        className="text-[11px] font-mono text-gray-500 hover:text-cyan-300 transition-colors"
      >
        BYPASS LAUNCH SEQUENCE →
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* C. Scroll Progress Network Path                                            */
/* -------------------------------------------------------------------------- */
const SECTIONS = [
  { id: 'hero', label: 'CORE' },
  { id: 'network-domains', label: 'SIGNAL' },
  { id: 'about', label: 'GENESIS' },
  { id: 'domains', label: 'RADAR' },
  { id: 'departments', label: 'WINGS' },
  { id: 'events', label: 'ARENAS' },
  { id: 'projects', label: 'REPOS' },
  { id: 'team', label: 'NODES' },
  { id: 'community', label: 'GUILD' },
  { id: 'gallery', label: 'MEMORY' },
  { id: 'contact', label: 'LINK' },
  { id: 'faq', label: 'FAQ' },
];

export function ScrollProgressPath() {
  const [activeId, setActiveId] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);

      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Network scroll progress path"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 select-none"
    >
      <div className="relative flex flex-col items-end gap-2 py-2 px-2 rounded-2xl bg-[#060b16]/75 border border-cyan-500/20 backdrop-blur-xl">
        {/* Vertical Spine Background */}
        <div className="absolute right-[13px] top-4 bottom-4 w-[2px] bg-white/10 rounded-full overflow-hidden pointer-events-none">
          <div
            className="w-full bg-gradient-to-b from-cyan-400 to-purple-500 transition-all duration-150"
            style={{ height: `${scrollPct}%` }}
          />
        </div>

        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="group relative flex items-center gap-2 pr-0.5 py-0.5 text-right focus:outline-none"
            >
              <span
                className={`text-[9px] font-mono tracking-widest transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-300 font-bold opacity-100 translate-x-0'
                    : 'text-gray-500 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`relative z-10 w-2.5 h-2.5 rounded-full border transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-400 border-white scale-125 shadow-[0_0_12px_rgba(0,240,255,0.95)]'
                    : 'bg-[#091122] border-cyan-500/40 group-hover:border-cyan-300'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------------------- */
/* E. Floating Network Status Widget                                          */
/* -------------------------------------------------------------------------- */
export function NetworkStatusWidget({ onOpenTerminal }) {
  const [latency, setLatency] = useState(12);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setLatency(Math.floor(10 + Math.random() * 8));
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed top-[76px] right-4 z-40 hidden md:flex items-center">
      {minimized ? (
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#070d1c]/85 border border-cyan-500/30 backdrop-blur-xl text-[11px] font-mono text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:border-cyan-400 transition-all"
          title="Expand Network Telemetry"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>MESH: {latency}ms</span>
        </button>
      ) : (
        <div className="flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-[#070d1c]/85 border border-cyan-500/30 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)]">
          {/* Signal Bars */}
          <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            {[0, 1, 2, 3].map((bar) => (
              <span
                key={bar}
                className="w-1 bg-cyan-400 rounded-t-sm animate-signal-bar"
                style={{
                  height: `${(bar + 1) * 25}%`,
                  animationDelay: `${bar * 150}ms`
                }}
              />
            ))}
          </div>

          <div className="flex flex-col leading-tight">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 font-bold tracking-wider">
              <Wifi className="w-3 h-3" />
              <span>MESH ONLINE · {latency}ms</span>
            </div>
            <span className="text-[10px] font-mono text-gray-400">
              39 ACTIVE NODES · 6 WINGS
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/40 text-[10px] font-mono font-bold text-cyan-300 hover:bg-cyan-400 hover:text-black transition-all"
            title="Open NetShell Terminal (`~` or type 'technovation')"
          >
            <Terminal className="w-3 h-3" />
            <span>SHELL</span>
          </button>

          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize status widget"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* D. Easter Egg Hidden Terminal (NetShell)                                   */
/* -------------------------------------------------------------------------- */
const INITIAL_LOGS = [
  { type: 'sys', text: 'TECHNOVATION NETSHELL v2.6 · ABESEC CSE CORE' },
  { type: 'sys', text: 'Signal locked. Type "help" for available protocols.' },
];

export function EasterEggTerminal({ isOpen, onClose, onOpenJoinModal }) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [matrixMode, setMatrixMode] = useState(false);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!isOpen) return null;

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const next = [...logs, { type: 'cmd', text: `guest@abesec-mesh:~$ ${raw}` }];

    if (cmd === 'help') {
      next.push({
        type: 'out',
        text: 'Commands: help | whoami | ping | nodes | domains | events | join | matrix | clear | exit'
      });
    } else if (cmd === 'whoami') {
      next.push({
        type: 'out',
        text: 'NODE: Prospective Builder @ ABES Engineering College · Clearance: VISITOR_MESH'
      });
    } else if (cmd === 'ping') {
      next.push({
        type: 'ok',
        text: '64 bytes from technovation-core.abesec: icmp_seq=1 ttl=64 time=11.4 ms [0% packet loss]'
      });
    } else if (cmd === 'nodes') {
      next.push({
        type: 'out',
        text: 'Core Board: Shresth (GenSec), Ayush (JtSec), Chaitanya (JtSec), Lavi (Treasurer) | 6 Wings · 35+ Builders · 500+ Alumni'
      });
    } else if (cmd === 'domains') {
      next.push({
        type: 'out',
        text: 'Active Domains: Networking | Cybersecurity | Emerging Tech | Innovation | Problem Solving | Collaboration'
      });
    } else if (cmd === 'events') {
      next.push({
        type: 'out',
        text: 'Flagship Arenas: TypoBuzz 7.0 (Jan 24) · CyberQuest CTF (Mar 14) · Vertigo Tech Fest (Apr 18)'
      });
    } else if (cmd === 'matrix') {
      setMatrixMode((m) => !m);
      next.push({
        type: 'ok',
        text: !matrixMode
          ? 'OVERCLOCK MODE: Phosphor green telemetry activated.'
          : 'STANDARD MODE: Cyan telemetry restored.'
      });
    } else if (cmd === 'join') {
      next.push({ type: 'ok', text: 'Launching Technovation Recruitment Pipeline...' });
      setLogs(next);
      setInput('');
      setTimeout(() => {
        onClose();
        onOpenJoinModal();
      }, 450);
      return;
    } else if (cmd === 'clear') {
      setLogs(INITIAL_LOGS);
      setInput('');
      return;
    } else if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    } else {
      next.push({
        type: 'err',
        text: `Unknown command "${cmd}". Type "help" to inspect supported network directives.`
      });
    }

    setLogs(next);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden ${
          matrixMode
            ? 'bg-[#030d05] border-emerald-400/50 shadow-[0_0_50px_rgba(16,185,129,0.25)]'
            : 'bg-[#050914] border-cyan-500/40 shadow-[0_0_50px_rgba(0,240,255,0.25)]'
        }`}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>TECHNOVATION // NETSHELL EASTER EGG</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-gray-400">
              <Sparkles className="w-3 h-3 text-amber-400" />
              SECRET NODE UNLOCKED
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
              aria-label="Close NetShell"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Log output */}
        <div className="h-72 overflow-y-auto p-4 font-mono text-xs space-y-2">
          {logs.map((item, idx) => (
            <div
              key={idx}
              className={
                item.type === 'cmd'
                  ? 'text-white font-bold'
                  : item.type === 'err'
                  ? 'text-rose-400'
                  : item.type === 'ok'
                  ? 'text-emerald-400'
                  : item.type === 'sys'
                  ? 'text-cyan-400'
                  : matrixMode
                  ? 'text-emerald-300/90'
                  : 'text-gray-300'
              }
            >
              {item.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Quick Command Pills */}
        <div className="px-4 py-2 border-t border-white/5 flex flex-wrap gap-1.5 bg-white/[0.02]">
          {['help', 'ping', 'nodes', 'domains', 'events', 'matrix', 'join'].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCommand(quick)}
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-[10px] font-mono text-cyan-300 transition-colors"
            >
              {quick}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-[#02050b] border-t border-white/10 font-mono text-xs"
        >
          <span className="text-emerald-400 shrink-0">guest@abesec:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (e.g. ping, nodes, join)..."
            className="flex-1 bg-transparent text-white placeholder-gray-600 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
