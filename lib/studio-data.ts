import type { StaticImageData } from 'next/image';
import { BUSINESS_CONFIG } from '@/lib/business-config';

// Authentic Jadhav Arts photography only (Vita, Maharashtra real-world offerings)
import enhancedSignboardImg from '@/src/assets/images/jadhav_arts_enhanced_signboard_1797524152209.jpg';
import displaySignboardImg from '@/src/assets/images/display_signboard_1797514417430.jpg';
import luxuryNameplateImg from '@/src/assets/images/jadhav_arts_luxury_nameplate_1797523147367.jpg';
import matteNameplateImg from '@/src/assets/images/nameplate_jadhav_arts_1797522707998.jpg';
import showcaseNameplateImg from '@/src/assets/images/nameplate_showcase_1797514415299.jpg';
import vehicleNumberPlatesImg from '@/src/assets/images/vehicle_number_plates_1797524826982.jpg';
import radiumStickersImg from '@/src/assets/images/vehicle_stickers_1797514416128.jpg';
import bannerPrintImg from '@/src/assets/images/poster_banner_print_1797514417934.jpg';

export type Lang = 'en' | 'hi' | 'mr';

export type ServiceId =
  | 'led-signboards'
  | 'nameplates-plates'
  | 'digital-offset'
  | 'custom-logos'
  | 'plastic-radium'
  | 'canvas-frames';

export type GalleryFilter =
  | 'all'
  | 'LED Signboards'
  | 'Nameplates'
  | 'Printing'
  | 'Logos'
  | 'Canvas Frames';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export const STUDIO_INFO = {
  brandName: BUSINESS_CONFIG.brandName,
  brandHi: BUSINESS_CONFIG.brandHi,
  brandMr: BUSINESS_CONFIG.brandMr,
  city: BUSINESS_CONFIG.city,
  address: BUSINESS_CONFIG.address,
  hours: BUSINESS_CONFIG.hours,
  phoneDisplay: BUSINESS_CONFIG.phoneDisplay,
  phoneHref: BUSINESS_CONFIG.phoneHref,
  whatsappBase: BUSINESS_CONFIG.whatsappBase,
  mapsHref: BUSINESS_CONFIG.mapsHref,
  rating: BUSINESS_CONFIG.googleRatingDisplay,
  reviewLabel: BUSINESS_CONFIG.reviewLabel,
};

export function getBrandLabel(lang: Lang): string {
  if (lang === 'en') return STUDIO_INFO.brandName;
  if (lang === 'hi') return STUDIO_INFO.brandHi;
  return STUDIO_INFO.brandMr;
}

