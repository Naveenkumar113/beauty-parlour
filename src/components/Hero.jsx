import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  Home,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Star,
} from 'lucide-react';
import SafeImage from './SafeImage';
import { DEMO_WHATSAPP_NUMBER } from '../data/studioData';

const TRUST_BADGES = [
  { id: 'hygiene', label: '100% Hygienic Tools', icon: ShieldCheck },
  { id: 'certified', label: 'Certified Bridal Artists', icon: Award },
  { id: 'venue', label: 'Home & Venue Service', icon: Home },
];

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const demoWhatsAppText =
    "[Demo Inquiry] Hi, I'm testing the Bridal & Beauty Demo website. I'd like to enquire about booking an appointment or bridal package.";

  const whatsappUrl = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    demoWhatsAppText
  )}`;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF7F9] via-white to-white pt-4 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24"
    >
      {/* Subtle decorative radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C87D87]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#D4A373]/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
          {/* Mobile-First Image Card: Visible immediately above the fold on 360px-430px mobile */}
          <div className="lg:col-span-6 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              <div className="relative rounded-[24px] sm:rounded-[34px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(200,125,135,0.34)] border border-[#EED8DC] bg-[#FFF7F9]">
                <motion.div style={{ y: imageY, scale: imageScale }} className="will-change-transform">
                  <SafeImage
                    src="/images/hero-bridal.jpg"
                    alt="Softly lit, smiling South Indian bride in a silk saree with natural glow makeup"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-[220px] sm:h-[360px] lg:h-[550px] object-cover object-top"
                  />
                </motion.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1E293B]/35 via-transparent to-transparent"
                />

                <div className="absolute top-3 left-3 sm:top-5 sm:left-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md shadow-xs border border-[#F1E1E4] text-xs font-semibold text-[#1E293B]">
                  <Star className="w-3.5 h-3.5 text-[#D4A373] fill-[#D4A373]" />
                  <span>4.9 ★ Bridal Studio Demo</span>
                </div>

                <div className="hidden sm:flex items-center justify-between gap-4 absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-white/92 backdrop-blur-md border border-[#F1E1E4] shadow-lg">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C87D87]">
                      Anna Nagar / T. Nagar, Chennai
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Customisable hero banner &amp; live WhatsApp booking flow
                    </p>
                  </div>
                  <span className="shrink-0 px-3 py-1.5 rounded-full bg-[#FFF7F9] border border-[#EBCAD1] text-xs font-semibold text-[#1E293B]">
                    Demo Concept
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Left Copy Column */}
          <div className="lg:col-span-6 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Subheading / Location Trust Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EED6DB] shadow-xs mb-3 sm:mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
                <span className="text-xs sm:text-[13px] font-semibold text-[#9A5B64]">
                  Serving Brides &amp; Clients Across Chennai
                </span>
              </div>

              <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-[3.2rem] font-semibold tracking-tight text-[#1E293B] leading-[1.16]">
                Timeless Elegance for{' '}
                <span className="text-[#C87D87] italic font-medium">
                  Every Bride &amp; Everyday Glow
                </span>
              </h1>

              <p className="mt-3 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#475569] leading-relaxed max-w-xl">
                A serene, women-only beauty parlour and bridal artistry showcase—featuring
                calming skin rituals, glossy hair styling, and breathable HD bridal looks.
              </p>

              {/* CTAs (44px+ touch targets) */}
              <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 rounded-full bg-[#1E293B] hover:bg-[#C87D87] text-white text-sm sm:text-base font-semibold shadow-md shadow-[#1E293B]/10 transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Book via WhatsApp</span>
                </a>

                <a
                  href="#estimator"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-white hover:bg-[#FFF7F9] text-[#1E293B] border border-[#E2C8CD] hover:border-[#C87D87] text-sm sm:text-base font-semibold transition-all duration-200"
                >
                  <span>Build Bridal Package</span>
                  <ArrowRight className="w-4 h-4 text-[#C87D87]" />
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 sm:mt-9 pt-5 border-t border-[#EFE1E4] grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {TRUST_BADGES.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={badge.id}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl bg-white/90 border border-[#F2E4E7]"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#FFF7F9] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#C87D87]" />
                      </div>
                      <span className="text-xs sm:text-[13px] font-medium text-[#1E293B] leading-snug">
                        {badge.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
