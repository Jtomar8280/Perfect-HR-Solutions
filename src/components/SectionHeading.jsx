export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2.5 ${isCentered ? 'justify-center' : ''}`}
        >
          <span className="h-[2px] w-6 rounded-full bg-brand-gold" aria-hidden="true" />
          <span
            className={`eyebrow-label ${
              isDark ? 'text-brand-gold' : 'text-brand-blue'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`heading-section ${
          isDark ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`text-lead mt-4 ${
            isDark ? 'text-white/80' : 'text-brand-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
