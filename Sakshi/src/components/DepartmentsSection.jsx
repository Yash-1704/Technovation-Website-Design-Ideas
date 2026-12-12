import React, { useState, useRef } from 'react';
import { DEPARTMENTS } from '../data/clubData';
import { 
  Cpu, 
  CalendarCheck, 
  Share2, 
  Palette, 
  FileText, 
  Video, 
  Layers, 
  CheckCircle2, 
  Sparkles,
  Users,
  Wrench,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Orbit
} from 'lucide-react';

// Icon mapper for dynamic department icons
const iconMap = {
  Cpu: Cpu,
  CalendarCheck: CalendarCheck,
  Share2: Share2,
  Palette: Palette,
  FileText: FileText,
  Video: Video,
};

export default function DepartmentsSection() {
  const [activeDeptId, setActiveDeptId] = useState(DEPARTMENTS[0].id);
  const [cardFaceByDeptId, setCardFaceByDeptId] = useState({});
  const showcaseRef = useRef(null);
  const activeDept = DEPARTMENTS.find((d) => d.id === activeDeptId) || DEPARTMENTS[0];
  const ActiveIcon = iconMap[activeDept.icon] || Cpu;
  const cardFaceTitles = ['Overview', 'Focus areas', 'Toolchain', 'Team'];

  const handleSelectGalaxyPlanet = (deptId) => {
    setActiveDeptId(deptId);
    showcaseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleCardFaceChange = (deptId, direction) => {
    setActiveDeptId(deptId);
    setCardFaceByDeptId((current) => ({
      ...current,
      [deptId]: ((current[deptId] ?? 0) + direction + cardFaceTitles.length) % cardFaceTitles.length
    }));
  };

  return (
    <section id="departments" className="relative py-28 bg-[#040711] overflow-hidden">
      
      {/* Dynamic ambient department color glow */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full blur-[160px] opacity-20 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: activeDept.accentColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Layers className="w-3.5 h-3.5" />
            OPERATIONAL PILLARS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            SIX SPECIALIZED{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              WINGS
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Every department represents a distinct engineering, operational, or creative discipline within ABESEC.
          </p>
        </div>

        {/* Department Galaxy Orbital Visualization */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-[#070c1b]/85 border border-cyan-500/25 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10 mb-6">
            <div className="flex items-center gap-2">
              <Orbit className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                DEPARTMENT GALAXY · ORBITAL SYSTEM
              </h3>
            </div>
            <span className="text-xs font-mono text-cyan-300">
              CLICK A PLANET TO ZOOM INTO WING
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex items-center justify-center">
              <svg viewBox="0 0 460 360" className="w-full max-w-[460px]">
                {/* Concentric Orbital Rings */}
                {[78, 118, 152].map((r) => (
                  <circle
                    key={r}
                    cx="230"
                    cy="180"
                    r={r}
                    fill="none"
                    stroke="rgba(0, 240, 255, 0.14)"
                    strokeDasharray="5 5"
                  />
                ))}

                {/* Center Core Star */}
                <circle cx="230" cy="180" r="36" fill="#09152c" stroke="#00f0ff" strokeWidth="2.5" />
                <text
                  x="230"
                  y="177"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9"
                  fontWeight="800"
                  fontFamily="Space Mono, monospace"
                >
                  TECHNOVATION
                </text>
                <text
                  x="230"
                  y="190"
                  textAnchor="middle"
                  fill="#00f0ff"
                  fontSize="7.5"
                  fontFamily="Space Mono, monospace"
                >
                  6 WINGS
                </text>

                {/* Slowly Orbiting Wing Planets */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 230 180"
                    to="360 230 180"
                    dur="68s"
                    repeatCount="indefinite"
                  />
                  {DEPARTMENTS.map((dept, idx) => {
                    const angle = ((idx * 60 - 90) * Math.PI) / 180;
                    const orbitR = idx % 2 === 0 ? 118 : 152;
                    const px = 230 + Math.cos(angle) * orbitR;
                    const py = 180 + Math.sin(angle) * orbitR;
                    const isActive = dept.id === activeDeptId;

                    return (
                      <g
                        key={dept.id}
                        onClick={() => handleSelectGalaxyPlanet(dept.id)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Zoom into ${dept.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectGalaxyPlanet(dept.id);
                          }
                        }}
                      >
                        <line
                          x1="230"
                          y1="180"
                          x2={px}
                          y2={py}
                          stroke={isActive ? dept.accentColor : 'rgba(255,255,255,0.12)'}
                          strokeWidth={isActive ? 2 : 1}
                        />
                        <circle
                          cx={px}
                          cy={py}
                          r={isActive ? 24 : 19}
                          fill={isActive ? `${dept.accentColor}38` : '#0a1326'}
                          stroke={dept.accentColor}
                          strokeWidth={isActive ? 2.5 : 1.4}
                        />
                        <text
                          x={px}
                          y={py + 3}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="7.5"
                          fontWeight="700"
                          fontFamily="Space Mono, monospace"
                        >
                          {dept.shortName.slice(0, 7).toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            <div className="lg:col-span-5 p-5 rounded-2xl bg-[#040813] border border-white/10 space-y-3">
              <span
                className="text-[11px] font-mono font-bold uppercase tracking-widest"
                style={{ color: activeDept.accentColor }}
              >
                ACTIVE ORBIT // {activeDept.roleLabel}
              </span>
              <h4 className="text-2xl font-black text-white">{activeDept.name}</h4>
              <p className="text-xs text-gray-300 leading-relaxed">{activeDept.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {activeDept.tools.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Department Switcher Tabs (Desktop & Tablet) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {DEPARTMENTS.map((dept) => {
            const Icon = iconMap[dept.icon] || Cpu;
            const isActive = dept.id === activeDeptId;

            return (
              <button
                key={dept.id}
                onClick={() => setActiveDeptId(dept.id)}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-semibold tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-[#0f1b33] text-white shadow-lg scale-105 border'
                    : 'bg-[#090f1d]/70 text-gray-400 hover:text-white hover:bg-[#0c152a] border border-white/5'
                }`}
                style={{
                  borderColor: isActive ? dept.accentColor : undefined,
                  boxShadow: isActive ? `0 0 25px ${dept.accentColor}33` : undefined,
                }}
              >
                <span
                  className="p-1 rounded-lg"
                  style={{
                    backgroundColor: isActive ? `${dept.accentColor}25` : 'transparent',
                    color: isActive ? dept.accentColor : 'inherit'
                  }}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span>{dept.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Active Department Deep Dive Showcase Card */}
        <div
          ref={showcaseRef}
          className="relative rounded-3xl bg-[#080d1c]/90 border p-6 sm:p-10 lg:p-12 mb-16 backdrop-blur-2xl transition-all duration-500 shadow-2xl"
          style={{
            borderColor: `${activeDept.accentColor}40`,
            boxShadow: `0 0 60px ${activeDept.accentColor}18`
          }}
        >
          {/* Top Pill & Stat Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
            <div className="flex items-center gap-3">
              <div 
                className="p-3 rounded-2xl border"
                style={{
                  backgroundColor: `${activeDept.accentColor}18`,
                  borderColor: `${activeDept.accentColor}50`,
                  color: activeDept.accentColor
                }}
              >
                <ActiveIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span 
                  className="text-xs font-mono tracking-widest uppercase font-bold"
                  style={{ color: activeDept.accentColor }}
                >
                  {activeDept.roleLabel}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {activeDept.name}
                </h3>
              </div>
            </div>

            <div 
              className="px-4 py-1.5 rounded-xl border text-xs font-mono font-semibold"
              style={{
                backgroundColor: `${activeDept.accentColor}15`,
                borderColor: `${activeDept.accentColor}40`,
                color: activeDept.accentColor
              }}
            >
              {activeDept.stat}
            </div>
          </div>

          {/* Grid Layout: Description & Stack vs. Team & Disciplines */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Tagline, Narrative & Disciplines */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <p 
                  className="text-sm font-mono tracking-wider italic mb-3"
                  style={{ color: activeDept.accentColor }}
                >
                  "{activeDept.tagline}"
                </p>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {activeDept.description}
                </p>
              </div>

              {/* Core Disciplines List */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  CORE DISCIPLINES & FOCUS AREAS
                </h4>
                <div className="space-y-2">
                  {activeDept.disciplines.map((discipline, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                      <CheckCircle2 
                        className="w-4 h-4 shrink-0 mt-0.5" 
                        style={{ color: activeDept.accentColor }}
                      />
                      <span>{discipline}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack & Tooling Chips */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                  <Wrench className="w-3.5 h-3.5 text-cyan-400" />
                  PRIMARY TOOLCHAIN
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeDept.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#0e172a] border border-white/10 text-gray-300 hover:text-white transition-colors"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Authentic Department Team Roster */}
            <div className="lg:col-span-5 flex flex-col gap-5 p-6 rounded-2xl bg-[#050813] border border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400">
                <Users className="w-4 h-4 text-cyan-400" />
                <span>OFFICIAL DEPARTMENT ROSTER</span>
              </div>

              {/* Department Leads */}
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block mb-2">
                  Department Lead(s)
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeDept.leads.map((lead) => (
                    <div
                      key={lead}
                      className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold"
                      style={{
                        backgroundColor: `${activeDept.accentColor}18`,
                        borderColor: `${activeDept.accentColor}50`,
                        color: '#fff'
                      }}
                    >
                      <span 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: activeDept.accentColor }}
                      />
                      <span>{lead}</span>
                      <span className="text-[10px] text-gray-300 font-normal">Lead</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Members */}
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block mb-2">
                  Active Contributors & Members
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeDept.members.map((member) => (
                    <div
                      key={member}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-gray-300 font-mono"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                      <span className="truncate">{member}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>ABESEC CSE GUILD</span>
                <span className="text-cyan-400">VERIFIED ARCHIVE</span>
              </div>
            </div>

          </div>
        </div>

        {/* Six Wings Panoramic Grid Overview */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
              ALL SIX WINGS AT A GLANCE
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-2 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept) => {
              const Icon = iconMap[dept.icon] || Cpu;
              const isSelected = dept.id === activeDeptId;
              const faceIndex = cardFaceByDeptId[dept.id] ?? 0;
              const isBack = faceIndex % 2 === 1;
              const nextFaceTitle = cardFaceTitles[(faceIndex + 1) % cardFaceTitles.length];

              return (
                <div
                  key={dept.id}
                  className={`rounded-2xl bg-[#080d1d]/80 border transition-all duration-300 ${
                    isSelected
                      ? 'scale-[1.02] shadow-xl'
                      : 'border-white/5 hover:border-white/20 hover:bg-[#0c142b]'
                  }`}
                  style={{
                    borderColor: isSelected ? dept.accentColor : undefined,
                    boxShadow: isSelected ? `0 0 25px ${dept.accentColor}25` : undefined
                  }}
                >
                  <div className="p-2 [perspective:1000px]">
                    <button
                      type="button"
                      onClick={() => handleCardFaceChange(dept.id, 1)}
                      aria-label={`Flip ${dept.name} to ${nextFaceTitle}`}
                      className="relative block min-h-[320px] w-full rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                    >
                      <div className={`absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${isBack ? '[transform:rotateY(180deg)]' : ''}`}>
                        <div
                          aria-hidden={isBack}
                          className="absolute inset-0 flex flex-col justify-between p-5 [backface-visibility:hidden]"
                        >
                          {faceIndex === 0 ? (
                            <>
                              <div>
                                <div className="flex items-center justify-between mb-4">
                                  <div
                                    className="p-2.5 rounded-xl border"
                                    style={{
                                      backgroundColor: `${dept.accentColor}15`,
                                      borderColor: `${dept.accentColor}40`,
                                      color: dept.accentColor
                                    }}
                                  >
                                    <Icon className="w-5 h-5" />
                                  </div>
                                  <span
                                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border"
                                    style={{
                                      backgroundColor: `${dept.accentColor}10`,
                                      borderColor: `${dept.accentColor}30`,
                                      color: dept.accentColor
                                    }}
                                  >
                                    {dept.stat}
                                  </span>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                                  {dept.name}
                                </h4>
                                <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                                  {dept.description}
                                </p>
                              </div>
                              <div className="text-xs font-mono text-gray-400">
                                Leads: <strong className="text-white">{dept.leads.join(' & ')}</strong>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center gap-2 mb-4">
                                <Icon className="w-4 h-4" style={{ color: dept.accentColor }} />
                                <span
                                  className="text-[11px] font-mono uppercase tracking-widest"
                                  style={{ color: dept.accentColor }}
                                >
                                  {cardFaceTitles[faceIndex]}
                                </span>
                              </div>
                              <h4 className="text-lg font-bold text-white mb-3">{dept.name}</h4>
                              {faceIndex === 2 ? (
                                <div className="flex flex-wrap gap-2">
                                  {dept.tools.map((tool) => (
                                    <span
                                      key={tool}
                                      className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-gray-300"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <ul className="space-y-2">
                                  {dept.disciplines.map((discipline) => (
                                    <li key={discipline} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                                      <CheckCircle2
                                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                        style={{ color: dept.accentColor }}
                                      />
                                      <span>{discipline}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </>
                          )}
                        </div>

                        <div
                          aria-hidden={!isBack}
                          className="absolute inset-0 flex flex-col justify-between p-5 [transform:rotateY(180deg)] [backface-visibility:hidden]"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-4">
                              <Icon className="w-4 h-4" style={{ color: dept.accentColor }} />
                              <span
                                className="text-[11px] font-mono uppercase tracking-widest"
                                style={{ color: dept.accentColor }}
                              >
                                {cardFaceTitles[faceIndex]}
                              </span>
                            </div>
                            <h4 className="text-lg font-bold text-white mb-3">{dept.name}</h4>
                            {faceIndex === 1 ? (
                              <ul className="space-y-2">
                                {dept.disciplines.map((discipline) => (
                                  <li key={discipline} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                                    <CheckCircle2
                                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                      style={{ color: dept.accentColor }}
                                    />
                                    <span>{discipline}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <div className="space-y-4">
                                <p className="text-xs text-gray-300 leading-relaxed">
                                  {dept.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {dept.members.slice(0, 4).map((member) => (
                                    <span
                                      key={member}
                                      className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-gray-300"
                                    >
                                      {member}
                                    </span>
                                  ))}
                                </div>
                                <p className="text-xs font-mono text-gray-400">
                                  Lead(s): <strong className="text-white">{dept.leads.join(' & ')}</strong>
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className="absolute bottom-4 right-5 z-10 flex items-center gap-1 text-[11px] font-mono font-bold" style={{ color: dept.accentColor }}>
                        {faceIndex + 1} / {cardFaceTitles.length} · Flip for {nextFaceTitle}
                        <RotateCw className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => handleCardFaceChange(dept.id, -1)}
                      aria-label={`Previous ${dept.name} card face`}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-mono text-gray-300 hover:bg-white/10 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </button>
                    <span className="text-[11px] font-mono text-gray-500">
                      {cardFaceTitles[faceIndex]}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCardFaceChange(dept.id, 1)}
                      aria-label={`Next ${dept.name} card face`}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-mono text-gray-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
