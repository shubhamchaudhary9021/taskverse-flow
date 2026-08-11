import clsx from 'clsx';

/**
 * Base glass-morphism surface used by every card across the landing page
 * (and later, the dashboard). Keep visual variance (padding, glow) as props
 * rather than one-off className soup at each call site.
 */
export default function GlassCard({ children, className, glow = false, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={clsx(
        'glass rounded-2xl',
        glow && 'shadow-glow',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
