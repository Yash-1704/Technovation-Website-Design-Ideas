import React, { useState } from 'react';
import { HEX_NETWORK_DOMAINS } from '../data/clubData';
import { Network, ShieldAlert, Cpu, Users, Zap, Radio, BrainCircuit } from 'lucide-react';

const iconMap = {
  Network,
  ShieldAlert,
  Cpu,
  Users,
  Zap
};

const BRAIN_NODES = [
  { id: 'cybersecurity', label: 'Cybersecurity', x: 110, y: 65, color: '#ff4d1c', href: '#domains', note: 'Intrusion detection, AES encryption, and CyberQuest CTF defense.' },
  { id: 'networking', label: 'Networking', x: 370, y: 65, color: '#00f0ff', href: '#domains', note: 'TCP/IP routing, Wireshark telemetry, and socket engineering.' },
  { id: 'projects', label: 'Projects', x: 80, y: 205, color: '#00d084', href: '#projects', note: 'Open-source security scanners, telemetry tools, and arena engines.' },
  { id: 'events', label: 'Events', x: 400, y: 205, color: '#f72585', href: '#events', note: 'Holographic portals for TypoBuzz, CyberQuest, and Vertigo.' },
  { id: 'community', label: 'Community', x: 240, y: 255, color: '#ffb703', href: '#community', note: 'Peer mentorship, guild badges, and 500+ ABESEC alumni.' }
];

