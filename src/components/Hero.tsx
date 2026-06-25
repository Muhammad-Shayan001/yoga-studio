import { motion } from 'motion/react';
import { ArrowDown, Calendar, Compass } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onBookClick, onExploreClick }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-6 sm:px-10 overflow-hidden">
      {/* Background Image Container with Soft Rounded Corners on Desktop */}
      <div className="absolute inset-4 sm:inset-6 md:inset-8 rounded-2xl sm:rounded-3xl overflow-hidden z-0">
        <img
          src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=2000&q=85"
          alt="Warm, sunlit yoga studio space with wooden floors and green indoor plants"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-[10000ms] ease-out hover:scale-100"
          loading="eager"
        />
        {/* Soft Warm Scrim Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E2A25]/60 via-[#2E2A25]/25 to-transparent" />
        <div className="absolute inset-0 bg-[#2E2A25]/15 backdrop-brightness-[0.92]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 py-12 flex flex-col items-center">
        {/* Soft Sub-badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="inline-flex items-center gap-2 bg-[#FBFAF7]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#E5E0D8] mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#6B7F6B] animate-pulse" />
          <span className="text-xs tracking-widest text-[#2E2A25] font-light uppercase">
            san francisco sanctuary · daily practice
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-[#FBFAF7] leading-[1.12] tracking-tight mb-6 max-w-3xl"
        >
          find your breath in stillness
        </motion.h1>

        {/* Breathable Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-base sm:text-xl text-[#F4F1EC]/90 font-light leading-relaxed max-w-2xl mb-10 tracking-wide"
        >
          A quiet space for deliberate movement, somatic rest, and nervous system restoration. All levels welcome, no experience required.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#6B7F6B] text-[#FBFAF7] hover:bg-[#586A58] px-8 py-3.5 rounded-full text-base font-normal tracking-wide transition-all duration-400 shadow-[0_4px_20px_rgba(107,127,107,0.3)] hover:shadow-[0_6px_24px_rgba(107,127,107,0.4)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <Calendar className="w-4 h-4 stroke-[1.5]" />
            <span>book a class</span>
          </button>

          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#FBFAF7]/95 hover:bg-[#FBFAF7] text-[#2E2A25] px-8 py-3.5 rounded-full text-base font-normal tracking-wide transition-all duration-400 border border-[#FBFAF7] hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
          >
            <Compass className="w-4 h-4 stroke-[1.5] text-[#6B7F6B]" />
            <span>explore practices</span>
          </button>
        </motion.div>
      </div>

      {/* Gentle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1.2, delay: 1.0 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center text-[#FBFAF7]/80 text-xs tracking-widest uppercase font-light gap-2"
      >
        <span>scroll to explore</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 stroke-[1.25]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
