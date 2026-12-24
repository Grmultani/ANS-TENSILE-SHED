import React from 'react';
import { buildWhatsAppUrl } from '../data/siteData';

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.01 3C8.83 3 3 8.83 3 16c0 2.29.6 4.53 1.74 6.51L3 29l6.68-1.75A12.94 12.94 0 0 0 16.01 29C23.18 29 29 23.17 29 16S23.18 3 16.01 3Zm0 23.62c-1.97 0-3.9-.53-5.58-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.41A10.58 10.58 0 0 1 5.4 16c0-5.85 4.76-10.61 10.61-10.61 5.85 0 10.61 4.76 10.61 10.61 0 5.85-4.76 10.62-10.61 10.62Zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export default function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  variant = 'green',
  size = 'md',
  className = '',
  fullWidth = false,
}) {
  const href = buildWhatsAppUrl(message);

  const variantClasses = {
    green: 'bg-whatsapp hover:bg-whatsapp-dark text-white shadow-sm hover:shadow-md',
    outline: 'border-2 border-whatsapp text-whatsapp hover:bg-whatsapp hover:text-white',
    navy: 'bg-navy hover:bg-navy-light text-white shadow-sm',
  }[variant] || 'bg-whatsapp hover:bg-whatsapp-dark text-white';

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs gap-1.5 rounded-lg',
    md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
    lg: 'px-6 py-3.5 text-base gap-2.5 rounded-xl',
  }[size] || 'px-5 py-2.5 text-sm gap-2 rounded-xl';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-[0.98] ${variantClasses} ${sizeClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <WhatsAppIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
      <span>{label}</span>
    </a>
  );
}
