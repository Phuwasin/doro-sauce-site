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
      photo: "Photo: Doro Sauce bottle"
    },

    about: {
      kicker: "オリバーソースについて",
      title: "A Kobe sauce maker for over 100 years",
      lead: "Oliver Sauce has made sauces in Kobe since 1923. Kobe is a port city with a long history of Western-style food, and sauce is part of everyday cooking here.",
      timeline: [
        { year: "1923", title: "Founded in Kobe", text: "The company starts making sauce in Kobe." },
        { year: "1948", title: "Japan's first tonkatsu sauce", text: "Oliver Sauce creates a thick sauce for tonkatsu (breaded pork cutlet), the first of its kind in Japan." },
        { year: "Year TBC", title: "Doro Sauce is born", text: "The thick layer from the bottom of the Worcestershire sauce tanks becomes a new product." },
        { year: "Today", title: "From Kobe to the world", text: "A local favorite for okonomiyaki and yakisoba, now being introduced to people overseas." }
      ],
      photo: "Photo: Oliver Sauce factory in Kobe"
    },

    what: {
      kicker: "どろソースとは？",
      title: "What is Doro Sauce?",
      officialLink: "Official Doro Sauce page (Japanese)",
      officialUrl: "https://www.oliversauce.com/doro/",
      nameTitle: "The name: “doro” means “mud”",
      nameRomaji: "doro = mud",
      steps: [
        { n: "1", title: "Aged in tanks", text: "To make Worcestershire sauce, fruits, vegetables and spices are aged together in large tanks." },
        { n: "2", title: "A thick layer sinks", text: "A thick, rich sediment settles at the bottom. For a long time, it was thrown away." },
        { n: "3", title: "Turned into “Doro”", text: "Oliver Sauce made this layer into a product and named it after its mud-like look: Doro." }
      ],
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
      variantsTitle: "Two kinds",
      heatLabel: "Heat",
      regularName: "Doro Sauce (Regular)",
      regularSub: "どろソース",
      regularText: "The original. Spicy and rich, good for everyday cooking.",
      regularHeat: 3,
      regularPhoto: "Photo: Regular bottle",
      spicyName: "Doro Sauce 5x Spicy",
      spicySub: "辛さ5倍",
      spicyText: "For people who love heat. Try a small amount first.",
      spicyHeat: 5,
      spicyPhoto: "Photo: 5x Spicy bottle",
      variantNote: "Heat levels are for illustration only (TBC)."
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
        { name: "Vinegar", note: "Tang" }
      ],
      fullListNote: "Full ingredient list: to be confirmed with Oliver Sauce.",
      allergenTitle: "Allergens & dietary info",
      allergens: [
        { name: "Wheat" },
        { name: "Soy" },
        { name: "Apple" },
        { name: "Halal?" },
        { name: "Vegetarian?" }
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
      worldTitle: "Dishes from around the world",
      photoWord: "Photo:",
      world: [
        { name: "Burger", tip: "Mix into the patty or spread on the bun." },
        { name: "Steak", tip: "A few drops just before eating." },
        { name: "Hot dog", tip: "Instead of, or together with, mustard." },
        { name: "Tacos", tip: "A dash on the meat filling." },
        { name: "Grilled vegetables", tip: "Brush on in the last minute." },
        { name: "Fried rice", tip: "A little at the end for deeper flavor." }
      ],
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
      shopText: "Buy directly from Oliver Sauce.",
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
      line2: "Student project. Not the official Oliver Sauce website. All photos, videos, reviews and data are placeholders."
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
      photo: "写真：どろソースのボトル"
    },

    about: {
      kicker: "ABOUT OLIVER SAUCE",
      title: "神戸で100年以上のソースづくり",
      lead: "オリバーソースは1923年から神戸でソースをつくり続けています。神戸は古くから洋食文化が根づく港町で、ソースは毎日の料理に欠かせない存在です。",
      timeline: [
        { year: "1923", title: "神戸で創業", text: "神戸でソースづくりを始めます。" },
        { year: "1948", title: "日本初のとんかつソース", text: "とんかつに合う濃厚なソースを開発。日本で初めてのとんかつソースです。" },
        { year: "年：要確認", title: "どろソース誕生", text: "ウスターソースのタンクの底にたまる濃い部分を、新しい商品にしました。" },
        { year: "現在", title: "神戸から世界へ", text: "お好み焼きや焼きそばの定番として地元で愛され、海外にも紹介されています。" }
      ],
      photo: "写真：神戸の工場"
    },

    what: {
      kicker: "WHAT IS DORO SAUCE?",
      title: "どろソースとは？",
      officialLink: "どろソース公式ページ（日本語）",
      officialUrl: "https://www.oliversauce.com/doro/",
      nameTitle: "名前の由来：「どろ」＝泥",
      nameRomaji: "doro = mud（泥）",
      steps: [
        { n: "1", title: "タンクで熟成", text: "ウスターソースをつくるとき、果物・野菜・香辛料を大きなタンクで一緒に熟成させます。" },
        { n: "2", title: "底に沈む濃い部分", text: "タンクの底には濃厚な沈殿がたまります。以前は捨てられていました。" },
        { n: "3", title: "「どろ」として商品に", text: "オリバーソースはこの部分を商品にし、泥のような見た目から「どろ」と名付けました。" }
      ],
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
      variantsTitle: "2つの種類",
      heatLabel: "辛さ",
      regularName: "どろソース（レギュラー）",
      regularSub: "Doro Sauce",
      regularText: "定番の味。スパイシーで濃厚、毎日の料理に。",
      regularHeat: 3,
      regularPhoto: "写真：レギュラーのボトル",
      spicyName: "どろソース 辛さ5倍",
      spicySub: "5x Spicy",
      spicyText: "辛いもの好きの方に。まずは少量からどうぞ。",
      spicyHeat: 5,
      spicyPhoto: "写真：辛さ5倍のボトル",
      variantNote: "辛さの表示はイメージです（要確認）。"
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
        { name: "酢", note: "酸味" }
      ],
      fullListNote: "全原材料：オリバーソースに確認予定。",
      allergenTitle: "アレルゲン・食事制限の情報",
      allergens: [
        { name: "小麦" },
        { name: "大豆" },
        { name: "りんご" },
        { name: "ハラール？" },
        { name: "ベジタリアン？" }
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
      worldTitle: "世界の料理にも",
      photoWord: "写真：",
      world: [
        { name: "ハンバーガー", tip: "パティに混ぜる、またはバンズに塗る。" },
        { name: "ステーキ", tip: "食べる直前に数滴。" },
        { name: "ホットドッグ", tip: "マスタードの代わりに、または一緒に。" },
        { name: "タコス", tip: "具の肉に少し。" },
        { name: "焼き野菜", tip: "焼き上がりの直前に塗る。" },
        { name: "チャーハン", tip: "仕上げに少し加えてコクを。" }
      ],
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
      shopText: "オリバーソースから直接購入できます。",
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
      line2: "学生によるプロジェクトです。オリバーソースの公式サイトではありません。写真・動画・レビュー・データはすべて仮のものです。"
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
      photo: "TODO(th): Photo: Doro Sauce bottle"
    },
    about: {
      kicker: "TODO(th): オリバーソースについて",
      title: "TODO(th): A Kobe sauce maker for over 100 years",
      lead: "TODO(th): Oliver Sauce has made sauces in Kobe since 1923. Kobe is a port city with a long history of Western-style food, and sauce is part of everyday cooking here.",
      timeline: [
        { year: "1923", title: "TODO(th): Founded in Kobe", text: "TODO(th): The company starts making sauce in Kobe." },
        { year: "1948", title: "TODO(th): Japan's first tonkatsu sauce", text: "TODO(th): Oliver Sauce creates a thick sauce for tonkatsu (breaded pork cutlet), the first of its kind in Japan." },
        { year: "TODO(th): Year TBC", title: "TODO(th): Doro Sauce is born", text: "TODO(th): The thick layer from the bottom of the Worcestershire sauce tanks becomes a new product." },
        { year: "TODO(th): Today", title: "TODO(th): From Kobe to the world", text: "TODO(th): A local favorite for okonomiyaki and yakisoba, now being introduced to people overseas." }
      ],
      photo: "TODO(th): Photo: Oliver Sauce factory in Kobe"
    },
    what: {
      kicker: "TODO(th): どろソースとは？",
      title: "TODO(th): What is Doro Sauce?",
      officialLink: "หน้าเว็บทางการของ Doro Sauce (ภาษาญี่ปุ่น)",
      officialUrl: "https://www.oliversauce.com/doro/",
      nameTitle: "TODO(th): The name: “doro” means “mud”",
      nameRomaji: "TODO(th): doro = mud",
      steps: [
        { n: "1", title: "TODO(th): Aged in tanks", text: "TODO(th): To make Worcestershire sauce, fruits, vegetables and spices are aged together in large tanks." },
        { n: "2", title: "TODO(th): A thick layer sinks", text: "TODO(th): A thick, rich sediment settles at the bottom. For a long time, it was thrown away." },
        { n: "3", title: "TODO(th): Turned into “Doro”", text: "TODO(th): Oliver Sauce made this layer into a product and named it after its mud-like look: Doro." }
      ],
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
      variantsTitle: "TODO(th): Two kinds",
      heatLabel: "TODO(th): Heat",
      regularName: "TODO(th): Doro Sauce (Regular)",
      regularSub: "TODO(th): どろソース",
      regularText: "TODO(th): The original. Spicy and rich, good for everyday cooking.",
      regularHeat: 3,
      regularPhoto: "TODO(th): Photo: Regular bottle",
      spicyName: "TODO(th): Doro Sauce 5x Spicy",
      spicySub: "TODO(th): 辛さ5倍",
      spicyText: "TODO(th): For people who love heat. Try a small amount first.",
      spicyHeat: 5,
      spicyPhoto: "TODO(th): Photo: 5x Spicy bottle",
      variantNote: "TODO(th): Heat levels are for illustration only (TBC)."
    },
    ingredients: {
      kicker: "TODO(th): 原材料と安全性",
      title: "TODO(th): Ingredients & safety",
      lead: "TODO(th): Fruits, vegetables, spices and vinegar are aged together. Main ingredients:",
      items: [
        { name: "TODO(th): Tomato", note: "TODO(th): Vegetable" },
        { name: "TODO(th): Onion", note: "TODO(th): Vegetable" },
        { name: "TODO(th): Apple", note: "TODO(th): Fruit" },
        { name: "TODO(th): Spices", note: "TODO(th): Heat & aroma" },
        { name: "TODO(th): Vinegar", note: "TODO(th): Tang" }
      ],
      fullListNote: "TODO(th): Full ingredient list: to be confirmed with Oliver Sauce.",
      allergenTitle: "TODO(th): Allergens & dietary info",
      allergens: [
        { name: "TODO(th): Wheat" },
        { name: "TODO(th): Soy" },
        { name: "TODO(th): Apple" },
        { name: "TODO(th): Halal?" },
        { name: "TODO(th): Vegetarian?" }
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
      worldTitle: "TODO(th): Dishes from around the world",
      photoWord: "TODO(th): Photo:",
      world: [
        { name: "TODO(th): Burger", tip: "TODO(th): Mix into the patty or spread on the bun." },
        { name: "TODO(th): Steak", tip: "TODO(th): A few drops just before eating." },
        { name: "TODO(th): Hot dog", tip: "TODO(th): Instead of, or together with, mustard." },
        { name: "TODO(th): Tacos", tip: "TODO(th): A dash on the meat filling." },
        { name: "TODO(th): Grilled vegetables", tip: "TODO(th): Brush on in the last minute." },
        { name: "TODO(th): Fried rice", tip: "TODO(th): A little at the end for deeper flavor." }
      ],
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
      shopText: "TODO(th): Buy directly from Oliver Sauce.",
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
      line2: "TODO(th): Student project. Not the official Oliver Sauce website. All photos, videos, reviews and data are placeholders."
    }
  }
};
