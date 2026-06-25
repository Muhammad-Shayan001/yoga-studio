import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Calendar, CheckCircle, LogOut, Ticket, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AddToCalendar } from './AddToCalendar';

interface MemberProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MemberProfileModal({ isOpen, onClose }: MemberProfileModalProps) {
  const { user, userBookings, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'bookings' | 'membership'>('bookings');

  if (!isOpen || !user) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2E2A25]/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl bg-[#FBFAF7] rounded-3xl border border-[#D5CFC5] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#E5E0D8] bg-[#F4F1EC]/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#6B7F6B] text-[#FBFAF7] flex items-center justify-center font-serif text-lg font-light shadow-sm">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-serif text-lg text-[#2E2A25] font-normal leading-tight">
                  {user.name}
                </h3>
                <p className="text-xs text-[#6B655D] font-light">
                  {user.email} · <span className="text-[#6B7F6B] font-medium">{user.membershipTier}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => { logout(); onClose(); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-[#8C5329] hover:bg-[#8C5329]/10 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5 stroke-[1.5]" />
                <span>Sign Out</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-[#6B655D] hover:text-[#2E2A25] hover:bg-[#EAE5DC] transition-colors"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="flex border-b border-[#E5E0D8] px-6 bg-[#FBFAF7]">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`py-3 text-xs font-medium border-b-2 mr-6 transition-colors flex items-center gap-2 ${
                activeTab === 'bookings'
                  ? 'border-[#6B7F6B] text-[#6B7F6B]'
                  : 'border-transparent text-[#6B655D] hover:text-[#2E2A25]'
              }`}
            >
              <Calendar className="w-4 h-4 stroke-[1.5]" />
              <span>Upcoming Reservations ({userBookings.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('membership')}
              className={`py-3 text-xs font-medium border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'membership'
                  ? 'border-[#6B7F6B] text-[#6B7F6B]'
                  : 'border-transparent text-[#6B655D] hover:text-[#2E2A25]'
              }`}
            >
              <Ticket className="w-4 h-4 stroke-[1.5]" />
              <span>Pass & Benefits</span>
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            {activeTab === 'bookings' ? (
              userBookings.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-10 h-10 text-[#A09A90] mx-auto mb-3 stroke-[1.25]" />
                  <p className="text-sm text-[#2E2A25] font-serif">No active class reservations</p>
                  <p className="text-xs text-[#6B655D] font-light mt-1">
                    Choose a session from the practice calendar below to reserve your mat space.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userBookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-2xl bg-[#F4F1EC] border border-[#E5E0D8] space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#6B7F6B] font-medium block">
                            Confirmed Space
                          </span>
                          <h4 className="font-serif text-base text-[#2E2A25] font-normal">
                            {b.className}
                          </h4>
                          <p className="text-xs text-[#6B655D] font-light">
                            {b.date} at {b.time} · Guide: {b.instructorName}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-[#6B7F6B]/10 text-[#6B7F6B] font-medium">
                          <CheckCircle className="w-3 h-3" />
                          <span>Reserved</span>
                        </span>
                      </div>

                      {/* Add to Calendar inline action */}
                      <div className="pt-2 border-t border-[#E5E0D8]/80 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] text-[#6B655D] font-light">
                          Room: {b.room}
                        </span>
                        <AddToCalendar
                          className={b.className}
                          date={b.date}
                          time={b.time}
                          instructorName={b.instructorName}
                          room={b.room}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#6B7F6B] to-[#586A58] text-[#FBFAF7] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#FBFAF7]/80 font-light">
                      Active Pass
                    </span>
                    <Heart className="w-4 h-4 text-[#E2C08D]" />
                  </div>
                  <h4 className="font-serif text-2xl font-light">
                    {user.membershipTier}
                  </h4>
                  <div className="flex justify-between items-center text-xs text-[#FBFAF7]/90 font-light pt-2 border-t border-white/20">
                    <span>Member since: {user.joinedDate}</span>
                    <span>Status: Active</span>
                  </div>
                </div>

                <div className="bg-[#F4F1EC] p-4 rounded-2xl border border-[#E5E0D8] space-y-2 text-xs text-[#6B655D] font-light">
                  <p className="font-medium text-[#2E2A25]">Member Perks Included:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Complimentary mat rental & organic tea lounge access</li>
                    <li>Priority waitlist notifications for full sessions</li>
                    <li>15% discount on sound baths and weekend retreats</li>
                    <li>Unlimited guest pass (1/month)</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
