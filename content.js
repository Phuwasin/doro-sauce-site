/*
  ============================================================
  ALL TEXT FOR THE DORO SAUCE PROTOTYPE LIVES IN THIS FILE.
  サイトの文章はすべてこのファイルにあります。
  ============================================================

  How to edit:
  - Change only the text between the quotes "like this".
  - Keep the commas and brackets as they are.
  - "en" = English, "ja" = 日本語, "th" = ภาษาไทย. Change all when you change one.
  - Thai is not translated yet: every "TODO(th): ..." text still needs Thai.

  Anything marked TBC / 要確認 is a placeholder to confirm with Oliver Sauce.
*/

window.DORO_CONTENT = {
  // Site switches. showThai: true shows the ไทย language button (the "th" text below).
  settings: {
    showThai: false
  },

  en: {
    proto: "PROTOTYPE – not a working site / プロトタイプ（実際には使えません）",
    langLabel: "Language",
    navLabel: "Page sections",
    brandSub: "KOBE · SINCE 1923",
    nav: [
      { href: "#about", label: "About" },
      { href: "#doro", label: "Doro Sauce" },
      { href: "#ingredients", label: "Ingredients" },
      { href: "#pairing", label: "Food pairing" },
      { href: "#videos", label: "Videos" },
      { href: "#reviews", label: "Reviews" },
      { href: "#buy", label: "Where to buy" }
    ],

    hero: {
      eyebrow: "From Kobe, Japan · Oliver Sauce",
      title: "Doro Sauce",
      tagline: "The thick, spicy, long-aged sauce from the bottom of the tank.",
      lead: "A few drops add deep umami and a gentle kick to meat, noodles, burgers and more. Here is what it is, what is in it, and how to enjoy it.",
      ctaBuy: "Where to buy",
      ctaLearn: "What is Doro Sauce?",
      fact1: "Made in Kobe since 1923",
      fact2: "Long-aged",
      fact3: "Thick & spicy",
      photo: "Photo: Doro Sauce bottle",
      img: "images/bottle-regular.svg",
      alt: "Illustration of a Doro Sauce bottle"
    },

    about: {
      kicker: "オリバーソースについて",
      title: "A Kobe sauce maker for over 100 years",
      lead: "Oliver Sauce has made sauces in Kobe since 1923. Kobe is a port city with a long history of Western-style food, and sauce is part of everyday cooking here.",
      timeline: [
        { year: "1923", title: "Founded in Kobe", text: "The company starts making sauce in Kobe." },
        { year: "1948", title: "Japan's first tonkatsu sauce", text: "Oliver Sauce creates a thick sauce for tonkatsu (breaded pork cutlet), the first of its kind in Japan." },
        { year: "1968", title: "Okonomiyaki sauce for homes", text: "A home-use okonomiyaki sauce follows, and the company makes richer, thicker sauces." },
        { year: "1993", title: "Doro Sauce goes on sale", text: "The thick sediment from the sauce tanks was first given to restaurant customers. It became popular for its strong umami and spice, and Doro Sauce for homes went on sale in 1993." },
        { year: "Today", title: "From Kobe to the world", text: "Loved mainly in the Kansai area. In 2025 single-use 8 g packets were added, and October 6 is \"Doro Sauce Day\"." }
      ],
      photo: "Photo: Oliver Sauce factory in Kobe",
      img: "",
      alt: "The Oliver Sauce factory building"
    },

    what: {
      kicker: "どろソースとは？",
      title: "What is Doro Sauce?",
      officialLink: "Official Doro Sauce page (Japanese)",
      officialUrl: "https://www.oliversauce.com/doro/",
      nameTitle: "The name: “doro” means “mud”",
      nameRomaji: "doro = mud",
      steps: [
        { n: "1", title: "Collect the ingredients", text: "Vegetables, fruits and spices are gathered and put into the cooking vats." },
        { n: "2", title: "Heat and stir", text: "Everything is heated while it is stirred." },
        { n: "3", title: "Let it settle", text: "The sauce rests in large outdoor tanks, and a thick sediment sinks to the bottom." },
        { n: "4", title: "The sediment becomes Doro", text: "The top part becomes Worcestershire sauce. The sediment (\"doro\") at the bottom is aged for a long time." },
        { n: "5", title: "Adjust the taste", text: "The flavor is adjusted so every bottle tastes the same." }
      ],
      processImg: "images/tank-doro.svg",
      processAlt: "Inside the aging tank: Worcestershire sauce on top, the thick doro sediment at the bottom",
      processCaption: "Inside the tank: the sediment at the bottom becomes Doro (illustration made for this prototype)",
      featuresTitle: "Three key features",
      featThick: "Thick texture",
      featThickText: "It clings to food instead of running off.",
      featAged: "Long-aged",
      featAgedText: "Time in the tank gives a deep, rounded flavor.",
      featSpicy: "Spicy & rich umami",
      featSpicyText: "A peppery kick with strong savory depth.",
      tasteTitle: "Rating on Sekai no Hitosaji",
      // Real data from Sekai no Hitosaji ("Doro sauce" entry), checked 15 Dec 2026.
      rating: 4.5,
      reviewCount: 2,
      ratingOutOf: "out of 5",
      reviewCountLabel: "reviews",
      // Taste radar (scale 0–5), approximate values read from the Sekai no Hitosaji
      // "average taste graph" (2 reviews, 15 Dec 2026). Same 7 axes as that site; it has no spicy axis.
      taste: [
        { label: "Sweetness", score: 2 },
        { label: "Sourness", score: 2 },
        { label: "Bitterness", score: 0.5 },
        { label: "Umami", score: 4 },
        { label: "Saltiness", score: 2 },
        { label: "Richness", score: 2 },
        { label: "Aroma", score: 2 }
      ],
      tasteNote: "Approximate values read from the Sekai no Hitosaji average taste graph, based on 2 reviews (as of Dec 15, 2026).",
      tasteBtn: "See real taste ratings on Sekai no Hitosaji",
      tasteUrl: "https://www.oliversauce.com/sekai-hitosaji",
      compareTitle: "If you know…, you'll like Doro Sauce",
      draftLabel: "Draft",
      ifKnow: "If you know",
      ifKnowAfter: "",
      compare: [
        { know: "Worcestershire sauce", text: "Think of a thicker, spicier, more concentrated cousin." },
        { know: "BBQ sauce", text: "Similar depth and fruitiness, but less sweet and more spicy." },
        { know: "Steak sauce", text: "Tangy and savory like steak sauce, with a stronger peppery finish." },
        { know: "Tonkatsu sauce", text: "Same family, but darker and spicier. A little goes a long way." }
      ],
      variantsTitle: "Three kinds",
      variants: [
        { name: "Doro Sauce (Regular)", sub: "どろソース", img: "images/bottle-regular.svg", text: "A spicy all-purpose seasoning with sharp heat and rich umami. Add a little to other sauces, or use it as a hidden flavor in curry.", best: "Best for: everyday cooking, curry, fried food" },
        { name: "Doro Sauce 5x Spicy", sub: "辛さ5倍どろソース", img: "images/bottle-5x-spicy.svg", text: "About 5 times the spicy components of regular Doro, with a grainy texture like the company's early sauces. For people who want more heat.", best: "Best for: heat lovers. Try a small amount first." },
        { name: "Mala Doro Sauce", sub: "麻辣どろソース", img: "images/bottle-mala.svg", text: "Numbing heat from Sichuan pepper, with a tingling spiciness and umami.", best: "Best for: okonomiyaki, yakisoba, mapo tofu and other Chinese dishes" }
      ],
      variantNote: "Product descriptions are based on Oliver Sauce's official product information.",
    },

    ingredients: {
      kicker: "原材料と安全性",
      title: "Ingredients & safety",
      lead: "Fruits, vegetables, spices and vinegar are aged together. Main ingredients:",
      items: [
        { name: "Tomato", note: "Vegetable" },
        { name: "Onion", note: "Vegetable" },
        { name: "Apple", note: "Fruit" },
        { name: "Spices", note: "Heat & aroma" },
        { name: "Vinegar", note: "Tang" },
        { name: "Sugar & salt", note: "Taste" }
      ],
      fullListNote: "Full list (Doro Sauce 360 g, as shown by a retailer): vegetables and fruits (tomato, onion, apple, others), sugar, brewed vinegar, salt, protein hydrolysate, spices, yeast extract, thickener (modified starch, tamarind), caramel color, seasoning (amino acids). Salt: 7.1 g per 100 g, so a little goes a long way.",
      allergenTitle: "Allergens & dietary info",
      allergens: [
        { name: "Wheat", status: "Contains" },
        { name: "Soy", status: "Contains" },
        { name: "Apple", status: "Contains" },
        { name: "Halal", status: "Not confirmed – ask Oliver Sauce" },
        { name: "Vegetarian", status: "Not confirmed – ask Oliver Sauce" }
      ],
      tbc: "To be confirmed with Oliver Sauce",
      labelNote: "Always check the package label.",
      labelSub: "This page is a prototype. Allergen and dietary information here is not final.",
      langNote: "Planned languages for this info: English, 日本語, ภาษาไทย (Thai, later)."
    },

    pairing: {
      kicker: "料理との相性",
      title: "What to eat it with",
      classicsTitle: "Japanese favorites",
      classics: [
        { name: "Tonkatsu", tip: "Pour on top" },
        { name: "Okonomiyaki", tip: "Brush on, with mayo" },
        { name: "Curry", tip: "One spoonful as a hidden flavor" },
        { name: "BBQ / yakiniku", tip: "Use as a dip" },
        { name: "Grilled meat", tip: "A finishing sauce" }
      ],
      curryImg: "https://images.unsplash.com/photo-1679279726946-a158b8bcaa23?auto=format&fit=crop&w=800&q=75",
      curryAlt: "Japanese katsu curry with rice",
      curryCaption: "Official tip: one spoonful as a hidden flavor in curry.",
      worldTitle: "Dishes from around the world",
      photoWord: "Photo:",
      world: [
        { name: "Okonomiyaki", country: "Japan", img: "https://images.unsplash.com/photo-1648221825803-4e02a95bf062?auto=format&fit=crop&w=800&q=75", tip: "The classic: brush on with mayo." },
        { name: "Moo ping (grilled pork)", country: "Thailand", img: "https://images.unsplash.com/photo-1641638148267-6b157a285fd3?auto=format&fit=crop&w=800&q=75", tip: "Brush on as a glaze while grilling." },
        { name: "Korean fried chicken", country: "South Korea", img: "https://images.unsplash.com/photo-1795607799315-22a260f1757a?auto=format&fit=crop&w=800&q=75", tip: "Mix Doro with honey for a sweet-spicy glaze." },
        { name: "BBQ ribs", country: "USA", img: "https://images.unsplash.com/photo-1679711246825-1f2bd51b16d0?auto=format&fit=crop&w=800&q=75", tip: "Brush on in the last minutes of grilling." },
        { name: "Tacos al pastor", country: "Mexico", img: "https://images.unsplash.com/photo-1568257450982-f9c3c8967b94?auto=format&fit=crop&w=800&q=75", tip: "A dash on the meat filling." },
        { name: "Fish & chips", country: "UK", img: "https://images.unsplash.com/photo-1611599538235-128e54f1250f?auto=format&fit=crop&w=800&q=75", tip: "Like malt vinegar, but thicker and spicier." },
        { name: "Patatas bravas", country: "Spain", img: "https://images.unsplash.com/photo-1565599837634-134bc3aadce8?auto=format&fit=crop&w=800&q=75", tip: "Mix with the tomato sauce for extra depth." },
        { name: "Samosa", country: "India", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=75", tip: "Try it as a dip next to chutney." }
      ],
      worldNote: "Pairing tips are suggestions from our team (sample content).",
      recipesTitle: "3-ingredient recipes",
      sampleLabel: "Sample content",
      ingredientsLabel: "Ingredients",
      stepsLabel: "Steps",
      recipes: [
        {
          title: "Doro fried-egg rice",
          time: "5 min",
          ingredients: ["Rice (1 bowl)", "Egg (1)", "Doro Sauce (1 tsp)"],
          steps: ["Fry the egg, sunny side up.", "Put it on hot rice.", "Drizzle Doro Sauce and enjoy."]
        },
        {
          title: "Pork & cabbage stir-fry",
          time: "10 min",
          ingredients: ["Sliced pork (150 g)", "Cabbage (1/8)", "Doro Sauce (1 tbsp)"],
          steps: ["Stir-fry the pork until cooked.", "Add the cabbage and cook 2 minutes.", "Add Doro Sauce and mix well."]
        },
        {
          title: "Easy sauce noodles",
          time: "12 min",
          ingredients: ["Yakisoba noodles (1 pack)", "Frozen mixed vegetables (1 cup)", "Doro Sauce (1–2 tbsp)"],
          steps: ["Loosen the noodles.", "Stir-fry them with the vegetables.", "Add Doro Sauce and toss."]
        }
      ],
      mixTitle: "Mix it: Doro + another sauce",
      ratioLabel: "Doro : other",
      goodFor: "Good for",
      mix: [
        { plus: "Mayo", ratio: "1 : 1", result: "Creamy & mild", use: "Okonomiyaki, fries, sandwiches" },
        { plus: "Ketchup", ratio: "1 : 2", result: "Sweet & tangy", use: "Burgers, hot dogs, omelet rice" },
        { plus: "Honey", ratio: "2 : 1", result: "Milder taste for kids", use: "Grilled chicken, meatballs" },
        { plus: "Butter", ratio: "1 tbsp + 10 g", result: "Rich & glossy", use: "Steak, sautéed mushrooms" }
      ],
      mixNote: "Sample ratios. Adjust to taste."
    },

    videos: {
      kicker: "ショート動画",
      title: "Short videos",
      lead: "Quick vertical videos, made for phones.",
      phLabel: "Video placeholder (9:16)",
      items: [
        { title: "How to use Doro Sauce in 30 seconds", length: "0:30" },
        { title: "Doro Sauce burger with 3 ingredients", length: "0:45" },
        { title: "Regular vs 5x Spicy: taste test", length: "0:40" },
        { title: "Inside the Kobe factory: tanks & aging", length: "1:00" }
      ]
    },

    reviews: {
      kicker: "みんなの声",
      title: "What people say",
      sampleLabel: "Sample reviews – not real customers",
      dishLabel: "Used with",
      outOf: "out of 5",
      items: [
        { name: "Emma", country: "United States", code: "US", rating: 5, dish: "Burger", comment: "I mixed it with mayo for my burger. Rich, a little smoky, and not too sweet." },
        { name: "Narin", country: "Thailand", code: "TH", rating: 4, dish: "Fried rice", comment: "A little on fried rice gives great depth. The 5x Spicy is perfect for me." },
        { name: "Lukas", country: "Germany", code: "DE", rating: 4, dish: "Sausages", comment: "Like a thick Worcestershire with more kick. Great with bratwurst." },
        { name: "Ana", country: "Brazil", code: "BR", rating: 5, dish: "Steak", comment: "Just a few drops on steak. My whole family liked it." }
      ],
      moreBtn: "See more reviews on Sekai no Hitosaji",
      moreUrl: "https://www.oliversauce.com/sekai-hitosaji"
    },

    buy: {
      kicker: "購入方法",
      title: "Where to buy",
      shopTitle: "Official online shop",
      shopText: "Buy directly from Oliver Sauce. Single-use 8 g packets (18 per box) are also sold there – good if a bottle is too big to finish.",
      shopBtn: "Open the official shop",
      shippingNote: "Overseas shipping: to be confirmed.",
      finderTitle: "Find a store near you",
      finderLabel: "City or area",
      finderPlaceholder: "e.g. Kobe, Osaka, Bangkok",
      finderBtn: "Search",
      finderMsg: "Search does not work in this prototype. Showing sample stores.",
      sampleList: "Sample list",
      stores: [
        { name: "Sample Supermarket A", area: "Kobe, Hyogo", type: "Supermarket" },
        { name: "Sample Gift Shop B", area: "Kobe, Hyogo", type: "Souvenir shop" },
        { name: "Sample Airport Shop C", area: "Osaka (Kansai Airport)", type: "Airport shop" },
        { name: "Sample Asian Grocery D", area: "Bangkok, Thailand", type: "Overseas (TBC)" }
      ],
      eventTitle: "Tasting event",
      eventSample: "Sample event data",
      eventDate: "Sat, 20 March 2027 · 11:00–15:00",
      eventPlace: "Kobe (venue TBC)",
      eventCall: "Join with your family!",
      eventText: "Try Regular and 5x Spicy, plus a honey mix for kids."
    },

    footer: {
      line1: "Doro Sauce prototype · CEP @ Shibaura Institute of Technology × Oliver Sauce",
      line2: "Student project. Not the official Oliver Sauce website. Food photos are free photos from Unsplash; bottle and tank pictures are illustrations made for this prototype. Videos, reviews and store data are placeholders.",
      creditsTitle: "Photo credits",
      creditsNote: "Food photos are free to use under the Unsplash License.",
      credits: [
        { what: "Katsu curry", by: "Photo by Xavier Chng on Unsplash", url: "https://unsplash.com/photos/hEeA50ZHo4o" },
        { what: "Okonomiyaki", by: "Photo by Roméo A. on Unsplash", url: "https://unsplash.com/photos/LcIqgBlYxGU" },
        { what: "Moo ping (grilled pork)", by: "Photo by Norbert Braun on Unsplash", url: "https://unsplash.com/photos/q4_znLwtjRE" },
        { what: "Korean fried chicken", by: "Photo by Haberdoedas on Unsplash", url: "https://unsplash.com/photos/CDlWkiLOLTA" },
        { what: "BBQ ribs", by: "Photo by Brian Wegman on Unsplash", url: "https://unsplash.com/photos/QtLYiB6P-KM" },
        { what: "Tacos al pastor", by: "Photo by Sara Adel on Unsplash", url: "https://unsplash.com/photos/6PTBm2t__8g" },
        { what: "Fish & chips", by: "Photo by Davey Gravy on Unsplash", url: "https://unsplash.com/photos/YpQGo0QTshE" },
        { what: "Patatas bravas", by: "Photo by Nacho Carretero Molero on Unsplash", url: "https://unsplash.com/photos/vzIgmhbEN9w" },
        { what: "Samosa", by: "Photo by kabir cheema on Unsplash", url: "https://unsplash.com/photos/8T9AVksyt7s" },
        { what: "Bottle and tank pictures", by: "Original illustrations made for this prototype", url: "", noUrl: true }
      ]
    }
  },

  ja: {
    proto: "PROTOTYPE – not a working site / プロトタイプ（実際には使えません）",
    langLabel: "言語",
    navLabel: "ページ内メニュー",
    brandSub: "神戸・1923年創業",
    nav: [
      { href: "#about", label: "オリバーについて" },
      { href: "#doro", label: "どろソースとは" },
      { href: "#ingredients", label: "原材料・安全" },
      { href: "#pairing", label: "料理との相性" },
      { href: "#videos", label: "動画" },
      { href: "#reviews", label: "レビュー" },
      { href: "#buy", label: "購入方法" }
    ],

    hero: {
      eyebrow: "神戸生まれ・オリバーソース",
      title: "どろソース",
      tagline: "タンクの底から生まれた、濃厚でスパイシーな熟成ソース。",
      lead: "肉料理や焼きそば、ハンバーガーに数滴。深いうま味とピリッとした辛さが加わります。どろソースの正体、原材料、楽しみ方をご紹介します。",
      ctaBuy: "購入方法を見る",
      ctaLearn: "どろソースとは？",
      fact1: "1923年創業・神戸",
      fact2: "長期熟成",
      fact3: "濃厚でスパイシー",
      photo: "写真：どろソースのボトル",
      img: "images/bottle-regular.svg",
      alt: "どろソースのボトルのイラスト"
    },

    about: {
      kicker: "ABOUT OLIVER SAUCE",
      title: "神戸で100年以上のソースづくり",
      lead: "オリバーソースは1923年から神戸でソースをつくり続けています。神戸は古くから洋食文化が根づく港町で、ソースは毎日の料理に欠かせない存在です。",
      timeline: [
        { year: "1923", title: "神戸で創業", text: "神戸でソースづくりを始めます。" },
        { year: "1948", title: "日本初のとんかつソース", text: "とんかつに合う濃厚なソースを開発。日本で初めてのとんかつソースです。" },
        { year: "1968", title: "家庭用お好み焼きソース", text: "家庭用お好み焼きソースを発売し、より濃厚なソースづくりへ。" },
        { year: "1993", title: "どろソース発売", text: "タンクの底にたまる濃い沈殿物は、最初は取引先の飲食店に配られていました。旨味と辛さが評判になり、1993年に家庭用どろソースが発売されました。" },
        { year: "現在", title: "神戸から世界へ", text: "関西を中心に愛されています。2025年には1回使い切りの8g小袋も登場。10月6日は「どろソースの日」です。" }
      ],
      photo: "写真：神戸の工場",
      img: "",
      alt: "オリバーソースの工場"
    },

    what: {
      kicker: "WHAT IS DORO SAUCE?",
      title: "どろソースとは？",
      officialLink: "どろソース公式ページ（日本語）",
      officialUrl: "https://www.oliversauce.com/doro/",
      nameTitle: "名前の由来：「どろ」＝泥",
      nameRomaji: "doro = mud（泥）",
      steps: [
        { n: "1", title: "原料を集める", text: "原料となる野菜・果実・スパイスなどを集めて、釜に入れます。" },
        { n: "2", title: "かき混ぜながら加熱", text: "かき混ぜながら加熱します。" },
        { n: "3", title: "タンクで沈殿", text: "屋外の大きなタンクで寝かせ、濃い沈殿物を底に沈めます。" },
        { n: "4", title: "沈殿物が「どろ」に", text: "上の部分はウスターソースに。底にたまった沈殿物（どろ）を長期熟成させます。" },
        { n: "5", title: "味を整える", text: "味が均一になるように調整します。" }
      ],
      processImg: "images/tank-doro.svg",
      processAlt: "熟成タンクの中：上がウスターソース、底にたまる濃い沈殿物がどろ",
      processCaption: "タンクの中：底にたまる沈殿物が「どろ」になります（このプロトタイプ用のイラスト）",
      featuresTitle: "3つの特徴",
      featThick: "とろっと濃厚",
      featThickText: "料理によくからみ、流れ落ちにくい。",
      featAged: "長期熟成",
      featAgedText: "タンクでじっくり熟成し、深くまろやかな味に。",
      featSpicy: "スパイシーで濃いうま味",
      featSpicyText: "ピリッとした辛さと、しっかりしたうま味。",
      tasteTitle: "「世界のひとさじ」での評価",
      // Real data from Sekai no Hitosaji ("Doro sauce" entry), checked 15 Dec 2026.
      rating: 4.5,
      reviewCount: 2,
      ratingOutOf: "／5",
      reviewCountLabel: "件のレビュー",
      taste: [
        { label: "甘味", score: 2 },
        { label: "酸味", score: 2 },
        { label: "苦味", score: 0.5 },
        { label: "うま味", score: 4 },
        { label: "塩味", score: 2 },
        { label: "コク", score: 2 },
        { label: "香り", score: 2 }
      ],
      tasteNote: "「世界のひとさじ」の平均味グラフから読み取ったおおよその値です（レビュー2件、2026年12月15日時点）。",
      tasteBtn: "「世界のひとさじ」で実際の味の評価を見る",
      tasteUrl: "https://www.oliversauce.com/sekai-hitosaji",
      compareTitle: "こんな味を知っているなら、どろソースもきっと好き",
      draftLabel: "草案",
      ifKnow: "",
      ifKnowAfter: "を知っているなら",
      compare: [
        { know: "ウスターソース", text: "もっと濃く、もっとスパイシーにした親戚のような味。" },
        { know: "BBQソース", text: "コクとフルーティーさは似ていますが、甘さ控えめで辛さが強め。" },
        { know: "ステーキソース", text: "ステーキソースのような酸味とうま味に、強めのピリッとした後味。" },
        { know: "とんかつソース", text: "同じ仲間ですが、色が濃く辛口。少量でしっかり効きます。" }
      ],
      variantsTitle: "3つの種類",
      variants: [
        { name: "どろソース（レギュラー）", sub: "Doro Sauce", img: "images/bottle-regular.svg", text: "鋭い辛味と濃厚な旨味が特徴の辛口万能調味料。ソースのちょい足しや、カレーの隠し味に。", best: "おすすめ：毎日の料理、カレー、揚げ物" },
        { name: "辛さ5倍どろソース", sub: "5x Spicy", img: "images/bottle-5x-spicy.svg", text: "辛み成分がどろソースの約5倍。香辛料にこだわり、創業当時のようなザラザラした食感に仕上げました。", best: "おすすめ：辛いもの好きの方に。まずは少量から。" },
        { name: "麻辣どろソース", sub: "Mala", img: "images/bottle-mala.svg", text: "四川山椒を使った、舌がヒリヒリしびれる辛さと旨さが特徴。", best: "おすすめ：お好み焼き、焼きそば、麻婆豆腐などの中華料理" }
      ],
      variantNote: "商品説明はオリバーソースの公式商品情報をもとにしています。",
    },

    ingredients: {
      kicker: "INGREDIENTS & SAFETY",
      title: "原材料と安全性",
      lead: "果物・野菜・香辛料・酢を一緒に熟成させています。主な原材料：",
      items: [
        { name: "トマト", note: "野菜" },
        { name: "玉ねぎ", note: "野菜" },
        { name: "りんご", note: "果物" },
        { name: "香辛料", note: "辛さと香り" },
        { name: "醸造酢", note: "酸味" },
        { name: "砂糖・食塩", note: "味つけ" }
      ],
      fullListNote: "原材料（どろソース360g、販売店の表示より）：野菜・果実（トマト、たまねぎ、りんご、その他）、砂糖、醸造酢、食塩、たん白加水分解物、香辛料、酵母エキス、増粘剤（加工でん粉、タマリンド）、カラメル色素、調味料（アミノ酸等）。食塩相当量は100gあたり7.1g。少量で十分な味になります。",
      allergenTitle: "アレルギー・食事制限の情報",
      allergens: [
        { name: "小麦", status: "含む" },
        { name: "大豆", status: "含む" },
        { name: "りんご", status: "含む" },
        { name: "ハラール", status: "未確認：オリバーソースに確認予定" },
        { name: "ベジタリアン", status: "未確認：オリバーソースに確認予定" }
      ],
      tbc: "オリバーソースに確認予定",
      labelNote: "必ず商品パッケージの表示をご確認ください。",
      labelSub: "このページはプロトタイプです。アレルゲン等の情報は確定ではありません。",
      langNote: "この情報の対応予定言語：English、日本語、ภาษาไทย（タイ語・今後追加）。"
    },

    pairing: {
      kicker: "FOOD PAIRING",
      title: "どんな料理に合う？",
      classicsTitle: "日本の定番",
      classics: [
        { name: "とんかつ", tip: "上からかけて" },
        { name: "お好み焼き", tip: "マヨネーズと一緒に塗って" },
        { name: "カレー", tip: "隠し味にひとさじ" },
        { name: "バーベキュー・焼肉", tip: "つけだれに" },
        { name: "肉料理", tip: "仕上げのソースに" }
      ],
      curryImg: "https://images.unsplash.com/photo-1679279726946-a158b8bcaa23?auto=format&fit=crop&w=800&q=75",
      curryAlt: "日本のカツカレー",
      curryCaption: "公式おすすめ：カレーの隠し味にひとさじ。",
      worldTitle: "世界の料理にも",
      photoWord: "写真：",
      world: [
        { name: "お好み焼き", country: "日本", img: "https://images.unsplash.com/photo-1648221825803-4e02a95bf062?auto=format&fit=crop&w=800&q=75", tip: "定番。マヨネーズと一緒に塗って。" },
        { name: "ムーピン（焼き豚串）", country: "タイ", img: "https://images.unsplash.com/photo-1641638148267-6b157a285fd3?auto=format&fit=crop&w=800&q=75", tip: "焼きながらたれとして塗って。" },
        { name: "ヤンニョムチキン", country: "韓国", img: "https://images.unsplash.com/photo-1795607799315-22a260f1757a?auto=format&fit=crop&w=800&q=75", tip: "はちみつと混ぜて甘辛いたれに。" },
        { name: "BBQリブ", country: "アメリカ", img: "https://images.unsplash.com/photo-1679711246825-1f2bd51b16d0?auto=format&fit=crop&w=800&q=75", tip: "焼き上がりの数分前に塗って。" },
        { name: "タコス・アル・パストール", country: "メキシコ", img: "https://images.unsplash.com/photo-1568257450982-f9c3c8967b94?auto=format&fit=crop&w=800&q=75", tip: "具の肉に少しかけて。" },
        { name: "フィッシュ＆チップス", country: "イギリス", img: "https://images.unsplash.com/photo-1611599538235-128e54f1250f?auto=format&fit=crop&w=800&q=75", tip: "モルトビネガーのように。より濃厚でスパイシー。" },
        { name: "パタタス・ブラバス", country: "スペイン", img: "https://images.unsplash.com/photo-1565599837634-134bc3aadce8?auto=format&fit=crop&w=800&q=75", tip: "トマトソースに混ぜてコクをプラス。" },
        { name: "サモサ", country: "インド", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=75", tip: "チャツネの横にディップとして。" }
      ],
      worldNote: "組み合わせのヒントはチームからの提案です（サンプル）。",
      recipesTitle: "3つの材料でできるレシピ",
      sampleLabel: "サンプル内容",
      ingredientsLabel: "材料",
      stepsLabel: "作り方",
      recipes: [
        {
          title: "どろソース目玉焼きごはん",
          time: "5分",
          ingredients: ["ごはん（1杯）", "卵（1個）", "どろソース（小さじ1）"],
          steps: ["目玉焼きを焼く。", "温かいごはんにのせる。", "どろソースをかけて完成。"]
        },
        {
          title: "豚キャベツのどろソース炒め",
          time: "10分",
          ingredients: ["豚こま肉（150g）", "キャベツ（1/8個）", "どろソース（大さじ1）"],
          steps: ["豚肉に火が通るまで炒める。", "キャベツを加えて2分炒める。", "どろソースを加えて全体にからめる。"]
        },
        {
          title: "かんたんソース焼きそば",
          time: "12分",
          ingredients: ["焼きそば麺（1玉）", "冷凍ミックス野菜（1カップ）", "どろソース（大さじ1〜2）"],
          steps: ["麺をほぐす。", "野菜と一緒に炒める。", "どろソースを加えて混ぜる。"]
        }
      ],
      mixTitle: "まぜてアレンジ：どろソース＋α",
      ratioLabel: "どろ：相手",
      goodFor: "おすすめ",
      mix: [
        { plus: "マヨネーズ", ratio: "1：1", result: "まろやかでクリーミー", use: "お好み焼き、ポテト、サンドイッチ" },
        { plus: "ケチャップ", ratio: "1：2", result: "甘酸っぱい味", use: "ハンバーガー、ホットドッグ、オムライス" },
        { plus: "はちみつ", ratio: "2：1", result: "子ども向けのやさしい味", use: "焼き鳥、ミートボール" },
        { plus: "バター", ratio: "大さじ1＋10g", result: "コクとつや", use: "ステーキ、きのこのソテー" }
      ],
      mixNote: "割合はサンプルです。お好みで調整してください。"
    },

    videos: {
      kicker: "SHORT VIDEOS",
      title: "ショート動画",
      lead: "スマホで見やすい、縦型の短い動画。",
      phLabel: "動画プレースホルダー（9:16）",
      items: [
        { title: "30秒でわかる どろソースの使い方", length: "0:30" },
        { title: "3つの材料で どろソースバーガー", length: "0:45" },
        { title: "レギュラー vs 辛さ5倍 食べ比べ", length: "0:40" },
        { title: "神戸の工場へ：タンクと熟成", length: "1:00" }
      ]
    },

    reviews: {
      kicker: "REVIEWS",
      title: "みんなの声",
      sampleLabel: "サンプルレビュー（実際のお客様の声ではありません）",
      dishLabel: "使った料理",
      outOf: "／5",
      items: [
        { name: "Emma", country: "アメリカ", code: "US", rating: 5, dish: "ハンバーガー", comment: "マヨネーズと混ぜてハンバーガーに。濃厚で少しスモーキー、甘すぎないのがいい。" },
        { name: "Narin", country: "タイ", code: "TH", rating: 4, dish: "チャーハン", comment: "チャーハンに少しかけるとコクが出ます。辛さ5倍が私にはぴったり。" },
        { name: "Lukas", country: "ドイツ", code: "DE", rating: 4, dish: "ソーセージ", comment: "濃いウスターソースに辛さを足した感じ。ブラートヴルストに合います。" },
        { name: "Ana", country: "ブラジル", code: "BR", rating: 5, dish: "ステーキ", comment: "ステーキに数滴だけ。家族みんなが気に入りました。" }
      ],
      moreBtn: "「世界のひとさじ」でもっと見る",
      moreUrl: "https://www.oliversauce.com/sekai-hitosaji"
    },

    buy: {
      kicker: "WHERE TO BUY",
      title: "購入方法",
      shopTitle: "公式オンラインショップ",
      shopText: "オリバーソースから直接購入できます。1回使い切りの8g小袋（18袋入り）もあり、ボトルを使い切れない方におすすめです。",
      shopBtn: "公式ショップを開く",
      shippingNote: "海外発送：確認中。",
      finderTitle: "近くのお店を探す",
      finderLabel: "市区町村・エリア",
      finderPlaceholder: "例：神戸、大阪、バンコク",
      finderBtn: "検索",
      finderMsg: "このプロトタイプでは検索は動きません。サンプルのお店を表示しています。",
      sampleList: "サンプル一覧",
      stores: [
        { name: "サンプルスーパーA", area: "兵庫県神戸市", type: "スーパー" },
        { name: "サンプル土産店B", area: "兵庫県神戸市", type: "お土産店" },
        { name: "サンプル空港ショップC", area: "大阪（関西空港）", type: "空港内ショップ" },
        { name: "サンプルアジア食材店D", area: "タイ・バンコク", type: "海外（要確認）" }
      ],
      eventTitle: "試食イベント",
      eventSample: "サンプルのイベント情報",
      eventDate: "2027年3月20日（土）11:00〜15:00",
      eventPlace: "神戸（会場は確認中）",
      eventCall: "家族みんなで参加しよう！",
      eventText: "レギュラーと辛さ5倍、子ども向けのはちみつミックスを試食できます。"
    },

    footer: {
      line1: "どろソース プロトタイプ・芝浦工業大学 CEP × オリバーソース",
      line2: "学生によるプロジェクトです。オリバーソースの公式サイトではありません。料理の写真はUnsplashのフリー写真、ボトルとタンクの絵はこのプロトタイプ用に作成したイラストです。動画・レビュー・店舗データは仮のものです。",
      creditsTitle: "写真クレジット",
      creditsNote: "料理の写真はUnsplashライセンス（無料・商用可）のものです。",
      credits: [
        { what: "カツカレー", by: "Xavier Chng / Unsplash", url: "https://unsplash.com/photos/hEeA50ZHo4o" },
        { what: "お好み焼き", by: "Roméo A. / Unsplash", url: "https://unsplash.com/photos/LcIqgBlYxGU" },
        { what: "ムーピン", by: "Norbert Braun / Unsplash", url: "https://unsplash.com/photos/q4_znLwtjRE" },
        { what: "ヤンニョムチキン", by: "Haberdoedas / Unsplash", url: "https://unsplash.com/photos/CDlWkiLOLTA" },
        { what: "BBQリブ", by: "Brian Wegman / Unsplash", url: "https://unsplash.com/photos/QtLYiB6P-KM" },
        { what: "タコス", by: "Sara Adel / Unsplash", url: "https://unsplash.com/photos/6PTBm2t__8g" },
        { what: "フィッシュ＆チップス", by: "Davey Gravy / Unsplash", url: "https://unsplash.com/photos/YpQGo0QTshE" },
        { what: "パタタス・ブラバス", by: "Nacho Carretero Molero / Unsplash", url: "https://unsplash.com/photos/vzIgmhbEN9w" },
        { what: "サモサ", by: "kabir cheema / Unsplash", url: "https://unsplash.com/photos/8T9AVksyt7s" },
        { what: "ボトルとタンクの絵", by: "このプロトタイプ用に作成したオリジナルイラスト", url: "", noUrl: true }
      ]
    }
  },

  /*
    THAI (ภาษาไทย) – NOT TRANSLATED YET.
    Every "TODO(th): ..." below shows the English text to translate.
    Replace the whole string (including "TODO(th): ") with Thai.
    Numbers (scores, heat, ratings) must match "en" and "ja"; do not change them here.
  */
  th: {
    proto: "PROTOTYPE – not a working site / プロトタイプ（実際には使えません）",
    langLabel: "TODO(th): Language",
    navLabel: "TODO(th): Page sections",
    brandSub: "TODO(th): KOBE · SINCE 1923",
    nav: [
      { href: "#about", label: "TODO(th): About" },
      { href: "#doro", label: "TODO(th): Doro Sauce" },
      { href: "#ingredients", label: "TODO(th): Ingredients" },
      { href: "#pairing", label: "TODO(th): Food pairing" },
      { href: "#videos", label: "TODO(th): Videos" },
      { href: "#reviews", label: "TODO(th): Reviews" },
      { href: "#buy", label: "TODO(th): Where to buy" }
    ],
    hero: {
      eyebrow: "TODO(th): From Kobe, Japan · Oliver Sauce",
      title: "TODO(th): Doro Sauce",
      tagline: "TODO(th): The thick, spicy, long-aged sauce from the bottom of the tank.",
      lead: "TODO(th): A few drops add deep umami and a gentle kick to meat, noodles, burgers and more. Here is what it is, what is in it, and how to enjoy it.",
      ctaBuy: "TODO(th): Where to buy",
      ctaLearn: "TODO(th): What is Doro Sauce?",
      fact1: "TODO(th): Made in Kobe since 1923",
      fact2: "TODO(th): Long-aged",
      fact3: "TODO(th): Thick & spicy",
      photo: "Photo: Doro Sauce bottle",
      img: "images/bottle-regular.svg",
      alt: "Illustration of a Doro Sauce bottle"
    },
    about: {
      kicker: "TODO(th): オリバーソースについて",
      title: "TODO(th): A Kobe sauce maker for over 100 years",
      lead: "TODO(th): Oliver Sauce has made sauces in Kobe since 1923. Kobe is a port city with a long history of Western-style food, and sauce is part of everyday cooking here.",
      timeline: [
        { year: "1923", title: "Founded in Kobe", text: "The company starts making sauce in Kobe." },
        { year: "1948", title: "Japan's first tonkatsu sauce", text: "Oliver Sauce creates a thick sauce for tonkatsu (breaded pork cutlet), the first of its kind in Japan." },
        { year: "1968", title: "Okonomiyaki sauce for homes", text: "A home-use okonomiyaki sauce follows, and the company makes richer, thicker sauces." },
        { year: "1993", title: "Doro Sauce goes on sale", text: "The thick sediment from the sauce tanks was first given to restaurant customers. It became popular for its strong umami and spice, and Doro Sauce for homes went on sale in 1993." },
        { year: "Today", title: "From Kobe to the world", text: "Loved mainly in the Kansai area. In 2025 single-use 8 g packets were added, and October 6 is \"Doro Sauce Day\"." }
      ],
      photo: "Photo: Oliver Sauce factory in Kobe",
      img: "",
      alt: "The Oliver Sauce factory building"
    },
    what: {
      kicker: "TODO(th): どろソースとは？",
      title: "TODO(th): What is Doro Sauce?",
      officialLink: "หน้าเว็บทางการของ Doro Sauce (ภาษาญี่ปุ่น)",
      officialUrl: "https://www.oliversauce.com/doro/",
      nameTitle: "TODO(th): The name: “doro” means “mud”",
      nameRomaji: "TODO(th): doro = mud",
      steps: [
        { n: "1", title: "Collect the ingredients", text: "Vegetables, fruits and spices are gathered and put into the cooking vats." },
        { n: "2", title: "Heat and stir", text: "Everything is heated while it is stirred." },
        { n: "3", title: "Let it settle", text: "The sauce rests in large outdoor tanks, and a thick sediment sinks to the bottom." },
        { n: "4", title: "The sediment becomes Doro", text: "The top part becomes Worcestershire sauce. The sediment (\"doro\") at the bottom is aged for a long time." },
        { n: "5", title: "Adjust the taste", text: "The flavor is adjusted so every bottle tastes the same." }
      ],
      processImg: "images/tank-doro.svg",
      processAlt: "Inside the aging tank: Worcestershire sauce on top, the thick doro sediment at the bottom",
      processCaption: "Inside the tank: the sediment at the bottom becomes Doro (illustration made for this prototype)",
      featuresTitle: "TODO(th): Three key features",
      featThick: "TODO(th): Thick texture",
      featThickText: "TODO(th): It clings to food instead of running off.",
      featAged: "TODO(th): Long-aged",
      featAgedText: "TODO(th): Time in the tank gives a deep, rounded flavor.",
      featSpicy: "TODO(th): Spicy & rich umami",
      featSpicyText: "TODO(th): A peppery kick with strong savory depth.",
      tasteTitle: "คะแนนบน Sekai no Hitosaji",
      // Real data from Sekai no Hitosaji ("Doro sauce" entry), checked 15 Dec 2026.
      rating: 4.5,
      reviewCount: 2,
      ratingOutOf: "จาก 5",
      reviewCountLabel: "รีวิว",
      taste: [
        { label: "ความหวาน", score: 2 },
        { label: "ความเปรี้ยว", score: 2 },
        { label: "ความขม", score: 0.5 },
        { label: "อูมามิ", score: 4 },
        { label: "ความเค็ม", score: 2 },
        { label: "ความเข้มข้น", score: 2 },
        { label: "กลิ่นหอม", score: 2 }
      ],
      tasteNote: "ค่าโดยประมาณที่อ่านจากกราฟรสชาติเฉลี่ยของ Sekai no Hitosaji จากรีวิว 2 รายการ (ข้อมูล ณ 15 ธันวาคม 2026)",
      tasteBtn: "ดูคะแนนรสชาติจริงบน Sekai no Hitosaji",
      tasteUrl: "https://www.oliversauce.com/sekai-hitosaji",
      compareTitle: "TODO(th): If you know…, you'll like Doro Sauce",
      draftLabel: "TODO(th): Draft",
      ifKnow: "TODO(th): If you know",
      ifKnowAfter: "",
      compare: [
        { know: "TODO(th): Worcestershire sauce", text: "TODO(th): Think of a thicker, spicier, more concentrated cousin." },
        { know: "TODO(th): BBQ sauce", text: "TODO(th): Similar depth and fruitiness, but less sweet and more spicy." },
        { know: "TODO(th): Steak sauce", text: "TODO(th): Tangy and savory like steak sauce, with a stronger peppery finish." },
        { know: "TODO(th): Tonkatsu sauce", text: "TODO(th): Same family, but darker and spicier. A little goes a long way." }
      ],
      variantsTitle: "Three kinds",
      variants: [
        { name: "Doro Sauce (Regular)", sub: "どろソース", img: "images/bottle-regular.svg", text: "A spicy all-purpose seasoning with sharp heat and rich umami. Add a little to other sauces, or use it as a hidden flavor in curry.", best: "Best for: everyday cooking, curry, fried food" },
        { name: "Doro Sauce 5x Spicy", sub: "辛さ5倍どろソース", img: "images/bottle-5x-spicy.svg", text: "About 5 times the spicy components of regular Doro, with a grainy texture like the company's early sauces. For people who want more heat.", best: "Best for: heat lovers. Try a small amount first." },
        { name: "Mala Doro Sauce", sub: "麻辣どろソース", img: "images/bottle-mala.svg", text: "Numbing heat from Sichuan pepper, with a tingling spiciness and umami.", best: "Best for: okonomiyaki, yakisoba, mapo tofu and other Chinese dishes" }
      ],
      variantNote: "Product descriptions are based on Oliver Sauce's official product information.",
    },
    ingredients: {
      kicker: "TODO(th): 原材料と安全性",
      title: "TODO(th): Ingredients & safety",
      lead: "TODO(th): Fruits, vegetables, spices and vinegar are aged together. Main ingredients:",
      items: [
        { name: "Tomato", note: "Vegetable" },
        { name: "Onion", note: "Vegetable" },
        { name: "Apple", note: "Fruit" },
        { name: "Spices", note: "Heat & aroma" },
        { name: "Vinegar", note: "Tang" },
        { name: "Sugar & salt", note: "Taste" }
      ],
      fullListNote: "Full list (Doro Sauce 360 g, as shown by a retailer): vegetables and fruits (tomato, onion, apple, others), sugar, brewed vinegar, salt, protein hydrolysate, spices, yeast extract, thickener (modified starch, tamarind), caramel color, seasoning (amino acids). Salt: 7.1 g per 100 g, so a little goes a long way.",
      allergenTitle: "Allergens & dietary info",
      allergens: [
        { name: "Wheat", status: "Contains" },
        { name: "Soy", status: "Contains" },
        { name: "Apple", status: "Contains" },
        { name: "Halal", status: "Not confirmed – ask Oliver Sauce" },
        { name: "Vegetarian", status: "Not confirmed – ask Oliver Sauce" }
      ],
      tbc: "TODO(th): To be confirmed with Oliver Sauce",
      labelNote: "TODO(th): Always check the package label.",
      labelSub: "TODO(th): This page is a prototype. Allergen and dietary information here is not final.",
      langNote: "TODO(th): Planned languages for this info: English, 日本語, ภาษาไทย (Thai, later)."
    },
    pairing: {
      kicker: "TODO(th): 料理との相性",
      title: "TODO(th): What to eat it with",
      classicsTitle: "TODO(th): Japanese favorites",
      classics: [
        { name: "TODO(th): Tonkatsu", tip: "TODO(th): Pour on top" },
        { name: "TODO(th): Okonomiyaki", tip: "TODO(th): Brush on, with mayo" },
        { name: "TODO(th): Curry", tip: "TODO(th): One spoonful as a hidden flavor" },
        { name: "TODO(th): BBQ / yakiniku", tip: "TODO(th): Use as a dip" },
        { name: "TODO(th): Grilled meat", tip: "TODO(th): A finishing sauce" }
      ],
      curryImg: "https://images.unsplash.com/photo-1679279726946-a158b8bcaa23?auto=format&fit=crop&w=800&q=75",
      curryAlt: "Japanese katsu curry with rice",
      curryCaption: "Official tip: one spoonful as a hidden flavor in curry.",
      worldTitle: "TODO(th): Dishes from around the world",
      photoWord: "TODO(th): Photo:",
      world: [
        { name: "Okonomiyaki", country: "Japan", img: "https://images.unsplash.com/photo-1648221825803-4e02a95bf062?auto=format&fit=crop&w=800&q=75", tip: "The classic: brush on with mayo." },
        { name: "Moo ping (grilled pork)", country: "Thailand", img: "https://images.unsplash.com/photo-1641638148267-6b157a285fd3?auto=format&fit=crop&w=800&q=75", tip: "Brush on as a glaze while grilling." },
        { name: "Korean fried chicken", country: "South Korea", img: "https://images.unsplash.com/photo-1795607799315-22a260f1757a?auto=format&fit=crop&w=800&q=75", tip: "Mix Doro with honey for a sweet-spicy glaze." },
        { name: "BBQ ribs", country: "USA", img: "https://images.unsplash.com/photo-1679711246825-1f2bd51b16d0?auto=format&fit=crop&w=800&q=75", tip: "Brush on in the last minutes of grilling." },
        { name: "Tacos al pastor", country: "Mexico", img: "https://images.unsplash.com/photo-1568257450982-f9c3c8967b94?auto=format&fit=crop&w=800&q=75", tip: "A dash on the meat filling." },
        { name: "Fish & chips", country: "UK", img: "https://images.unsplash.com/photo-1611599538235-128e54f1250f?auto=format&fit=crop&w=800&q=75", tip: "Like malt vinegar, but thicker and spicier." },
        { name: "Patatas bravas", country: "Spain", img: "https://images.unsplash.com/photo-1565599837634-134bc3aadce8?auto=format&fit=crop&w=800&q=75", tip: "Mix with the tomato sauce for extra depth." },
        { name: "Samosa", country: "India", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=75", tip: "Try it as a dip next to chutney." }
      ],
      worldNote: "Pairing tips are suggestions from our team (sample content).",
      recipesTitle: "TODO(th): 3-ingredient recipes",
      sampleLabel: "TODO(th): Sample content",
      ingredientsLabel: "TODO(th): Ingredients",
      stepsLabel: "TODO(th): Steps",
      recipes: [
        {
          title: "TODO(th): Doro fried-egg rice",
          time: "TODO(th): 5 min",
          ingredients: ["TODO(th): Rice (1 bowl)", "TODO(th): Egg (1)", "TODO(th): Doro Sauce (1 tsp)"],
          steps: ["TODO(th): Fry the egg, sunny side up.", "TODO(th): Put it on hot rice.", "TODO(th): Drizzle Doro Sauce and enjoy."]
        },
        {
          title: "TODO(th): Pork & cabbage stir-fry",
          time: "TODO(th): 10 min",
          ingredients: ["TODO(th): Sliced pork (150 g)", "TODO(th): Cabbage (1/8)", "TODO(th): Doro Sauce (1 tbsp)"],
          steps: ["TODO(th): Stir-fry the pork until cooked.", "TODO(th): Add the cabbage and cook 2 minutes.", "TODO(th): Add Doro Sauce and mix well."]
        },
        {
          title: "TODO(th): Easy sauce noodles",
          time: "TODO(th): 12 min",
          ingredients: ["TODO(th): Yakisoba noodles (1 pack)", "TODO(th): Frozen mixed vegetables (1 cup)", "TODO(th): Doro Sauce (1–2 tbsp)"],
          steps: ["TODO(th): Loosen the noodles.", "TODO(th): Stir-fry them with the vegetables.", "TODO(th): Add Doro Sauce and toss."]
        }
      ],
      mixTitle: "TODO(th): Mix it: Doro + another sauce",
      ratioLabel: "TODO(th): Doro : other",
      goodFor: "TODO(th): Good for",
      mix: [
        { plus: "TODO(th): Mayo", ratio: "TODO(th): 1 : 1", result: "TODO(th): Creamy & mild", use: "TODO(th): Okonomiyaki, fries, sandwiches" },
        { plus: "TODO(th): Ketchup", ratio: "TODO(th): 1 : 2", result: "TODO(th): Sweet & tangy", use: "TODO(th): Burgers, hot dogs, omelet rice" },
        { plus: "TODO(th): Honey", ratio: "TODO(th): 2 : 1", result: "TODO(th): Milder taste for kids", use: "TODO(th): Grilled chicken, meatballs" },
        { plus: "TODO(th): Butter", ratio: "TODO(th): 1 tbsp + 10 g", result: "TODO(th): Rich & glossy", use: "TODO(th): Steak, sautéed mushrooms" }
      ],
      mixNote: "TODO(th): Sample ratios. Adjust to taste."
    },
    videos: {
      kicker: "TODO(th): ショート動画",
      title: "TODO(th): Short videos",
      lead: "TODO(th): Quick vertical videos, made for phones.",
      phLabel: "TODO(th): Video placeholder (9:16)",
      items: [
        { title: "TODO(th): How to use Doro Sauce in 30 seconds", length: "TODO(th): 0:30" },
        { title: "TODO(th): Doro Sauce burger with 3 ingredients", length: "TODO(th): 0:45" },
        { title: "TODO(th): Regular vs 5x Spicy: taste test", length: "TODO(th): 0:40" },
        { title: "TODO(th): Inside the Kobe factory: tanks & aging", length: "TODO(th): 1:00" }
      ]
    },
    reviews: {
      kicker: "TODO(th): みんなの声",
      title: "TODO(th): What people say",
      sampleLabel: "TODO(th): Sample reviews – not real customers",
      dishLabel: "TODO(th): Used with",
      outOf: "TODO(th): out of 5",
      items: [
        { name: "Emma", country: "TODO(th): United States", code: "US", rating: 5, dish: "TODO(th): Burger", comment: "TODO(th): I mixed it with mayo for my burger. Rich, a little smoky, and not too sweet." },
        { name: "Narin", country: "TODO(th): Thailand", code: "TH", rating: 4, dish: "TODO(th): Fried rice", comment: "TODO(th): A little on fried rice gives great depth. The 5x Spicy is perfect for me." },
        { name: "Lukas", country: "TODO(th): Germany", code: "DE", rating: 4, dish: "TODO(th): Sausages", comment: "TODO(th): Like a thick Worcestershire with more kick. Great with bratwurst." },
        { name: "Ana", country: "TODO(th): Brazil", code: "BR", rating: 5, dish: "TODO(th): Steak", comment: "TODO(th): Just a few drops on steak. My whole family liked it." }
      ],
      moreBtn: "TODO(th): See more reviews on Sekai no Hitosaji",
      moreUrl: "https://www.oliversauce.com/sekai-hitosaji"
    },
    buy: {
      kicker: "TODO(th): 購入方法",
      title: "TODO(th): Where to buy",
      shopTitle: "TODO(th): Official online shop",
      shopText: "Buy directly from Oliver Sauce. Single-use 8 g packets (18 per box) are also sold there – good if a bottle is too big to finish.",
      shopBtn: "TODO(th): Open the official shop",
      shippingNote: "TODO(th): Overseas shipping: to be confirmed.",
      finderTitle: "TODO(th): Find a store near you",
      finderLabel: "TODO(th): City or area",
      finderPlaceholder: "TODO(th): e.g. Kobe, Osaka, Bangkok",
      finderBtn: "TODO(th): Search",
      finderMsg: "TODO(th): Search does not work in this prototype. Showing sample stores.",
      sampleList: "TODO(th): Sample list",
      stores: [
        { name: "TODO(th): Sample Supermarket A", area: "TODO(th): Kobe, Hyogo", type: "TODO(th): Supermarket" },
        { name: "TODO(th): Sample Gift Shop B", area: "TODO(th): Kobe, Hyogo", type: "TODO(th): Souvenir shop" },
        { name: "TODO(th): Sample Airport Shop C", area: "TODO(th): Osaka (Kansai Airport)", type: "TODO(th): Airport shop" },
        { name: "TODO(th): Sample Asian Grocery D", area: "TODO(th): Bangkok, Thailand", type: "TODO(th): Overseas (TBC)" }
      ],
      eventTitle: "TODO(th): Tasting event",
      eventSample: "TODO(th): Sample event data",
      eventDate: "TODO(th): Sat, 20 March 2027 · 11:00–15:00",
      eventPlace: "TODO(th): Kobe (venue TBC)",
      eventCall: "TODO(th): Join with your family!",
      eventText: "TODO(th): Try Regular and 5x Spicy, plus a honey mix for kids."
    },
    footer: {
      line1: "TODO(th): Doro Sauce prototype · CEP @ Shibaura Institute of Technology × Oliver Sauce",
      line2: "Student project. Not the official Oliver Sauce website. Food photos are free photos from Unsplash; bottle and tank pictures are illustrations made for this prototype. Videos, reviews and store data are placeholders.",
      creditsTitle: "Photo credits",
      creditsNote: "Food photos are free to use under the Unsplash License.",
      credits: [
        { what: "Katsu curry", by: "Photo by Xavier Chng on Unsplash", url: "https://unsplash.com/photos/hEeA50ZHo4o" },
        { what: "Okonomiyaki", by: "Photo by Roméo A. on Unsplash", url: "https://unsplash.com/photos/LcIqgBlYxGU" },
        { what: "Moo ping (grilled pork)", by: "Photo by Norbert Braun on Unsplash", url: "https://unsplash.com/photos/q4_znLwtjRE" },
        { what: "Korean fried chicken", by: "Photo by Haberdoedas on Unsplash", url: "https://unsplash.com/photos/CDlWkiLOLTA" },
        { what: "BBQ ribs", by: "Photo by Brian Wegman on Unsplash", url: "https://unsplash.com/photos/QtLYiB6P-KM" },
        { what: "Tacos al pastor", by: "Photo by Sara Adel on Unsplash", url: "https://unsplash.com/photos/6PTBm2t__8g" },
        { what: "Fish & chips", by: "Photo by Davey Gravy on Unsplash", url: "https://unsplash.com/photos/YpQGo0QTshE" },
        { what: "Patatas bravas", by: "Photo by Nacho Carretero Molero on Unsplash", url: "https://unsplash.com/photos/vzIgmhbEN9w" },
        { what: "Samosa", by: "Photo by kabir cheema on Unsplash", url: "https://unsplash.com/photos/8T9AVksyt7s" },
        { what: "Bottle and tank pictures", by: "Original illustrations made for this prototype", url: "", noUrl: true }
      ]
    }
  }
};
