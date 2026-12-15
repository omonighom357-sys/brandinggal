import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Eye, X } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS_LIST,
  type ProductFilterCategory,
  type ProductItem,
  type ServiceCategoryName,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductsSectionProps {
  activeCategory: ProductFilterCategory;
  onCategoryChange: (category: ProductFilterCategory) => void;
  onRequestQuote: (category: ServiceCategoryName, productName?: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onRequestQuote,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS_LIST
      : PRODUCTS_LIST.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
      }
    };
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProduct]);

  return (
    <section
      id="products"
      className="py-20 sm:py-24 lg:py-28 bg-[#ECE6DA] border-b border-[#D8D0C2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#C84014]">
                Merchandise Collection
              </span>
            </div>
            <h2
              className="font-display font-bold tracking-tight text-[#141413] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)', textWrap: 'balance' }}
            >
              Curated{' '}
              <span className="font-editorial italic font-semibold text-[#E04D1C]">
                Product
              </span>{' '}
              Showcase
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#DFD8CA] rounded-lg w-fit max-w-full"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#141413] text-white'
                      : 'text-[#4B4944] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Merchandise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <motion.article
              key={product.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-[#DED7CA] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#141413]"
            >
              <div>
                <div className="relative aspect-[4/5] w-full bg-white border-b border-[#EFEAE0] overflow-hidden">
                  <ProductImage
                    src={product.imagePath}
                    alt={product.imageAlt}
                    title={product.name}
                    cropPhoneChrome={product.cropPhoneChrome}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />

                  {/* Subtle hover quick-inspect bar */}
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="absolute bottom-3 left-3 right-3 min-h-[38px] px-3.5 py-2 rounded-lg bg-[#141413]/90 text-white text-xs font-medium flex items-center justify-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-200 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Inspect Product Details
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5C5A55] mb-2">
                    <span className="font-mono uppercase tracking-wider text-[11px] text-[#E04D1C]">
                      {product.category}
                    </span>
                    <span className="text-xs font-medium text-[#5C5A55]">Request a Quote</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#141413] leading-snug">
                    {product.name}
                  </h3>

                  <p className="text-sm text-[#5C5A55] mt-1.5 leading-relaxed">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#F4F0E8] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#141413] bg-[#F7F3EB] border border-[#DED7CA] hover:border-[#141413] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => onRequestQuote(product.serviceCategory, product.name)}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#141413] hover:bg-[#E04D1C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request a Quote
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141413]/70 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="bg-[#F7F3EB] border border-[#DED7CA] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-5 bg-white border-b md:border-b-0 md:border-r border-[#DED7CA] aspect-[4/5] md:aspect-auto">
              <ProductImage
                src={selectedProduct.imagePath}
                alt={selectedProduct.imageAlt}
                title={selectedProduct.name}
                cropPhoneChrome={selectedProduct.cropPhoneChrome}
                className="w-full h-full"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#E04D1C]">
                      {selectedProduct.category}
                    </p>
                    <h3
                      id="product-modal-title"
                      className="font-display text-2xl font-bold text-[#141413] mt-1.5"
                    >
                      {selectedProduct.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Close product details"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DED7CA] bg-white text-[#141413] hover:bg-[#EFEAE0] shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed mt-4">
                  {selectedProduct.detailOverview}
                </p>

                <div className="mt-6 pt-5 border-t border-[#DED7CA]">
                  <p className="text-xs font-semibold text-[#141413] mb-1.5">
                    Ideal Applications
                  </p>
                  <p className="text-sm text-[#5C5A55]">
                    {selectedProduct.brandingApplications.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-5 border-t border-[#DED7CA]">
                  <p className="text-xs font-semibold text-[#141413] mb-1">
                    Pricing
                  </p>
                  <p className="text-sm text-[#5C5A55]">
                    Request a Quote — Tailored to your quantity and artwork specifications.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedProduct;
                    setSelectedProduct(null);
                    onRequestQuote(target.serviceCategory, target.name);
                  }}
                  className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#E04D1C] hover:bg-[#C84014] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request a Quote
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#5C5A55] hover:text-[#141413] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
