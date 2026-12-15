export type ServiceCategoryName =
  | 'Custom Bags and Shopping Bags'
  | 'T-shirt Printing and Custom Clothing'
  | 'Corporate Gifts and Promotional Merchandise'
  | 'Custom Mugs and Water Bottles'
  | 'Banners and Large-Format Printing'
  | 'Business Cards, Flyers and Marketing Materials'
  | 'Custom Packaging and Branded Boxes'
  | 'Caps, Uniforms and Workwear'
  | 'Other Custom Printing Services';

export type ProductFilterCategory =
  | 'All'
  | 'Bags'
  | 'Packaging'
  | 'Apparel'
  | 'Drinkware & Gifts'
  | 'Print & Signage';

export type PortfolioCategory =
  | 'All'
  | 'Bags'
  | 'Apparel'
  | 'Corporate Merchandise'
  | 'Drinkware'
  | 'Packaging'
  | 'Promotional Materials'
  | 'Other Projects';

export interface ServiceItem {
  id: string;
  index: string;
  title: ServiceCategoryName;
  shortLabel: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  aspectHint: 'portrait' | 'landscape';
  cropPhoneChrome?: boolean;
  productFilter: ProductFilterCategory;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductFilterCategory, 'All'>;
  serviceCategory: ServiceCategoryName;
  shortDescription: string;
  detailOverview: string;
  brandingApplications: string[];
  imagePath: string;
  imageAlt: string;
  cropPhoneChrome?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  serviceCategory: ServiceCategoryName;
  imagePath: string;
  imageAlt: string;
  cropPhoneChrome?: boolean;
  note: string;
  treatment: string;
  finish: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Bags',
  'Apparel',
  'Corporate Merchandise',
  'Drinkware',
  'Packaging',
  'Promotional Materials',
  'Other Projects',
];

