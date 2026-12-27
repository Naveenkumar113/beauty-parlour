import { MessageCircle, Sparkles } from 'lucide-react';
import { DEMO_WHATSAPP_NUMBER } from '../data/studioData';

export default function MobileBottomBar() {
  const quickMsg =
    "[Demo Inquiry] Hi, I'm testing the Bridal & Beauty Demo website. I'd like to book an appointment.";
  const whatsappUrl = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    quickMsg
  )}`;

  return (
    <div
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EFE1E4] px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(30,41,59,0.12)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#1E293B] text-white text-xs font-semibold shadow-xs"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Book Now</span>
        </a>

        <a
          href="#estimator"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#FFF7F9] border border-[#E5C6CC] text-[#1E293B] text-xs font-semibold"
        >
          <Sparkles className="w-4 h-4 text-[#C87D87]" />
          <span>Build Package</span>
        </a>
      </div>
    </div>
  );
}
