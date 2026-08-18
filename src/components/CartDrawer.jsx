import { X, Plus, Minus, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from './ui/Button';

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { cart, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cream-dark">
          <h2 className="text-xl font-display text-dark flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-primary" />
            Mon panier
            {totalItems > 0 && (
              <span className="text-sm font-normal text-dark-light">
                ({totalItems} article{totalItems > 1 ? 's' : ''})
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-cream-dark transition-colors"
            aria-label="Fermer le panier"
          >
            <X className="h-5 w-5 text-dark" />
          </button>
        </div>

        {/* Contenu */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <ShoppingCart className="h-16 w-16 text-cream-dark mb-4" />
            <p className="text-dark font-semibold">Votre panier est vide</p>
            <p className="text-sm text-dark-light mt-1">
              Parcourez notre catalogue et ajoutez vos pains farcis préférés !
            </p>
            <Button onClick={onClose} className="mt-6">
              Voir le catalogue
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.map((item) => {
                const garnituresPrice = item.garnitures.reduce(
                  (sum, g) => sum + g.supplement,
                  0
                );
                const itemTotal = (item.prix + garnituresPrice) * item.quantite;

                return (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 bg-cream rounded-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.nom}
                      className="w-20 h-20 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-dark text-sm">
                          {item.nom}
                        </h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-dark-light hover:text-red-600 transition-colors"
                          aria-label={`Supprimer ${item.nom}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {item.garnitures.length > 0 && (
                        <p className="text-xs text-dark-light mt-1">
                          {item.garnitures.map((g) => g.nom).join(', ')}
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-cream-dark rounded-lg bg-white">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantite - 1)
                            }
                            className="p-1.5 hover:bg-cream-dark transition-colors"
                            aria-label="Diminuer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.quantite}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantite + 1)
                            }
                            className="p-1.5 hover:bg-cream-dark transition-colors"
                            aria-label="Augmenter"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-bold text-primary text-sm">
                          {itemTotal.toLocaleString('fr-FR')} F
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-cream-dark bg-white">
              <div className="flex items-center justify-between mb-4">
                <span className="text-dark font-semibold">Total</span>
                <span className="text-2xl font-display text-primary">
                  {totalPrice.toLocaleString('fr-FR')} F
                </span>
              </div>
              <Button
                onClick={onCheckout}
                className="w-full"
                size="lg"
              >
                Passer la commande
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}