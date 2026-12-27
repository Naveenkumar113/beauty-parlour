import { Sparkles, MapPin, Clock, Phone, MessageCircle, Instagram } from 'lucide-react';
import { DEMO_WHATSAPP_NUMBER, DEMO_PHONE_DISPLAY } from '../data/studioData';

export default function Footer() {
  const demoMsg =
    "[Demo Inquiry] Hi, I'm testing the Bridal & Beauty Demo website. I'd like to discuss customising this template for my studio.";

  const whatsappUrl = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    demoMsg
  )}`;

  return (
    <footer className="bg-white border-t border-[#EFE1E4] pt-14 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#F3E7EA]">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFF7F9] to-[#F7DCE2] border border-[#EBCAD1] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#C87D87]" />
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#1E293B]">
                  Bridal &amp; Beauty Demo
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#9A5B64] font-medium">
                  Chennai Studio Concept
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#475569] leading-relaxed max-w-sm">
              A reusable, mobile-first demo template crafted for ladies beauty parlours,
              skin clinics, and bridal makeup artists across Chennai.
            </p>
          </div>

          {/* Demo Location & Hours */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display text-lg font-semibold text-[#1E293B]">
              Demo Location &amp; Hours
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#475569]">
              <MapPin className="w-4 h-4 text-[#C87D87] shrink-0 mt-1" />
              <span>Main Road, Anna Nagar / T. Nagar, Chennai (Demo Concept)</span>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#9A5B64] mb-1.5">
                Working Hours
              </h4>
              <div className="flex items-start gap-2.5 text-sm text-[#475569]">
                <Clock className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <div>
                  <p>Tue – Sun: 9:30 AM – 8:00 PM</p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Bridal Venue Bookings: From 3:30 AM (Prior Appointment)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call, WhatsApp & Social */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[#1E293B]">
              Direct Booking Demo
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#475569]">
              {DEMO_PHONE_DISPLAY}
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`tel:+${DEMO_WHATSAPP_NUMBER}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFF7F9] border border-[#E5C6CC] hover:border-[#C87D87] text-xs sm:text-sm font-semibold text-[#1E293B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C87D87]" />
                <span>Call Studio</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1E293B] hover:bg-[#C87D87] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Now</span>
              </a>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#9A5B64] hover:text-[#1E293B] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#C87D87]" />
              <span>@yourstudiolookbook</span>
            </a>
          </div>
        </div>

        {/* Attribution */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B] text-center sm:text-left">
          <p>© 2026 Bridal &amp; Beauty Demo. Universal Studio Showcase.</p>
          <p>
            <a
              href="https://naveenkumars.work"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#9A5B64] hover:text-[#C87D87] transition-colors"
            >
              Concept Demo Designed by Naveen Graphics (naveenkumars.work) | Ready to deploy for your studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
