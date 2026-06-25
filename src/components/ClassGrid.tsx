import { useState } from 'react';
import { motion } from 'motion/react';
import { ClassType } from '../types';
import { CLASSES } from '../data/mockData';
import { Clock, Feather, Sparkles, Flame, CheckCircle2, Calendar } from 'lucide-react';

interface ClassGridProps {
  onSelectClassForBooking: (classTypeId: string) => void;
}

export default function ClassGrid({ onSelectClassForBooking }: ClassGridProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const categories = ['All', 'Vinyasa', 'Yin', 'Hatha', 'Meditation', 'Power', 'Restorative'];

  const filteredClasses = selectedFilter === 'All'
    ? CLASSES
    : CLASSES.filter(c => c.category === selectedFilter);

  const getIntensityBadge = (intensity: ClassType['intensity']) => {
    switch (intensity) {
      case 'Gentle':
      case 'Restorative':
        return {
          label: intensity,
          color: 'bg-[#6B7F6B]/10 text-[#4F5E4F] border-[#6B7F6B]/20',
          icon: Feather
        };
      case 'Moderate':
        return {
          label: intensity,
          color: 'bg-[#C28251]/10 text-[#8C5329] border-[#C28251]/20',
          icon: Sparkles
        };
      case 'Vigorous':
        return {
          label: intensity,
          color: 'bg-[#B05B48]/10 text-[#85392A] border-[#B05B48]/20',
          icon: Flame
        };
    }
  };

  return (
    <section id="classes" className="py-24 sm:py-36 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-3">
          curated practices
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#2E2A25] tracking-tight mb-5 leading-tight">
          our class offerings
        </h2>
        <p className="text-[#6B655D] text-base sm:text-lg font-light leading-relaxed">
          From invigorating dynamic flows to quiet deep rest, each practice is designed with intention to meet you where you are today.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-10">
          {categories.map((cat) => {
            const isActive = selectedFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm tracking-wide font-normal transition-all duration-300 ${
                  isActive
                    ? 'bg-[#6B7F6B] text-[#FBFAF7] shadow-sm scale-105'
                    : 'bg-[#FBFAF7] text-[#6B655D] hover:text-[#2E2A25] border border-[#E5E0D8] hover:border-[#6B7F6B]/40'
                }`}
              >
                {cat === 'All' ? 'All Practices' : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Class Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {filteredClasses.map((item, index) => {
          const badge = getIntensityBadge(item.intensity);
          const BadgeIcon = badge.icon;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group bg-[#FBFAF7] rounded-3xl overflow-hidden border border-[#E5E0D8]/80 shadow-[0_6px_24px_rgba(46,42,37,0.03)] hover:shadow-[0_12px_36px_rgba(46,42,37,0.07)] transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Image & Overlay Badges */}
                <div className="relative h-56 sm:h-60 overflow-hidden bg-[#EAE5DC]">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E2A25]/40 via-transparent to-transparent" />

                  {/* Intensity & Duration Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-md ${badge.color}`}>
                      <BadgeIcon className="w-3 h-3 stroke-[2]" />
                      <span>{badge.label}</span>
                    </span>
                  </div>

                  {/* Level Tag */}
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-[#FBFAF7]/90 backdrop-blur-md text-[#2E2A25] px-3 py-1 rounded-full text-xs font-light tracking-wide border border-[#E5E0D8]">
                      {item.level}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs text-[#6B655D] mb-3">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#6B7F6B] stroke-[1.5]" />
                      <span>{item.durationMinutes} minutes</span>
                    </span>
                    {item.temperature && (
                      <span className="text-[#6B7F6B] font-light">
                        {item.temperature}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl font-light text-[#2E2A25] mb-3 group-hover:text-[#6B7F6B] transition-colors duration-300">
                    {item.name}
                  </h3>

                  <p className="text-[#6B655D] text-sm font-light leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Key Benefits */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-[#E5E0D8]/60">
                    <span className="text-xs uppercase tracking-wider text-[#6B655D] font-medium block mb-2">
                      key focus:
                    </span>
                    {item.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#2E2A25] font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#6B7F6B] stroke-[1.5] shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0">
                <button
                  onClick={() => onSelectClassForBooking(item.id)}
                  className="w-full flex items-center justify-center gap-2 bg-[#F4F1EC] hover:bg-[#6B7F6B] text-[#2E2A25] hover:text-[#FBFAF7] py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-300 border border-[#E5E0D8] hover:border-[#6B7F6B]"
                >
                  <Calendar className="w-4 h-4 stroke-[1.5]" />
                  <span>book this class</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
