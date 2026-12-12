import React, { useState, useMemo } from 'react';
import { CORE_BOARD, DEPARTMENTS, CLUB_INFO } from '../data/clubData';
import SecurityGlassCard from './SecurityGlassCard';
import {
  Users,
  ShieldCheck,
  Crown,
  Zap,
  DollarSign,
  Search,
  Award,
  Network,
  RotateCw
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';

const iconMap = {
  Crown,
  ShieldCheck,
  Zap,
  DollarSign
};

const allDepartmentMembers = DEPARTMENTS.flatMap((dept) => {
  const list = [];
  dept.leads.forEach((name) => {
    list.push({
      name,
      role: `${dept.shortName} Lead`,
      dept: dept.name,
      deptId: dept.id,
      accentColor: dept.accentColor,
      isLead: true,
      initials: name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2),
      tools: dept.tools.slice(0, 4),
      linkedin: CLUB_INFO.linkedin,
      github: CLUB_INFO.github
    });
  });
  dept.members.forEach((name) => {
    list.push({
      name,
      role: 'Core Member',
      dept: dept.name,
      deptId: dept.id,
      accentColor: dept.accentColor,
      isLead: false,
      initials: name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2),
      tools: dept.tools.slice(0, 3),
      linkedin: CLUB_INFO.linkedin,
      github: CLUB_INFO.github
    });
  });
  return list;
});

function FlipMemberCard({ person }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <SecurityGlassCard
      accent={person.accentColor}
      tiltIntensity={6}
      className="group perspective-1200 h-52 rounded-2xl"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 preserve-3d ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Face: Photo/Avatar + Name + Role */}
        <div className="absolute inset-0 backface-hidden rounded-2xl bg-[#080d1d]/95 border border-white/10 p-5 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-mono text-sm font-black border shadow-inner"
              style={{
                background: `linear-gradient(135deg, ${person.accentColor}30, rgba(9,15,31,0.9))`,
                borderColor: `${person.accentColor}55`,
                color: person.accentColor
              }}
            >
              {person.initials}
            </div>
            <span
              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border"
              style={{
                backgroundColor: `${person.accentColor}15`,
                borderColor: `${person.accentColor}40`,
                color: person.accentColor
              }}
            >
              {person.isLead ? 'WING LEAD' : 'BUILDER'}
            </span>
          </div>

          <div>
            <h5 className="text-base font-bold text-white truncate">{person.name}</h5>
            <p className="text-xs font-mono text-cyan-300 truncate">{person.role}</p>
            <p className="text-[11px] font-mono text-gray-500 truncate mt-0.5">{person.dept}</p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] font-mono text-gray-500">
            <span>HOVER FOR NODE INFO</span>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label={`Flip card for ${person.name}`}
              className="text-cyan-400 hover:text-white flex items-center gap-1"
            >
              <RotateCw className="w-3 h-3" />
              Flip
            </button>
          </div>
        </div>

        {/* Back Face: Department, Skills, Social Links */}
        <div
          className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-[#0b1329] border p-5 flex flex-col justify-between shadow-2xl"
          style={{
            borderColor: `${person.accentColor}60`,
            boxShadow: `0 0 25px ${person.accentColor}20`
          }}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-white truncate">{person.name}</span>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-label={`Close back face for ${person.name}`}
                className="text-gray-400 hover:text-white"
              >
                <RotateCw className="w-3 h-3" />
              </button>
            </div>
            <p className="text-[11px] font-mono mb-3" style={{ color: person.accentColor }}>
              {person.role} · {person.dept}
            </p>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
              Skills & Toolchain
            </div>
            <div className="flex flex-wrap gap-1">
              {person.tools.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <a
                href={person.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${person.name} LinkedIn`}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-cyan-300 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={person.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${person.name} GitHub`}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-gray-200 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            </div>
            <span className="text-[10px] font-mono text-emerald-400">NODE VERIFIED</span>
          </div>
        </div>
      </div>
    </SecurityGlassCard>
  );
}

