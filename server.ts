import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { z } from 'zod';
import JSDOM from 'jsdom';
import createDOMPurify from 'dompurify';

import { CLASSES, INSTRUCTORS, generateMockSlots } from './src/data/mockData.js';

// Setup DOMPurify for node environment
const window = new JSDOM.JSDOM('').window;
const DOMPurify = createDOMPurify(window as any);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory slot storage to keep track of booked spots during active session
const activeSlotBookings: Record<string, number> = {};
const waitlistEntries: Array<{ id: string; name: string; email: string; slotId: string; className: string; date: string; time: string }> = [];

// Validation schema for booking
const BookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  notes: z.string().optional().default(''),
  slotId: z.string().min(1, 'Please select a class time slot'),
  classTypeId: z.string().min(1, 'Class type is required'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date format must be YYYY-MM-DD'),
  time: z.string().min(1, 'Time is required')
});

// Validation schema for waitlist
const WaitlistSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  slotId: z.string().min(1, 'Slot ID is required'),
  className: z.string().min(1, 'Class name is required'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date format must be YYYY-MM-DD'),
  time: z.string().min(1, 'Time is required')
});

// API Routes
app.get('/api/classes', (req, res) => {
  res.json({ success: true, data: CLASSES });
});

app.get('/api/instructors', (req, res) => {
  res.json({ success: true, data: INSTRUCTORS });
});

app.get('/api/slots', (req, res) => {
  const dateStr = (req.query.date as string) || new Date().toISOString().split('T')[0];
  const generated = generateMockSlots(dateStr);
  
  // Apply active booking decrements
  const slotsWithState = generated.map(slot => {
    const bookedCount = activeSlotBookings[slot.id] || 0;
    const currentSpotsLeft = Math.max(0, slot.spotsLeft - bookedCount);
    return {
      ...slot,
      spotsLeft: currentSpotsLeft
    };
  });

  res.json({ success: true, date: dateStr, slots: slotsWithState });
});

app.post('/api/bookings', (req, res) => {
  try {
    const parsed = BookingSchema.parse(req.body);

    // Sanitize free-text fields with DOMPurify
    const cleanName = DOMPurify.sanitize(parsed.name).trim();
    const cleanEmail = DOMPurify.sanitize(parsed.email).trim();
    const cleanPhone = DOMPurify.sanitize(parsed.phone).trim();
    const cleanNotes = DOMPurify.sanitize(parsed.notes || '').trim();

    // Check slot availability
    const allSlots = generateMockSlots(parsed.date);
    const targetSlot = allSlots.find(s => s.id === parsed.slotId);

    if (!targetSlot) {
      return res.status(400).json({
        success: false,
        message: 'Selected class slot is no longer valid. Please select another date or time.'
      });
    }

    const currentBooked = activeSlotBookings[targetSlot.id] || 0;
    const availableSpots = targetSlot.spotsLeft - currentBooked;

    if (availableSpots <= 0) {
      // Slot just filled! Return alternative slots on the same date
      const alternatives = allSlots
        .filter(s => s.id !== targetSlot.id && (s.spotsLeft - (activeSlotBookings[s.id] || 0)) > 0);

      return res.status(409).json({
        success: false,
        message: 'This class slot just filled up. We have held space in these alternative sessions for you on the same day:',
        alternativeSlots: alternatives
      });
    }

    // Reserve spot
    activeSlotBookings[targetSlot.id] = currentBooked + 1;

    const bookingId = `SOMA-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    res.json({
      success: true,
      message: `You're booked for ${targetSlot.className}, ${parsed.date} at ${targetSlot.time}. See you on the mat!`,
      bookingId,
      slotDetails: {
        className: targetSlot.className,
        instructorName: targetSlot.instructorName,
        date: parsed.date,
        time: targetSlot.time,
        room: targetSlot.room
      }
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: err.issues
      });
    }

    console.error('Booking error:', err);
    res.status(500).json({
      success: false,
      message: 'An unexpected error occurred while processing your booking. Please try again.'
    });
  }
});

app.post('/api/waitlist', (req, res) => {
  try {
    const parsed = WaitlistSchema.parse(req.body);

    const cleanName = DOMPurify.sanitize(parsed.name).trim();
    const cleanEmail = DOMPurify.sanitize(parsed.email).trim();

    const waitlistId = `WAIT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    waitlistEntries.push({
      id: waitlistId,
      name: cleanName,
      email: cleanEmail,
      slotId: parsed.slotId,
      className: parsed.className,
      date: parsed.date,
      time: parsed.time
    });

    res.json({
      success: true,
      message: `You've been added to the waitlist for ${parsed.className} on ${parsed.date} at ${parsed.time}. We will notify ${cleanEmail} immediately if a mat opens up.`,
      waitlistId,
      slotDetails: {
        className: parsed.className,
        date: parsed.date,
        time: parsed.time
      }
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: err.issues
      });
    }

    console.error('Waitlist error:', err);
    res.status(500).json({
      success: false,
      message: 'An unexpected error occurred while joining the waitlist. Please try again.'
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
