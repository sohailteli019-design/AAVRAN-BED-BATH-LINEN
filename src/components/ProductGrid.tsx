import { useState } from 'react';
import { Check, Eye, Plus, X } from 'lucide-react';
import { Product, ProductCategory, PRODUCTS } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductGridProps {
  selectedCategory: ProductCategory | 'All';
  onSelectCategory: (category: ProductCategory | 'All') => void;
  onAddToCart: (product: Product, quantity?: number) => void;
}

const FILTER_OPTIONS: Array<ProductCategory | 'All'> = [
  'All',
  'Headboards',
  'Sofas',
  'Mattresses',
  'Curtains',
  'Bedsheets',
  'Bath Towels',
  'Bath Mats',
  'Cushions',
  'Dohars & Comforters',
  'Pillow Covers',
  'Bathrobes & Spa',
  'Diwan Sets',
];

export function ProductGrid({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
}: ProductGridProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<number | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const handleAdd = (product: Product, quantity = 1) => {
    onAddToCart(product, quantity);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setQuickViewQty(1);
  };

  return (
    <section id="products" className="bg-[#FAF8F5] py-20 md:py-24">
      <div className="max-w-[1200px] w-[92%] mx-auto">
        <div className="flex flex-col gap-5 mb-10">
          <div>
            <h2
              className="font-display font-semibold text-[#2C2A26] mb-2"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', textWrap: 'balance' }}
            >
              Featured Products
            </h2>
            <p className="text-[#6B6560] text-base">
              Curated bed &amp; bath linen, headboards, sofas, mattresses, and curtains
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EFE9] rounded-xl border border-[#E8E2D9] self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(option)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8B5E3C] ${
                    isSelected
                      ? 'bg-white text-[#2C2A26] shadow-xs'
                      : 'text-[#6B6560] hover:text-[#2C2A26]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Balanced Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            return (
              <article
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden border border-[#E8E2D9] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(44,42,38,0.08)] flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#F3EFE9] overflow-hidden">
                  <ResilientImage
                    src={product.image}
                    alt={`${product.brand} ${product.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={product.title}
                  />
                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    aria-label={`Quick view ${product.title}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full bg-white/95 text-[#2C2A26] text-xs font-medium shadow-sm opacity-95 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer hover:bg-[#2C2A26] hover:text-white"
                  >
                    <Eye className="w-3.5 h-3.5" strokeWidth={1.8} />
                    <span>Details</span>
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Clean unboxed typographic metadata */}
                    <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#8B5E3C] mb-1.5">
                      <span>{product.brand}</span>
                      {product.tag && (
                        <>
                          <span aria-hidden="true" className="text-[#C9A87C]">·</span>
                          <span className="text-[#6B6560]">{product.tag}</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#2C2A26] leading-snug mb-1">
                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className="text-left hover:text-[#8B5E3C] transition-colors cursor-pointer"
                      >
                        {product.title}
                      </button>
                    </h3>

                    <p className="text-xs text-[#6B6560] mb-4">{product.size}</p>
                  </div>

                  <div>
                    {product.price !== undefined && (
                      <div className="flex items-baseline gap-2.5 mb-4">
                        <span className="text-lg font-semibold text-[#2C2A26] tabular-nums">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        {product.oldPrice !== undefined && (
                          <span className="text-sm text-[#6B6560] line-through tabular-nums">
                            ₹{product.oldPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C] ${
                        isAdded
                          ? 'bg-[#2C2A26] text-white'
                          : 'bg-[#F3EFE9] text-[#2C2A26] hover:bg-[#8B5E3C] hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" strokeWidth={2} />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" strokeWidth={2} />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2A26]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E8E2D9] grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#F3EFE9]">
              <ResilientImage
                src={quickViewProduct.image}
                alt={`${quickViewProduct.brand} ${quickViewProduct.title}`}
                className="w-full h-full object-cover"
                fallbackLabel={quickViewProduct.title}
              />
            </div>

            <div className="p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#8B5E3C]">
                    <span>{quickViewProduct.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6B6560]">{quickViewProduct.category}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label="Close product details"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[#6B6560] hover:bg-[#F3EFE9] hover:text-[#2C2A26] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 id="quickview-title" className="font-display text-2xl font-semibold text-[#2C2A26] mb-2">
                  {quickViewProduct.title}
                </h3>

                {quickViewProduct.price !== undefined && (
                  <div className="flex items-baseline gap-3 mb-5">
                    <span className="text-xl font-semibold text-[#2C2A26] tabular-nums">
                      ₹{quickViewProduct.price.toLocaleString('en-IN')}
                    </span>
                    {quickViewProduct.oldPrice !== undefined && (
                      <span className="text-sm text-[#6B6560] line-through tabular-nums">
                        ₹{quickViewProduct.oldPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                )}

                <dl className="space-y-2.5 text-sm border-t border-[#E8E2D9] pt-4 mb-6">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B6560]">Dimensions</dt>
                    <dd className="text-[#2C2A26] font-medium text-right">{quickViewProduct.size}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B6560]">Material</dt>
                    <dd className="text-[#2C2A26] font-medium text-right">{quickViewProduct.fabric}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B6560]">Availability</dt>
                    <dd className="text-[#2C2A26] font-medium text-right">In Store &amp; WhatsApp Order</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between border border-[#E8E2D9] rounded-lg px-3 py-1.5">
                  <span className="text-sm text-[#6B6560]">Quantity</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-md bg-[#F3EFE9] text-[#2C2A26] font-medium hover:bg-[#E8E2D9] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold tabular-nums w-6 text-center">
                      {quickViewQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuickViewQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-md bg-[#F3EFE9] text-[#2C2A26] font-medium hover:bg-[#E8E2D9] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handleAdd(quickViewProduct, quickViewQty);
                    setQuickViewProduct(null);
                  }}
                  className="w-full min-h-[44px] px-5 py-3 rounded-full bg-[#8B5E3C] hover:bg-[#6D4A2F] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {quickViewProduct.price !== undefined
                    ? `Add to Cart · ₹${(quickViewProduct.price * quickViewQty).toLocaleString('en-IN')}`
                    : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
