import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import WhatsAppButton from './WhatsAppButton';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img
                src={COMPANY.logoWhiteSvg}
                alt={COMPANY.name}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              {COMPANY.tagline}
            </p>
            <div className="mt-5">
              <WhatsAppButton
                label="WhatsApp Us"
                size="sm"
                message="Assalam-o-Alaikum! I would like to discuss a tensile shade project."
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/" className="hover:text-gold-light transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-gold-light transition-colors">Services</Link></li>
              <li><Link to="/prices" className="hover:text-gold-light transition-colors">Prices &amp; Calculator</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-light transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-gold-light transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold-light transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Popular Shades */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Popular Shades</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/services" className="hover:text-gold-light transition-colors">Premium Tensile Shade</Link></li>
              <li><Link to="/services" className="hover:text-gold-light transition-colors">Factory Area Shade</Link></li>
              <li><Link to="/services" className="hover:text-gold-light transition-colors">Wall Mount Shade</Link></li>
              <li><Link to="/services" className="hover:text-gold-light transition-colors">Pool Parking Shade</Link></li>
              <li><Link to="/services" className="hover:text-gold-light transition-colors">Pool Sail Shade</Link></li>
              <li><Link to="/services" className="hover:text-gold-light transition-colors">Swimming Pool Shade</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{COMPANY.city}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{COMPANY.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <a href={COMPANY.phoneHref} className="hover:text-gold-light transition-colors">
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gold-light hover:underline"
                >
                  Visit our Facebook Page
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {year} {COMPANY.name}. All rights reserved.</p>
          <p>{COMPANY.priceNote}</p>
        </div>
      </div>
    </footer>
  );
}
