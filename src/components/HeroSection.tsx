import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface HeroSectionProps {
  onExploreWork: () => void;
  onRequestQuote: () => void;
}

const HERO_SHOWCASE = [
  {
    src: PORTFOLIO_ITEMS[0].imagePath,
    alt: PORTFOLIO_ITEMS[0].imageAlt,
    label: '01 · Custom Bags',
    title: 'Gold-Trimmed Retail Shopping Bag',
    secondarySrc: '/src/assets/images/corporate_gifts_merch_1797343094735.jpg',
    secondaryAlt: 'Corporate gift notebook, pen, and ribbon gift box',
    secondaryLabel: 'Corporate Gift Sets',
  },
  {
    src: PORTFOLIO_ITEMS[1].imagePath,
    alt: PORTFOLIO_ITEMS[1].imageAlt,
    label: '02 · Luxury Packaging',
    title: 'Glossy Rigid Presentation Box',
    secondarySrc: PORTFOLIO_ITEMS[3].imagePath,
    secondaryAlt: 'Burgundy custom branded courier mailer',
    secondaryLabel: 'Branded Courier Mailers',
  },
  {
    src: PORTFOLIO_ITEMS[2].imagePath,
    alt: PORTFOLIO_ITEMS[2].imageAlt,
    label: '03 · Custom Apparel',
    title: 'Screen-Printed Crew-Neck Tee',
    secondarySrc: '/src/assets/images/caps_uniforms_workwear_1797343097771.jpg',
    secondaryAlt: 'Matte black embroidered cap and charcoal polo uniform',
    secondaryLabel: 'Caps & Team Uniforms',
  },
  {
    src: '/src/assets/images/drinkware_mugs_bottles_1797343097540.jpg',
    alt: 'Matte black insulated water bottle and off-white ceramic mug',
    label: '04 · Custom Drinkware',
    title: 'Insulated Bottles & Ceramic Mugs',
    secondarySrc: '/src/assets/images/business_cards_print_1797343099718.jpg',
    secondaryAlt: 'Cotton business cards, brochures, and stationery envelopes',
    secondaryLabel: 'Marketing Print & Stationery',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onRequestQuote,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = HERO_SHOWCASE[activeIndex];

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 bg-[#F7F3EB] bg-studio-grid border-b border-[#DED7CA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-3 mb-5"
              >
                <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#C84014] font-medium">
                  Branded Merchandise &amp; Print Studio
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold tracking-tight text-[#141413] leading-[1.04]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Make Your Brand{' '}
                <span className="font-editorial italic font-semibold text-[#E04D1C]">
                  Impossible
                </span>{' '}
                to Ignore.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[#5C5A55] leading-relaxed max-w-lg mt-6"
              >
                From custom merchandise to unforgettable brand experiences, we bring your ideas to
                life.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#141413] hover:bg-[#E04D1C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Our Work
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#141413] bg-white border border-[#CFC7B8] hover:border-[#141413] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request a Quote
                </button>
              </motion.div>
            </div>

            {/* Interactive Showcase Index Selector */}
            <div className="mt-12 pt-6 border-t border-[#DED7CA] grid grid-cols-2 sm:grid-cols-4 gap-3">
              {HERO_SHOWCASE.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left py-2 border-t-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#E04D1C] text-[#141413]'
                        : 'border-transparent text-[#5C5A55] hover:text-[#141413]'
                    }`}
                  >
                    <span className="font-mono text-[11px] block">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Art-Directed Architectural Diptych */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-6 grid grid-cols-12 gap-3.5 items-stretch"
          >
            {/* Primary Focal Showcase Plate */}
            <div className="col-span-12 sm:col-span-7 bg-white border border-[#DED7CA] rounded-2xl overflow-hidden flex flex-col justify-between">
              <div className="aspect-[4/5] w-full flex-1 overflow-hidden bg-white">
                <ProductImage
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  title={current.title}
                  priority
                  className="w-full h-full"
                />
              </div>
              <div className="px-4 py-3.5 bg-[#141413] text-white flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#FF7A4D] truncate">{current.label}</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">{current.title}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + HERO_SHOWCASE.length) % HERO_SHOWCASE.length
                      )
                    }
                    aria-label="Previous showcase piece"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-white/15 bg-[#1F1E1C] hover:border-[#E04D1C] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SHOWCASE.length)}
                    aria-label="Next showcase piece"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-white/15 bg-[#1F1E1C] hover:border-[#E04D1C] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Secondary Stacked Merchandise & Craft Column */}
            <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3.5">
              <div className="bg-white border border-[#DED7CA] rounded-2xl overflow-hidden flex flex-col justify-between">
                <div className="aspect-[4/3] sm:aspect-[4/3.6] overflow-hidden bg-[#EFEAE0]">
                  <ProductImage
                    key={current.secondarySrc}
                    src={current.secondarySrc}
                    alt={current.secondaryAlt}
                    title={current.secondaryLabel}
                    priority
                    className="w-full h-full"
                  />
                </div>
                <div className="px-3.5 py-2.5 border-t border-[#EFEAE0] bg-[#FAF8F4]">
                  <p className="text-xs font-semibold text-[#141413] truncate">
                    {current.secondaryLabel}
                  </p>
                </div>
              </div>

              <div className="bg-[#141413] text-white border border-[#2A2825] rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF7A4D]">
                  Brand Presentation
                </p>
                <div className="mt-4">
                  <p className="font-editorial italic text-lg sm:text-xl leading-snug text-white">
                    Bags, Packaging, Apparel &amp; Corporate Gifts
                  </p>
                  <p className="text-xs text-[#A8A39A] mt-2">
                    Tailored production for retail labels, events, and businesses.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
