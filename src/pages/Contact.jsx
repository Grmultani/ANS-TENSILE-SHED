import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import WhatsAppButton from '../components/WhatsAppButton';
import QuoteForm from '../components/QuoteForm';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us | ANS Tensile Shade Company Lahore</title>
        <meta
          name="description"
          content="Contact ANS Tensile Shade Company in Lahore, Pakistan. Always open. Call or WhatsApp +92 302 9674064 for a free site measurement."
        />
      </Helmet>

      {/* Page Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-3">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">Contact Us</h1>
          <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
            Reach us anytime via WhatsApp or phone for rates, designs, and free site measurement in {COMPANY.city}.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-3xl border border-navy/10 shadow-card p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-navy">Direct Contact</h2>
                <p className="text-sm text-slatebrand mt-1">
                  We are always open for inquiries and site measurement bookings.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cream text-navy flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slatebrand font-semibold">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={COMPANY.phoneHref}
                      className="text-base font-bold text-navy hover:text-gold transition-colors"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cream text-navy flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slatebrand font-semibold">
                      Service Area
                    </span>
                    <span className="text-base font-semibold text-navy">{COMPANY.city}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cream text-navy flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slatebrand font-semibold">
                      Hours
                    </span>
                    <span className="text-base font-semibold text-navy">{COMPANY.hours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  fullWidth
                  size="lg"
                  message="Assalam-o-Alaikum! I would like to request a quote and free site measurement."
                />
                <a
                  href={COMPANY.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold py-3.5 px-6 text-base transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold-light" />
                  Call {COMPANY.phoneDisplay}
                </a>
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 bg-cream/60 hover:bg-cream text-navy font-semibold py-3 px-6 text-sm transition-colors"
                >
                  Visit Our Facebook Page
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div className="lg:col-span-3">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
