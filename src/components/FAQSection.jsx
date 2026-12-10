import React, { useState } from 'react';
import { FAQS, CLUB_INFO } from '../data/clubData';
import { HelpCircle, ChevronDown, MessageSquareCode, Mail } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="relative py-28 bg-[#03060e] overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            CLEARING PACKET LOSS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            FREQUENTLY ASKED{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">
              QUESTIONS
            </span>
          </h2>
          <p className="max-w-xl text-gray-400 text-sm sm:text-base font-mono">
            Everything you need to know about joining Technovation, recruitment drives, and club operations.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4 mb-16">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'bg-[#090f21] border-cyan-500/40 shadow-[0_0_30px_rgba(0,240,255,0.12)]' 
                    : 'bg-[#060a16]/80 border-white/5 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-white flex items-center gap-3">
                    <span className="font-mono text-xs text-cyan-400">0{idx + 1}.</span>
                    {faq.question}
                  </span>
                  <div 
                    className={`p-1.5 rounded-lg bg-white/5 text-gray-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-cyan-400 bg-cyan-500/10' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-gray-300 leading-relaxed font-light border-t border-white/5 animate-fadeIn">
                    <p className="mt-2">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Have More Questions Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-[#0c142b] to-[#060a16] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl text-center sm:text-left">
          <div>
            <h4 className="text-xl font-bold text-white mb-1 flex items-center justify-center sm:justify-start gap-2">
              <MessageSquareCode className="w-5 h-5 text-cyan-400" />
              Have more questions?
            </h4>
            <p className="text-xs text-gray-400 font-mono">
              Drop our team a note at {CLUB_INFO.email} or message us on Instagram.
            </p>
          </div>
          <a
            href="mailto:abes.technovation@gmail.com"
            className="px-6 py-3 rounded-xl font-mono text-xs font-bold text-[#050811] bg-gradient-to-r from-cyan-400 to-sky-300 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all shrink-0 flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            CONTACT ADVISORS
          </a>
        </div>

      </div>
    </section>
  );
}
