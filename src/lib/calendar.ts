export interface CalendarEvent {
  title: string;
  description: string;
  location: string;
  dateStr: string; // YYYY-MM-DD
  timeStr: string; // e.g. "07:30 AM" or "06:00 PM"
  durationMinutes: number;
}

/**
  Parse date and time strings into a JS Date object
 */
export function parseEventDates(dateStr: string, timeStr: string, durationMinutes: number) {
  // e.g. dateStr: "2026-08-05", timeStr: "07:30 AM"
  const [year, month, day] = dateStr.split('-').map(Number);
  
  const timeRegex = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i;
  const match = timeStr.trim().match(timeRegex);

  let hours = 9;
  let minutes = 0;

  if (match) {
    hours = parseInt(match[1], 10);
    minutes = parseInt(match[2], 10);
    const ampm = match[3].toUpperCase();
    if (ampm === 'PM' && hours < 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
  }

  const startDate = new Date(year, month - 1, day, hours, minutes, 0);
  const endDate = new Date(startDate.getTime() + durationMinutes * 60 * 1000);

  return { startDate, endDate };
}

/**
 Format JS Date to UTC string YYYYMMDDTHHMMSSZ
 */
function formatUtcForCalendar(d: Date): string {
  return d.toISOString().replace(/-|:|\.\d+/g, '');
}

/**
 Generate Google Calendar event URL
 */
export function createGoogleCalendarUrl(event: CalendarEvent): string {
  const { startDate, endDate } = parseEventDates(event.dateStr, event.timeStr, event.durationMinutes);
  const datesParam = `${formatUtcForCalendar(startDate)}/${formatUtcForCalendar(endDate)}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    details: event.description,
    location: event.location,
    dates: datesParam
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 Generate and trigger download of an .ics file for iCal / Outlook / Apple Calendar
 */
export function downloadIcsFile(event: CalendarEvent): void {
  const { startDate, endDate } = parseEventDates(event.dateStr, event.timeStr, event.durationMinutes);
  
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Soma Yoga Studio//NONSGML v1.0//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.location}`,
    `DTSTART:${formatUtcForCalendar(startDate)}`,
    `DTEND:${formatUtcForCalendar(endDate)}`,
    `DTSTAMP:${formatUtcForCalendar(new Date())}`,
    `UID:soma-${Date.now()}@somayogastudio.com`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${event.title.replace(/[^a-zA-Z0-9]/g, '_')}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
