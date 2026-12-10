import React, { useState, useRef, useEffect } from 'react';
import { GALLERY_ITEMS, MEMORY_REEL } from '../data/clubData';
import {
  Camera,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Film,
  Calendar
} from 'lucide-react';

function GalleryArtwork({ item, tall = false }) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-white/10 ${
        tall
          ? 'h-64'
          : item.aspect === 'tall'
          ? 'h-72'
          : item.aspect === 'medium'
          ? 'h-52'
          : 'h-40'
      }`}
      style={{
        background: `radial-gradient(circle at 25% 25%, ${item.accent}35, #050a18 70%)`
      }}
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, ${item.accent}33 1px, transparent 1px),
                            linear-gradient(to bottom, ${item.accent}33 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Decorative Signal Rings */}
      <svg
        viewBox="0 0 240 160"
        className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
        aria-hidden="true"
      >
        <circle cx="180" cy="40" r="46" fill="none" stroke={item.accent} strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="180" cy="40" r="24" fill="none" stroke={item.accent} strokeWidth="1.5" />
        <path d="M 10 130 Q 90 70 230 110" fill="none" stroke={item.accent} strokeWidth="1.5" />
      </svg>

      <div className="relative h-full p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span
            className="px-2 py-0.5 rounded text-[10px] font-mono font-bold border"
            style={{
              color: item.accent,
              borderColor: `${item.accent}50`,
              backgroundColor: `${item.accent}18`
            }}
          >
            {item.badge}
          </span>
          <span className="text-[10px] font-mono text-gray-300 bg-black/50 px-2 py-0.5 rounded">
            {item.year}
          </span>
        </div>

        <div className="flex items-end justify-between gap-2">
          <span className="text-[10px] font-mono text-gray-400">{item.telemetry}</span>
          <span className="p-1.5 rounded-lg bg-black/50 border border-white/10 text-white group-hover:scale-110 transition-transform">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState(-1);
  const reelRef = useRef(null);

  const activeItem = lightboxIdx >= 0 ? GALLERY_ITEMS[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx < 0) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(-1);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const scrollReel = (dir) => {
    if (reelRef.current) {
      reelRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-28 bg-[#03060e] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <Camera className="w-3.5 h-3.5" />
            ARCHIVAL FRAMES & STORYTELLING
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            MEMORY REEL &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-pink-400">
              MASONRY GALLERY
            </span>
          </h2>
          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-mono">
            Click any archival node to launch fullscreen Lightbox inspection with event telemetry.
          </p>
        </div>

        {/* Horizontal Memory Reel Storytelling Strip */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2 text-sm font-mono font-bold text-white">
              <Film className="w-4 h-4 text-cyan-400" />
              <span>MEMORY REEL // CHRONOLOGICAL FEED</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollReel(-1)}
                aria-label="Scroll memory reel left"
                className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-gray-300 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollReel(1)}
                aria-label="Scroll memory reel right"
                className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-gray-300 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={reelRef}
            className="flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
          >
            {MEMORY_REEL.map((frame, idx) => (
              <div
                key={frame.year}
                className="snap-start w-72 shrink-0 p-5 rounded-2xl bg-[#080f21]/90 border border-white/10 hover:border-cyan-400/40 transition-all relative"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-mono text-sm font-black"
                    style={{ color: frame.accent }}
                  >
                    {frame.year}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    REEL 0{idx + 1}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white mb-1.5">{frame.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{frame.caption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pinterest-Style Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="break-inside-avoid w-full text-left p-4 rounded-2xl bg-[#080e1e]/95 border border-white/10 hover:border-cyan-400/50 hover:bg-[#0c152c] transition-all group block shadow-xl"
            >
              <GalleryArtwork item={item} />
              <div className="pt-4 px-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 mb-1">
                  <span style={{ color: item.accent }}>{item.category}</span>
                  <span>{item.year}</span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                  {item.eventName}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[85] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.eventName}
        >
          <div className="relative w-full max-w-3xl rounded-3xl bg-[#070d1d] border border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_60px_rgba(0,240,255,0.25)]">
            <button
              type="button"
              onClick={() => setLightboxIdx(-1)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <GalleryArtwork item={activeItem} tall />

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-2">
                <span
                  className="px-2.5 py-0.5 rounded-full border font-bold"
                  style={{
                    color: activeItem.accent,
                    borderColor: `${activeItem.accent}45`,
                    backgroundColor: `${activeItem.accent}15`
                  }}
                >
                  {activeItem.category}
                </span>
                <span className="flex items-center gap-1 text-cyan-300">
                  <Calendar className="w-3.5 h-3.5" />
                  Year: {activeItem.year}
                </span>
              </div>

              <h3 className="text-2xl font-black text-white mb-2">
                {activeItem.eventName}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                {activeItem.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-xs font-mono text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Frame
                </button>
                <span className="text-xs font-mono text-gray-500">
                  {lightboxIdx + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i + 1) % GALLERY_ITEMS.length)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-xs font-mono text-white transition-colors"
                >
                  Next Frame
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
