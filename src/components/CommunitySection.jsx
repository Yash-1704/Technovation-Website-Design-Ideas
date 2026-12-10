import React, { useState } from 'react';
import {
  COMMUNITY_PILLARS,
  ACHIEVEMENT_BADGES,
  TESTIMONIALS
} from '../data/clubData';
import {
  BookOpen,
  GitPullRequest,
  Users,
  TrendingUp,
  Radio,
  Zap,
  ShieldCheck,
  GitBranch,
  Award,
  Crown,
  Quote,
  Sparkles
} from 'lucide-react';

const pillarIcons = {
  BookOpen,
  GitPullRequest,
  Users,
  TrendingUp
};

const badgeIcons = {
  Radio,
  Zap,
  ShieldCheck,
  GitBranch,
  Award,
  Crown
};

export default function CommunitySection() {
  const [selectedBadgeId, setSelectedBadgeId] = useState(ACHIEVEMENT_BADGES[2].id);
  const activeBadge =
    ACHIEVEMENT_BADGES.find((b) => b.id === selectedBadgeId) || ACHIEVEMENT_BADGES[0];

  const doubledTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="community"
      className="relative py-28 bg-[#040813] border-t border-white/5 overflow-hidden"
    >
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            GUILD PROGRESSION & VOICES
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            LEARN · CONTRIBUTE ·{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              COLLABORATE · GROW
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Every member follows a rewarding progression across labs, open-source builds, and campus arenas.
          </p>
        </div>

        {/* Learn / Contribute / Collaborate / Grow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {COMMUNITY_PILLARS.map((pillar) => {
            const Icon = pillarIcons[pillar.icon] || BookOpen;
            return (
              <div
                key={pillar.id}
                className="p-6 rounded-2xl bg-[#080f21]/90 border border-white/10 hover:border-cyan-400/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="p-3 rounded-xl border"
                    style={{
                      color: pillar.accent,
                      borderColor: `${pillar.accent}45`,
                      backgroundColor: `${pillar.accent}15`
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className="font-mono text-xs font-black"
                    style={{ color: pillar.accent }}
                  >
                    {pillar.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        {/* Achievement Badges */}
        <div className="mb-20 p-6 sm:p-8 rounded-3xl bg-[#070c1b]/90 border border-cyan-500/25 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10 mb-6">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-extrabold text-white">
                CLUB ACHIEVEMENT BADGES
              </h3>
            </div>
            <span className="text-xs font-mono text-cyan-300">
              SELECT A BADGE TO VIEW UNLOCK PROTOCOL
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {ACHIEVEMENT_BADGES.map((badge) => {
              const Icon = badgeIcons[badge.icon] || Award;
              const isSelected = badge.id === selectedBadgeId;
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => setSelectedBadgeId(badge.id)}
                  className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    isSelected
                      ? 'bg-[#0e1934] scale-105'
                      : 'bg-[#040812] border-white/10 hover:border-white/25'
                  }`}
                  style={{
                    borderColor: isSelected ? badge.accent : undefined,
                    boxShadow: isSelected ? `0 0 24px ${badge.accent}35` : undefined
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl border flex items-center justify-center"
                    style={{
                      color: badge.accent,
                      borderColor: `${badge.accent}50`,
                      backgroundColor: `${badge.accent}18`
                    }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest" style={{ color: badge.accent }}>
                    {badge.tier}
                  </span>
                  <span className="text-xs font-bold text-white leading-tight">{badge.name}</span>
                </button>
              );
            })}
          </div>

          <div
            className="p-4 rounded-2xl bg-[#040812] border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{ borderColor: `${activeBadge.accent}40` }}
          >
            <div className="flex items-center gap-3">
              <span
                className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold border"
                style={{
                  color: activeBadge.accent,
                  borderColor: `${activeBadge.accent}45`,
                  backgroundColor: `${activeBadge.accent}15`
                }}
              >
                {activeBadge.tier} BADGE
              </span>
              <span className="text-sm font-bold text-white">{activeBadge.name}</span>
            </div>
            <p className="text-xs font-mono text-gray-300">{activeBadge.criteria}</p>
          </div>
        </div>

        {/* Auto-Scrolling Testimonials Carousel */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              STUDENT VOICES & TRANSMISSIONS
            </h3>
            <span className="text-xs font-mono text-gray-400">HOVER TO PAUSE FEED</span>
          </div>

          <div className="relative overflow-hidden py-2">
            <div className="flex gap-6 w-max animate-marquee">
              {doubledTestimonials.map((item, idx) => (
                <div
                  key={`${item.author}-${idx}`}
                  className="w-80 sm:w-96 shrink-0 p-6 rounded-2xl bg-[#080f21]/90 border border-cyan-500/20 backdrop-blur-xl flex flex-col justify-between gap-4"
                >
                  <div>
                    <Quote className="w-5 h-5 text-cyan-400 mb-3 opacity-80" />
                    <p className="text-sm text-gray-200 leading-relaxed">
                      "{item.quote}"
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <div className="text-sm font-bold text-white">{item.author}</div>
                    <div className="text-[11px] font-mono text-cyan-400">{item.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
