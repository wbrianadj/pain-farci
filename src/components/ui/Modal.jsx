import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function Modal({ open, onClose, title, children, className }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <div
        className={cn(
          'relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto',
          className
        )}
      >
        <div className="flex items-center justify-between p-6 pb-4 border-b border-cream-dark">
          <h2 className="text-xl font-display text-dark">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-cream-dark transition-colors"
          >
            <X className="h-5 w-5 text-dark" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}