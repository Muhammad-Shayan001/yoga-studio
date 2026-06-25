import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CalendarPlus, Download, ExternalLink, Check, Copy, ChevronDown } from 'lucide-react';
import { createGoogleCalendarUrl, downloadIcsFile, parseEventDates, CalendarEvent } from '../lib/calendar';

interface AddToCalendarProps {
  className: string;
  instructorName?: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g., "07:30 AM"
  durationMinutes?: number;
  room?: string;
}

export function AddToCalendar({
  className,
  instructorName = 'Soma Yoga Guide',
  date,
  time,
  durationMinutes = 60,
  room = 'Main Sanctuary'
}: AddToCalendarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const event: CalendarEvent = {
    title: `${className} — Soma Yoga Studio`,
    description: `Yoga & Mindfulness session: ${className}\nInstructor: ${instructorName}\nRoom: ${room}\n\nPlease arrive 10 minutes early. Studio provides mats, bolsters, and organic herbal tea.`,
    location: `Soma Yoga Studio, ${room}, 742 Evergreen Terrace, San Francisco, CA`,
    dateStr: date,
    timeStr: time,
    durationMinutes
  };

  const handleGoogleCalendar = () => {
    const url = createGoogleCalendarUrl(event);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleIcsDownload = () => {
    downloadIcsFile(event);
  };

  const handleOutlookWeb = () => {
    const { startDate, endDate } = parseEventDates(
      event.dateStr,
      event.timeStr,
      event.durationMinutes
    );
    const startIso = startDate.toISOString();
    const endIso = endDate.toISOString();

    const params = new URLSearchParams({
      path: '/calendar/action/compose',
      rru: 'addevent',
      subject: event.title,
      body: event.description,
      location: event.location,
      startdt: startIso,
      enddt: endIso
    });

    window.open(`https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopyDetails = () => {
    const summaryText = `${className}\nDate: ${date}\nTime: ${time}\nLocation: Soma Yoga Studio (${room})\nInstructor: ${instructorName}`;
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative inline-block w-full sm:w-auto">
      {/* Primary Add to Calendar Trigger */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center justify-center gap-2.5 bg-[#FBFAF7] hover:bg-[#F4F1EC] text-[#2E2A25] border border-[#D5CFC5] hover:border-[#6B7F6B] px-6 py-3 rounded-full text-sm font-medium transition-all shadow-sm group"
        >
          <CalendarPlus className="w-4 h-4 text-[#6B7F6B] group-hover:scale-110 transition-transform stroke-[1.75]" />
          <span>Add to Calendar</span>
          <ChevronDown className={`w-3.5 h-3.5 text-[#6B655D] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <button
          onClick={handleIcsDownload}
          title="Download .ics file for Apple iCal / Outlook"
          className="inline-flex items-center justify-center gap-2 bg-[#F4F1EC] hover:bg-[#EAE5DC] text-[#6B655D] hover:text-[#2E2A25] px-4 py-3 rounded-full text-xs font-medium border border-[#E5E0D8] transition-all"
        >
          <Download className="w-3.5 h-3.5 stroke-[1.75]" />
          <span>.ICS File</span>
        </button>
      </div>

      {/* Popover Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-72 bg-[#FBFAF7] border border-[#D5CFC5] rounded-2xl shadow-xl p-2 z-50 text-left"
          >
            <div className="px-3 py-2 border-b border-[#E5E0D8]">
              <span className="text-[11px] uppercase tracking-wider text-[#6B7F6B] font-medium block">
                Select Calendar Provider
              </span>
              <p className="text-xs text-[#6B655D] font-light">
                Sync {className} with your personal schedule
              </p>
            </div>

            <div className="py-1 space-y-0.5">
              {/* Google Calendar */}
              <button
                onClick={() => { handleGoogleCalendar(); setIsOpen(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#F4F1EC] text-xs text-[#2E2A25] transition-colors text-left group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[#4285F4]/10 text-[#4285F4] flex items-center justify-center font-bold text-[10px]">
                    G
                  </div>
                  <div>
                    <span className="font-medium block text-[#2E2A25]">Google Calendar</span>
                    <span className="text-[10px] text-[#6B655D]">Opens in web browser</span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#A09A90] group-hover:text-[#6B7F6B] transition-colors" />
              </button>

              {/* Apple iCal / Outlook ICS Download */}
              <button
                onClick={() => { handleIcsDownload(); setIsOpen(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#F4F1EC] text-xs text-[#2E2A25] transition-colors text-left group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[#2E2A25]/10 text-[#2E2A25] flex items-center justify-center">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-medium block text-[#2E2A25]">Apple Calendar / iCal</span>
                    <span className="text-[10px] text-[#6B655D]">Downloads .ics file</span>
                  </div>
                </div>
                <Download className="w-3.5 h-3.5 text-[#A09A90] group-hover:text-[#6B7F6B] transition-colors" />
              </button>

              {/* Outlook Web */}
              <button
                onClick={() => { handleOutlookWeb(); setIsOpen(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#F4F1EC] text-xs text-[#2E2A25] transition-colors text-left group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[#0078D4]/10 text-[#0078D4] flex items-center justify-center font-bold text-[10px]">
                    O
                  </div>
                  <div>
                    <span className="font-medium block text-[#2E2A25]">Outlook Web</span>
                    <span className="text-[10px] text-[#6B655D]">Live / Office 365</span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#A09A90] group-hover:text-[#6B7F6B] transition-colors" />
              </button>

              {/* Copy details */}
              <button
                onClick={handleCopyDetails}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#F4F1EC] text-xs text-[#2E2A25] transition-colors text-left border-t border-[#E5E0D8] mt-1 pt-2 group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[#6B7F6B]/10 text-[#6B7F6B] flex items-center justify-center">
                    {copied ? <Check className="w-3.5 h-3.5 text-[#6B7F6B]" /> : <Copy className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <span className="font-medium block text-[#2E2A25]">
                      {copied ? 'Copied to Clipboard!' : 'Copy Session Summary'}
                    </span>
                    <span className="text-[10px] text-[#6B655D]">Text format for messaging</span>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
