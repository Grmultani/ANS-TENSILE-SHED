import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon, Languages } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import WhatsAppButton from './WhatsAppButton';
import { usePreferences } from '../context/PreferencesContext';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang, theme, toggleLang, toggleTheme, t } = usePreferences();

  const NAV_LINKS = [
    { to: '/', label: t.nav.home },
    { to: '/services', label: t.nav.services },
    { to: '/prices', label: t.nav.prices },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/process', label: t.nav.process },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-gold/40 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label={COMPANY.name}
          >
            <img
              src={COMPANY.logoSvg}
              alt={COMPANY.name}
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-bold transition-colors relative py-1 ${
                    isActive
                      ? 'text-emerald-700 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-emerald-500 after:rounded-full'
                      : 'text-[#0F172A] hover:text-emerald-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Controls: Language + Theme + WhatsApp */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              title="Switch Language (English / Urdu)"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-[#0F172A] text-xs font-bold hover:border-emerald-500 transition-colors"
            >
              <Languages className="w-4 h-4 text-emerald-600" />
              <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark/light theme"
              title="Toggle Theme"
              className="p-2 rounded-lg border border-slate-300 bg-white text-[#0F172A] hover:border-emerald-500 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-emerald-600" /> : <Moon className="w-4 h-4 text-[#0F172A]" />}
            </button>

            <WhatsAppButton
              label={t.nav.whatsapp}
              size="sm"
              message="Assalam-o-Alaikum! I would like a quote for a tensile shade in Lahore."
            />
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="px-2.5 py-1.5 rounded-lg border border-navy/15 dark:border-white/15 text-navy dark:text-white text-xs font-bold"
            >
              {lang === 'en' ? 'اردو' : 'EN'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-navy/15 dark:border-white/15 text-navy dark:text-gold-light"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg text-navy dark:text-white hover:bg-cream dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="lg:hidden border-t border-navy/10 dark:border-white/10 bg-white dark:bg-slate-900 shadow-lg">
          <nav className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cream dark:bg-slate-800 text-navy dark:text-gold-light font-semibold border-l-4 border-gold'
                      : 'text-slatebrand dark:text-slate-300 hover:bg-cream/60 dark:hover:bg-slate-800 hover:text-navy dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3">
              <WhatsAppButton
                label={t.nav.whatsapp}
                fullWidth
                message="Assalam-o-Alaikum! I would like a quote for a tensile shade in Lahore."
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
