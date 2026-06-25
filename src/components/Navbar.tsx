import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Calendar, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MemberProfileModal } from './MemberProfileModal';

interface NavbarProps {
  onNavigateToBooking: () => void;
}

export default function Navbar({ onNavigateToBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const { user, openAuthModal } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'classes', href: '#classes' },
    { name: 'instructors', href: '#instructors' },
    { name: 'philosophy', href: '#philosophy' },
    { name: 'schedule', href: '#schedule' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F4F1EC]/90 backdrop-blur-md border-b border-[#E5E0D8]/80 py-4 shadow-[0_4px_20px_rgba(46,42,37,0.03)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-2.5 focus:outline-none">
            <span className="w-8 h-8 rounded-full bg-[#6B7F6B]/15 text-[#6B7F6B] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
              <Sparkles className="w-4 h-4 stroke-[1.5]" />
            </span>
            <span className="font-serif text-2xl tracking-tight text-[#2E2A25] font-light">
              soma <span className="font-sans text-xs uppercase tracking-widest text-[#6B655D] ml-1 font-normal opacity-80">studio</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#6B655D] hover:text-[#2E2A25] text-sm tracking-wide transition-colors duration-300 font-light relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#6B7F6B] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Member Auth Button */}
            {user ? (
              <button
                onClick={() => setIsProfileModalOpen(true)}
                className="flex items-center gap-2 bg-[#FBFAF7] hover:bg-[#F4F1EC] text-[#2E2A25] border border-[#D5CFC5] px-4 py-2 rounded-full text-xs font-medium transition-all shadow-sm"
              >
                <span className="w-5 h-5 rounded-full bg-[#6B7F6B] text-[#FBFAF7] flex items-center justify-center text-[10px] font-bold">
                  {user.name.charAt(0)}
                </span>
                <span className="truncate max-w-[100px]">{user.name.split(' ')[0]}</span>
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('signin')}
                className="flex items-center gap-1.5 text-[#6B655D] hover:text-[#2E2A25] px-3.5 py-2 rounded-full text-xs font-medium transition-colors"
              >
                <UserIcon className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Member Login</span>
              </button>
            )}

            <button
              onClick={onNavigateToBooking}
              className="group flex items-center gap-2 bg-[#6B7F6B] text-[#FBFAF7] hover:bg-[#586A58] px-6 py-2.5 rounded-full text-sm font-normal tracking-wide transition-all duration-400 shadow-[0_2px_10px_rgba(107,127,107,0.2)] hover:shadow-[0_4px_16px_rgba(107,127,107,0.3)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4 stroke-[1.5] transition-transform duration-300 group-hover:rotate-6" />
              <span>book a class</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#2E2A25] rounded-full hover:bg-[#EAE5DC] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="md:hidden bg-[#FBFAF7] border-b border-[#E5E0D8] px-6 py-6 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#2E2A25] text-lg font-serif tracking-wide py-1 border-b border-[#F4F1EC]"
                  >
                    {link.name}
                  </a>
                ))}

                <div className="pt-2 flex flex-col gap-3">
                  {user ? (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setIsProfileModalOpen(true);
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-[#F4F1EC] text-[#2E2A25] py-3 rounded-full text-sm font-medium border border-[#E5E0D8]"
                    >
                      <UserIcon className="w-4 h-4 text-[#6B7F6B]" />
                      <span>{user.name} (Member Profile)</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openAuthModal('signin');
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-[#F4F1EC] text-[#2E2A25] py-3 rounded-full text-sm font-medium border border-[#E5E0D8]"
                    >
                      <UserIcon className="w-4 h-4 text-[#6B7F6B]" />
                      <span>Member Login / Register</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigateToBooking();
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-[#6B7F6B] text-[#FBFAF7] py-3 rounded-full text-base font-normal tracking-wide shadow-md"
                  >
                    <Calendar className="w-4 h-4 stroke-[1.5]" />
                    <span>book a class</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Profile Modal */}
      <MemberProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </>
  );
}

