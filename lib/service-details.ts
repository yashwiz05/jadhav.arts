import type { StaticImageData } from 'next/image';
import type { Lang, LocalizedText, ServiceId } from '@/lib/studio-data';

import enhancedSignboardImg from '@/src/assets/images/jadhav_arts_enhanced_signboard_1797524152209.jpg';
import displaySignboardImg from '@/src/assets/images/display_signboard_1797514417430.jpg';
import luxuryNameplateImg from '@/src/assets/images/jadhav_arts_luxury_nameplate_1797523147367.jpg';
import matteNameplateImg from '@/src/assets/images/nameplate_jadhav_arts_1797522707998.jpg';
import showcaseNameplateImg from '@/src/assets/images/nameplate_showcase_1797514415299.jpg';
import vehicleNumberPlatesImg from '@/src/assets/images/vehicle_number_plates_1797524826982.jpg';
import radiumStickersImg from '@/src/assets/images/vehicle_stickers_1797514416128.jpg';
import bannerPrintImg from '@/src/assets/images/poster_banner_print_1797514417934.jpg';

export interface ServiceFAQ {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ServiceVariation {
  name: LocalizedText;
  detail: LocalizedText;
}

export interface ServiceDetailContent {
  slug: ServiceId;
  seoTitle: string;
  seoDescription: string;
  headline: LocalizedText;
  lead: LocalizedText;
  complianceNote?: LocalizedText;
  heroImage?: StaticImageData;
  heroAlt?: string;
  visualType?: 'photo' | 'logo-specimen' | 'canvas-specimen';
  variations: ServiceVariation[];
  customisationOptions: LocalizedText[];
  confirmedMaterialsNote: LocalizedText;
  faqs: ServiceFAQ[];
  galleryImages: Array<{
    image: StaticImageData;
    alt: string;
    caption: LocalizedText;
    isConcept?: boolean;
  }>;
}

export const SERVICE_SLUGS: ServiceId[] = [
  'led-signboards',
  'nameplates-plates',
  'plastic-radium',
  'digital-offset',
  'custom-logos',
  'canvas-frames',
];

export const SERVICE_DETAILS: Record<ServiceId, ServiceDetailContent> = {
  'led-signboards': {
    slug: 'led-signboards',
    seoTitle: '3D Shop Signboards & LED Signage in Vita | Jadhav Arts',
    seoDescription:
      'Custom 3D acrylic shop signboards, backlit LED fascias, and bilingual storefront boards designed and fitted in Vita, Maharashtra by Jadhav Arts.',
    headline: {
      en: '3D Shop Signboards & LED Signage',
      hi: '3D दुकान साइनेज व LED बोर्ड',
      mr: '3D दुकान सायनेज व LED बोर्ड',
    },
    lead: {
      en: 'Custom-built shopfront fascias, raised 3D acrylic lettering, and illuminated LED signage crafted for day-and-night readability across shops, offices, clinics, and showrooms.',
      hi: 'दुकानों, ऑफिस, क्लिनिक और शोरूम के लिए दिन और रात दोनों समय साफ़ दिखने वाले 3D एक्रिलिक अक्षर बोर्ड और LED साइनेज।',
      mr: 'दुकाने, ऑफिस, क्लिनिक आणि शोरूमसाठी दिवसा व रात्री स्पष्ट दिसणारे 3D ॲक्रिलिक अक्षर बोर्ड आणि LED सायनेज.',
    },
    heroImage: enhancedSignboardImg,
    heroAlt: 'Jadhav Arts illuminated 3D LED bilingual shopfront signboard in Vita',
    visualType: 'photo',
    variations: [
      {
        name: {
          en: 'Backlit 3D Letter Fascia',
          hi: 'बैकलिट 3D अक्षर फेशिया',
          mr: 'बॅकलिट 3D अक्षर फॅशिया',
        },
        detail: {
          en: 'Raised acrylic letters mounted over composite panels with warm or bright white halo illumination.',
          hi: 'कंपोज़िट पैनल पर उभरे हुए एक्रिलिक अक्षर और आकर्षक बैकलिट रोशनी।',
          mr: 'कंपोझिट पॅनेलवर उठावदार ॲक्रिलिक अक्षरे व आकर्षक बॅकलिट प्रकाश.',
        },
      },
      {
        name: {
          en: 'Front-Lit Shop Signboards',
          hi: 'फ्रंट-लिट दुकान बोर्ड',
          mr: 'फ्रंट-लिट दुकान बोर्ड',
        },
        detail: {
          en: 'High-contrast storefront branding visible clearly along main market roads.',
          hi: 'मुख्य बाज़ार सड़क पर दूर से साफ़ दिखने वाले हाई-कॉन्ट्रास्ट शॉप बोर्ड।',
          mr: 'मुख्य रस्त्यावर दुरून स्पष्ट दिसणारे हाय-कॉन्ट्रास्ट शॉप बोर्ड.',
        },
      },
      {
        name: {
          en: 'Bilingual EN / Hindi / Marathi Boards',
          hi: 'द्विभाषी हिंदी / मराठी / इंग्लिश बोर्ड',
          mr: 'द्वैभाषिक मराठी / हिंदी / इंग्लिश बोर्ड',
        },
        detail: {
          en: 'Balanced typography supporting Devanagari and English lettering together.',
          hi: 'देवनागरी और इंग्लिश अक्षरों का संतुलित व स्पष्ट डिज़ाइन।',
          mr: 'मराठी, हिंदी आणि इंग्लिश अक्षरांची संतुलित व आकर्षक रचना.',
        },
      },
    ],
    customisationOptions: [
      {
        en: 'Custom shopfront width and height matched to your fascia.',
        hi: 'दुकान के आगे की जगह के अनुसार कस्टम चौड़ाई और ऊँचाई।',
        mr: 'दुकानाच्या दर्शनी भागाप्रमाणे कस्टम रुंदी व उंची.',
      },
      {
        en: 'Choice of matte or satin base panel with raised English, Hindi, or Marathi lettering.',
        hi: 'मैट या साटिन बेस पैनल और हिंदी/मराठी/इंग्लिश उभरे अक्षर।',
        mr: 'मॅट किंवा सॅटिन बेस पॅनेल व मराठी/हिंदी/इंग्लिश उठावदार अक्षरे.',
      },
      {
        en: 'LED lighting tone options confirmed during design proof (warm glow, crisp white, or accent).',
        hi: 'डिज़ाइन प्रूफ के समय LED लाइट रंग (वॉर्म, व्हाइट या एक्सेंट) की पुष्टि।',
        mr: 'डिझाइन प्रूफवेळी LED लाईट रंगाची (वॉर्म, व्हाईट किंवा एक्सेंट) निवड.',
      },
    ],
    confirmedMaterialsNote: {
      en: 'Final board thickness, LED module specs, mounting brackets, and power adapter details are confirmed with you in writing before fabrication begins.',
      hi: 'बोर्ड की मोटाई, LED मॉड्यूल, फिटिंग ब्रैकेट और पावर सप्लाई का विवरण काम शुरू होने से पहले लिखित रूप में साझा किया जाता है।',
      mr: 'बोर्डची जाडी, LED मॉड्यूल, फिटिंग ब्रॅकेट आणि पॉवर सप्लायचा तपशील काम सुरू करण्यापूर्वी स्पष्ट केला जातो.',
    },
    faqs: [
      {
        q: {
          en: 'Can you share a design preview before making the board?',
          hi: 'क्या बोर्ड बनने से पहले डिज़ाइन प्रूफ दिखाया जाता है?',
          mr: 'बोर्ड तयार करण्यापूर्वी डिझाइन प्रूफ दाखवला जातो का?',
        },
        a: {
          en: 'Yes. We share a layout proof on WhatsApp showing text, script, and approximate proportions for your approval before production.',
          hi: 'हाँ। निर्माण से पहले व्हाट्सऐप पर टेक्स्ट, भाषा और अनुपात सहित डिज़ाइन प्रूफ आपकी मंज़ूरी के लिए भेजा जाता है।',
          mr: 'होय. काम सुरू करण्यापूर्वी व्हॉट्सॲपवर मजकूर, भाषा आणि डिझाइन प्रूफ मंजुरीसाठी पाठवला जातो.',
        },
      },
      {
        q: {
          en: 'How is the signboard price calculated?',
          hi: 'साइनेज बोर्ड की कीमत कैसे तय होती है?',
          mr: 'सायनेज बोर्डची किंमत कशी ठरते?',
        },
        a: {
          en: 'Pricing depends on exact board dimensions, letter style, lighting option, and site mounting conditions. Request a quotation via WhatsApp or the quote form for an accurate rate.',
          hi: 'कीमत बोर्ड के सटीक साइज़, अक्षर डिज़ाइन, लाइटिंग विकल्प और फिटिंग की स्थिति पर निर्भर करती है। सही दर के लिए व्हाट्सऐप या कोटेशन फॉर्म से संपर्क करें।',
          mr: 'किंमत बोर्डचा अचूक साईज, अक्षर डिझाइन, लाईटिंग प्रकार आणि फिटिंगच्या जागेवर अवलंबून असते. अचूक दरासाठी व्हॉट्सॲप किंवा कोटेशन फॉर्मद्वारे चौकशी करा.',
        },
      },
    ],
    galleryImages: [
      {
        image: enhancedSignboardImg,
        alt: 'Jadhav Arts illuminated bilingual shopfront signboard',
        caption: {
          en: 'Bilingual 3D acrylic LED shopfront signage',
          hi: 'द्विभाषी 3D एक्रिलिक LED दुकान बोर्ड',
          mr: 'द्वैभाषिक 3D ॲक्रिलिक LED दुकान बोर्ड',
        },
      },
      {
        image: displaySignboardImg,
        alt: 'Front-lit dusk fascia board showcase',
        caption: {
          en: 'Twilight visibility fascia board style',
          hi: 'रात में स्पष्ट दिखने वाला फेशिया बोर्ड',
          mr: 'रात्री स्पष्ट दिसणारा फॅशिया बोर्ड',
        },
      },
    ],
  },

  'nameplates-plates': {
    slug: 'nameplates-plates',
    seoTitle: 'Custom Nameplates & Vehicle Number Plates in Vita | Jadhav Arts',
    seoDescription:
      'Backlit bungalow nameplates, acrylic home plaques in English, Hindi & Marathi, and vehicle number plates subject to registration regulations in Vita.',
    headline: {
      en: 'House Nameplates, Office Plaques & Number Plates',
      hi: 'घर व ऑफिस नेमप्लेट्स एवं नंबर प्लेट्स',
      mr: 'घर व ऑफिस नेमप्लेट्स आणि नंबर प्लेट्स',
    },
    lead: {
      en: 'Custom-designed bungalow, flat, and office nameplates in English, Hindi, and Marathi—plus vehicle number plates produced subject to applicable vehicle registration regulations.',
      hi: 'इंग्लिश, हिंदी व मराठी में बंगले, फ्लैट व ऑफिस नेमप्लेट्स — तथा लागू वाहन पंजीकरण नियमों के अधीन नंबर प्लेट्स।',
      mr: 'इंग्लिश, हिंदी व मराठीत बंगले, फ्लॅट व ऑफिस नेमप्लेट्स — तसेच लागू वाहन नोंदणी नियमांच्या अधीन नंबर प्लेट्स.',
    },
    complianceNote: {
      en: 'Vehicle number plates are provided strictly subject to applicable Indian / Maharashtra vehicle registration regulations. Confirm current RTO / HSRP rules before ordering.',
      hi: 'वाहन नंबर प्लेट्स लागू भारतीय / महाराष्ट्र वाहन पंजीकरण नियमों के अधीन बनाई जाती हैं। ऑर्डर से पहले लागू RTO / HSRP नियम अवश्य जांच लें।',
      mr: 'वाहन नंबर प्लेट्स लागू भारतीय / महाराष्ट्र वाहन नोंदणी नियमांच्या अधीन तयार केल्या जातात. ऑर्डर करण्यापूर्वी लागू RTO / HSRP नियम तपासून घ्या.',
    },
    heroImage: luxuryNameplateImg,
    heroAlt: 'Backlit obsidian and brass bungalow nameplate by Jadhav Arts',
    visualType: 'photo',
    variations: [
      {
        name: {
          en: 'Backlit Bungalow Nameplates',
          hi: 'बैकलिट बंगला नेमप्लेट्स',
          mr: 'बॅकलिट बंगला नेमप्लेट्स',
        },
        detail: {
          en: 'Warm indirect glow behind raised letters for gates, pillars, and main entrances.',
          hi: 'गेट, पिलर और मुख्य प्रवेशद्वार के लिए मुलायम बैकलिट रोशनी वाली नेमप्लेट।',
          mr: 'गेट, पिलर आणि मुख्य दरवाज्यासाठी मऊ बॅकलिट प्रकाशाची नेमप्लेट.',
        },
      },
      {
        name: {
          en: '3D Raised Acrylic Flat Plates',
          hi: '3D एक्रिलिक फ्लैट नेमप्लेट्स',
          mr: '3D ॲक्रिलिक फ्लॅट नेमप्लेट्स',
        },
        detail: {
          en: 'Clean architectural lettering with spacer stud mounting in matte dark or light finishes.',
          hi: 'स्टड माउंटिंग के साथ साफ व आधुनिक 3D अक्षर नेमप्लेट।',
          mr: 'स्टड माउंटिंगसह स्वच्छ व आधुनिक 3D अक्षर नेमप्लेट.',
        },
      },
      {
        name: {
          en: 'Vehicle Registration Number Plates',
          hi: 'वाहन रजिस्ट्रेशन नंबर प्लेट्स',
          mr: 'वाहन नोंदणी नंबर प्लेट्स',
        },
        detail: {
          en: 'Available for bikes, cars, and commercial vehicles subject to applicable RTO regulations.',
          hi: 'बाइक, कार व कमर्शियल वाहनों के लिए (लागू नियमों के अधीन)।',
          mr: 'बाईक, कार व व्यावसायिक वाहनांसाठी (लागू नियमांच्या अधीन).',
        },
      },
    ],
    customisationOptions: [
      {
        en: 'English, Hindi, Marathi, or dual-script lettering.',
        hi: 'इंग्लिश, हिंदी, मराठी या द्विभाषी नाम लेखन।',
        mr: 'इंग्लिश, हिंदी, मराठी किंवा द्वैभाषिक नाव.',
      },
      {
        en: 'Custom dimensions for gates, doors, apartment walls, or office desks.',
        hi: 'गेट, दरवाज़े, दीवार या ऑफिस के अनुसार कस्टम साइज़।',
        mr: 'गेट, दरवाजा, भिंत किंवा ऑफिसप्रमाणे कस्टम साईज.',
      },
      {
        en: 'Optional indirect backlit LED glow for house nameplates.',
        hi: 'घर की नेमप्लेट के लिए वैकल्पिक बैकलिट LED लाइट।',
        mr: 'घराच्या नेमप्लेटसाठी पर्यायी बॅकलिट LED लाईट.',
      },
    ],
    confirmedMaterialsNote: {
      en: 'Exact acrylic thickness, backing finish, mounting hardware, and plate compliance requirements are confirmed before production.',
      hi: 'एक्रिलिक मोटाई, बेस फिनिश, फिटिंग सामग्री और नंबर प्लेट के नियम ऑर्डर से पहले स्पष्ट किए जाते हैं।',
      mr: 'ॲक्रिलिक जाडी, बेस फिनिश, फिटिंग साहित्य आणि नंबर प्लेटचे नियम ऑर्डरपूर्वी स्पष्ट केले जातात.',
    },
    faqs: [
      {
        q: {
          en: 'Can I preview my family name before placing an order?',
          hi: 'क्या मैं ऑर्डर से पहले अपने नाम का प्रीव्यू देख सकता हूँ?',
          mr: 'ऑर्डर करण्यापूर्वी मी माझ्या नावाचा प्रीव्ह्यू पाहू शकतो का?',
        },
        a: {
          en: 'Yes! Use our interactive 3D Design Studio on this site for an illustrative preview, and we also share a final proof before cutting.',
          hi: 'हाँ! आप वेबसाइट के 3D डिज़ाइन स्टूडियो में अनुमानित प्रीव्यू देख सकते हैं, और कटिंग से पहले हम फाइनल प्रूफ भेजते हैं।',
          mr: 'होय! वेबसाइटवरील 3D डिझाइन स्टुडिओमध्ये तुम्ही प्रीव्ह्यू पाहू शकता आणि कटिंगपूर्वी आम्ही फायनल प्रूफ पाठवतो.',
        },
      },
      {
        q: {
          en: 'Do you print Marathi and Hindi Devanagari nameplates?',
          hi: 'क्या आप मराठी और हिंदी में नेमप्लेट बनाते हैं?',
          mr: 'तुम्ही मराठी व हिंदीमध्ये नेमप्लेट बनवता का?',
        },
        a: {
          en: 'Yes. We design clean custom nameplates in Marathi, Hindi, English, or bilingual combinations.',
          hi: 'हाँ। हम मराठी, हिंदी, इंग्लिश या द्विभाषी नेमप्लेट तैयार करते हैं।',
          mr: 'होय. आम्ही मराठी, हिंदी, इंग्लिश किंवा दोन्ही भाषांतील नेमप्लेट बनवतो.',
        },
      },
    ],
    galleryImages: [
      {
        image: luxuryNameplateImg,
        alt: 'Backlit obsidian and brass Jadhav Arts bungalow nameplate',
        caption: {
          en: 'Backlit house nameplate style',
          hi: 'बैकलिट बंगला नेमप्लेट स्टाइल',
          mr: 'बॅकलिट बंगला नेमप्लेट स्टाइल',
        },
      },
      {
        image: showcaseNameplateImg,
        alt: 'Jadhav raised white 3D acrylic nameplate mounted on dark stone wall',
        caption: {
          en: '3D raised white lettering with stainless steel standoffs',
          hi: 'स्टील स्टड्स के साथ उभरे सफेद 3D अक्षर',
          mr: 'स्टील स्टड्ससह उठावदार पांढरी 3D अक्षरे',
        },
      },
      {
        image: matteNameplateImg,
        alt: 'Matte charcoal and white acrylic nameplate',
        caption: {
          en: 'Minimal architectural flat-mount plaque',
          hi: 'मिनिमल आधुनिक फ्लैट नेमप्लेट',
          mr: 'साधी आधुनिक फ्लॅट नेमप्लेट',
        },
      },
      {
        image: vehicleNumberPlatesImg,
        alt: 'Vehicle registration number plate styles',
        caption: {
          en: 'Vehicle plate styles (subject to applicable registration rules)',
          hi: 'वाहन नंबर प्लेट स्टाइल (लागू नियमों के अधीन)',
          mr: 'वाहन नंबर प्लेट स्टाइल (लागू नियमांच्या अधीन)',
        },
      },
    ],
  },

  'plastic-radium': {
    slug: 'plastic-radium',
    seoTitle: 'Bike & Car Radium Stickers & Custom Decals in Vita | Jadhav Arts',
    seoDescription:
      'Custom-cut radium stickers, bike graphics, car decals, reflective safety strips, and rigid PVC/sunboard printing in Vita, Maharashtra.',
    headline: {
      en: 'Bike & Car Radium Stickers & Custom Graphics',
      hi: 'बाइक व कार रेडियम स्टिकर्स एवं कस्टम ग्राफिक्स',
      mr: 'बाईक व कार रेडियम स्टिकर्स आणि कस्टम ग्राफिक्स',
    },
    lead: {
      en: 'Precision plotter-cut name stickers, bike graphics, car decals, racing stripes, reflective strips, and UV-printed plastic displays designed for clean outdoor wear.',
      hi: 'बाइक व कार के नाम, ग्राफिक्स, रेसिंग स्ट्राइप्स, रिफ्लेक्टिव रेडियम स्टिकर्स और आउटडोर PVC/सनबोर्ड प्रिंटिंग।',
      mr: 'बाईक व कारची नावे, ग्राफिक्स, रेसिंग स्ट्राईप्स, रिफ्लेक्टिव्ह रेडियम स्टिकर्स आणि आउटडोअर PVC/सनबोर्ड प्रिंटिंग.',
    },
    heroImage: radiumStickersImg,
    heroAlt: 'Die-cut custom vehicle radium stickers and decals on cutting mat',
    visualType: 'photo',
    variations: [
      {
        name: {
          en: 'Custom Name & Typography Stickers',
          hi: 'कस्टम नाम व फॉन्ट स्टिकर्स',
          mr: 'कस्टम नाव व फॉन्ट स्टिकर्स',
        },
        detail: {
          en: 'Clean cut lettering for visors, fuel tanks, rear windshields, and shop glass doors.',
          hi: 'वाइज़र, टैंक, विंडशील्ड और दुकान के शीशे के लिए सटीक अक्षर कटिंग।',
          mr: 'वायझर, टँक, काच आणि दुकानाच्या दारासाठी अचूक अक्षर कटिंग.',
        },
      },
      {
        name: {
          en: 'Bike Graphics & Car Decals',
          hi: 'बाइक ग्राफिक्स व कार डिकल्स',
          mr: 'बाईक ग्राफिक्स व कार डिकल्स',
        },
        detail: {
          en: 'Custom racing-inspired stripes, emblem accents, and full panel graphic styling.',
          hi: 'रेसिंग स्ट्राइप्स, साइड ग्राफिक्स और कस्टम वाहन स्टाइलिंग।',
          mr: 'रेसिंग स्ट्राईप्स, साईड ग्राफिक्स आणि कस्टम वाहन डिझाइनिंग.',
        },
      },
      {
        name: {
          en: 'Reflective Radium & Safety Strips',
          hi: 'रिफ्लेक्टिव रेडियम व सेफ्टी स्ट्रिप्स',
          mr: 'रिफ्लेक्टिव्ह रेडियम व सेफ्टी स्ट्राईप्स',
        },
        detail: {
          en: 'Night-reflective vinyl trims for two-wheelers, four-wheelers, tractors, and commercial fleets.',
          hi: 'दोपहिया, कार, ट्रैक्टर व कमर्शियल गाड़ियों के लिए रात में चमकने वाली रिफ्लेक्टिव कटिंग।',
          mr: 'दुचाकी, कार, ट्रॅक्टर व व्यावसायिक वाहनांसाठी रात्री चमकणारे रिफ्लेक्टिव्ह कटिंग.',
        },
      },
    ],
    customisationOptions: [
      {
        en: 'Upload your own reference image or describe the sticker pattern you want.',
        hi: 'अपनी रेफरेंस फोटो अपलोड करें या मनचाहे डिज़ाइन का विवरण भेजें।',
        mr: 'तुमचा रेफरन्स फोटो अपलोड करा किंवा हव्या असलेल्या डिझाइनची माहिती द्या.',
      },
      {
        en: 'Choice of custom English, Hindi, or Marathi calligraphy lettering.',
        hi: 'इंग्लिश, हिंदी या मराठी कैलीग्राफी स्टाइल में कस्टम अक्षर।',
        mr: 'इंग्लिश, हिंदी किंवा मराठी कॅलिग्राफीमध्ये कस्टम अक्षरे.',
      },
      {
        en: 'Custom widths and lengths fitted for your bike, car, or storefront glass.',
        hi: 'बाइक, कार या काँच के आकार के अनुसार सटीक साइज़।',
        mr: 'बाईक, कार किंवा काचेच्या आकारानुसार अचूक साईज.',
      },
    ],
    confirmedMaterialsNote: {
      en: 'Specific vinyl/radium film colours and reflective grades are confirmed at the workshop based on current stock.',
      hi: 'विनाइल/रेडियम रंग और रिफ्लेक्टिव शीट की उपलब्धता दुकान पर स्टॉक के अनुसार पुष्टि की जाती है।',
      mr: 'विनाईल/रेडियम रंग आणि रिफ्लेक्टिव्ह शीटची उपलब्धता स्टुडिओतील स्टॉकनुसार निश्चित केली जाते.',
    },
    faqs: [
      {
        q: {
          en: 'Can I bring a picture from my phone to recreate a decal?',
          hi: 'क्या मैं अपने फोन से कोई डिज़ाइन फोटो दिखाकर स्टिकर बनवा सकता हूँ?',
          mr: 'मी माझ्या फोनमधील फोटो दाखवून तसा स्टिकर बनवून घेऊ शकतो का?',
        },
        a: {
          en: 'Yes. Share your reference image via WhatsApp or upload it in our enquiry form and we will confirm how closely it can be cut or printed.',
          hi: 'हाँ। व्हाट्सऐप या फॉर्म के ज़रिए फोटो भेजें, हम बता देंगे कि उसे किस तरह कट या प्रिंट किया जा सकता है।',
          mr: 'होय. व्हॉट्सॲप किंवा फॉर्मद्वारे फोटो पाठवा, आम्ही तो कसा कट किंवा प्रिंट करता येईल ते सांगू.',
        },
      },
    ],
    galleryImages: [
      {
        image: radiumStickersImg,
        alt: 'Precision die-cut vehicle radium decals on cutting mat',
        caption: {
          en: 'Plotter-cut custom radium stickers & vehicle decals',
          hi: 'प्लॉटर-कट रेडियम स्टिकर्स व वाहन डिकल्स',
          mr: 'प्लॉटर-कट रेडियम स्टिकर्स व वाहन डिकल्स',
        },
      },
    ],
  },

  'digital-offset': {
    slug: 'digital-offset',
    seoTitle: 'Banners, Posters & Short-Run Printing in Vita | Jadhav Arts',
    seoDescription:
      'Event banners, promotional posters, visiting cards, and short-run digital printing without unnecessary offset minimums in Vita, Maharashtra.',
    headline: {
      en: 'Banners, Posters & Short-Run Printing',
      hi: 'बैनर्स, पोस्टर्स व शॉर्ट-रन प्रिंटिंग',
      mr: 'बॅनर्स, पोस्टर्स आणि शॉर्ट-रन प्रिंटिंग',
    },
    lead: {
      en: 'Crisp banners, shop posters, visiting cards, pamphlets, and event print jobs—including flexible short-run digital printing without unnecessary large offset minimums.',
      hi: 'बैनर्स, पोस्टर्स, विजिटिंग कार्ड्स, पैम्फलेट्स और इवेंट प्रिंटिंग — बिना ज़रूरी बड़े ऑफसेट ऑर्डर की बाध्यता के।',
      mr: 'बॅनर्स, पोस्टर्स, व्हिजिटिंग कार्ड्स, पॅम्प्लेट्स आणि कार्यक्रम प्रिंटिंग — मोठ्या ऑफसेट संख्येच्या अटीशिवाय गरजेनुसार प्रिंटिंग.',
    },
    heroImage: bannerPrintImg,
    heroAlt: 'Large-format commercial digital printer producing vibrant banners and posters',
    visualType: 'photo',
    variations: [
      {
        name: {
          en: 'Short-Run Digital Printing',
          hi: 'शॉर्ट-रन डिजिटल प्रिंटिंग',
          mr: 'शॉर्ट-रन डिजिटल प्रिंटिंग',
        },
        detail: {
          en: 'Order the exact quantity you need for posters, flyers, cards, or event sheets without wasteful bulk runs.',
          hi: 'जितनी संख्या की ज़रूरत हो उतनी ही प्रिंटिंग — बड़े लॉट की मजबूरी नहीं।',
          mr: 'गरजेइतकीच संख्या प्रिंट करा — मोठ्या बल्क ऑर्डरची अट नाही.',
        },
      },
      {
        name: {
          en: 'Shop & Event Banners',
          hi: 'दुकान व कार्यक्रम बैनर्स',
          mr: 'दुकान व कार्यक्रम बॅनर्स',
        },
        detail: {
          en: 'Promotional opening banners, wedding welcome boards, and outdoor advertising displays.',
          hi: 'उद्घाटन बैनर, शादी वेलकम बोर्ड और आउटडोर प्रचार बैनर्स।',
          mr: 'उद्घाटन बॅनर, लग्न वेलकम बोर्ड आणि जाहिरात बॅनर्स.',
        },
      },
      {
        name: {
          en: 'Business Print Essentials',
          hi: 'बिज़नेस प्रिंट सामग्री',
          mr: 'बिझनेस प्रिंट साहित्य',
        },
        detail: {
          en: 'Visiting cards, pamphlets, brochures, and custom invitations in English, Hindi, or Marathi.',
          hi: 'विजिटिंग कार्ड्स, पैम्फलेट्स, ब्रोशर और निमंत्रण पत्र।',
          mr: 'व्हिजिटिंग कार्ड्स, पॅम्प्लेट्स, ब्रोशर आणि आमंत्रण पत्रिका.',
        },
      },
    ],
    customisationOptions: [
      {
        en: 'Single-copy poster runs up to larger promotional batches.',
        hi: 'एक कॉपी पोस्टर से लेकर अधिक संख्या में प्रचार सामग्री तक।',
        mr: 'एका पोस्टरपासून मोठ्या प्रमाणातील जाहिरात प्रिंटपर्यंत.',
      },
      {
        en: 'Multilingual typesetting in English, Hindi, and Marathi.',
        hi: 'इंग्लिश, हिंदी और मराठी में साफ व आकर्षक टाइपिंग।',
        mr: 'इंग्लिश, हिंदी आणि मराठीमध्ये अचूक टायपिंग.',
      },
      {
        en: 'Share your ready PDF/image file or request layout design at the studio.',
        hi: 'अपनी तैयार PDF/इमेज फाइल भेजें या हमारे यहाँ नया डिज़ाइन बनवाएं।',
        mr: 'तुमची तयार PDF/इमेज फाईल पाठवा किंवा स्टुडिओमध्ये डिझाइन बनवून घ्या.',
      },
    ],
    confirmedMaterialsNote: {
      en: 'Paper GSM, banner material options, and eyelet/hemming finishes are confirmed prior to printing based on your application.',
      hi: 'पेपर GSM, बैनर सामग्री और बॉर्डर/आईलेट फिनिश आपके काम के अनुसार प्रिंट से पहले तय की जाती है।',
      mr: 'पेपर GSM, बॅनर साहित्य आणि बॉर्डर/आयलेट फिनिश तुमच्या वापरानुसार प्रिंटपूर्वी ठरवले जाते.',
    },
    faqs: [
      {
        q: {
          en: 'Do I have to order hundreds of copies?',
          hi: 'क्या मुझे सैकड़ों कॉपी ऑर्डर करना ज़रूरी है?',
          mr: 'मला शेकडो प्रती ऑर्डर करणे बंधनकारक आहे का?',
        },
        a: {
          en: 'No. We support short-run printing so small shops and personal events can print the exact quantity they need without unnecessary offset minimums.',
          hi: 'नहीं। हम शॉर्ट-रन प्रिंटिंग की सुविधा देते हैं ताकि आप सिर्फ ज़रूरत के अनुसार कॉपी प्रिंट करवा सकें।',
          mr: 'नाही. आम्ही शॉर्ट-रन प्रिंटिंग देतो, त्यामुळे गरजेपुरत्याच प्रती प्रिंट करता येतात.',
        },
      },
    ],
    galleryImages: [
      {
        image: bannerPrintImg,
        alt: 'Large-format banner printer producing promotional graphics',
        caption: {
          en: 'Wide-format promotional banner & poster printing',
          hi: 'बड़े आकार के प्रचार बैनर व पोस्टर प्रिंटिंग',
          mr: 'मोठ्या आकाराचे जाहिरात बॅनर व पोस्टर प्रिंटिंग',
        },
      },
    ],
  },

  'custom-logos': {
    slug: 'custom-logos',
    seoTitle: 'Business Logo Design & Calligraphy in Vita | Jadhav Arts',
    seoDescription:
      'Custom shop logos, brand identities, and personalised English, Hindi & Marathi calligraphy artwork ready for signboards, cards, and packaging.',
    headline: {
      en: 'Business Logos, Branding & Calligraphy',
      hi: 'बिज़नेस लोगो, ब्रांडिंग व कैलीग्राफी',
      mr: 'बिझनेस लोगो, ब्रँडिंग व कॅलिग्राफी',
    },
    lead: {
      en: 'Original visual identities and expressive English, Hindi, and Marathi calligraphy crafted to scale cleanly from visiting cards and packaging to full shopfront signboards.',
      hi: 'विजिटिंग कार्ड और पैकिंग से लेकर बड़ी दुकान के बोर्ड तक हर जगह शानदार दिखने वाले कस्टम लोगो और हिंदी/मराठी कैलीग्राफी।',
      mr: 'व्हिजिटिंग कार्ड व पॅकिंगपासून दुकानाच्या मोठ्या बोर्डपर्यंत सर्वत्र शोभणारे कस्टम लोगो आणि मराठी/हिंदी कॅलिग्राफी.',
    },
    visualType: 'logo-specimen',
    variations: [
      {
        name: {
          en: 'Business & Shop Logo Design',
          hi: 'बिज़नेस व दुकान लोगो डिज़ाइन',
          mr: 'बिझनेस व दुकान लोगो डिझाइन',
        },
        detail: {
          en: 'Original monograms, wordmarks, and emblems tailored for local retail, clinics, dairy, and service brands.',
          hi: 'स्थानीय दुकानों, क्लिनिक, डेयरी और व्यवसायों के लिए खास लोगो डिज़ाइन।',
          mr: 'स्थानिक दुकाने, क्लिनिक, डेअरी आणि व्यवसायांसाठी खास लोगो डिझाइन.',
        },
      },
      {
        name: {
          en: 'Devanagari Calligraphy & Lettering',
          hi: 'देवनागरी कैलीग्राफी व अक्षर कला',
          mr: 'मराठी व हिंदी कॅलिग्राफी आणि अक्षरकला',
        },
        detail: {
          en: 'Custom Marathi and Hindi expressive titles for shops, weddings, invitations, and home nameplates.',
          hi: 'दुकान, शादी और नेमप्लेट के लिए आकर्षक हिंदी व मराठी कैलीग्राफी।',
          mr: 'दुकाने, लग्न व नेमप्लेटसाठी आकर्षक मराठी व हिंदी कॅलिग्राफी.',
        },
      },
      {
        name: {
          en: 'Signage-Ready Brand Lockups',
          hi: 'साइनेज-रेडी ब्रांड लेआउट',
          mr: 'सायनेज-रेडी ब्रँड लेआउट',
        },
        detail: {
          en: 'Consistent logo sizing and colour direction ready to move straight onto LED boards, cards, and stickers.',
          hi: 'LED बोर्ड, कार्ड्स और स्टिकर्स पर सीधे उपयोग होने वाले लोगो सेट।',
          mr: 'LED बोर्ड, कार्ड्स आणि स्टिकर्सवर थेट वापरता येणारे लोगो सेट.',
        },
      },
    ],
    customisationOptions: [
      {
        en: 'Share your business name, industry, colour preference, or rough pencil sketch.',
        hi: 'अपना व्यवसाय नाम, पसंद के रंग या साधारण स्केच हमें साझा करें।',
        mr: 'तुमच्या व्यवसायाचे नाव, आवडीचे रंग किंवा कच्चे स्केच पाठवा.',
      },
      {
        en: 'English, Hindi, Marathi, or bilingual logo lockups.',
        hi: 'इंग्लिश, हिंदी, मराठी या द्विभाषी लोगो।',
        mr: 'इंग्लिश, हिंदी, मराठी किंवा द्वैभाषिक लोगो.',
      },
    ],
    confirmedMaterialsNote: {
      en: 'Final file deliverables (such as PNG/PDF/vector formats) and revision count are agreed before starting design work.',
      hi: 'फाइनल फाइल फॉर्मेट (PNG/PDF/वेक्टर) और बदलाव की संख्या काम शुरू करने से पहले तय की जाती है।',
      mr: 'अंतिम फाईल फॉरमॅट (PNG/PDF/वेक्टर) आणि बदलांची संख्या काम सुरू करण्यापूर्वी ठरवली जाते.',
    },
    faqs: [
      {
        q: {
          en: 'Can the logo also be used on my signboard and visiting cards?',
          hi: 'क्या यही लोगो मेरे बोर्ड और विजिटिंग कार्ड पर उपयोग होगा?',
          mr: 'हाच लोगो माझ्या बोर्डवर आणि व्हिजिटिंग कार्डवर वापरता येईल का?',
        },
        a: {
          en: 'Yes. We design brand marks so they remain sharp across small printed cards, decals, and large outdoor shopfront boards.',
          hi: 'हाँ। लोगो को ऐसे बनाया जाता है कि वह छोटे कार्ड, स्टिकर और बड़े बोर्ड तीनों पर स्पष्ट दिखे।',
          mr: 'होय. छोटे कार्ड, स्टिकर आणि मोठ्या बोर्डवर स्पष्ट दिसेल अशा प्रकारे लोगो तयार केला जातो.',
        },
      },
    ],
    galleryImages: [],
  },

  'canvas-frames': {
    slug: 'canvas-frames',
    seoTitle: 'Custom Stretch Canvas Photo Frames in Vita | Jadhav Arts',
    seoDescription:
      'Personalised stretched canvas photo frames for family portraits, weddings, devotional art, and interiors crafted by Jadhav Arts in Vita.',
    headline: {
      en: 'Custom Stretched Canvas Photo Frames',
      hi: 'कस्टम स्ट्रेच्ड कैनवास फोटो फ्रेम्स',
      mr: 'कस्टम स्ट्रेच्ड कॅनव्हास फोटो फ्रेम्स',
    },
    lead: {
      en: 'Turn meaningful family photos, wedding memories, devotional prints, and wall art into crisp, ready-to-hang stretched canvas frames tailored to your wall dimensions.',
      hi: 'परिवार के फोटो, शादी की यादें, देव-देवताओं के चित्र और वॉल आर्ट को सुंदर व टिकाऊ स्ट्रेच्ड कैनवास फ्रेम में सजाएं।',
      mr: 'कुटुंबाचे फोटो, लग्नाच्या आठवणी, देव-देवतांचे फोटो व वॉल आर्टसाठी आकर्षक स्ट्रेच्ड कॅनव्हास फ्रेम्स.',
    },
    visualType: 'canvas-specimen',
    variations: [
      {
        name: {
          en: 'Family & Wedding Portrait Frames',
          hi: 'परिवार व शादी पोर्ट्रेट फ्रेम्स',
          mr: 'कुटुंब व लग्न पोर्ट्रेट फ्रेम्स',
        },
        detail: {
          en: 'Glare-free matte canvas presentation designed to look warm and natural under indoor lighting.',
          hi: 'कम चमक वाला मैट कैनवास जो घर की लाइटिंग में बेहद खूबसूरत लगता है।',
          mr: 'कमी चमकणारा मॅट कॅनव्हास जो घरातील प्रकाशात अतिशय सुंदर दिसतो.',
        },
      },
      {
        name: {
          en: 'Custom Interior Wall Sizes',
          hi: 'कस्टम दीवार साइज़',
          mr: 'कस्टम भिंत साईज',
        },
        detail: {
          en: 'Single hero portraits or coordinated multi-frame wall arrangements sized to fit your room.',
          hi: 'सिंगल बड़ा फ्रेम या दीवार के लिए मल्टी-फ्रेम सेट।',
          mr: 'एक मोठी फ्रेम किंवा भिंतीसाठी मल्टी-फ्रेम सेट.',
        },
      },
    ],
    customisationOptions: [
      {
        en: 'Upload your photo for checking resolution suitability before printing.',
        hi: 'प्रिंट से पहले फोटो की क्वालिटी जांचने के लिए अपनी इमेज अपलोड करें।',
        mr: 'प्रिंट करण्यापूर्वी फोटोची स्पष्टता तपासण्यासाठी तुमचा फोटो अपलोड करा.',
      },
      {
        en: 'Portrait, landscape, or square proportions sized to your wall.',
        hi: 'पोर्ट्रेट, लैंडस्केप या चौकोर आकार के विकल्प।',
        mr: 'पोर्ट्रेट, लँडस्केप किंवा चौरस आकाराचे पर्याय.',
      },
    ],
    confirmedMaterialsNote: {
      en: 'Frame molding finishes, canvas weight, and custom dimensions are confirmed when preparing your quotation.',
      hi: 'फ्रेम की फिनिश, कैनवास मटेरियल और कस्टम साइज़ की पुष्टि कोटेशन के समय की जाती है।',
      mr: 'फ्रेमची फिनिश, कॅनव्हास साहित्य आणि कस्टम साईज कोटेशन देताना निश्चित केले जाते.',
    },
    faqs: [
      {
        q: {
          en: 'How do I send my photo for framing?',
          hi: 'मैं फ्रेमिंग के लिए फोटो कैसे भेजूं?',
          mr: 'फ्रेमिंगसाठी मी फोटो कसा पाठवू?',
        },
        a: {
          en: 'Send the highest-resolution original file directly on WhatsApp (as a Document for best quality) so we can check sharpness before printing.',
          hi: 'सर्वोत्तम क्वालिटी के लिए व्हाट्सऐप पर फोटो को Document के रूप में भेजें ताकि प्रिंटिंग से पहले उसकी स्पष्टता जांची जा सके।',
          mr: 'उत्तम दर्जासाठी व्हॉट्सॲपवर फोटो Document म्हणून पाठवा जेणेकरून प्रिंटपूर्वी त्याची स्पष्टता तपासता येईल.',
        },
      },
    ],
    galleryImages: [],
  },
};

export interface VehicleStickerCategory {
  id: 'all' | 'name' | 'bike' | 'car' | 'reflective' | 'racing';
  label: LocalizedText;
}

export const VEHICLE_STICKER_FILTERS: VehicleStickerCategory[] = [
  { id: 'all', label: { en: 'All Graphics', hi: 'सभी ग्राफिक्स', mr: 'सर्व ग्राफिक्स' } },
  { id: 'name', label: { en: 'Custom Names', hi: 'कस्टम नाम', mr: 'कस्टम नावे' } },
  { id: 'bike', label: { en: 'Bike Graphics', hi: 'बाइक ग्राफिक्स', mr: 'बाईक ग्राफिक्स' } },
  { id: 'car', label: { en: 'Car Decals', hi: 'कार डिकल्स', mr: 'कार डिकल्स' } },
  { id: 'reflective', label: { en: 'Reflective Radium', hi: 'रिफ्लेक्टिव रेडियम', mr: 'रिफ्लेक्टिव्ह रेडियम' } },
  { id: 'racing', label: { en: 'Racing Stripes', hi: 'रेसिंग स्ट्राइप्स', mr: 'रेसिंग स्ट्राईप्स' } },
];

export interface VehicleStickerItem {
  id: string;
  category: Exclude<VehicleStickerCategory['id'], 'all'>;
  title: LocalizedText;
  description: LocalizedText;
  kind: 'photo' | 'concept';
  image?: StaticImageData;
  alt?: string;
  specimenText?: string;
  specimenSub?: string;
  accent?: string;
}

export const VEHICLE_STICKER_ITEMS: VehicleStickerItem[] = [
  {
    id: 'real-die-cut-radium',
    category: 'bike',
    title: {
      en: 'Die-Cut Radium Decals & Off-Road Badges',
      hi: 'डाई-कट रेडियम डिकल्स व ऑफ-रोड बैज',
      mr: 'डाय-कट रेडियम डिकल्स व ऑफ-रोड बॅज',
    },
    description: {
      en: 'Precision plotter-cut vehicle stickers ready for application on bike panels, helmets, and SUV doors.',
      hi: 'बाइक पैनल, हेलमेट और SUV के लिए सटीक प्लॉटर-कट रेडियम स्टिकर्स।',
      mr: 'बाईक पॅनेल, हेल्मेट आणि SUV साठी अचूक प्लॉटर-कट रेडियम स्टिकर्स.',
    },
    kind: 'photo',
    image: radiumStickersImg,
    alt: 'Real die-cut radium vehicle stickers on workshop cutting mat',
  },
  {
    id: 'concept-name-visor',
    category: 'name',
    title: {
      en: 'Custom Name Visor & Windshield Cut',
      hi: 'कस्टम नाम वाइज़र व विंडशील्ड कटिंग',
      mr: 'कस्टम नाव वायझर व विंडशील्ड कटिंग',
    },
    description: {
      en: 'English, Hindi, or Marathi personalised names cut cleanly without background borders.',
      hi: 'इंग्लिश, हिंदी या मराठी में बिना बैकग्राउंड बॉर्डर के साफ नाम कटिंग।',
      mr: 'इंग्लिश, हिंदी किंवा मराठीत स्वच्छ बॅकग्राउंड-फ्री नाव कटिंग.',
    },
    kind: 'concept',
    specimenText: 'RAJVEER · MH 10',
    specimenSub: 'CUSTOM DEVA / LATIN CUT',
    accent: '#FF5A00',
  },
  {
    id: 'concept-racing-stripes',
    category: 'racing',
    title: {
      en: 'Racing-Inspired Twin Stripe Pack',
      hi: 'रेसिंग-इंस्पायर्ड ट्विन स्ट्राइप डिज़ाइन',
      mr: 'रेसिंग-इंस्पायर्ड ट्विन स्ट्राईप डिझाइन',
    },
    description: {
      en: 'Bold bonnet, roof, and tank stripe accents tailored to your vehicle contour.',
      hi: 'बोनट, छत और बाइक टैंक के लिए आकर्षक रेसिंग स्ट्राइप्स।',
      mr: 'बोनेट, छत आणि बाईक टँकसाठी आकर्षक रेसिंग स्ट्राईप्स.',
    },
    kind: 'concept',
    specimenText: 'RALLY // 01',
    specimenSub: 'MATTE / GLOSS / RADIUM',
    accent: '#D4B475',
  },
  {
    id: 'concept-reflective-strip',
    category: 'reflective',
    title: {
      en: 'High-Visibility Reflective Night Strips',
      hi: 'रात में चमकने वाली रिफ्लेक्टिव पट्टियाँ',
      mr: 'रात्री चमकणाऱ्या रिफ्लेक्टिव्ह पट्ट्या',
    },
    description: {
      en: 'Night-safety reflective trims cut cleanly for bikes, cars, tractors, and transport vehicles.',
      hi: 'रात में सुरक्षा के लिए बाइक, कार और कमर्शियल गाड़ियों पर रिफ्लेक्टिव स्ट्रिप्स।',
      mr: 'रात्रीच्या सुरक्षिततेसाठी बाईक, कार आणि व्यावसायिक वाहनांवर रिफ्लेक्टिव्ह पट्ट्या.',
    },
    kind: 'concept',
    specimenText: 'NIGHT REFLECT',
    specimenSub: 'SAFETY & ACCENT VINYL',
    accent: '#FF5A00',
  },
  {
    id: 'concept-car-door',
    category: 'car',
    title: {
      en: 'Custom Car Door & Rear Glass Branding',
      hi: 'कस्टम कार डोर व रियर ग्लास ब्रांडिंग',
      mr: 'कस्टम कार डोर व रिअर ग्लास ब्रँडिंग',
    },
    description: {
      en: 'Clean business logos, contact numbers, and personalised emblem decals for daily and commercial cars.',
      hi: 'बिज़नेस लोगो, मोबाइल नंबर और कस्टम डिकल्स कार के दरवाज़े व शीशे के लिए।',
      mr: 'व्यवसाय लोगो, मोबाईल नंबर आणि कस्टम डिकल्स कारच्या दारासाठी व काचेसाठी.',
    },
    kind: 'concept',
    specimenText: 'STUDIO DECAL',
    specimenSub: 'OUTDOOR CUT VINYL',
    accent: '#F6F0E6',
  },
  {
    id: 'concept-bike-number-style',
    category: 'bike',
    title: {
      en: 'Fuel Tank & Fairing Graphic Accents',
      hi: 'फ्यूल टैंक व फेयरिंग ग्राफिक डिज़ाइन',
      mr: 'फ्युअल टँक व फेअरिंग ग्राफिक डिझाइन',
    },
    description: {
      en: 'Sharp geometric cuts and calligraphed slogans designed around your bike fairing.',
      hi: 'बाइक फेयरिंग और टैंक के अनुसार कस्टम ग्राफिक्स व स्लोगन।',
      mr: 'बाईक फेअरिंग आणि टँकनुसार कस्टम ग्राफिक्स व स्लोगन.',
    },
    kind: 'concept',
    specimenText: 'विटा · RIDER',
    specimenSub: 'DEVANAGARI TANK ART',
    accent: '#D4B475',
  },
];

export const HOW_IT_WORKS_STEPS: Array<{
  num: string;
  title: LocalizedText;
  description: LocalizedText;
}> = [
  {
    num: '01',
    title: { en: 'Select a Service', hi: 'सेवा चुनें', mr: 'सेवा निवडा' },
    description: {
      en: 'Pick signage, nameplates, vehicle stickers, printing, branding, or canvas frames.',
      hi: 'साइनेज, नेमप्लेट, स्टिकर, प्रिंटिंग, लोगो या कैनवास फ्रेम में से चुनें।',
      mr: 'सायनेज, नेमप्लेट, स्टिकर, प्रिंटिंग, लोगो किंवा कॅनव्हास फ्रेम निवडा.',
    },
  },
  {
    num: '02',
    title: { en: 'Share Requirements', hi: 'विवरण साझा करें', mr: 'माहिती द्या' },
    description: {
      en: 'Send dimensions, text, quantity, and any reference image or logo.',
      hi: 'साइज़, टेक्स्ट, संख्या और अपनी रेफरेंस इमेज या लोगो भेजें।',
      mr: 'साईज, मजकूर, संख्या आणि तुमचा रेफरन्स फोटो किंवा लोगो पाठवा.',
    },
  },
  {
    num: '03',
    title: { en: 'Review Design', hi: 'डिज़ाइन देखें', mr: 'डिझाइन तपासा' },
    description: {
      en: 'Preview a layout proof in English, Hindi, or Marathi before fabrication starts.',
      hi: 'काम शुरू होने से पहले इंग्लिश, हिंदी या मराठी प्रूफ देखें।',
      mr: 'काम सुरू करण्यापूर्वी इंग्लिश, हिंदी किंवा मराठी प्रूफ पहा.',
    },
  },
  {
    num: '04',
    title: { en: 'Receive Quotation', hi: 'कोटेशन प्राप्त करें', mr: 'कोटेशन मिळवा' },
    description: {
      en: 'Get an honest, finalised quote from our Vita workshop based on exact specs.',
      hi: 'सटीक विवरण के आधार पर हमारी विटा दुकान से सही कोटेशन पाएं।',
      mr: 'अचूक तपशिलानुसार आमच्या विटा स्टुडिओकडून फायनल कोटेशन मिळवा.',
    },
  },
  {
    num: '05',
    title: { en: 'Approve Project', hi: 'प्रोजेक्ट मंज़ूर करें', mr: 'मंजुरी द्या' },
    description: {
      en: 'Confirm spelling, colours, dimensions, and finishing before production.',
      hi: 'निर्माण से पहले स्पेलिंग, रंग, साइज़ और फिनिशिंग की पुष्टि करें।',
      mr: 'उत्पादनापूर्वी स्पेलिंग, रंग, साईज आणि फिनिशिंग निश्चित करा.',
    },
  },
  {
    num: '06',
    title: { en: 'Production & Delivery', hi: 'निर्माण व डिलीवरी', mr: 'निर्मिती व डिलिव्हरी' },
    description: {
      en: 'Crafted carefully inside our studio for pickup or local fitting in Vita.',
      hi: 'हमारे स्टूडियो में तैयार — पांडुरंग कॉम्प्लेक्स से पिकअप या विटा में फिटिंग।',
      mr: 'आमच्या स्टुडिओमध्ये तयार — पिकअप किंवा विट्यात फिटिंगची सोय.',
    },
  },
];

export const WHY_CHOOSE_ITEMS: Array<{
  title: LocalizedText;
  description: LocalizedText;
}> = [
  {
    title: {
      en: 'Complete Signage & Print Under One Roof',
      hi: 'साइनेज और प्रिंटिंग सब कुछ एक छत के नीचे',
      mr: 'सायनेज व प्रिंटिंग सर्व काम एकाच छताखाली',
    },
    description: {
      en: 'From shopfront LED boards and house nameplates to radium stickers, logos, and canvas frames—coordinate your whole identity in one place.',
      hi: 'दुकान के LED बोर्ड और नेमप्लेट से लेकर स्टिकर, लोगो और कैनवास फ्रेम तक सब एक ही जगह से बनवाएं।',
      mr: 'दुकानाचे LED बोर्ड, नेमप्लेटपासून स्टिकर, लोगो व कॅनव्हास फ्रेमपर्यंत सर्व एकाच ठिकाणी.',
    },
  },
  {
    title: {
      en: 'Short-Run Printing Without Forced Bulk Minimums',
      hi: 'बिना ज़रूरी बड़े ऑर्डर की शर्त के प्रिंटिंग',
      mr: 'मोठ्या बल्क ऑर्डरच्या अटीशिवाय प्रिंटिंग',
    },
    description: {
      en: 'Print exactly the posters, flyers, or cards you need—no unnecessary offset bulk commitments for small shops or personal events.',
      hi: 'जितनी संख्या चाहिए उतनी ही प्रिंटिंग — छोटे व्यवसायों और निजी कार्यक्रमों के लिए आसान।',
      mr: 'गरजेइतकीच संख्या प्रिंट करा — लहान व्यवसायांसाठी व घरगुती कार्यक्रमांसाठी सोयीचे.',
    },
  },
  {
    title: {
      en: 'True Multilingual Craft (EN · हिंदी · मराठी)',
      hi: 'तीनों भाषाओं में सटीक डिज़ाइन (EN · हिंदी · मराठी)',
      mr: 'तिन्ही भाषांत अचूक डिझाइन (EN · हिंदी · मराठी)',
    },
    description: {
      en: 'Clean typography and custom calligraphy prepared directly in English, Hindi, and Marathi for natural local appeal.',
      hi: 'इंग्लिश, हिंदी और मराठी में साफ व आकर्षक अक्षर कला और टाइपिंग।',
      mr: 'इंग्लिश, हिंदी आणि मराठीमध्ये स्वच्छ व आकर्षक अक्षररचना.',
    },
  },
  {
    title: {
      en: 'Proof-First Process & Direct WhatsApp Access',
      hi: 'पहले डिज़ाइन प्रूफ व सीधा व्हाट्सऐप संपर्क',
      mr: 'आधी डिझाइन प्रूफ व थेट व्हॉट्सॲप संपर्क',
    },
    description: {
      en: 'Speak directly with the workshop team on WhatsApp or visit Karad Road, Vita to approve materials, spellings, and finishes before cutting.',
      hi: 'व्हाट्सऐप पर सीधे टीम से बात करें या कराड रोड, विटा पर आकर डिज़ाइन व मटेरियल की पुष्टि करें।',
      mr: 'व्हॉट्सॲपवर थेट संपर्क साधा किंवा कराड रोड, विटा येथे भेट देऊन डिझाइन निश्चित करा.',
    },
  },
];

export function getServiceDetail(slug: string): ServiceDetailContent | null {
  if (slug in SERVICE_DETAILS) {
    return SERVICE_DETAILS[slug as ServiceId];
  }
  return null;
}
