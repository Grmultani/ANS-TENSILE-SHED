import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Sun,
  ThermometerSun,
  ShieldCheck,
  Sparkles,
  MapPin,
  Clock,
} from 'lucide-react';
import { COMPANY, FEATURES, PROCESS_STEPS } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import WhatsAppButton from '../components/WhatsAppButton';

const ICON_MAP = {
  Sun,
  ThermometerSun,
  ShieldCheck,
  Sparkles,
};

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | ANS Tensile Shade Company Lahore</title>
        <meta
          name="description"
          content="Learn about ANS Tensile Shade Company in Lahore, Pakistan — stylish, durable, and weather-resistant tensile shade structures."
        />
      </Helmet>

      {/* Page Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-3">
            About Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            {COMPANY.name}
          </h1>
          <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
            {COMPANY.tagline}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden shadow-premium border border-navy/10 bg-navy">
            <img
              src={COMPANY.aboutImage}
              alt="About ANS Tensile Shade Company"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-3">
              Why Tensile Structures
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-5">
              Modern Protection Built to Last
            </h2>
            <p className="text-base text-slatebrand leading-relaxed mb-4">
              At <strong className="text-navy">{COMPANY.name}</strong>, we specialize in designing and installing stylish, durable, and weather-resistant tensile shade structures tailored to Lahore&apos;s intense sun and seasonal rain.
            </p>
            <p className="text-base text-slatebrand leading-relaxed mb-6">
              Whether you need a compact wall-mount shade, a pool parking structure, a wide-span factory area roof, or an architectural sail shade for a swimming pool, we provide clear per-square-foot pricing with fitting included.
            </p>
            <div className="flex flex-wrap items-center gap-6 mb-7 text-sm font-medium text-navy">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                {COMPANY.city}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold" />
                {COMPANY.hours}
              </span>
            </div>
            <WhatsAppButton
              label="Chat With Our Team"
              message="Assalam-o-Alaikum! I would like to learn more about ANS Tensile Shade Company."
            />
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Key Advantages"
            title="What Sets Tensile Shades Apart"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat) => {
              const Icon = ICON_MAP[feat.icon] || ShieldCheck;
              return (
                <div
                  key={feat.id}
                  className="bg-cream rounded-2xl p-6 border border-navy/10"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy text-gold-light flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2">{feat.title}</h3>
                  <p className="text-sm text-slatebrand leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Process"
            title="From Inquiry to Installation"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/5 border border-white/15 p-7"
              >
                <span className="inline-block text-3xl font-heading font-bold text-gold-light mb-3">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
