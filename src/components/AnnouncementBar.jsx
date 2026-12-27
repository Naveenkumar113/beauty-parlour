import { Sparkles } from 'lucide-react';
import { ANNOUNCEMENT_TEXT } from '../data/studioData';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#FFF7F9] border-b border-[#EFE1E4] text-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center">
        <Sparkles className="w-3.5 h-3.5 text-[#C87D87] shrink-0 hidden sm:inline" />
        <p className="text-[11px] sm:text-xs font-medium tracking-wide text-[#475569] leading-snug">
          {ANNOUNCEMENT_TEXT}
        </p>
      </div>
    </div>
  );
}
