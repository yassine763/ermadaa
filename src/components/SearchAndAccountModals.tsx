import { useState, useMemo } from 'react';
import { X, Search, PackageCheck } from 'lucide-react';
import { Product, PlacedOrder, PRODUCTS } from '../data/catalog';
import { PosterVisual } from './PosterVisual';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({ open, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subLabel.toLowerCase().includes(q),
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-label="Rechercher un cadre Ermada"
      onClick={onClose}
    >
      <div
        className="animate-soft-fade w-full max-w-xl overflow-hidden rounded-[24px] bg-[#FBF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E7DFD5] px-5 py-4">
          <Search className="h-4 w-4 text-[#7B7268]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher Porsche, Mercedes, Lys, Terracotta..."
            className="flex-1 bg-transparent text-sm text-[#191816] outline-none placeholder:text-[#9A9188]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la recherche"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#EFE7DE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-4">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#6E675F]">
              Aucun cadre ne correspond à « {query} ».
            </p>
          ) : (
            <ul className="space-y-2">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex w-full items-center gap-4 rounded-2xl p-2.5 text-left transition-colors hover:bg-[#F2EAE0]"
                  >
                    <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-[#ECE8E2]">
                      <PosterVisual product={product} compact className="h-full w-full" />
                    </div>
                    <div className="flex-1">
                      <h3
                        dir={product.isRtlTitle ? 'rtl' : 'ltr'}
                        className={`text-lg font-medium text-[#191816] ${
                          product.isRtlTitle ? 'font-arabic text-right' : 'font-serif'
                        }`}
                      >
                        {product.title}
                      </h3>
                      <p className="text-xs text-[#6E675F]">{product.shortDesc}</p>
                    </div>
                    <span className="whitespace-nowrap text-xs font-semibold tabular-nums text-[#191816]">
                      Dès {product.basePriceDt} DT
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

interface AccountModalProps {
  open: boolean;
  orders: PlacedOrder[];
  onClose: () => void;
}

export function AccountModal({ open, orders, onClose }: AccountModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-label="Mon compte Ermada"
      onClick={onClose}
    >
      <div
        className="animate-soft-fade w-full max-w-md overflow-hidden rounded-[24px] bg-[#FBF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E7DFD5] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-medium">Mes commandes</h2>
            <p className="text-xs text-[#6E675F]">Suivi local de vos achats Ermada</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD4C9] hover:bg-[#EFE7DE]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[380px] overflow-y-auto p-6">
          {orders.length === 0 ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE7DE] text-[#6E675F]">
                <PackageCheck className="h-5 w-5" />
              </div>
              <p className="mt-4 font-serif text-xl">Aucune commande enregistrée</p>
              <p className="mt-2 text-xs leading-relaxed text-[#6E675F]">
                Vos prochaines commandes avec paiement à la livraison apparaîtront ici avec leur
                numéro de suivi.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li
                  key={order.orderNumber}
                  className="rounded-2xl border border-[#E7DFD5] bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C89B2B]">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-[#7B7268]">{order.createdAt}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#191816]">
                    {order.customerName} · {order.governorate}
                  </p>
                  <p className="mt-1 text-xs text-[#6E675F]">{order.itemsSummary.join(', ')}</p>
                  <p className="mt-2 text-xs font-semibold tabular-nums text-[#191816]">
                    Total : {order.totalDt} DT
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
