import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY, SERVICES } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services | ANS Tensile Shade Company Lahore</title>
        <meta
          name="description"
          content="All 9 tensile shade services in Lahore: Premium Tensile Shade, Factory Area, Wall Mount, Pool Parking, Sail Shade, D Shade, Canopy, Swimming Pool Shade, and Tensile Sheet material."
        />
      </Helmet>

      {/* Page Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-3">
            9 Shade Solutions
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Our Services</h1>
          <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
            Weather-resistant tensile shade structures crafted for homes, parking areas, factories, and pools in {COMPANY.city}.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Confirmed Rates"
            title="Complete Range of Tensile Shades"
            subtitle={COMPANY.priceNote}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} detailed />
            ))}
          </div>

          <div className="mt-14 bg-white rounded-3xl border border-navy/10 shadow-card p-8 text-center">
            <h3 className="text-2xl font-bold text-navy mb-2">
              Need Help Choosing the Right Shade?
            </h3>
            <p className="text-sm text-slatebrand max-w-xl mx-auto mb-6">
              Send us a photo of your site on WhatsApp and we will recommend the best design and arrange a free measurement visit.
            </p>
            <WhatsAppButton
              label="Ask on WhatsApp"
              size="md"
              message="Assalam-o-Alaikum! Please help me choose the right tensile shade for my site."
            />
          </div>
        </div>
      </section>
    </>
  );
}
