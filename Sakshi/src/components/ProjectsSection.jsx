import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, CLUB_INFO } from '../data/clubData';
import SecurityGlassCard from './SecurityGlassCard';
import {
  FolderGit2,
  GitCommit,
  Star,
  Users,
  Code2,
  ArrowUpRight
} from 'lucide-react';

const STATUS_STYLES = {
  LIVE: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  'ACTIVE DEV': 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40',
  'OPEN SOURCE': 'bg-purple-500/15 text-purple-300 border-purple-400/40',
  ARCHIVED: 'bg-amber-500/15 text-amber-300 border-amber-400/40'
};

export default function ProjectsSection() {
  const categories = ['All', 'Networking', 'Cybersecurity', 'Web & Cloud', 'Emerging Tech'];
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative py-28 bg-[#03060f] border-t border-white/5 overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            GITHUB ECOSYSTEM & LAB REPOS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            ENGINEERING{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-300 to-sky-400">
              PROJECTS
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Open-source network visualizers, CTF scoring engines, and campus event platforms built inside ABESEC.
          </p>
        </div>

        {/* Instant Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-semibold tracking-wider transition-all ${
                  isActive
                    ? 'bg-cyan-400 text-[#050811] shadow-[0_0_20px_rgba(0,240,255,0.45)] scale-105'
                    : 'bg-[#080f1f] text-gray-400 hover:text-white border border-white/10 hover:border-cyan-500/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* GitHub-Style Project Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
              >
                <SecurityGlassCard
                  accent={project.accent}
                  className="group h-full p-6 rounded-2xl bg-[#080e1e]/85 border border-white/10 hover:border-cyan-400/50 transition-colors flex flex-col justify-between shadow-xl"
                >
                <div>
                  {/* Repo Header + Status */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400 truncate">
                      <Code2 className="w-4 h-4 shrink-0" style={{ color: project.accent }} />
                      <span className="truncate">{project.repo}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border shrink-0 ${
                        STATUS_STYLES[project.status] || STATUS_STYLES.LIVE
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Stack */}
                  <div className="mb-4">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                      Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Team */}
                  <div className="mb-5">
                    <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
                      <Users className="w-3 h-3" />
                      Team
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.team.map((member) => (
                        <span
                          key={member}
                          className="px-2 py-0.5 rounded bg-[#040812] border border-white/5 text-[11px] font-mono text-gray-300"
                        >
                          @{member.split(' ')[0].toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer GitHub telemetry */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-amber-300">
                      <Star className="w-3.5 h-3.5" />
                      {project.stars}
                    </span>
                    <span className="flex items-center gap-1 text-cyan-300">
                      <GitCommit className="w-3.5 h-3.5" />
                      {project.commits}
                    </span>
                  </div>
                  <a
                    href={CLUB_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-gray-300 hover:text-cyan-300 transition-colors"
                  >
                    <span>Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                </SecurityGlassCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