export function buildWhatsAppHref(message: string): string {
  return `${STUDIO_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const UI_COPY = {
  nav: {
    services: { en: 'Services', hi: 'सेवाएं', mr: 'सेवा' },
    gallery: { en: 'Gallery', hi: 'गैलरी', mr: 'गॅलरी' },
    process: { en: 'Process', hi: 'प्रक्रिया', mr: 'प्रक्रिया' },
    contact: { en: 'Contact', hi: 'संपर्क', mr: 'संपर्क' },
    cta: { en: 'Get Quote', hi: 'कोटेशन लें', mr: 'कोटेशन घ्या' },
  },
  hero: {
    kicker: {
      en: 'Vita, Maharashtra · Signage & Printing Studio',
      hi: 'विटा, महाराष्ट्र · साइनेज व प्रिंटिंग स्टूडियो',
      mr: 'विटा, महाराष्ट्र · सायनेज व प्रिंटिंग स्टुडिओ',
    },
    headlinePart1: {
      en: 'Precision Printing.',
      hi: 'सटीक प्रिंटिंग.',
      mr: 'अचूक प्रिंटिंग.',
    },
    headlineAccent: {
      en: 'Luminous Signage.',
      hi: 'चमकदार साइनेज.',
      mr: 'तेजस्वी सायनेज.',
    },
    headlinePart2: {
      en: 'Crafted in Vita.',
      hi: 'विटा में निर्मित उत्कृष्ट कार्य.',
      mr: 'विट्यात घडवलेले काम.',
    },
    subhead: {
      en: 'Custom backlit LED signboards, bungalow nameplates, IND vehicle number plates, digital & offset printing, radium stickers, shop logos, and gallery canvas frames built for homes and businesses across Vita.',
      hi: 'बैकलिट एलईडी साइनेज बोर्ड, बंगले की नेमप्लेट्स, IND वाहन नंबर प्लेट्स, डिजिटल व ऑफसेट प्रिंटिंग, रेडियम स्टिकर्स, दुकान लोगो और कैनवास फोटो फ्रेम्स — आपके घर और व्यवसाय के लिए।',
      mr: 'बॅकलिट एलईडी सायनेज बोर्ड, बंगल्याच्या नेमप्लेट्स, IND वाहन नंबर प्लेट्स, डिजिटल व ऑफसेट प्रिंटिंग, रेडियम स्टिकर्स, दुकान लोगो आणि कॅनव्हास फोटो फ्रेम्स — आपल्या घर व व्यवसायासाठी.',
    },
    primaryCta: { en: 'Explore Services', hi: 'सभी सेवाएं देखें', mr: 'सर्व सेवा पहा' },
    secondaryCta: { en: 'WhatsApp Quote', hi: 'व्हाट्सऐप कोटेशन', mr: 'व्हॉट्सॲप कोटेशन' },
    ledPowerOn: { en: 'LED Power: ON', hi: 'LED पावर: चालू', mr: 'LED पॉवर: चालू' },
    ledPowerOff: { en: 'LED Power: OFF', hi: 'LED पावर: बंद', mr: 'LED पॉवर: बंद' },
    specimenTag: { en: '3D Acrylic Signboard', hi: '3D एक्रिलिक साइनेज', mr: '3D ॲक्रिलिक सायनेज' },
    specimenPowerOn: { en: '2700K Glow Active', hi: '2700K लाइट चालू', mr: '2700K लाईट चालू' },
    specimenPowerOff: { en: 'Power Standby', hi: 'पावर बंद', mr: 'पॉवर बंद' },
    specimenHint: {
      en: 'Move cursor over signboard to inspect 3D depth',
      hi: '3D गहराई देखने के लिए बोर्ड पर कर्सर घुमाएं',
      mr: '3D खोली पाहण्यासाठी बोर्डवर कर्सर फिरवा',
    },
    addressShort: {
      en: 'Pandurang Complex, Karad Road',
      hi: 'पांडुरंग कॉम्प्लेक्स, कराड रोड',
      mr: 'पांडुरंग कॉम्प्लेक्स, कराड रोड',
    },
    metrics: [
      {
        value: '06',
        label: {
          en: 'Core Shop Services',
          hi: 'मुख्य दुकान सेवाएं',
          mr: 'मुख्य सेवा विभाग',
        },
      },
      {
        value: 'MH 10',
        label: {
          en: 'IND Bike & Car Plates',
          hi: 'IND बाइक व कार प्लेट्स',
          mr: 'IND बाईक व कार प्लेट्स',
        },
      },
      {
        value: 'IP65',
        label: {
          en: 'Weatherproof LED Boards',
          hi: 'वाटरप्रूफ LED बोर्ड',
          mr: 'वॉटरप्रूफ LED बोर्ड',
        },
      },
      {
        value: 'EN · हिं · म',
        label: {
          en: 'Multilingual Design & Print',
          hi: 'तीनों भाषाओं में डिज़ाइन व प्रिंट',
          mr: 'तिन्ही भाषांमध्ये डिझाइन व प्रिंट',
        },
      },
    ],
  },
  servicesSection: {
    kicker: { en: 'What We Make', hi: 'हमारी सेवाएं', mr: 'आमच्या सेवा' },
    heading: {
      en: 'Six Real-World Services Under One Roof',
      hi: 'घर और व्यवसाय के लिए 6 मुख्य सेवाएं',
      mr: 'घरासाठी व व्यवसायासाठी ६ मुख्य सेवा',
    },
    subhead: {
      en: 'From shopfront LED boards and MH 10 vehicle number plates to wedding invitations, radium decals, logos, and framed family portraits.',
      hi: 'दुकान के LED बोर्ड और MH 10 नंबर प्लेट्स से लेकर शादी कार्ड, रेडियम कटिंग, लोगो और कैनवास फ्रेम्स तक सब कुछ एक ही जगह।',
      mr: 'दुकानाचे एलईडी बोर्ड आणि MH 10 नंबर प्लेट्सपासून लग्नपत्रिका, रेडियम कटिंग, लोगो आणि कॅनव्हास फ्रेम्सपर्यंत सर्व काम एकाच ठिकाणी.',
    },
    requestBtn: { en: 'Request Quote', hi: 'कोटेशन मांगें', mr: 'कोटेशन मागा' },
    turnaroundPrefix: { en: 'Est.', hi: 'अनुमानित', mr: 'अंदाजे' },
  },
  gallerySection: {
    kicker: { en: 'Real Studio Work', hi: 'हमारा असली काम', mr: 'आमचे प्रत्यक्ष काम' },
    heading: { en: 'Shop & Home Showcase', hi: 'प्रोजेक्ट गैलरी', mr: 'प्रोजेक्ट गॅलरी' },
    subhead: {
      en: 'Browse actual signage, bungalow nameplates, IND vehicle plates, radium work, banners, and framed wall art crafted for local customers.',
      hi: 'हमारे ग्राहकों के लिए बनाए गए साइनेज, बंगले की नेमप्लेट्स, नंबर प्लेट्स, रेडियम स्टिकर्स, बैनर्स और कैनवास फ्रेम्स देखें।',
      mr: 'आमच्या ग्राहकांसाठी बनवलेले सायनेज, बंगल्याच्या नेमप्लेट्स, नंबर प्लेट्स, रेडियम स्टिकर्स, बॅनर्स आणि कॅनव्हास फ्रेम्स पहा.',
    },
    orderSimilar: {
      en: 'Request Similar Work',
      hi: 'ऐसा ही काम बनवाएं',
      mr: 'असेच काम बनवून घ्या',
    },
    materialLabel: { en: 'Material', hi: 'सामग्री', mr: 'साहित्य' },
    dimensionsLabel: { en: 'Dimensions', hi: 'आकार', mr: 'साईज' },
    finishLabel: { en: 'Finish', hi: 'फिनिश', mr: 'फिनिश' },
    prevBtn: { en: 'Prev', hi: 'पीछे', mr: 'मागे' },
    nextBtn: { en: 'Next', hi: 'आगे', mr: 'पुढे' },
  },
  processSection: {
    kicker: { en: 'How We Work', hi: 'काम करने का तरीका', mr: 'काम करण्याची पद्धत' },
    heading: {
      en: 'From Rough Idea to Finished Installation',
      hi: 'डिज़ाइन से लेकर पक्की फिटिंग तक',
      mr: 'डिझाइनपासून अचूक फिटिंगपर्यंत',
    },
    subhead: {
      en: 'Clear design proofs, clean materials, and careful finishing for every order—small nameplates or full shopfront boards.',
      hi: 'छोटी नेमप्लेट हो या पूरी दुकान का बोर्ड — हर काम में सटीक प्रूफ, टिकाऊ सामग्री और साफ फिनिशिंग।',
      mr: 'छोटी नेमप्लेट असो वा संपूर्ण दुकानाचा बोर्ड — प्रत्येक कामात अचूक प्रूफ, टिकाऊ साहित्य आणि स्वच्छ फिनिशिंग.',
    },
  },
  quoteSection: {
    kicker: { en: 'Quick Estimate', hi: 'त्वरित दर अनुमान', mr: 'त्वरित दर अंदाज' },
    heading: {
      en: 'Get a WhatsApp Quote From Our Shop',
      hi: 'सीधे व्हाट्सऐप पर कोटेशन पाएं',
      mr: 'थेट व्हॉट्सॲपवर कोटेशन मिळवा',
    },
    subhead: {
      en: 'Choose the service you need, enter approximate size or quantity, and send your inquiry straight to Jadhav Arts on WhatsApp.',
      hi: 'अपनी पसंदीदा सेवा चुनें, अनुमानित साइज़ और संख्या लिखें, और सीधे व्हाट्सऐप पर पूछताछ भेजें।',
      mr: 'तुम्हाला हवी असलेली सेवा निवडा, अंदाजे साईज व संख्या लिहा आणि थेट व्हॉट्सॲपवर चौकशी पाठवा.',
    },
    addressLabel: { en: 'Shop Address', hi: 'दुकान का पता', mr: 'दुकानाचा पत्ता' },
    hoursLabel: { en: 'Shop Hours', hi: 'समय', mr: 'वेळ' },
    phoneLabel: { en: 'Phone & WhatsApp', hi: 'फोन व व्हाट्सऐप', mr: 'फोन व व्हॉट्सॲप' },
    callBtn: { en: 'Call Shop', hi: 'कॉल करें', mr: 'कॉल करा' },
    directionsBtn: { en: 'Directions', hi: 'मैप देखें', mr: 'मॅप पहा' },
    serviceField: { en: 'Service Needed', hi: 'चाहिए वह सेवा चुनें', mr: 'हवी असलेली सेवा' },
    sizeField: {
      en: 'Approx. Size / Vehicle Type',
      hi: 'अनुमानित साइज़ / वाहन प्रकार',
      mr: 'अंदाजे साईज / वाहन प्रकार',
    },
    sizePlaceholder: {
      en: 'e.g., 10×4 ft board, Bike plate, or 16×9 in',
      hi: 'उदा. 10×4 फीट बोर्ड, बाइक प्लेट या 16×9 इंच',
      mr: 'उदा. १०×४ फूट बोर्ड, बाईक प्लेट किंवा १६×९ इंच',
    },
    qtyField: { en: 'Quantity', hi: 'संख्या', mr: 'संख्या' },
    nameField: { en: 'Your Name', hi: 'आपका नाम', mr: 'तुमचे नाव' },
    namePlaceholder: {
      en: 'Full name or shop name',
      hi: 'पूरा नाम या दुकान का नाम',
      mr: 'पूर्ण नाव किंवा दुकानाचे नाव',
    },
    phoneField: {
      en: 'Mobile / WhatsApp',
      hi: 'मोबाइल / व्हाट्सऐप नंबर',
      mr: 'मोबाईल / व्हॉट्सॲप नंबर',
    },
    notesField: {
      en: 'Notes or Text on Board / Plate',
      hi: 'बोर्ड / प्लेट का टेक्स्ट या अन्य विवरण',
      mr: 'बोर्ड / प्लेटवरील मजकूर किंवा तपशील',
    },
    notesPlaceholder: {
      en: 'Share name for nameplate, vehicle number, LED colour, or printing details...',
      hi: 'नेमप्लेट का नाम, गाड़ी का नंबर, LED रंग या प्रिंटिंग की जानकारी लिखें...',
      mr: 'नेमप्लेटवरील नाव, गाडीचा नंबर, LED रंग किंवा प्रिंटिंगची माहिती लिहा...',
    },
    sendWaBtn: {
      en: 'Send Inquiry on WhatsApp',
      hi: 'व्हाट्सऐप पर पूछताछ भेजें',
      mr: 'व्हॉट्सॲपवर चौकशी पाठवा',
    },
    callbackBtn: {
      en: 'Save Callback Request',
      hi: 'कॉल बैक अनुरोध भेजें',
      mr: 'कॉल बॅक विनंती पाठवा',
    },
    selectedLabel: { en: 'Selected:', hi: 'चुनी गई सेवा:', mr: 'निवडलेली सेवा:' },
    nameError: {
      en: 'Please enter your name.',
      hi: 'कृपया अपना नाम दर्ज करें।',
      mr: 'कृपया तुमचे नाव प्रविष्ट करा.',
    },
    phoneError: {
      en: 'Please enter a valid 10-digit mobile or WhatsApp number.',
      hi: 'कृपया सही 10 अंकों का मोबाइल या व्हाट्सऐप नंबर दर्ज करें।',
      mr: 'कृपया वैध १०-अंकी मोबाईल किंवा व्हॉट्सॲप नंबर द्या.',
    },
    callbackReadyNote: {
      en: 'Tap Send Inquiry on WhatsApp below to reach our Vita shop directly.',
      hi: 'सीधे हमारी विटा दुकान पर भेजने के लिए नीचे व्हाट्सऐप बटन पर क्लिक करें।',
      mr: 'थेट दुकानात पाठवण्यासाठी खालील व्हॉट्सॲप बटणावर क्लिक करा.',
    },
  },
  footer: {
    tagline: {
      en: 'Trusted local studio for LED signboards, bungalow nameplates, IND vehicle number plates, digital printing, radium stickers, custom logos, and canvas frames.',
      hi: 'एलईडी साइनेज बोर्ड, बंगले की नेमप्लेट्स, IND नंबर प्लेट्स, डिजिटल प्रिंटिंग, रेडियम स्टिकर्स, लोगो और कैनवास फ्रेम्स के लिए विटा का भरोसेमंद स्टूडियो।',
      mr: 'एलईडी सायनेज बोर्ड, बंगल्याच्या नेमप्लेट्स, IND नंबर प्लेट्स, डिजिटल प्रिंटिंग, रेडियम स्टिकर्स, लोगो आणि कॅनव्हास फ्रेम्ससाठी विट्यातील विश्वासार्ह स्टुडिओ.',
    },
    servicesHeading: { en: 'Our Services', hi: 'हमारी सेवाएं', mr: 'आमच्या सेवा' },
    linksHeading: { en: 'Navigation', hi: 'मेनू', mr: 'मेनू' },
    contactHeading: { en: 'Visit & Contact', hi: 'पता व संपर्क', mr: 'भेट व संपर्क' },
    rights: {
      en: 'All rights reserved.',
      hi: 'सर्वाधिकार सुरक्षित।',
      mr: 'सर्व हक्क राखीव.',
    },
  },
};

export interface ServiceOffering {
  id: ServiceId;
  index: string;
  title: LocalizedText;
  categoryLabel: Exclude<GalleryFilter, 'all'>;
  categoryLocalized: LocalizedText;
  description: LocalizedText;
  itemsIncluded: LocalizedText;
  specs: string[];
  turnaround: LocalizedText;
  image?: StaticImageData;
  alt?: string;
  visualType?: 'photo' | 'logo-specimen' | 'canvas-specimen';
  spanClass: string;
  aspectClass: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'led-signboards',
    index: '01',
    title: {
      en: 'LED Signboards & 3D Signage',
      hi: 'LED साइनेज व 3D अक्षर बोर्ड',
      mr: 'LED सायनेज व 3D अक्षर बोर्ड',
    },
    categoryLabel: 'LED Signboards',
    categoryLocalized: { en: 'LED Signboards', hi: 'LED साइनेज', mr: 'LED सायनेज' },
    description: {
      en: 'Backlit 3D acrylic letter boards, glowing ACP shop fascias, and weatherproof LED signboards built for shops, clinics, showrooms, and offices across Vita.',
      hi: 'दुकानों, क्लिनिक, शोरूम और ऑफिस के लिए बैकलिट 3D एक्रिलिक अक्षर बोर्ड, ACP फेशिया और हर मौसम में टिकने वाले LED साइनेज।',
      mr: 'दुकाने, क्लिनिक, शोरूम आणि ऑफिससाठी बॅकलिट 3D ॲक्रिलिक अक्षर बोर्ड, ACP फॅशिया आणि पावसाळ्यात टिकणारे LED सायनेज.',
    },
    itemsIncluded: {
      en: 'Shop fascia boards · 3D acrylic letters · Glowing clinic & showroom signs',
      hi: 'दुकान बोर्ड · 3D अक्षर · ग्लो साइन व LED फेशिया',
      mr: 'दुकान बोर्ड · 3D अक्षरे · ग्लो साइन व LED फॅशिया',
    },
    specs: ['IP65 LED', '3D Acrylic', 'ACP Fascia'],
    turnaround: { en: '4–7 days', hi: '4–7 दिन', mr: '४–७ दिवस' },
    image: enhancedSignboardImg,
    alt: 'Jadhav Arts illuminated 3D LED storefront signboard in English and Marathi',
    visualType: 'photo',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'nameplates-plates',
    index: '02',
    title: {
      en: 'Custom Nameplates & Vehicle Number Plates',
      hi: 'नेमप्लेट्स व वाहन नंबर प्लेट्स',
      mr: 'नेमप्लेट्स व वाहन नंबर प्लेट्स',
    },
    categoryLabel: 'Nameplates',
    categoryLocalized: { en: 'Nameplates', hi: 'नेमप्लेट्स', mr: 'नेमप्लेट्स' },
    description: {
      en: 'Backlit acrylic & brass bungalow nameplates in English, Hindi, or Marathi, plus precision-cut IND embossed and 3D raised vehicle number plates for bikes and cars.',
      hi: 'बंगले व फ्लैट के लिए इंग्लिश/हिंदी/मराठी एक्रिलिक व ब्रास नेमप्लेट्स, और बाइक व कार के लिए IND एम्बॉस्ड एवं 3D नंबर प्लेट्स।',
      mr: 'बंगले व फ्लॅटसाठी इंग्लिश/हिंदी/मराठी ॲक्रिलिक व ब्रास नेमप्लेट्स, तसेच बाईक व कारसाठी IND एम्बॉस्ड आणि 3D नंबर प्लेट्स.',
    },
    itemsIncluded: {
      en: 'Bungalow letters · Office plaques · MH 10 Bike & Car plates',
      hi: 'बंगले के अक्षर · ऑफिस नेमप्लेट · MH 10 बाइक व कार नंबर प्लेट्स',
      mr: 'बंगल्याची अक्षरे · ऑफिस नेमप्लेट · MH 10 बाईक व कार नंबर प्लेट्स',
    },
    specs: ['IND Ready', 'Brass & Acrylic', 'MH 10 / Custom'],
    turnaround: { en: '1–3 days', hi: '1–3 दिन', mr: '१–३ दिवस' },
    image: vehicleNumberPlatesImg,
    alt: 'Indian embossed aluminium and 3D black acrylic vehicle registration number plates reading MH 10 JA 9481 and MH 04 BD 3021',
    visualType: 'photo',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'digital-offset',
    index: '03',
    title: {
      en: 'Digital & Offset Printing',
      hi: 'डिजिटल व ऑफसेट प्रिंटिंग',
      mr: 'डिजिटल व ऑफसेट प्रिंटिंग',
    },
    categoryLabel: 'Printing',
    categoryLocalized: { en: 'Printing', hi: 'प्रिंटिंग', mr: 'प्रिंटिंग' },
    description: {
      en: 'Sharp visiting cards, pamphlets, brochures, shop posters, Marathi, Hindi & English wedding invitations, bill books, and bulk flex banners printed with rich colour accuracy.',
      hi: 'विजिटिंग कार्ड्स, पैम्फलेट्स, ब्रोशर, पोस्टर्स, शादी निमंत्रण पत्र, बिल बुक्स और बड़े फ्लेक्स बैनर्स उच्च गुणवत्ता वाले रंगों में।',
      mr: 'व्हिजिटिंग कार्ड्स, पॅम्प्लेट्स, ब्रोशर, पोस्टर्स, लग्नपत्रिका, बिल बुक्स आणि मोठ्या आकाराचे फ्लेक्स बॅनर्स उच्च दर्जाच्या रंगात.',
    },
    itemsIncluded: {
      en: 'Visiting cards · Wedding invites · Posters & flex banners',
      hi: 'विजिटिंग कार्ड्स · शादी कार्ड · पोस्टर्स व फ्लेक्स बैनर्स',
      mr: 'व्हिजिटिंग कार्ड्स · लग्नपत्रिका · पोस्टर्स व फ्लेक्स बॅनर्स',
    },
    specs: ['300 GSM', 'Offset & Digital', 'Wide Flex'],
    turnaround: { en: '1–4 days', hi: '1–4 दिन', mr: '१–४ दिवस' },
    image: bannerPrintImg,
    alt: 'Large-format commercial digital printer producing vibrant promotional banners and posters',
    visualType: 'photo',
    spanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'custom-logos',
    index: '04',
    title: {
      en: 'Custom Graphic Logos & Branding',
      hi: 'कस्टम ग्राफिक लोगो व ब्रांडिंग',
      mr: 'कस्टम ग्राफिक लोगो व ब्रँडिंग',
    },
    categoryLabel: 'Logos',
    categoryLocalized: { en: 'Logos', hi: 'लोगो', mr: 'लोगो' },
    description: {
      en: 'Original shop and business logos, Hindi/Marathi calligraphy marks, vector artwork, visiting card layouts, and complete signage-ready branding kits.',
      hi: 'दुकानों व व्यवसायों के लिए नए लोगो, हिंदी/मराठी कैलीग्राफी, वेक्टर डिज़ाइन, कार्ड लेआउट और पूरी शॉप ब्रांडिंग किट।',
      mr: 'दुकाने व व्यवसायांसाठी नवीन लोगो, हिंदी/मराठी कॅलिग्राफी, वेक्टर डिझाइन, कार्ड लेआउट आणि संपूर्ण शॉप ब्रँडिंग किट.',
    },
    itemsIncluded: {
      en: 'Shop logos · Devanagari calligraphy · Print-ready vector master files',
      hi: 'बिज़नेस लोगो · हिंदी व मराठी कैलीग्राफी · वेक्टर फाइल्स',
      mr: 'बिझनेस लोगो · मराठी व हिंदी कॅलिग्राफी · वेक्टर डिझाइन फाइल्स',
    },
    specs: ['Vector Master', 'EN · हिं · म', 'Brand Kit'],
    turnaround: { en: '2–5 days', hi: '2–5 दिन', mr: '२–५ दिवस' },
    visualType: 'logo-specimen',
    spanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'plastic-radium',
    index: '05',
    title: {
      en: 'Plastic Substrate & Radium Printing',
      hi: 'प्लास्टिक UV व रेडियम प्रिंटिंग',
      mr: 'प्लास्टिक UV व रेडियम प्रिंटिंग',
    },
    categoryLabel: 'Printing',
    categoryLocalized: { en: 'Printing', hi: 'प्रिंटिंग', mr: 'प्रिंटिंग' },
    description: {
      en: 'Long-lasting UV printing on rigid PVC, acrylic, and sunboard displays, reflective radium bike/car stickers, custom racing decals, and outdoor ad banners.',
      hi: 'PVC, एक्रिलिक व सनबोर्ड पर UV प्रिंटिंग, बाइक व कार के लिए रेडियम स्टिकर्स, कस्टम ग्राफिक्स और आउटडोर विज्ञापन बैनर्स।',
      mr: 'PVC, ॲक्रिलिक व सनबोर्डवर UV प्रिंटिंग, बाईक व कारसाठी रेडियम स्टिकर्स, कस्टम ग्राफिक्स आणि जाहिरात बॅनर्स.',
    },
    itemsIncluded: {
      en: 'Radium cut decals · Sunboard & PVC signs · Vehicle graphics & ID tags',
      hi: 'रेडियम कटिंग · सनबोर्ड व PVC बोर्ड · गाड़ी के स्टिकर्स',
      mr: 'रेडियम कटिंग · सनबोर्ड व PVC बोर्ड · गाडीचे स्टिकर्स',
    },
    specs: ['UV Flatbed', 'Radium Cut', 'PVC & Sunboard'],
    turnaround: { en: '1–3 days', hi: '1–3 दिन', mr: '१–३ दिवस' },
    image: radiumStickersImg,
    alt: 'Die-cut custom vehicle radium stickers and off-road decals neatly laid out on a workshop cutting mat',
    visualType: 'photo',
    spanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'canvas-frames',
    index: '06',
    title: {
      en: 'Canvas Photo Frames',
      hi: 'कैनवास फोटो फ्रेम्स',
      mr: 'कॅनव्हास फोटो फ्रेम्स',
    },
    categoryLabel: 'Canvas Frames',
    categoryLocalized: { en: 'Canvas Frames', hi: 'कैनवास फ्रेम्स', mr: 'कॅनव्हास फ्रेम्स' },
    description: {
      en: 'Gallery-grade stretched canvas prints for family portraits, wedding photography, spiritual art, and office walls finished in matte black, walnut, or gold-trimmed frames.',
      hi: 'परिवार के फोटो, शादी के पोर्ट्रेट, आध्यात्मिक चित्रों और ऑफिस वॉल आर्ट के लिए स्ट्रेच्ड कैनवास प्रिंटिंग व कस्टम फ्रेमिंग।',
      mr: 'कुटुंबाचे फोटो, लग्नाचे पोर्ट्रेट, देव-देवतांचे फोटो व ऑफिस वॉल आर्टसाठी स्ट्रेच्ड कॅनव्हास प्रिंटिंग आणि कस्टम फ्रेमिंग.',
    },
    itemsIncluded: {
      en: 'Family & wedding portraits · Custom frame sizes · Wall-ready hanging hooks',
      hi: 'फैमिली व वेडिंग फोटो · कस्टम साइज़ फ्रेम्स · वॉल आर्ट',
      mr: 'फॅमिली व वेडिंग फोटो · कस्टम साईज फ्रेम्स · वॉल आर्ट',
    },
    specs: ['Gallery Canvas', '380 GSM', 'Custom Frame'],
    turnaround: { en: '2–4 days', hi: '2–4 दिन', mr: '२–४ दिवस' },
    visualType: 'canvas-specimen',
    spanClass: 'lg:col-span-12',
    aspectClass: 'aspect-[16/9] md:aspect-[21/8]',
  },
];

export const GALLERY_FILTERS: { id: GalleryFilter; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All', hi: 'सभी', mr: 'सर्व' } },
  {
    id: 'LED Signboards',
    label: { en: 'LED Signboards', hi: 'LED साइनेज', mr: 'LED सायनेज' },
  },
  { id: 'Nameplates', label: { en: 'Nameplates', hi: 'नेमप्लेट्स', mr: 'नेमप्लेट्स' } },
  { id: 'Printing', label: { en: 'Printing', hi: 'प्रिंटिंग', mr: 'प्रिंटिंग' } },
  { id: 'Logos', label: { en: 'Logos', hi: 'लोगो', mr: 'लोगो' } },
  {
    id: 'Canvas Frames',
    label: { en: 'Canvas Frames', hi: 'कैनवास फ्रेम्स', mr: 'कॅनव्हास फ्रेम्स' },
  },
];

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  category: Exclude<GalleryFilter, 'all'>;
  serviceId: ServiceId;
  material: LocalizedText;
  dimensions: string;
  finish: LocalizedText;
  description: LocalizedText;
  image?: StaticImageData;
  alt?: string;
  visualType?: 'photo' | 'logo-specimen' | 'canvas-specimen';
  isConcept?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'jadhav-flagship-led',
    title: {
      en: 'Jadhav Arts Bilingual 3D Shop Signboard',
      hi: 'जाधव आर्ट्स द्विभाषी 3D दुकान बोर्ड',
      mr: 'जाधव आर्ट्स द्वैभाषिक 3D दुकान बोर्ड',
    },
    category: 'LED Signboards',
    serviceId: 'led-signboards',
    material: {
      en: 'Matte ACP fascia with warm ember & white 3D acrylic letters',
      hi: 'मैट ACP फेशिया व केसरिया-सफेद 3D एक्रिलिक अक्षर',
      mr: 'मॅट ACP फॅशिया व केशरी-पांढरी 3D ॲक्रिलिक अक्षरे',
    },
    dimensions: 'Custom shopfront width',
    finish: {
      en: 'Devanagari & English · IP65 waterproof backlit LED',
      hi: 'देवनागरी व इंग्लिश · IP65 वाटरप्रूफ बैकलिट LED',
      mr: 'मराठी व इंग्लिश · IP65 वॉटरप्रूफ बॅकलिट LED',
    },
    description: {
      en: 'Real shopfront signboard built by Jadhav Arts showcasing radium, digital printing, and bungalow lettering services with high night-time readability.',
      hi: 'रेडियम, डिजिटल प्रिंटिंग और बंगले की अक्षर सेवा दर्शाने वाला जाधव आर्ट्स का वास्तविक 3D LED बोर्ड।',
      mr: 'रेडियम, डिजिटल प्रिंटिंग आणि बंगल्याची अक्षरे या सेवांचे स्पष्ट प्रदर्शन करणारा जाधव आर्ट्सचा प्रत्यक्ष 3D LED बोर्ड.',
    },
    image: enhancedSignboardImg,
    alt: 'Jadhav Arts illuminated 3D LED shopfront signboard in Vita',
    visualType: 'photo',
  },
  {
    id: 'backlit-bungalow-nameplate',
    title: {
      en: 'Backlit Obsidian & Brass Bungalow Nameplate',
      hi: 'बैकलिट ब्लैक व ब्रास बंगला नेमप्लेट',
      mr: 'बॅकलिट काळी व ब्रास बंगला नेमप्लेट',
    },
    category: 'Nameplates',
    serviceId: 'nameplates-plates',
    material: {
      en: 'Anodized matte black sheet, brass border & raised ivory letters',
      hi: 'मैट ब्लैक शीट, ब्रास बॉर्डर व उभरे हुए आइवरी अक्षर',
      mr: 'मॅट ब्लॅक शीट, ब्रास बॉर्डर व उठावदार आयव्हरी अक्षरे',
    },
    dimensions: '16 × 9 in (Custom sizes available)',
    finish: {
      en: '2700K warm indirect LED halo · Weatherproof mount',
      hi: 'वॉर्म बैकलिट LED हेलो · बारिश में टिकाऊ फिटिंग',
      mr: 'वॉर्म बॅकलिट LED हॅलो · पावसाळ्यात टिकाऊ फिटिंग',
    },
    description: {
      en: 'Designed for modern homes, villas, and bungalow gates across Vita and Sangli with crisp raised letters that glow softly at dusk.',
      hi: 'आधुनिक घरों और बंगलों के मुख्य द्वार के लिए उभरे हुए अक्षरों और मुलायम रोशनी वाली बैकलिट नेमप्लेट।',
      mr: 'आधुनिक बंगले व घरांच्या प्रवेशद्वारासाठी आकर्षक उठावदार अक्षरे व मऊ प्रकाश देणारी बॅकलिट नेमप्लेट.',
    },
    image: luxuryNameplateImg,
    alt: 'Backlit obsidian and brushed brass Jadhav Arts bungalow nameplate mounted on stone wall',
    visualType: 'photo',
  },
  {
    id: 'mh10-number-plates',
    title: {
      en: 'Embossed & 3D Acrylic IND Number Plates',
      hi: 'IND एम्बॉस्ड व 3D एक्रिलिक नंबर प्लेट्स',
      mr: 'IND एम्बॉस्ड व 3D ॲक्रिलिक नंबर प्लेट्स',
    },
    category: 'Nameplates',
    serviceId: 'nameplates-plates',
    material: {
      en: 'Heavy-gauge embossed aluminium & 3D gel acrylic',
      hi: 'मज़बूत एल्युमिनियम व 3D एक्रिलिक',
      mr: 'मजबूत ॲल्युमिनियम व 3D ॲक्रिलिक',
    },
    dimensions: 'Bike & Car standard RTO sizes',
    finish: {
      en: 'IND hologram style · Anti-fade reflective backing',
      hi: 'IND मार्किंग · लंबे समय तक न उतरने वाला रिफ्लेक्टिव रंग',
      mr: 'IND मार्किंग · न उतरणारा रिफ्लेक्टिव्ह रंग',
    },
    description: {
      en: 'Cleanly punched vehicle registration plates for two-wheelers, cars, tractors, and commercial vehicles across MH 10 and all Maharashtra series.',
      hi: 'MH 10 सहित पूरे महाराष्ट्र की बाइक, कार, ट्रैक्टर और कमर्शियल गाड़ियों के लिए सटीक पंच की गई नंबर प्लेट्स।',
      mr: 'MH 10 सह सर्व महाराष्ट्रातील बाईक, कार आणि व्यावसायिक वाहनांसाठी अचूक पंच केलेल्या नंबर प्लेट्स.',
    },
    image: vehicleNumberPlatesImg,
    alt: 'Embossed aluminium and 3D black acrylic Indian number plates reading MH 10 JA 9481',
    visualType: 'photo',
  },
  {
    id: 'radium-vehicle-decals',
    title: {
      en: 'Die-Cut Radium Bike & Car Stickers',
      hi: 'रेडियम कट बाइक व कार स्टिकर्स',
      mr: 'रेडियम कट बाईक व कार स्टिकर्स',
    },
    category: 'Printing',
    serviceId: 'plastic-radium',
    material: {
      en: 'Outdoor reflective radium & cast vinyl sheets',
      hi: 'रिफ्लेक्टिव रेडियम व टिकाऊ विनाइल शीट',
      mr: 'रिफ्लेक्टिव्ह रेडियम व टिकाऊ विनाईल शीट',
    },
    dimensions: 'Custom cut-to-shape',
    finish: {
      en: 'Night-reflective · Bubble-free transfer tape',
      hi: 'रात में चमकने वाले · बबल-फ्री स्टिकर कटिंग',
      mr: 'रात्री चमकणारे · बबल-फ्री स्टिकर कटिंग',
    },
    description: {
      en: 'Precision plotter-cut vehicle names, racing stripes, 4x4 badges, shop glass lettering, and safety radium strips built to handle sun and rain.',
      hi: 'गाड़ियों पर नाम, रेसिंग स्ट्राइप्स, दुकान के शीशे के अक्षर और सुरक्षित रिफ्लेक्टिव रेडियम स्टिकर्स।',
      mr: 'वाहनावरील नावे, रेसिंग स्ट्राईप्स, दुकानाच्या काचेवरील अक्षरे आणि रिफ्लेक्टिव्ह रेडियम स्टिकर्स.',
    },
    image: radiumStickersImg,
    alt: 'Precision die-cut vehicle radium decals and 4x4 stickers on cutting mat',
    visualType: 'photo',
  },
  {
    id: 'acrylic-matte-nameplate',
    title: {
      en: '3D White Acrylic Raised Home Nameplate',
      hi: '3D सफेद एक्रिलिक घर नेमप्लेट',
      mr: '3D पांढरी ॲक्रिलिक घर नेमप्लेट',
    },
    category: 'Nameplates',
    serviceId: 'nameplates-plates',
    material: {
      en: 'Matte charcoal ACP backing with 6 mm white acrylic letters',
      hi: 'मैट चारकोल बेस व 6 मिमी सफेद एक्रिलिक अक्षर',
      mr: 'मॅट चारकोल बेस व ६ मिमी पांढरी ॲक्रिलिक अक्षरे',
    },
    dimensions: '14 × 7 in',
    finish: {
      en: 'Stainless steel mirror studs · Sun & rain safe',
      hi: 'स्टेनलेस स्टील स्टड्स · धूप-बारिश में सुरक्षित',
      mr: 'स्टेनलेस स्टील स्टड्स · ऊन-पावसास टिकाऊ',
    },
    description: {
      en: 'Clean architectural flat-mount nameplate with brushed stainless spacers, custom-cut in English, Hindi, or Marathi fonts to match your main door.',
      hi: 'मुख्य दरवाज़े के लिए हिंदी, मराठी या इंग्लिश फॉन्ट में बनी स्टाइलिश 3D एक्रिलिक नेमप्लेट।',
      mr: 'मुख्य दरवाज्यासाठी मराठी, हिंदी किंवा इंग्लिश फॉन्टमध्ये बनवलेली स्टायलिश 3D ॲक्रिलिक नेमप्लेट.',
    },
    image: matteNameplateImg,
    alt: 'Matte charcoal and raised 3D white acrylic Jadhav Arts home nameplate mounted with stainless steel studs',
    visualType: 'photo',
  },
  {
    id: 'storefront-fascia-night',
    title: {
      en: 'Front-Lit Acrylic Shop Fascia Board',
      hi: 'फ्रंट-लिट एक्रिलिक दुकान फेशिया बोर्ड',
      mr: 'फ्रंट-लिट ॲक्रिलिक दुकान फॅशिया बोर्ड',
    },
    category: 'LED Signboards',
    serviceId: 'led-signboards',
    material: {
      en: 'Charcoal composite panel & high-CRI LED letter boxes',
      hi: 'चारकोल ACP पैनल व ब्राइट LED अक्षर',
      mr: 'चारकोल ACP पॅनेल व ब्राइट LED अक्षरे',
    },
    dimensions: '12 × 4 ft to custom width',
    finish: {
      en: 'Bright dual-tone white & ember orange illumination',
      hi: 'सफेद व केसरिया ड्यूल-टोन रोशनी',
      mr: 'पांढरा व केशरी ड्युअल-टोन प्रकाश',
    },
    description: {
      en: 'Complete exterior shopfront makeover pairing crisp daytime contrast with bright, uniform LED visibility along main market roads.',
      hi: 'मुख्य बाज़ार सड़क पर दिन और रात दोनों समय साफ़ दिखने वाला आकर्षक ड्यूल-टोन दुकान बोर्ड।',
      mr: 'मुख्य रस्त्यावर दिवसा व रात्री ठळक दिसणारा आकर्षक ड्युअल-टोन दुकान फॅशिया बोर्ड.',
    },
    image: displaySignboardImg,
    alt: 'Illuminated Jadhav Arts Print Design Framing twilight storefront fascia',
    visualType: 'photo',
  },
  {
    id: 'banner-flex-printing',
    title: {
      en: 'Large-Format Banners, Posters & Offset Runs',
      hi: 'बड़े बैनर्स, पोस्टर्स व ऑफसेट प्रिंट',
      mr: 'मोठ्या आकाराचे बॅनर्स, पोस्टर्स व ऑफसेट प्रिंट',
    },
    category: 'Printing',
    serviceId: 'digital-offset',
    material: {
      en: 'Heavyweight matte flex, star flex & 300 GSM art paper',
      hi: 'हेवी मैट फ्लेक्स, स्टार फ्लेक्स व 300 GSM आर्ट पेपर',
      mr: 'हेवी मॅट फ्लेक्स, स्टार फ्लेक्स व ३०० GSM आर्ट पेपर',
    },
    dimensions: 'Up to 10 × 20 ft seamless',
    finish: {
      en: 'High-DPI eco-solvent ink · Eyelets & reinforced hems',
      hi: 'उच्च-DPI रंग · मज़बूत आईलेट्स व बॉर्डर',
      mr: 'उच्च-DPI रंग · मजबूत आयलेट्स व बॉर्डर',
    },
    description: {
      en: 'Fast turnaround for event banners, shop openings, promotional posters, wedding welcome boards, visiting cards, and business pamphlets.',
      hi: 'उद्घाटन बैनर्स, कार्यक्रम पोस्टर्स, शादी वेलकम बोर्ड, विजिटिंग कार्ड्स और पैम्फलेट्स की तेज़ प्रिंटिंग।',
      mr: 'उद्घाटन बॅनर्स, कार्यक्रम पोस्टर्स, लग्न वेलकम बोर्ड, व्हिजिटिंग कार्ड्स आणि पॅम्प्लेट्सची जलद प्रिंटिंग.',
    },
    image: bannerPrintImg,
    alt: 'Large-format commercial printer printing a vibrant banner poster',
    visualType: 'photo',
  },
  {
    id: 'custom-shop-logos',
    title: {
      en: 'Business Logo & Devanagari Calligraphy Identity',
      hi: 'बिज़नेस लोगो व देवनागरी कैलीग्राफी डिज़ाइन',
      mr: 'बिझनेस लोगो व मराठी कॅलिग्राफी डिझाइन',
    },
    category: 'Logos',
    serviceId: 'custom-logos',
    material: {
      en: 'Scalable vector master files & print-ready colour specs',
      hi: 'स्केलेबल वेक्टर फाइल्स व प्रिंट-रेडी कलर कोडिंग',
      mr: 'स्केलेबल वेक्टर फाइल्स व प्रिंट-रेडी रंग कोडिंग',
    },
    dimensions: 'Card-to-billboard resolution',
    finish: {
      en: 'English, Hindi & Marathi lockups · PNG / PDF / CDR',
      hi: 'हिंदी, मराठी व इंग्लिश डिज़ाइन · PNG / PDF / वेक्टर',
      mr: 'मराठी, हिंदी व इंग्लिश डिझाइन · PNG / PDF / वेक्टर',
    },
    description: {
      en: 'Original brand marks crafted specifically for local stores, dairy brands, jewellers, clinics, and agricultural businesses ready for boards, bags, and cards.',
      hi: 'स्थानीय दुकानों, डेयरी, ज्वेलर्स, क्लिनिक और व्यवसायों के लिए बोर्ड, बैग व कार्ड पर इस्तेमाल योग्य आकर्षक लोगो।',
      mr: 'स्थानिक दुकाने, ज्वेलर्स, क्लिनिक आणि व्यवसायांसाठी बोर्ड, कार्ड आणि पॅकिंगवर वापरता येतील असे आकर्षक लोगो.',
    },
    visualType: 'logo-specimen',
    isConcept: true,
  },
  {
    id: 'canvas-portrait-frames',
    title: {
      en: 'Custom Stretched Canvas Photo Frames',
      hi: 'कस्टम स्ट्रेच्ड कैनवास फोटो फ्रेम्स',
      mr: 'कस्टम स्ट्रेच्ड कॅनव्हास फोटो फ्रेम्स',
    },
    category: 'Canvas Frames',
    serviceId: 'canvas-frames',
    material: {
      en: '380 GSM cotton canvas stretched on wooden stretcher frame',
      hi: '380 GSM कॉटन कैनवास व मज़बूत लकड़ी का फ्रेम',
      mr: '३८० GSM कॉटन कॅनव्हास व मजबूत लाकडी फ्रेम',
    },
    dimensions: '12×16 in · 18×24 in · 24×36 in · Custom',
    finish: {
      en: 'UV matte protective coat · Black, Walnut or Gold frame',
      hi: 'UV मैट कोटिंग · ब्लैक, वॉलनट या गोल्ड फ्रेम',
      mr: 'UV मॅट कोटिंग · ब्लॅक, वॉलनट किंवा गोल्ड फ्रेम',
    },
    description: {
      en: 'Turn family photos, wedding portraits, devotional imagery, and shop interiors into crisp, glare-free framed wall art ready to hang.',
      hi: 'परिवार की तस्वीरों, शादी के पोर्ट्रेट और वॉल आर्ट के लिए चमक-रहित, टिकाऊ कैनवास फ्रेमिंग।',
      mr: 'कुटुंबाचे फोटो, लग्नाचे पोर्ट्रेट आणि वॉल आर्टसाठी न चमकणारी, टिकाऊ कॅनव्हास फ्रेमिंग।',
    },
    visualType: 'canvas-specimen',
    isConcept: true,
  },
  {
    id: 'stone-wall-jadhav-nameplate',
    title: {
      en: 'Architectural 3D Raised White Nameplate',
      hi: 'आर्किटेक्चरल 3D सफेद उभरी नेमप्लेट',
      mr: 'आर्किटेक्चरल 3D पांढरी उठावदार नेमप्लेट',
    },
    category: 'Nameplates',
    serviceId: 'nameplates-plates',
    material: {
      en: 'Matte dark composite panel & raised white acrylic letters',
      hi: 'मैट डार्क बेस व उभरे हुए सफेद एक्रिलिक अक्षर',
      mr: 'मॅट डार्क बेस व उठावदार पांढरी ॲक्रिलिक अक्षरे',
    },
    dimensions: 'Custom width & height',
    finish: {
      en: 'Corner stainless steel standoffs · Outdoor weather ready',
      hi: 'स्टेनलेस स्टील स्टड्स · बाहर लगाने के लिए उपयुक्त',
      mr: 'स्टेनलेस स्टील स्टड्स · बाहेरील वापरासाठी उपयुक्त',
    },
    description: {
      en: 'Crisp high-contrast home nameplate mounted directly onto exterior stone or textured entry walls using brushed stainless steel standoffs.',
      hi: 'पत्थर या टेक्स्चर वाली दीवार पर स्टेनलेस स्टील स्टड्स से फिट होने वाली आकर्षक और स्पष्ट नेमप्लेट।',
      mr: 'दगडी किंवा टेक्सचर भिंतीवर स्टेनलेस स्टील स्टड्ससह बसणारी स्पष्ट आणि आकर्षक नेमप्लेट.',
    },
    image: showcaseNameplateImg,
    alt: 'Jadhav 3D raised white acrylic nameplate mounted on dark stone wall with stainless steel standoffs',
    visualType: 'photo',
    isConcept: false,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: {
      en: 'Custom Design & Vector Proof',
      hi: 'कस्टम डिज़ाइन व वेक्टर प्रूफ',
      mr: 'कस्टम डिझाइन व वेक्टर प्रूफ',
    },
    spec: {
      en: 'WhatsApp Proof Approval',
      hi: 'व्हाट्सऐप पर प्रूफ मंज़ूरी',
      mr: 'व्हॉट्सॲपवर प्रूफ मंजुरी',
    },
    description: {
      en: 'Bring your text, photo, or rough sketch—or share it on WhatsApp. We prepare clean English, Hindi, or Marathi vector layouts with exact size, font, and colour preview before production.',
      hi: 'अपना टेक्स्ट, फोटो या विचार हमें बताएं या व्हाट्सऐप करें। प्रिंट से पहले सटीक साइज़, हिंदी/मराठी/इंग्लिश फॉन्ट और रंग का प्रूफ दिखाया जाता है।',
      mr: 'तुमचा मजकूर, फोटो किंवा कल्पना आम्हाला सांगा किंवा व्हॉट्सॲप करा. प्रिंट करण्यापूर्वी अचूक साईज, मराठी/हिंदी/इंग्लिश फॉन्ट आणि रंगाचा प्रूफ दाखवला जातो.',
    },
    detail: {
      en: 'EN, Hindi & Marathi typesetting · Exact size proof',
      hi: 'हिंदी, मराठी व इंग्लिश टाइपिंग · सटीक माप जांच',
      mr: 'मराठी, हिंदी व इंग्लिश टायपिंग · अचूक माप तपासणी',
    },
  },
  {
    step: '02',
    title: {
      en: 'Precision UV / Offset / Laser Fabrication',
      hi: 'सटीक UV / ऑफसेट / लेज़र निर्माण',
      mr: 'अचूक UV / ऑफसेट / लेझर निर्मिती',
    },
    spec: {
      en: 'Weatherproof Materials',
      hi: 'टिकाऊ सामग्री',
      mr: 'टिकाऊ साहित्य',
    },
    description: {
      en: 'We cut crisp 3D acrylic letters, punch IND vehicle plates, plot reflective radium, run high-DPI offset and banner prints, and stretch gallery canvas with zero shortcuts.',
      hi: 'लेज़र कट 3D एक्रिलिक अक्षर, IND नंबर प्लेट्स, रेडियम कटिंग, उच्च-DPI प्रिंटिंग और कैनवास फ्रेमिंग बेहतरीन सामग्री में की जाती है।',
      mr: 'लेझर कट 3D ॲक्रिलिक अक्षरे, IND नंबर प्लेट्स, रेडियम कटिंग, उच्च-DPI प्रिंटिंग आणि कॅनव्हास फ्रेमिंग दर्जेदार साहित्यात केली जाते.',
    },
    detail: {
      en: 'IP65 LED modules · Outdoor fade-resistant inks',
      hi: 'IP65 LED मॉड्यूल्स · न फीके पड़ने वाले आउटडोर रंग',
      mr: 'IP65 LED मॉड्यूल्स · न उडणारे आउटडोअर रंग',
    },
  },
  {
    step: '03',
    title: {
      en: 'Finishing & Local Installation in Vita',
      hi: 'फिनिशिंग व विटा में फिटिंग सेवा',
      mr: 'फिनिशिंग व विट्यात फिटिंग सेवा',
    },
    spec: {
      en: 'Clean Delivery & Mounting',
      hi: 'साफ डिलीवरी व फिटिंग',
      mr: 'स्वच्छ डिलिव्हरी व फिटिंग',
    },
    description: {
      en: 'Every nameplate, banner, frame, and LED board is tested for lighting and clean edges. Pick up ready orders at Pandurang Complex or schedule on-site fitting in Vita.',
      hi: 'हर नेमप्लेट, फ्रेम और LED बोर्ड की जांच करके ही दिया जाता है। पांडुरंग कॉम्प्लेक्स से पिकअप या विटा में साइट फिटिंग की सुविधा।',
      mr: 'प्रत्येक नेमप्लेट, फ्रेम आणि LED बोर्ड तपासून दिला जातो. पांडुरंग कॉम्प्लेक्स येथून पिकअप किंवा विट्यात जागेवर फिटिंगची सोय.',
    },
    detail: {
      en: 'Night-glow tested · Karad Road, Vita workshop',
      hi: 'लाइट टेस्टिंग के बाद डिलीवरी · कराड रोड, विटा',
      mr: 'लाईट टेस्टिंग करून डिलिव्हरी · कराड रोड, विटा',
    },
  },
];

export const EDITORIAL_COPY = {
  heroTagline: {
    en: 'We design, print, and install signage built to last.',
    hi: 'हम डिज़ाइन, प्रिंट और टिकाऊ साइनेज की संपूर्ण फिटिंग करते हैं।',
    mr: 'आम्ही डिझाइन, प्रिंट आणि टिकाऊ सायनेजची संपूर्ण फिटिंग करतो.',
  },
  heroSubLine: {
    en: 'SIGNAGE · PRINTING · BRANDING STUDIO',
    hi: 'साइनेज · प्रिंटिंग · ब्रांडिंग स्टूडियो',
    mr: 'सायनेज · प्रिंटिंग · ब्रँडिंग स्टुडिओ',
  },
  heroLeftSpec: {
    en: 'LED BOARDS · NAMEPLATES · MH 10 PLATES',
    hi: 'LED बोर्ड · नेमप्लेट्स · MH 10 प्लेट्स',
    mr: 'LED बोर्ड · नेमप्लेट्स · MH 10 प्लेट्स',
  },
  statementHeading: {
    en: 'We design, cut, and build the signage that puts your brand first.',
    hi: 'हम ऐसा साइनेज और प्रिंट बनाते हैं जो आपके ब्रांड को सबसे आगे रखे।',
    mr: 'आम्ही असे सायनेज व प्रिंट घडवतो जे तुमच्या ब्रँडला सर्वात पुढे ठेवते.',
  },
  statementBody: {
    en: 'From 3D backlit shop fascias and bungalow nameplates to MH 10 IND vehicle plates, radium decals, commercial offset printing, and gallery canvas frames — engineered inside our Vita workshop.',
    hi: '3D बैकलिट दुकान बोर्ड और बंगले की नेमप्लेट्स से लेकर MH 10 IND वाहन प्लेट्स, रेडियम स्टिकर्स, ऑफसेट प्रिंटिंग और कैनवास फ्रेम्स तक — सब कुछ हमारे विटा स्टूडियो में निर्मित।',
    mr: '3D बॅकलिट दुकान बोर्ड व बंगल्याच्या नेमप्लेट्सपासून MH 10 IND वाहन प्लेट्स, रेडियम स्टिकर्स, ऑफसेट प्रिंटिंग आणि कॅनव्हास फ्रेम्सपर्यंत — सर्व काम आमच्या विटा स्टुडिओमध्ये.',
  },
  marqueeItems: {
    en: [
      'LED SIGNBOARDS',
      '3D ACRYLIC LETTERS',
      'BUNGALOW NAMEPLATES',
      'MH 10 NUMBER PLATES',
      'RADIUM STICKERS',
      'DIGITAL & OFFSET PRINT',
      'CUSTOM LOGOS',
      'CANVAS FRAMES',
    ],
    hi: [
      'LED साइनेज बोर्ड',
      '3D एक्रिलिक अक्षर',
      'बंगला नेमप्लेट्स',
      'MH 10 नंबर प्लेट्स',
      'रेडियम स्टिकर्स',
      'डिजिटल व ऑफसेट प्रिंट',
      'कस्टम लोगो',
      'कैनवास फ्रेम्स',
    ],
    mr: [
      'LED सायनेज बोर्ड',
      '3D ॲक्रिलिक अक्षरे',
      'बंगला नेमप्लेट्स',
      'MH 10 नंबर प्लेट्स',
      'रेडियम स्टिकर्स',
      'डिजिटल व ऑफसेट प्रिंट',
      'कस्टम लोगो',
      'कॅनव्हास फ्रेम्स',
    ],
  },
  pillarsTitle: {
    en: 'Three disciplines. One workshop.',
    hi: 'तीन मुख्य स्तंभ। एक ही वर्कशॉप।',
    mr: 'तीन मुख्य विभाग. एकच वर्कशॉप.',
  },
  stageTitle: {
    en: 'From blank wall to luminous landmark.',
    hi: 'सादे स्थान से चमकदार पहचान तक।',
    mr: 'साध्या जागेपासून तेजस्वी ओळखीपर्यंत.',
  },
  stageSub: {
    en: 'Step through how Jadhav Arts fabricates, finishes, and illuminates real shopfronts and homes in Vita.',
    hi: 'देखिए कैसे जाधव आर्ट्स विटा में दुकानों व घरों के लिए असली साइनेज बनाता और रोशन करता है।',
    mr: 'जाधव आर्ट्स विट्यात दुकाने आणि घरांसाठी प्रत्यक्ष सायनेज कसे बनवते आणि उजळवते ते पहा.',
  },
  diagonalTitle1: {
    en: 'BUILT TO BE',
    hi: 'हर नज़र में',
    mr: 'प्रत्येक नजरेत',
  },
  diagonalTitle2: {
    en: 'SEEN.',
    hi: 'छाने के लिए।',
    mr: 'दिसणारे.',
  },
  diagonalSub1: {
    en: 'OWN STUDIO.',
    hi: 'अपना स्टूडियो।',
    mr: 'स्वतःचा स्टुडिओ.',
  },
  diagonalSub2: {
    en: 'OWN INSTALL.',
    hi: 'अपनी फिटिंग।',
    mr: 'स्वतःची फिटिंग.',
  },
  finaleLine1: {
    en: 'GOT SOMETHING',
    hi: 'क्या आपका कोई',
    mr: 'तुमच्यासाठी काही',
  },
  finaleAccent: {
    en: 'BOLD',
    hi: 'बड़ा व खास',
    mr: 'भव्य व खास',
  },
  finaleLine2: {
    en: 'TO BUILD?',
    hi: 'प्रोजेक्ट है?',
    mr: 'बनवायचे आहे?',
  },
  finaleStartBtn: {
    en: 'START A PROJECT',
    hi: 'प्रोजेक्ट शुरू करें',
    mr: 'प्रोजेक्ट सुरू करा',
  },
};

export interface BuildStage {
  id: string;
  code: string;
  counter: string;
  label: LocalizedText;
  title: LocalizedText;
  specLine: LocalizedText;
  description: LocalizedText;
  serviceId: ServiceId;
  image: StaticImageData;
  alt: string;
  visualFilter: string;
}

export const BUILD_STAGES: BuildStage[] = [
  {
    id: 'stage-signboard',
    code: '01',
    counter: '01',
    label: { en: '3D Storefront LED', hi: '3D दुकान LED', mr: '3D दुकान LED' },
    title: {
      en: 'Illuminated Bilingual Shop Fascia',
      hi: 'रोशन द्विभाषी दुकान बोर्ड',
      mr: 'उजळणारा द्वैभाषिक दुकान बोर्ड',
    },
    specLine: {
      en: 'ACP Panel · 3D Cast Acrylic · 2700K Backlit LED',
      hi: 'ACP पैनल · 3D एक्रिलिक · 2700K बैकलिट LED',
      mr: 'ACP पॅनेल · 3D ॲक्रिलिक · 2700K बॅकलिट LED',
    },
    description: {
      en: 'Our own flagship signboard on Karad Road, Vita—combining weather-sealed Marathi and English acrylic letters with high-output warm ember illumination.',
      hi: 'कराड रोड, विटा पर हमारा अपना बोर्ड — मराठी और इंग्लिश 3D एक्रिलिक अक्षरों और तेज़ वॉर्म लाइटिंग के साथ।',
      mr: 'कराड रोड, विटा येथील आमचा प्रत्यक्ष बोर्ड — मराठी व इंग्लिश 3D ॲक्रिलिक अक्षरे आणि तेजस्वी वॉर्म लाईटिंगसह.',
    },
    serviceId: 'led-signboards',
    image: enhancedSignboardImg,
    alt: 'Jadhav Arts illuminated 3D LED shopfront signboard',
    visualFilter: 'brightness(1.04) contrast(1.06)',
  },
  {
    id: 'stage-nameplate',
    code: '02',
    counter: '02',
    label: { en: 'Bungalow Nameplate', hi: 'बंगला नेमप्लेट', mr: 'बंगला नेमप्लेट' },
    title: {
      en: 'Backlit Obsidian & Brass Plaque',
      hi: 'बैकलिट ब्लैक व ब्रास नेमप्लेट',
      mr: 'बॅकलिट काळी व ब्रास नेमप्लेट',
    },
    specLine: {
      en: '16 × 9 in · Raised Ivory Letters · Wall Halo',
      hi: '16 × 9 इंच · उभरे अक्षर · वॉर्म वॉल हेलो',
      mr: '१६ × ९ इंच · उठावदार अक्षरे · वॉर्म वॉल हॅलो',
    },
    description: {
      en: 'Precision-spaced house and villa nameplates mounted on brass standoffs, casting an architectural warm halo across stone and textured walls after dusk.',
      hi: 'घरों और बंगलों के लिए ब्रास स्टड्स पर फिट की गई नेमप्लेट, जो शाम के बाद दीवार पर शानदार रोशनी बिखेरती है।',
      mr: 'घर व बंगल्यासाठी ब्रास स्टड्सवर बसवलेली नेमप्लेट जी संध्याकाळनंतर भिंतीवर आकर्षक प्रकाश टाकते.',
    },
    serviceId: 'nameplates-plates',
    image: luxuryNameplateImg,
    alt: 'Backlit obsidian and brushed brass Jadhav Arts bungalow nameplate',
    visualFilter: 'brightness(1) contrast(1.08)',
  },
  {
    id: 'stage-plates',
    code: '03',
    counter: '03',
    label: { en: 'MH 10 Plates', hi: 'MH 10 प्लेट्स', mr: 'MH 10 प्लेट्स' },
    title: {
      en: 'IND Embossed & 3D Vehicle Plates',
      hi: 'IND एम्बॉस्ड व 3D वाहन प्लेट्स',
      mr: 'IND एम्बॉस्ड व 3D वाहन प्लेट्स',
    },
    specLine: {
      en: 'Heavy Aluminium · 3D Acrylic · Anti-Fade IND',
      hi: 'मज़बूत एल्युमिनियम · 3D एक्रिलिक · IND मार्क',
      mr: 'मजबूत ॲल्युमिनियम · 3D ॲक्रिलिक · IND मार्क',
    },
    description: {
      en: 'Cleanly punched registration number plates built for daily Maharashtra roads—bikes, cars, SUVs, and commercial fleets ready in 1–3 days.',
      hi: 'महाराष्ट्र की सड़कों के लिए सटीक पंच की गई बाइक, कार और कमर्शियल नंबर प्लेट्स — 1–3 दिन में तैयार।',
      mr: 'बाईक, कार आणि व्यावसायिक वाहनांसाठी अचूक पंच केलेल्या नंबर प्लेट्स — १–३ दिवसात तयार.',
    },
    serviceId: 'nameplates-plates',
    image: vehicleNumberPlatesImg,
    alt: 'MH 10 JA 9481 embossed aluminium and 3D acrylic IND vehicle plates',
    visualFilter: 'brightness(1.02) contrast(1.08)',
  },
  {
    id: 'stage-print',
    code: '04',
    counter: '04',
    label: { en: 'Print & Radium', hi: 'प्रिंट व रेडियम', mr: 'प्रिंट व रेडियम' },
    title: {
      en: 'Wide-Format Banners & Plotter Radium',
      hi: 'बड़े बैनर्स व प्लॉटर रेडियम',
      mr: 'मोठे बॅनर्स व प्लॉटर रेडियम',
    },
    specLine: {
      en: 'Eco-Solvent Press · Outdoor Reflective Vinyl',
      hi: 'इको-सॉल्वेंट प्रिंटर · रिफ्लेक्टिव रेडियम',
      mr: 'इको-सॉल्व्हेंट प्रिंटर · रिफ्लेक्टिव्ह रेडियम',
    },
    description: {
      en: 'High-contrast market banners, promotional posters, event welcome boards, and bubble-free reflective radium graphics produced right inside our studio.',
      hi: 'दुकान के बैनर्स, इवेंट पोस्टर्स, शादी वेलकम बोर्ड और चमकदार रेडियम स्टिकर्स हमारे स्टूडियो में तैयार।',
      mr: 'दुकानाचे बॅनर्स, पोस्टर्स, वेलकम बोर्ड आणि चमकणारे रेडियम स्टिकर्स आमच्याच स्टुडिओमध्ये तयार.',
    },
    serviceId: 'digital-offset',
    image: bannerPrintImg,
    alt: 'Large-format commercial digital printer producing vibrant promotional banners',
    visualFilter: 'brightness(0.96) contrast(1.08)',
  },
];

export const CORE_TRIO_IDS: ServiceId[] = [
  'nameplates-plates',
  'digital-offset',
  'led-signboards',
];

