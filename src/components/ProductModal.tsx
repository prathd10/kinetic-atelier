import React, { useState, useMemo, useEffect } from 'react';
import { X, Check, Ruler } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { formatPrice, type CurrencyCode } from '../utils/currency';

interface ProductModalProps {
  product: Product;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, colorName: string) => void;
  onSelectProduct: (product: Product) => void;
}

const SIZE_CHART_CM = [
  { size: 'S', chest: '116', length: '70', shoulder: '54' },
  { size: 'M', chest: '122', length: '72', shoulder: '56' },
  { size: 'L', chest: '128', length: '74', shoulder: '58' },
  { size: 'XL', chest: '134', length: '76', shoulder: '60' },
];

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  currency,
  onClose,
  onAddToCart,
  onSelectProduct,
}) => {
  const [activeImage, setActiveImage] = useState<'front' | 'back'>('front');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [added, setAdded] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setActiveImage('front');
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[1] || product.sizes[0]);
    setSizeGuideOpen(false);
  }, [product]);

  const pairings = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    ).slice(0, 3);
  }, [product]);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor.name);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const views = [
    { key: 'front' as const, label: 'front', src: product.image },
    { key: 'back' as const, label: 'back', src: product.hoverImage },
  ];

  return (
    <div
      className="fixed inset-0 z-40 bg-[#0A0A0A]/80 backdrop-blur-sm flex items-center justify-center p-0 md:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAFAFA] border border-[#0A0A0A] grid grid-cols-1 lg:grid-cols-12 max-h-[100dvh] md:max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute top-6 right-6 md:top-7 md:right-7 lg:top-4 lg:right-4 z-20 w-9 h-9 bg-[#FAFAFA]/85 backdrop-blur-sm text-[#0A0A0A] flex items-center justify-center hover:bg-[#FAFAFA] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Editorial Product Photography */}
        <div className="lg:col-span-7 relative bg-[#FAFAFA] p-3 md:p-4 lg:pr-0">
          <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[580px] lg:h-full lg:min-h-[580px] overflow-hidden bg-[#ECECEC] border border-[#E5E5E5]">
            {views.map((v) => (
              <img
                key={v.key}
                src={v.src}
                alt={`${product.name} — ${v.label}`}
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
                  activeImage === v.key ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}

            {/* Thumbnail switcher */}
            <div className="absolute bottom-3 left-3 md:bottom-5 md:left-5 flex gap-2">
              {views.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => setActiveImage(v.key)}
                  aria-label={`Show ${v.label} view`}
                  aria-pressed={activeImage === v.key}
                  className={`w-11 h-14 md:w-14 md:h-[4.5rem] overflow-hidden bg-[#FAFAFA] border-2 transition-all cursor-pointer ${
                    activeImage === v.key
                      ? 'border-[#0A0A0A]'
                      : 'border-[#FAFAFA]/70 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={v.src} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="lg:col-span-5 px-6 pt-3 md:px-10 md:pt-6 md:pb-10 lg:pt-10 flex flex-col justify-between bg-[#FAFAFA]">
          <div>
            <div className="flex items-start justify-between gap-4 lg:pr-12">
              <h2 className="min-w-0 font-display text-[clamp(1.25rem,6vw,1.5rem)] md:text-3xl font-extrabold uppercase tracking-tight leading-tight">
                {product.name}
              </h2>
              <p className="shrink-0 pt-0.5 md:pt-1.5 font-mono text-base md:text-xl font-medium text-[#0A0A0A]">
                {formatPrice(product.price, currency)}
              </p>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#444444]">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest mb-2.5">
                <span className="text-[#666666]">COLORWAY</span>
                <span className="text-[#0A0A0A] font-medium">{selectedColor.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c) => {
                  const active = c.name === selectedColor.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      title={c.name}
                      className={`w-9 h-9 border transition-transform cursor-pointer ${
                        active ? 'border-[#0A0A0A] scale-105 ring-1 ring-[#0A0A0A] ring-offset-2' : 'border-[#D4D4D4]'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest mb-2.5">
                <span className="text-[#666666]">SELECT SIZE</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen((v) => !v)}
                  className="text-[#0A0A0A] underline cursor-pointer inline-flex items-center gap-1"
                >
                  <Ruler className="w-3 h-3" />
                  <span>SIZE GUIDE</span>
                </button>
              </div>

              {sizeGuideOpen && (
                <div className="mb-4 p-3 bg-[#F2F2F0] border border-[#D4D4D4]">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#666666] mb-2">
                    GARMENT MEASUREMENTS (CM)
                  </p>
                  <div className="grid grid-cols-4 text-[11px] font-mono border-b border-[#D4D4D4] pb-1 text-[#666666]">
                    <span>SIZE</span>
                    <span>CHEST</span>
                    <span>LENGTH</span>
                    <span>SHOULDER</span>
                  </div>
                  {SIZE_CHART_CM.map((row) => (
                    <div key={row.size} className="grid grid-cols-4 text-[11px] font-mono py-1">
                      <span className="font-semibold">{row.size}</span>
                      <span>{row.chest}</span>
                      <span>{row.length}</span>
                      <span>{row.shoulder}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0A0A0A] text-[#FAFAFA] border-[#0A0A0A]'
                          : 'bg-transparent text-[#0A0A0A] border-[#D4D4D4] hover:border-[#0A0A0A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specs */}
            <div className="mt-7 pt-5 border-t border-[#E5E5E5]">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#666666] mb-2.5">
                SPECIFICATIONS
              </p>
              <ul className="grid grid-cols-2 gap-y-1.5 gap-x-3 text-xs text-[#333333]">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-[#0A0A0A]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Complete the Look */}
            <div className="mt-7 pt-5 border-t border-[#E5E5E5]">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#666666] mb-3">
                COMPLETE THE LOOK
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {pairings.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="text-left group cursor-pointer"
                  >
                    <div className="aspect-[3/4] bg-[#ECECEC] overflow-hidden border border-[#E5E5E5]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] font-display font-bold uppercase truncate">
                      {item.name}
                    </p>
                    <p className="text-[10px] font-mono text-[#666666]">
                      {formatPrice(item.price, currency)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 -mx-6 px-6 pb-6 md:static md:mx-0 md:px-0 md:pb-0 mt-8 pt-4 md:pt-6 border-t border-[#E5E5E5] bg-[#FAFAFA]">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full py-4 bg-[#0A0A0A] text-[#FAFAFA] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#222222] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <span>ADD TO BAG</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
