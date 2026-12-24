import React, { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';
import WhatsAppButton from './WhatsAppButton';

function formatPkr(amount) {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

export default function PriceCalculator() {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const [lengthFt, setLengthFt] = useState('20');
  const [widthFt, setWidthFt] = useState('15');

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedId) || SERVICES[0],
    [selectedId]
  );

  const lengthNum = Math.max(0, parseFloat(lengthFt) || 0);
  const widthNum = Math.max(0, parseFloat(widthFt) || 0);
  const areaSqFt = lengthNum * widthNum;
  const minTotal = areaSqFt * selectedService.priceMin;
  const maxTotal = areaSqFt * selectedService.priceMax;
  const isRange = selectedService.priceMin !== selectedService.priceMax;

  const estimateText =
    areaSqFt > 0
      ? isRange
        ? `${formatPkr(minTotal)} – ${formatPkr(maxTotal)}`
        : formatPkr(minTotal)
      : 'PKR 0';

  const whatsappMessage = `Assalam-o-Alaikum! I used your Price Calculator:\n• Shade Type: ${selectedService.name} (${selectedService.priceLabel})\n• Size: ${lengthNum} ft × ${widthNum} ft\n• Area: ${areaSqFt.toLocaleString('en-PK')} sq ft\n• Estimated Total: ${estimateText}\n\nPlease confirm availability and arrange a free site measurement.`;

  return (
    <div className="bg-white rounded-3xl border border-navy/10 shadow-premium overflow-hidden">
      <div className="bg-navy text-white px-6 sm:px-8 py-6 flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-white/10 border border-gold/40 flex items-center justify-center shrink-0">
          <Calculator className="w-5 h-5 text-gold-light" />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">Shade Price Calculator</h3>
          <p className="text-xs sm:text-sm text-slate-200">
            Instant estimate per square foot — fitting included
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
        {/* Inputs */}
        <div className="lg:col-span-3 space-y-5">
          <div>
            <label
              htmlFor="calc-shade-type"
              className="block text-sm font-semibold text-navy mb-2"
            >
              Select Shade Type
            </label>
            <select
              id="calc-shade-type"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full rounded-xl border border-navy/20 bg-cream/50 px-4 py-3 text-sm font-medium text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.priceLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="calc-length"
                className="block text-sm font-semibold text-navy mb-2"
              >
                Length (feet)
              </label>
              <input
                id="calc-length"
                type="number"
                min="0"
                step="any"
                value={lengthFt}
                onChange={(e) => setLengthFt(e.target.value)}
                placeholder="e.g. 20"
                className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
              />
            </div>
            <div>
              <label
                htmlFor="calc-width"
                className="block text-sm font-semibold text-navy mb-2"
              >
                Width (feet)
              </label>
              <input
                id="calc-width"
                type="number"
                min="0"
                step="any"
                value={widthFt}
                onChange={(e) => setWidthFt(e.target.value)}
                placeholder="e.g. 15"
                className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
              />
            </div>
          </div>

          <p className="text-xs text-slatebrand">
            {COMPANY.priceNote}
          </p>
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-2 rounded-2xl bg-cream border border-gold/30 p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slatebrand">Rate</span>
              <span className="font-semibold text-navy">{selectedService.priceLabel}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slatebrand">Calculated Area</span>
              <span className="font-semibold text-navy">
                {areaSqFt.toLocaleString('en-PK')} sq ft
              </span>
            </div>
            <div className="pt-3 border-t border-navy/10">
              <span className="block text-xs uppercase tracking-wider text-slatebrand font-semibold">
                {isRange ? 'Estimated Total Range' : 'Estimated Total'}
              </span>
              <span className="block text-2xl sm:text-3xl font-bold text-navy font-heading mt-1">
                {estimateText}
              </span>
            </div>
          </div>

          <WhatsAppButton
            label="Send estimate on WhatsApp"
            size="md"
            fullWidth
            message={whatsappMessage}
          />
        </div>
      </div>
    </div>
  );
}
