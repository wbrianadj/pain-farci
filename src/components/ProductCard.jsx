import { useState } from 'react';
import { Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import Button from './ui/Button';
import Badge from './ui/Badge';
import { useCart } from '../context/CartContext';
import { useToast } from './ui/Toast';

const CATEGORIE_LABELS = {
  'pain-farci': { label: 'Pain Farci', className: 'bg-primary text-white' },
  bombe: { label: 'Bombe', className: 'bg-secondary text-white' },
  jus: { label: 'Jus', className: 'bg-green-600 text-white' },
};

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [quantite, setQuantite] = useState(1);
  const [selectedGarnitures, setSelectedGarnitures] = useState([]);

  const garnitures = product.garnitures || [];

  const toggleGarniture = (garniture) => {
    setSelectedGarnitures((prev) => {
      const exists = prev.find((g) => g.id === garniture.id);
      if (exists) {
        return prev.filter((g) => g.id !== garniture.id);
      }
      return [...prev, garniture];
    });
  };

  const garnituresPrice = selectedGarnitures.reduce(
    (sum, g) => sum + g.supplement,
    0
  );
  const totalPrice = (product.prix + garnituresPrice) * quantite;

  const handleAddToCart = () => {
    const itemId = [
      product.id,
      ...selectedGarnitures.map((g) => g.id).sort(),
    ].join('_');

    addItem({
      id: itemId,
      produitId: product.id,
      nom: product.nom,
      prix: product.prix,
      image: product.image,
      quantite,
      garnitures: selectedGarnitures,
    });

    showToast(
      `${quantite} × ${product.nom} ajouté au panier`,
      'success'
    );

    // Reset
    setQuantite(1);
    setSelectedGarnitures([]);
  };

  const categorie = CATEGORIE_LABELS[product.categorie];

  return (
    <Card className="flex flex-col">
      <div className="relative">
        <img
          src={product.image}
          alt={product.nom}
          className="w-full h-48 object-cover"
        />
        {categorie && (
          <Badge className={`absolute top-3 left-3 ${categorie.className}`}>
            {categorie.label}
          </Badge>
        )}
        {!product.disponible && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <Badge variant="danger" className="text-sm px-4 py-1.5">
              Indisponible
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-display text-dark">{product.nom}</h3>
          <span className="text-lg font-bold text-primary whitespace-nowrap">
            {product.prix.toLocaleString('fr-FR')} F
          </span>
        </div>
        <p className="mt-2 text-sm text-dark-light flex-1">
          {product.description}
        </p>

        {/* Garnitures */}
        {garnitures.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-dark mb-2">
              Garnitures supplémentaires
            </p>
            <div className="flex flex-wrap gap-2">
              {garnitures.map((garniture) => {
                const isSelected = selectedGarnitures.some(
                  (g) => g.id === garniture.id
                );
                return (
                  <button
                    key={garniture.id}
                    onClick={() => toggleGarniture(garniture)}
                    disabled={!product.disponible}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border-2 transition-colors ${
                      isSelected
                        ? 'bg-primary border-primary text-white'
                        : 'border-cream-dark text-dark hover:border-primary'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isSelected && <Check className="h-3 w-3" />}
                    {garniture.nom}
                    {garniture.supplement > 0 && (
                      <span className={isSelected ? 'text-white/80' : 'text-primary'}>
                        +{garniture.supplement.toLocaleString('fr-FR')} F
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantité + Ajouter */}
        <div className="mt-4 flex items-center gap-3">
          <div className="flex items-center border-2 border-cream-dark rounded-lg">
            <button
              onClick={() => setQuantite((q) => Math.max(1, q - 1))}
              disabled={!product.disponible}
              className="p-2 hover:bg-cream-dark transition-colors disabled:opacity-50"
              aria-label="Diminuer la quantité"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center font-semibold">{quantite}</span>
            <button
              onClick={() => setQuantite((q) => q + 1)}
              disabled={!product.disponible}
              className="p-2 hover:bg-cream-dark transition-colors disabled:opacity-50"
              aria-label="Augmenter la quantité"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={!product.disponible}
            className="flex-1"
          >
            <ShoppingCart className="h-4 w-4" />
            Ajouter · {totalPrice.toLocaleString('fr-FR')} F
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}