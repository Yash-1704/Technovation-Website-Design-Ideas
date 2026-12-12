import React, { useState, useEffect, useRef } from 'react';
import {
  FLAGSHIP_EVENTS,
  WORKSHOPS,
  UPCOMING_EVENT_TARGET,
  EVENT_JOURNEY_STEPS
} from '../data/clubData';
import SecurityGlassCard from './SecurityGlassCard';
import {
  Sparkles,
  Trophy,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Flame,
  Clock,
  Users,
  MapPin,
  Lock,
  ScanLine
} from 'lucide-react';

function getRemainingTime(isoDate) {
  const diff = Math.max(0, new Date(isoDate).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function ThreatScannerBanner() {
  const [scanLine, setScanLine] = useState(0);
  const logs = [
    '[NMAP] Scanning arena-mesh.abesec (3 flagship portals detected)',
    '[WIRESHARK] Decrypting TLS 1.3 telemetry... 0% packet loss',
    '[KALI-SOC] Port 443/TYPOBUZZ · Port 1337/CYBERQUEST · Port 8080/VERTIGO'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setScanLine((i) => (i + 1) % logs.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [logs.length]);

  return (
    <div className="mb-14 p-5 sm:p-6 rounded-3xl bg-[#040915]/90 border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_35px_rgba(0,240,255,0.12)] flex flex-col md:flex-row items-center gap-6 overflow-hidden">
      {/* Rotating Radar Sweep */}
      <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="54" fill="#030712" stroke="rgba(0,240,255,0.35)" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="36" fill="none" stroke="rgba(0,240,255,0.2)" strokeDasharray="3 3" />
          <circle cx="60" cy="60" r="18" fill="none" stroke="rgba(0,240,255,0.2)" />
          <line x1="60" y1="6" x2="60" y2="114" stroke="rgba(0,240,255,0.12)" />
          <line x1="6" y1="60" x2="114" y2="60" stroke="rgba(0,240,255,0.12)" />

          {/* Sweeping Beam */}
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 60 60"
              to="360 60 60"
              dur="3.2s"
              repeatCount="indefinite"
            />
            <path d="M 60 60 L 60 8 A 52 52 0 0 1 104 34 Z" fill="rgba(0, 240, 255, 0.24)" />
            <line x1="60" y1="60" x2="60" y2="8" stroke="#00f0ff" strokeWidth="2" />
          </g>

          {/* Detected Target Blips */}
          <circle cx="84" cy="36" r="3" fill="#00f0ff" />
          <circle cx="34" cy="78" r="3" fill="#ff4d1c" />
          <circle cx="88" cy="82" r="3" fill="#f72585" />
        </svg>
      </div>

      {/* Scanner Terminal Readout */}
      <div className="flex-1 w-full">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-300">
            <ScanLine className="w-4 h-4 text-emerald-400 animate-pulse" />
            THREAT & ARENA SCANNER (NMAP / WIRESHARK MODE)
          </span>
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
            3 PORTALS LOCKED
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#02050c] border border-white/10 font-mono text-xs space-y-1">
          {logs.map((line, idx) => (
            <div
              key={line}
              className={`transition-colors ${
                idx === scanLine ? 'text-cyan-300 font-bold' : 'text-gray-500'
              }`}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HolographicEventPortal({ event, isSelected, onSelect, onRegister }) {
  return (
    <SecurityGlassCard
      accent={event.accent}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      style={{
        borderColor: isSelected ? event.accent : undefined,
        boxShadow: isSelected ? `0 0 40px ${event.accent}35` : undefined
      }}
      className={`rounded-3xl bg-[#070c1c]/85 border cursor-pointer flex flex-col justify-between group p-6 ${
        isSelected ? 'scale-[1.02]' : 'border-white/10 hover:border-white/30'
      }`}
    >
      {/* Top Tags */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase border"
          style={{
            backgroundColor: `${event.accent}18`,
            borderColor: `${event.accent}45`,
            color: event.accent
          }}
        >
          {event.bannerTag}
        </span>
        <span className="text-[11px] font-mono text-gray-300 flex items-center gap-1">
          <Calendar className="w-3 h-3" style={{ color: event.accent }} />
          {event.date}
        </span>
      </div>

      {/* Holographic Portal Rings */}
      <div className="relative my-3 h-40 flex items-center justify-center">
        {/* Outer rotating ring */}
        <div
          className="absolute w-36 h-36 rounded-full border-2 border-dashed transition-all duration-500 group-hover:scale-110"
          style={{
            borderColor: `${event.accent}75`,
            animation: 'spin 14s linear infinite'
          }}
        />
        {/* Inner counter ring */}
        <div
          className="absolute w-28 h-28 rounded-full border transition-all duration-500 group-hover:scale-115"
          style={{
            borderColor: `${event.accent}aa`,
            boxShadow: `inset 0 0 24px ${event.accent}45, 0 0 24px ${event.accent}30`
          }}
        />
        {/* Core Hologram Emblem */}
        <div
          className="relative w-16 h-16 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{
            backgroundColor: `${event.accent}20`,
            borderColor: event.accent,
            color: event.accent
          }}
        >
          <Trophy className="w-8 h-8" />
        </div>
        <span
          className="absolute -bottom-1 text-[9px] font-mono tracking-[0.25em] uppercase opacity-75 group-hover:opacity-100"
          style={{ color: event.accent }}
        >
          HOLOGRAPHIC PORTAL
        </span>
      </div>

      {/* Portal Title & Telemetry */}
      <div className="mt-4">
        <h3 className="text-2xl font-black text-white text-center mb-1 group-hover:text-cyan-300 transition-colors">
          {event.name}
        </h3>
        <p className="text-[11px] font-mono text-center mb-3" style={{ color: event.accent }}>
          {event.edition} · {event.venue}
        </p>

        <div className="flex items-center justify-center gap-3 text-[11px] font-mono text-gray-400 mb-3">
          <span className="flex items-center gap-1 text-gray-200">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            {event.participants}
          </span>
          <span>•</span>
          <span className={event.registrationActive ? 'text-emerald-400' : 'text-amber-400'}>
            {event.status}
          </span>
        </div>

        <p className="text-xs text-gray-300 leading-relaxed text-center mb-4">
          {event.summary}
        </p>
      </div>

      {/* Footer Actions (Registration Inactive Guarded) */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
        {event.registrationActive ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRegister(event);
            }}
            className="px-4 py-2 rounded-xl font-mono text-[11px] font-bold text-[#050811] transition-all hover:scale-105"
            style={{
              backgroundColor: event.accent,
              boxShadow: `0 0 18px ${event.accent}45`
            }}
          >
            ENTER PORTAL
          </button>
        ) : (
          <button
            type="button"
            disabled
            onClick={(e) => e.stopPropagation()}
            aria-disabled="true"
            className="px-3.5 py-2 rounded-xl font-mono text-[11px] font-semibold text-gray-400 bg-white/5 border border-white/10 cursor-not-allowed opacity-75 flex items-center gap-1.5"
          >
            <Lock className="w-3 h-3 text-amber-400" />
            REGISTRATION INACTIVE
          </button>
        )}

        <span
          className="text-xs font-mono font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform"
          style={{ color: event.accent }}
        >
          Zoom Dossier <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </SecurityGlassCard>
  );
}

export default function EventsSection({ onOpenJoinModal }) {
  const [activeFlagshipId, setActiveFlagshipId] = useState(FLAGSHIP_EVENTS[0].id);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(() =>
    getRemainingTime(UPCOMING_EVENT_TARGET.isoDate)
  );
  const dossierRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemainingTime(UPCOMING_EVENT_TARGET.isoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeFlagship =
    FLAGSHIP_EVENTS.find((e) => e.id === activeFlagshipId) || FLAGSHIP_EVENTS[0];

  const handleRegister = (eventObj) => {
    if (!eventObj?.registrationActive) return;
    if (onOpenJoinModal) {
      onOpenJoinModal(eventObj.name);
    }
  };

  const handlePortalZoom = (eventId) => {
    setActiveFlagshipId(eventId);
    dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const upcomingTargetEvent = FLAGSHIP_EVENTS[0];

  return (
    <section id="events" className="relative py-28 bg-[#100a1d] overflow-hidden">
      <div
        className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-20 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: activeFlagship.accent }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            THREAT SCANNER & HOLOGRAPHIC PORTALS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            SIGNATURE FLAGSHIP{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              ARENA PORTALS
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Hover any holographic portal to open its aperture, or click to zoom into the holographic event dossier.
          </p>
        </div>

        {/* Threat Scanner Animation (Inspired by Kali Linux / Nmap / Wireshark) */}
        <ThreatScannerBanner />

        {/* Upcoming Event Countdown Widget */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#091229]/95 via-[#070d1e]/95 to-[#0b132b]/95 border border-cyan-400/35 shadow-[0_0_45px_rgba(0,240,255,0.14)] backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-mono font-bold mb-2">
              <Clock className="w-3.5 h-3.5 animate-pulse" />
              NEXT TRANSMISSION COUNTDOWN
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white mb-1">
              {UPCOMING_EVENT_TARGET.eventName}
            </h3>
            <p className="text-xs font-mono text-gray-400 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1 text-cyan-300">
                <Calendar className="w-3.5 h-3.5" />
                {UPCOMING_EVENT_TARGET.dateLabel}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-pink-400" />
                {UPCOMING_EVENT_TARGET.venue}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {[
              { label: 'DAYS', value: timeLeft.days },
              { label: 'HRS', value: timeLeft.hours },
              { label: 'MIN', value: timeLeft.minutes },
              { label: 'SEC', value: timeLeft.seconds }
            ].map((unit) => (
              <div
                key={unit.label}
                className="w-16 sm:w-20 py-3 rounded-2xl bg-[#03060e] border border-cyan-500/30 flex flex-col items-center justify-center shadow-inner"
              >
                <span className="font-mono text-xl sm:text-3xl font-black text-cyan-300 tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-mono text-gray-400 tracking-widest">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {upcomingTargetEvent?.registrationActive ? (
            <button
              type="button"
              onClick={() => handleRegister(upcomingTargetEvent)}
              className="px-6 py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-[#050811] bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.45)] hover:scale-105 transition-all shrink-0"
            >
              RESERVE ARENA SLOT →
            </button>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="px-5 py-3.5 rounded-xl font-mono text-xs font-semibold tracking-wider text-gray-400 bg-white/5 border border-white/10 cursor-not-allowed opacity-75 flex items-center gap-2 shrink-0"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              REGISTRATION INACTIVE
            </button>
          )}
        </div>

        {/* Holographic Event Portals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {FLAGSHIP_EVENTS.map((event) => (
            <HolographicEventPortal
              key={event.id}
              event={event}
              isSelected={event.id === activeFlagshipId}
              onSelect={() => handlePortalZoom(event.id)}
              onRegister={handleRegister}
            />
          ))}
        </div>

        {/* Holographic Event Dossier Showcase */}
        <div
          ref={dossierRef}
          className="relative rounded-3xl bg-gradient-to-br from-[#080d1d] to-[#04060e] border p-6 sm:p-10 lg:p-12 mb-20 backdrop-blur-2xl transition-all duration-500 shadow-2xl overflow-hidden"
          style={{
            borderColor: `${activeFlagship.accent}45`,
            boxShadow: `0 0 60px ${activeFlagship.accent}18`
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-[#02050b] border border-white/10 relative overflow-hidden group">
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(${activeFlagship.accent} 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}
              />
              <div
                className="w-28 h-28 rounded-3xl border flex items-center justify-center mb-6 shadow-2xl group-hover:scale-105 transition-transform"
                style={{
                  backgroundColor: `${activeFlagship.accent}15`,
                  borderColor: `${activeFlagship.accent}50`,
                  color: activeFlagship.accent
                }}
              >
                <Trophy className="w-14 h-14 drop-shadow-[0_0_20px_rgba(0,240,255,0.6)]" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-1">
                HOLOGRAPHIC ARENA DOSSIER
              </span>
              <h4 className="text-3xl font-black text-white tracking-wider mb-2">
                {activeFlagship.name}
              </h4>
              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-bold border mb-3"
                style={{
                  backgroundColor: `${activeFlagship.accent}20`,
                  borderColor: activeFlagship.accent,
                  color: activeFlagship.accent
                }}
              >
                {activeFlagship.edition}
              </span>
              <p className="text-[11px] font-mono text-gray-400 text-center">
                {activeFlagship.date} · {activeFlagship.participants}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <span
                  className="text-xs font-mono font-bold uppercase tracking-widest block mb-1"
                  style={{ color: activeFlagship.accent }}
                >
                  {activeFlagship.category} · {activeFlagship.status}
                </span>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
                  {activeFlagship.name}: {activeFlagship.tagline}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {activeFlagship.summary}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                <h5 className="text-xs font-mono uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  KEY ARENA ROUNDS & FORMAT
                </h5>
                {activeFlagship.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: activeFlagship.accent }}
                    />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                {activeFlagship.registrationActive ? (
                  <button
                    type="button"
                    onClick={() => handleRegister(activeFlagship)}
                    className="px-6 py-3 rounded-xl font-mono text-xs font-bold tracking-wider text-[#050811] shadow-lg transition-all hover:scale-105"
                    style={{
                      backgroundColor: activeFlagship.accent,
                      boxShadow: `0 0 25px ${activeFlagship.accent}50`
                    }}
                  >
                    REGISTER FOR {activeFlagship.name.toUpperCase()}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="px-6 py-3 rounded-xl font-mono text-xs font-semibold tracking-wider text-gray-400 bg-white/5 border border-white/10 cursor-not-allowed opacity-75 flex items-center gap-2"
                  >
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    REGISTRATION INACTIVE · {activeFlagship.name.toUpperCase()}
                  </button>
                )}
                <span className="text-xs font-mono text-gray-400">
                  {activeFlagship.registrationActive
                    ? 'Open to all ABESEC cohorts & guests'
                    : 'Registrations are currently closed for this edition'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Event Map / Visual Journey */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 pb-3 border-b border-white/10">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-wide">
              INTERACTIVE EVENT JOURNEY MAP
            </h3>
            <span className="text-xs font-mono text-cyan-400">
              CLICK A STAGE NODE TO TRACE PROTOCOL
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {EVENT_JOURNEY_STEPS.map((stage, idx) => {
              const isActive = activeJourneyIdx === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-300 relative ${
                    isActive
                      ? 'bg-[#0b152d] scale-[1.02]'
                      : 'bg-[#070c1b]/80 border-white/10 hover:border-white/25'
                  }`}
                  style={{
                    borderColor: isActive ? stage.accent : undefined,
                    boxShadow: isActive ? `0 0 28px ${stage.accent}25` : undefined
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="font-mono text-xs font-black px-2.5 py-1 rounded-lg border"
                      style={{
                        color: stage.accent,
                        borderColor: `${stage.accent}50`,
                        backgroundColor: `${stage.accent}15`
                      }}
                    >
                      STAGE {stage.step}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${isActive ? 'animate-ping' : ''}`}
                      style={{ backgroundColor: stage.accent }}
                    />
                  </div>
                  <h4 className="text-base font-bold text-white mb-0.5">{stage.title}</h4>
                  <p className="text-[11px] font-mono mb-2" style={{ color: stage.accent }}>
                    {stage.subtitle}
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed">{stage.detail}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Historical Workshop & Masterclass Archive */}
        <div>
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-wide">
                WORKSHOPS & MASTERCLASS ARCHIVES
              </h3>
            </div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider">
              INDUSTRY & GITHUB SUPPORTED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKSHOPS.map((ws, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#080d1d]/90 border border-white/5 hover:border-cyan-500/30 hover:bg-[#0c152a] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 uppercase">
                      {ws.tag}
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">{ws.type}</span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {ws.title}
                  </h4>
                  <p className="text-xs font-mono text-cyan-400 mb-3">{ws.duration}</p>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    {ws.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 text-[11px] font-mono text-gray-500 flex items-center justify-between">
                  <span>ABESEC CSE LABS</span>
                  <span className="text-emerald-400">VERIFIED</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
