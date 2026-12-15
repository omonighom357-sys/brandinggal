import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Product',
    description: 'Select bags, apparel, packaging, drinkware, or print items for your brand.',
  },
  {
    step: '02',
    title: 'Share Your Requirements',
    description: 'Specify quantities, finishes, and attach your logo or reference artwork.',
  },
  {
    step: '03',
    title: 'Receive Your Custom Quote',
    description: 'We prepare a tailored quotation aligned with your exact specifications.',
  },
  {
    step: '04',
    title: 'Approve and Begin Production',
    description: 'Confirm your artwork layout and quote to launch custom production.',
  },
];

const VALUE_PILLARS = [
  {
    title: 'Custom Branding Solutions',
    detail: 'Personalized around your logo, colours, and presentation goals.',
  },
  {
    title: 'Attention to Detail',
    detail: 'Crisp print alignment and balanced proportions on every piece.',
  },
  {
    title: 'Creative Possibilities',
    detail: 'Distinctive finishes from metallic-trimmed bags to high-gloss boxes.',
  },
  {
    title: 'Diverse Product Offerings',
    detail: 'One studio across packaging, apparel, corporate gifts, and signage.',
  },
  {
    title: 'Professional Presentation',
    detail: 'Crafted so every delivery and handover makes a strong impression.',
  },
  {
    title: 'Individuals & Businesses',
    detail: 'Flexible scoping for personal events, startups, and corporate teams.',
  },
];

export const ProcessAndValueSection: React.FC = () => {
  return (
    <>
      {/* How It Works — Borderless Architectural Timeline */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#F7F3EB] border-b border-[#DED7CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#C84014]">
                  Process
                </span>
              </div>
              <h2
                className="font-display font-bold tracking-tight text-[#141413] leading-[1.08]"
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', textWrap: 'balance' }}
              >
                Four Steps to{' '}
                <span className="font-editorial italic font-semibold text-[#E04D1C]">
                  Finished
                </span>{' '}
                Merchandise
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="pt-6 border-t-2 border-[#141413]"
              >
                <span className="font-editorial italic text-4xl font-semibold text-[#E04D1C] block mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#141413] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C5A55] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Branding Gal */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#DED7CA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#C84014]">
                  Why Branding Gal
                </span>
              </div>
              <h2
                className="font-display font-bold tracking-tight text-[#141413] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', textWrap: 'balance' }}
              >
                Designed for{' '}
                <span className="font-editorial italic font-semibold text-[#E04D1C]">
                  Lasting
                </span>{' '}
                Impressions
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {VALUE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="pt-4 border-t border-[#DED7CA] flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#E04D1C] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-[#141413]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#5C5A55] mt-1 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
