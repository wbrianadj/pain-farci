import { Phone, MapPin, Clock, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo-painfarci-225.jpeg"
                alt="PAINFARCI 225"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-primary"
              />
              <div>
                <h3 className="font-display text-primary">
                  PAINFARCI <span className="text-secondary">225</span>
                </h3>
                <p className="text-xs text-white/70">
                  La gourmandise bien garnie !
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Des pains farcis délicieux, préparés avec amour et livrés
              rapidement à Abidjan.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+2250707070707" className="hover:text-white">
                  07 07 07 07 07
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Abidjan, Côte d'Ivoire
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Ouvert 7j/7 — 8h à 20h
              </li>
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Horaires</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex justify-between">
                <span>Lundi — Vendredi</span>
                <span>8h — 20h</span>
              </li>
              <li className="flex justify-between">
                <span>Samedi</span>
                <span>8h — 21h</span>
              </li>
              <li className="flex justify-between">
                <span>Dimanche</span>
                <span>9h — 18h</span>
              </li>
            </ul>
          </div>

          {/* Réseaux */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Suivez-nous</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2.5 rounded-lg bg-white/10 hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-lg bg-white/10 hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm text-white/50">
          © {new Date().getFullYear()} PAINFARCI 225 — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}