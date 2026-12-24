import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Ruler, Wrench, PhoneCall, CheckCircle2 } from 'lucide-react';
import { COMPANY, PROCESS_STEPS } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import WhatsAppButton from '../components/WhatsAppButton';
import { usePreferences } from '../context/PreferencesContext';

export default function Process() {
  const { t } = usePreferences();

  const trustCards = [
    { icon: Ruler, title: t.trust.freeMeasure, desc: t.trust.freeMeasureDesc },
    { icon: Wrench, title: t.trust.fittingInc, desc: t.trust.fittingIncDesc },
    { icon: PhoneCall, title: t.trust.alwaysOpen, desc: t.trust.alwaysOpenDesc },
    { icon: ShieldCheck, title: t.trust.transparent, desc: t.trust.transparentDesc },
  ];

  const qualityChecklist = [
    'On-site measurement before finalizing any quote',
    'Strong steel structure fabrication tailored to wind and sun',
    'Weather-resistant tensile membrane fabric',
    'Clean anchoring, tensioning, and edge finishing',
    'Direct communication with the ANS team via WhatsApp',
    'Complete fitting included in every per-sq-ft shade rate',
  ];

  return (
    <>
      <Helmet>
        <title>How We Work &amp; Quality Standards | ANS Tensile Shade Company</title>
        <meta
          name="description"
          content="See how ANS Tensile Shade Company works in Lahore — from free site measurement to steel fabrication and complete tensile shade fitting."
        />
      </Helmet>

      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-3">
            Transparency &amp; Trust
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            How We Work
          </h1>
          <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
            From first WhatsApp message to final tensioned fitting — clear steps with zero hidden costs.
          </p>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-16 sm:py-20 bg-cream dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Commitment"
            title={t.trust.title}
            subtitle={t.trust.subtitle}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-navy/10 dark:border-white/10 shadow-card"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy text-gold-light flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-navy dark:text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slatebrand dark:text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Steps */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Step by Step"
            title="Our 3-Step Installation Workflow"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-cream dark:bg-slate-900 border border-navy/10 dark:border-white/10 p-7 shadow-card"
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

          {/* Quality Checklist + Video */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-navy text-white rounded-3xl p-8 sm:p-10 shadow-premium">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-2">
                Quality Standards
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
                What You Can Expect on Every Job
              </h2>
              <ul className="space-y-3 mb-7">
                {qualityChecklist.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <WhatsAppButton
                label="Book Free Site Measurement"
                message="Assalam-o-Alaikum! I read your Process page and would like to book a free site measurement in Lahore."
              />
            </div>

            <div className="rounded-2xl overflow-hidden border border-gold/30 bg-black aspect-video shadow-xl">
              <video
                src="/videos/showcase.mp4"
                poster={COMPANY.heroImage}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
