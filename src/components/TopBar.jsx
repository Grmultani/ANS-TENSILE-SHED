import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export default function TopBar() {
  return (
    <div className="bg-navy text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            {COMPANY.city}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-200">
            <Clock className="w-3.5 h-3.5 text-gold" />
            {COMPANY.hours}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-gold-light transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-gold" />
            {COMPANY.phoneDisplay}
          </a>
          <a
            href={COMPANY.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block text-slate-200 hover:text-gold-light transition-colors"
          >
            Facebook
          </a>
        </div>
      </div>
    </div>
  );
}
