import { motion } from 'motion/react';
import { Heart, Sun, Feather, ShieldCheck } from 'lucide-react';

export default function PhilosophySection() {
  const pillars = [
    {
      title: 'unhurried practice',
      desc: 'We reject high-intensity pressure in favor of sustainable, somatic movement that honors where your body feels present today.',
      icon: Feather
    },
    {
      title: 'sanctuary & community',
      desc: 'A sunlit refuge with zero judgment. We hold warm, supportive space for every body, age, identity, and level of experience.',
      icon: Heart
    },
    {
      title: 'breath as foundation',
      desc: 'Every class centers conscious breathwork (Pranayama) to down-regulate nervous system arousal and foster quiet mental space.',
      icon: Sun
    },
    {
      title: 'anatomical care',
      desc: 'Trained teachers offering gentle prop-supported variations and biomechanical adjustments tailored to your unique structure.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="philosophy" className="py-24 sm:py-36 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
        {/* Left Column: Asymmetric Editorial Images */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:col-span-6 relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden bg-[#EAE5DC] shadow-[0_12px_40px_rgba(46,42,37,0.06)] border border-[#E5E0D8]">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80"
              alt="Soft natural studio interior with warm wooden flooring, linen blankets, and singing bowls"
              className="w-full h-[420px] sm:h-[500px] object-cover object-center"
              loading="lazy"
            />
          </div>

          {/* Overlapping Small Accent Card */}
          <div className="absolute -bottom-8 -right-4 sm:-bottom-10 sm:-right-8 z-20 hidden sm:block w-64 bg-[#FBFAF7] p-6 rounded-2xl border border-[#E5E0D8] shadow-lg">
            <p className="font-serif italic text-base text-[#2E2A25] leading-snug">
              "Space is not something we fill; it is something we create to breathe."
            </p>
            <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mt-3">
              — soma philosophy
            </span>
          </div>
        </motion.div>

        {/* Right Column: Narrative Content */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:col-span-6 space-y-8"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-3">
              the soma intention
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#2E2A25] tracking-tight mb-6 leading-tight">
              a sacred pause in a fast-moving world
            </h2>
            <p className="text-[#6B655D] text-base sm:text-lg font-light leading-relaxed mb-4">
              Soma was founded as an antidote to urban fatigue. We believe practice should feel like laying down a heavy burden — an unhurried, gentle homecoming to yourself.
            </p>
            <p className="text-[#6B655D] text-sm sm:text-base font-light leading-relaxed">
              In our sunlit San Francisco sanctuary, we blend ancient yogic traditions with modern somatic science. Whether you seek quiet restoration after a long week or mindful strength through rhythm, you belong here.
            </p>
          </div>

          {/* Pillars List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E5E0D8]">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-[#6B7F6B]/15 text-[#6B7F6B] flex items-center justify-center shrink-0">
                      <IconComp className="w-3.5 h-3.5 stroke-[1.5]" />
                    </span>
                    <h3 className="font-serif text-lg font-light text-[#2E2A25]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#6B655D] font-light leading-relaxed pl-9">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