export default function TeamSection() {
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGraphDeptId, setActiveGraphDeptId] = useState(DEPARTMENTS[0].id);

  const activeGraphDept =
    DEPARTMENTS.find((d) => d.id === activeGraphDeptId) || DEPARTMENTS[0];

  const filteredMembers = useMemo(() => {
    return allDepartmentMembers.filter((person) => {
      const matchesDept = selectedDeptFilter === 'all' || person.deptId === selectedDeptFilter;
      const matchesSearch =
        person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.dept.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDept && matchesSearch;
    });
  }, [selectedDeptFilter, searchQuery]);

  // Team graph SVG geometry
  const cx = 230;
  const cy = 190;
  const wingRadius = 132;

  return (
    <section id="team" className="relative py-28 bg-[#03060e] overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Users className="w-3.5 h-3.5" />
            HUMAN ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            THE MINDS BEHIND{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              TECHNOVATION
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Interactive node topology linking the Core Board, 6 Wing Leads, and 35+ verified student builders.
          </p>
        </div>

        {/* Interactive Team Network Graph Visualization */}
        <div className="mb-20 p-6 sm:p-8 rounded-3xl bg-[#070c1b]/90 border border-cyan-500/25 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10 mb-6">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                TEAM NETWORK TOPOLOGY
              </h3>
            </div>
            <span className="text-xs font-mono text-cyan-300">
              CLICK A WING NODE TO INSPECT & FILTER ROSTER
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex items-center justify-center">
              <svg viewBox="0 0 460 380" className="w-full max-w-[480px]">
                {/* Mesh links between wings and Core */}
                {DEPARTMENTS.map((dept, idx) => {
                  const angle = ((idx * 60 - 90) * Math.PI) / 180;
                  const wx = cx + Math.cos(angle) * wingRadius;
                  const wy = cy + Math.sin(angle) * wingRadius;
                  const isActive = dept.id === activeGraphDeptId;

                  return (
                    <g key={`link-${dept.id}`}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={wx}
                        y2={wy}
                        stroke={isActive ? dept.accentColor : 'rgba(255,255,255,0.16)'}
                        strokeWidth={isActive ? 2.5 : 1.2}
                        className={isActive ? 'animate-dash-flow' : ''}
                      />
                      {/* Satellite member dots */}
                      {dept.members.slice(0, 3).map((_, mIdx) => {
                        const subAngle = angle + (mIdx - 1) * 0.35;
                        const mx = wx + Math.cos(subAngle) * 38;
                        const my = wy + Math.sin(subAngle) * 38;
                        return (
                          <g key={`sat-${dept.id}-${mIdx}`}>
                            <line
                              x1={wx}
                              y1={wy}
                              x2={mx}
                              y2={my}
                              stroke={isActive ? `${dept.accentColor}88` : 'rgba(255,255,255,0.1)'}
                              strokeWidth="1"
                            />
                            <circle
                              cx={mx}
                              cy={my}
                              r={isActive ? 4.5 : 3}
                              fill={isActive ? dept.accentColor : '#64748b'}
                            />
                          </g>
                        );
                      })}
                    </g>
                  );
                })}

                {/* Center Core Board Node */}
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="38"
                    fill="#0b152c"
                    stroke="#00f0ff"
                    strokeWidth="2.5"
                  />
                  <text
                    x={cx}
                    y={cy - 3}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="Space Mono, monospace"
                  >
                    CORE
                  </text>
                  <text
                    x={cx}
                    y={cy + 10}
                    textAnchor="middle"
                    fill="#00f0ff"
                    fontSize="8.5"
                    fontFamily="Space Mono, monospace"
                  >
                    BOARD (4)
                  </text>
                </g>

                {/* Wing Lead Nodes */}
                {DEPARTMENTS.map((dept, idx) => {
                  const angle = ((idx * 60 - 90) * Math.PI) / 180;
                  const wx = cx + Math.cos(angle) * wingRadius;
                  const wy = cy + Math.sin(angle) * wingRadius;
                  const isActive = dept.id === activeGraphDeptId;

                  return (
                    <g
                      key={dept.id}
                      onClick={() => {
                        setActiveGraphDeptId(dept.id);
                        setSelectedDeptFilter(dept.id);
                      }}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${dept.name} team node`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveGraphDeptId(dept.id);
                          setSelectedDeptFilter(dept.id);
                        }
                      }}
                    >
                      <circle
                        cx={wx}
                        cy={wy}
                        r={isActive ? 24 : 20}
                        fill={isActive ? `${dept.accentColor}30` : '#0a1224'}
                        stroke={isActive ? dept.accentColor : 'rgba(255,255,255,0.3)'}
                        strokeWidth={isActive ? 2.5 : 1.3}
                      />
                      <text
                        x={wx}
                        y={wy + 3}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="8"
                        fontWeight="700"
                        fontFamily="Space Mono, monospace"
                      >
                        {dept.shortName.slice(0, 6).toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right: Selected Wing Node Inspector */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#040812] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-mono font-bold uppercase tracking-widest"
                  style={{ color: activeGraphDept.accentColor }}
                >
                  ACTIVE WING NODE
                </span>
                <span className="text-[11px] font-mono text-emerald-400">
                  {activeGraphDept.leads.length + activeGraphDept.members.length} NODES LINKED
                </span>
              </div>
              <h4 className="text-2xl font-black text-white">{activeGraphDept.name}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{activeGraphDept.description}</p>
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
                  Leads
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeGraphDept.leads.map((lead) => (
                    <span
                      key={lead}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-bold text-white border"
                      style={{
                        borderColor: activeGraphDept.accentColor,
                        backgroundColor: `${activeGraphDept.accentColor}20`
                      }}
                    >
                      {lead}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
                  Connected Contributors
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeGraphDept.members.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-gray-300"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 1. Core Board Showcase (with 3D Hover Flip Cards) */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-wide">
                CORE BOARD
              </h3>
            </div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider">
              ABESEC CSE LEADERSHIP
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_BOARD.map((officer) => {
              const Icon = iconMap[officer.icon] || ShieldCheck;
              return (
                <div key={officer.name} className="group perspective-1200 h-64">
                  <div className="relative w-full h-full transition-transform duration-500 preserve-3d group-hover:rotate-y-180">
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden p-6 rounded-2xl bg-[#090f1f]/90 border border-cyan-500/25 flex flex-col justify-between shadow-xl">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/35 flex items-center justify-center font-mono font-bold text-lg text-cyan-300">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="px-2.5 py-1 rounded-md bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[10px] font-mono font-bold tracking-wider uppercase">
                            {officer.badge}
                          </span>
                        </div>
                        <h4 className="text-xl font-bold text-white mb-1">{officer.name}</h4>
                        <p className="text-xs font-mono text-cyan-400 font-semibold mb-3">
                          {officer.role}
                        </p>
                        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                          {officer.bio}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                        <span>{officer.dept}</span>
                        <span className="text-emerald-400">HOVER TO FLIP</span>
                      </div>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 p-6 rounded-2xl bg-[#0c1630] border border-cyan-400/60 flex flex-col justify-between shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                      <div>
                        <h4 className="text-lg font-bold text-white">{officer.name}</h4>
                        <p className="text-xs font-mono text-cyan-300 mb-3">
                          {officer.role} · {officer.dept}
                        </p>
                        <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2">
                          Core Competencies
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {officer.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-100"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <a
                            href={officer.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-cyan-300"
                            aria-label={`${officer.name} LinkedIn`}
                          >
                            <LinkedinIcon className="w-4 h-4" />
                          </a>
                          <a
                            href={officer.github}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-gray-200"
                            aria-label={`${officer.name} GitHub`}
                          >
                            <GithubIcon className="w-4 h-4" />
                          </a>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400">ACTIVE NODE</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Department Leads Showcase */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-wide">
                DEPARTMENT LEADS
              </h3>
            </div>
            <span className="text-xs font-mono text-gray-400 tracking-wider">
              6 SPECIALIZED WINGS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept) => (
              <SecurityGlassCard
                key={dept.id}
                accent={dept.accentColor}
                className="p-6 rounded-2xl bg-[#080d1c]/85 border transition-colors duration-300 flex flex-col justify-between"
                style={{ borderColor: `${dept.accentColor}30` }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-wider"
                      style={{ color: dept.accentColor }}
                    >
                      {dept.name}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-mono border"
                      style={{
                        backgroundColor: `${dept.accentColor}15`,
                        borderColor: `${dept.accentColor}40`,
                        color: dept.accentColor
                      }}
                    >
                      LEAD DESK
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {dept.leads.join(' & ')}
                  </h4>
                  <p className="text-xs text-gray-400 font-mono mb-4">
                    Directing {dept.shortName} operations, workshops, and project deliveries.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>Tooling: {dept.tools.slice(0, 2).join(', ')}</span>
                  <span style={{ color: dept.accentColor }}>{dept.members.length} Members</span>
                </div>
              </SecurityGlassCard>
            ))}
          </div>
        </div>

        {/* 3. Interactive Member Directory with Flip Cards */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-wide">
                ACTIVE MEMBER ROSTER (FLIP CARDS)
              </h3>
            </div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider">
              {filteredMembers.length} VERIFIED CONTRIBUTORS
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDeptFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedDeptFilter === 'all'
                    ? 'bg-cyan-500 text-black font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                }`}
              >
                All ({allDepartmentMembers.length})
              </button>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setSelectedDeptFilter(dept.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    selectedDeptFilter === dept.id
                      ? 'text-white font-bold border'
                      : 'bg-white/5 text-gray-400 hover:text-white border border-white/5'
                  }`}
                  style={{
                    backgroundColor:
                      selectedDeptFilter === dept.id ? `${dept.accentColor}25` : undefined,
                    borderColor:
                      selectedDeptFilter === dept.id ? dept.accentColor : undefined,
                    color: selectedDeptFilter === dept.id ? '#fff' : undefined
                  }}
                >
                  {dept.shortName}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search member name or wing..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#090f1d] border border-cyan-500/20 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredMembers.map((person, idx) => (
              <FlipMemberCard key={`${person.name}-${idx}`} person={person} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
