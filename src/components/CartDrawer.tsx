import { useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight, ShoppingBag } from 'lucide-react';
import { CartItem, PlacedOrder, PRODUCTS, TUNISIA_GOVERNORATES } from '../data/catalog';
import { PosterVisual } from './PosterVisual';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: PlacedOrder) => void;
}

const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_FEE = 8;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState('Tunis');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPriceDt * item.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
    }
    setError('');
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('Veuillez compléter votre nom, téléphone et adresse de livraison.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Veuillez saisir un numéro de téléphone tunisien valide (8 chiffres).');
      return;
    }
    setError('');

    const order: PlacedOrder = {
      orderNumber: `ERM-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      governorate,
      address: address.trim(),
      totalDt: total,
      itemsCount: items.reduce((acc, i) => acc + i.quantity, 0),
      itemsSummary: items.map((i) => `${i.quantity}× ${i.title} (${i.sizeLabel})`),
    };

    setConfirmedOrder(order);
    onPlaceOrder(order);
    setStep('confirmed');
    setCustomerName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px] transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-label="Panier Ermada"
    >
      <button
        type="button"
        aria-label="Fermer le panier"
        className="flex-1 cursor-default"
        onClick={handleClose}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-[#FBF8F4] text-[#191816] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E7DFD5] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-medium leading-none">
              {step === 'cart' && 'Votre panier'}
              {step === 'checkout' && 'Livraison'}
              {step === 'confirmed' && 'Commande confirmée'}
            </h2>
            <p className="mt-1 text-xs text-[#6E675F]">
              {step === 'cart' && `${items.reduce((a, b) => a + b.quantity, 0)} article(s)`}
              {step === 'checkout' && 'Paiement à la livraison partout en Tunisie'}
              {step === 'confirmed' && 'Merci pour votre confiance'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD4C9] text-[#191816] transition-colors hover:bg-[#EFE7DE]"
            aria-label="Fermer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C89B2B]/15 text-[#9C7618]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B2B]">
                Commande {confirmedOrder.orderNumber}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal">
                Merci {confirmedOrder.customerName}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6E675F]">
                Votre commande est en cours de préparation en Tunisie. Notre équipe vous
                contactera au <span className="font-medium text-[#191816]">{confirmedOrder.phone}</span>{' '}
                avant la livraison à {confirmedOrder.governorate}.
              </p>

              <div className="mt-7 w-full rounded-2xl border border-[#E7DFD5] bg-white p-5 text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6E675F]">
                  Récapitulatif
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#191816]">
                  {confirmedOrder.itemsSummary.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between border-t border-[#EFE7DE] pt-3 text-sm font-semibold tabular-nums">
                  <span>Total à régler à la livraison</span>
                  <span>{confirmedOrder.totalDt} DT</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#161513] px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-transform hover:scale-[1.01]"
              >
                Continuer la visite
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE7DE] text-[#6E675F]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 font-serif text-2xl">Votre panier est vide</p>
              <p className="mt-2 max-w-[240px] text-sm text-[#6E675F]">
                Découvrez nos 12 créations Ermada : Botanique, Automobile et Calligraphie.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-full bg-[#161513] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white"
              >
                Voir les collections
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#F1E9E0] px-4 py-3">
                <div className="flex items-center justify-between text-xs text-[#4C453E]">
                  <span>
                    {remainingForFree === 0
                      ? 'Livraison gratuite débloquée'
                      : `Plus que ${remainingForFree} DT pour la livraison gratuite`}
                  </span>
                  <span className="font-medium tabular-nums">{progressPct}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DDD3C7]">
                  <div
                    className="h-full rounded-full bg-[#C89B2B] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-[#EAE2D8]">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#ECE8E2]">
                      <PosterVisual
                        product={
                          PRODUCTS.find((p) => p.id === item.productId) ?? {
                            ...PRODUCTS[0],
                            title: item.title,
                            image: item.image,
                            imageAlt: item.title,
                            artworkVariant: item.artworkVariant,
                          }
                        }
                        compact
                        className="h-full w-full"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg font-medium leading-tight">
                            {item.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="text-[#8B837A] transition-colors hover:text-[#191816]"
                            aria-label={`Supprimer ${item.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-[#6E675F]">
                          {item.sizeLabel} · {item.frameLabel}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#DDD4C9] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-l-full text-[#191816] hover:bg-[#F7F1EB]"
                            aria-label="Réduire la quantité"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-r-full text-[#191816] hover:bg-[#F7F1EB]"
                            aria-label="Augmenter la quantité"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold tabular-nums">
                          {item.unitPriceDt * item.quantity} DT
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="ermada-checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              {error && (
                <p className="rounded-xl border border-[#C89B2B]/50 bg-[#C89B2B]/10 px-4 py-3 text-xs text-[#6B4F0D]">
                  {error}
                </p>
              )}
              <div>
                <label htmlFor="cod-name" className="block text-xs font-medium text-[#4C453E]">
                  Nom complet
                </label>
                <input
                  id="cod-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex: Amine Ben Salem"
                  className="mt-1.5 w-full rounded-xl border border-[#DDD4C9] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#C89B2B]"
                />
              </div>
              <div>
                <label htmlFor="cod-phone" className="block text-xs font-medium text-[#4C453E]">
                  Téléphone
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex: 52 123 456"
                  className="mt-1.5 w-full rounded-xl border border-[#DDD4C9] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#C89B2B]"
                />
              </div>
              <div>
                <label htmlFor="cod-gov" className="block text-xs font-medium text-[#4C453E]">
                  Gouvernorat
                </label>
                <select
                  id="cod-gov"
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DDD4C9] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#C89B2B]"
                >
                  {TUNISIA_GOVERNORATES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cod-address" className="block text-xs font-medium text-[#4C453E]">
                  Adresse complète
                </label>
                <textarea
                  id="cod-address"
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rue, résidence, appartement ou point de repère"
                  className="mt-1.5 w-full rounded-xl border border-[#DDD4C9] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#C89B2B]"
                />
              </div>
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="text-xs font-medium text-[#6E675F] underline underline-offset-4 hover:text-[#191816]"
              >
                Retour au panier
              </button>
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#E7DFD5] bg-white px-6 py-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6E675F]">
                <span>Sous-total</span>
                <span className="tabular-nums">{subtotal} DT</span>
              </div>
              <div className="flex justify-between text-[#6E675F]">
                <span>Livraison (Tunisie)</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Gratuite' : `${shipping} DT`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EFE7DE] pt-2.5 text-base font-semibold text-[#191816]">
                <span>Total</span>
                <span className="tabular-nums">{total} DT</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 flex w-full items-center justify-between rounded-full bg-[#161513] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2A2824]"
              >
                <span>Passer la commande</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#161513]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            ) : (
              <button
                type="submit"
                form="ermada-checkout-form"
                className="mt-4 flex w-full items-center justify-between rounded-full bg-[#161513] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2A2824]"
              >
                <span>Confirmer la commande</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A537] text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