export default function HexagonNetworkSection() {
  const [activeHexId, setActiveHexId] = useState(HEX_NETWORK_DOMAINS[0].id);
  const [activeBrainId, setActiveBrainId] = useState(BRAIN_NODES[0].id);

  const activeBrainNode =
    BRAIN_NODES.find((n) => n.id === activeBrainId) || BRAIN_NODES[0];

  return (
    <section
      id="network-domains"
      className="relative py-24 bg-[#040711] border-y border-cyan-500/10 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* AI Security Brain Centerpiece */}
        <div className="mb-20 p-6 sm:p-8 rounded-3xl bg-[#070d1d]/90 border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_50px_rgba(0,240,255,0.12)]">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-7/12 w-full">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono tracking-widest mb-3">
                <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
                AI SECURITY BRAIN · THE NETWORK OF IDEAS
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                NEURAL CORE ARCHITECTURE
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-mono mb-5">
                Energy pulses flow continuously from the central AI Security Core across Cybersecurity, Networking, Projects, Events, and Community.
              </p>

              {/* Selected Neural Node Readout */}
              <div
                className="p-4 rounded-2xl bg-[#030712] border transition-colors"
                style={{ borderColor: `${activeBrainNode.color}55` }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="text-xs font-mono font-bold uppercase tracking-wider"
                    style={{ color: activeBrainNode.color }}
                  >
                    SYNAPSE // {activeBrainNode.label}
                  </span>
                  <a
                    href={activeBrainNode.href}
                    className="text-[11px] font-mono text-cyan-300 hover:underline"
                  >
                    JUMP TO NODE →
                  </a>
                </div>
                <p className="text-xs sm:text-sm text-gray-300">{activeBrainNode.note}</p>
              </div>
            </div>

            <div className="lg:w-5/12 w-full flex items-center justify-center">
              <svg viewBox="0 0 480 285" className="w-full max-w-[460px]">
                <defs>
                  <radialGradient id="aiCoreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Core Ambient Halo */}
                <circle cx="240" cy="135" r="78" fill="url(#aiCoreGlow)" />

                {/* Neural Pathways + Energy Pulses */}
                {BRAIN_NODES.map((node, idx) => {
                  const isActive = node.id === activeBrainId;
                  const pathD = `M 240 135 Q ${(240 + node.x) / 2} ${idx % 2 === 0 ? 90 : 175} ${node.x} ${node.y}`;
                  return (
                    <g key={`path-${node.id}`}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={isActive ? node.color : 'rgba(0, 240, 255, 0.28)'}
                        strokeWidth={isActive ? 2.5 : 1.4}
                        className="animate-dash-flow"
                      />
                      <circle r={isActive ? 4.2 : 3} fill={node.color}>
                        <animateMotion
                          dur={`${1.5 + idx * 0.25}s`}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </circle>
                    </g>
                  );
                })}

                {/* Central AI Core */}
                <g>
                  <circle
                    cx="240"
                    cy="135"
                    r="38"
                    fill="#071226"
                    stroke="#00f0ff"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="240"
                    cy="135"
                    r="46"
                    fill="none"
                    stroke="#00f0ff"
                    strokeOpacity="0.35"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="240"
                    y="132"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="Space Mono, monospace"
                  >
                    AI CORE
                  </text>
                  <text
                    x="240"
                    y="145"
                    textAnchor="middle"
                    fill="#00f0ff"
                    fontSize="7.5"
                    fontFamily="Space Mono, monospace"
                  >
                    IDEAS MESH
                  </text>
                </g>

                {/* Surrounding Neural Nodes */}
                {BRAIN_NODES.map((node) => {
                  const isActive = node.id === activeBrainId;
                  return (
                    <g
                      key={node.id}
                      onMouseEnter={() => setActiveBrainId(node.id)}
                      onClick={() => setActiveBrainId(node.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.label} neural pathway`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveBrainId(node.id);
                        }
                      }}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 24 : 20}
                        fill={isActive ? `${node.color}28` : '#091124'}
                        stroke={node.color}
                        strokeWidth={isActive ? 2.5 : 1.4}
                      />
                      <text
                        x={node.x}
                        y={node.y + 34}
                        textAnchor="middle"
                        fill={isActive ? '#ffffff' : '#cbd5e1'}
                        fontSize="10"
                        fontWeight={isActive ? '700' : '500'}
                        fontFamily="Space Mono, monospace"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* What Moves Through The Network (Hexagons) */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            LIVE SIGNAL STREAMS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            WHAT MOVES THROUGH{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              THE NETWORK
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Hover or tap any hexagonal node to inspect the core disciplines pulsing across Technovation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-center">
          {HEX_NETWORK_DOMAINS.map((item) => {
            const Icon = iconMap[item.icon] || Network;
            const isActive = activeHexId === item.id;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveHexId(item.id)}
                onFocus={() => setActiveHexId(item.id)}
                onClick={() => setActiveHexId(item.id)}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
              >
                <div
                  className={`relative w-56 h-60 flex items-center justify-center transition-all duration-300 ${
                    isActive ? 'scale-105' : 'hover:scale-105'
                  }`}
                >
                  <div
                    className="absolute inset-0 hex-clip transition-all duration-300"
                    style={{
                      background: isActive
                        ? `linear-gradient(135deg, ${item.accent}, rgba(255,255,255,0.4))`
                        : 'rgba(255,255,255,0.12)',
                      filter: isActive ? `drop-shadow(0 0 18px ${item.accent}88)` : 'none'
                    }}
                  />

                  <div className="relative w-[calc(100%-4px)] h-[calc(100%-4px)] hex-clip bg-[#080e1d]/95 flex flex-col items-center justify-center px-5 text-center transition-colors duration-300 group-hover:bg-[#0b1429]">
                    <span
                      className="text-[9px] font-mono font-bold tracking-widest px-2 py-0.5 rounded-full border mb-2.5"
                      style={{
                        color: item.accent,
                        borderColor: `${item.accent}45`,
                        backgroundColor: `${item.accent}15`
                      }}
                    >
                      {item.packetTag}
                    </span>

                    <div
                      className={`p-3 rounded-2xl border mb-2.5 transition-all duration-300 ${
                        isActive ? 'scale-110 rotate-3' : 'group-hover:scale-110 group-hover:-rotate-3'
                      }`}
                      style={{
                        color: item.accent,
                        borderColor: `${item.accent}40`,
                        backgroundColor: `${item.accent}14`,
                        boxShadow: isActive ? `0 0 20px ${item.accent}45` : undefined
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-base font-extrabold text-white tracking-wide mb-1">
                      {item.title}
                    </h3>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isActive
                          ? 'max-h-24 opacity-100 mt-1'
                          : 'max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mt-1'
                      }`}
                    >
                      <p className="text-[11px] text-gray-300 leading-snug">
                        {item.shortDesc}
                      </p>
                    </div>

                    {!isActive && (
                      <span className="text-[10px] font-mono text-gray-500 mt-1 group-hover:hidden">
                        {item.metric}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
