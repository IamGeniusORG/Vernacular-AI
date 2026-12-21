import { Language } from "@/i18n/dictionaries";

export type TourRouteKey =
  | "shop"
  | "storefront"
  | "product"
  | "studio"
  | "profile"
  | "login";

export interface TourStep {
  id: string;
  selector: string;
  allowTargetClick?: boolean;
  placement?: "top" | "bottom" | "left" | "right" | "auto";
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export const TOUR_UI_LABELS: Record<
  Language,
  {
    next: string;
    back: string;
    skip: string;
    done: string;
    guide: string;
  }
> = {
  en: {
    next: "Next",
    back: "Back",
    skip: "Skip",
    done: "Done",
    guide: "Guide",
  },
  bn: {
    next: "পরবর্তী",
    back: "পিছনে",
    skip: "বাদ দিন",
    done: "সম্পন্ন",
    guide: "গাইড",
  },
  hi: {
    next: "आगे",
    back: "पीछे",
    skip: "छोड़ें",
    done: "पूर्ण",
    guide: "गाइड",
  },
};

export function getTourRouteKey(pathname: string | null): TourRouteKey | null {
  if (!pathname) return null;
  if (pathname === "/" || pathname === "/shop") return "shop";
  if (pathname.startsWith("/studio")) return "studio";
  if (pathname.startsWith("/profile")) return "profile";
  if (pathname.startsWith("/login")) return "login";

  if (pathname.startsWith("/shop/")) {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 2) return "storefront";
    if (segments.length >= 3) return "product";
  }

  return null;
}

