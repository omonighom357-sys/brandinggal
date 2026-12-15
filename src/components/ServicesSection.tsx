import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICES_LIST,
  type ProductFilterCategory,
  type ServiceCategoryName,
  type ServiceItem,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ServicesSectionProps {
  onExploreService: (filter: ProductFilterCategory) => void;
  onQuoteService: (category: ServiceCategoryName) => void;
}

const ServiceActions: React.FC<{
  service: ServiceItem;
  dark?: boolean;
  onExploreService: (filter: ProductFilterCategory) => void;
  onQuoteService: (category: ServiceCategoryName) => void;
}> = ({ service, dark = false, onExploreService, onQuoteService }) => (
  <div className="mt-5 flex flex-wrap items-center gap-4">
    <button
      type="button"
      onClick={() => onQuoteService(service.title)}
      className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        dark
          ? 'text-white bg-[#E04D1C] hover:bg-[#C84014]'
          : 'text-white bg-[#141413] hover:bg-[#E04D1C]'
      }`}
    >
      Request a Quote
    </button>
    <button
      type="button"
      onClick={() => onExploreService(service.productFilter)}
      className={`min-h-[40px] inline-flex items-center gap-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        dark ? 'text-[#D6D1C8] hover:text-white' : 'text-[#5C5A55] hover:text-[#141413]'
      }`}
    >
      Explore Items
      <ArrowUpRight className="w-3.5 h-3.5" />
    </button>
  </div>
);

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onExploreService,
  onQuoteService,
}) => {
  const flagship = SERVICES_LIST.slice(0, 3);
  const studioGrid = SERVICES_LIST.slice(3, 8);
  const bespoke = SERVICES_LIST[8];

  return (
    <section
      id="services"
      className="py-20 sm:py-24 lg:py-28 bg-[#F7F3EB] border-b border-[#DED7CA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#C84014]">
                Capabilities
              </span>
            </div>
            <h2
              className="font-display font-bold tracking-tight text-[#141413] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)', textWrap: 'balance' }}
            >
              Curated Printing &amp;{' '}
              <span className="font-editorial italic font-semibold text-[#E04D1C]">
                Merchandise
              </span>{' '}
              Lines
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5C5A55] max-w-sm leading-relaxed">
            Nine specialized disciplines structured for retail labels, corporate teams, and custom
            brand launches.
          </p>
        </div>

        {/* Tier 1: Flagship Disciplines as Borderless Editorial Split Spreads */}
        <div className="divide-y divide-[#DED7CA] border-t border-b border-[#DED7CA]">
          {flagship.map((service, idx) => {
            const reversed = idx === 1;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="group py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[4/3] sm:aspect-[16/11] w-full rounded-2xl overflow-hidden bg-white border border-[#DED7CA]">
                    <ProductImage
                      src={service.imagePath}
                      alt={service.imageAlt}
                      title={service.title}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="font-mono text-xs text-[#E04D1C] tabular-nums">
                    {service.index} · {service.shortLabel}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] mt-3 leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C5A55] mt-3 max-w-lg leading-relaxed">
                    {service.description}
                  </p>
                  <ServiceActions
                    service={service}
                    onExploreService={onExploreService}
                    onQuoteService={onQuoteService}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Tier 2: Disciplines 04–08 as Unboxed Gallery Plates */}
        <div className="pt-14 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-12">
          {studioGrid.map((service, idx) => {
            // Top 2 spans 3 cols each (50/50), bottom 3 spans 2 cols each (33/33/33)
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const aspectClass = idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]';
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between ${spanClass}`}
              >
                <div>
                  <div
                    className={`${aspectClass} w-full rounded-2xl overflow-hidden bg-[#EFEAE0] border border-[#DED7CA]`}
                  >
                    <ProductImage
                      src={service.imagePath}
                      alt={service.imageAlt}
                      title={service.title}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4">
                    <span className="font-mono text-xs text-[#E04D1C] tabular-nums">
                      {service.index} · {service.shortLabel}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#141413] mt-1.5 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#5C5A55] mt-1.5 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ServiceActions
                  service={service}
                  onExploreService={onExploreService}
                  onQuoteService={onQuoteService}
                />
              </motion.article>
            );
          })}
        </div>

        {/* Tier 3: Bespoke Consultation Dark Band (09) */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="group bg-[#141413] text-white border border-[#2A2825] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          <div className="lg:col-span-5 aspect-[16/10] lg:aspect-[4/3] overflow-hidden bg-[#1D1C1A]">
            <ProductImage
              src={bespoke.imagePath}
              alt={bespoke.imageAlt}
              title={bespoke.title}
              className="w-full h-full"
              imgClassName="group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12">
            <span className="font-mono text-xs text-[#FF7A4D] tabular-nums">
              {bespoke.index} · {bespoke.shortLabel}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2 leading-tight">
              {bespoke.title}
            </h3>
            <p className="text-sm sm:text-base text-[#C9C3B8] mt-3 max-w-xl leading-relaxed">
              {bespoke.description}
            </p>
            <ServiceActions
              service={bespoke}
              dark
              onExploreService={onExploreService}
              onQuoteService={onQuoteService}
            />
          </div>
        </motion.article>
      </div>
    </section>
  );
};
