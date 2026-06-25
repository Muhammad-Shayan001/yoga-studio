import { useState } from 'react';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClassGrid from './components/ClassGrid';
import InstructorSection from './components/InstructorSection';
import PhilosophySection from './components/PhilosophySection';
import BookingCalendar from './components/BookingCalendar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [preSelectedClassTypeId, setPreSelectedClassTypeId] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectClassFromGrid = (classTypeId: string) => {
    setPreSelectedClassTypeId(classTypeId);
    scrollToSection('schedule');
  };

  return (
    <AuthProvider>
      <SmoothScroll>
        <div className="min-h-screen bg-[#F4F1EC] text-[#2E2A25] font-sans selection:bg-[#6B7F6B]/20 selection:text-[#2E2A25]">
          {/* Sticky Soft Navbar */}
          <Navbar onNavigateToBooking={() => scrollToSection('schedule')} />

          {/* Hero Section */}
          <Hero
            onBookClick={() => scrollToSection('schedule')}
            onExploreClick={() => scrollToSection('classes')}
          />

          {/* Class Types Grid */}
          <ClassGrid onSelectClassForBooking={handleSelectClassFromGrid} />

          {/* Instructor Bios */}
          <InstructorSection />

          {/* About / Philosophy Section */}
          <PhilosophySection />

          {/* Embedded Booking Calendar */}
          <BookingCalendar preSelectedClassTypeId={preSelectedClassTypeId} />

          {/* Footer */}
          <Footer />

          {/* Member Login / Sign Up Modal */}
          <AuthModal />
        </div>
      </SmoothScroll>
    </AuthProvider>
  );
}

