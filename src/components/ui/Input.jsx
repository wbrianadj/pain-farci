import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Input = forwardRef(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-lg border border-cream-dark bg-white px-4 py-2.5 text-sm text-dark placeholder:text-dark-light/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow',
        className
      )}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;