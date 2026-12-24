import React, { createContext, useContext, useEffect, useState } from 'react';

const PreferencesContext = createContext(null);

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      prices: 'Prices',
      gallery: 'Gallery',
      process: 'Process',
      about: 'About',
      contact: 'Contact',
      whatsapp: 'WhatsApp',
    },
    trust: {
      title: 'Why Lahore Customers Trust ANS',
      subtitle: 'Honest rates, real craftsmanship, and direct WhatsApp communication from measurement to fitting.',
      freeMeasure: 'Free Site Measurement',
      freeMeasureDesc: 'We visit your home, parking area, or factory in Lahore to measure accurately before quoting.',
      fittingInc: 'Complete Fitting Included',
      fittingIncDesc: 'All quoted PKR / sq ft rates include steel fabrication and professional on-site installation.',
      alwaysOpen: 'Direct Always-Open Support',
      alwaysOpenDesc: 'Reach us directly on phone or WhatsApp (+92 302 9674064) anytime for inquiries or updates.',
      transparent: 'Transparent PKR Pricing',
      transparentDesc: 'No hidden charges — view all 9 confirmed shade rates and estimate your cost online.',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      services: 'سروسز',
      prices: 'ریٹ لسٹ',
      gallery: 'گیلری',
      process: 'طریقہ کار',
      about: 'ہمارے بارے میں',
      contact: 'رابطہ',
      whatsapp: 'واٹس ایپ',
    },
    trust: {
      title: 'لاہور کے صارفین ANS پر اعتماد کیوں کرتے ہیں',
      subtitle: 'شفاف ریٹس، معیاری کام، اور پیمائش سے فٹنگ تک براہ راست واٹس ایپ رابطہ۔',
      freeMeasure: 'مفت سائٹ پیمائش',
      freeMeasureDesc: 'ہم لاہور میں آپ کے گھر، پارکنگ یا فیکٹری آ کر درست پیمائش کرتے ہیں، پھر حتمی ریٹ بتاتے ہیں۔',
      fittingInc: 'فٹنگ شامل ہے',
      fittingIncDesc: 'تمام فی مربع فٹ ریٹس میں اسٹیل فریم ورک اور مکمل انسٹالیشن شامل ہے۔',
      alwaysOpen: 'ہمیشہ دستیاب رابطہ',
      alwaysOpenDesc: 'کسی بھی وقت کال یا واٹس ایپ (+92 302 9674064) پر براہ راست رابطہ کریں۔',
      transparent: 'شفاف پاکستانی ریٹس',
      transparentDesc: 'کوئی چھپے ہوئے چارجز نہیں — تمام 9 تصدیق شدہ ریٹس آن لائن دیکھیں اور حساب لگائیں۔',
    },
  },
};

export function PreferencesProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('ans-lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('ans-theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ans-lang', lang);
    } catch {}
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('ans-theme', theme);
    } catch {}
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <PreferencesContext.Provider value={{ lang, theme, toggleLang, toggleTheme, t }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
