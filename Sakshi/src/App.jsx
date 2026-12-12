import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HexagonNetworkSection from './components/HexagonNetworkSection';
import AboutSection from './components/AboutSection';
import DomainsSection from './components/DomainsSection';
import DepartmentsSection from './components/DepartmentsSection';
import EventsSection from './components/EventsSection';
import ProjectsSection from './components/ProjectsSection';
import TeamSection from './components/TeamSection';
import CommunitySection from './components/CommunitySection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import FAQSection from './components/FAQSection';
import NetworkBackground from './components/NetworkBackground';
import {
  CustomCursor,
  SignalLoader,
  ScrollProgressPath,
  NetworkStatusWidget,
  EasterEggTerminal
} from './components/GlobalNetworkHUD';
import { CLUB_INFO } from './data/clubData';
import { Terminal, Mail, CheckCircle2, X } from 'lucide-react';

const CURRENT_YEAR = 2026;

export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [joinTargetLabel, setJoinTargetLabel] = useState('Recruitment Pipeline');
  const [joinFormSubmitted, setJoinFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    branch: 'CSE',
    year: '1st Year',
    department: 'Technical Wing'
  });

  // Global Easter Egg listener: type "technovation" or "connect", or press ` / Ctrl+K
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        return;
      }

      if (isTyping) return;

      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-16);
        if (buffer.endsWith('technovation') || buffer.endsWith('connect')) {
          buffer = '';
          setIsTerminalOpen(true);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openJoinModal = (targetEvent) => {
    setJoinTargetLabel(
      typeof targetEvent === 'string' && targetEvent.trim()
        ? `Event Arena · ${targetEvent}`
        : 'Recruitment Pipeline'
    );
    setIsJoinModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setJoinFormSubmitted(true);
    setTimeout(() => {
      setJoinFormSubmitted(false);
      setIsJoinModalOpen(false);
    }, 2400);
  };

  return (
    <div className="min-h-screen bg-[#0d0818] text-white flex flex-col font-['Outfit',sans-serif] selection:bg-cyan-400 selection:text-black">
      {/* Global Network Dashboard Features */}
      <SignalLoader />
      <CustomCursor />
      <NetworkBackground />
      <ScrollProgressPath />
      <NetworkStatusWidget onOpenTerminal={() => setIsTerminalOpen(true)} />
      <EasterEggTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onOpenJoinModal={() => openJoinModal()}
      />

      {/* Navbar */}
      <Navbar onOpenJoinModal={openJoinModal} />

      {/* Main Content */}
      <main className="flex-1">
        <Hero
          onOpenJoinModal={() => openJoinModal()}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        {/* What Moves Through The Network (Hexagons) */}
        <HexagonNetworkSection />

        {/* About: Genesis, Vision/Mission Nodes, Network Timeline, Pillars */}
        <AboutSection />

        {/* Domains: Circular Domain Radar & Gaming Skill Tree */}
        <DomainsSection />

        {/* Six Specialized Wings */}
        <DepartmentsSection />

        {/* Events: Countdown, 3D Tilt Cards, Event Map & Workshops */}
        <EventsSection onOpenJoinModal={openJoinModal} />

        {/* Projects: GitHub-Style Cards + Instant Filter */}
        <ProjectsSection />

        {/* Team: Interactive Network Graph + Flip Cards + Roster */}
        <TeamSection />

        {/* Community: Learn/Contribute/Collaborate/Grow + Badges + Testimonials */}
        <CommunitySection />

        {/* Gallery: Memory Reel + Masonry + Lightbox */}
        <GallerySection />

        {/* Contact: Animated Connection Form + ABESEC Campus Radar */}
        <ContactSection />

        {/* FAQ */}
        <FAQSection />
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0613] border-t border-cyan-500/20 py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/assets/technovation-logo.png"
              alt="Technovation"
              className="w-8 h-8 rounded-lg object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/assets/technovation-crest.png';
              }}
            />
            <div className="flex flex-col">
              <span className="font-mono text-sm font-bold text-white tracking-wider">
                TECHNOVATION · {CLUB_INFO.brandTheme.toUpperCase()}
              </span>
              <span className="text-[11px] font-mono text-gray-400">
                {CLUB_INFO.department} · {CLUB_INFO.college}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-gray-400 text-xs font-mono">
            <a
              href={`mailto:${CLUB_INFO.email}`}
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              {CLUB_INFO.email}
            </a>
            <button
              type="button"
              onClick={() => setIsTerminalOpen(true)}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-cyan-500/20 text-cyan-300 border border-white/10 transition-colors"
            >
              NetShell (`~` or type &quot;technovation&quot;)
            </button>
          </div>

          <div className="text-gray-500 text-xs font-mono">
            © {CURRENT_YEAR} Technovation Networking Club. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Recruitment / Event Registration Modal */}
      {isJoinModalOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-2xl bg-[#090f1d] border border-cyan-500/30 shadow-[0_0_50px_rgba(0,240,255,0.25)]">
            <button
              type="button"
              onClick={() => setIsJoinModalOpen(false)}
              aria-label="Close registration modal"
              className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {joinFormSubmitted ? (
              <div className="py-12 flex flex-col items-center text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                <h3 className="text-2xl font-bold text-white mb-2">Registration Received!</h3>
                <p className="text-sm font-mono text-cyan-300">
                  Welcome to the Technovation pipeline ({joinTargetLabel}). We will ping you on email shortly.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">
                  <Terminal className="w-4 h-4" />
                  {joinTargetLabel}
                </div>
                <h3 className="text-2xl font-black text-white mb-2">
                  JOIN TECHNOVATION
                </h3>
                <p className="text-xs text-gray-400 mb-6 font-mono">
                  CSE Department · ABES Engineering College, Ghaziabad
                </p>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sakshi Yadav"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#040711] border border-cyan-500/20 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-1">Branch</label>
                      <select
                        value={formData.branch}
                        onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#040711] border border-cyan-500/20 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
                      >
                        <option value="CSE">CSE</option>
                        <option value="CSE (AI/ML)">CSE (AI/ML)</option>
                        <option value="CSE (Data Science)">CSE (Data Science)</option>
                        <option value="IT">IT</option>
                        <option value="ECE">ECE</option>
                        <option value="Other">Other Branch</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-1">Year</label>
                      <select
                        value={formData.year}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#040711] border border-cyan-500/20 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1">Target Department</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#040711] border border-cyan-500/20 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
                    >
                      <option value="Technical Wing">Technical Wing (Networks, Cloud & Code)</option>
                      <option value="Events Directorate">Events Directorate (Operations & Stage)</option>
                      <option value="PR & Outreach">PR & Outreach (Alliances & Media)</option>
                      <option value="Graphics & Design">Graphics & Design (Visuals & Motion)</option>
                      <option value="Content & Editorial">Content & Editorial (Publications & Copy)</option>
                      <option value="Production & Media">Production & Media (Cinematography & Stream)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1">College Email / Roll No.</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="student@abes.ac.in"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#040711] border border-cyan-500/20 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 mt-4 rounded-xl font-mono text-xs font-bold tracking-wider text-[#050811] bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transition-all"
                  >
                    SUBMIT REGISTRATION
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
