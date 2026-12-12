import React, { useState, useEffect } from 'react';
import { DOMAIN_RADAR } from '../data/clubData';
import {
  Network,
  ShieldAlert,
  Cpu,
  Sparkles,
  Terminal,
  Share2,
  Radar,
  CheckCircle2,
  ChevronRight,
  Award,
  Lock,
  Unlock,
  AlertTriangle,
  ShieldCheck
} from 'lucide-react';

const iconMap = {
  Network,
  ShieldAlert,
  Cpu,
  Sparkles,
  Terminal,
  Share2
};

function EncryptionLabCard() {
  const [step, setStep] = useState(0); // 0: Plaintext, 1: Transforming, 2: Encrypted + Padlock

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 3);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-6 rounded-3xl bg-[#080f20]/90 border border-emerald-500/30 backdrop-blur-xl shadow-[0_0_35px_rgba(0,208,132,0.12)] flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {step === 2 ? (
            <Lock className="w-5 h-5 text-emerald-400 animate-bounce" />
          ) : (
            <Unlock className="w-5 h-5 text-cyan-400" />
          )}
          <h3 className="text-lg font-extrabold text-white font-mono">
            ENCRYPTION PIPELINE
          </h3>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 border border-emerald-400/40 text-emerald-300">
          AES-256-GCM
        </span>
      </div>

      {/* 3-Step Visual Transformation */}
      <div className="space-y-3 mb-4">
        <div
          className={`p-3 rounded-xl border font-mono text-xs transition-all ${
            step === 0
              ? 'bg-cyan-500/15 border-cyan-400 text-white'
              : 'bg-[#040812] border-white/10 text-gray-500'
          }`}
        >
          <span className="text-[10px] text-cyan-400 block mb-0.5">STEP 01 · PLAINTEXT</span>
          <code>&quot;ABESEC_NODE_HANDSHAKE_0x7F&quot;</code>
        </div>

        <div
          className={`p-3 rounded-xl border font-mono text-xs transition-all ${
            step === 1
              ? 'bg-amber-500/15 border-amber-400 text-amber-200'
              : 'bg-[#040812] border-white/10 text-gray-500'
          }`}
        >
          <span className="text-[10px] text-amber-400 block mb-0.5">
            STEP 02 · CIPHER SCRAMBLE
          </span>
          <code>9f86d081884c7d659a2feaa0c55ad015...</code>
        </div>

        <div
          className={`p-3 rounded-xl border font-mono text-xs flex items-center justify-between transition-all ${
            step === 2
              ? 'bg-emerald-500/15 border-emerald-400 text-emerald-200 shadow-[0_0_20px_rgba(0,208,132,0.25)]'
              : 'bg-[#040812] border-white/10 text-gray-500'
          }`}
        >
          <div>
            <span className="text-[10px] text-emerald-400 block mb-0.5">
              STEP 03 · SEALED PAYLOAD
            </span>
            <code>TLSv1.3[0xE4A1::LOCKED]</code>
          </div>
          <Lock
            className={`w-5 h-5 shrink-0 ${
              step === 2 ? 'text-emerald-400' : 'text-gray-600'
            }`}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-2 border-t border-white/10">
        <span>Zero-Knowledge Tunnel Verified</span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % 3)}
          className="text-emerald-400 hover:text-white transition-colors"
        >
          STEP →
        </button>
      </div>
    </div>
  );
}

