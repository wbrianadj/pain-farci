import { produits } from '../data/products';
import ProductCard from './ProductCard';

export default function Catalogue() {
  const disponibles = produits.filter((p) => p.disponible);
  const indisponibles = produits.filter((p) => !p.disponible);

  return (
    <section id="catalogue" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-display text-dark">
            Notre <span className="text-primary">Catalogue</span>
          </h2>
          <p className="mt-3 text-dark-light max-w-2xl mx-auto">
            Choisissez votre pain farci, ajoutez vos garnitures préférées et
            commandez en quelques clics.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {disponibles.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {indisponibles.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}