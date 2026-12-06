export function Container({ children, className = '' }) {
  return <div className={`container-corporate ${className}`}>{children}</div>;
}

const SECTION_SURFACES = {
  white: 'bg-white text-brand-ink',
  light: 'bg-brand-light text-brand-ink',
  navy: 'bg-brand-navy text-white',
};

export function Section({
  children,
  id,
  surface = 'white',
  className = '',
}) {
  return (
    <section
      id={id}
      className={`section-padding ${SECTION_SURFACES[surface] || SECTION_SURFACES.white} ${className}`}
    >
      {children}
    </section>
  );
}
