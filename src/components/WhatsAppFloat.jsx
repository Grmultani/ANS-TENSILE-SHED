import React from 'react';
import { buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppButton';

export default function WhatsAppFloat() {
  const href = buildWhatsAppUrl(
    'Assalam-o-Alaikum! I visited the ANS Tensile Shade Company website and would like a free site measurement.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center group">
      <span className="mr-3 hidden sm:inline-block rounded-lg bg-navy text-white text-xs font-medium px-3 py-1.5 shadow-lg opacity-0 translate-x-2 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap">
        Chat on WhatsApp
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ANS Tensile Shade Company on WhatsApp"
        className="whatsapp-pulse flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl hover:bg-whatsapp-dark transition-transform duration-200 hover:scale-105"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
