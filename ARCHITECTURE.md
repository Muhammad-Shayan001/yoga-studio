# Soma Yoga Studio Architecture & System Design

This document details the architectural design, tech stack, data models, and booking flow for the Soma Yoga Studio application.

## 1. Stack Overview

- **Framework**: Express.js + Vite (Full-Stack TypeScript SSR/SPA integration).
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss"`) configured with custom `@theme` tokens for warm sand (`#F4F1EC`), sage accent (`#6B7F6B`), and soft typography.
- **Typography**: Dual Google Font pairing (`Fraunces` soft display serif + `Plus Jakarta Sans` legible body sans).
- **Calendar Engine**: `react-day-picker` customized in sage/sand CSS variables + `date-fns` for date manipulation.
- **Form & Validation**: `react-hook-form` + `zod` schema + `dompurify` for server and client side input sanitization.
- **Smooth Scroll**: Lenis smooth scroll engine configured with slow, gentle lerp (`1.4s` duration) for a calm, unhurried feel.
- **Animations**: `motion` (Framer Motion v12) driving hero fade-in, card hover physics, and instructor bio expand/reveal height transitions.

## 2. Data Models (`/src/types.ts`)

- `ClassType`: Represents yoga styles (Vinyasa, Yin, Hatha, Restorative, Meditation, Ashtanga) with duration, intensity level, benefits, temperature, and imagery.
- `Instructor`: Contains teacher bio, specialties, years of experience, and expandable philosophy quotes.
- `TimeSlot`: Real-time session slot tied to a date (`YYYY-MM-DD`), start time, room, max capacity, and remaining available spots.
- `BookingRequest` / `BookingResponse`: Structured payload for reservation submissions, slot conflicts, and confirmations.

## 3. End-to-End Booking Flow

1. **Date Selection**:
   - The user selects a date from the `react-day-picker` inline calendar.
   - Front-end fetches `/api/slots?date=YYYY-MM-DD`.

2. **Slot Selection**:
   - Available time slots populate dynamically with animated fade-in pills.
   - Real-time remaining spots indicator (`X spots left` or `Full`).
   - Selecting a slot smoothly expands the student reservation form.

3. **Form Validation & Submission**:
   - `react-hook-form` checks input format against `zod` schema (Name, Email, Phone, Practice Notes).
   - Payload POSTed to `/api/bookings`.

4. **Server Processing (`server.ts`)**:
   - Server validates payload with Zod and sanitizes strings using `DOMPurify`.
   - Checks active slot capacity.
   - If available: decrements capacity, issues booking ID (e.g. `SOMA-8A2F9`), and returns confirmation details.
   - If capacity filled simultaneously (409 Conflict): returns alternative recommended slots on the same date with graceful messaging.

## 4. Connecting to External Scheduling APIs (Calendly / Mindbody)

To migrate from the built-in custom booking system to Calendly or Mindbody:
- **Calendly**: Replace the `<BookingCalendar />` time slot grid with `@calendly/react` inline widget or standard iframe embed pointing to `https://calendly.com/soma-studio`.
- **Mindbody / Custom API**: Replace `/api/slots` and `/api/bookings` endpoints in `server.ts` to proxy requests to the Mindbody Client API or custom scheduling webhook with OAuth credentials stored in `.env`.