export const PRODUCT_CATEGORIES: ProductFilterCategory[] = [
  'All',
  'Bags',
  'Packaging',
  'Apparel',
  'Drinkware & Gifts',
  'Print & Signage',
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'custom-bags',
    index: '01',
    title: 'Custom Bags and Shopping Bags',
    shortLabel: 'Bags & Totes',
    description:
      'Bespoke retail carriers, woven totes, and gold-trimmed shopping bags crafted to carry your identity.',
    imagePath: '/assets/aistudio/IMG-20261215-WA3465_3f4aefe0.jpg',
    imageAlt: 'Custom black shopping bag with metallic gold handles and trim',
    aspectHint: 'portrait',
    productFilter: 'Bags',
  },
  {
    id: 'tshirt-apparel',
    index: '02',
    title: 'T-shirt Printing and Custom Clothing',
    shortLabel: 'Apparel',
    description:
      'High-contrast printed tees and custom garments built for merch drops, events, and teams.',
    imagePath: '/assets/aistudio/IMG-20261215-WA5122_7acf2623.jpg',
    imageAlt: 'Navy custom printed T-shirt with crisp white brand artwork',
    aspectHint: 'portrait',
    productFilter: 'Apparel',
  },
  {
    id: 'custom-packaging',
    index: '03',
    title: 'Custom Packaging and Branded Boxes',
    shortLabel: 'Packaging',
    description:
      'High-gloss rigid boxes and branded courier mailers built for memorable unboxing.',
    imagePath: '/assets/aistudio/IMG-20261215-WA9478_5f60070e.jpg',
    imageAlt: 'Glossy magenta rigid packaging box with sharp black brand emblem',
    aspectHint: 'portrait',
    productFilter: 'Packaging',
  },
  {
    id: 'corporate-gifts',
    index: '04',
    title: 'Corporate Gifts and Promotional Merchandise',
    shortLabel: 'Corporate Gifts',
    description:
      'Curated notebooks, metal pens, and presentation gift sets tailored for clients and conferences.',
    imagePath: '/src/assets/images/corporate_gifts_merch_1797343094735.jpg',
    imageAlt: 'Curated charcoal corporate notebook, metal pen, and ribbon gift box on travertine',
    aspectHint: 'landscape',
    productFilter: 'Drinkware & Gifts',
  },
  {
    id: 'mugs-bottles',
    index: '05',
    title: 'Custom Mugs and Water Bottles',
    shortLabel: 'Drinkware',
    description:
      'Insulated stainless flasks and ceramic mugs personalized for daily desk and travel visibility.',
    imagePath: '/src/assets/images/drinkware_mugs_bottles_1797343097540.jpg',
    imageAlt: 'Matte black insulated bottle and off-white ceramic mug with subtle emblem',
    aspectHint: 'portrait',
    productFilter: 'Drinkware & Gifts',
  },
  {
    id: 'banners-large-format',
    index: '06',
    title: 'Banners and Large-Format Printing',
    shortLabel: 'Large Format',
    description:
      'Exhibition roll-up stands, step-and-repeat backdrops, and retail signage with crisp colour depth.',
    imagePath: '/src/assets/images/banners_large_format_1797343094795.jpg',
    imageAlt: 'Modern roll-up banner stand and exhibition backdrop in architectural gallery',
    aspectHint: 'portrait',
    productFilter: 'Print & Signage',
  },
  {
    id: 'marketing-materials',
    index: '07',
    title: 'Business Cards, Flyers and Marketing Materials',
    shortLabel: 'Marketing Print',
    description:
      'Tactile cotton cards, folded brochures, and branded stationery that elevate first impressions.',
    imagePath: '/src/assets/images/business_cards_print_1797343099718.jpg',
    imageAlt: 'Textured cotton business cards, minimalist brochures, and branded envelopes',
    aspectHint: 'landscape',
    productFilter: 'Print & Signage',
  },
  {
    id: 'caps-workwear',
    index: '08',
    title: 'Caps, Uniforms and Workwear',
    shortLabel: 'Uniforms & Caps',
    description:
      'Embroidered structured caps, polo shirts, and cohesive team uniforms for a unified look.',
    imagePath: '/src/assets/images/caps_uniforms_workwear_1797343097771.jpg',
    imageAlt: 'Matte black embroidered cap and folded charcoal polo uniform shirt',
    aspectHint: 'portrait',
    productFilter: 'Apparel',
  },
  {
    id: 'other-custom-printing',
    index: '09',
    title: 'Other Custom Printing Services',
    shortLabel: 'Bespoke Print',
    description:
      'Custom ribbons, foil-stamped tags, specialty substrates, and bespoke concept runs.',
    imagePath: '/src/assets/images/custom_printing_studio_1797343098569.jpg',
    imageAlt: 'Bespoke foil-stamped tags, branded ribbon spools, and swatch cards on slate',
    aspectHint: 'landscape',
    productFilter: 'All',
  },
];

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: 'prod-gold-trim-bag',
    name: 'Gold-Trimmed Shopping Bag',
    category: 'Bags',
    serviceCategory: 'Custom Bags and Shopping Bags',
    shortDescription:
      'Structured black retail carrier finished with metallic handles and edge piping.',
    detailOverview:
      'Crafted for fashion houses, beauty labels, and flagship gifting. Supports crisp front and back brand typography and custom handle trims.',
    brandingApplications: ['Retail Boutiques', 'Beauty Labels', 'VIP Gifting'],
    imagePath: '/assets/aistudio/IMG-20261215-WA3465_3f4aefe0.jpg',
    imageAlt: 'Black custom shopping bag with gold trim',
  },
  {
    id: 'prod-rigid-box',
    name: 'Glossy Rigid Presentation Box',
    category: 'Packaging',
    serviceCategory: 'Custom Packaging and Branded Boxes',
    shortDescription:
      'High-gloss presentation box with sharp monochrome logo and tagline print.',
    detailOverview:
      'Designed to protect delicate products while delivering bold colour impact from shelf to doorstep.',
    brandingApplications: ['Product Launches', 'Hair & Beauty', 'Gift Sets'],
    imagePath: '/assets/aistudio/IMG-20261215-WA9478_5f60070e.jpg',
    imageAlt: 'Glossy magenta branded presentation box',
  },
  {
    id: 'prod-navy-tee',
    name: 'Custom Printed Crew-Neck Tee',
    category: 'Apparel',
    serviceCategory: 'T-shirt Printing and Custom Clothing',
    shortDescription:
      'Deep navy T-shirt showcasing high-contrast chest emblem and crisp typography.',
    detailOverview:
      'Ideal for studio merch drops, team apparel, and creative brand campaigns tailored to your print placement.',
    brandingApplications: ['Brand Merch', 'Studio Uniforms', 'Events'],
    imagePath: '/assets/aistudio/IMG-20261215-WA5122_7acf2623.jpg',
    imageAlt: 'Navy custom printed T-shirt with white artwork',
  },
  {
    id: 'prod-poly-mailer',
    name: 'Branded Courier Mailer Pouch',
    category: 'Packaging',
    serviceCategory: 'Custom Packaging and Branded Boxes',
    shortDescription:
      'Rich burgundy dispatch mailer personalized with signature script branding.',
    detailOverview:
      'Turns everyday e-commerce deliveries into recognizable brand touchpoints with sharp ink contrast.',
    brandingApplications: ['E-Commerce Dispatch', 'Fashion & Beauty', 'Parcels'],
    imagePath: '/assets/aistudio/IMG-20261215-WA4475_27034375.jpg',
    imageAlt: 'Burgundy custom branded courier mailer bag',
  },
  {
    id: 'prod-contrast-tote',
    name: 'Contrast-Handle Canvas Tote',
    category: 'Bags',
    serviceCategory: 'Custom Bags and Shopping Bags',
    shortDescription:
      'Crisp white branded tote paired with black webbing handles and crest print.',
    detailOverview:
      'A durable everyday carry-all for showrooms, retail stores, and modern lifestyle labels.',
    brandingApplications: ['Showrooms', 'Retail Carry-Alls', 'Pop-Up Stores'],
    imagePath: '/assets/aistudio/IMG-20261215-WA7227_abfa136b.jpg',
    imageAlt: 'White tote bag with black handles and printed logo',
  },
  {
    id: 'prod-blush-tote',
    name: 'Soft Blush Retail Tote',
    category: 'Bags',
    serviceCategory: 'Custom Bags and Shopping Bags',
    shortDescription:
      'Pastel blush shopping tote printed with bold geometric mark and slogan.',
    detailOverview:
      'Built for textile houses and modern boutiques seeking warm tonal colour palettes with sharp logo legibility.',
    brandingApplications: ['Textile Retail', 'Boutiques', 'Gifting'],
    imagePath: '/assets/aistudio/IMG-20261215-WA6980_25f92757.jpg',
    imageAlt: 'Blush pink branded tote bag',
    cropPhoneChrome: true,
  },
  {
    id: 'prod-corporate-kit',
    name: 'Executive Notebook & Gift Box Set',
    category: 'Drinkware & Gifts',
    serviceCategory: 'Corporate Gifts and Promotional Merchandise',
    shortDescription:
      'Matte hardcover notebook, brushed metal pen, and ribbon-tied gift box.',
    detailOverview:
      'Curated for executive onboarding, conferences, and client milestones—quoted to your exact specification.',
    brandingApplications: ['Conferences', 'Client Gifting', 'Onboarding Kits'],
    imagePath: '/src/assets/images/corporate_gifts_merch_1797343094735.jpg',
    imageAlt: 'Curated charcoal corporate notebook, pen, and gift box',
  },
  {
    id: 'prod-drinkware-set',
    name: 'Insulated Flask & Ceramic Mug',
    category: 'Drinkware & Gifts',
    serviceCategory: 'Custom Mugs and Water Bottles',
    shortDescription:
      'Matte black stainless flask and minimalist ceramic mug with custom emblem.',
    detailOverview:
      'Personalized drinkware crafted for welcome kits, studio desks, and promotional giveaways.',
    brandingApplications: ['Corporate Desks', 'Welcome Kits', 'Event Merch'],
    imagePath: '/src/assets/images/drinkware_mugs_bottles_1797343097540.jpg',
    imageAlt: 'Matte black water bottle and ceramic coffee mug',
  },
  {
    id: 'prod-caps-uniforms',
    name: 'Embroidered Cap & Team Polo',
    category: 'Apparel',
    serviceCategory: 'Caps, Uniforms and Workwear',
    shortDescription:
      'Structured cotton baseball cap and tailored polo shirt with stitched crest.',
    detailOverview:
      'Coordinated staff workwear and promotional headwear built for a polished, unified presence.',
    brandingApplications: ['Hospitality & Retail', 'Field Teams', 'Brand Activations'],
    imagePath: '/src/assets/images/caps_uniforms_workwear_1797343097771.jpg',
    imageAlt: 'Matte black cap and charcoal polo shirt with embroidered crest',
  },
  {
    id: 'prod-business-stationery',
    name: 'Business Cards, Brochures & Mailers',
    category: 'Print & Signage',
    serviceCategory: 'Business Cards, Flyers and Marketing Materials',
    shortDescription:
      'Heavyweight cotton cards, folded flyers, and coordinated brand envelopes.',
    detailOverview:
      'Tactile marketing print suites tailored to your brand typography and paper finish preferences.',
    brandingApplications: ['Brand Launches', 'Client Proposals', 'Retail Collateral'],
    imagePath: '/src/assets/images/business_cards_print_1797343099718.jpg',
    imageAlt: 'Luxury cotton business cards, brochures, and envelopes',
  },
  {
    id: 'prod-exhibition-banners',
    name: 'Roll-Up Banners & Event Backdrops',
    category: 'Print & Signage',
    serviceCategory: 'Banners and Large-Format Printing',
    shortDescription:
      'Freestanding roll-up display stands and architectural stage backdrops.',
    detailOverview:
      'Engineered for conferences, showrooms, and retail launches requiring crisp large-format colour.',
    brandingApplications: ['Trade Exhibitions', 'Pop-Ups', 'Showrooms'],
    imagePath: '/src/assets/images/banners_large_format_1797343094795.jpg',
    imageAlt: 'Roll-up banner stand and branded display backdrop',
  },
  {
    id: 'prod-bespoke-finishing',
    name: 'Foil Tags, Ribbons & Custom Print',
    category: 'Packaging',
    serviceCategory: 'Other Custom Printing Services',
    shortDescription:
      'Branded satin ribbons, foil-stamped swing tags, and bespoke print finishes.',
    detailOverview:
      'Elevate packaging and apparel with custom trim details tailored to your production run.',
    brandingApplications: ['Garment Hangtags', 'Gift Wrapping', 'Specialty Print'],
    imagePath: '/src/assets/images/custom_printing_studio_1797343098569.jpg',
    imageAlt: 'Foil-stamped tags, branded ribbon spools, and swatch cards',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'work-gold-black-bag',
    title: 'Black & Gold Trimmed Shopping Bag',
    category: 'Bags',
    serviceCategory: 'Custom Bags and Shopping Bags',
    imagePath: '/assets/aistudio/IMG-20261215-WA3465_3f4aefe0.jpg',
    imageAlt: 'Completed black and gold trimmed custom shopping bag project',
    note: 'Structured black shopping carrier finished with metallic-tone trim, matching handles, and gold brand imprint.',
    treatment: 'Gold-tone front crest, script slogan & contact imprint',
    finish: 'Matte black body with metallic gold edge binding',
  },
  {
    id: 'work-magenta-box',
    title: 'Glossy Magenta Rigid Packaging Box',
    category: 'Packaging',
    serviceCategory: 'Custom Packaging and Branded Boxes',
    imagePath: '/assets/aistudio/IMG-20261215-WA9478_5f60070e.jpg',
    imageAlt: 'Completed glossy magenta custom branded packaging box',
    note: 'Vibrant magenta rigid box featuring centered high-contrast black silhouette mark and typography.',
    treatment: 'Centered monochrome emblem & serif/sans typography',
    finish: 'High-gloss coated rigid board',
  },
  {
    id: 'work-navy-tshirt',
    title: 'Navy Custom Printed T-Shirt',
    category: 'Apparel',
    serviceCategory: 'T-shirt Printing and Custom Clothing',
    imagePath: '/assets/aistudio/IMG-20261215-WA5122_7acf2623.jpg',
    imageAlt: 'Completed navy blue custom printed T-shirt project',
    note: 'Deep navy crew-neck T-shirt featuring crisp white chest mark, headline, and tagline print.',
    treatment: 'High-opacity white front chest imprint',
    finish: 'Navy crew-neck cotton garment',
  },
  {
    id: 'work-burgundy-mailer',
    title: 'Burgundy Branded Courier Mailer',
    category: 'Packaging',
    serviceCategory: 'Custom Packaging and Branded Boxes',
    imagePath: '/assets/aistudio/IMG-20261215-WA4475_27034375.jpg',
    imageAlt: 'Completed burgundy custom branded courier mailer pouch',
    note: 'Burgundy dispatch mailer pouch printed vertically with signature cream-gold script wordmark.',
    treatment: 'Centered vertical script logo & spaced tagline',
    finish: 'Smooth burgundy poly-mailer sleeve',
  },
  {
    id: 'work-white-black-tote',
    title: 'White Contrast-Handle Tote Bag',
    category: 'Bags',
    serviceCategory: 'Custom Bags and Shopping Bags',
    imagePath: '/assets/aistudio/IMG-20261215-WA7227_abfa136b.jpg',
    imageAlt: 'Completed white custom tote bag with black handles',
    note: 'Structured white shopping tote featuring black webbing handles and crisp black crown typography.',
    treatment: 'Monochrome crown illustration, wordmark & contact details',
    finish: 'Crisp white body with stitched black straps',
  },
  {
    id: 'work-blush-tote',
    title: 'Blush Pink Branded Tote Bag',
    category: 'Bags',
    serviceCategory: 'Custom Bags and Shopping Bags',
    imagePath: '/assets/aistudio/IMG-20261215-WA6980_25f92757.jpg',
    imageAlt: 'Completed blush pink custom printed tote bag',
    cropPhoneChrome: true,
    note: 'Soft blush tote printed in tonal coral-red with geometric lattice emblem and italic tagline.',
    treatment: 'Tonal coral-red geometric monogram & italic slogan',
    finish: 'Matte blush structured fabric tote',
  },
];
