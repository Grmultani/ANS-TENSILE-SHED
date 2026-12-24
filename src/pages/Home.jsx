import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Sun,
  ThermometerSun,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Phone,
  PlayCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  COMPANY,
  FEATURES,
  SERVICES,
  PROCESS_STEPS,
  FAQS,
} from '../data/siteData';
import WhatsAppButton from '../components/WhatsAppButton';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import PriceCalculator from '../components/PriceCalculator';

const ICON_MAP = {
  Sun,
  ThermometerSun,
  ShieldCheck,
  Sparkles,
};

const REAL_MOSAIC = [
  { image: '/images/gallery/shade-01.jpg', label: 'Courtyard Shade' },
  { image: '/images/gallery/shade-04.jpg', label: 'Swimming Pool Shade' },
  { image: '/images/gallery/shade-02.jpg', label: 'Driveway Canopy' },
  { image: '/images/gallery/shade-26.jpg', label: 'Car Parking Canopy' },
];

export default function Home() {
  const featuredServices = SERVICES.filter((s) => s.featuredHome).slice(0, 6);

  return (
    <>
      <Helmet>
        <title>ANS Tensile Shade Company | Architectural Shade Structures in Lahore</title>
        <meta
          name="description"
          content="Stylish, durable & weather-resistant tensile shade structures in Lahore, Pakistan. Starting from PKR 500/sq ft, fitting included. Call +92 302 9674064."
        />
      </Helmet>

      {/* Clean Trust-Building Hero with Multi-Photo Collage */}
      <section className="relative bg-white border-b border-gold/25 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-[0.16em] mb-5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {COMPANY.city} &bull; {COMPANY.hours}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-slate-900"
              >
                Premium Tensile Shades,{' '}
                <span className="text-emerald-600">Built Real</span>{' '}
                for Lahore
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed"
              >
                Stylish, durable &amp; weather-resistant shade structures installed by our own team — transparent PKR/sq ft pricing with fitting included.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <WhatsAppButton
                  label="Get Free Measurement"
                  size="lg"
                  message="Assalam-o-Alaikum! I would like to book a free site measurement and quote in Lahore."
                />
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border-2 border-sky-600 text-sky-700 hover:bg-sky-50 font-bold text-base transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  {COMPANY.phoneDisplay}
                </a>
              </motion.div>
            </div>

            {/* Right Trust Collage — 4 Real Photos in One Look */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-4"
            >
              {[
                { img: '/images/gallery/shade-01.jpg', label: 'Courtyard Shade' },
                { img: '/images/gallery/shade-04.jpg', label: 'Swimming Pool Shade' },
                { img: '/images/gallery/shade-02.jpg', label: 'Driveway Shade' },
                { img: '/images/gallery/shade-26.jpg', label: 'Car Parking Canopy' },
              ].map((tile) => (
                <Link
                  key={tile.img}
                  to="/gallery"
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md border border-slate-200 hover:border-emerald-400 transition-all"
                >
                  <img
                    src={tile.img}
                    alt={tile.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-xs sm:text-sm font-bold text-white drop-shadow">
                    {tile.label}
                  </span>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clean Verified Facts Bar */}
      <section className="bg-white dark:bg-slate-900 border-b border-navy/10 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <span className="block text-2xl sm:text-3xl font-heading font-bold text-navy dark:text-gold-light">
              PKR 500+
            </span>
            <span className="text-xs uppercase tracking-wider text-slatebrand dark:text-slate-300">
              Per sq ft, Fitting Included
            </span>
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-heading font-bold text-navy dark:text-gold-light">
              9 Options
            </span>
            <span className="text-xs uppercase tracking-wider text-slatebrand dark:text-slate-300">
              Confirmed Shade Rates
            </span>
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-heading font-bold text-navy dark:text-gold-light">
              39 Photos
            </span>
            <span className="text-xs uppercase tracking-wider text-slatebrand dark:text-slate-300">
              Real Project Portfolio
            </span>
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-heading font-bold text-navy dark:text-gold-light">
              Free Visit
            </span>
            <span className="text-xs uppercase tracking-wider text-slatebrand dark:text-slate-300">
              Lahore Site Measurement
            </span>
          </div>
        </div>
      </section>

      {/* Real Work Photo Mosaic */}
      <section className="py-16 sm:py-20 bg-cream dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-2">
                Real Craftsmanship
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy dark:text-white">
                Built by Our Own Team
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy dark:text-gold-light hover:underline"
            >
              Explore All 39 Photos &amp; 6 Videos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REAL_MOSAIC.map((item) => (
              <Link
                key={item.image}
                to="/gallery"
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-navy shadow-card hover:shadow-premium transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071630]/85 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 text-sm font-semibold text-white">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why ANS"
            title="Designed for Comfort &amp; Strength"
            subtitle="Clean structural engineering built for intense sun, heat, and monsoon rain."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat) => {
              const Icon = ICON_MAP[feat.icon] || ShieldCheck;
              return (
                <div
                  key={feat.id}
                  className="p-6 rounded-2xl bg-cream dark:bg-slate-800 border border-navy/10 dark:border-white/10"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy text-gold-light flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy dark:text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slatebrand dark:text-slate-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 Featured Services */}
      <section className="py-20 bg-cream dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Popular Tensile Shade Structures"
            subtitle="Every rate is quoted per square foot with fitting included."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold transition-colors shadow-sm"
            >
              View All 9 Shade Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Video Band */}
      <section className="py-20 bg-white border-y border-gold/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-cream border border-gold/35 shadow-premium p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-navy text-xs font-bold uppercase tracking-[0.18em] mb-4">
                <PlayCircle className="w-4 h-4 text-gold" />
                Watch Real Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
                See Our Shades Installed On Site
              </h2>
              <p className="text-sm sm:text-base text-slatebrand leading-relaxed mb-6">
                Real video footage of our steel fabrication, membrane tensioning, and completed tensile shades across Lahore.
              </p>
              <ul className="space-y-2.5 text-sm text-navy font-medium mb-7">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  Free on-site measurement visit
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  Transparent PKR / sq ft fitting-included quote
                </li>
              </ul>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm transition-colors shadow-sm"
              >
                Watch All 6 Project Videos
                <ArrowRight className="w-4 h-4 text-gold-light" />
              </Link>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border-2 border-gold/40 bg-white p-2 shadow-xl aspect-video">
              <video
                src="/videos/showcase.mp4"
                poster="/images/gallery/shade-01.jpg"
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover rounded-xl"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Price Calculator */}
      <section className="py-20 bg-cream dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Instant Estimate"
            title="Estimate Your Shade Cost"
            subtitle="Select a shade type and enter your length × width in feet."
          />
          <PriceCalculator />
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="Simple 3-Step Process"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-cream dark:bg-slate-800 border border-navy/10 dark:border-white/10 p-7"
              >
                <span className="inline-block text-4xl font-heading font-bold text-gold mb-3">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold text-navy dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slatebrand dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-cream dark:bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Common Questions"
          />
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-navy/10 dark:border-white/10 shadow-card overflow-hidden"
              >
                <summary className="cursor-pointer list-none px-6 py-4 flex items-center justify-between gap-4 font-semibold text-navy dark:text-white">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-gold shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-5 text-sm text-slatebrand dark:text-slate-300 leading-relaxed border-t border-navy/5 dark:border-white/10 pt-3">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Final CTA */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-navy/10 dark:border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy dark:text-white">
            Start Your Shade Project Today
          </h2>
          <p className="mt-3 text-base text-slatebrand dark:text-slate-300">
            {COMPANY.priceNote}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              label="Message on WhatsApp"
              size="lg"
              message="Assalam-o-Alaikum! I would like to schedule a free site measurement in Lahore."
            />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold transition-colors"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
