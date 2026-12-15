import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
  type ServiceCategoryName,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface PortfolioSectionProps {
  onRequestSimilarQuote: (category: ServiceCategoryName, referenceTitle: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onRequestSimilarQuote,
}) => {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const activeLightboxIndex = lightboxItem
    ? PORTFOLIO_ITEMS.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lightboxItem) return;
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxItem(PORTFOLIO_ITEMS[(activeLightboxIndex + 1) % PORTFOLIO_ITEMS.length]);
      } else if (e.key === 'ArrowLeft') {
        setLightboxItem(
          PORTFOLIO_ITEMS[
            (activeLightboxIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length
          ]
        );
      }
    };
    if (lightboxItem) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem, activeLightboxIndex]);

  return (
    <section
      id="work"
      className="py-20 sm:py-24 lg:py-28 bg-[#121110] text-white bg-studio-grid-dark border-b border-[#2A2825]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#FF7A4D]">
                Our Work · Verified Client Pieces
              </span>
            </div>
            <h2
              className="font-display font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)', textWrap: 'balance' }}
            >
              Crafted in Our{' '}
              <span className="font-editorial italic font-semibold text-[#FF7A4D]">
                Studio
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A8A39A] max-w-sm leading-relaxed">
            Genuine completed project photographs showcasing branding treatment, finishes, and
            presentation.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#1D1C1A] border border-white/10 rounded-lg mb-12 w-fit max-w-full"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#E04D1C] text-white'
                    : 'text-[#B6B0A6] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Photography-Dominated Editorial Grid */}
        {visibleItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
            {visibleItems.map((item, idx) => {
              const spanClass =
                activeFilter === 'All'
                  ? idx === 0 || idx === 3
                    ? 'lg:col-span-6'
                    : idx === 1 || idx === 2
                    ? 'lg:col-span-3'
                    : 'lg:col-span-6'
                  : 'lg:col-span-4';

              const aspectClass =
                activeFilter === 'All' && (idx === 0 || idx === 3 || idx === 4 || idx === 5)
                  ? 'aspect-[4/4.3]'
                  : 'aspect-[4/5]';

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setLightboxItem(item)}
                  className={`group relative ${spanClass} ${aspectClass} rounded-2xl overflow-hidden bg-white border border-white/15 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04D1C]`}
                >
                  <ProductImage
                    src={item.imagePath}
                    alt={item.imageAlt}
                    title={item.title}
                    cropPhoneChrome={item.cropPhoneChrome}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 sm:p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF7A4D]">
                          {item.category}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-bold text-white mt-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#D6D1C8] mt-1 line-clamp-1">
                          {item.finish}
                        </p>
                      </div>
                      <span
                        className="w-9 h-9 rounded-lg bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#1A1917] border border-white/10 rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-wider text-[#FF7A4D] mb-2">
              {activeFilter}
            </p>
            <h3 className="font-display text-xl font-bold text-white">
              Additional Project Archive Upon Request
            </h3>
            <p className="text-sm sm:text-base text-[#B6B0A6] mt-2 leading-relaxed">
              Our published online gallery currently highlights completed bags, packaging, and
              apparel pieces. Contact us to enquire about {activeFilter}.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onRequestSimilarQuote(
                    'Other Custom Printing Services',
                    `${activeFilter} Enquiry`
                  )
                }
                className="min-h-[42px] px-5 py-2.5 text-xs font-semibold text-white bg-[#E04D1C] hover:bg-[#C84014] rounded-lg transition-colors cursor-pointer"
              >
                Request {activeFilter} Quote
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="min-h-[42px] px-4 py-2.5 text-xs font-semibold text-white border border-white/20 hover:border-white rounded-lg transition-colors cursor-pointer"
              >
                View All Verified Work
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Full-Size Lightbox Viewer */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="bg-[#161513] text-white border border-white/15 rounded-2xl max-w-4xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7 bg-white flex items-center justify-center aspect-[4/5] max-h-[75vh] w-full overflow-hidden">
              <ProductImage
                src={lightboxItem.imagePath}
                alt={lightboxItem.imageAlt}
                title={lightboxItem.title}
                cropPhoneChrome={lightboxItem.cropPhoneChrome}
                priority
                className="w-full h-full"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#FF7A4D]">
                      {lightboxItem.category}
                    </p>
                    <h3
                      id="lightbox-title"
                      className="font-display text-xl sm:text-2xl font-bold text-white mt-1.5"
                    >
                      {lightboxItem.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close image viewer"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#201F1D] text-white hover:bg-[#2B2926] shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#C9C3B8] mt-4 leading-relaxed">
                  {lightboxItem.note}
                </p>

                <dl className="mt-6 pt-5 border-t border-white/10 space-y-3 text-xs">
                  <div>
                    <dt className="text-[#8A857C] uppercase tracking-wider font-mono">
                      Branding Treatment
                    </dt>
                    <dd className="text-white mt-1">{lightboxItem.treatment}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8A857C] uppercase tracking-wider font-mono">
                      Finish &amp; Surface
                    </dt>
                    <dd className="text-white mt-1">{lightboxItem.finish}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    const target = lightboxItem;
                    setLightboxItem(null);
                    onRequestSimilarQuote(target.serviceCategory, target.title);
                  }}
                  className="w-full min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-[#E04D1C] hover:bg-[#C84014] rounded-lg transition-colors cursor-pointer"
                >
                  Request a Similar Quote
                </button>

                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(
                        PORTFOLIO_ITEMS[
                          (activeLightboxIndex - 1 + PORTFOLIO_ITEMS.length) %
                            PORTFOLIO_ITEMS.length
                        ]
                      )
                    }
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white hover:text-[#FF7A4D] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>
                  <span className="font-mono text-xs text-[#A8A39A] tabular-nums">
                    {activeLightboxIndex + 1} / {PORTFOLIO_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(
                        PORTFOLIO_ITEMS[(activeLightboxIndex + 1) % PORTFOLIO_ITEMS.length]
                      )
                    }
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white hover:text-[#FF7A4D] cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
