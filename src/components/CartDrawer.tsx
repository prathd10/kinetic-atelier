import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPrice, type CurrencyCode } from '../utils/currency';

export interface CartItem {
  product: Product;
  size: string;
  colorName: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemove: (index: number) => void;
  onClear: () => void;
}

const FREE_SHIPPING_THRESHOLD = 300;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClear();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A0A0A]/60 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAFAFA] h-full border-l border-[#0A0A0A] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-extrabold uppercase tracking-wider">
              YOUR BAG ({items.reduce((s, i) => s + i.quantity, 0)})
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="p-2 hover:bg-[#ECECEC] transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="mt-4">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#555555] mb-2">
              {remaining === 0
                ? 'UNLOCKED: COMPLIMENTARY EXPRESS SHIPPING'
                : `ADD ${formatPrice(remaining, currency)} FOR COMPLIMENTARY EXPRESS SHIPPING`}
            </p>
            <div className="w-full h-1 bg-[#E5E5E5]">
              <div
                className="h-full bg-[#0A0A0A] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-[#0A0A0A] mb-4" />
              <h4 className="font-display text-xl font-bold uppercase">ORDER CONFIRMED</h4>
              <p className="mt-2 text-xs font-mono text-[#666666] uppercase tracking-wider">
                DEMO CHECKOUT COMPLETE // THANK YOU
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-mono text-xs uppercase tracking-widest text-[#777777]">
                YOUR BAG IS EMPTY
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 px-6 py-3 bg-[#0A0A0A] text-[#FAFAFA] font-mono text-xs uppercase tracking-widest cursor-pointer"
              >
                EXPLORE COLLECTION
              </button>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.size}-${item.colorName}`}
                className="flex gap-4 pb-5 border-b border-[#E5E5E5]"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover bg-[#ECECEC] shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-xs font-bold uppercase tracking-wide">
                        {item.product.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemove(idx)}
                        className="text-[#888888] hover:text-[#0A0A0A] cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] font-mono text-[#666666] uppercase">
                      {item.colorName} · SIZE {item.size}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[#D4D4D4]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        className="p-1.5 hover:bg-[#ECECEC] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-mono">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        className="p-1.5 hover:bg-[#ECECEC] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-mono text-xs font-medium">
                      {formatPrice(item.product.price * item.quantity, currency)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-6 border-t border-[#E5E5E5] bg-[#F5F5F3]">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#666666]">
                SUBTOTAL
              </span>
              <span className="font-mono text-lg font-semibold">{formatPrice(subtotal, currency)}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-4 bg-[#0A0A0A] text-[#FAFAFA] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#222222] transition-colors flex items-center justify-center cursor-pointer"
            >
              <span>PROCEED TO CHECKOUT</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
