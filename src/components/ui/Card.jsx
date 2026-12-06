export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
  ...props
}) {
  const variantClass =
    variant === 'service' ? 'service-card' : 'card-corporate';

  const paddingClass =
    variant === 'service'
      ? ''
      : padding === 'lg'
        ? 'p-6 sm:p-8'
        : padding === 'sm'
          ? 'p-4 sm:p-5'
          : 'p-6';

  return (
    <div className={`${variantClass} ${paddingClass} ${className}`} {...props}>
      {children}
    </div>
  );
}
