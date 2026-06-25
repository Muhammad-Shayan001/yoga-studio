export interface ClassType {
  id: string;
  name: string;
  category: 'Vinyasa' | 'Yin' | 'Hatha' | 'Restorative' | 'Meditation' | 'Power';
  durationMinutes: number;
  intensity: 'Gentle' | 'Moderate' | 'Vigorous' | 'Restorative';
  level: 'All Levels' | 'Beginner' | 'Intermediate / Advanced';
  description: string;
  benefits: string[];
  imageUrl: string;
  temperature?: string;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  specialties: string[];
  shortBio: string;
  fullBio: string;
  quote: string;
  imageUrl: string;
}

export interface TimeSlot {
  id: string;
  classTypeId: string;
  className: string;
  instructorId: string;
  instructorName: string;
  instructorImage: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "07:30 AM"
  durationMinutes: number;
  spotsLeft: number;
  maxCapacity: number;
  room: string;
  level: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  notes?: string;
  slotId: string;
  classTypeId: string;
  date: string;
  time: string;
  agreeToTerms: boolean;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  bookingId?: string;
  slotDetails?: {
    className: string;
    instructorName: string;
    date: string;
    time: string;
    room: string;
  };
  alternativeSlots?: TimeSlot[];
}

export interface WaitlistFormData {
  name: string;
  email: string;
  slotId: string;
  className: string;
  date: string;
  time: string;
}

export interface WaitlistResponse {
  success: boolean;
  message: string;
  waitlistId?: string;
  slotDetails?: {
    className: string;
    date: string;
    time: string;
  };
}
