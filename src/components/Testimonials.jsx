import { motion } from 'framer-motion';
import { Star, Quote, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-14 sm:py-24 bg-[#FFF7F9]">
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
            Client Reviews
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold text-[#1E293B]">
            Trusted by Brides &amp; Regulars
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            Sample client testimonials showcasing social proof across bridal artistry,
            skincare, and studio hygiene.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review, idx) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-white border border-[#EFE1E4] p-6 sm:p-7 shadow-[0_12px_32px_-18px_rgba(30,41,59,0.1)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 text-[#D4A373] fill-[#D4A373]"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#E8CDD2]" />
                </div>

                <p className="mt-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F4E9EB]">
                <p className="font-display text-base font-semibold text-[#1E293B]">
                  {review.name}
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">{review.location}</p>
                <span className="inline-block mt-2 px-2.5 py-1 rounded-full bg-[#FFF7F9] border border-[#EFE1E4] text-[11px] font-medium text-[#9A5B64]">
                  {review.service}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
