import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/siteData';

export default function GalleryGrid({ limit, showFilters = true }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-navy text-white shadow-md'
                    : 'bg-white text-slatebrand border border-navy/15 hover:border-navy hover:text-navy'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayed.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxItem(item)}
            className="group relative rounded-2xl overflow-hidden bg-navy shadow-card hover:shadow-premium transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 scale-90 group-hover:scale-100">
              <ZoomIn className="w-4 h-4" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <span className="inline-block text-[11px] uppercase tracking-wider font-semibold text-gold-light mb-1">
                {item.category}
              </span>
              <p className="text-sm font-semibold text-white">{item.title}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="relative max-w-4xl w-full bg-navy rounded-2xl overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-gold hover:text-navy flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-6 py-4 flex items-center justify-between gap-4 text-white">
              <div>
                <span className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                  {lightboxItem.category}
                </span>
                <h4 className="text-lg font-bold">{lightboxItem.title}</h4>
              </div>
              <span className="text-xs text-slate-300">ANS Tensile Shade Company</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
