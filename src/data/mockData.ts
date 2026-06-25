import { ClassType, Instructor, TimeSlot } from '../types';

export const CLASSES: ClassType[] = [
  {
    id: 'vinyasa-flow',
    name: 'Vinyasa Flow',
    category: 'Vinyasa',
    durationMinutes: 75,
    intensity: 'Moderate',
    level: 'All Levels',
    description: 'A breath-synchronized movement practice linking fluid postures with conscious inhalation and exhalation.',
    benefits: ['Cardiovascular warmth', 'Flexibility & spinal mobility', 'Mental clarity'],
    imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
    temperature: '78°F (Slight warmth)'
  },
  {
    id: 'restorative-yin',
    name: 'Yin & Deep Rest',
    category: 'Yin',
    durationMinutes: 75,
    intensity: 'Restorative',
    level: 'All Levels',
    description: 'Floor-based passive postures held for 3–5 minutes targeting deep connective fascia, ligaments, and meditative stillness.',
    benefits: ['Deep joint release', 'Nervous system down-regulation', 'Stress mitigation'],
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
    temperature: '72°F (Ambient)'
  },
  {
    id: 'gentle-hatha',
    name: 'Gentle Hatha Align',
    category: 'Hatha',
    durationMinutes: 60,
    intensity: 'Gentle',
    level: 'Beginner',
    description: 'Deliberate static postures focusing on anatomical alignment, grounding foundation, and spacious breath work.',
    benefits: ['Posture correction', 'Core balance', 'Sustainable strength'],
    imageUrl: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80',
    temperature: '72°F (Ambient)'
  },
  {
    id: 'pranayama-sound',
    name: 'Pranayama & Sound Bath',
    category: 'Meditation',
    durationMinutes: 60,
    intensity: 'Restorative',
    level: 'All Levels',
    description: 'Guided breath control followed by acoustic resonance using alchemy crystal singing bowls and gentle gongs.',
    benefits: ['Alpha wave induction', 'Cellular relaxation', 'Emotional soothing'],
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
    temperature: '72°F (Ambient)'
  },
  {
    id: 'ashtanga-foundations',
    name: 'Ashtanga Primary Series',
    category: 'Power',
    durationMinutes: 90,
    intensity: 'Vigorous',
    level: 'Intermediate / Advanced',
    description: 'A traditional structured sequence building internal heat, discipline, and endurance through dynamic bandha activation.',
    benefits: ['Internal heat purification', 'Stamina building', 'Focused concentration'],
    imageUrl: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1200&q=80',
    temperature: '82°F (Heated)'
  },
  {
    id: 'candlelight-restorative',
    name: 'Candlelight Restorative',
    category: 'Restorative',
    durationMinutes: 75,
    intensity: 'Gentle',
    level: 'All Levels',
    description: 'Fully supported postures using bolsters, blankets, and eye pillows in soft ambient candlelight to close your day.',
    benefits: ['Sleep optimization', 'Somatic release', 'Quiet reflection'],
    imageUrl: 'https://images.unsplash.com/photo-1510894347259-f2e7ef63567b?auto=format&fit=crop&w=1200&q=80',
    temperature: '74°F (Cozy warmth)'
  }
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'aria-chen',
    name: 'Aria Chen',
    role: 'Lead Vinyasa & Movement Director',
    experienceYears: 12,
    specialties: ['Vinyasa Flow', 'Anatomy & Alignment', 'Pranayama'],
    shortBio: 'Aria blends fluid movement with somatic mindfulness, encouraging practitioners to honor their body’s unique wisdom.',
    fullBio: 'Aria completed her initial 500-hour training in Rishikesh, India, followed by advanced biomechanics studies in San Francisco. Her teaching philosophy centers around rhythm, alignment, and gentle self-inquiry. In her classes, movement becomes an open conversation between breath and consciousness rather than an aesthetic goal.',
    quote: 'Yoga is not about touching your toes, it is about what you learn on the way down.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mateo-silva',
    name: 'Mateo Silva',
    role: 'Yin & Somatic Rest Specialist',
    experienceYears: 9,
    specialties: ['Yin Yoga', 'Myofascial Release', 'Sound Therapy'],
    shortBio: 'Mateo creates grounded, calm spaces where students can quiet nervous system arousal through long, supported holds.',
    fullBio: 'Trained in traditional Chinese medicine principles and mindfulness meditation, Mateo focuses on deep fascial releases and acoustic soundscapes. After surviving a severe spinal injury, Mateo discovered Yin as his primary path to recovery and now shares these gentle healing modalities with compassion and warmth.',
    quote: 'In stillness, the noise of expectation quietly fades away.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    role: 'Hatha & Sound Meditation Guide',
    experienceYears: 7,
    specialties: ['Gentle Hatha', 'Crystal Sound Baths', 'Meditation'],
    shortBio: 'Maya integrates vibrational sound bowls with steady, spacious Hatha postures to soothe mind and body.',
    fullBio: 'Maya studied classical Hatha yoga in Kyoto and vocal harmonics in Ojai. She approaches every practice session with reverence for the quiet spaces between thoughts. Her sound bath sessions feature alchemy quartz bowls tuned to sacred harmonic frequencies.',
    quote: 'Allow your breath to be a soft landing place for your mind.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'julian-vance',
    name: 'Julian Vance',
    role: 'Ashtanga & Breathwork Facilitator',
    experienceYears: 14,
    specialties: ['Ashtanga Yoga', 'Pranayama', 'Strength & Stability'],
    shortBio: 'Julian guides practitioners through dynamic heat-building sequences with steady focus and encouraging presence.',
    fullBio: 'Julian spent five years living and practicing in Mysore, receiving authorization to teach the primary and intermediate Ashtanga series. He emphasizes safe anatomical alignment, bandha engagement, and sustained inner focus to cultivate resilience both on and off the mat.',
    quote: 'Practice with devotion, and all things will naturally unfold.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80'
  }
];

