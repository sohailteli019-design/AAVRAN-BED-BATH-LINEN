import { useEffect } from 'react';
import { MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../data/products';
import { ResilientImage } from './ResilientImage';

export interface CartItem extends Product {
  qty: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: CartDrawerProps) {
  const total = items.reduce((sum, item) => sum + (item.price ?? 0) * item.qty, 0);
  const hasPricedItems = items.some((item) => item.price !== undefined);
  const hasUnpricedItems = items.some((item) => item.price === undefined);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const buildWhatsAppUrl = () => {
    if (items.length === 0) {
      return 'https://wa.me/918454876476?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20AAVRAN%20Bed%20%26%20Bath%20Linen.';
    }
    const lines = items.map((item, index) => {
      if (item.price === undefined) {
        return `${index + 1}. ${item.brand} ${item.title} (Qty: ${item.qty})`;
      }
      return `${index + 1}. ${item.brand} ${item.title} (${item.qty} × ₹${item.price.toLocaleString('en-IN')}) = ₹${(
        item.price * item.qty
      ).toLocaleString('en-IN')}`;
    });
    const totalLine = hasPricedItems
      ? `\n\nTotal: ₹${total.toLocaleString('en-IN')}${hasUnpricedItems ? ' (+ Curtain enquiry)' : ''}`
      : '';
    const message = `Hi AAVRAN, I want to enquire/order:\n${lines.join('\n')}${totalLine}`;
    return `https://wa.me/918454876476?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-[#2C2A26]/45 transition-opacity duration-250 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-over Cart Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your shopping cart"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-[400px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E2D9]">
          <h3 className="font-display text-xl font-semibold text-[#2C2A26]">Your Cart</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#6B6560] hover:bg-[#F3EFE9] hover:text-[#2C2A26] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center text-[#6B6560] py-10">
              <ShoppingBag className="w-10 h-10 text-[#C9A87C] mb-3" strokeWidth={1.5} />
              <p className="font-medium text-[#2C2A26] mb-1">Your cart is empty</p>
              <p className="text-sm max-w-[240px]">
                Explore our bedsheets, towels, and bath mats to add items for WhatsApp ordering.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8E2D9]">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F3EFE9] shrink-0">
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      fallbackLabel={item.title}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#8B5E3C] font-medium">
                      {item.brand}
                    </p>
                    <h4 className="text-sm font-semibold text-[#2C2A26] truncate mb-1">
                      {item.title}
                    </h4>
                    {item.price !== undefined && (
                      <p className="text-sm font-medium text-[#2C2A26] tabular-nums mb-2.5">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#E8E2D9] rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="w-7 h-7 flex items-center justify-center text-sm text-[#2C2A26] hover:bg-[#F3EFE9] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="w-7 h-7 flex items-center justify-center text-sm text-[#2C2A26] hover:bg-[#F3EFE9] cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.title} from cart`}
                        className="inline-flex items-center gap-1 text-xs text-[#6B6560] hover:text-[#B91C1C] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-6 py-5 border-t border-[#E8E2D9] bg-[#FAF8F5]">
          {hasPricedItems && (
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-[#6B6560]">Subtotal</span>
              <strong className="text-lg font-semibold text-[#2C2A26] tabular-nums">
                ₹{total.toLocaleString('en-IN')}
              </strong>
            </div>
          )}
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] px-6 py-3 rounded-full bg-[#8B5E3C] hover:bg-[#6D4A2F] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </aside>
    </>
  );
}
