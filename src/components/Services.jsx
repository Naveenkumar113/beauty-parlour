import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Plus, Check, Sparkles, ArrowRight } from 'lucide-react';
import SafeImage from './SafeImage';
import {
  DAILY_SERVICES,
  BRIDAL_SERVICES,
  formatCurrency,
} from '../data/studioData';

export default function Services({ selectedServiceIds, onToggleEstimateService }) {
  const [activeTab, setActiveTab] = useState('daily');

  const items = activeTab === 'daily' ? DAILY_SERVICES : BRIDAL_SERVICES;

  return (
    <section id="services" className="py-14 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#C87D87]">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Services
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold text-[#1E293B]">
            Daily Care &amp; Bridal Artistry
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            Transparent starting rates, hygienic single-use tools, and personalised sessions
            customisable for your parlour menu.
          </p>
        </motion.div>

        {/* Interactive Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Service Categories"
            className="inline-flex p-1.5 rounded-full bg-[#FFF7F9] border border-[#EED8DC] shadow-xs"
          >
            {[
              { id: 'daily', label: 'Daily Grooming' },
              { id: 'bridal', label: 'Bridal & Events' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[44px] px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#475569] hover:text-[#1E293B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1E293B] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {items.map((service, idx) => {
              const isAdded = selectedServiceIds.includes(service.id);

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col rounded-3xl bg-white border border-[#F0E2E5] shadow-[0_10px_30px_-15px_rgba(30,41,59,0.08)] hover:shadow-[0_20px_40px_-18px_rgba(200,125,135,0.28)] hover:border-[#E3C1C8] transition-shadow overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF0F3]">
                    <SafeImage
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      decoding="async"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/20 via-transparent to-transparent" />

                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-xs font-medium text-[#1E293B] border border-[#F2E4E7]">
                      <Clock className="w-3.5 h-3.5 text-[#C87D87]" />
                      <span>{service.durationLabel}</span>
                    </div>

                    {service.popular && (
                      <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#C87D87] text-white text-[11px] font-semibold tracking-wide shadow-xs">
                        Most Requested
                      </div>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col p-5 sm:p-6">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1E293B] leading-snug">
                      {service.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#475569] leading-relaxed flex-1">
                      {service.desc}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#F4E9EB] flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#64748B] font-medium">
                          Starts at
                        </span>
                        <span className="text-lg font-bold text-[#1E293B]">
                          {formatCurrency(service.price)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleEstimateService(service.id)}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          isAdded
                            ? 'bg-[#FFF7F9] text-[#9A5B64] border border-[#C87D87]'
                            : 'bg-[#1E293B] text-white hover:bg-[#C87D87]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 text-[#C87D87]" />
                            <span>Added ✓</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>Add to Estimate</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {selectedServiceIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex justify-center"
          >
            <a
              href="#estimator"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFF7F9] border border-[#E5C6CC] text-sm font-semibold text-[#1E293B] hover:border-[#C87D87] transition-colors"
            >
              <span>View Package Estimate ({selectedServiceIds.length})</span>
              <ArrowRight className="w-4 h-4 text-[#C87D87]" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
