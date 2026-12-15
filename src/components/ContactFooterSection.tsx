import React from 'react';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brandConfig';

interface ContactFooterSectionProps {
  onRequestQuote: () => void;
  onReplayWelcome: () => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  onRequestQuote,
  onReplayWelcome,
}) => {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.brandName}, I would like to enquire about custom printing and branding.`
  );

  return (
    <>
      {/* Final CTA & Contact Section */}
      <section
        id="contact"
        className="py-20 sm:py-24 lg:py-28 bg-[#121110] text-white bg-studio-grid-dark"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#FF7A4D]">
                  Start a Project
                </span>
              </div>

              <h2
                className="font-display font-bold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3rem)', textWrap: 'balance' }}
              >
                Ready to Make Your Brand{' '}
                <span className="font-editorial italic font-semibold text-[#FF7A4D]">
                  Stand Out?
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[#D6D1C8] mt-4 max-w-md leading-relaxed">
                Tell us what you have in mind. Let&apos;s create something worth remembering.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E04D1C] hover:bg-[#C84014] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" />
                </button>

                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1F1E1C] border border-white/15 hover:border-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onRequestQuote}
                    className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1F1E1C] border border-white/15 hover:border-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Quote Brief
                  </button>
                )}
              </div>
            </div>

            {/* Configurable Contact Directory */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#1A1917] border border-white/10 rounded-2xl p-6 sm:p-8">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#A8A39A]">
                  <MessageCircle className="w-4 h-4 text-[#FF7A4D]" />
                  <span>WhatsApp Desk</span>
                </div>
                <p className="text-sm font-medium text-white">
                  {BRAND_CONFIG.whatsappDisplay}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#A8A39A]">
                  <Phone className="w-4 h-4 text-[#FF7A4D]" />
                  <span>Phone</span>
                </div>
                <p className="text-sm font-medium text-white">{BRAND_CONFIG.phoneDisplay}</p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#A8A39A]">
                  <Mail className="w-4 h-4 text-[#FF7A4D]" />
                  <span>Email</span>
                </div>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="block text-sm font-medium text-white hover:text-[#FF7A4D] transition-colors break-all"
                >
                  {BRAND_CONFIG.email}
                </a>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#A8A39A]">
                  <MapPin className="w-4 h-4 text-[#FF7A4D]" />
                  <span>Location</span>
                </div>
                <p className="text-sm font-medium text-white">{BRAND_CONFIG.location}</p>
              </div>

              <div className="sm:col-span-2 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#A8A39A]">Social Channels</span>
                <div className="flex items-center gap-4 text-xs font-medium text-white">
                  {BRAND_CONFIG.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="hover:text-[#FF7A4D] transition-colors"
                    >
                      {social.label} ({social.handle})
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0B0A09] text-[#A8A39A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <img
              src={BRAND_CONFIG.crestLogoPath}
              alt="Branding Gal"
              referrerPolicy="no-referrer"
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="font-display font-semibold text-white">Branding Gal</span>
            <span aria-hidden="true">·</span>
            <span>Printing &amp; Custom Merchandise</span>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#products" className="hover:text-white transition-colors">
              Products
            </a>
            <a href="#work" className="hover:text-white transition-colors">
              Our Work
            </a>
            <a href="#quote" className="hover:text-white transition-colors">
              Request Quote
            </a>
            <button
              type="button"
              onClick={onReplayWelcome}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Welcome Intro
            </button>
          </nav>

          <p>&copy; {new Date().getFullYear()} Branding Gal. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};
