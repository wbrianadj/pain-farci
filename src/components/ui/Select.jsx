import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Select = forwardRef(({ className, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={cn(
        'w-full rounded-lg border border-cream-dark bg-white px-4 py-2.5 text-sm text-dark focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow',
        className
      )}
      {...props}
    />
  );
});

Select.displayName = 'Select';

export default Select;