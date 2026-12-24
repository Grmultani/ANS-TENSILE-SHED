import React from 'react';
import WhatsAppButton from './WhatsAppButton';

export default function ServiceCard({ service, detailed = false }) {
  const waMsg = `Assalam-o-Alaikum! I am interested in "${service.name}" (${service.priceLabel}). Please share more details and arrange a free site measurement.`;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-navy/10 shadow-card hover:shadow-premium transition-all duration-300 flex flex-col h-full">
      <div className="relative h-56 overflow-hidden bg-navy">
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent" />
        {service.badge && (
          <span className="absolute top-3 left-3 inline-block px-3 py-1 rounded-full bg-white/95 text-navy text-xs font-semibold shadow-sm">
            {service.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 inline-block px-3 py-1 rounded-lg bg-navy/90 border border-gold/40 text-white text-xs font-semibold">
          {service.priceLabel}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-navy mb-2">{service.name}</h3>
        <p className="text-sm text-slatebrand leading-relaxed flex-1">
          {detailed ? service.description : service.shortDesc}
        </p>

        <div className="mt-5 pt-4 border-t border-navy/10 flex items-center justify-between gap-3">
          <div className="text-xs text-slatebrand">
            <span className="block font-bold text-navy text-sm">{service.priceLabel}</span>
            Fitting included
          </div>
          <WhatsAppButton label="Inquire" size="sm" message={waMsg} />
        </div>
      </div>
    </div>
  );
}
