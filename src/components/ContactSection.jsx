import React, { useState } from 'react';
import { CLUB_INFO } from '../data/clubData';
import {
  Send,
  MapPin,
  Mail,
  Radio,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { InstagramIcon, LinkedinIcon, GithubIcon } from './BrandIcons';

const CAMPUS_NODES = [
  {
    id: 'technovation-hub',
    name: 'Technovation Hub · CSE Block',
    coords: '28.6341° N, 77.4455° E',
    desc: 'Networking Labs, CTF Server Rack & Core Board Desk · ABESEC CSE Department',
    x: 245,
    y: 115,
    isPrimary: true
  },
  {
    id: 'auditorium',
    name: 'ABESEC Main Auditorium',
    coords: 'STAGE // VERTIGO',
    desc: 'Host venue for Vertigo Mega-Symposium, keynotes, and 24-hour Hack-for-Impact.',
    x: 115,
    y: 95,
    isPrimary: false
  },
  {
    id: 'seminar-hall',
    name: 'CSE Seminar Hall',
    coords: 'ARENA // TYPOBUZZ',
    desc: 'Live projected leaderboards for TypoBuzz editions and GitHub Education masterclasses.',
    x: 280,
    y: 215,
    isPrimary: false
  },
  {
    id: 'main-gate',
    name: 'ABESEC Campus Gate · NH-24',
    coords: '19th KM Stone, Ghaziabad',
    desc: 'Campus Entry · 19th KM Stone, NH-24, Ghaziabad, Uttar Pradesh 201009.',
    x: 95,
    y: 225,
    isPrimary: false
  }
];

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    wing: 'General Inquiry',
    message: ''
  });
  const [txStage, setTxStage] = useState('idle'); // idle | handshake | encrypting | sent
  const [activePinId, setActivePinId] = useState('technovation-hub');

  const activePin = CAMPUS_NODES.find((p) => p.id === activePinId) || CAMPUS_NODES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setTxStage('handshake');
    setTimeout(() => setTxStage('encrypting'), 650);
    setTimeout(() => setTxStage('sent'), 1350);
  };

  const resetForm = () => {
    setFormState({ name: '', email: '', wing: 'General Inquiry', message: '' });
    setTxStage('idle');
  };

  return (
    <section
      id="contact"
      className="relative py-28 bg-[#100a1d] border-t border-white/5 overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            OPEN TRANSMISSION CHANNEL
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            CONNECT WITH{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              TECHNOVATION HUB
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Initiate a direct handshake with our Core Board or inspect the ABES Engineering College node map.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Animated Connection Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-[#080e1f]/90 border border-cyan-500/25 backdrop-blur-xl shadow-2xl flex flex-col justify-between">
            {txStage === 'sent' ? (
              <div className="py-16 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 flex items-center justify-center text-emerald-400 mb-5 shadow-[0_0_30px_rgba(16,185,129,0.35)]">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <span className="text-xs font-mono text-emerald-400 tracking-widest uppercase mb-2">
                  200 OK · TRANSMISSION ACKNOWLEDGED
                </span>
                <h3 className="text-2xl font-black text-white mb-2">
                  Connection Established!
                </h3>
                <p className="text-sm text-gray-300 max-w-md mb-6">
                  Your packet from <strong className="text-cyan-300">{formState.name}</strong> has been
                  routed to the Technovation ABESEC Core Desk.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-white/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all"
                >
                  SEND ANOTHER PACKET
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-2">
                  <h3 className="text-xl font-bold text-white">Animated Connection Form</h3>
                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    TLS READY
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">
                      Sender Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#040712] border border-cyan-500/20 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@abes.ac.in"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#040712] border border-cyan-500/20 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5">
                    Target Wing / Channel
                  </label>
                  <select
                    value={formState.wing}
                    onChange={(e) => setFormState({ ...formState, wing: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#040712] border border-cyan-500/20 text-sm font-mono text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="General Inquiry">General Inquiry · Core Board</option>
                    <option value="Technical Collaboration">Technical Wing · Workshops & Labs</option>
                    <option value="Sponsorship & PR">PR & Outreach · Sponsorships</option>
                    <option value="Event Registration">Events Directorate · Arenas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5">
                    Payload Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Share your idea, sponsorship proposal, or collaboration request..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#040712] border border-cyan-500/20 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 resize-none"
                  />
                </div>

                {/* Transmission Progress Bar when animating */}
                {txStage !== 'idle' && (
                  <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-400/40 flex items-center gap-3 text-xs font-mono text-cyan-300">
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                    <span>
                      {txStage === 'handshake'
                        ? '01/02 · ESTABLISHING SYN-ACK HANDSHAKE WITH ABESEC NODE...'
                        : '02/02 · ENCRYPTING & ROUTING TRANSMISSION PACKET...'}
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={txStage !== 'idle'}
                  className="w-full py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-[#050811] bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.65)] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {txStage === 'idle' ? 'ESTABLISH CONNECTION' : 'TRANSMITTING SIGNAL...'}
                </button>
              </form>
            )}
          </div>

          {/* Right: Interactive Location Card (ABES Campus Map) */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-[#080e1f]/90 border border-cyan-500/25 backdrop-blur-xl shadow-2xl flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-cyan-400" />
                <h3 className="text-xl font-bold text-white">ABESEC Campus Radar</h3>
              </div>
              <span className="text-[11px] font-mono text-cyan-300">
                NH-24 · GHAZIABAD
              </span>
            </div>

            {/* Interactive SVG Campus Map */}
            <div className="relative rounded-2xl bg-[#030712] border border-white/10 overflow-hidden p-3">
              <svg viewBox="0 0 380 265" className="w-full h-56 sm:h-64">
                {/* Grid */}
                <defs>
                  <pattern id="campusGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="rgba(0, 240, 255, 0.08)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="380" height="265" fill="url(#campusGrid)" />

                {/* Campus Road / NH-24 Strip */}
                <path
                  d="M 20 245 Q 190 220 365 242"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.28)"
                  strokeWidth="8"
                />
                <text x="180" y="254" fill="#64748b" fontSize="8" fontFamily="Space Mono, monospace">
                  NH-24 CORRIDOR · ABES ENGINEERING COLLEGE
                </text>

                {/* Stylized Block Footprints */}
                <rect x="85" y="70" width="62" height="44" rx="6" fill="#0b152b" stroke="rgba(255,255,255,0.12)" />
                <rect x="208" y="82" width="76" height="62" rx="8" fill="#0b1c36" stroke="rgba(0,240,255,0.4)" />
                <rect x="242" y="185" width="72" height="46" rx="6" fill="#0b152b" stroke="rgba(255,255,255,0.12)" />

                {/* Mesh Connections from Technovation Hub */}
                {CAMPUS_NODES.filter((n) => !n.isPrimary).map((node) => (
                  <line
                    key={`edge-${node.id}`}
                    x1={245}
                    y1={115}
                    x2={node.x}
                    y2={node.y}
                    stroke="#00f0ff"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    className="animate-dash-flow"
                  />
                ))}

                {/* Interactive Campus Marker Nodes */}
                {CAMPUS_NODES.map((pin) => {
                  const isActive = pin.id === activePinId;
                  return (
                    <g
                      key={pin.id}
                      onClick={() => setActivePinId(pin.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${pin.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActivePinId(pin.id);
                        }
                      }}
                    >
                      {pin.isPrimary && (
                        <>
                          <circle
                            cx={pin.x}
                            cy={pin.y}
                            r="24"
                            fill="rgba(0, 240, 255, 0.14)"
                            stroke="#00f0ff"
                            strokeOpacity="0.5"
                          >
                            <animate
                              attributeName="r"
                              values="16;28;16"
                              dur="2.4s"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="opacity"
                              values="0.8;0.15;0.8"
                              dur="2.4s"
                              repeatCount="indefinite"
                            />
                          </circle>
                        </>
                      )}
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={isActive ? 9 : 6.5}
                        fill={pin.isPrimary ? '#00f0ff' : isActive ? '#f72585' : '#38bdf8'}
                        stroke="#ffffff"
                        strokeWidth={isActive ? 2 : 1}
                      />
                      <text
                        x={pin.x}
                        y={pin.y - 13}
                        textAnchor="middle"
                        fill={pin.isPrimary || isActive ? '#ffffff' : '#94a3b8'}
                        fontSize={pin.isPrimary ? '9.5' : '8'}
                        fontWeight={pin.isPrimary ? '700' : '500'}
                        fontFamily="Space Mono, monospace"
                      >
                        {pin.isPrimary ? 'TECHNOVATION HUB' : pin.name.split(' · ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Pin Info Box */}
            <div className="p-4 rounded-2xl bg-[#040813] border border-cyan-500/30">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="text-sm font-bold text-white">{activePin.name}</h4>
                <span className="text-[10px] font-mono text-cyan-400">{activePin.coords}</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">{activePin.desc}</p>
            </div>

            {/* Direct Contact Channels */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <a
                href={`mailto:${CLUB_INFO.email}`}
                className="flex items-center gap-2 text-xs font-mono text-cyan-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                {CLUB_INFO.email}
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={CLUB_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-lg bg-white/5 hover:bg-pink-500/20 text-gray-300 hover:text-pink-300 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={CLUB_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-300 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={CLUB_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
