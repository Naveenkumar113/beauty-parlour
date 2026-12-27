import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import SafeImage from './SafeImage';
import { LOOKBOOK_ITEMS } from '../data/studioData';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'party', label: 'Party' },
  { id: 'hair-skin', label: 'Hair & Skin' },
];

export default function Lookbook() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return LOOKBOOK_ITEMS;
    return LOOKBOOK_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setSelectedIndex(null);
  };

  return (
    <section id="lookbook" className="py-14 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#C87D87]">
            <Sparkles className="w-3.5 h-3.5" />
            Portfolio Showcase
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold text-[#1E293B]">
            The Bridal &amp; Beauty Lookbook
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            Tap any look to inspect skin finish, traditional flower styling, and draping detail
            in the lightbox preview.
          </p>
        </motion.div>

        {/* Touch-friendly Filter Pills (44px+ min height) */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => handleFilterChange(filter.id)}
                className={`relative min-h-[44px] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'bg-[#FFF7F9] text-[#475569] border border-[#EFE1E4] hover:border-[#C87D87] hover:text-[#1E293B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeLookbookFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1E293B]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative text-left rounded-3xl overflow-hidden bg-[#FFF7F9] border border-[#EFE1E4] shadow-xs hover:shadow-[0_20px_40px_-20px_rgba(200,125,135,0.38)] transition-shadow cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C87D87]"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#FFF0F3]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/75 via-[#1E293B]/15 to-transparent opacity-90 sm:opacity-85 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[11px] font-semibold text-[#1E293B]">
                    {item.categoryLabel}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1E293B] opacity-90 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-[#C87D87]" />
                  </span>
                </div>

                <div className="absolute bottom-4 inset-x-4 text-white">
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/85 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 bg-[#1E293B]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl bg-white border border-[#EED8DC] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3.5 right-3.5 z-20 min-w-[44px] min-h-[44px] rounded-full bg-white/95 border border-[#EFE1E4] flex items-center justify-center text-[#1E293B] hover:bg-[#FFF7F9] shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-7 bg-[#FFF0F3] relative aspect-[4/5] max-h-[60vh] md:max-h-[78vh] overflow-hidden">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  loading="eager"
                  decoding="sync"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFF7F9] border border-[#EBCAD1] text-xs font-semibold text-[#C87D87]">
                    {activeItem.categoryLabel}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#1E293B]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#F2E4E7] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#64748B]">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous look"
                      className="min-w-[44px] min-h-[44px] rounded-full border border-[#E2D3D6] flex items-center justify-center text-[#1E293B] hover:bg-[#FFF7F9] cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next look"
                      className="min-w-[44px] min-h-[44px] rounded-full border border-[#E2D3D6] flex items-center justify-center text-[#1E293B] hover:bg-[#FFF7F9] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
