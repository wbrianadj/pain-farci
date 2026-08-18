import { useState, useEffect } from 'react';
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
  const [selectedOptions, setSelectedOptions] = useState({});
  const [fromageChecked, setFromageChecked] = useState(true);

  const options = product.options || [];

  // Initialiser les options obligatoires par défaut
  useEffect(() => {
    const initial = {};
    options.forEach((opt) => {
      if (opt.type === 'inclus' && opt.valeurs.length > 0) {
        initial[opt.id] = opt.valeurs[0].id;
      } else if (opt.type === 'choix-unique' && opt.obligatoire && opt.valeurs.length > 0) {
        // Par défaut : première valeur (la moins chère)
        const sorted = [...opt.valeurs].sort((a, b) => a.supplement - b.supplement);
        initial[opt.id] = sorted[0].id;
      }
    });
    setSelectedOptions(initial);
  }, [options]);

  const getOption = (optionId) => options.find((o) => o.id === optionId);
  const getValeur = (optionId, valeurId) => {
    const opt = getOption(optionId);
    return opt?.valeurs.find((v) => v.id === valeurId);
  };

  const selectedGarniture = getValeur('garniture', selectedOptions['garniture']);
  const selectedPiment = getValeur('piment', selectedOptions['piment']);

  // Calcul du supplément (hors fromage car toujours inclus)
  const garnitureSupplement = selectedGarniture?.supplement || 0;
  const totalPrice = (product.prix + garnitureSupplement) * quantite;

  const handleSelectOption = (optionId, valeurId) => {
    setSelectedOptions((prev) => ({ ...prev, [optionId]: valeurId }));
  };

  const handleAddToCart = () => {
    // Vérifier si toutes les options obligatoires sont choisies
    for (const opt of options) {
      if (opt.obligatoire && !selectedOptions[opt.id]) {
        showToast(`Veuillez choisir : ${opt.nom}`, 'error');
        return;
      }
    }

    // Construire le détail des options pour l'item
    const optionDetails = [];
    options.forEach((opt) => {
      const val = getValeur(opt.id, selectedOptions[opt.id]);
      if (val && opt.type !== 'inclus') {
        optionDetails.push({
          id: val.id,
          nom: val.nom,
          supplement: val.supplement || 0,
        });
      }
    });

    // Ajouter le fromage s'il y a une option fromage
    const fromageOpt = getOption('fromage');
    if (fromageOpt && fromageChecked) {
      const fromageVal = fromageOpt.valeurs[0];
      optionDetails.push({
        id: fromageVal.id,
        nom: 'Fromage',
        supplement: fromageVal.supplement || 0,
      });
    }

    const itemId = [product.id, ...optionDetails.map((g) => g.id).sort()].join(
      '_'
    );

    addItem({
      id: itemId,
      produitId: product.id,
      nom: product.nom,
      prix: product.prix,
      image: product.image,
      quantite,
      options: optionDetails,
      garnitures: optionDetails, // pour compatibilité
    });

    showToast(`${quantite} × ${product.nom} ajouté au panier`, 'success');

    // Reset
    setQuantite(1);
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

        {/* Options */}
        {options.length > 0 && (
          <div className="mt-4 space-y-4">
            {options.map((opt) => (
              <div key={opt.id}>
                {opt.type === 'inclus' ? (
                  // Option toujours incluse (fromage)
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-cream">
                    <Check className="h-4 w-4 text-green-600" />
                    <div>
                      <span className="text-sm font-semibold text-dark">
                        {opt.valeurs[0]?.nom}
                      </span>
                      <span className="ml-2 text-xs text-green-700 font-medium">
                        Inclus
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-sm font-semibold text-dark mb-2">
                      {opt.nom}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {opt.valeurs.map((valeur) => {
                        const isSelected = selectedOptions[opt.id] === valeur.id;
                        return (
                          <button
                            key={valeur.id}
                            onClick={() => handleSelectOption(opt.id, valeur.id)}
                            disabled={!product.disponible}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border-2 transition-colors ${
                              isSelected
                                ? 'bg-primary border-primary text-white'
                                : 'border-cream-dark text-dark hover:border-primary'
                            } disabled:opacity-50 disabled:cursor-not-allowed`}
                          >
                            {isSelected && <Check className="h-3 w-3" />}
                            {valeur.nom}
                            {valeur.supplement > 0 && (
                              <span
                                className={
                                  isSelected
                                    ? 'text-white/80'
                                    : 'text-primary'
                                }
                              >
                                +{valeur.supplement.toLocaleString('fr-FR')} F
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            ))}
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