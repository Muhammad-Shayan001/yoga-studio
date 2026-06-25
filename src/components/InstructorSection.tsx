import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INSTRUCTORS } from '../data/mockData';
import { ChevronDown, Sparkles, Quote } from 'lucide-react';

export default function InstructorSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="instructors" className="py-24 sm:py-36 bg-[#FBFAF7] border-y border-[#E5E0D8]/60 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-3">
            our guides
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#2E2A25] tracking-tight mb-5 leading-tight">
            mindful, compassionate teachers
          </h2>
          <p className="text-[#6B655D] text-base sm:text-lg font-light leading-relaxed">
            Our instructors bring decades of study, somatic awareness, and deep heart presence to support your practice safely and authentically.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {INSTRUCTORS.map((instructor, idx) => {
            const isExpanded = expandedId === instructor.id;

            return (
              <motion.div
                key={instructor.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-[#F4F1EC] rounded-3xl p-6 sm:p-8 border border-[#E5E0D8] shadow-[0_4px_20px_rgba(46,42,37,0.02)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Instructor Header Info */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                    {/* Natural Rounded Photo */}
                    <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 bg-[#EAE5DC] border-2 border-[#FBFAF7] shadow-sm">
                      <img
                        src={instructor.imageUrl}
                        alt={instructor.name}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                      />
                    </div>

                    <div className="text-center sm:text-left flex-1">
                      <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-[#6B7F6B] font-medium mb-1">
                        <Sparkles className="w-3 h-3 stroke-[1.5]" />
                        <span>{instructor.role}</span>
                      </span>

                      <h3 className="font-serif text-2xl font-light text-[#2E2A25] mb-2">
                        {instructor.name}
                      </h3>

                      <p className="text-xs text-[#6B655D] font-light mb-3">
                        {instructor.experienceYears} Years Dedicated Teaching
                      </p>

                      {/* Specialties Tags */}
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                        {instructor.specialties.map((spec, i) => (
                          <span
                            key={i}
                            className="bg-[#FBFAF7] text-[#2E2A25] text-xs px-2.5 py-0.5 rounded-full border border-[#E5E0D8] font-light"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Short Bio Snippet */}
                  <p className="text-[#6B655D] text-sm font-light leading-relaxed mb-4">
                    {instructor.shortBio}
                  </p>

                  {/* Expandable Bio Content */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="overflow-hidden pt-2 pb-4 space-y-4 border-t border-[#E5E0D8]/80 mt-4"
                      >
                        <p className="text-[#6B655D] text-sm font-light leading-relaxed">
                          {instructor.fullBio}
                        </p>

                        <div className="bg-[#FBFAF7] p-4 rounded-2xl border border-[#E5E0D8]/60 flex items-start gap-3">
                          <Quote className="w-5 h-5 text-[#6B7F6B] stroke-[1.5] shrink-0 mt-0.5" />
                          <p className="font-serif italic text-sm text-[#2E2A25]">
                            "{instructor.quote}"
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Expand Toggle Button */}
                <button
                  onClick={() => toggleExpand(instructor.id)}
                  className="mt-4 inline-flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#6B7F6B] hover:text-[#4F5E4F] py-2 transition-colors w-full border-t border-[#E5E0D8]/60"
                >
                  <span>{isExpanded ? 'show less' : 'read bio & philosophy'}</span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[1.5]" />
                  </motion.div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
