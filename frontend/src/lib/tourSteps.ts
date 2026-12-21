import { Language } from "@/i18n/dictionaries";

export type TourRouteKey =
  | "shop"
  | "storefront"
  | "product"
  | "studio"
  | "studio-catalog"
  | "studio-branding"
  | "studio-insights"
  | "profile"
  | "login";

export interface TourStep {
  id: string;
  selector: string;
  fallbackSelector?: string;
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
  }
> = {
  en: {
    next: "Next",
    back: "Back",
    skip: "Skip",
    done: "Done",
  },
  bn: {
    next: "পরবর্তী",
    back: "পিছনে",
    skip: "বাদ দিন",
    done: "সম্পন্ন",
  },
  hi: {
    next: "आगे",
    back: "पीछे",
    skip: "छोड़ें",
    done: "पूर्ण",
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
        en: "1. Switch Language in Real Time",
        bn: "১. সাথে সাথে ভাষা পরিবর্তন করুন",
        hi: "1. तुरंत अपनी भाषा बदलें",
      },
      description: {
        en: "Tap EN, हिन्दी, or বাংলা right here. Every heading, button, product story, and this walkthrough updates live without reloading.",
        bn: "এখানে EN, বাংলা বা हिन्दी-তে ট্যাপ করুন। পুরো ওয়েবসাইট, শাড়ির গল্প এবং এই গাইড সাথে সাথে আপনার ভাষায় বদলে যাবে।",
        hi: "यहाँ EN, हिन्दी या বাংলা पर टैप करें। पूरी वेबसाइट, साड़ियों की कहानी और यह गाइड तुरंत आपकी भाषा में बदल जाएगी।",
      },
    },
    {
      id: "auth-entry",
      selector: '[data-tour="auth-entry"]',
      placement: "bottom",
      title: {
        en: "2. Sign In & Account Menu",
        bn: "২. সাইন ইন ও অ্যাকাউন্ট মেনু",
        hi: "2. साइन इन और अकाउंट मेन्यू",
      },
      description: {
        en: "New here? Tap Sign In for 1-tap Google login as a Shopper or Artisan. Once signed in, open your Profile or Studio right from here.",
        bn: "প্রথমবার এলে এখান থেকে এক ট্যাপে গুগল দিয়ে ক্রেতা বা কারিগর হিসেবে সাইন ইন করুন। লগ ইন থাকলে প্রোফাইল ও স্টুডিও পাবেন এখানেই।",
        hi: "नए हैं? यहाँ से 1-टैप Google लॉगिन करके खरीदार या कारीगर बनें। लॉगिन के बाद आपकी प्रोफ़ाइल और स्टूडियो यहीं से खुलेंगे।",
      },
    },
    {
      id: "voice-search",
      selector: '[data-tour="voice-search"]',
      placement: "bottom",
      title: {
        en: "3. Search Artisans by Voice or Craft",
        bn: "৩. কথা বলে বা লিখে তাঁতি খুঁজুন",
        hi: "3. बोलकर या लिखकर बुनकर खोजें",
      },
      description: {
        en: "Tap the mic and speak naturally (e.g. 'silk saree from Nadia') or type any weaver's name, district, or handloom weave.",
        bn: "মাইক বোতামে ট্যাপ করে নিজের ভাষায় বলুন অথবা তাঁতির নাম, জেলা বা শাড়ির ধরন লিখে মুহূর্তেই খুঁজে নিন।",
        hi: "माइक बटन दबाकर बोलें (जैसे 'नदिया की सिल्क साड़ी') या किसी बुनकर का नाम, जिला या बुनाई लिखकर खोजें।",
      },
    },
    {
      id: "sample-artisan",
      selector: '[data-tour="sample-artisan"]',
      fallbackSelector: '[data-tour="artisan-card"]',
      allowTargetClick: true,
      placement: "top",
      title: {
        en: "4. Try Sample Storefront: Tanmay Dey",
        bn: "৪. নমুনা দোকান দেখুন: তন্ময় দে (Tanmay Dey)",
        hi: "4. सैंपल स्टोर देखें: तन्मय डे (Tanmay Dey)",
      },
      description: {
        en: "Each card is a real weaver's boutique. Tap 'Tanmay Dey' right now (or press Next) to browse all live handloom listings inside his store.",
        bn: "প্রতিটি কার্ড এক একজন আসল তাঁতির দোকান। এখনই 'Tanmay Dey'-এর উপর ক্লিক করে তাঁর সব শাড়ি ও লাইভ দাম দেখুন।",
        hi: "हर कार्ड एक असली बुनकर की दुकान है। अभी 'Tanmay Dey' पर क्लिक करें (या आगे दबाएं) और उनकी सभी साड़ियों की लिस्टिंग देखें।",
      },
    },
    {
      id: "studio-nav",
      selector: '[data-tour="studio-nav"]',
      placement: "top",
      title: {
        en: "5. Open Artisan Studio (For Weavers)",
        bn: "৫. কারিগর স্টুডিও (তাঁতিদের জন্য)",
        hi: "5. कारीगर स्टूडियो (बुनकरों के लिए)",
      },
      description: {
        en: "Weavers can tap here to open the AI Studio—snap photos, speak in Bengali or Hindi, set stock quantity, and publish globally.",
        bn: "আপনি তাঁতি হলে এখানে ট্যাপ করে স্টুডিও খুলুন—ছবি তুলে, নিজের ভাষায় কথা বলে ও স্টক দিয়ে পণ্য প্রকাশ করুন।",
        hi: "बुनकर यहाँ टैप करके AI स्टूडियो खोल सकते हैं—फोटो लें, अपनी भाषा में बोलें, स्टॉक सेट करें और दुनिया भर में बेचें।",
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
        en: "1. Live Storefront Translation",
        bn: "১. তাৎক্ষণিক দোকানের অনুবাদ",
        hi: "1. लाइव स्टोर अनुवाद",
      },
      description: {
        en: "Switch between English, বাংলা, and हिन्दी at any time—every product title and craft description translates in real time.",
        bn: "যেকোনো সময় English, বাংলা বা हिन्दी বেছে নিন—প্রতিটি শাড়ির নাম ও বিবরণ সাথে সাথেই আপনার ভাষায় দেখাবে।",
        hi: "कभी भी English, हिन्दी या বাংলা चुनें—हर साड़ी का नाम और विवरण तुरंत आपकी भाषा में बदल जाएगा।",
      },
    },
    {
      id: "storefront-checkout-mode",
      selector: '[data-tour="storefront-checkout-mode"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "2. India (UPI ₹) vs. Global Export (USD)",
        bn: "২. ভারত (UPI ₹) বনাম বিদেশ (USD)",
        hi: "2. भारत (UPI ₹) बनाम वैश्विक निर्यात (USD)",
      },
      description: {
        en: "Toggle Domestic for 0%-fee Indian UPI QR & WhatsApp ordering, or Global Export to view USD prices with PayPal checkout.",
        bn: "ভারতের মধ্যে ০% কমিশনে UPI ও হোয়াটসঅ্যাপে কিনতে Domestic, আর বিদেশ থেকে ডলারে PayPal-এ কিনতে Export বেছে নিন।",
        hi: "भारत में 0% शुल्क के साथ UPI QR और व्हाट्सएप ऑर्डर के लिए Domestic, या विदेश से PayPal भुगतान के लिए Export चुनें।",
      },
    },
    {
      id: "heritage-grid",
      selector: '[data-tour="heritage-grid"]',
      placement: "top",
      title: {
        en: "3. Browse All Weaver Listings",
        bn: "৩. তাঁতির সমস্ত তালিকা দেখুন",
        hi: "3. बुनकर की सभी लिस्टिंग देखें",
      },
      description: {
        en: "Every card shows live price, stock availability, and custom weaving days if an item is currently sold out.",
        bn: "এখানে প্রতিটি পণ্যের লাইভ দাম, স্টক আছে কিনা এবং স্টক না থাকলে বুনতে কত দিন লাগবে তা দেখতে পাবেন।",
        hi: "यहाँ हर साड़ी की लाइव कीमत, स्टॉक की स्थिति और आउट ऑफ स्टॉक होने पर बुनाई में लगने वाले दिन दिखते हैं।",
      },
    },
    {
      id: "first-product-card",
      selector: '[data-tour="first-product-card"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "4. Open Any Product for Full Details",
        bn: "৪. বিস্তারিত দেখতে যেকোনো পণ্য খুলুন",
        hi: "4. पूरी जानकारी के लिए कोई भी उत्पाद खोलें",
      },
      description: {
        en: "Tap this product photo (or press Next) to inspect close-up weave angles, full craft notes, and deep-link sharing.",
        bn: "এই ছবিতে ট্যাপ করলে শাড়ির বড় ছবি, বুননের বিস্তারিত গল্প এবং সরাসরি শেয়ার করার লিংক পাবেন।",
        hi: "साड़ी की बड़ी तस्वीरें, बुनाई की पूरी कहानी और शेयर लिंक देखने के लिए इस फ़ोटो पर टैप करें।",
      },
    },
    {
      id: "product-actions",
      selector: '[data-tour="product-actions"]',
      placement: "top",
      title: {
        en: "5. Direct WhatsApp & Zero-Fee Payment",
        bn: "৫. সরাসরি হোয়াটসঅ্যাপ ও পেমেন্ট",
        hi: "5. सीधा व्हाट्सएप और 0% शुल्क भुगतान",
      },
      description: {
        en: "Buy directly on WhatsApp or pay via Instant UPI / PayPal—100% of your payment goes straight to the weaver.",
        bn: "হোয়াটসঅ্যাপে কথা বলুন অথবা Instant UPI / PayPal দিয়ে কিনুন—পুরো টাকা সরাসরি তাঁতির কাছেই পৌঁছায়।",
        hi: "सीधे व्हाट्सएप पर ऑर्डर करें या Instant UPI / PayPal से भुगतान करें—100% राशि सीधे बुनकर के पास जाती है।",
      },
    },
  ],

  product: [
    {
      id: "product-gallery",
      selector: '[data-tour="product-gallery"]',
      placement: "bottom",
      title: {
        en: "1. Multi-Angle Saree Gallery",
        bn: "১. শাড়ির সব দিকের ছবি",
        hi: "1. साड़ी की हर एंगल से गैलरी",
      },
      description: {
        en: "Tap the thumbnails below the photo to inspect the saree's body, zari border, and pallu craftsmanship up close.",
        bn: "ছবির নিচের ছোট থাম্বনেইলগুলোতে ট্যাপ করে শাড়ির পাড়, আঁচল ও বুননের সূক্ষ্ম কাজ কাছ থেকে দেখুন।",
        hi: "फ़ोटो के नीचे दिए थंबनेल पर टैप करके साड़ी के बॉर्डर, पल्लू और बारीक बुनाई को करीब से देखें।",
      },
    },
    {
      id: "product-audio",
      selector: '[data-tour="product-audio"]',
      placement: "top",
      title: {
        en: "2. Hear the Weaver's Own Voice",
        bn: "২. তাঁতির নিজের কণ্ঠে গল্প শুনুন",
        hi: "2. बुनकर की अपनी आवाज़ सुनें",
      },
      description: {
        en: "Press Play to listen to the artisan describe the thread, dye, and weaving heritage in their native voice.",
        bn: "তাঁতি নিজের মুখে শাড়িটির সুতো, রঙ ও ঐতিহ্য সম্পর্কে কী বলছেন তা শুনতে প্লে বোতামে ট্যাপ করুন।",
        hi: "कारीगर अपनी आवाज़ में धागे, रंग और बुनाई की परंपरा के बारे में क्या बता रहे हैं, सुनने के लिए प्ले दबाएं।",
      },
    },
    {
      id: "product-authenticity",
      selector: '[data-tour="product-authenticity"]',
      placement: "bottom",
      title: {
        en: "3. Verified Cluster Provenance",
        bn: "৩. যাচাইকৃত তাঁত অঞ্চলের প্রমাণ",
        hi: "3. सत्यापित बुनकर क्षेत्र की पहचान",
      },
      description: {
        en: "Shows the authentic weaving district and export readiness so you know the textile comes straight from the loom.",
        bn: "এটি দেখায় শাড়িটি কোন ঐতিহ্যবাহী তাঁত অঞ্চল থেকে এসেছে—একদম সরাসরি তাঁত থেকে কেনার নিশ্চয়তা।",
        hi: "यह बताता है कि साड़ी किस पारंपरिक बुनकर जिले से है—ताकि आपको सीधे करघे से शुद्ध हस्तशिल्प मिले।",
      },
    },
    {
      id: "product-actions",
      selector: '[data-tour="product-actions"]',
      placement: "top",
      title: {
        en: "4. Order, Tip, or Custom Request",
        bn: "৪. অর্ডার, টিপ বা কাস্টম অনুরোধ",
        hi: "4. ऑर्डर, टिप या कस्टम अनुरोध",
      },
      description: {
        en: "Pay instantly via UPI or PayPal, request a custom weave on WhatsApp if sold out, or send a direct patronage tip.",
        bn: "UPI বা PayPal দিয়ে কিনুন, স্টক শেষ হলে হোয়াটসঅ্যাপে কাস্টম অর্ডার দিন, অথবা তাঁতিকে সরাসরি টিপ পাঠান।",
        hi: "UPI या PayPal से तुरंत खरीदें, स्टॉक खत्म होने पर व्हाट्सएप से कस्टम ऑर्डर करें, या बुनकर को सीधी टिप भेजें।",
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
        en: "1. Choose Your Studio Language",
        bn: "১. আপনার স্টুডিওর ভাষা বেছে নিন",
        hi: "1. अपने स्टूडियो की भाषा चुनें",
      },
      description: {
        en: "Tap here to switch every button and label in Artisan Studio to বাংলা, हिन्दी, or English.",
        bn: "এখানে ট্যাপ করে পুরো কারিগর স্টুডিও বাংলা, हिन्दी বা English-এ ব্যবহার করুন।",
        hi: "यहाँ टैप करके पूरे कारीगर स्टूडियो को हिन्दी, বাংলা या English में बदलें।",
      },
    },
    {
      id: "studio-tabs",
      selector: '[data-tour="studio-tabs"]',
      placement: "bottom",
      title: {
        en: "2. Four Studio Workspaces",
        bn: "২. স্টুডিওর ৪টি সহজ বিভাগ",
        hi: "2. स्टूडियो के 4 आसान सेक्शन",
      },
      description: {
        en: "Add Craft creates new listings, My Catalog edits prices & stock, Branding sets your photo/UPI/QR, and Insights tracks views & tips.",
        bn: "নতুন শাড়ি যোগ করুন, আমার ক্যাটালগে দাম ও স্টক বদলান, প্রোফাইল ও ব্র্যান্ডিংয়ে ছবি/UPI দিন এবং ইনসাইটসে বিক্রি দেখুন।",
        hi: "नया उत्पाद जोड़ें, कैटलॉग में कीमत व स्टॉक बदलें, ब्रांडिंग में फ़ोटो/UPI/QR लगाएं और इनसाइट्स में व्यूज़ व टिप्स देखें।",
      },
    },
    {
      id: "studio-photos",
      selector: '[data-tour="studio-photos"]',
      placement: "bottom",
      title: {
        en: "3. Add Up to 8 Product Photos",
        bn: "৩. শাড়ির ৮টি পর্যন্ত ছবি দিন",
        hi: "3. उत्पाद की 8 फ़ोटो तक जोड़ें",
      },
      description: {
        en: "Tap to select or snap photos of the full saree, border, and pallu. The first photo becomes your storefront cover.",
        bn: "এখানে ট্যাপ করে পুরো শাড়ি, পাড় ও আঁচলের পরিষ্কার ছবি তুলুন বা আপলোড করুন। প্রথম ছবিটি কভার হবে।",
        hi: "यहाँ टैप करके पूरी साड़ी, बॉर्डर और पल्लू की साफ फ़ोटो लें या अपलोड करें। पहली फ़ोटो मुख्य कवर बनेगी।",
      },
    },
    {
      id: "studio-voice-mic",
      selector: '[data-tour="studio-voice-mic"]',
      placement: "top",
      title: {
        en: "4. Hold Mic & Speak in Your Language",
        bn: "৪. মাইক চেপে ধরে নিজের ভাষায় বলুন",
        hi: "4. माइक दबाकर अपनी भाषा में बोलें",
      },
      description: {
        en: "Press and hold the mic, then naturally describe the fabric, weave, and price in Bengali or Hindi. Release when done—zero typing!",
        bn: "মাইক বোতাম চেপে ধরে বাংলায় বা হিন্দিতে শাড়ির কাপড়, বুনন ও দাম বলুন। বলা শেষ হলে ছেড়ে দিন—কোনো টাইপিং লাগবে না!",
        hi: "माइक बटन दबाकर हिन्दी या बांग्ला में कपड़े, बुनाई और कीमत के बारे में बोलें। पूरा होने पर छोड़ दें—कोई टाइपिंग नहीं!",
      },
    },
    {
      id: "studio-pricing-stock",
      selector: '[data-tour="studio-pricing-stock"]',
      placement: "top",
      title: {
        en: "5. Set Price, Stock Quantity & Weaving Days",
        bn: "৫. দাম, স্টক সংখ্যা ও বুননের সময় দিন",
        hi: "5. कीमत, स्टॉक संख्या और बुनाई के दिन तय करें",
      },
      description: {
        en: "Enter your selling price (or leave blank for AI valuation), set how many pieces are in stock, and add weaving days for custom orders.",
        bn: "আপনার বিক্রয়মূল্য লিখুন (খালি রাখলে এআই দাম ঠিক করবে), কয়টি পিস স্টকে আছে দিন এবং কাস্টম অর্ডারের দিন লিখুন।",
        hi: "अपनी कीमत लिखें (खाली छोड़ने पर AI अनुमान लगाएगा), उपलब्ध स्टॉक संख्या सेट करें और कस्टम ऑर्डर के दिन डालें।",
      },
    },
    {
      id: "studio-generate",
      selector: '[data-tour="studio-generate"]',
      placement: "top",
      title: {
        en: "6. Generate & Publish in 3 Languages",
        bn: "৬. ৩টি ভাষায় তৈরি করে প্রকাশ করুন",
        hi: "6. 3 भाषाओं में बनाएं और पब्लिश करें",
      },
      description: {
        en: "Tap here—Gemini AI builds your English, Bengali, and Hindi titles and descriptions automatically. Review and publish to your store!",
        bn: "এখানে ট্যাপ করলেই এআই আপনার ছবি ও কথা থেকে ইংরেজি, বাংলা ও হিন্দিতে ক্যাটালগ বানিয়ে দেবে।",
        hi: "यहाँ टैप करते ही AI आपकी फ़ोटो और आवाज़ से अंग्रेजी, बांग्ला और हिन्दी में कैटलॉग तैयार कर देगा!",
      },
    },
  ],

  "studio-catalog": [
    {
      id: "studio-catalog-list",
      selector: '[data-tour="studio-catalog-list"]',
      placement: "top",
      title: {
        en: "Manage Every Listing in Your Catalog",
        bn: "আপনার ক্যাটালগের সব পণ্য সামলান",
        hi: "अपने कैटलॉग की हर लिस्टिंग संभालें",
      },
      description: {
        en: "Edit any saree's ₹ price inline and tap Save, toggle In Stock / Sold Out, adjust quantity (- / +), or share straight to WhatsApp.",
        bn: "এখান থেকে যেকোনো শাড়ির দাম বদলে Save দিন, In Stock / Sold Out চালু-বন্ধ করুন, সংখ্যা (- / +) কমান-বাড়ান বা শেয়ার করুন।",
        hi: "यहाँ से किसी भी साड़ी की कीमत बदलकर Save करें, In Stock / Sold Out टॉगल करें, संख्या (- / +) बदलें या व्हाट्सएप पर शेयर करें।",
      },
    },
  ],

  "studio-branding": [
    {
      id: "studio-branding-uploaders",
      selector: '[data-tour="studio-branding-uploaders"]',
      placement: "top",
      title: {
        en: "Customize Profile, Banner & Payouts",
        bn: "প্রোফাইল ছবি, ব্যানার ও পেমেন্ট সেট করুন",
        hi: "प्रोफ़ाइल फ़ोटो, बैनर और पेमेंट सेट करें",
      },
      description: {
        en: "Upload your avatar, 16:9 cover banner, and real UPI Payment QR code, then add your UPI ID, WhatsApp, and PayPal email to receive direct payouts.",
        bn: "আপনার প্রোফাইল ছবি, ব্যানার ও আসল UPI QR কোড আপলোড করুন এবং সরাসরি টাকা পেতে UPI ID, WhatsApp ও PayPal ইমেইল দিন।",
        hi: "अपनी फ़ोटो, 16:9 बैनर और असली UPI QR कोड अपलोड करें, और सीधा भुगतान पाने के लिए UPI ID, WhatsApp और PayPal ईमेल जोड़ें।",
      },
    },
  ],

  "studio-insights": [
    {
      id: "studio-insights-grid",
      selector: '[data-tour="studio-insights-grid"]',
      placement: "bottom",
      title: {
        en: "Real-Time Store Impressions & Tips",
        bn: "দোকানের দর্শক ও অনুদানের হিসাব",
        hi: "लाइव स्टोर व्यूज़ और टिप्स",
      },
      description: {
        en: "Track how many buyers visited from India and abroad, and monitor your total UPI (₹) and PayPal ($) patronage tips.",
        bn: "দেশ ও বিদেশের কত ক্রেতা আপনার দোকান দেখেছেন এবং UPI (₹) ও PayPal ($) মাধ্যমে কত টিপ পেয়েছেন তা দেখুন।",
        hi: "देखें कि भारत और विदेश से कितने खरीदारों ने आपकी दुकान देखी और UPI (₹) व PayPal ($) से कितनी टिप मिली।",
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
        en: "1. Change Language Anywhere",
        bn: "১. ভাষা পরিবর্তন করুন",
        hi: "1. भाषा बदलें",
      },
      description: {
        en: "Switch between English, বাংলা, and हिन्दी to update all settings labels and craft stories instantly.",
        bn: "এখান থেকে পুরো প্রোফাইল ও শাড়ির বিবরণ আপনার পছন্দের ভাষায় দেখুন।",
        hi: "यहाँ से पूरी प्रोफ़ाइल और साड़ियों की कहानियां अपनी भाषा में देखें।",
      },
    },
    {
      id: "profile-identity",
      selector: '[data-tour="profile-identity"]',
      placement: "bottom",
      title: {
        en: "2. Profile Photo & Display Name",
        bn: "২. প্রোফাইল ছবি ও নাম",
        hi: "2. प्रोफ़ाइल फ़ोटो और नाम",
      },
      description: {
        en: "Tap the camera badge to upload a new profile picture, and update your Display Name used across orders and artisan interactions.",
        bn: "ক্যামেরা আইকনে ট্যাপ করে প্রোফাইল ছবি বদলান এবং আপনার নাম লিখে Save করুন।",
        hi: "कैमरा आइकन पर टैप करके प्रोफ़ाइल फ़ोटो बदलें और अपना नाम अपडेट करें।",
      },
    },
    {
      id: "profile-preferences",
      selector: '[data-tour="profile-preferences"]',
      placement: "top",
      title: {
        en: "3. Currency & Default Language",
        bn: "৩. মুদ্রা ও পছন্দের ভাষা",
        hi: "3. मुद्रा और डिफ़ॉल्ट भाषा",
      },
      description: {
        en: "Set whether prices across all weaver storefronts appear in Indian Rupees (₹) or US Dollars ($), plus your default reading language.",
        bn: "সব দোকানে দাম টাকায় (₹) নাকি ডলারে ($) দেখাবে এবং আপনার ডিফল্ট ভাষা এখান থেকে সেট করুন।",
        hi: "तय करें कि सभी दुकानों में कीमतें रुपये (₹) या डॉलर ($) में दिखें, और अपनी डिफ़ॉल्ट भाषा चुनें।",
      },
    },
    {
      id: "profile-wishlist",
      selector: '[data-tour="profile-wishlist"]',
      placement: "top",
      title: {
        en: "4. Saved Handloom Creations",
        bn: "৪. সংরক্ষিত পছন্দের শাড়ি",
        hi: "4. सहेजे गए हथकरघा उत्पाद",
      },
      description: {
        en: "Quickly jump back to handloom pieces you've bookmarked, with live prices in your selected currency.",
        bn: "আপনার পছন্দ করে রাখা শাড়িগুলো এখান থেকে সহজেই আবার দেখতে পারবেন।",
        hi: "आपके द्वारा सहेजी गई साड़ियाँ यहाँ आपकी चुनी हुई मुद्रा में दिखेंगी।",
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
        en: "1. Pick Your Language First",
        bn: "১. প্রথমে ভাষা বেছে নিন",
        hi: "1. पहले अपनी भाषा चुनें",
      },
      description: {
        en: "Switch to বাংলা, हिन्दी, or English so every sign-in option is clear in your native language.",
        bn: "সাইন ইন শুরু করার আগে এখান থেকে বাংলা, हिन्दी বা English বেছে নিন।",
        hi: "साइन इन करने से पहले यहाँ से हिन्दी, বাংলা या English चुनें।",
      },
    },
    {
      id: "login-role",
      selector: '[data-tour="login-role"]',
      allowTargetClick: true,
      placement: "bottom",
      title: {
        en: "2. Choose Buyer or Artisan",
        bn: "২. ক্রেতা নাকি কারিগর বেছে নিন",
        hi: "2. खरीदार या कारीगर चुनें",
      },
      description: {
        en: "Select 'I want to shop' to browse and order handlooms, or 'I am an artisan' to unlock your voice-first AI Studio.",
        bn: "শাড়ি কিনতে চাইলে ক্রেতা, আর নিজের দোকান ও এআই স্টুডিও খুলতে চাইলে কারিগর বেছে নিন।",
        hi: "साड़ियाँ खरीदने के लिए ग्राहक चुनें, या अपना AI स्टूडियो और दुकान खोलने के लिए कारीगर चुनें।",
      },
    },
    {
      id: "login-google",
      selector: '[data-tour="login-google"]',
      placement: "top",
      title: {
        en: "3. One-Tap Google Sign-In",
        bn: "৩. এক ট্যাপে গুগল সাইন-ইন",
        hi: "3. एक टैप में Google साइन-इन",
      },
      description: {
        en: "Tap here to sign in securely with Google—no new passwords needed.",
        bn: "কোনো পাসওয়ার্ড ছাড়াই আপনার গুগল অ্যাকাউন্ট দিয়ে নিরাপদে প্রবেশ করুন।",
        hi: "बिना किसी नए पासवर्ड के अपने Google खाते से सुरक्षित रूप से साइन इन करें।",
      },
    },
  ],
};
