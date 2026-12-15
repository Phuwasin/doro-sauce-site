/*
  ============================================================
  ALL TEXT FOR THE DORO SAUCE PROTOTYPE LIVES IN THIS FILE.
  サイトの文章はすべてこのファイルにあります。
  ============================================================

  How to edit:
  - Change only the text between the quotes "like this".
  - Keep the commas and brackets as they are.
  - "en" = English, "ja" = 日本語. Change both when you change one.
  - To add Thai later: copy the whole "en" block, rename it "th",
    translate it, and add a TH button (see README.md).

  Anything marked TBC / 要確認 is a placeholder to confirm with Oliver Sauce.
*/

window.DORO_CONTENT = {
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
      tasteTitle: "Taste profile",
      // score: 1 to 5 (placeholder values)
      taste: [
        { label: "Sweet", score: 3 },
        { label: "Salty", score: 3 },
        { label: "Sour", score: 2 },
        { label: "Spicy", score: 4 },
        { label: "Umami", score: 5 }
      ],
      tasteNote: "Placeholder values (scale 1–5). Values to be confirmed with Oliver Sauce.",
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
      moreNote: "Link placeholder"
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
      tasteTitle: "味のバランス",
      taste: [
        { label: "甘味", score: 3 },
        { label: "塩味", score: 3 },
        { label: "酸味", score: 2 },
        { label: "辛味", score: 4 },
        { label: "うま味", score: 5 }
      ],
      tasteNote: "仮の数値です（1〜5）。オリバーソースに確認予定。",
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
      moreNote: "リンク準備中"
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
  }
};
