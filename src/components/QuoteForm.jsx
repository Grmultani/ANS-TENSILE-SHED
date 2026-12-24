import React, { useState } from 'react';
import { SERVICES, buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppButton';

export default function QuoteForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [shadeType, setShadeType] = useState(SERVICES[0].name);
  const [size, setSize] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      'Assalam-o-Alaikum! I would like a free quote from ANS Tensile Shade Company:',
      `• Name: ${name || 'Not provided'}`,
      `• Phone: ${phone || 'Not provided'}`,
      `• Location in Lahore: ${area || 'Not provided'}`,
      `• Shade Type: ${shadeType}`,
      `• Approx Size: ${size || 'Need free site measurement'}`,
      notes ? `• Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-navy/10 shadow-premium p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="text-2xl font-bold text-navy">Request a Free Quote</h3>
        <p className="text-sm text-slatebrand mt-1">
          Fill in your details and we will open WhatsApp with your pre-filled inquiry.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-name" className="block text-sm font-semibold text-navy mb-1.5">
            Your Name
          </label>
          <input
            id="q-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Muhammad Ali"
            className="w-full rounded-xl border border-navy/20 px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="q-phone" className="block text-sm font-semibold text-navy mb-1.5">
            Phone Number
          </label>
          <input
            id="q-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 0300 1234567"
            className="w-full rounded-xl border border-navy/20 px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-area" className="block text-sm font-semibold text-navy mb-1.5">
            Area / Location
          </label>
          <input
            id="q-area"
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g. DHA / Johar Town, Lahore"
            className="w-full rounded-xl border border-navy/20 px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="q-type" className="block text-sm font-semibold text-navy mb-1.5">
            Shade Type
          </label>
          <select
            id="q-type"
            value={shadeType}
            onChange={(e) => setShadeType(e.target.value)}
            className="w-full rounded-xl border border-navy/20 bg-cream/40 px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={`${s.name} (${s.priceLabel})`}>
                {s.name} — {s.priceLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="q-size" className="block text-sm font-semibold text-navy mb-1.5">
          Approximate Size (optional)
        </label>
        <input
          id="q-size"
          type="text"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          placeholder="e.g. 20 ft × 15 ft"
          className="w-full rounded-xl border border-navy/20 px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition"
        />
      </div>

      <div>
        <label htmlFor="q-notes" className="block text-sm font-semibold text-navy mb-1.5">
          Additional Details (optional)
        </label>
        <textarea
          id="q-notes"
          rows="3"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your site or preferred design..."
          className="w-full rounded-xl border border-navy/20 px-4 py-3 text-sm text-navy focus:border-navy focus:ring-2 focus:ring-navy/15 outline-none transition resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-whatsapp hover:bg-whatsapp-dark text-white font-semibold py-3.5 px-6 text-base shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span>Send Quote Request on WhatsApp</span>
      </button>
    </form>
  );
}
