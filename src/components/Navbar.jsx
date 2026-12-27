import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Menu, X, CalendarHeart } from 'lucide-react';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#estimator', label: 'Estimator' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#reviews', label: 'Reviews' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/88 border-b border-[#F2E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 min-h-[44px] group focus:outline-none"
            aria-label="Bridal & Beauty Demo Home"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFF7F9] to-[#F7DCE2] border border-[#EBCAD1] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-[#C87D87]" />
            </div>
            <div className="leading-tight">
              <span className="font-display text-base sm:text-xl font-semibold tracking-tight text-[#1E293B] block">
                Bridal &amp; Beauty Demo
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#9A5B64] font-medium block">
                Chennai Studio Concept
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#334155] hover:text-[#C87D87] transition-colors relative after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C87D87] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <a
              href="#estimator"
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1E293B] hover:bg-[#C87D87] text-white text-sm font-semibold shadow-sm transition-colors duration-200"
            >
              <CalendarHeart className="w-4 h-4" />
              <span>Book Appointment</span>
            </a>

            {/* Mobile Hamburger (44x44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[#E6CFD4] bg-white text-[#1E293B] hover:bg-[#FFF7F9] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-[#F2E4E7] bg-white/95 backdrop-blur-md"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-medium text-[#1E293B] hover:bg-[#FFF7F9] hover:text-[#C87D87] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#estimator"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-3 rounded-full bg-[#1E293B] text-white text-sm font-semibold shadow-sm"
              >
                <CalendarHeart className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