/**
 * Generate mock time slots for a given date YYYY-MM-DD
 */
export function generateMockSlots(dateStr: string): TimeSlot[] {
  // Simple seed from date string to ensure deterministic output for testing
  const charSum = dateStr.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  
  const schedules = [
    {
      time: '07:30 AM',
      classTypeId: 'vinyasa-flow',
      className: 'Vinyasa Flow',
      instructorId: 'aria-chen',
      instructorName: 'Aria Chen',
      instructorImage: INSTRUCTORS[0].imageUrl,
      durationMinutes: 75,
      room: 'Sun Studio',
      level: 'All Levels',
      baseCapacity: 16,
      spotsLeftOffset: (charSum + 1) % 12
    },
    {
      time: '09:15 AM',
      classTypeId: 'gentle-hatha',
      className: 'Gentle Hatha Align',
      instructorId: 'maya-lin',
      instructorName: 'Maya Lin',
      instructorImage: INSTRUCTORS[2].imageUrl,
      durationMinutes: 60,
      room: 'Garden Room',
      level: 'Beginner',
      baseCapacity: 14,
      spotsLeftOffset: (charSum + 3) % 10
    },
    {
      time: '12:00 PM',
      classTypeId: 'pranayama-sound',
      className: 'Pranayama & Sound Bath',
      instructorId: 'maya-lin',
      instructorName: 'Maya Lin',
      instructorImage: INSTRUCTORS[2].imageUrl,
      durationMinutes: 60,
      room: 'Sanctuary',
      level: 'All Levels',
      baseCapacity: 20,
      spotsLeftOffset: (charSum + 5) % 8
    },
    {
      time: '04:30 PM',
      classTypeId: 'ashtanga-foundations',
      className: 'Ashtanga Primary Series',
      instructorId: 'julian-vance',
      instructorName: 'Julian Vance',
      instructorImage: INSTRUCTORS[3].imageUrl,
      durationMinutes: 90,
      room: 'Sun Studio',
      level: 'Intermediate',
      baseCapacity: 15,
      spotsLeftOffset: (charSum + 7) % 11
    },
    {
      time: '06:00 PM',
      classTypeId: 'vinyasa-flow',
      className: 'Vinyasa Flow',
      instructorId: 'aria-chen',
      instructorName: 'Aria Chen',
      instructorImage: INSTRUCTORS[0].imageUrl,
      durationMinutes: 75,
      room: 'Sun Studio',
      level: 'All Levels',
      baseCapacity: 16,
      spotsLeftOffset: (charSum + 2) % 6
    },
    {
      time: '07:45 PM',
      classTypeId: 'restorative-yin',
      className: 'Yin & Deep Rest',
      instructorId: 'mateo-silva',
      instructorName: 'Mateo Silva',
      instructorImage: INSTRUCTORS[1].imageUrl,
      durationMinutes: 75,
      room: 'Garden Room',
      level: 'All Levels',
      baseCapacity: 14,
      spotsLeftOffset: (charSum + 4) % 12
    }
  ];

  return schedules.map((item, idx) => ({
    id: `slot-${dateStr}-${idx}`,
    classTypeId: item.classTypeId,
    className: item.className,
    instructorId: item.instructorId,
    instructorName: item.instructorName,
    instructorImage: item.instructorImage,
    date: dateStr,
    time: item.time,
    durationMinutes: item.durationMinutes,
    spotsLeft: Math.max(0, item.spotsLeftOffset),
    maxCapacity: item.baseCapacity,
    room: item.room,
    level: item.level
  }));
}
