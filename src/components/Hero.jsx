import { ArrowRight, Bike, Store } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary to-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-white leading-tight">
              La gourmandise
              <br />
              <span className="text-cream">bien garnie !</span>
            </h2>
            <p className="mt-6 text-lg text-white/90 max-w-lg">
              Commandez vos pains farcis préférés en ligne. Livraison rapide à
              Abidjan ou retrait en magasin. Paiement par Wave ou Mobile Money.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#catalogue"
                className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-cream transition-colors shadow-lg"
              >
                Commander maintenant
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#livraison"
                className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Bike className="h-5 w-5" />
                Voir les options
              </a>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <img
              src="/logo-painfarci-225.jpeg"
              alt="PAINFARCI 225"
              className="w-80 h-80 rounded-full object-cover ring-8 ring-white/20 shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Bandeau infos */}
      <div className="bg-dark/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-white text-sm">
            <span className="flex items-center gap-2">
              <Bike className="h-4 w-4 text-primary" />
              Livraison à Abidjan
            </span>
            <span className="flex items-center gap-2">
              <Store className="h-4 w-4 text-primary" />
              Retrait en magasin
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              Ouvert 7j/7 — 8h à 20h
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}