export const TOUR_STEPS_BY_ROUTE: Record<TourRouteKey, TourStep[]> = {
  shop: [
    {
      id: "language-toggle",
      selector: '[data-tour="language-toggle"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "Choose Your Language",
        bn: "আপনার পছন্দের ভাষা বেছে নিন",
        hi: "अपनी भाषा चुनें",
      },
      description: {
        en: "Tap here anytime to switch between English, বাংলা, and हिन्दी. The entire guide updates instantly.",
        bn: "এখানে ট্যাপ করে বাংলা, हिन्दी বা English বেছে নিন। পুরো গাইড সাথে সাথে আপনার ভাষায় বদলে যাবে।",
        hi: "यहाँ टैप करके हिन्दी, বাংলা या English चुनें। पूरी गाइड तुरंत आपकी भाषा में बदल जाएगी।",
      },
    },
    {
      id: "heritage-grid",
      selector: '[data-tour="heritage-grid"]',
      placement: "top",
      title: {
        en: "Handpicked Heritage Looms",
        bn: "খাঁটি তাঁতের সংগ্রহ দেখুন",
        hi: "असली हथकरघा संग्रह देखें",
      },
      description: {
        en: "Browse authentic Jamdani, Baluchari, Khadi, and Phulia Taant sarees directly from Bengal's master weavers.",
        bn: "বাংলার তাঁতিদের তৈরি জামদানি, বালুচরি, খাদি ও ফুলিয়া তাঁতের শাড়ি সরাসরি এখানে দেখতে পাবেন।",
        hi: "बंगाल के बुनकरों की असली जामदानी, बालूचरी, खादी और फुलिया तांत साड़ियाँ सीधे यहाँ देखें।",
      },
    },
    {
      id: "voice-search",
      selector: '[data-tour="voice-search"]',
      placement: "bottom",
      title: {
        en: "Search by Voice or Craft",
        bn: "কথা বলে বা লিখে খুঁজুন",
        hi: "बोलकर या लिखकर खोजें",
      },
      description: {
        en: "Tap the mic and speak naturally in your language—or type a weaver's name, district, or saree style.",
        bn: "মাইক বোতামে ট্যাপ করে নিজের ভাষায় বলুন অথবা জেলার নাম ও শাড়ির ধরন লিখে সহজেই খুঁজুন।",
        hi: "माइक बटन दबाकर अपनी भाषा में बोलें या जिले और साड़ी के नाम से बुनकर खोजें।",
      },
    },
    {
      id: "studio-nav",
      selector: '[data-tour="studio-nav"]',
      placement: "top",
      title: {
        en: "Artisan Studio",
        bn: "কারিগর স্টুডিও",
        hi: "कारीगर स्टूडियो",
      },
      description: {
        en: "Are you a weaver? Open Artisan Studio to snap saree photos, record your voice story, and publish in 3 languages.",
        bn: "আপনি কি তাঁতি? নিজের স্টুডিও খুলুন—ছবি তুলে ও কথা বলে কয়েক সেকেন্ডে ৩টি ভাষায় ক্যাটালগ তৈরি করুন।",
        hi: "क्या आप बुनकर हैं? स्टूडियो खोलें, फोटो खींचें और बोलकर 3 भाषाओं में अपना कैटलॉग बनाएं।",
      },
    },
  ],

  storefront: [
    {
      id: "language-toggle",
      selector: '[data-tour="language-toggle"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "Switch Storefront Language",
        bn: "দোকানের ভাষা বদলান",
        hi: "दुकान की भाषा बदलें",
      },
      description: {
        en: "Switch to বাংলা or हिन्दी to read every saree's story and specifications in your preferred language.",
        bn: "প্রতিটি শাড়ির বিবরণ ও গল্প আপনার ভাষায় পড়তে এখানে ট্যাপ করে ভাষা পরিবর্তন করুন।",
        hi: "हर साड़ी का विवरण और कहानी अपनी भाषा में पढ़ने के लिए यहाँ से भाषा बदलें।",
      },
    },
    {
      id: "storefront-checkout-mode",
      selector: '[data-tour="storefront-checkout-mode"]',
      placement: "bottom",
      title: {
        en: "India (INR) or Global Export (USD)",
        bn: "ভারত (₹) অথবা বিদেশ (USD)",
        hi: "भारत (₹) या वैश्विक निर्यात (USD)",
      },
      description: {
        en: "Toggle between zero-fee Indian UPI checkout and worldwide insured PayPal export pricing.",
        bn: "ভারতে UPI পেমেন্ট দেখতে INR এবং বিদেশের জন্য PayPal দাম দেখতে Export মোড বেছে নিন।",
        hi: "भारत में UPI भुगतान के लिए INR और विदेश से ऑर्डर के लिए Export (USD) चुनें।",
      },
    },
    {
      id: "heritage-grid",
      selector: '[data-tour="heritage-grid"]',
      placement: "top",
      title: {
        en: "Explore the Weaver's Collection",
        bn: "তাঁতির সব সৃষ্টি দেখুন",
        hi: "बुनकर का पूरा संग्रह देखें",
      },
      description: {
        en: "Tap any creation to inspect full-screen photos, weaving timelines, and craftsmanship details.",
        bn: "যেকোনো শাড়ির বড় ছবি ও বিস্তারিত জানতে কার্ডের উপর ট্যাপ করুন।",
        hi: "किसी भी साड़ी की बड़ी तस्वीर और पूरी जानकारी देखने के लिए कार्ड पर टैप करें।",
      },
    },
    {
      id: "product-actions",
      selector: '[data-tour="product-actions"]',
      placement: "top",
      title: {
        en: "Listen, WhatsApp & Direct Pay",
        bn: "শুনুন, হোয়াটসঅ্যাপ ও সরাসরি পেমেন্ট",
        hi: "सुनें, व्हाट्सएप और सीधा भुगतान",
      },
      description: {
        en: "Hear the weaver's voice note, chat directly on WhatsApp, or pay 100% commission-free via UPI or PayPal.",
        bn: "তাঁতির নিজের কণ্ঠে গল্প শুনুন, হোয়াটসঅ্যাপে কথা বলুন বা কোনো কমিশন ছাড়াই সরাসরি পেমেন্ট করুন।",
        hi: "बुनकर की आवाज़ सुनें, व्हाट्सएप पर बात करें या बिना किसी कमीशन के सीधा भुगतान करें।",
      },
    },
  ],

  product: [
    {
      id: "product-gallery",
      selector: '[data-tour="product-gallery"]',
      placement: "bottom",
      title: {
        en: "Inspect Every Weave Angle",
        bn: "শাড়ির প্রতিটি দিক দেখুন",
        hi: "बुनाई की हर झलक देखें",
      },
      description: {
        en: "Swipe or tap thumbnails below to view close-up zari, border, and pallu details.",
        bn: "নিচের ছোট ছবিগুলোতে ট্যাপ করে শাড়ির পাড়, আঁচল ও বুননের সূক্ষ্ম কাজ দেখুন।",
        hi: "नीचे दी गई तस्वीरों पर टैप करके साड़ी के बॉर्डर, पल्लू और बारीक बुनाई को देखें।",
      },
    },
    {
      id: "product-audio",
      selector: '[data-tour="product-audio"]',
      placement: "top",
      title: {
        en: "Voice of the Weaver",
        bn: "তাঁতির নিজের কণ্ঠস্বর",
        hi: "बुनकर की अपनी आवाज़",
      },
      description: {
        en: "Play this audio note to hear the artisan describe this piece in their own voice.",
        bn: "তাঁতি নিজের মুখে শাড়িটি সম্পর্কে কী বলছেন তা শুনতে এখানে প্লে বোতামে চাপ দিন।",
        hi: "कारीगर अपनी आवाज़ में इस साड़ी के बारे में क्या बता रहे हैं, सुनने के लिए प्ले दबाएं।",
      },
    },
    {
      id: "product-authenticity",
      selector: '[data-tour="product-authenticity"]',
      placement: "bottom",
      title: {
        en: "Verified Weaver Cluster",
        bn: "যাচাইকৃত তাঁত অঞ্চল",
        hi: "सत्यापित बुनकर क्षेत्र",
      },
      description: {
        en: "Confirms the authentic regional origin and direct-from-loom provenance of this textile.",
        bn: "এটি নিশ্চিত করে যে শাড়িটি সরাসরি বাংলার ঐতিহ্যবাহী তাঁত অঞ্চল থেকে আসছে।",
        hi: "यह प्रमाणित करता है कि यह साड़ी सीधे पारंपरिक बुनकर क्षेत्र से आ रही है।",
      },
    },
    {
      id: "product-actions",
      selector: '[data-tour="product-actions"]',
      placement: "top",
      title: {
        en: "Zero-Commission Direct Order",
        bn: "সরাসরি অর্ডার ও পেমেন্ট",
        hi: "सीधा ऑर्डर और भुगतान",
      },
      description: {
        en: "Buy instantly via UPI or PayPal, or message the weaver on WhatsApp for custom orders.",
        bn: "UPI বা PayPal দিয়ে সরাসরি কিনুন, অথবা কাস্টম অর্ডারের জন্য হোয়াটসঅ্যাপে মেসেজ করুন।",
        hi: "UPI या PayPal से तुरंत खरीदें, या कस्टम ऑर्डर के लिए व्हाट्सएप पर संदेश भेजें।",
      },
    },
  ],

  studio: [
    {
      id: "language-toggle",
      selector: '[data-tour="language-toggle"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "Studio Language",
        bn: "স্টুডিওর ভাষা",
        hi: "स्टूडियो की भाषा",
      },
      description: {
        en: "Tap here to switch the entire Artisan Studio into Bengali, Hindi, or English.",
        bn: "পুরো কারিগর স্টুডিও বাংলা, হিন্দি বা ইংরেজিতে দেখতে এখানে ট্যাপ করুন।",
        hi: "पूरा कारीगर स्टूडियो हिन्दी, बांग्ला या अंग्रेजी में देखने के लिए यहाँ टैप करें।",
      },
    },
    {
      id: "studio-tabs",
      selector: '[data-tour="studio-tabs"]',
      placement: "bottom",
      title: {
        en: "Switch Studio Sections",
        bn: "স্টুডিওর বিভাগসমূহ",
        hi: "स्टूडियो के सभी सेक्शन",
      },
      description: {
        en: "Move easily between adding a new craft, managing your catalog, store branding, and store insights.",
        bn: "এখান থেকে নতুন শাড়ি যোগ করুন, ক্যাটালগ সামলান, প্রোফাইল সাজান এবং বিক্রির হিসাব দেখুন।",
        hi: "यहाँ से नया उत्पाद जोड़ें, अपना कैटलॉग संभालें, ब्रांडिंग बदलें और बिक्री के आंकड़े देखें।",
      },
    },
    {
      id: "studio-photos",
      selector: '[data-tour="studio-photos"]',
      placement: "bottom",
      title: {
        en: "1. Snap or Upload Photos",
        bn: "১. শাড়ির ছবি তুলুন বা আপলোড করুন",
        hi: "1. साड़ी की फोटो लें या अपलोड करें",
      },
      description: {
        en: "Tap here to add up to 8 clear photos of your handloom piece. The first photo becomes your cover.",
        bn: "এখানে ট্যাপ করে শাড়ির ৮টি পর্যন্ত পরিষ্কার ছবি দিন। প্রথম ছবিটি মূল কভার হবে।",
        hi: "यहाँ टैप करके साड़ी की 8 साफ तस्वीरें जोड़ें। पहली तस्वीर मुख्य कवर बनेगी।",
      },
    },
    {
      id: "studio-voice-mic",
      selector: '[data-tour="studio-voice-mic"]',
      placement: "top",
      title: {
        en: "2. Hold & Speak Naturally",
        bn: "২. চেপে ধরে নিজের ভাষায় বলুন",
        hi: "2. दबाकर अपनी भाषा में बोलें",
      },
      description: {
        en: "Hold the mic button and describe the fabric, weave, and price in Bengali or Hindi—no typing needed!",
        bn: "মাইক বোতাম চেপে ধরে বাংলায় বা হিন্দিতে শাড়ির কাপড়, বুনন ও দাম বলুন—কোনো টাইপিং লাগবে না!",
        hi: "माइक बटन दबाकर हिन्दी या बांग्ला में कपड़े, बुनाई और कीमत के बारे में बताएं—टाइप करने की जरूरत नहीं!",
      },
    },
    {
      id: "studio-generate",
      selector: '[data-tour="studio-generate"]',
      placement: "top",
      title: {
        en: "3. Generate 3-Language Catalog",
        bn: "৩. এআই দিয়ে ক্যাটালগ তৈরি করুন",
        hi: "3. AI से कैटलॉग तैयार करें",
      },
      description: {
        en: "Tap here and Gemini AI crafts your product title, story, and pricing in English, Bengali, and Hindi.",
        bn: "এখানে ট্যাপ করলে এআই আপনার ছবি ও কথা থেকে ইংরেজি, বাংলা ও হিন্দিতে সুন্দর বিবরণ তৈরি করে দেবে।",
        hi: "यहाँ टैप करते ही AI आपकी फोटो और आवाज़ से अंग्रेजी, बांग्ला और हिन्दी में कैटलॉग बना देगा।",
      },
    },
    {
      id: "studio-catalog-list",
      selector: '[data-tour="studio-catalog-list"]',
      placement: "top",
      title: {
        en: "Manage Price & Stock Anytime",
        bn: "দাম ও স্টক পরিবর্তন করুন",
        hi: "कीमत और स्टॉक अपडेट करें",
      },
      description: {
        en: "Update your selling price, toggle In-Stock / Sold Out, or adjust available quantity with one tap.",
        bn: "যেকোনো সময় শাড়ির দাম বদলান, স্টক বাড়ান-কমান বা হোয়াটসঅ্যাপে শেয়ার করুন।",
        hi: "कभी भी कीमत बदलें, स्टॉक की संख्या अपडेट करें या सीधे व्हाट्सएप पर शेयर करें।",
      },
    },
    {
      id: "studio-insights-grid",
      selector: '[data-tour="studio-insights-grid"]',
      placement: "bottom",
      title: {
        en: "Track Global Views & Tips",
        bn: "দর্শক ও সরাসরি অনুদান দেখুন",
        hi: "दुनिया भर के व्यूज़ और टिप्स देखें",
      },
      description: {
        en: "See how many patrons visited your storefront worldwide and track your UPI and PayPal tips.",
        bn: "বিশ্বের কত দেশ থেকে ক্রেতারা আপনার দোকান দেখছেন এবং UPI ও PayPal অনুদান কত এসেছে তা দেখুন।",
        hi: "देखें कि कितने देशों से खरीदार आपकी दुकान देख रहे हैं और UPI व PayPal से कितनी टिप मिली है।",
      },
    },
  ],

  profile: [
    {
      id: "language-toggle",
      selector: '[data-tour="language-toggle"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "Preferred Language",
        bn: "আপনার পছন্দের ভাষা",
        hi: "आपकी पसंदीदा भाषा",
      },
      description: {
        en: "Switch your interface and craft story translations between English, বাংলা, and हिन्दी.",
        bn: "এখান থেকে পুরো অ্যাপ এবং শাড়ির বিবরণের ভাষা পরিবর্তন করুন।",
        hi: "यहाँ से पूरे ऐप और साड़ियों के विवरण की भाषा बदलें।",
      },
    },
    {
      id: "profile-identity",
      selector: '[data-tour="profile-identity"]',
      placement: "bottom",
      title: {
        en: "Photo & Display Name",
        bn: "প্রোফাইল ছবি ও নাম",
        hi: "प्रोफ़ाइल फ़ोटो और नाम",
      },
      description: {
        en: "Tap the camera icon to upload your profile picture and update your display name.",
        bn: "ক্যামেরা আইকনে ট্যাপ করে আপনার ছবি আপলোড করুন এবং নাম পরিবর্তন করুন।",
        hi: "कैमरा आइकन पर टैप करके अपनी फ़ोटो अपलोड करें और अपना नाम बदलें।",
      },
    },
    {
      id: "profile-preferences",
      selector: '[data-tour="profile-preferences"]',
      placement: "top",
      title: {
        en: "Currency & Global Settings",
        bn: "মুদ্রা ও গ্লোবাল সেটিংস",
        hi: "मुद्रा और ग्लोबल सेटिंग्स",
      },
      description: {
        en: "Choose whether to browse prices in Indian Rupees (₹) or US Dollars ($) across all storefronts.",
        bn: "সব দোকানে শাড়ির দাম টাকায় (₹) নাকি ডলারে ($) দেখতে চান তা এখান থেকে ঠিক করুন।",
        hi: "यहाँ से तय करें कि आप सभी दुकानों में कीमतें रुपये (₹) या डॉलर ($) में देखना चाहते हैं।",
      },
    },
  ],

  login: [
    {
      id: "language-toggle",
      selector: '[data-tour="language-toggle"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "Pick Your Language First",
        bn: "প্রথমে আপনার ভাষা বেছে নিন",
        hi: "पहले अपनी भाषा चुनें",
      },
      description: {
        en: "Select বাংলা, हिन्दी, or English so every sign-in step is clear.",
        bn: "বাংলা, हिन्दी বা English বেছে নিন যাতে সাইন-ইন করা সহজ হয়।",
        hi: "हिन्दी, বাংলা या English चुनें ताकि साइन-इन करना आसान हो।",
      },
    },
    {
      id: "login-role",
      selector: '[data-tour="login-role"]',
      placement: "bottom",
      title: {
        en: "Shopper or Artisan?",
        bn: "ক্রেতা নাকি কারিগর?",
        hi: "खरीदार या कारीगर?",
      },
      description: {
        en: "Choose 'I want to shop' to browse and buy, or 'I am an Artisan' to open your own loom studio.",
        bn: "শাড়ি কিনতে চাইলে ক্রেতা এবং নিজের দোকান খুলতে চাইলে কারিগর বেছে নিন।",
        hi: "खरीदारी के लिए ग्राहक चुनें या अपनी दुकान खोलने के लिए कारीगर विकल्प चुनें।",
      },
    },
    {
      id: "login-google",
      selector: '[data-tour="login-google"]',
      placement: "top",
      title: {
        en: "One-Tap Google Sign-In",
        bn: "এক ট্যাপে গুগল সাইন-ইন",
        hi: "एक टैप में Google साइन-इन",
      },
      description: {
        en: "No password to remember—sign in safely in seconds using your Google account.",
        bn: "কোনো পাসওয়ার্ড মনে রাখার দরকার নেই—আপনার গুগল অ্যাকাউন্ট দিয়ে নিরাপদে প্রবেশ করুন।",
        hi: "कोई पासवर्ड याद रखने की जरूरत नहीं—अपने Google खाते से सुरक्षित रूप से साइन इन करें।",
      },
    },
  ],
};
