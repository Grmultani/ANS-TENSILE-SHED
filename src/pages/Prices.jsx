import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY, SERVICES } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import PriceCard from '../components/PriceCard';
import PriceCalculator from '../components/PriceCalculator';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Prices() {
  return (
    <>
      <Helmet>
        <title>Prices &amp; Calculator | ANS Tensile Shade Company</title>
        <meta
          name="description"
          content="Confirmed PKR per square foot rates for all 9 tensile shade options in Lahore, fitting included, plus an instant online price calculator."
        />
      </Helmet>

      {/* Page Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-3">
            Transparent Pricing
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            Prices &amp; Calculator
          </h1>
          <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
            {COMPANY.priceNote}
          </p>
        </div>
      </section>

      {/* Price Cards Grid */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Confirmed Rates"
            title="All 9 Shade &amp; Material Rates"
            subtitle="Every rate is quoted in PKR per square foot."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <PriceCard key={service.id} service={service} />
            ))}
          </div>

          {/* Note banner */}
          <div className="mt-10 rounded-2xl bg-navy text-white px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm sm:text-base font-medium text-center sm:text-left">
              <strong className="text-gold-light">Note:</strong> {COMPANY.priceNote}
            </p>
            <WhatsAppButton
              label="Book Free Measurement"
              size="sm"
              message="Assalam-o-Alaikum! I would like to book a free site measurement for a final quote."
            />
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Calculate Now"
            title="Estimate Your Total Cost"
            subtitle="For shades with two designs (range rates), the calculator displays both ends of the estimated total."
          />
          <PriceCalculator />
        </div>
      </section>
    </>
  );
}
