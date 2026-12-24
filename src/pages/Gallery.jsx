import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SHOWCASE_VIDEOS, COMPANY } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import GalleryGrid from '../components/GalleryGrid';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | ANS Tensile Shade Company</title>
        <meta
          name="description"
          content="Explore 12 tensile shade photos across 6 categories: Wall Mount, Pool Parking, Factory Area, Courtyard, Swimming Pool, and Sail Shade."
        />
      </Helmet>

      {/* Page Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-3">
            Project Gallery
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Our Gallery</h1>
          <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
            Filter by category and click any photo to view it larger.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="6 Categories"
            title="Shade Designs &amp; Applications"
            subtitle="Wall Mount, Pool Parking, Factory Area, Courtyard, Swimming Pool, and Sail Shade structures."
          />
          <GalleryGrid showFilters />

          <div className="mt-14 text-center">
            <p className="text-sm text-slatebrand mb-4">
              Like a style? Send us a screenshot on WhatsApp for a free site measurement and quote.
            </p>
            <WhatsAppButton
              label="Discuss a Design on WhatsApp"
              message="Assalam-o-Alaikum! I saw a shade design in your Gallery and would like a quote."
            />
          </div>
        </div>
      </section>

      {/* Real Project Videos Section */}
      <section className="py-16 sm:py-20 bg-white border-t border-gold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Project Videos"
            title="Watch Real Installations"
            subtitle="Explore our video walkthroughs showing steel fabrication, on-site labour work, and completed tensile shades."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SHOWCASE_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                className="group bg-cream rounded-3xl overflow-hidden border border-gold/30 shadow-card hover:shadow-premium transition-all duration-300"
              >
                <div className="relative aspect-video bg-cream overflow-hidden p-2 pb-0">
                  <video
                    src={vid.src}
                    poster={vid.poster || COMPANY.heroImage}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover rounded-2xl shadow-sm"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-gold mb-1">
                      {vid.tag || 'Project Video'}
                    </span>
                    <h3 className="text-base font-bold text-navy leading-snug">{vid.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
