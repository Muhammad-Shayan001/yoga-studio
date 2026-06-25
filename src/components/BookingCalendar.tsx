import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DayPicker } from 'react-day-picker';
import { format, isBefore, startOfDay, addDays } from 'date-fns';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DOMPurify from 'dompurify';
import { TimeSlot, BookingResponse, WaitlistResponse } from '../types';
import { CLASSES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { AddToCalendar } from './AddToCalendar';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin,
  HeartHandshake,
  ArrowRight,
  RefreshCw,
  Info,
  Bell
} from 'lucide-react';

// Form validation schema
const formSchema = z.object({
  name: z.string().min(2, 'Please provide your full name for studio check-in'),
  email: z.string().email('Please enter a valid email address format (e.g. name@domain.com)'),
  phone: z.string().min(7, 'Please enter a phone number for quiet SMS waitlist updates'),
  notes: z.string().optional(),
  agreeToTerms: z.boolean().refine(val => val === true, 'Please confirm agreement to our arrival & cancellation guidelines')
});

type FormValues = z.infer<typeof formSchema>;

interface BookingCalendarProps {
  preSelectedClassTypeId?: string | null;
}

export default function BookingCalendar({ preSelectedClassTypeId }: BookingCalendarProps) {
  const { user, addUserBooking } = useAuth();

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('ALL');
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);

  // Submission States
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [bookingResult, setBookingResult] = useState<BookingResponse | null>(null);
  const [conflictAlternatives, setConflictAlternatives] = useState<TimeSlot[] | null>(null);

  // Waitlist States
  const [waitlistName, setWaitlistName] = useState<string>(user?.name || '');
  const [waitlistEmail, setWaitlistEmail] = useState<string>(user?.email || '');
  const [waitlistSubmitting, setWaitlistSubmitting] = useState<boolean>(false);
  const [waitlistResult, setWaitlistResult] = useState<WaitlistResponse | null>(null);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);

  // Form setup
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      notes: '',
      agreeToTerms: true
    }
  });

  // Keep form values synced when user logs in
  useEffect(() => {
    if (user) {
      setValue('name', user.name);
      setValue('email', user.email);
      setWaitlistName(user.name);
      setWaitlistEmail(user.email);
    }
  }, [user, setValue]);

  // Handle class filter pre-selection
  useEffect(() => {
    if (preSelectedClassTypeId) {
      setSelectedClassFilter(preSelectedClassTypeId);
    }
  }, [preSelectedClassTypeId]);

  // Fetch slots whenever selectedDate changes
  useEffect(() => {
    async function fetchSlots() {
      setLoadingSlots(true);
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      try {
        const res = await fetch(`/api/slots?date=${dateStr}`);
        const data = await res.json();
        if (data.success) {
          setSlots(data.slots || []);
        }
      } catch (err) {
        console.error('Error fetching slots:', err);
      } finally {
        setLoadingSlots(false);
      }
    }

    fetchSlots();
    // Reset slot selection & result states when date changes
    setSelectedSlot(null);
    setBookingResult(null);
    setWaitlistResult(null);
    setConflictAlternatives(null);
    setWaitlistError(null);
  }, [selectedDate]);

  // Filter slots by class type if filtered
  const filteredSlots = selectedClassFilter === 'ALL'
    ? slots
    : slots.filter(s => s.classTypeId === selectedClassFilter);

  // Form submit handler for regular booking
  const onSubmit = async (values: FormValues) => {
    if (!selectedSlot) return;

    setSubmitting(true);
    setBookingResult(null);
    setConflictAlternatives(null);

    const sanitizedValues = {
      name: DOMPurify.sanitize(values.name),
      email: DOMPurify.sanitize(values.email),
      phone: DOMPurify.sanitize(values.phone),
      notes: DOMPurify.sanitize(values.notes || '')
    };

    const payload = {
      ...sanitizedValues,
      slotId: selectedSlot.id,
      classTypeId: selectedSlot.classTypeId,
      date: selectedSlot.date,
      time: selectedSlot.time
    };

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setBookingResult(data);
        if (data.slotDetails) {
          addUserBooking({
            id: data.bookingId || `soma-${Date.now()}`,
            className: data.slotDetails.className,
            date: data.slotDetails.date,
            time: data.slotDetails.time,
            instructorName: data.slotDetails.instructorName,
            room: data.slotDetails.room
          });
        }
        reset();
      } else if (res.status === 409 && data.alternativeSlots) {
        // Slot conflict (slot just filled)
        setConflictAlternatives(data.alternativeSlots);
      } else {
        alert(data.message || 'Booking error. Please try again.');
      }
    } catch (err) {
      console.error('Booking submission error:', err);
      alert('Network error submitting booking. Please check connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Waitlist submit handler
  const handleWaitlistSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    if (!waitlistName.trim() || !waitlistEmail.trim()) {
      setWaitlistError('Please enter both your full name and email address.');
      return;
    }

    setWaitlistSubmitting(true);
    setWaitlistError(null);

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: DOMPurify.sanitize(waitlistName),
          email: DOMPurify.sanitize(waitlistEmail),
          slotId: selectedSlot.id,
          className: selectedSlot.className,
          date: selectedSlot.date,
          time: selectedSlot.time
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setWaitlistResult(data);
        setWaitlistName('');
        setWaitlistEmail('');
      } else {
        setWaitlistError(data.message || 'Error joining waitlist. Please try again.');
      }
    } catch (err) {
      console.error('Waitlist submit error:', err);
      setWaitlistError('Network error joining waitlist. Please try again.');
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setBookingResult(null);
    setWaitlistResult(null);
    setSelectedSlot(null);
    setConflictAlternatives(null);
    setWaitlistError(null);
  };

  const today = startOfDay(new Date());

  return (
    <section id="schedule" className="py-24 sm:py-36 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-3">
          practice calendar
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#2E2A25] tracking-tight mb-5 leading-tight">
          reserve your space on the mat
        </h2>
        <p className="text-[#6B655D] text-base sm:text-lg font-light leading-relaxed">
          Select a date, choose your class time, and confirm your reservation. If a session is full, join the waitlist for instant notifications.
        </p>

        {/* Class Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          <span className="text-xs text-[#6B655D] uppercase tracking-wider mr-2 font-medium">Filter by class:</span>
          <button
            onClick={() => setSelectedClassFilter('ALL')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              selectedClassFilter === 'ALL'
                ? 'bg-[#6B7F6B] text-[#FBFAF7]'
                : 'bg-[#FBFAF7] text-[#6B655D] hover:bg-[#EAE5DC]'
            }`}
          >
            All Classes
          </button>
          {CLASSES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedClassFilter(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedClassFilter === c.id
                  ? 'bg-[#6B7F6B] text-[#FBFAF7]'
                  : 'bg-[#FBFAF7] text-[#6B655D] hover:bg-[#EAE5DC]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Booking Container */}
      <div className="bg-[#FBFAF7] rounded-3xl border border-[#E5E0D8] shadow-[0_10px_40px_rgba(46,42,37,0.04)] overflow-hidden">
        {bookingResult?.success ? (
          /* Booking Confirmation State */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-16 text-center max-w-2xl mx-auto"
          >
            <div className="w-16 h-16 bg-[#6B7F6B]/15 text-[#6B7F6B] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
            </div>

            <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-2">
              reservation confirmed
            </span>

            <h3 className="font-serif text-3xl font-light text-[#2E2A25] mb-4">
              we look forward to welcoming you
            </h3>

            <p className="text-[#6B655D] text-base font-light leading-relaxed mb-8">
              {bookingResult.message}
            </p>

            {bookingResult.slotDetails && (
              <div className="bg-[#F4F1EC] p-6 rounded-2xl border border-[#E5E0D8] text-left space-y-3 mb-8">
                <div className="flex justify-between items-center text-sm border-b border-[#E5E0D8] pb-2">
                  <span className="text-[#6B655D] font-light">Class Session:</span>
                  <span className="font-serif text-[#2E2A25] font-normal">{bookingResult.slotDetails.className}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-[#E5E0D8] pb-2">
                  <span className="text-[#6B655D] font-light">Guide:</span>
                  <span className="text-[#2E2A25]">{bookingResult.slotDetails.instructorName}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-[#E5E0D8] pb-2">
                  <span className="text-[#6B655D] font-light">Date & Time:</span>
                  <span className="text-[#2E2A25] font-medium">{bookingResult.slotDetails.date} at {bookingResult.slotDetails.time}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#6B655D] font-light">Location Room:</span>
                  <span className="text-[#6B7F6B] font-medium">{bookingResult.slotDetails.room}</span>
                </div>
              </div>
            )}

            {/* Add to Calendar Section */}
            {bookingResult.slotDetails && (
              <div className="mb-8 p-5 bg-[#F4F1EC]/60 rounded-2xl border border-[#E5E0D8] flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                <div>
                  <h4 className="font-serif text-base text-[#2E2A25] font-normal mb-0.5">
                    Sync to your calendar
                  </h4>
                  <p className="text-xs text-[#6B655D] font-light">
                    Add this session to Google Calendar, Apple iCal, or Outlook so you never miss a practice.
                  </p>
                </div>
                <AddToCalendar
                  className={bookingResult.slotDetails.className}
                  instructorName={bookingResult.slotDetails.instructorName}
                  date={bookingResult.slotDetails.date}
                  time={bookingResult.slotDetails.time}
                  room={bookingResult.slotDetails.room}
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleBookAnother}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#6B7F6B] text-[#FBFAF7] hover:bg-[#586A58] px-8 py-3 rounded-full text-sm font-medium tracking-wide transition-all"
              >
                <RefreshCw className="w-4 h-4 stroke-[1.5]" />
                <span>book another session</span>
              </button>
            </div>
          </motion.div>
        ) : waitlistResult?.success ? (
          /* Waitlist Confirmation State */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-16 text-center max-w-2xl mx-auto"
          >
            <div className="w-16 h-16 bg-[#6B7F6B]/15 text-[#6B7F6B] rounded-full flex items-center justify-center mx-auto mb-6">
              <Bell className="w-8 h-8 stroke-[1.5]" />
            </div>

            <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-2">
              added to class waitlist
            </span>

            <h3 className="font-serif text-3xl font-light text-[#2E2A25] mb-4">
              we'll notify you if a mat opens up
            </h3>

            <p className="text-[#6B655D] text-base font-light leading-relaxed mb-8">
              {waitlistResult.message}
            </p>

            {waitlistResult.slotDetails && (
              <div className="bg-[#F4F1EC] p-6 rounded-2xl border border-[#E5E0D8] text-left space-y-3 mb-8">
                <div className="flex justify-between items-center text-sm border-b border-[#E5E0D8] pb-2">
                  <span className="text-[#6B655D] font-light">Class Session:</span>
                  <span className="font-serif text-[#2E2A25] font-normal">{waitlistResult.slotDetails.className}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-[#E5E0D8] pb-2">
                  <span className="text-[#6B655D] font-light">Date & Time:</span>
                  <span className="text-[#2E2A25] font-medium">{waitlistResult.slotDetails.date} at {waitlistResult.slotDetails.time}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#6B655D] font-light">Waitlist ID:</span>
                  <span className="text-[#6B7F6B] font-medium">{waitlistResult.waitlistId}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleBookAnother}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#6B7F6B] text-[#FBFAF7] hover:bg-[#586A58] px-8 py-3 rounded-full text-sm font-medium tracking-wide transition-all"
              >
                <RefreshCw className="w-4 h-4 stroke-[1.5]" />
                <span>view schedule & book</span>
              </button>
            </div>
          </motion.div>
        ) : (
          /* Main Calendar & Slots Grid Split */
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E0D8]">
            {/* Column 1: Date Picker (Desktop 5 cols, Mobile 12) */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col items-center bg-[#F4F1EC]/50">
              <div className="w-full max-w-sm mb-4 text-center sm:text-left flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium flex items-center gap-1.5">
                  <CalendarIcon className="w-4 h-4 stroke-[1.5]" />
                  <span>1. select date</span>
                </span>
                <span className="text-xs text-[#6B655D] font-light">
                  {format(selectedDate, 'MMM d, yyyy')}
                </span>
              </div>

              {/* Styled react-day-picker */}
              <div className="p-4 bg-[#FBFAF7] rounded-2xl border border-[#E5E0D8] shadow-sm w-full max-w-sm">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  disabled={{ before: today }}
                  showOutsideDays={false}
                />
              </div>

              <p className="text-xs text-[#6B655D] font-light mt-4 text-center max-w-xs">
                Class schedules are published 14 days in advance. Mat props and blankets are provided in room.
              </p>
            </div>

            {/* Column 2: Available Slots & Form (Desktop 7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E5E0D8]">
                  <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium flex items-center gap-1.5">
                    <Clock className="w-4 h-4 stroke-[1.5]" />
                    <span>2. select session time</span>
                  </span>
                  <span className="font-serif text-sm text-[#2E2A25]">
                    {format(selectedDate, 'EEEE, MMMM d')}
                  </span>
                </div>

                {/* Conflict Alert (if slot filled) */}
                {conflictAlternatives && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-[#FFF8F0] border border-[#E8C5A5] rounded-2xl mb-6 text-sm text-[#8C5329]"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#C28251] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium mb-1">That slot was just reserved by another student.</p>
                        <p className="text-xs text-[#6B655D] font-light">
                          Here are other available times for {format(selectedDate, 'MMMM d')}:
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Slots Loading State */}
                {loadingSlots ? (
                  <div className="py-12 text-center text-[#6B655D] font-light text-sm flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#6B7F6B] border-t-transparent rounded-full animate-spin" />
                    <span>loading available classes...</span>
                  </div>
                ) : filteredSlots.length === 0 ? (
                  <div className="py-12 text-center text-[#6B655D] font-light text-sm bg-[#F4F1EC] rounded-2xl p-6">
                    <Info className="w-6 h-6 text-[#6B7F6B] mx-auto mb-2 stroke-[1.5]" />
                    <span>No available classes match this filter for {format(selectedDate, 'MMMM d')}. Please choose another date or category.</span>
                  </div>
                ) : (
                  /* Slots List */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {filteredSlots.map((slot) => {
                      const isSelected = selectedSlot?.id === slot.id;
                      const isFull = slot.spotsLeft <= 0;

                      return (
                        <motion.button
                          key={slot.id}
                          onClick={() => setSelectedSlot(slot)}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                            isSelected
                              ? isFull
                                ? 'bg-[#586A58] text-[#FBFAF7] border-[#4F5E4F] shadow-md'
                                : 'bg-[#6B7F6B] text-[#FBFAF7] border-[#6B7F6B] shadow-md'
                              : isFull
                              ? 'bg-[#EAE5DC]/80 hover:bg-[#EAE5DC] text-[#2E2A25] border-[#D5CFC5] hover:border-[#6B7F6B]/60'
                              : 'bg-[#FBFAF7] hover:bg-[#F4F1EC] text-[#2E2A25] border-[#E5E0D8] hover:border-[#6B7F6B]/50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className={`font-serif text-lg font-normal ${isSelected ? 'text-[#FBFAF7]' : 'text-[#2E2A25]'}`}>
                              {slot.time}
                            </span>
                            <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-light border ${
                              isSelected
                                ? 'bg-[#FBFAF7]/20 border-white/30 text-white'
                                : isFull
                                ? 'bg-[#D5CFC5]/50 border-[#C5BFC0] text-[#6B655D]'
                                : 'bg-[#F4F1EC] border-[#E5E0D8] text-[#6B655D]'
                            }`}>
                              {slot.durationMinutes}m
                            </span>
                          </div>

                          <div>
                            <h4 className={`text-sm font-serif ${isSelected ? 'text-[#FBFAF7]' : 'text-[#2E2A25]'}`}>
                              {slot.className}
                            </h4>
                            <p className={`text-xs font-light ${isSelected ? 'text-[#F4F1EC]/90' : 'text-[#6B655D]'}`}>
                              with {slot.instructorName} · {slot.room}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-current/10 flex items-center justify-between text-xs font-light">
                            <span>{slot.level}</span>
                            <span>
                              {isFull ? (
                                <span className={`inline-flex items-center gap-1 font-medium ${
                                  isSelected ? 'text-[#FBFAF7]' : 'text-[#8C5329]'
                                }`}>
                                  <Bell className="w-3 h-3 stroke-[1.5]" />
                                  <span>Full · Join Waitlist</span>
                                </span>
                              ) : (
                                <span className={isSelected ? 'text-white font-medium' : 'text-[#6B7F6B] font-medium'}>
                                  {slot.spotsLeft} spots left
                                </span>
                              )}
                            </span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {/* Form Section (Reveals when slot is selected) */}
                <AnimatePresence>
                  {selectedSlot && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="pt-6 border-t border-[#E5E0D8]"
                    >
                      {selectedSlot.spotsLeft > 0 ? (
                        /* Standard Reservation Form */
                        <div>
                          <div className="mb-6 flex items-center justify-between">
                            <div>
                              <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block">
                                3. student information
                              </span>
                              <h4 className="font-serif text-xl text-[#2E2A25]">
                                confirming: {selectedSlot.className} ({selectedSlot.time})
                              </h4>
                            </div>
                          </div>

                          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {/* Name Input */}
                              <div>
                                <label className="block text-xs uppercase tracking-wider text-[#6B655D] mb-1 font-medium">
                                  full name *
                                </label>
                                <input
                                  type="text"
                                  {...register('name')}
                                  placeholder="e.g. Maya Lin"
                                  className={`w-full border rounded-xl px-4 py-2.5 text-sm text-[#2E2A25] outline-none transition-all ${
                                    errors.name
                                      ? 'bg-[#FAF8F5] border-[#A39A8D] focus:border-[#6B7F6B]'
                                      : 'bg-[#F4F1EC] border-[#E5E0D8] focus:border-[#6B7F6B] focus:bg-[#FBFAF7]'
                                  }`}
                                />
                                {errors.name && (
                                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#73685E] font-light">
                                    <Info className="w-3.5 h-3.5 text-[#8C8175] shrink-0" />
                                    <span>{errors.name.message}</span>
                                  </div>
                                )}
                              </div>

                              {/* Email Input */}
                              <div>
                                <label className="block text-xs uppercase tracking-wider text-[#6B655D] mb-1 font-medium">
                                  email address *
                                </label>
                                <input
                                  type="email"
                                  {...register('email')}
                                  placeholder="maya@example.com"
                                  className={`w-full border rounded-xl px-4 py-2.5 text-sm text-[#2E2A25] outline-none transition-all ${
                                    errors.email
                                      ? 'bg-[#FAF8F5] border-[#A39A8D] focus:border-[#6B7F6B]'
                                      : 'bg-[#F4F1EC] border-[#E5E0D8] focus:border-[#6B7F6B] focus:bg-[#FBFAF7]'
                                  }`}
                                />
                                {errors.email && (
                                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#73685E] font-light">
                                    <Info className="w-3.5 h-3.5 text-[#8C8175] shrink-0" />
                                    <span>{errors.email.message}</span>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {/* Phone Input */}
                              <div>
                                <label className="block text-xs uppercase tracking-wider text-[#6B655D] mb-1 font-medium">
                                  phone number *
                                </label>
                                <input
                                  type="tel"
                                  {...register('phone')}
                                  placeholder="(415) 555-0192"
                                  className={`w-full border rounded-xl px-4 py-2.5 text-sm text-[#2E2A25] outline-none transition-all ${
                                    errors.phone
                                      ? 'bg-[#FAF8F5] border-[#A39A8D] focus:border-[#6B7F6B]'
                                      : 'bg-[#F4F1EC] border-[#E5E0D8] focus:border-[#6B7F6B] focus:bg-[#FBFAF7]'
                                  }`}
                                />
                                {errors.phone && (
                                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#73685E] font-light">
                                    <Info className="w-3.5 h-3.5 text-[#8C8175] shrink-0" />
                                    <span>{errors.phone.message}</span>
                                  </div>
                                )}
                              </div>

                              {/* Practice Notes Input */}
                              <div>
                                <label className="block text-xs uppercase tracking-wider text-[#6B655D] mb-1 font-medium">
                                  practice notes / injuries (optional)
                                </label>
                                <input
                                  type="text"
                                  {...register('notes')}
                                  placeholder="e.g. slight wrist tension"
                                  className="w-full bg-[#F4F1EC] border border-[#E5E0D8] focus:border-[#6B7F6B] focus:bg-[#FBFAF7] rounded-xl px-4 py-2.5 text-sm text-[#2E2A25] outline-none transition-all"
                                />
                              </div>
                            </div>

                            {/* Guidelines Checkbox */}
                            <div className="pt-2">
                              <label className="flex items-start gap-2.5 cursor-pointer">
                                <input
                                  type="checkbox"
                                  {...register('agreeToTerms')}
                                  className="mt-1 accent-[#6B7F6B] rounded border-[#E5E0D8]"
                                />
                                <span className="text-xs text-[#6B655D] font-light leading-relaxed">
                                  I agree to arrive 10 minutes prior to session start. Free cancellation up to 4 hours before class.
                                </span>
                              </label>
                              {errors.agreeToTerms && (
                                <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#73685E] font-light">
                                  <Info className="w-3.5 h-3.5 text-[#8C8175] shrink-0" />
                                  <span>{errors.agreeToTerms.message}</span>
                                </div>
                              )}
                            </div>

                            {/* Submit CTA */}
                            <button
                              type="submit"
                              disabled={submitting}
                              className="w-full mt-4 flex items-center justify-center gap-2 bg-[#6B7F6B] hover:bg-[#586A58] text-[#FBFAF7] py-3.5 rounded-full font-medium text-sm tracking-wide transition-all shadow-md hover:shadow-lg disabled:opacity-60"
                            >
                              {submitting ? (
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  <span>holding your space...</span>
                                </div>
                              ) : (
                                <>
                                  <HeartHandshake className="w-4 h-4 stroke-[1.5]" />
                                  <span>confirm class reservation</span>
                                </>
                              )}
                            </button>
                          </form>
                        </div>
                      ) : (
                        /* Waitlist Form for Full Slot */
                        <div>
                          <div className="mb-4 flex items-center justify-between">
                            <div>
                              <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block">
                                3. join class waitlist
                              </span>
                              <h4 className="font-serif text-xl text-[#2E2A25]">
                                waitlist for: {selectedSlot.className} ({selectedSlot.time})
                              </h4>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-[#FFF8F0] text-[#8C5329] border border-[#E8C5A5]">
                              <Bell className="w-3.5 h-3.5 stroke-[1.5]" />
                              <span>Session Full</span>
                            </span>
                          </div>

                          <p className="text-xs text-[#6B655D] font-light leading-relaxed mb-6 bg-[#F4F1EC] p-3.5 rounded-xl border border-[#E5E0D8]">
                            This session is currently at maximum capacity. Leave your contact details below to join the waitlist — we will email you immediately if a spot opens up.
                          </p>

                          <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs uppercase tracking-wider text-[#6B655D] mb-1 font-medium">
                                  full name *
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={waitlistName}
                                  onChange={(e) => setWaitlistName(e.target.value)}
                                  placeholder="e.g. Maya Lin"
                                  className="w-full bg-[#F4F1EC] border border-[#E5E0D8] focus:border-[#6B7F6B] focus:bg-[#FBFAF7] rounded-xl px-4 py-2.5 text-sm text-[#2E2A25] outline-none transition-all"
                                />
                              </div>

                              <div>
                                <label className="block text-xs uppercase tracking-wider text-[#6B655D] mb-1 font-medium">
                                  email address *
                                </label>
                                <input
                                  type="email"
                                  required
                                  value={waitlistEmail}
                                  onChange={(e) => setWaitlistEmail(e.target.value)}
                                  placeholder="maya@example.com"
                                  className="w-full bg-[#F4F1EC] border border-[#E5E0D8] focus:border-[#6B7F6B] focus:bg-[#FBFAF7] rounded-xl px-4 py-2.5 text-sm text-[#2E2A25] outline-none transition-all"
                                />
                              </div>
                            </div>

                            {waitlistError && (
                              <div className="flex items-center gap-1.5 text-xs text-[#9B6233] font-light bg-[#FFFBF7] p-2.5 rounded-xl border border-[#E8D0B5]">
                                <Info className="w-3.5 h-3.5 text-[#C28251] shrink-0" />
                                <span>{waitlistError}</span>
                              </div>
                            )}

                            <button
                              type="submit"
                              disabled={waitlistSubmitting}
                              className="w-full mt-4 flex items-center justify-center gap-2 bg-[#6B7F6B] hover:bg-[#586A58] text-[#FBFAF7] py-3.5 rounded-full font-medium text-sm tracking-wide transition-all shadow-md hover:shadow-lg disabled:opacity-60"
                            >
                              {waitlistSubmitting ? (
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  <span>joining waitlist...</span>
                                </div>
                              ) : (
                                <>
                                  <Bell className="w-4 h-4 stroke-[1.5]" />
                                  <span>join waitlist for this session</span>
                                </>
                              )}
                            </button>
                          </form>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

