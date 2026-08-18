import { useState } from 'react';
import { ArrowLeft, ArrowRight, Bike, Store, MapPin, User, MessageCircle, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from './ui/Toast';
import Button from './ui/Button';
import Input from './ui/Input';
import Badge from './ui/Badge';
import { genererLienWhatsApp } from '../lib/whatsapp';

const STEPS = {
  RECAP: 'recap',
  INFOS: 'infos',
  CONFIRMATION: 'confirmation',
};

export default function Checkout({ onClose }) {
  const { cart, totalPrice, totalItems, clearCart } = useCart();
  const { showToast } = useToast();

  const [step, setStep] = useState(STEPS.RECAP);
  const [mode, setMode] = useState(null);
  const [client, setClient] = useState({
    nom: '',
    telephone: '',
    whatsapp: '',
    quartier: '',
    commune: '',
    repere: '',
  });
  const [whatsappLink, setWhatsappLink] = useState('');

  const handleModeSelect = (selectedMode) => {
    setMode(selectedMode);
    setStep(STEPS.INFOS);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!client.nom || !client.telephone) {
      showToast('Veuillez remplir votre nom et téléphone', 'error');
      return;
    }

    if (mode === 'livraison' && (!client.quartier || !client.commune)) {
      showToast('Veuillez indiquer votre quartier et commune', 'error');
      return;
    }

    // Générer le lien WhatsApp avec le message pré-rempli
    const link = genererLienWhatsApp({
      panier: cart,
      client,
      mode,
      total: totalPrice,
    });

    setWhatsappLink(link);
    setStep(STEPS.CONFIRMATION);
  };

  const handleSendWhatsApp = () => {
    // Ouvrir WhatsApp avec le message pré-rempli
    window.open(whatsappLink, '_blank');
    clearCart();
    showToast('Commande envoyée sur WhatsApp !', 'success');
  };

  const handleBack = () => {
    if (step === STEPS.INFOS) {
      setStep(STEPS.RECAP);
    } else if (step === STEPS.CONFIRMATION) {
      onClose();
    }
  };

  // Récapitulatif
  if (step === STEPS.RECAP) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-cream-dark">
            <h2 className="text-2xl font-display text-dark">Récapitulatif de commande</h2>
            <p className="text-sm text-dark-light mt-1">
              {totalItems} article{totalItems > 1 ? 's' : ''} dans votre panier
            </p>
          </div>

          <div className="p-6 space-y-4">
            {cart.map((item) => {
              const garnituresPrice = item.garnitures.reduce(
                (sum, g) => sum + g.supplement,
                0
              );
              const itemTotal = (item.prix + garnituresPrice) * item.quantite;

              return (
                <div key={item.id} className="flex gap-4 p-4 bg-cream rounded-xl">
                  <img
                    src={item.image}
                    alt={item.nom}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-dark">{item.nom}</h3>
                        <p className="text-sm text-dark-light">
                          Quantité : {item.quantite}
                        </p>
                        {item.garnitures.length > 0 && (
                          <p className="text-xs text-dark-light mt-1">
                            {item.garnitures.map((g) => g.nom).join(', ')}
                          </p>
                        )}
                      </div>
                      <span className="font-bold text-primary">
                        {itemTotal.toLocaleString('fr-FR')} F
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="flex items-center justify-between pt-4 border-t border-cream-dark">
              <span className="text-lg font-semibold text-dark">Total</span>
              <span className="text-2xl font-display text-primary">
                {totalPrice.toLocaleString('fr-FR')} F
              </span>
            </div>
          </div>

          <div className="p-6 border-t border-cream-dark">
            <h3 className="text-lg font-display text-dark mb-4">
              Mode de récupération
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleModeSelect('livraison')}
                className="p-6 rounded-xl border-2 border-cream-dark hover:border-primary hover:bg-orange-50 transition-colors text-left"
              >
                <Bike className="h-8 w-8 text-primary mb-3" />
                <h4 className="font-semibold text-dark">Livraison</h4>
                <p className="text-sm text-dark-light mt-1">
                  Nous livrons à Abidjan. Frais selon distance.
                </p>
              </button>
              <button
                onClick={() => handleModeSelect('retrait')}
                className="p-6 rounded-xl border-2 border-cream-dark hover:border-primary hover:bg-orange-50 transition-colors text-left"
              >
                <Store className="h-8 w-8 text-primary mb-3" />
                <h4 className="font-semibold text-dark">Retrait en magasin</h4>
                <p className="text-sm text-dark-light mt-1">
                  Récupérez votre commande directement au magasin.
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Formulaire infos client
  if (step === STEPS.INFOS) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-cream-dark flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={handleBack}
                className="p-2 rounded-lg hover:bg-cream-dark transition-colors"
                aria-label="Retour"
              >
                <ArrowLeft className="h-5 w-5 text-dark" />
              </button>
              <div>
                <h2 className="text-2xl font-display text-dark">
                  {mode === 'livraison' ? 'Livraison' : 'Retrait en magasin'}
                </h2>
                <p className="text-sm text-dark-light">
                  {mode === 'livraison'
                    ? 'Indiquez votre adresse de livraison'
                    : 'Vos informations pour la commande'}
                </p>
              </div>
            </div>
            <Badge variant="secondary">
              {totalPrice.toLocaleString('fr-FR')} F
            </Badge>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Informations client */}
            <div>
              <h3 className="font-semibold text-dark mb-3 flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Vos informations
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">
                    Nom complet *
                  </label>
                  <Input
                    value={client.nom}
                    onChange={(e) => setClient({ ...client, nom: e.target.value })}
                    placeholder="Ex : Aya Kouassi"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">
                    Téléphone *
                  </label>
                  <Input
                    value={client.telephone}
                    onChange={(e) => setClient({ ...client, telephone: e.target.value })}
                    placeholder="Ex : 07 07 07 07 07"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Adresse si livraison */}
            {mode === 'livraison' && (
              <div>
                <h3 className="font-semibold text-dark mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Adresse de livraison
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">
                      Commune *
                    </label>
                    <Input
                      value={client.commune}
                      onChange={(e) => setClient({ ...client, commune: e.target.value })}
                      placeholder="Ex : Cocody"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">
                      Quartier *
                    </label>
                    <Input
                      value={client.quartier}
                      onChange={(e) => setClient({ ...client, quartier: e.target.value })}
                      placeholder="Ex : Angré"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-dark mb-1">
                      Repère (optionnel)
                    </label>
                    <Input
                      value={client.repere}
                      onChange={(e) => setClient({ ...client, repere: e.target.value })}
                      placeholder="Ex : Près de la pharmacie, maison jaune"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* WhatsApp */}
            <div>
              <h3 className="font-semibold text-dark mb-3 flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                WhatsApp (pour être recontacté)
              </h3>
              <Input
                value={client.whatsapp}
                onChange={(e) => setClient({ ...client, whatsapp: e.target.value })}
                placeholder="Ex : 07 07 07 07 07 (si différent du téléphone)"
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-cream-dark">
              <div>
                <p className="text-sm text-dark-light">Total de la commande</p>
                <p className="text-2xl font-display text-primary">
                  {totalPrice.toLocaleString('fr-FR')} F
                </p>
              </div>
              <Button type="submit" size="lg">
                Continuer
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Confirmation avec WhatsApp
  if (step === STEPS.CONFIRMATION) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-display text-dark mb-2">
            Confirmez sur WhatsApp !
          </h2>
          <p className="text-dark-light mb-6">
            Cliquez sur le bouton ci-dessous pour envoyer votre commande au
            restaurant via WhatsApp. Le message est déjà pré-rempli avec tous
            les détails.
          </p>

          <div className="bg-cream rounded-xl p-4 mb-6 text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-dark-light">Mode</span>
              <span className="font-semibold text-dark">
                {mode === 'livraison' ? 'Livraison' : 'Retrait en magasin'}
              </span>
            </div>
            {mode === 'livraison' && (
              <div className="flex justify-between">
                <span className="text-dark-light">Adresse</span>
                <span className="font-semibold text-dark">
                  {client.quartier}, {client.commune}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-dark-light">Client</span>
              <span className="font-semibold text-dark">{client.nom}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-light">Total</span>
              <span className="font-bold text-primary">
                {totalPrice.toLocaleString('fr-FR')} F
              </span>
            </div>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSendWhatsApp}
            className="inline-flex items-center justify-center gap-2 w-full bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition-colors shadow-md"
          >
            <Send className="h-5 w-5" />
            Envoyer sur WhatsApp
          </a>

          <button
            onClick={onClose}
            className="mt-4 text-sm text-dark-light hover:text-dark transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }

  return null;
}