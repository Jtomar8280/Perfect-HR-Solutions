import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  gold: 'btn-gold',
  outlineLight: 'btn-outline-light',
  ghost:
    'border border-transparent bg-transparent text-brand-navy hover:bg-brand-light',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs sm:text-sm',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-sm sm:text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  icon: Icon,
  iconRight: IconRight,
  className = '',
  ...props
}) {
  const classes = `btn-base ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`;

  const content = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && <IconRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
