const BADGE_VARIANTS = {
  navy: 'bg-brand-navy text-white',
  blue: 'bg-brand-blue-soft text-brand-blue border border-brand-blue/15',
  gold: 'bg-brand-gold-soft text-brand-navy border border-brand-gold/40',
  hero: 'bg-brand-navy-deep/80 text-brand-gold border border-brand-gold/45 backdrop-blur-sm',
  neutral: 'bg-brand-light text-brand-muted border border-brand-border',
  notice: 'bg-amber-50 text-amber-900 border border-amber-300/80',
};

export default function Badge({
  children,
  variant = 'blue',
  icon: Icon,
  className = '',
}) {
  return (
    <span
      className={`badge-brand ${BADGE_VARIANTS[variant] || BADGE_VARIANTS.blue} ${className}`}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
