import React from 'react';
import WhatsAppButton from './WhatsAppButton';

export default function PriceCard({ service }) {
  const waMsg = `Assalam-o-Alaikum! I would like to book "${service.name}" at ${service.priceLabel}. Please schedule a free site measurement.`;

  return (
    <div className="bg-white rounded-2xl border border-navy/10 p-6 shadow-card hover:shadow-premium transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-xl font-bold text-navy leading-snug">{service.name}</h3>
          {service.badge && (
            <span className="shrink-0 inline-block px-2.5 py-1 rounded-full bg-cream text-navy text-[11px] font-semibold border border-gold/30">
              {service.badge}
            </span>
          )}
        </div>
        <p className="text-sm text-slatebrand leading-relaxed mb-5">
          {service.shortDesc}
        </p>
      </div>

      <div>
        <div className="rounded-xl bg-cream p-4 mb-4 border border-navy/5">
          <span className="block text-xs uppercase tracking-wider text-slatebrand font-medium">
            Confirmed Rate
          </span>
          <span className="block text-2xl font-bold text-navy font-heading mt-0.5">
            {service.priceLabel}
          </span>
          <span className="block text-xs text-slatebrand mt-1">
            Fitting included &bull; Free site measurement
          </span>
        </div>
        <WhatsAppButton
          label="Order / Ask on WhatsApp"
          size="sm"
          fullWidth
          message={waMsg}
        />
      </div>
    </div>
  );
}
