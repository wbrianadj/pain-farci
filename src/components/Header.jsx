import { ShoppingCart, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Badge from './ui/Badge';

export default function Header({ onCartClick }) {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img
              src="/logo-painfarci-225.jpeg"
              alt="PAINFARCI 225"
              className="h-14 w-14 rounded-full object-cover ring-2 ring-primary"
            />
            <div>
              <h1 className="text-xl font-display text-primary leading-tight">
                PAINFARCI <span className="text-secondary">225</span>
              </h1>
              <p className="text-xs text-dark-light font-medium">
                La gourmandise bien garnie !
              </p>
            </div>
          </a>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+2250707070707"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-dark hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4 text-primary" />
              <span>07 07 07 07 07</span>
            </a>
            <button
              onClick={onCartClick}
              className="relative p-2.5 rounded-lg hover:bg-cream-dark transition-colors"
              aria-label="Ouvrir le panier"
            >
              <ShoppingCart className="h-6 w-6 text-dark" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 bg-primary text-white h-5 min-w-5 px-1.5 justify-center">
                  {totalItems}
                </Badge>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}