function IntrusionDetectionCard() {
  // 0: normal mesh, 1: rogue red node appears, 2: IDS alert pulse, 3: rogue node disconnected
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhase((p) => (p + 1) % 4);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const phaseLabels = [
    'ALL NODES NOMINAL · MONITORING TRAFFIC',
    'ANOMALY: ROGUE RED NODE INJECTED',
    'IDS ALERT: ISOLATING HOSTILE VECTOR',
    'THREAT QUARANTINED & DISCONNECTED'
  ];

  const safeNodes = [
    { id: 'N1', x: 75, y: 55 },
    { id: 'N2', x: 180, y: 45 },
    { id: 'N3', x: 130, y: 125 },
    { id: 'N4', x: 255, y: 115 }
  ];

  const rogueVisible = phase >= 1 && phase <= 2;
  const rogueDisconnected = phase === 3;

  return (
    <div className="p-6 rounded-3xl bg-[#080f20]/90 border border-rose-500/30 backdrop-blur-xl shadow-[0_0_35px_rgba(255,59,48,0.12)] flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {phase === 1 || phase === 2 ? (
            <AlertTriangle className="w-5 h-5 text-rose-400 animate-pulse" />
          ) : (
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
          )}
          <h3 className="text-lg font-extrabold text-white font-mono">
            INTRUSION DETECTION (IDS)
          </h3>
        </div>
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
            phase === 1 || phase === 2
              ? 'bg-rose-500/20 border-rose-400/50 text-rose-300'
              : 'bg-cyan-500/15 border-cyan-400/40 text-cyan-300'
          }`}
        >
          {phase === 1 || phase === 2 ? 'ALERT' : 'PROTECTED'}
        </span>
      </div>

      {/* IDS Topology SVG */}
      <div className="rounded-2xl bg-[#03060f] border border-white/10 p-2 mb-3">
        <svg viewBox="0 0 360 165" className="w-full h-40">
          {/* Healthy links */}
          <line x1="75" y1="55" x2="180" y2="45" stroke="#00f0ff" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="75" y1="55" x2="130" y2="125" stroke="#00f0ff" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="180" y1="45" x2="130" y2="125" stroke="#00f0ff" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="180" y1="45" x2="255" y2="115" stroke="#00f0ff" strokeOpacity="0.4" strokeWidth="1.5" />

          {/* Hostile link before quarantine */}
          {rogueVisible && (
            <line
              x1="255"
              y1="115"
              x2="315"
              y2="55"
              stroke="#ff3b30"
              strokeWidth="2"
              strokeDasharray={phase === 2 ? '4 4' : undefined}
            />
          )}

          {/* Safe nodes */}
          {safeNodes.map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="12" fill="#08162c" stroke="#00f0ff" strokeWidth="2" />
              <text
                x={n.x}
                y={n.y + 3}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="8"
                fontFamily="Space Mono, monospace"
              >
                {n.id}
              </text>
            </g>
          ))}

          {/* Rogue Red Node */}
          {(rogueVisible || rogueDisconnected) && (
            <g opacity={rogueDisconnected ? 0.25 : 1}>
              {phase === 2 && (
                <circle
                  cx="315"
                  cy="55"
                  r="24"
                  fill="none"
                  stroke="#ff3b30"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx="315"
                cy="55"
                r="13"
                fill="#2b090b"
                stroke="#ff3b30"
                strokeWidth="2.5"
              />
              <text
                x="315"
                y="58"
                textAnchor="middle"
                fill="#ff3b30"
                fontSize="8"
                fontWeight="700"
                fontFamily="Space Mono, monospace"
              >
                {rogueDisconnected ? 'DROP' : 'ATK'}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className={phase === 1 || phase === 2 ? 'text-rose-300' : 'text-emerald-300'}>
          {phaseLabels[phase]}
        </span>
      </div>
    </div>
  );
}

export default function DomainsSection() {
  const [selectedId, setSelectedId] = useState(DOMAIN_RADAR[0].id);
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);

  const activeDomain = DOMAIN_RADAR.find((d) => d.id === selectedId) || DOMAIN_RADAR[0];
  const ActiveIcon = iconMap[activeDomain.icon] || Network;
  const activeTier = activeDomain.skillTree[selectedTierIdx] || activeDomain.skillTree[0];

  const handleSelectDomain = (id) => {
    setSelectedId(id);
    setSelectedTierIdx(0);
  };

  const cx = 210;
  const cy = 210;
  const radius = 148;

  return (
    <section id="domains" className="relative py-28 bg-[#03060f] overflow-hidden border-t border-white/5">
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[160px] opacity-15 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: activeDomain.accent }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Radar className="w-3.5 h-3.5" />
            INTERACTIVE DOMAIN RADAR & CYBERSECURITY LABS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            EXPLORE THE{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              DOMAIN MATRIX
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Click any orbiting node on the radar to trace its animated signal path, unlock its skill tree, and inspect live cybersecurity simulations.
          </p>
        </div>

        {/* Radar + Skill Tree */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[430px] aspect-square rounded-3xl bg-[#070c1a]/80 border border-cyan-500/20 backdrop-blur-xl p-3 shadow-2xl">
              <svg viewBox="0 0 420 420" className="w-full h-full">
                {[65, 110, 155, 190].map((r) => (
                  <circle
                    key={r}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke="rgba(0, 240, 255, 0.12)"
                    strokeDasharray="4 4"
                  />
                ))}

                {DOMAIN_RADAR.map((domain) => {
                  const rad = (domain.angle * Math.PI) / 180;
                  const nx = cx + Math.cos(rad) * radius;
                  const ny = cy + Math.sin(rad) * radius;
                  const isActive = domain.id === selectedId;

                  return (
                    <g key={`edge-${domain.id}`}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={nx}
                        y2={ny}
                        stroke={isActive ? domain.accent : 'rgba(255,255,255,0.14)'}
                        strokeWidth={isActive ? 2.5 : 1.2}
                        className={isActive ? 'animate-dash-flow' : ''}
                      />
                      {isActive && (
                        <circle r="4" fill={domain.accent}>
                          <animateMotion
                            dur="1.6s"
                            repeatCount="indefinite"
                            path={`M ${cx} ${cy} L ${nx} ${ny}`}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}

                <g>
                  <circle cx={cx} cy={cy} r="46" fill="#081024" stroke={activeDomain.accent} strokeWidth="2" />
                  <text
                    x={cx}
                    y={cy - 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="Space Mono, monospace"
                  >
                    NETWORK
                  </text>
                  <text
                    x={cx}
                    y={cy + 10}
                    textAnchor="middle"
                    fill={activeDomain.accent}
                    fontSize="9"
                    fontFamily="Space Mono, monospace"
                  >
                    OF IDEAS
                  </text>
                </g>

                {DOMAIN_RADAR.map((domain) => {
                  const rad = (domain.angle * Math.PI) / 180;
                  const nx = cx + Math.cos(rad) * radius;
                  const ny = cy + Math.sin(rad) * radius;
                  const isActive = domain.id === selectedId;

                  return (
                    <g
                      key={domain.id}
                      onClick={() => handleSelectDomain(domain.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${domain.name} domain`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectDomain(domain.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={nx}
                          cy={ny}
                          r="36"
                          fill="none"
                          stroke={domain.accent}
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        cx={nx}
                        cy={ny}
                        r={isActive ? 29 : 25}
                        fill={isActive ? `${domain.accent}28` : '#0a1226'}
                        stroke={isActive ? domain.accent : 'rgba(255,255,255,0.25)'}
                        strokeWidth={isActive ? 2.5 : 1.2}
                      />
                      <text
                        x={nx}
                        y={ny + 3}
                        textAnchor="middle"
                        fill={isActive ? '#ffffff' : '#cbd5e1'}
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="Space Mono, monospace"
                      >
                        {domain.short}
                      </text>
                      <text
                        x={nx}
                        y={ny + 42}
                        textAnchor="middle"
                        fill={isActive ? domain.accent : '#94a3b8'}
                        fontSize="9.5"
                        fontWeight={isActive ? '700' : '500'}
                        fontFamily="Outfit, sans-serif"
                      >
                        {domain.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div
              className="p-6 sm:p-8 rounded-3xl bg-[#080f1f]/90 border backdrop-blur-2xl shadow-2xl transition-all duration-300"
              style={{
                borderColor: `${activeDomain.accent}45`,
                boxShadow: `0 0 40px ${activeDomain.accent}18`
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10 mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className="p-3 rounded-2xl border"
                    style={{
                      color: activeDomain.accent,
                      borderColor: `${activeDomain.accent}50`,
                      backgroundColor: `${activeDomain.accent}18`
                    }}
                  >
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span
                      className="text-[11px] font-mono font-bold uppercase tracking-widest"
                      style={{ color: activeDomain.accent }}
                    >
                      DOMAIN SKILL TREE
                    </span>
                    <h3 className="text-2xl font-black text-white">{activeDomain.name}</h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeDomain.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-gray-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-6">{activeDomain.summary}</p>

              <div className="relative space-y-4">
                {activeDomain.skillTree.map((node, idx) => {
                  const isUnlocked = idx <= selectedTierIdx;
                  const isCurrent = idx === selectedTierIdx;
                  return (
                    <button
                      key={node.tier}
                      type="button"
                      onClick={() => setSelectedTierIdx(idx)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start justify-between gap-4 ${
                        isCurrent
                          ? 'bg-[#0e1933] scale-[1.01]'
                          : isUnlocked
                          ? 'bg-white/[0.04] border-white/15 hover:border-white/30'
                          : 'bg-white/[0.02] border-white/5 hover:border-white/20 opacity-80'
                      }`}
                      style={{
                        borderColor: isCurrent ? activeDomain.accent : undefined,
                        boxShadow: isCurrent ? `0 0 22px ${activeDomain.accent}25` : undefined
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-8 h-8 rounded-xl border flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5"
                          style={{
                            color: isUnlocked ? '#050811' : activeDomain.accent,
                            backgroundColor: isUnlocked ? activeDomain.accent : `${activeDomain.accent}15`,
                            borderColor: `${activeDomain.accent}50`
                          }}
                        >
                          {idx + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className="text-[10px] font-mono font-bold tracking-widest"
                              style={{ color: activeDomain.accent }}
                            >
                              {node.tier}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-amber-300 border border-amber-400/20">
                              {node.xp}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-white">{node.title}</h4>
                          <p className="text-xs text-gray-400 mt-1">{node.detail}</p>
                        </div>
                      </div>

                      <ChevronRight
                        className={`w-4 h-4 shrink-0 mt-2 transition-transform ${
                          isCurrent ? 'translate-x-1 text-white' : 'text-gray-500'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  Active Milestone: {activeTier.title}
                </span>
                <span className="flex items-center gap-1 text-gray-400">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  Total Track XP: 850 XP
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Cybersecurity Visualizations: Encryption Pipeline & Intrusion Detection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <EncryptionLabCard />
          <IntrusionDetectionCard />
        </div>
      </div>
    </section>
  );
}
