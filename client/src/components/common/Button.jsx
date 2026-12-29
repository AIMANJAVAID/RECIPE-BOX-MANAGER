import { motion } from 'framer-motion';

const variants = {
  primary:
    'bg-primary text-white hover:bg-primary-light shadow-[0_6px_0_#24362d] active:translate-y-0.5 active:shadow-[0_3px_0_#24362d]',
  secondary:
    'bg-secondary text-white hover:bg-secondary-light shadow-[0_6px_0_#b85f32] active:translate-y-0.5 active:shadow-[0_3px_0_#b85f32]',
  outline:
    'bg-surface text-primary border-2 border-primary/20 hover:border-primary/40 hover:bg-cream',
  ghost: 'bg-transparent text-ink hover:bg-cream-dark/60',
  accent:
    'bg-accent text-ink hover:brightness-105 shadow-[0_6px_0_#c99a4f] active:translate-y-0.5 active:shadow-[0_3px_0_#c99a4f]',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
