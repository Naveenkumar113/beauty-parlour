import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  MapPin,
  Store,
  Clock,
  Sparkles,
  MessageCircle,
  RotateCcw,
  Calendar,
  User,
  Sun,
  Moon,
} from 'lucide-react';
import {
  DEMO_WHATSAPP_NUMBER,
  DAILY_SERVICES,
  ESTIMATOR_SERVICES,
  formatCurrency,
  formatDuration,
} from '../data/studioData';

export default function PackageEstimator({
  selectedServiceIds,
  onToggleServiceId,
  onResetServices,
}) {
  const [locationType, setLocationType] = useState('parlour');
  const [clientName, setClientName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [slot, setSlot] = useState('morning');

  const estimatorCatalog = useMemo(() => {
    const coreIds = new Set(ESTIMATOR_SERVICES.map((s) => s.id));
    const extraDaily = DAILY_SERVICES.filter(
      (item) => !coreIds.has(item.id) && selectedServiceIds.includes(item.id)
    ).map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      durationMins: item.durationMins,
      tag: 'Care',
    }));
    return [...ESTIMATOR_SERVICES, ...extraDaily];
  }, [selectedServiceIds]);

  const selectedServices = useMemo(
    () => estimatorCatalog.filter((item) => selectedServiceIds.includes(item.id)),
    [estimatorCatalog, selectedServiceIds]
  );

  const totalCost = useMemo(
    () => selectedServices.reduce((sum, item) => sum + item.price, 0),
    [selectedServices]
  );

  const totalDurationMins = useMemo(
    () => selectedServices.reduce((sum, item) => sum + item.durationMins, 0),
    [selectedServices]
  );

  const handleSendWhatsApp = () => {
    const locationLabel =
      locationType === 'parlour'
        ? 'At Parlour (Anna Nagar / T. Nagar, Chennai Demo)'
        : 'Venue / Home Service (Travel applies)';
    const slotLabel =
      slot === 'morning' ? 'Morning (Muhurtham)' : 'Evening (Reception / Party)';
    const datePart = preferredDate || 'Flexible Date';
    const servicesText =
      selectedServices.length > 0
        ? selectedServices
            .map((s) => `${s.name} (${formatCurrency(s.price)})`)
            .join(', ')
        : 'General Studio Consultation';

    const nameSuffix = clientName.trim() ? ` | Client: ${clientName.trim()}` : '';
    const estimateSuffix =
      selectedServices.length > 0
        ? ` | Approx. Total: ${formatCurrency(totalCost)} (${formatDuration(
            totalDurationMins
          )})`
        : '';

    const message = `[Demo Inquiry] Hi, I'm testing the Bridal & Beauty Demo website. Selected Services: ${servicesText} | Location: ${locationLabel} | Preferred Date/Slot: ${datePart} (${slotLabel})${nameSuffix}${estimateSuffix}`;

    const url = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="estimator" className="py-14 sm:py-24 bg-[#FFF7F9]">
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
            Interactive Package Estimator
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold text-[#1E293B]">
            Build Your Bridal &amp; Event Quote
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            Check the services you need, pick parlour or venue service, and preview the live
            WhatsApp booking message ready to send to your studio.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left Configuration Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Services Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-white border border-[#EFE1E4] p-5 sm:p-7 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-xl font-semibold text-[#1E293B]">
                  1. Select Services &amp; Add-ons
                </h3>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={onResetServices}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-semibold text-[#9A5B64] hover:text-[#1E293B] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {estimatorCatalog.map((service) => {
                  const checked = selectedServiceIds.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => onToggleServiceId(service.id)}
                      className={`min-h-[68px] text-left p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                        checked
                          ? 'bg-[#FFF7F9] border-[#C87D87] shadow-xs'
                          : 'bg-white border-[#EFE1E4] hover:border-[#DEC0C6]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          checked
                            ? 'bg-[#C87D87] border-[#C87D87] text-white'
                            : 'bg-white border-[#CBD5E1] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A5B64]">
                            {service.tag}
                          </span>
                          <span className="text-xs text-[#64748B]">
                            {formatDuration(service.durationMins)}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#1E293B] leading-snug">
                          {service.name}
                        </p>
                        <p className="mt-1 text-sm font-bold text-[#C87D87]">
                          {formatCurrency(service.price)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Step 2: Location Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-white border border-[#EFE1E4] p-5 sm:p-7 shadow-xs"
            >
              <h3 className="font-display text-xl font-semibold text-[#1E293B] mb-4">
                2. Service Location
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setLocationType('parlour')}
                  className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                    locationType === 'parlour'
                      ? 'bg-[#FFF7F9] border-[#C87D87] shadow-xs'
                      : 'bg-white border-[#EFE1E4] hover:border-[#DEC0C6]'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF7F9] border border-[#EED8DC] flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5 text-[#C87D87]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E293B]">At Parlour</p>
                    <p className="text-xs text-[#64748B]">Chennai Demo Studio</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLocationType('venue')}
                  className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                    locationType === 'venue'
                      ? 'bg-[#FFF7F9] border-[#C87D87] shadow-xs'
                      : 'bg-white border-[#EFE1E4] hover:border-[#DEC0C6]'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF7F9] border border-[#EED8DC] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#C87D87]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E293B]">
                      Venue / Home Service
                    </p>
                    <p className="text-xs text-[#64748B]">Mandapam or Residence</p>
                  </div>
                </button>
              </div>

              {locationType === 'venue' && (
                <div className="mt-3.5 p-3.5 rounded-2xl bg-[#FFF7F9] border border-[#EED6DB] text-xs sm:text-[13px] text-[#7A3E48] flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C87D87] shrink-0 mt-0.5" />
                  <span>
                    Outstation or Chennai venue travel allowance applies based on distance
                    and early-morning slot timing.
                  </span>
                </div>
              )}
            </motion.div>

            {/* Step 3: Event Details */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-white border border-[#EFE1E4] p-5 sm:p-7 shadow-xs"
            >
              <h3 className="font-display text-xl font-semibold text-[#1E293B] mb-4">
                3. Preferred Date &amp; Slot
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-xs font-semibold text-[#475569] mb-1.5"
                  >
                    Client / Studio Owner Name (Optional)
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g., Divya K."
                      className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-[#E2D3D6] bg-white text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C87D87]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="preferred-date"
                    className="block text-xs font-semibold text-[#475569] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="preferred-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-[#E2D3D6] bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#C87D87]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <span className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Preferred Slot
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSlot('morning')}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      slot === 'morning'
                        ? 'bg-[#1E293B] text-white border-[#1E293B]'
                        : 'bg-white text-[#475569] border-[#E2D3D6] hover:border-[#C87D87]'
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                    <span>Morning (Muhurtham)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSlot('evening')}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      slot === 'evening'
                        ? 'bg-[#1E293B] text-white border-[#1E293B]'
                        : 'bg-white text-[#475569] border-[#E2D3D6] hover:border-[#C87D87]'
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                    <span>Evening (Reception / Party)</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Live Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-white border border-[#EBCAD1] p-6 sm:p-8 shadow-[0_24px_60px_-25px_rgba(200,125,135,0.3)]"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold text-[#1E293B]">
                  Live Package Summary
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#FFF7F9] border border-[#EBCAD1] text-xs font-semibold text-[#9A5B64]">
                  {selectedServices.length} selected
                </span>
              </div>

              <div className="mt-5">
                {selectedServices.length === 0 ? (
                  <div className="p-5 rounded-2xl bg-[#FFF7F9] border border-dashed border-[#E2C8CD] text-xs sm:text-sm text-[#64748B] text-center">
                    Select one or more services on the left to calculate your approximate
                    package cost and duration.
                  </div>
                ) : (
                  <ul className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {selectedServices.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 text-sm py-1.5 border-b border-[#F7EDF0] last:border-b-0"
                      >
                        <span className="text-[#334155] font-medium truncate">
                          {item.name}
                        </span>
                        <span className="text-[#1E293B] font-semibold shrink-0">
                          {formatCurrency(item.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-[#F0E2E5] space-y-3">
                <div className="flex items-center justify-between text-sm text-[#475569]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#C87D87]" />
                    Estimated Duration
                  </span>
                  <span className="font-semibold text-[#1E293B]">
                    {selectedServices.length > 0
                      ? formatDuration(totalDurationMins)
                      : '—'}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#F0E2E5] flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-[#1E293B]">
                    Approx. Total Cost
                  </span>
                  <div className="text-right">
                    <span className="font-display text-3xl font-bold text-[#1E293B]">
                      {formatCurrency(totalCost)}
                    </span>
                    {locationType === 'venue' && (
                      <span className="block text-[11px] text-[#9A5B64] font-medium mt-0.5">
                        + Venue travel quoted by distance
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="mt-6 w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1E293B] hover:bg-[#C87D87] text-white text-sm sm:text-base font-semibold shadow-md transition-colors duration-200 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Quote on WhatsApp</span>
              </button>

              <p className="mt-3 text-[11px] text-center text-[#64748B]">
                Opens a pre-filled <code className="text-[#9A5B64]">[Demo Inquiry]</code>{' '}
                message so studio owners can preview the real customer lead flow.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
