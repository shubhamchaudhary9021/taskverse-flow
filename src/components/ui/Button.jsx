import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useMemo } from 'react';

const variants = {
  primary:
    'bg-brand-gradient text-white shadow-glow hover:brightness-110',
  ghost:
    'glass text-ink hover:border-brand-violet/50',
  outline:
    'border border-base-border text-ink hover:bg-ink/5',
};

export default function Button({
  children,
  variant = 'primary',
  className,
  as: Tag = 'button',
  ...rest
}) {
  const MotionTag = useMemo(
    () => (typeof Tag === 'string' ? motion[Tag] ?? motion.button : motion(Tag)),
    [Tag]
  );
  return (
    <MotionTag
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-medium text-sm transition-colors',
        variants[variant],
        className
      )}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
