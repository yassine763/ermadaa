interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandMark({ size = 'md', className = '' }: BrandMarkProps) {
  const heightClass =
    size === 'sm'
      ? 'h-9'
      : size === 'lg'
        ? 'h-20 sm:h-24'
        : 'h-12 sm:h-14';

  return (
    <img
      src="/assets/ermada-logo.png"
      alt="Ermada"
      referrerPolicy="no-referrer"
      className={`w-auto select-none object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)] ${heightClass} ${className}`}
    />
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82c.83.96 1.98 1.57 3.27 1.66v2.76a6.45 6.45 0 0 1-3.27-.92v5.15a5.47 5.47 0 1 1-4.7-5.41v2.82a2.7 2.7 0 1 0 1.9 2.58V3h2.8v2.82z" />
    </svg>
  );
}
