import { useState, FormEvent } from 'react';
import { Sparkles, MapPin, Phone, Mail, Clock, Instagram, Heart, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#F4F1EC] pt-20 pb-12 border-t border-[#E5E0D8] text-[#2E2A25]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#E5E0D8]">
          {/* Col 1: Studio Brand & Quote (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#6B7F6B]/15 text-[#6B7F6B] flex items-center justify-center">
                <Sparkles className="w-4 h-4 stroke-[1.25]" />
              </span>
              <span className="font-serif text-2xl tracking-tight text-[#2E2A25] font-light">
                soma <span className="font-sans text-xs uppercase tracking-widest text-[#6B655D] ml-1">studio</span>
              </span>
            </a>

            <p className="text-[#6B655D] text-sm font-light leading-relaxed max-w-sm">
              A daily movement & somatic sanctuary in San Francisco. Dedicated to deliberate breathing, restorative stillness, and gentle community practice.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-3">
                monthly journal & updates
              </span>

              {subscribed ? (
                <div className="text-xs text-[#6B7F6B] font-medium bg-[#6B7F6B]/10 p-3 rounded-xl border border-[#6B7F6B]/20">
                  Thank you for subscribing. Soft reflections delivered once a month.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    placeholder="enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-transparent border-b border-[#E5E0D8] focus:border-[#6B7F6B] px-1 py-2 text-xs text-[#2E2A25] outline-none w-full placeholder:text-[#A09A90] font-light transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-[#6B7F6B] hover:bg-[#586A58] text-[#FBFAF7] px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all shrink-0 flex items-center gap-1"
                  >
                    <span>join</span>
                    <ArrowRight className="w-3 h-3 stroke-[1.25]" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 2: Studio Location & Hours (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-4">
              sanctuary location
            </span>

            <div className="space-y-3 text-xs text-[#6B655D] font-light">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#6B7F6B] stroke-[1.25] shrink-0 mt-0.5" />
                <span>428 Lotus Way, Hayes Valley<br />San Francisco, CA 94102</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#6B7F6B] stroke-[1.25] shrink-0" />
                <span>(415) 892-3014</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#6B7F6B] stroke-[1.25] shrink-0" />
                <span>hello@somayogastudio.com</span>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <Clock className="w-4 h-4 text-[#6B7F6B] stroke-[1.25] shrink-0 mt-0.5" />
                <div>
                  <p>Monday – Friday: 06:30 AM – 08:30 PM</p>
                  <p>Saturday – Sunday: 07:30 AM – 06:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Quick Links & Social (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#6B7F6B] font-medium block mb-4">
              explore
            </span>

            <ul className="space-y-2 text-xs text-[#6B655D] font-light">
              <li><a href="#classes" className="hover:text-[#2E2A25] transition-colors">Class Types & Benefits</a></li>
              <li><a href="#instructors" className="hover:text-[#2E2A25] transition-colors">Meet Our Teachers</a></li>
              <li><a href="#philosophy" className="hover:text-[#2E2A25] transition-colors">The Soma Philosophy</a></li>
              <li><a href="#schedule" className="hover:text-[#2E2A25] transition-colors">Book a Class Session</a></li>
            </ul>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#FBFAF7] border border-[#E5E0D8] text-[#6B7F6B] flex items-center justify-center hover:bg-[#6B7F6B] hover:text-[#FBFAF7] hover:border-[#6B7F6B] transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 stroke-[1.25]" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#FBFAF7] border border-[#E5E0D8] text-[#6B7F6B] flex items-center justify-center hover:bg-[#6B7F6B] hover:text-[#FBFAF7] hover:border-[#6B7F6B] transition-all"
                aria-label="Community"
              >
                <Heart className="w-4 h-4 stroke-[1.25]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A09A90] font-light gap-4">
          <p>© {new Date().getFullYear()} Soma Yoga Studio LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#2E2A25] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#2E2A25] transition-colors">Studio Guidelines</a>
            <a href="#" className="hover:text-[#2E2A25] transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
