import type { StaticImageData } from 'next/image';
import nameplateImg from '@/src/assets/images/jadhav_arts_luxury_nameplate_1797523147367.jpg';
import stickersImg from '@/src/assets/images/vehicle_stickers_1797514416128.jpg';
import bannersImg from '@/src/assets/images/poster_banner_print_1797514417934.jpg';
import enhancedSignboardImg from '@/src/assets/images/jadhav_arts_enhanced_signboard_1797524152209.jpg';
import numberPlatesImg from '@/src/assets/images/vehicle_number_plates_1797524826982.jpg';

export const STUDIO_INFO = {
  name: 'JADHAV ARTS',
  displayName: 'Jadhav Arts',
  locationShort: 'Vita, Maharashtra · Printing Studio',
  address:
    'Pandurang Complex, Vita - Karad Road, Opposite Harsh Home Appliances, Vita, Maharashtra 415311.',
  addressCompact: 'Pandurang Complex, Vita - Karad Road, Vita, Maharashtra 415311.',
  hours: '9:30 AM – 7:30 PM · Saturday: Closed (provisional)',
  phoneDisplay: '+91 94238 09481',
  phoneHref: 'tel:+919423809481',
  whatsappBase: 'https://wa.me/919423809481',
  mapsHref:
    'https://maps.google.com/?q=Pandurang+Complex,+Vita+-+Karad+Road,+Opposite+Harsh+Home+Appliances,+Vita,+Maharashtra+415311',
  listingHref:
    'https://maps.google.com/?q=Jadhav+Arts,+Pandurang+Complex,+Vita+-+Karad+Road,+Vita,+Maharashtra+415311',
  rating: '4.6',
  reviewCount: '10 Google reviews · Vita',
};

export function buildWhatsAppHref(message: string): string {
  return `${STUDIO_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'nameplates' | 'number-plates' | 'stickers' | 'banners';
  categoryLabel: string;
  material: string;
  dimensions: string;
  description: string;
  image: StaticImageData | string;
  alt: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'acrylic-nameplate',
    title: 'Backlit Obsidian & Brass Nameplate',
    category: 'nameplates',
    categoryLabel: 'Nameplates',
    material: 'Anodized matte obsidian plate, brushed brass inlay & 2700K LED halo',
    dimensions: '16 × 9 in',
    description:
      'Architectural matte obsidian backplate framed by a fine brushed champagne-brass inlay, raised 3D satin-ivory lettering, and warm indirect backlit LED illumination.',
    image: nameplateImg,
    alt: 'Luxury backlit obsidian and brushed brass JADHAV ARTS 3D nameplate mounted on dark stone wall',
  },
  {
    id: 'vehicle-number-plates',
    title: 'Embossed & 3D Acrylic Vehicle Number Plates',
    category: 'number-plates',
    categoryLabel: 'Number Plates',
    material: 'Embossed aluminium & 3D raised acrylic with IND markings',
    dimensions: 'Two-wheeler & 4-wheeler sizes',
    description:
      'Precision-punched aluminium and raised 3D gel-acrylic vehicle registration number plates for bikes, cars, and commercial vehicles with anti-fade reflective vinyl and stainless rivets.',
    image: numberPlatesImg,
    alt: 'Custom embossed aluminium and black 3D acrylic Indian vehicle registration number plates reading MH 10 JA 9481',
  },
  {
    id: 'diecut-stickers',
    title: 'Die-Cut Vehicle & Off-Road Decals',
    category: 'stickers',
    categoryLabel: 'Stickers',
    material: 'UV-protected outdoor cast vinyl',
    dimensions: 'Custom cut-to-shape',
    description:
      'Precision-plotted vinyl graphics, 4x4 badges, racing stripes, and custom visor or tank lettering with clean transfer tape for bubble-free application.',
    image: stickersImg,
    alt: 'Die-cut custom vehicle stickers and decals including 4x4, Adventure, and racing stripes',
  },
  {
    id: 'wide-format-banner',
    title: 'High-Resolution Promotional Banner',
    category: 'banners',
    categoryLabel: 'Banners & Signage',
    material: 'Heavyweight matte flex & eco-solvent ink',
    dimensions: 'Up to 10 × 20 ft',
    description:
      'Vibrant wide-format commercial posters and outdoor shopfront banners printed at crisp DPI for sharp headline contrast from across the street.',
    image: bannersImg,
    alt: 'Large-format commercial inkjet printer producing a vibrant promotional banner',
  },
  {
    id: 'led-signboard',
    title: 'Illuminated 3D Storefront Signboard',
    category: 'banners',
    categoryLabel: 'Banners & Signage',
    material: 'ACP fascia with LED acrylic letters',
    dimensions: 'Custom shopfront width',
    description:
      'Architectural storefront branding combining matte charcoal aluminium composite panels with edge-lit dimensional acrylic channel lettering.',
    image: enhancedSignboardImg,
    alt: 'Enhanced architectural photograph of the Jadhav Arts illuminated 3D LED shopfront signboard in Vita',
  },
];

export const SERVICES = [
  {
    id: 'nameplates',
    index: '01',
    title: 'Nameplates',
    subtitle: 'House & shop',
    href: '#nameplates',
  },
  {
    id: 'number-plates',
    index: '02',
    title: 'Number Plates',
    subtitle: 'Bikes & cars',
    href: '#number-plates',
  },
  {
    id: 'stickers',
    index: '03',
    title: 'Stickers',
    subtitle: 'Decals & radium',
    href: '#stickers',
  },
  {
    id: 'posters',
    index: '04',
    title: 'Posters',
    subtitle: 'Promotional',
    href: '#posters-banners',
  },
  {
    id: 'banners',
    index: '05',
    title: 'Banners',
    subtitle: 'Large format',
    href: '#posters-banners',
  },
] as const;

export const HERO_IMAGES = {
  nameplate: nameplateImg,
  numberPlates: numberPlatesImg,
  stickers: stickersImg,
  banners: bannersImg,
  signboard: enhancedSignboardImg,
};
