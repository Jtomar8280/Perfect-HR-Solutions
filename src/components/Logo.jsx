import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../data/company';

const SIZE_MAP = {
  sm: {
    icon: 'h-9 w-9',
    title: 'text-base sm:text-lg',
    sub: 'text-[10px]',
    tagline: 'text-[10px]',
  },
  md: {
    icon: 'h-11 w-11',
    title: 'text-lg sm:text-xl',
    sub: 'text-[11px]',
    tagline: 'text-[11px]',
  },
  lg: {
    icon: 'h-14 w-14',
    title: 'text-xl sm:text-2xl',
    sub: 'text-xs',
    tagline: 'text-xs',
  },
};

export default function Logo({
  variant = 'default',
  size = 'md',
  showTagline = true,
  asLink = true,
  className = '',
}) {
  const s = SIZE_MAP[size] || SIZE_MAP.md;

  const isLight = variant === 'light';
  const isMono = variant === 'monochrome';

  const markBg = isMono ? '#10264A' : isLight ? '#FFFFFF' : '#10264A';
  const primaryPerson = isMono ? '#FFFFFF' : isLight ? '#10264A' : '#FFFFFF';
  const secondaryPerson = isMono ? '#CBD5E1' : '#D7A52A';
  const arcGold = isMono ? '#FFFFFF' : '#D7A52A';
  const arcSubtle = isMono
    ? 'rgba(255,255,255,0.35)'
    : isLight
      ? 'rgba(16,38,74,0.22)'
      : 'rgba(255,255,255,0.3)';

  const titleColor = isLight ? 'text-white' : 'text-brand-navy';
  const solutionColor = isMono
    ? 'text-brand-navy'
    : isLight
      ? 'text-brand-gold'
      : 'text-brand-gold';
  const lineColor = isMono
    ? 'bg-brand-navy/40'
    : 'bg-brand-gold/75';
  const taglineColor = isLight ? 'text-white/80' : 'text-brand-muted';

  const content = (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${s.icon} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill={markBg} />
        <path
          d="M15 44C19.5 48.5 25.8 51 32.5 51C44.5 51 54 41.8 54 30.2C54 27.6 53.5 25.1 52.6 22.8"
          stroke={arcGold}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M49 20C44.5 15.5 38.2 13 31.5 13C19.5 13 10 22.2 10 33.8C10 36.4 10.5 38.9 11.4 41.2"
          stroke={arcSubtle}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="27.5" r="3.5" fill={secondaryPerson} />
        <path
          d="M17.5 38.5C17.5 35.2 19.7 32.8 22.5 32.8C25.3 32.8 27.5 35.2 27.5 38.5V43H17.5V38.5Z"
          fill={secondaryPerson}
        />
        <circle cx="35.5" cy="22.5" r="4.2" fill={primaryPerson} />
        <path
          d="M28.5 36.5C28.5 32.4 31.6 29.2 35.5 29.2C39.4 29.2 42.5 32.4 42.5 36.5V43H28.5V36.5Z"
          fill={primaryPerson}
        />
        <path
          d="M47 11L48.6 15.4L53 17L48.6 18.6L47 23L45.4 18.6L41 17L45.4 15.4L47 11Z"
          fill={arcGold}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`font-heading font-extrabold tracking-tight ${s.title} ${titleColor}`}>
          PERFECT HR
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className={`h-[1.5px] w-4 rounded-full ${lineColor}`} />
          <span
            className={`font-heading font-bold tracking-[0.22em] uppercase ${s.sub} ${solutionColor}`}
          >
            SOLUTION
          </span>
          <span className={`h-[1.5px] w-4 rounded-full ${lineColor}`} />
        </span>
        {showTagline && (
          <span className={`mt-1 font-medium tracking-wide ${s.tagline} ${taglineColor}`}>
            {COMPANY_INFO.tagline}
          </span>
        )}
      </span>
    </span>
  );

  if (!asLink) {
    return content;
  }

  return (
    <Link
      to="/"
      aria-label={`${COMPANY_INFO.name} — Home`}
      className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {content}
    </Link>
  );
}
