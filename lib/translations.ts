export type Language = 'en' | 'hi' | 'mr';

export const LANGUAGE_OPTIONS: { id: Language; label: string; nativeLabel: string }[] = [
  { id: 'en', label: 'English', nativeLabel: 'English' },
  { id: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { id: 'mr', label: 'Marathi', nativeLabel: 'मराठी' },
];

export interface TranslationSchema {
  brandName: string;
  brandDisplay: string;
  nav: {
    home: string;
    services: string;
    nameplates: string;
    numberPlates: string;
    stickers: string;
    work: string;
    about: string;
    contact: string;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
    call: string;
    whatsapp: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    cardNameplates: string;
    cardNameplatesSpec: string;
    cardNumberPlates: string;
    cardStickers: string;
    cardBanners: string;
  };
  rating: {
    reviews: string;
    hours: string;
    listing: string;
  };
  services: {
    kicker: string;
    headline: string;
    items: {
      id: 'nameplates' | 'number-plates' | 'stickers' | 'posters' | 'banners';
      index: string;
      title: string;
      subtitle: string;
      href: string;
    }[];
  };
  showcases: {
    nameplates: {
      kicker: string;
      headline: string;
      description: string;
      primaryLabel: string;
      primaryPlaceholder: string;
      secondaryLabel: string;
      secondaryPlaceholder: string;
      finishAriaLabel: string;
      finishes: {
        'obsidian-brass': string;
        'emerald-gold': string;
        'sapphire-pearl': string;
      };
      ledHalo: string;
      cta: string;
      withLedNote: string;
      threeD: {
        dragHint: string;
        explodeLabel: string;
        cameraFront: string;
        cameraAngle: string;
        cameraSide: string;
        hideControls: string;
        showControls: string;
        studioBadge: string;
      };
      whatsappTemplate: (primary: string, secondary: string, finish: string, backlit: boolean) => string;
    };
    numberPlates: {
      kicker: string;
      headline: string;
      description: string;
      plateInputLabel: string;
      platePlaceholder: string;
      vehicleAriaLabel: string;
      vehicles: {
        bike: string;
        car: string;
        commercial: string;
      };
      styleAriaLabel: string;
      styles: {
        embossed: { label: string; note: string };
        acrylic3d: { label: string; note: string };
        radium: { label: string; note: string };
      };
      livePreviewLabel: string;
      cta: string;
      whatsappTemplate: (plateNumber: string, vehicleType: string, styleLabel: string) => string;
    };
    stickers: {
      kicker: string;
      headline: string;
      description: string;
      styleAriaLabel: string;
      styles: {
        bike: { label: string; note: string };
        car: { label: string; note: string };
        lettering: { label: string; note: string };
      };
      cta: string;
      whatsappTemplate: (styleLabel: string) => string;
    };
    posters: {
      kicker: string;
      headline: string;
      description: string;
      formatAriaLabel: string;
      formats: {
        posters: { label: string; note: string };
        flex: { label: string; note: string };
        backdrops: { label: string; note: string };
      };
      cta: string;
      whatsappTemplate: (formatLabel: string) => string;
    };
  };
  portfolio: {
    kicker: string;
    headline: string;
    filters: {
      all: string;
      nameplates: string;
      'number-plates': string;
      stickers: string;
      banners: string;
    };
    materialLabel: string;
    orderSimilar: string;
    closePreview: string;
    whatsappTemplate: (title: string) => string;
    items: {
      'acrylic-nameplate': {
        title: string;
        categoryLabel: string;
        material: string;
        dimensions: string;
        description: string;
      };
      'vehicle-number-plates': {
        title: string;
        categoryLabel: string;
        material: string;
        dimensions: string;
        description: string;
      };
      'diecut-stickers': {
        title: string;
        categoryLabel: string;
        material: string;
        dimensions: string;
        description: string;
      };
      'wide-format-banner': {
        title: string;
        categoryLabel: string;
        material: string;
        dimensions: string;
        description: string;
      };
      'led-signboard': {
        title: string;
        categoryLabel: string;
        material: string;
        dimensions: string;
        description: string;
      };
    };
  };
  about: {
    kicker: string;
    headline: string;
    description: string;
    statRating: string;
    statReviews: string;
    statLocationValue: string;
    statLocationLabel: string;
  };
  contact: {
    kicker: string;
    headline: string;
    address: string;
    addressCompact: string;
    hours: string;
    callNow: string;
    whatsappNow: string;
    getDirections: string;
    whatsappGeneralMessage: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    productLabel: string;
    products: string[];
    notesLabel: string;
    notesPlaceholder: string;
    submitButton: string;
    readyTitle: string;
    sendViaWhatsapp: string;
    newEnquiry: string;
    errors: {
      name: string;
      phone: string;
      notes: string;
    };
    compiledMessage: (name: string, phone: string, product: string, notes: string) => string;
  };
  footer: {
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    brandName: 'JADHAV ARTS',
    brandDisplay: 'Jadhav Arts',
    nav: {
      home: 'Home',
      services: 'Services',
      nameplates: 'Nameplates',
      numberPlates: 'Number Plates',
      stickers: 'Stickers',
      work: 'Our Work',
      about: 'About',
      contact: 'Contact',
      contactCta: 'Contact Us',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      call: 'Call',
      whatsapp: 'WhatsApp',
      languageLabel: 'Language',
    },
    hero: {
      eyebrow: 'Vita, Maharashtra · Printing Studio',
      headline: "Make Your Mark. We'll Print It.",
      subheadline:
        'Custom nameplates, vehicle number plates, radium stickers, posters and advertising banners. Crafted with precision in Vita.',
      ctaPrimary: 'Explore Work',
      ctaSecondary: 'Contact Us',
      cardNameplates: 'Nameplates',
      cardNameplatesSpec: '3D Acrylic',
      cardNumberPlates: 'Number Plates',
      cardStickers: 'Stickers',
      cardBanners: 'Banners',
    },
    rating: {
      reviews: '10 Google reviews · Vita',
      hours: '9:30 AM – 7:30 PM · Sun–Fri',
      listing: 'Listing',
    },
    services: {
      kicker: 'What We Create',
      headline: 'Ideas Worth Making Real.',
      items: [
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
      ],
    },
    showcases: {
      nameplates: {
        kicker: 'Signature Nameplates',
        headline: 'Give Your Space Its Identity.',
        description:
          'Architectural anodized plaques, brushed brass inlays, and warm 2700K backlit 3D lettering crafted for homes, offices, and studios in Vita.',
        primaryLabel: 'Primary lettering',
        primaryPlaceholder: 'e.g. JADHAV',
        secondaryLabel: 'Subtitle / subline',
        secondaryPlaceholder: 'e.g. ARTS',
        finishAriaLabel: 'Nameplate finish',
        finishes: {
          'obsidian-brass': 'Obsidian & Gold',
          'emerald-gold': 'Royal Emerald & Brass',
          'sapphire-pearl': 'Sapphire & Satin Pearl',
        },
        ledHalo: 'LED Halo',
        cta: 'Explore Nameplates',
        withLedNote: 'with warm LED halo backlighting',
        threeD: {
          dragHint: 'Drag to orbit 360° · Scroll to zoom',
          explodeLabel: 'Layer Depth',
          cameraFront: 'Front',
          cameraAngle: '3/4 Angle',
          cameraSide: 'Side Depth',
          hideControls: 'Hide Controls',
          showControls: 'Show 3D Controls',
          studioBadge: 'Interactive 3D Plaque',
        },
        whatsappTemplate: (primary, secondary, finish, backlit) =>
          `Hello Jadhav Arts, I would like a custom architectural nameplate reading "${primary}${secondary ? ` — ${secondary}` : ''}" in ${finish}${backlit ? ' with warm LED halo backlighting' : ''}.`,
      },
      numberPlates: {
        kicker: 'Vehicle Number Plates',
        headline: 'Crisp Registration Plates for Every Ride.',
        description:
          'Durable embossed aluminium, raised 3D gel-acrylic, and reflective radium vehicle number plates fitted for bikes, cars, tractors, and commercial fleets.',
        plateInputLabel: 'Vehicle registration number',
        platePlaceholder: 'e.g. MH 10 JA 9481',
        vehicleAriaLabel: 'Vehicle type',
        vehicles: {
          bike: 'Two-Wheeler',
          car: 'Car / SUV',
          commercial: 'Commercial',
        },
        styleAriaLabel: 'Number plate style',
        styles: {
          embossed: {
            label: 'IND Embossed',
            note: 'Heavy-gauge stamped aluminium plate with hot-stamped black digits and IND hologram corner.',
          },
          acrylic3d: {
            label: '3D Raised Acrylic',
            note: 'Laser-cut glossy 3D raised lettering bonded onto a shatter-resistant matte acrylic base.',
          },
          radium: {
            label: 'Reflective Radium',
            note: 'High-visibility retro-reflective vinyl lettering engineered for clear night-time legibility.',
          },
        },
        livePreviewLabel: 'Live 3D Plate Preview',
        cta: 'Order Number Plate on WhatsApp',
        whatsappTemplate: (plateNumber, vehicleType, styleLabel) =>
          `Hello Jadhav Arts, I would like to order a ${vehicleType} number plate (${styleLabel}) for registration "${plateNumber}".`,
      },
      stickers: {
        kicker: 'Vehicle Stickers',
        headline: 'Your Ride. Your Style.',
        description:
          'Weatherproof die-cut vinyl decals for two-wheelers, cars, and commercial vehicles with clean transfer edges that last under sun and rain.',
        styleAriaLabel: 'Sticker style',
        styles: {
          bike: {
            label: 'Bike Tank & Visor',
            note: 'Precision-cut fuel tank crests, number plates, and visor lettering.',
          },
          car: {
            label: '4x4 & Car Graphics',
            note: 'Side body stripes, rear windshield decals, and off-road emblems.',
          },
          lettering: {
            label: 'Custom Name Lettering',
            note: 'Reflective or matte die-cut typography in Devanagari and English.',
          },
        },
        cta: 'Explore Custom Stickers',
        whatsappTemplate: (styleLabel) =>
          `Hello Jadhav Arts, I would like to explore custom stickers (${styleLabel}).`,
      },
      posters: {
        kicker: 'Posters & Banners',
        headline: 'Make Your Message Stand Out.',
        description:
          'Sharp colour reproduction on indoor poster stock and heavy-duty outdoor advertising flex for retail promotions, grand openings, and events.',
        formatAriaLabel: 'Print format',
        formats: {
          posters: {
            label: 'A3 / A2 Posters',
            note: 'High-contrast coated stock for retail offers, events, and announcements.',
          },
          flex: {
            label: 'Shop Flex Banners',
            note: 'Weatherproof outdoor vinyl with reinforced eyelets for storefronts.',
          },
          backdrops: {
            label: 'Event Backdrops',
            note: 'Low-glare matte large-format prints for exhibitions and functions.',
          },
        },
        cta: 'Enquire About Printing',
        whatsappTemplate: (formatLabel) =>
          `Hello Jadhav Arts, I would like to enquire about printing (${formatLabel}).`,
      },
    },
    portfolio: {
      kicker: 'Portfolio',
      headline: 'Made to Be Seen.',
      filters: {
        all: 'All Work',
        nameplates: 'Nameplates',
        'number-plates': 'Number Plates',
        stickers: 'Stickers',
        banners: 'Banners & Signage',
      },
      materialLabel: 'Material',
      orderSimilar: 'Order Similar on WhatsApp',
      closePreview: 'Close preview',
      whatsappTemplate: (title) =>
        `Hello Jadhav Arts, I saw "${title}" in your portfolio and would like a quote.`,
      items: {
        'acrylic-nameplate': {
          title: 'Backlit Obsidian & Brass Nameplate',
          categoryLabel: 'Nameplates',
          material: 'Anodized matte obsidian plate, brushed brass inlay & 2700K LED halo',
          dimensions: '16 × 9 in',
          description:
            'Architectural matte obsidian backplate framed by a fine brushed champagne-brass inlay, raised 3D satin-ivory lettering, and warm indirect backlit LED illumination.',
        },
        'vehicle-number-plates': {
          title: 'Embossed & 3D Acrylic Vehicle Number Plates',
          categoryLabel: 'Number Plates',
          material: 'Embossed aluminium & 3D raised acrylic with IND markings',
          dimensions: 'Two-wheeler & 4-wheeler sizes',
          description:
            'Precision-punched aluminium and raised 3D gel-acrylic vehicle registration number plates for bikes, cars, and commercial vehicles with anti-fade reflective vinyl and stainless rivets.',
        },
        'diecut-stickers': {
          title: 'Die-Cut Vehicle & Off-Road Decals',
          categoryLabel: 'Stickers',
          material: 'UV-protected outdoor cast vinyl',
          dimensions: 'Custom cut-to-shape',
          description:
            'Precision-plotted vinyl graphics, 4x4 badges, racing stripes, and custom visor or tank lettering with clean transfer tape for bubble-free application.',
        },
        'wide-format-banner': {
          title: 'High-Resolution Promotional Banner',
          categoryLabel: 'Banners & Signage',
          material: 'Heavyweight matte flex & eco-solvent ink',
          dimensions: 'Up to 10 × 20 ft',
          description:
            'Vibrant wide-format commercial posters and outdoor shopfront banners printed at crisp DPI for sharp headline contrast from across the street.',
        },
        'led-signboard': {
          title: 'Illuminated 3D Storefront Signboard',
          categoryLabel: 'Banners & Signage',
          material: 'ACP fascia with LED acrylic letters',
          dimensions: 'Custom shopfront width',
          description:
            'Architectural storefront branding combining matte charcoal aluminium composite panels with edge-lit dimensional acrylic channel lettering.',
        },
      },
    },
    about: {
      kicker: 'About Jadhav Arts',
      headline: 'Creative Ideas. Real-World Prints.',
      description:
        'A digital printing and personalised visual-products business in Vita creating nameplates, vehicle number plates, radium stickers, posters, and banners.',
      statRating: 'Google rating',
      statReviews: 'Local reviews',
      statLocationValue: 'Vita',
      statLocationLabel: 'Karad Road studio',
    },
    contact: {
      kicker: 'Visit or Message Us',
      headline: "Have Something in Mind? Let's Print It.",
      address:
        'Pandurang Complex, Vita - Karad Road, Opposite Harsh Home Appliances, Vita, Maharashtra 415311.',
      addressCompact: 'Pandurang Complex, Vita - Karad Road, Vita, Maharashtra 415311.',
      hours: '9:30 AM – 7:30 PM · Saturday: Closed (provisional)',
      callNow: 'Call Now',
      whatsappNow: 'WhatsApp Now',
      getDirections: 'Get Directions',
      whatsappGeneralMessage:
        'Hello Jadhav Arts, I would like to enquire about your printing services.',
      formTitle: 'Request a Custom Print Quote',
      formSubtitle:
        'Share your size, wording, or quantity and send your brief directly to our studio desk.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Rohan Jadhav',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. 98765 43210',
      productLabel: 'What would you like to print?',
      products: [
        'House / Shop Nameplate',
        'Vehicle Number Plate (Bike / Car / Commercial)',
        'Vehicle Stickers & Decals',
        'Promotional Posters',
        'Large-Format Banner / Signboard',
      ],
      notesLabel: 'Print Details (text, approximate size, quantity)',
      notesPlaceholder:
        "e.g. 16 x 9 inch obsidian brass nameplate reading 'JADHAV ARTS', or 2 matte bike decals.",
      submitButton: 'Prepare Print Enquiry',
      readyTitle: 'Your print brief is ready',
      sendViaWhatsapp: 'Send via WhatsApp',
      newEnquiry: 'New Enquiry',
      errors: {
        name: 'Please enter your name so we know who to address.',
        phone: 'Please enter a valid 10-digit mobile or WhatsApp number.',
        notes: 'Please describe the size, text, or print requirement briefly.',
      },
      compiledMessage: (name, phone, product, notes) =>
        `Hello Jadhav Arts, my name is ${name} (${phone}). I want to enquire about: ${product}. Details: ${notes}`,
    },
    footer: {
      copyright: '© 2026 Jadhav Arts, Vita.',
    },
  },

  hi: {
    brandName: 'JADHAV ARTS',
    brandDisplay: 'जाधव आर्ट्स',
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      nameplates: 'नेमप्लेट्स',
      numberPlates: 'नंबर प्लेट्स',
      stickers: 'स्टिकर्स',
      work: 'हमारा काम',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      contactCta: 'संपर्क करें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      call: 'कॉल',
      whatsapp: 'व्हाट्सएप',
      languageLabel: 'भाषा',
    },
    hero: {
      eyebrow: 'विटा, महाराष्ट्र · प्रिंटिंग स्टूडियो',
      headline: 'अपनी पहचान बनाएं। हम उसे प्रिंट करेंगे।',
      subheadline:
        'कस्टम नेमप्लेट्स, वाहन नंबर प्लेट्स, रेडियम स्टिकर्स, पोस्टर और विज्ञापन बैनर। विटा में बेहतरीन प्रिंटिंग सेवा।',
      ctaPrimary: 'काम देखें',
      ctaSecondary: 'संपर्क करें',
      cardNameplates: 'नेमप्लेट्स',
      cardNameplatesSpec: '3D एक्रिलिक',
      cardNumberPlates: 'नंबर प्लेट्स',
      cardStickers: 'स्टिकर्स',
      cardBanners: 'बैनर',
    },
    rating: {
      reviews: '10 Google समीक्षाएं · विटा',
      hours: 'सुबह 9:30 – शाम 7:30 · रवि–शुक्र',
      listing: 'लिस्टिंग',
    },
    services: {
      kicker: 'हम क्या बनाते हैं',
      headline: 'ऐसे आइडियाज़ जो सच में अलग दिखें।',
      items: [
        {
          id: 'nameplates',
          index: '01',
          title: 'नेमप्लेट्स',
          subtitle: 'घर और दुकान के लिए',
          href: '#nameplates',
        },
        {
          id: 'number-plates',
          index: '02',
          title: 'नंबर प्लेट्स',
          subtitle: 'बाइक और कार के लिए',
          href: '#number-plates',
        },
        {
          id: 'stickers',
          index: '03',
          title: 'स्टिकर्स',
          subtitle: 'डीकल्स और रेडियम',
          href: '#stickers',
        },
        {
          id: 'posters',
          index: '04',
          title: 'पोस्टर्स',
          subtitle: 'प्रमोशनल प्रिंटिंग',
          href: '#posters-banners',
        },
        {
          id: 'banners',
          index: '05',
          title: 'बैनर्स',
          subtitle: 'लार्ज फॉर्मेट प्रिंट',
          href: '#posters-banners',
        },
      ],
    },
    showcases: {
      nameplates: {
        kicker: 'सिग्नेचर नेमप्लेट्स',
        headline: 'अपने घर या ऑफिस को दें खास पहचान।',
        description:
          'विटा में घरों, ऑफिस और स्टूडियो के लिए एनोडाइज्ड प्लेट्स, ब्रश्ड ब्रास इनले और वार्म 2700K बैकलिट 3D अक्षरों वाली प्रीमियम नेमप्लेट्स।',
        primaryLabel: 'मुख्य नाम / अक्षर',
        primaryPlaceholder: 'जैसे JADHAV',
        secondaryLabel: 'उपशीर्षक / सबलाइन',
        secondaryPlaceholder: 'जैसे ARTS',
        finishAriaLabel: 'नेमप्लेट फ़िनिश',
        finishes: {
          'obsidian-brass': 'ओब्सीडियन और गोल्ड',
          'emerald-gold': 'रॉयल एमराल्ड और ब्रास',
          'sapphire-pearl': 'सफायर और सैटिन पर्ल',
        },
        ledHalo: 'LED हेलो लाइट',
        cta: 'नेमप्लेट्स देखें',
        withLedNote: 'वार्म LED बैकलाइट के साथ',
        threeD: {
          dragHint: '360° घुमाने के लिए ड्रैग करें',
          explodeLabel: 'लेयर गहराई',
          cameraFront: 'फ्रंट',
          cameraAngle: '3/4 एंगल',
          cameraSide: 'साइड व्यू',
          hideControls: 'कंट्रोल छिपाएं',
          showControls: '3D कंट्रोल दिखाएं',
          studioBadge: 'इंटरैक्टिव 3D नेमप्लेट',
        },
        whatsappTemplate: (primary, secondary, finish, backlit) =>
          `नमस्ते जाधव आर्ट्स, मुझे "${primary}${secondary ? ` — ${secondary}` : ''}" नाम के साथ ${finish} फ़िनिश${backlit ? ' और वार्म LED हेलो बैकलाइट' : ''} वाली कस्टम नेमप्लेट के बारे में जानकारी चाहिए।`,
      },
      numberPlates: {
        kicker: 'वाहन नंबर प्लेट्स',
        headline: 'हर वाहन के लिए मजबूत और साफ नंबर प्लेट्स।',
        description:
          'बाइक, कार, ट्रैक्टर और कमर्शियल वाहनों के लिए एम्बॉस्ड एल्यूमिनियम, उभरे 3D एक्रिलिक और रिफ्लेक्टिव रेडियम नंबर प्लेट्स सटीक फिटिंग के साथ।',
        plateInputLabel: 'वाहन रजिस्ट्रेशन नंबर',
        platePlaceholder: 'जैसे MH 10 JA 9481',
        vehicleAriaLabel: 'वाहन प्रकार',
        vehicles: {
          bike: 'टू-व्हीलर (बाइक)',
          car: 'कार / SUV',
          commercial: 'कमर्शियल वाहन',
        },
        styleAriaLabel: 'नंबर प्लेट स्टाइल',
        styles: {
          embossed: {
            label: 'IND एम्बॉस्ड',
            note: 'IND होलोग्राम और हॉट-स्टैम्प्ड काले अक्षरों वाली मजबूत एल्यूमिनियम प्लेट।',
          },
          acrylic3d: {
            label: '3D उभरे एक्रिलिक',
            note: 'मजबूत मैट एक्रिलिक बेस पर लेज़र-कट चमकदार 3D अक्षर।',
          },
          radium: {
            label: 'रिफ्लेक्टिव रेडियम',
            note: 'रात में भी साफ चमकने वाले हाई-विज़िबिलिटी रेडियम अक्षर।',
          },
        },
        livePreviewLabel: 'लाइव 3D प्लेट प्रीव्यू',
        cta: 'व्हाट्सएप पर नंबर प्लेट ऑर्डर करें',
        whatsappTemplate: (plateNumber, vehicleType, styleLabel) =>
          `नमस्ते जाधव आर्ट्स, मुझे ${vehicleType} के लिए "${plateNumber}" नंबर की ${styleLabel} नंबर प्लेट ऑर्डर करनी है।`,
      },
      stickers: {
        kicker: 'वाहन स्टिकर्स',
        headline: 'आपकी राइड। आपका स्टाइल।',
        description:
          'बाइक, कार और कमर्शियल वाहनों के लिए धूप और बारिश में टिकने वाले सटीक डाई-कट विनाइल स्टिकर्स और डीकल्स।',
        styleAriaLabel: 'स्टिकर स्टाइल',
        styles: {
          bike: {
            label: 'बाइक टैंक और वाइज़र',
            note: 'फ्यूल टैंक ग्राफिक्स, नंबर प्लेट और वाइज़र के लिए सटीक कटिंग।',
          },
          car: {
            label: '4x4 और कार ग्राफिक्स',
            note: 'साइड बॉडी स्ट्राइप्स, रियर ग्लास डीकल्स और ऑफ-रोड बैज।',
          },
          lettering: {
            label: 'कस्टम नाम लेटरिंग',
            note: 'देवनागरी और अंग्रेजी में रिफ्लेक्टिव या मैट डाई-कट अक्षर।',
          },
        },
        cta: 'कस्टम स्टिकर्स देखें',
        whatsappTemplate: (styleLabel) =>
          `नमस्ते जाधव आर्ट्स, मुझे कस्टम स्टिकर्स (${styleLabel}) के बारे में जानकारी चाहिए।`,
      },
      posters: {
        kicker: 'पोस्टर्स और बैनर्स',
        headline: 'आपका संदेश हर किसी तक पहुंचे।',
        description:
          'दुकान के ऑफ़र, उद्घाटन और आयोजनों के लिए तेज़ रंगों वाले इनडोर पोस्टर और मज़बूत आउटडोर विज्ञापन फ्लेक्स बैनर।',
        formatAriaLabel: 'प्रिंट फॉर्मेट',
        formats: {
          posters: {
            label: 'A3 / A2 पोस्टर्स',
            note: 'ऑफ़र, इवेंट और घोषणाओं के लिए हाई-कंट्रास्ट कोटेड पेपर प्रिंट।',
          },
          flex: {
            label: 'शॉप फ्लेक्स बैनर',
            note: 'दुकानों के लिए मज़बूत आउटडोर विनाइल और आईलेट्स के साथ।',
          },
          backdrops: {
            label: 'इवेंट बैकड्रॉप्स',
            note: 'कार्यक्रमों और प्रदर्शनियों के लिए लो-ग्लेयर मैट बड़े प्रिंट।',
          },
        },
        cta: 'प्रिंटिंग की पूछताछ करें',
        whatsappTemplate: (formatLabel) =>
          `नमस्ते जाधव आर्ट्स, मुझे प्रिंटिंग (${formatLabel}) के बारे में कोटेशन चाहिए।`,
      },
    },
    portfolio: {
      kicker: 'पोर्टफोलियो',
      headline: 'काम जो खुद बोले।',
      filters: {
        all: 'सभी काम',
        nameplates: 'नेमप्लेट्स',
        'number-plates': 'नंबर प्लेट्स',
        stickers: 'स्टिकर्स',
        banners: 'बैनर और साइनेज',
      },
      materialLabel: 'मटेरियल',
      orderSimilar: 'व्हाट्सएप पर ऑर्डर करें',
      closePreview: 'प्रीव्यू बंद करें',
      whatsappTemplate: (title) =>
        `नमस्ते जाधव आर्ट्स, मैंने आपके पोर्टफोलियो में "${title}" देखा और इसका कोटेशन चाहता हूँ।`,
      items: {
        'acrylic-nameplate': {
          title: 'बैकलिट ओब्सीडियन और ब्रास नेमप्लेट',
          categoryLabel: 'नेमप्लेट्स',
          material: 'एनोडाइज्ड मैट ओब्सीडियन प्लेट, ब्रश्ड ब्रास इनले और 2700K LED हेलो',
          dimensions: '16 × 9 इंच',
          description:
            'महीन ब्रश्ड शैंपेन-ब्रास बॉर्डर, उभरे हुए 3D सैटिन-आइवरी अक्षर और वार्म बैकलिट LED लाइटिंग के साथ प्रीमियम नेमप्लेट।',
        },
        'vehicle-number-plates': {
          title: 'एम्बॉस्ड और 3D एक्रिलिक वाहन नंबर प्लेट्स',
          categoryLabel: 'नंबर प्लेट्स',
          material: 'एम्बॉस्ड एल्यूमिनियम और 3D एक्रिलिक IND प्लेट',
          dimensions: 'बाइक और कार के सभी साइज़',
          description:
            'बाइक, कार और कमर्शियल वाहनों के लिए स्टेनलेस रिवेट्स और न चमक खोने वाले अक्षरों वाली टिकाऊ नंबर प्लेट्स।',
        },
        'diecut-stickers': {
          title: 'डाई-कट वाहन और ऑफ-रोड स्टिकर्स',
          categoryLabel: 'स्टिकर्स',
          material: 'UV-सुरक्षित आउटडोअर कास्ट विनाइल',
          dimensions: 'कस्टम साइज़ कटिंग',
          description:
            'बाइक टैंक, कार बॉडी और विंडशील्ड के लिए सटीक कटिंग वाले 4x4 बैज, रेसिंग स्ट्राइप्स और कस्टम नेम डीकल्स।',
        },
        'wide-format-banner': {
          title: 'हाई-रेज़ोल्यूशन प्रमोशनल बैनर',
          categoryLabel: 'बैनर और साइनेज',
          material: 'हैवीवेट मैट फ्लेक्स और इको-सॉल्वेंट इंक',
          dimensions: '10 × 20 फीट तक',
          description:
            'दुकान और ब्रांड प्रमोशन के लिए दूर से भी साफ दिखने वाले चमकदार बड़े विज्ञापन बैनर और पोस्टर्स।',
        },
        'led-signboard': {
          title: 'इल्यूमिनेटेड 3D शॉपफ्रंट साइनबोर्ड',
          categoryLabel: 'बैनर और साइनेज',
          material: 'ACP पैनल और LED एक्रिलिक अक्षर',
          dimensions: 'कस्टम शॉपफ्रंट चौड़ाई',
          description:
            'मैट चारकोल ACP पैनल और चमकते 3D LED एक्रिलिक अक्षरों से बना आधुनिक दुकान का मुख्य साइनबोर्ड।',
        },
      },
    },
    about: {
      kicker: 'जाधव आर्ट्स के बारे में',
      headline: 'रचनात्मक विचार। बेहतरीन वास्तविक प्रिंट।',
      description:
        'विटा में स्थित एक डिजिटल प्रिंटिंग और कस्टमाइज्ड विजुअल-प्रोडक्ट स्टूडियो, जहाँ नेमप्लेट्स, वाहन नंबर प्लेट्स, रेडियम स्टिकर्स, पोस्टर और बैनर तैयार किए जाते हैं।',
      statRating: 'Google रेटिंग',
      statReviews: 'स्थानीय समीक्षाएं',
      statLocationValue: 'विटा',
      statLocationLabel: 'कराड रोड स्टूडियो',
    },
    contact: {
      kicker: 'स्टूडियो आएं या संदेश भेजें',
      headline: 'मन में कोई डिज़ाइन है? आइए प्रिंट करें।',
      address:
        'पांडुरंग कॉम्प्लेक्स, विटा - कराड रोड, हर्ष होम अप्लायंसेस के सामने, विटा, महाराष्ट्र 415311।',
      addressCompact: 'पांडुरंग कॉम्प्लेक्स, विटा - कराड रोड, विटा, महाराष्ट्र 415311।',
      hours: 'सुबह 9:30 – शाम 7:30 · शनिवार: बंद (अस्थायी)',
      callNow: 'अभी कॉल करें',
      whatsappNow: 'व्हाट्सएप करें',
      getDirections: 'दिशा-निर्देश देखें',
      whatsappGeneralMessage:
        'नमस्ते जाधव आर्ट्स, मुझे आपकी प्रिंटिंग सेवाओं के बारे में जानकारी चाहिए।',
      formTitle: 'कस्टम प्रिंट कोटेशन मांगें',
      formSubtitle:
        'अपना साइज़, टेक्स्ट या मात्रा लिखें और सीधे हमारे स्टूडियो डेस्क को भेजें।',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'जैसे रोहन जाधव',
      phoneLabel: 'फोन / व्हाट्सएप नंबर',
      phonePlaceholder: 'जैसे 98765 43210',
      productLabel: 'आप क्या प्रिंट करवाना चाहते हैं?',
      products: [
        'घर / दुकान की नेमप्लेट',
        'वाहन नंबर प्लेट (बाइक / कार / कमर्शियल)',
        'वाहन स्टिकर्स और डीकल्स',
        'प्रमोशनल पोस्टर्स',
        'बड़ा बैनर / साइनबोर्ड',
      ],
      notesLabel: 'प्रिंट विवरण (अक्षर, अनुमानित साइज़, मात्रा)',
      notesPlaceholder:
        "जैसे 16 x 9 इंच ओब्सीडियन ब्रास नेमप्लेट 'JADHAV ARTS' या 2 मैट बाइक स्टिकर।",
      submitButton: 'प्रिंट पूछताछ तैयार करें',
      readyTitle: 'आपकी प्रिंट जानकारी तैयार है',
      sendViaWhatsapp: 'व्हाट्सएप पर भेजें',
      newEnquiry: 'नई पूछताछ',
      errors: {
        name: 'कृपया अपना नाम दर्ज करें।',
        phone: 'कृपया सही 10-अंकों का मोबाइल या व्हाट्सएप नंबर दर्ज करें।',
        notes: 'कृपया साइज़, टेक्स्ट या प्रिंट की आवश्यकता संक्षेप में लिखें।',
      },
      compiledMessage: (name, phone, product, notes) =>
        `नमस्ते जाधव आर्ट्स, मेरा नाम ${name} (${phone}) है। मुझे "${product}" के बारे में जानकारी चाहिए। विवरण: ${notes}`,
    },
    footer: {
      copyright: '© 2026 जाधव आर्ट्स, विटा।',
    },
  },

  mr: {
    brandName: 'JADHAV ARTS',
    brandDisplay: 'जाधव आर्ट्स',
    nav: {
      home: 'मुख्यपृष्ठ',
      services: 'सेवा',
      nameplates: 'नेमप्लेट्स',
      numberPlates: 'नंबर प्लेट्स',
      stickers: 'स्टिकर्स',
      work: 'आमचे काम',
      about: 'आमच्याबद्दल',
      contact: 'संपर्क',
      contactCta: 'संपर्क साधा',
      openMenu: 'मेनू उघडा',
      closeMenu: 'मेनू बंद करा',
      call: 'कॉल',
      whatsapp: 'व्हॉट्सॲप',
      languageLabel: 'भाषा',
    },
    hero: {
      eyebrow: 'विटा, महाराष्ट्र · प्रिंटिंग स्टुडिओ',
      headline: 'तुमची ओळख घडवा. आम्ही ती प्रिंट करू.',
      subheadline:
        'कस्टम नेमप्लेट्स, वाहनांच्या नंबर प्लेट्स, रेडियम स्टिकर्स, पोस्टर्स आणि जाहिरात बॅनर्स. विटा येथे विश्वासार्ह प्रिंटिंग स्टुडिओ.',
      ctaPrimary: 'काम पहा',
      ctaSecondary: 'संपर्क साधा',
      cardNameplates: 'नेमप्लेट्स',
      cardNameplatesSpec: '3D अ‍ॅक्रिलिक',
      cardNumberPlates: 'नंबर प्लेट्स',
      cardStickers: 'स्टिकर्स',
      cardBanners: 'बॅनर्स',
    },
    rating: {
      reviews: '10 Google रिव्ह्यूज · विटा',
      hours: 'सकाळी 9:30 – संध्याकाळी 7:30 · रवि–शुक्र',
      listing: 'लिस्टिंग',
    },
    services: {
      kicker: 'आम्ही काय बनवतो',
      headline: 'लक्षात राहणारी दर्जेदार निर्मिती.',
      items: [
        {
          id: 'nameplates',
          index: '01',
          title: 'नेमप्लेट्स',
          subtitle: 'घर आणि दुकानासाठी',
          href: '#nameplates',
        },
        {
          id: 'number-plates',
          index: '02',
          title: 'नंबर प्लेट्स',
          subtitle: 'बाईक आणि कारसाठी',
          href: '#number-plates',
        },
        {
          id: 'stickers',
          index: '03',
          title: 'स्टिकर्स',
          subtitle: 'डेकल्स व रेडियम',
          href: '#stickers',
        },
        {
          id: 'posters',
          index: '04',
          title: 'पोस्टर्स',
          subtitle: 'जाहिरात व प्रमोशन',
          href: '#posters-banners',
        },
        {
          id: 'banners',
          index: '05',
          title: 'बॅनर्स',
          subtitle: 'लार्ज फॉरमॅट प्रिंट',
          href: '#posters-banners',
        },
      ],
    },
    showcases: {
      nameplates: {
        kicker: 'सिग्नेचर नेमप्लेट्स',
        headline: 'तुमच्या घराला किंवा व्यवसायाला द्या खास ओळख.',
        description:
          'विटा येथील घरे, कार्यालये आणि स्टुडिओसाठी अ‍ॅनोडाइज्ड प्लेट्स, ब्रश्ड ब्रास इनले आणि वॉर्म 2700K बॅकलिट 3D अक्षरांच्या प्रीमियम नेमप्लेट्स.',
        primaryLabel: 'मुख्य नाव / अक्षरे',
        primaryPlaceholder: 'उदा. JADHAV',
        secondaryLabel: 'उपशीर्षक / ओळ',
        secondaryPlaceholder: 'उदा. ARTS',
        finishAriaLabel: 'नेमप्लेट फिनिश',
        finishes: {
          'obsidian-brass': 'ऑब्सिडियन आणि गोल्ड',
          'emerald-gold': 'रॉयल एमराल्ड आणि ब्रास',
          'sapphire-pearl': 'सफायर आणि सॅटिन पर्ल',
        },
        ledHalo: 'LED हॅलो लाईट',
        cta: 'नेमप्लेट्स पहा',
        withLedNote: 'वॉर्म LED बॅकलाईटसह',
        threeD: {
          dragHint: '360° फिरवण्यासाठी ड्रॅग करा',
          explodeLabel: 'लेयर खोली',
          cameraFront: 'फ्रंट',
          cameraAngle: '3/4 अँगल',
          cameraSide: 'साईड व्ह्यू',
          hideControls: 'कंट्रोल्स लपवा',
          showControls: '3D कंट्रोल्स दाखवा',
          studioBadge: 'इंटरअॅक्टिव्ह 3D नेमप्लेट',
        },
        whatsappTemplate: (primary, secondary, finish, backlit) =>
          `नमस्कार जाधव आर्ट्स, मला "${primary}${secondary ? ` — ${secondary}` : ''}" या नावाने ${finish} फिनिश${backlit ? ' आणि वॉर्म LED हॅलो बॅकलाईटसह' : ''} कस्टम नेमप्लेटबद्दल माहिती हवी आहे.`,
      },
      numberPlates: {
        kicker: 'वाहनांच्या नंबर प्लेट्स',
        headline: 'प्रत्येक गाडीसाठी मजबूत व आकर्षक नंबर प्लेट्स.',
        description:
          'बाईक, कार, ट्रॅक्टर आणि व्यावसायिक वाहनांसाठी एम्बॉस्ड अ‍ॅल्युमिनियम, उभारलेले 3D अ‍ॅक्रिलिक आणि रिफ्लेक्टिव्ह रेडियम नंबर प्लेट्स अचूक फिटिंगसह.',
        plateInputLabel: 'गाडीचा रजिस्ट्रेशन नंबर',
        platePlaceholder: 'उदा. MH 10 JA 9481',
        vehicleAriaLabel: 'वाहनाचा प्रकार',
        vehicles: {
          bike: 'टू-व्हीलर (बाईक)',
          car: 'कार / SUV',
          commercial: 'कमर्शियल वाहन',
        },
        styleAriaLabel: 'नंबर प्लेट प्रकार',
        styles: {
          embossed: {
            label: 'IND एम्बॉस्ड',
            note: 'IND होलोग्राम आणि हॉट-स्टॅम्प काळ्या अक्षरांसह मजबूत अ‍ॅल्युमिनियम नंबर प्लेट.',
          },
          acrylic3d: {
            label: '3D उभारलेले अ‍ॅक्रिलिक',
            note: 'टिकाऊ मॅट अ‍ॅक्रिलिक बेसवर लेझर-कट चमकदार 3D अक्षरे.',
          },
          radium: {
            label: 'रिफ्लेक्टिव्ह रेडियम',
            note: 'रात्रीच्या प्रकाशातही स्पष्ट दिसणारे उच्च दर्जाचे रेडियम अक्षरे.',
          },
        },
        livePreviewLabel: 'लाईव्ह 3D नंबर प्लेट प्रिव्ह्यू',
        cta: 'व्हॉट्सॲपवर नंबर प्लेट ऑर्डर करा',
        whatsappTemplate: (plateNumber, vehicleType, styleLabel) =>
          `नमस्कार जाधव आर्ट्स, मला ${vehicleType} साठी "${plateNumber}" क्रमांकाची ${styleLabel} नंबर प्लेट ऑर्डर करायची आहे.`,
      },
      stickers: {
        kicker: 'वाहनांचे स्टिकर्स',
        headline: 'तुमची गाडी. तुमची स्टाईल.',
        description:
          'बाईक, कार आणि व्यावसायिक वाहनांसाठी ऊन-पावसात टिकणारे अचूक डाय-कट विनाईल स्टिकर्स आणि डेकल्स.',
        styleAriaLabel: 'स्टिकर प्रकार',
        styles: {
          bike: {
            label: 'बाईक टँक व वायझर',
            note: 'पेट्रोल टँक ग्राफिक्स, नंबर प्लेट आणि वायझरसाठी अचूक कटिंग.',
          },
          car: {
            label: '4x4 आणि कार ग्राफिक्स',
            note: 'साईड बॉडी स्ट्राईप्स, मागील काचेचे स्टिकर्स आणि ऑफ-रोड बॅजेस.',
          },
          lettering: {
            label: 'कस्टम नाव लेटरिंग',
            note: 'मराठी देवनागरी आणि इंग्रजीमध्ये रिफ्लेक्टिव्ह किंवा मॅट डाय-कट अक्षरे.',
          },
        },
        cta: 'कस्टम स्टिकर्स पहा',
        whatsappTemplate: (styleLabel) =>
          `नमस्कार जाधव आर्ट्स, मला कस्टम स्टिकर्स (${styleLabel}) बद्दल माहिती हवी आहे.`,
      },
      posters: {
        kicker: 'पोस्टर्स आणि बॅनर्स',
        headline: 'तुमचा संदेश ठळकपणे पोहोचवा.',
        description:
          'दुकानाच्या जाहिराती, उद्घाटन सोहळे आणि कार्यक्रमांसाठी आकर्षक रंगांचे पोस्टर्स आणि टिकाऊ आउटडोअर फ्लेक्स बॅनर्स.',
        formatAriaLabel: 'प्रिंट प्रकार',
        formats: {
          posters: {
            label: 'A3 / A2 पोस्टर्स',
            note: 'ऑफर्स, कार्यक्रम आणि जाहिरातींसाठी उच्च दर्जाचे कोटेड प्रिंट्स.',
          },
          flex: {
            label: 'शॉप फ्लेक्स बॅनर्स',
            note: 'दुकानाच्या दर्शनी भागासाठी मजबूत आउटडोअर विनाईल आणि आयलेट्ससह.',
          },
          backdrops: {
            label: 'इव्हेंट बॅकड्रॉप्स',
            note: 'कार्यक्रम आणि प्रदर्शनांसाठी लो-ग्लेअर मॅट भव्य प्रिंट्स.',
          },
        },
        cta: 'प्रिंटिंगबद्दल चौकशी करा',
        whatsappTemplate: (formatLabel) =>
          `नमस्कार जाधव आर्ट्स, मला प्रिंटिंग (${formatLabel}) साठी कोटेशन हवे आहे.`,
      },
    },
    portfolio: {
      kicker: 'पोर्टफोलिओ',
      headline: 'नजरेत भरणारी कामे.',
      filters: {
        all: 'सर्व कामे',
        nameplates: 'नेमप्लेट्स',
        'number-plates': 'नंबर प्लेट्स',
        stickers: 'स्टिकर्स',
        banners: 'बॅनर्स व साईनबोर्ड',
      },
      materialLabel: 'मटेरियल',
      orderSimilar: 'व्हॉट्सॲपवर ऑर्डर करा',
      closePreview: 'प्रिव्ह्यू बंद करा',
      whatsappTemplate: (title) =>
        `नमस्कार जाधव आर्ट्स, मी तुमच्या पोर्टफोलिओमध्ये "${title}" पाहिले आणि त्याचे कोटेशन हवे आहे.`,
      items: {
        'acrylic-nameplate': {
          title: 'बॅकलिट ऑब्सिडियन आणि ब्रास नेमप्लेट',
          categoryLabel: 'नेमप्लेट्स',
          material: 'अ‍ॅनोडाइज्ड मॅट ऑब्सिडियन प्लेट, ब्रश्ड ब्रास इनले आणि 2700K LED हॅलो',
          dimensions: '16 × 9 इंच',
          description:
            'नाजूक ब्रश्ड शॅम्पेन-ब्रास बॉर्डर, उभारलेली 3D सॅटिन-आयव्हरी अक्षरे आणि उबदार बॅकलिट LED प्रकाशासह प्रीमियम नेमप्लेट.',
        },
        'vehicle-number-plates': {
          title: 'एम्बॉस्ड आणि 3D अ‍ॅक्रिलिक वाहन नंबर प्लेट्स',
          categoryLabel: 'नंबर प्लेट्स',
          material: 'एम्बॉस्ड अ‍ॅल्युमिनियम आणि 3D अ‍ॅक्रिलिक IND प्लेट',
          dimensions: 'बाईक व कारचे सर्व आकार',
          description:
            'बाईक, कार आणि व्यावसायिक वाहनांसाठी स्टेनलेस रिवेट्स आणि न फिकटणाऱ्या अक्षरांसह मजबूत नंबर प्लेट्स.',
        },
        'diecut-stickers': {
          title: 'डाय-कट वाहन आणि ऑफ-रोड स्टिकर्स',
          categoryLabel: 'स्टिकर्स',
          material: 'UV-संरक्षित आउटडोअर कास्ट विनाईल',
          dimensions: 'कस्टम आकार कटिंग',
          description:
            'बाईक टँक, कार बॉडी आणि काचांसाठी अचूक कटिंग केलेले 4x4 बॅजेस, रेसिंग स्ट्राईप्स आणि कस्टम नाव डेकल्स.',
        },
        'wide-format-banner': {
          title: 'हाय-रिझोल्यूशन जाहिरात बॅनर',
          categoryLabel: 'बॅनर्स व साईनबोर्ड',
          material: 'हेवीवेट मॅट फ्लेक्स आणि इको-सॉल्व्हंट इंक',
          dimensions: '10 × 20 फूट पर्यंत',
          description:
            'दुकान आणि ब्रँड जाहिरातीसाठी लांबूनही स्पष्ट दिसणारे ठळक रंगांचे मोठे आउटडोअर बॅनर्स आणि पोस्टर्स.',
        },
        'led-signboard': {
          title: 'एलईडी 3D शॉपफ्रंट साईनबोर्ड',
          categoryLabel: 'बॅनर्स व साईनबोर्ड',
          material: 'ACP पॅनेल आणि LED अ‍ॅक्रिलिक अक्षरे',
          dimensions: 'कस्टम दुकानाची रुंदी',
          description:
            'मॅट चारकोल ACP पॅनेल आणि उजळणाऱ्या 3D LED अ‍ॅक्रिलिक अक्षरांसह आधुनिक दुकानाचा आकर्षक मुख्य साईनबोर्ड.',
        },
      },
    },
    about: {
      kicker: 'जाधव आर्ट्सबद्दल',
      headline: 'कल्पक डिझाइन. दर्जेदार प्रत्यक्ष प्रिंट.',
      description:
        'विटा येथील डिजिटल प्रिंटिंग आणि कस्टमाइज्ड व्हिज्युअल-प्रॉडक्ट्स स्टुडिओ — नेमप्लेट्स, वाहनांच्या नंबर प्लेट्स, रेडियम स्टिकर्स, पोस्टर्स आणि बॅनर्सची खात्रीशीर निर्मिती.',
      statRating: 'Google रेटिंग',
      statReviews: 'स्थानिक रिव्ह्यूज',
      statLocationValue: 'विटा',
      statLocationLabel: 'कराड रोड स्टुडिओ',
    },
    contact: {
      kicker: 'स्टुडिओला भेट द्या किंवा संदेश पाठवा',
      headline: 'मनात काही डिझाइन आहे का? चला प्रिंट करूया.',
      address:
        'पांडुरंग कॉम्प्लेक्स, विटा - कराड रोड, हर्ष होम अप्लायन्सेस समोर, विटा, महाराष्ट्र 415311.',
      addressCompact: 'पांडुरंग कॉम्प्लेक्स, विटा - कराड रोड, विटा, महाराष्ट्र 415311.',
      hours: 'सकाळी 9:30 – संध्याकाळी 7:30 · शनिवार: बंद (तात्पुरते)',
      callNow: 'आता कॉल करा',
      whatsappNow: 'व्हॉट्सॲप करा',
      getDirections: 'दिशा पहा (मॅप)',
      whatsappGeneralMessage:
        'नमस्कार जाधव आर्ट्स, मला तुमच्या प्रिंटिंग सेवांबद्दल माहिती हवी आहे.',
      formTitle: 'कस्टम प्रिंट कोटेशन मागवा',
      formSubtitle:
        'तुमचे माप, मजकूर किंवा संख्या लिहा आणि थेट आमच्या स्टुडिओ डेस्कला पाठवा.',
      nameLabel: 'तुमचे नाव',
      namePlaceholder: 'उदा. रोहन जाधव',
      phoneLabel: 'फोन / व्हॉट्सॲप क्रमांक',
      phonePlaceholder: 'उदा. 98765 43210',
      productLabel: 'तुम्हाला काय प्रिंट करायचे आहे?',
      products: [
        'घर / दुकानाची नेमप्लेट',
        'वाहनाची नंबर प्लेट (बाईक / कार / कमर्शियल)',
        'वाहनांचे स्टिकर्स व डेकल्स',
        'प्रमोशनल पोस्टर्स',
        'मोठे बॅनर / साईनबोर्ड',
      ],
      notesLabel: 'प्रिंट तपशील (मजकूर, अंदाजे आकार, संख्या)',
      notesPlaceholder:
        "उदा. 16 x 9 इंच ऑब्सिडियन ब्रास नेमप्लेट 'JADHAV ARTS', किंवा 2 मॅट बाईक स्टिकर्स.",
      submitButton: 'प्रिंट चौकशी तयार करा',
      readyTitle: 'तुमची प्रिंट माहिती तयार आहे',
      sendViaWhatsapp: 'व्हॉट्सॲपवर पाठवा',
      newEnquiry: 'नवीन चौकशी',
      errors: {
        name: 'कृपया तुमचे नाव लिहा.',
        phone: 'कृपया वैध 10-अंकी मोबाईल किंवा व्हॉट्सॲप क्रमांक टाका.',
        notes: 'कृपया आकार, मजकूर किंवा प्रिंटची गरज थोडक्यात लिहा.',
      },
      compiledMessage: (name, phone, product, notes) =>
        `नमस्कार जाधव आर्ट्स, माझे नाव ${name} (${phone}) आहे. मला "${product}" बद्दल चौकशी करायची आहे. तपशील: ${notes}`,
    },
    footer: {
      copyright: '© 2026 जाधव आर्ट्स, विटा.',
    },
  },
};
