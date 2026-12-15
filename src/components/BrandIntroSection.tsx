import React from 'react';
import { motion } from 'motion/react';
import { BRAND_CONFIG } from '../config/brandConfig';

export const BrandIntroSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#121110] text-white bg-studio-grid-dark border-b border-[#2A2825] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 w-[520px] h-[520px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(196, 154, 69, 0.25), transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
        >
          {/* Branding Gal Crest Framed on Dark Studio Pedestal */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="w-full max-w-sm bg-[#1A1917] border border-[#C49A45]/35 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#FAF8F4]">
                <img
                  src={BRAND_CONFIG.crestLogoPath}
                  alt="Branding Gal official gold and charcoal emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#A8A39A]">
                <span>Branding Gal</span>
                <span className="text-[#C49A45]">Printing &amp; Branding</span>
              </div>
            </div>
          </div>

          {/* Concise Editorial Brand Statement */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#FF7A4D]">
                The Studio
              </span>
            </div>

            <h2
              className="font-display font-bold tracking-tight text-white leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)', textWrap: 'balance' }}
            >
              More Than Printing.{' '}
              <span className="font-editorial italic font-semibold text-[#FF7A4D]">
                We Bring Brands to Life.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#D6D1C8] leading-relaxed max-w-xl">
              Branding Gal transforms packaging, apparel, and everyday merchandise into tactile
              brand statements for businesses, events, and individuals.
            </p>

            <div className="mt-10 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Bespoke Production
                </p>
                <p className="text-xs text-[#A8A39A] mt-1">
                  Tailored finishes around your identity.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Sharp Presentation
                </p>
                <p className="text-xs text-[#A8A39A] mt-1">
                  Balanced layouts and clean colour contrast.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Built to Scale
                </p>
                <p className="text-xs text-[#A8A39A] mt-1">
                  From personal runs to corporate kits.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
