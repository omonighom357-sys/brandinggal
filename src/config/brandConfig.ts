/**
 * Central configuration for Branding Gal contact, WhatsApp, and social channels.
 * Update these values before going live to connect enquiries directly to your channels.
 */
export interface BrandConfig {
  brandName: string;
  tagline: string;
  /** International digits only without '+' or spaces for wa.me links (e.g. "2348000000000") */
  whatsappNumber: string;
  /** Human-readable WhatsApp display string */
  whatsappDisplay: string;
  /** Flag indicating placeholder contact details are active */
  isContactConfigured: boolean;
  phoneDisplay: string;
  email: string;
  location: string;
  socialLinks: {
    label: string;
    handle: string;
    href: string;
  }[];
  crestLogoPath: string;
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: 'Branding Gal',
  tagline: 'Creative Branding, Premium Printing & Custom Merchandise',
  whatsappNumber: '',
  whatsappDisplay: 'Configure WhatsApp Number',
  isContactConfigured: false,
  phoneDisplay: '+234 (0) 000 000 0000 (Placeholder)',
  email: 'quotes@brandinggal.example',
  location: 'Studio Address — Available Upon Configuration',
  socialLinks: [
    {
      label: 'Instagram',
      handle: '@brandinggal',
      href: '#contact',
    },
    {
      label: 'WhatsApp Business',
      handle: 'Direct Quote Desk',
      href: '#quote',
    },
  ],
  crestLogoPath: '/assets/aistudio/IMG-20261215-WA9038_2ae374ad.jpg',
};

export function buildWhatsAppUrl(message: string): string | null {
  const cleaned = BRAND_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!cleaned) {
    return null;
  }
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
