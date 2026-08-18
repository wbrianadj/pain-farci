import { cn } from '../../lib/utils';

const variants = {
  default: 'bg-primary text-white',
  secondary: 'bg-secondary text-white',
  success: 'bg-green-600 text-white',
  warning: 'bg-yellow-500 text-white',
  danger: 'bg-red-600 text-white',
  outline: 'border border-primary text-primary',
  muted: 'bg-cream-dark text-dark',
};

export default function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}