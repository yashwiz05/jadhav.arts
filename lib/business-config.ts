/**
 * Centralised, editable business configuration for Jadhav Arts.
 * Edit this file whenever real studio details, hours, phone numbers,
 * verified customer reviews, or indicative pricing rules change.
 *
 * IMPORTANT: Never add fabricated awards, prices, ratings, addresses,
 * certifications, years of experience, or fake testimonials here.
 */

function resolveSafeSiteUrl(): string {
  const candidate = process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || '';
  try {
    if (candidate && /^https?:\/\//i.test(candidate)) {
      return new URL(candidate).origin;
    }
  } catch {
    // Fall through to default domain
  }
  return 'https://jadhavarts.in';
}

export const BUSINESS_CONFIG = {
  brandName: 'Jadhav Arts',
  brandHi: 'जाधव आर्ट्स',
  brandMr: 'जाधव आर्ट्स',
  category: 'Custom Signage, Printing, Branding & Personalised Fabrication',
  siteUrl: resolveSafeSiteUrl(),
  city: {
    en: 'Vita, Maharashtra',
    hi: 'विटा, महाराष्ट्र',
    mr: 'विटा, महाराष्ट्र',
  },
  addressParts: {
    streetAddress: 'Pandurang Complex, Vita - Karad Road, Opposite Harsh Home Appliances',
    addressLocality: 'Vita',
    addressRegion: 'Maharashtra',
    postalCode: '415311',
    addressCountry: 'IN',
  },
  address: {
    en: 'Pandurang Complex, Vita - Karad Road, Opposite Harsh Home Appliances, Vita, Maharashtra 415311',
    hi: 'पांडुरंग कॉम्प्लेक्स, विटा - कराड रोड, हर्ष होम अप्लायन्सेस के सामने, विटा, महाराष्ट्र 415311',
    mr: 'पांडुरंग कॉम्प्लेक्स, विटा - कराड रोड, हर्ष होम अप्लायन्सेस समोर, विटा, महाराष्ट्र ४१५३११',
  },
  hours: {
    en: 'Mon – Fri & Sun: 9:30 AM – 7:30 PM · Saturday: Closed',
    hi: 'सोम – शुक्र व रवि: सुबह 9:30 – शाम 7:30 · शनिवार: बंद',
    mr: 'सोम – शुक्र व रवि: स. ९:३० – सायं. ७:३० · शनिवार: बंद',
  },
  openingHoursSpec: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Sunday'],
      opens: '09:30',
      closes: '19:30',
    },
  ],
  phoneDisplay: '+91 94238 09481',
  phoneHref: 'tel:+919423809481',
  whatsappNumber: '919423809481',
  whatsappBase: 'https://wa.me/919423809481',
  mapsHref:
    'https://maps.google.com/?q=Pandurang+Complex,+Vita+-+Karad+Road,+Opposite+Harsh+Home+Appliances,+Vita,+Maharashtra+415311',
  googleRatingDisplay: '4.6',
  reviewLabel: {
    en: '4.6 / 5 from Google reviews in Vita',
    hi: 'विटा में गूगल पर 4.6 / 5 रेटिंग',
    mr: 'विट्यात गुगलवर ४.६ / ५ रेटिंग',
  },
  // Populate only with genuine, verified customer reviews when approved for publication.
  verifiedTestimonials: [] as Array<{
    id: string;
    author: string;
    role: string;
    quote: string;
    service: string;
    source: string;
  }>,
  // No invented pricing rules are enabled by default.
  // Enable and configure actual rates here only when confirmed by Jadhav Arts.
  indicativePricingConfigured: false,
  uploadLimits: {
    maxBytes: 5 * 1024 * 1024, // 5 MB
    maxSizeLabel: '5 MB',
    acceptedMimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'application/pdf',
    ],
    acceptedExtensions: '.jpg, .jpeg, .png, .webp, .pdf',
  },
} as const;
