// Personal Mode (OFF DUTY) — Asymmetric Tokyo Art-Zine Collage
// Dramatic 6x size & stroke-weight contrast (851MkPOP thickened giant words vs razor-thin micro notes)
// + Intimate physical text-on-photo interplay (overlapping photo corners with organic letter-contour halos!).

export const PERSONAL_ZINE = {
  hint: {
    jp: "写真をクリックすると原寸で見られます",
    zh: "点击任意贴纸或照片可看原图",
    en: "Click any piece to view full photo"
  },

  // =========================================================================
  // SPREAD 1 — ABOUT ME (6x Scale Contrast · Text Interacting Directly With Photos)
  // =========================================================================
  spread1: {
    titleImg: "assets/personal/elements/title-about-me.webp",
    titleAlt: { jp: "ABOUT ME", zh: "ABOUT ME", en: "ABOUT ME" },
    titleLeftOrn: "assets/personal/elements/el-sun.webp",
    titleRightOrn: "assets/personal/elements/el-zigzag.webp",
    sub: {
      jp: "きょうも、いい日和。",
      zh: "今天也是，刚刚好的好天气。",
      en: "Another fine day."
    },
    bgBannerTop: "AN INDEX",
    bgBannerBot: "OF MIKI",

    patches: [
      { kind: "grid-blue", pos: { left: 1.8, top: 50.5, width: 32.5, height: 24.8, rot: -2.2, z: 2 } },
      { kind: "warm-note", pos: { left: 58.5, top: 41.2, width: 37.5, height: 26.5, rot: 1.5, z: 2 } }
    ],

    clips: [
      { color: "gold", pos: { left: 8.6, top: 51.0, width: 2.5, rot: -12, z: 14 } }
    ],

    ornaments: [
      { src: "assets/personal/elements/el-ink-cat-ladder.webp", pos: { left: 45.2, top: 77.8, width: 8.8, rot: 0, z: 4 } }
    ],

    whispers: [
      { text: "1UP!", tone: "cobalt", pos: { left: 56.6, top: 15.8, rot: -10, z: 15 } },
      { text: "still 18.", tone: "crimson", pos: { left: 53.8, top: 90.8, rot: -3, z: 12 } }
    ],

    // TRUE 6x Size & Weight Hierarchy + Intimate Text-on-Photo Edge Interplay!
    labels: [
      // 1) USJ — Bigger bold marker crossing deeper onto top corner of Mario nails + crisp readable sub!
      {
        id: "lbl-usj-main",
        beforeItem: "s1-mario-nails",
        kind: "main",
        halo: true,
        text: { jp: "いざ、USJ へ", zh: "备战 USJ", en: "Off to USJ" },
        iconAfter: "assets/personal/elements/el-rays.webp",
        tone: "cobalt",
        size: "hero",
        pos: { left: 1.6, top: 8.8, rot: -5.5, z: 16 }
      },
      {
        id: "lbl-usj-sub",
        beforeItem: "s1-mario-nails",
        kind: "sub",
        halo: true,
        text: { jp: "指先までマリオ", zh: "指尖马里奥", en: "Mario fingertips" },
        tone: "charcoal",
        size: "micro",
        pos: { left: 7.2, top: 24.8, rot: 2.6, z: 16 }
      },

      // 2) Tamagotchi — Crisp charm hugging top rim of Tamagotchi
      {
        id: "lbl-tamagotchi",
        beforeItem: "s1-tamagotchi",
        kind: "inline",
        halo: true,
        text: { jp: "平成へ", zh: "回平成去", en: "Heisei" },
        sub: { jp: "お世話中。", zh: "养娃中。", en: "pet duty" },
        tone: "charcoal",
        size: "sm",
        pos: { left: 22.0, top: 14.8, rot: 5.0, z: 16 }
      },

      // 3) TGS 2026 — Bold vertical 縦書き hugging left edge of TGS + crisp sub on bottom rim!
      {
        id: "lbl-tgs-vert",
        beforeItem: "s1-tgs-sign",
        kind: "vertical",
        halo: true,
        text: { jp: "幕張へ", zh: "向幕张", en: "Makuhari" },
        tone: "charcoal",
        size: "mid",
        pos: { left: 7.2, top: 31.2, rot: -2.5, z: 16 }
      },
      {
        id: "lbl-tgs-sub",
        beforeItem: "s1-tgs-sign",
        kind: "sub",
        halo: true,
        text: { jp: "TGS 2026", zh: "TGS 2026", en: "TGS 2026" },
        tone: "charcoal",
        size: "micro",
        pos: { left: 20.5, top: 44.6, rot: 2.8, z: 16 }
      },

      // 4) Satoshi Kon — Bold crimson 「夢へ」 crossing deep onto top torn edge + crisp 「今敏 LOVE ♡」!
      {
        id: "lbl-kon-main",
        beforeItem: "s1-satoshikon",
        kind: "main",
        halo: true,
        text: { jp: "夢へ", zh: "向梦境", en: "Into the dream" },
        tone: "crimson",
        size: "giant-sub",
        pos: { left: 1.5, top: 49.0, rot: -5.2, z: 16 }
      },
      {
        id: "lbl-kon-sub",
        beforeItem: "s1-satoshikon",
        kind: "sub",
        halo: true,
        text: { jp: "今敏 LOVE", zh: "今敏 LOVE", en: "Satoshi Kon" },
        iconAfter: "assets/personal/elements/el-heart.webp",
        tone: "crimson",
        size: "micro-bold",
        pos: { left: 3.6, top: 70.6, rot: -2.2, z: 16 }
      },

      // 5) Bar Moonwalk — Bold vertical 「虚無の味へ」 overlapping right rim + crisp 「偽電気ブラン」!
      {
        id: "lbl-moonwalk-vert",
        beforeItem: "s1-moonwalk",
        kind: "vertical",
        halo: true,
        text: { jp: "虚無の味へ", zh: "虚妄之味", en: "Void" },
        tone: "charcoal",
        size: "mid",
        pos: { left: 30.2, top: 56.2, rot: 2.4, z: 16 }
      },
      {
        id: "lbl-moonwalk-sub",
        beforeItem: "s1-moonwalk",
        kind: "sub",
        halo: true,
        text: { jp: "偽電気ブラン", zh: "伪电气白兰", en: "Nise Denki Bran" },
        tone: "charcoal",
        size: "micro",
        pos: { left: 17.5, top: 71.8, rot: -2.0, z: 16 }
      },

      // 6) XG — HUGE CHUNKY 「宇宙へ ☆」 slicing boldly across top of XG portrait + crisp 「XG 激推し」!
      {
        id: "lbl-xg-main",
        beforeItem: "s1-xg-selfie",
        kind: "main",
        halo: true,
        text: { jp: "宇宙へ", zh: "向宇宙", en: "To space" },
        iconAfter: "assets/personal/elements/el-star.webp",
        tone: "cobalt",
        size: "giant",
        pos: { left: 61.2, top: 6.4, rot: 4.5, z: 16 }
      },
      {
        id: "lbl-xg-sub",
        beforeItem: "s1-xg-selfie",
        kind: "sub",
        halo: true,
        text: { jp: "XG 激推し", zh: "XG 激推", en: "XG superfan" },
        tone: "cobalt",
        size: "micro-bold",
        pos: { left: 59.5, top: 28.8, rot: -6.0, z: 16 }
      },

      // 7) Fried Rice — HUGE circled 「美味しい天国へ *」 overlapping top of fried rice bowl + crisp 「チャーハンの天才」!
      {
        id: "lbl-cook-main",
        beforeItem: "s1-fried-rice",
        kind: "main",
        circled: true,
        halo: true,
        text: { jp: "美味しい天国へ", zh: "美味天国へ", en: "Flavor heaven" },
        iconAfter: "assets/personal/elements/el-sparkle.webp",
        tone: "crimson",
        size: "giant-sub",
        pos: { left: 55.8, top: 38.8, rot: -3.2, z: 16 }
      },
      {
        id: "lbl-cook-sub",
        beforeItem: "s1-fried-rice",
        kind: "sub",
        halo: true,
        text: { jp: "チャーハンの天才", zh: "炒饭炒粉天才", en: "Fried rice genius" },
        tone: "charcoal",
        size: "micro-bold",
        pos: { left: 69.2, top: 65.0, rot: 2.8, z: 16 }
      },

      // 8) Snowboard — HUGE 「雪山へ。」 riding across top of snowboarder + crisp 「転んでも最高」!
      {
        id: "lbl-snow-main",
        beforeItem: "s1-snow-view",
        kind: "main",
        halo: true,
        text: { jp: "雪山へ。", zh: "去雪山。", en: "To snow." },
        tone: "cobalt",
        size: "giant",
        pos: { left: 13.5, top: 75.8, rot: -5.2, z: 16 }
      },
      {
        id: "lbl-snow-sub",
        beforeItem: "s1-snow-view",
        kind: "sub",
        halo: true,
        text: { jp: "転んでも最高", zh: "摔倒也开心", en: "Falling feels great" },
        tone: "charcoal",
        size: "micro",
        pos: { left: 25.5, top: 96.4, rot: 2.2, z: 16 }
      },

      // 9) Bouldering — HUGE 「上へ。↗」 climbing deeper onto torn bouldering wall + crisp 「ボルダリング見習い」!
      {
        id: "lbl-boulder-main",
        beforeItem: "s1-bouldering",
        kind: "main",
        halo: true,
        text: { jp: "上へ。", zh: "向上去。", en: "Upward." },
        iconAfter: "assets/personal/elements/el-arrow-ur.webp",
        tone: "charcoal",
        size: "giant",
        pos: { left: 57.2, top: 71.8, rot: 4.2, z: 16 }
      },
      {
        id: "lbl-boulder-sub",
        beforeItem: "s1-bouldering",
        kind: "sub",
        halo: true,
        text: { jp: "ボルダリング見習い", zh: "抱石初心者", en: "Bouldering rookie" },
        tone: "charcoal",
        size: "micro",
        pos: { left: 72.8, top: 97.4, rot: -2.0, z: 16 }
      }
    ],

    items: [
      {
        id: "s1-hero-mario",
        displaySrc: "assets/personal/stickers/s1-hero-mario.webp",
        fullSrc: "assets/personal/zine/s1-hero-mario.webp",
        kind: "sticker",
        hero: true,
        caption: {
          jp: "スーパー・ニンテンドー・ワールド",
          zh: "Super Nintendo World · 马里奥园区",
          en: "Super Nintendo World"
        },
        pos: { left: 37.0, top: 14.2, width: 19.2, rot: 0, z: 8 }
      },
      {
        id: "s1-mario-nails",
        displaySrc: "assets/personal/stickers/life-13-mario-nails.webp",
        fullSrc: "assets/personal/zine/s1-mario-nails.webp",
        kind: "sticker",
        caption: { jp: "いざ、USJ へ · 指先までマリオ", zh: "备战 USJ · 指尖马里奥", en: "Off to USJ · Mario Nails" },
        pos: { left: 2.6, top: 11.4, width: 19.8, rot: -6.2, z: 7 }
      },
      {
        id: "s1-tamagotchi",
        displaySrc: "assets/personal/stickers/s1-tamagotchi.webp",
        fullSrc: "assets/personal/zine/s1-tamagotchi.webp",
        kind: "sticker",
        caption: { jp: "平成へ · たまごっちお世話中。", zh: "回平成去 · 电子养娃中。", en: "Back to Heisei · Tamagotchi" },
        pos: { left: 23.6, top: 17.6, width: 10.2, rot: 11, z: 9 }
      },
      {
        id: "s1-tgs-sign",
        displaySrc: "assets/personal/stickers/life-07-tgs-sign.webp",
        fullSrc: "assets/personal/zine/s1-tgs-sign.webp",
        kind: "sticker",
        caption: { jp: "幕張へ · TGS 2026", zh: "向幕张出发 · TGS 2026", en: "Off to Makuhari · TGS 2026" },
        pos: { left: 9.8, top: 29.8, width: 21.8, rot: 3.4, z: 6 }
      },
      {
        id: "s1-satoshikon",
        displaySrc: "assets/personal/torn/s1-satoshikon.webp",
        fullSrc: "assets/personal/zine/s1-satoshikon.webp",
        kind: "torn-img",
        caption: { jp: "夢へ · 今敏 LOVE", zh: "向梦境出发 · 今敏 LOVE", en: "Into the dream · Satoshi Kon" },
        pos: { left: 2.8, top: 52.8, width: 16.4, rot: -3.2, z: 6 }
      },
      {
        id: "s1-moonwalk",
        displaySrc: "assets/personal/zine/s1-moonwalk.webp",
        fullSrc: "assets/personal/zine/s1-moonwalk.webp",
        kind: "print",
        crop: "portrait",
        caption: { jp: "虚無の味へ · 偽電気ブラン（bar 月面歩行）", zh: "向虚妄之味出发 · 伪电气白兰", en: "Taste of the void · Nise Denki Bran" },
        pos: { left: 17.0, top: 56.2, width: 15.0, rot: 3.2, z: 7 }
      },
      {
        id: "s1-xg-selfie",
        displaySrc: "assets/personal/stickers/life-03-xg-selfie.webp",
        fullSrc: "assets/personal/zine/s1-xg-selfie.webp",
        kind: "sticker",
        caption: { jp: "宇宙へ · XG 激推し", zh: "向宇宙出发 · XG 激推", en: "To outer space · XG Superfan" },
        pos: { left: 64.2, top: 10.6, width: 22.8, rot: 3.5, z: 7 }
      },
      {
        id: "s1-xg-ufo",
        displaySrc: "assets/personal/stickers/life-04-xg-dome.webp",
        fullSrc: "assets/personal/zine/s1-xg-ufo.webp",
        kind: "sticker",
        caption: { jp: "XG ワールドツアー", zh: "XG 巡演舞台", en: "XG World Tour" },
        pos: { left: 82.8, top: 23.2, width: 13.8, rot: -9, z: 9 }
      },
      {
        id: "s1-fried-rice",
        displaySrc: "assets/personal/stickers/life-05-fried-rice.webp",
        fullSrc: "assets/personal/zine/s1-fried-rice.webp",
        kind: "sticker",
        caption: { jp: "美味しい天国へ · チャーハンの天才", zh: "向美味天国出发 · 招牌炒饭", en: "To flavor heaven · Fried Rice" },
        pos: { left: 59.5, top: 45.4, width: 20.0, rot: -4.2, z: 7 }
      },
      {
        id: "s1-fried-noodles",
        displaySrc: "assets/personal/stickers/life-06-fried-noodles.webp",
        fullSrc: "assets/personal/zine/s1-fried-noodles.webp",
        kind: "sticker",
        caption: { jp: "絶品焼きビーフン", zh: "拿手炒粉", en: "Stir-Fried Noodles" },
        pos: { left: 75.0, top: 50.2, width: 21.5, rot: 5.5, z: 8 }
      },
      {
        id: "s1-chef-beads",
        displaySrc: "assets/personal/stickers/s1-chef-beads.webp",
        fullSrc: "assets/personal/zine/s1-chef-beads.webp",
        kind: "sticker",
        caption: { jp: "「太好吃了！」アイロンビーズ", zh: "「太好吃了！」拼豆小厨师", en: "Perler-Bead Chef" },
        pos: { left: 56.2, top: 58.6, width: 13.4, rot: -10, z: 10 }
      },
      {
        id: "s1-snow-view",
        displaySrc: "assets/personal/stickers/s1-snow-view.webp",
        fullSrc: "assets/personal/zine/s1-snow-view.webp",
        kind: "sticker",
        caption: { jp: "雪山へ。", zh: "去雪山。", en: "To the snow." },
        pos: { left: 3.4, top: 75.5, width: 9.8, rot: 3.0, z: 8 }
      },
      {
        id: "s1-snow-lie",
        displaySrc: "assets/personal/stickers/life-11-snowboard.webp",
        fullSrc: "assets/personal/zine/s1-snow-lie.webp",
        kind: "sticker",
        caption: { jp: "雪山へ。 · 転んでも最高", zh: "去雪山。 · 摔倒也开心", en: "To the snow · Falling feels great" },
        pos: { left: 14.0, top: 80.6, width: 27.5, rot: -4.2, z: 7 }
      },
      {
        id: "s1-bouldering",
        displaySrc: "assets/personal/torn/s1-bouldering.webp",
        fullSrc: "assets/personal/zine/s1-bouldering.webp",
        kind: "torn-img",
        caption: { jp: "上へ。 · ボルダリング見習い", zh: "向上去。 · 抱石初心者", en: "Upward · Bouldering Rookie" },
        pos: { left: 61.5, top: 75.8, width: 31.8, rot: 2.5, z: 6 }
      }
    ]
  },

  // =========================================================================
  // SPREAD 2 — JAPAN MOMENTS (Bold Edge-Hugging Headlines + Micro Notes)
  // =========================================================================
  spread2: {
    titleImg: "assets/personal/elements/title-japan-moments.webp",
    titleJp: { jp: "日本の瞬間", zh: "日本瞬间", en: "Everyday Japan" },
    sub: {
      jp: "東京の季節を、フィルムと素顔で。",
      zh: "用胶片与素颜，收藏日本的四季。",
      en: "Seasons in Japan, on 35mm & off-guard."
    },

    patches: [
      { kind: "grid-blue", pos: { left: 67.8, top: 23.2, width: 29.2, height: 47.5, rot: 1.6, z: 2 } },
      { kind: "stripe-warm", pos: { left: 2.4, top: 78.2, width: 23.5, height: 18.8, rot: -2.4, z: 2 } }
    ],

    clips: [
      { color: "gold", pos: { left: 12.2, top: 82.8, width: 2.5, rot: 8, z: 14 } },
      { color: "gold", pos: { left: 74.5, top: 74.5, width: 2.4, rot: -10, z: 14 } }
    ],

    ornaments: [
      { src: "assets/personal/elements/el-ink-twinstars.webp", pos: { left: 28.5, top: 25.0, width: 8.5, rot: -7, z: 7 } },
      { src: "assets/personal/elements/el-crayon-star-lg.webp", pos: { left: 59.2, top: 24.8, width: 6.0, rot: 12, z: 8 } },
      { src: "assets/personal/elements/el-wave.webp", pos: { left: 45.8, top: 51.2, width: 5.8, rot: -3, z: 10 } },
      { src: "assets/personal/elements/el-ink-goldfish.webp", pos: { left: 85.2, top: 75.8, width: 9.6, rot: 6, z: 8 } }
    ],

    labels: [
      {
        id: "lbl-film",
        beforeItem: "s2-film-sunset",
        kind: "sub",
        halo: true,
        text: { jp: "35mm film rolls", zh: "35mm 胶片", en: "35mm film rolls" },
        iconAfter: "assets/personal/elements/el-sparkle.webp",
        tone: "cobalt",
        size: "micro-bold",
        pos: { left: 42.2, top: 18.6, rot: -2.2, z: 16 }
      },
      // BIG bold headline slicing across top-left edge of yukata cutout!
      {
        id: "lbl-yukata",
        beforeItem: "s2-matsuri-yukata",
        kind: "main",
        halo: true,
        text: { jp: "初めての浴衣、夏祭り。", zh: "第一次夏日祭穿浴衣", en: "First Yukata" },
        iconAfter: "assets/personal/elements/el-flower.webp",
        tone: "crimson",
        size: "hero",
        pos: { left: 2.2, top: 22.0, rot: -3.5, z: 16 }
      },
      // Bold vertical 縦書き hugging left edge of ramen + micro note hugging bottom edge!
      {
        id: "lbl-ramen-vert",
        beforeItem: "s2-matsuri-ramen",
        kind: "vertical",
        halo: true,
        text: { jp: "初めての夏祭り！", zh: "第一次夏日祭！", en: "Matsuri!" },
        tone: "charcoal",
        size: "hero-vert",
        pos: { left: 2.8, top: 58.0, rot: -2.0, z: 16 }
      },
      {
        id: "lbl-ramen-sub",
        beforeItem: "s2-matsuri-ramen",
        kind: "sub",
        halo: true,
        text: { jp: "屋台グルメ最高", zh: "夏日祭摊位美食", en: "festival street food" },
        tone: "charcoal",
        size: "micro",
        pos: { left: 6.2, top: 80.5, rot: 2.5, z: 16 }
      },
      // BIG bold headline overlapping the top rim of the red circular Hello Kitty mirror!
      {
        id: "lbl-kitty",
        beforeItem: "s2-kitty-birthday",
        kind: "main",
        halo: true,
        text: { jp: "キティちゃん生誕祭！", zh: "Hello Kitty 生诞祭", en: "Hello Kitty!" },
        iconAfter: "assets/personal/elements/el-rays.webp",
        tone: "crimson",
        size: "hero",
        pos: { left: 65.5, top: 21.8, rot: 3.4, z: 16 }
      }
    ],

    items: [
      {
        id: "s2-film-sunset",
        displaySrc: "assets/personal/zine/s2-film-sunset.webp",
        fullSrc: "assets/personal/zine/s2-film-sunset.webp",
        kind: "film",
        caption: { jp: "35mm フィルム · 夕暮れ", zh: "35mm 胶片 · 黄昏", en: "35mm Film · Sunset" },
        pos: { left: 2.2, top: 5.2, width: 20.8, rot: -4.2, z: 5 }
      },
      {
        id: "s2-film-birds",
        displaySrc: "assets/personal/zine/s2-film-birds.webp",
        fullSrc: "assets/personal/zine/s2-film-birds.webp",
        kind: "film",
        caption: { jp: "35mm フィルム · 海辺の鳥", zh: "35mm 胶片 · 飞鸟", en: "35mm Film · Birds" },
        pos: { left: 21.2, top: 1.4, width: 19.2, rot: 2.8, z: 6 }
      },
      {
        id: "s2-film-coffee-ice",
        displaySrc: "assets/personal/zine/s2-film-coffee-ice.webp",
        fullSrc: "assets/personal/zine/s2-film-coffee-ice.webp",
        kind: "film",
        caption: { jp: "35mm フィルム · アイスコーヒー", zh: "35mm 胶片 · 冰咖啡", en: "35mm Film · Iced Coffee" },
        pos: { left: 39.2, top: 4.8, width: 21.5, rot: -2.0, z: 8 }
      },
      {
        id: "s2-film-shrine",
        displaySrc: "assets/personal/zine/s2-film-shrine.webp",
        fullSrc: "assets/personal/zine/s2-film-shrine.webp",
        kind: "film",
        caption: { jp: "35mm フィルム · 神社", zh: "35mm 胶片 · 神社", en: "35mm Film · Shrine" },
        pos: { left: 59.5, top: 1.8, width: 18.4, rot: 3.4, z: 6 }
      },
      {
        id: "s2-film-aiyuzi",
        displaySrc: "assets/personal/zine/s2-film-aiyuzi.webp",
        fullSrc: "assets/personal/zine/s2-film-aiyuzi.webp",
        kind: "film",
        caption: { jp: "35mm フィルム · 街角", zh: "35mm 胶片 · 街角", en: "35mm Film · Street Corner" },
        pos: { left: 76.5, top: 5.8, width: 20.8, rot: -3.8, z: 7 }
      },
      {
        id: "s2-matsuri-yukata",
        displaySrc: "assets/personal/stickers/s2-matsuri-yukata.webp",
        fullSrc: "assets/personal/zine/s2-matsuri-yukata.webp",
        kind: "sticker",
        caption: { jp: "初めての浴衣、夏祭り。", zh: "第一次夏日祭穿浴衣", en: "First Summer Matsuri in Yukata" },
        pos: { left: 3.0, top: 24.8, width: 24.2, rot: -2.2, z: 7 }
      },
      {
        id: "s2-matsuri-shavedice",
        displaySrc: "assets/personal/stickers/s2-matsuri-shavedice.webp",
        fullSrc: "assets/personal/zine/s2-matsuri-shavedice.webp",
        kind: "sticker",
        caption: { jp: "夏祭りのかき氷", zh: "夏日祭刨冰", en: "Matsuri Shaved Ice" },
        pos: { left: 24.5, top: 41.2, width: 10.5, rot: 8.5, z: 9 }
      },
      {
        id: "s2-matsuri-ramen",
        displaySrc: "assets/personal/stickers/life-02-matsuri.webp",
        fullSrc: "assets/personal/zine/s2-matsuri-ramen.webp",
        kind: "sticker",
        caption: { jp: "初めての夏祭り！", zh: "第一次夏日祭", en: "First Summer Matsuri" },
        pos: { left: 5.4, top: 58.2, width: 18.8, rot: 2.8, z: 7 }
      },
      {
        id: "s2-kitty-birthday",
        displaySrc: "assets/personal/zine/s2-kitty-birthday.webp",
        fullSrc: "assets/personal/zine/s2-kitty-birthday.webp",
        kind: "circle",
        caption: { jp: "キティちゃん生誕祭！", zh: "Hello Kitty 生诞祭", en: "Hello Kitty Anniversary" },
        pos: { left: 70.6, top: 24.8, width: 23.2, rot: 3.6, z: 7 }
      },
      {
        id: "s2-maple-leaf",
        displaySrc: "assets/personal/stickers/s2-maple-leaf.webp",
        fullSrc: "assets/personal/zine/s2-maple-leaf.webp",
        kind: "sticker",
        caption: { jp: "東京の紅葉", zh: "东京红叶", en: "Autumn Maple Leaf" },
        pos: { left: 62.2, top: 46.2, width: 12.0, rot: -12, z: 9 }
      },
      {
        id: "s2-icecream",
        displaySrc: "assets/personal/stickers/s2-icecream.webp",
        fullSrc: "assets/personal/zine/s2-icecream.webp",
        kind: "sticker",
        caption: { jp: "ソフトクリームの時間", zh: "冰淇淋时光", en: "Soft-Serve Break" },
        pos: { left: 74.0, top: 46.5, width: 22.2, rot: -3.2, z: 7 }
      },
      {
        id: "s2-sakura-night",
        displaySrc: "assets/personal/torn/s2-sakura-night.webp",
        fullSrc: "assets/personal/zine/s2-sakura-night.webp",
        kind: "torn-img",
        caption: { jp: "夜桜", zh: "夜樱", en: "Night Sakura" },
        pos: { left: 24.2, top: 61.5, width: 16.5, rot: 2.2, z: 5 }
      },
      {
        id: "s2-rainbow-beer",
        displaySrc: "assets/personal/stickers/s2-rainbow-beer.webp",
        fullSrc: "assets/personal/zine/s2-rainbow-beer.webp",
        kind: "sticker",
        caption: { jp: "夏の日と生ビール", zh: "夏日与生啤", en: "Summer Rainbow & Draft Beer" },
        pos: { left: 39.2, top: 57.5, width: 18.5, rot: -5.0, z: 9 }
      },
      {
        id: "s2-ccd-peace",
        displaySrc: "assets/personal/zine/s2-ccd-peace.webp",
        fullSrc: "assets/personal/zine/s2-ccd-peace.webp",
        kind: "print",
        crop: "landscape",
        caption: { jp: "CCD スナップ", zh: "CCD 日常", en: "CCD Snap" },
        pos: { left: 3.5, top: 85.2, width: 18.5, rot: -3.2, z: 6 }
      },
      {
        id: "s2-park-sky",
        displaySrc: "assets/personal/torn/s2-park-sky.webp",
        fullSrc: "assets/personal/zine/s2-park-sky.webp",
        kind: "torn-img",
        caption: { jp: "東京の空", zh: "公园与天空", en: "Tokyo Park Sky" },
        pos: { left: 23.2, top: 82.0, width: 27.0, rot: 2.0, z: 6 }
      },
      {
        id: "s2-nobody-knows",
        displaySrc: "assets/personal/torn/s2-nobody-knows.webp",
        fullSrc: "assets/personal/zine/s2-nobody-knows.webp",
        kind: "torn-img",
        caption: { jp: "映画のある日常", zh: "电影瞬间", en: "Cinema Moment" },
        pos: { left: 50.8, top: 78.0, width: 16.5, rot: -2.2, z: 5 }
      },
      {
        id: "s2-lift-shadow",
        displaySrc: "assets/personal/zine/s2-lift-shadow.webp",
        fullSrc: "assets/personal/zine/s2-lift-shadow.webp",
        kind: "print",
        crop: "portrait",
        caption: { jp: "リフトの影", zh: "缆车光影", en: "Ski Lift Shadow" },
        pos: { left: 68.2, top: 76.2, width: 15.5, rot: 3.4, z: 6 }
      }
    ]
  },

  // =========================================================================
  // SPREAD 3 — CHEERS / KANPAI (Organic Staggered Collage · All 17 Photos!)
  // =========================================================================
  spread3: {
    titleImg: "assets/personal/elements/title-cheers.webp",
    exclImg: "assets/personal/elements/el-excl.webp",
    picnicImg: "assets/personal/elements/el-ink-picnic.webp",
    titleJp: { jp: "乾杯！", zh: "碰杯！", en: "KANPAI" },
    quote: {
      jp: "乾杯は、魂を共鳴させるための物理的なショートカット。\n明日は明日の風が吹く、今日は今日の酒を飲む。",
      zh: "碰杯，人类试图达成精神共鸣的物理途径，\n不知不觉在日本也有了这么多『碰杯』的瞬间。\n明天自有明天的风吹，今天且喝今天的酒。",
      en: "Clinking glasses—humanity's physical shortcut to spiritual resonance.\nTomorrow's wind will blow tomorrow; tonight, we drink tonight's sake."
    },
    patches: [
      { kind: "warm-note", pos: { left: 1.4, top: 19.8, width: 31.4, height: 32.2, rot: -1.4, z: 2 } }
    ],
    clips: [
      { color: "gold", pos: { left: 9.8, top: 19.2, width: 2.8, rot: -8, z: 14 } }
    ],
    ornaments: [
      { src: "assets/personal/elements/el-scribble.webp", pos: { left: 2.2, top: 89.8, width: 6.0, rot: -8, z: 4 } },
      { src: "assets/personal/elements/el-crayon-star-sm.webp", pos: { left: 89.2, top: 89.8, width: 5.0, rot: 10, z: 8 } }
    ],
    footerSign: {
      jp: "17 kanpai moments in Japan, and counting...",
      zh: "在日本的 17 个碰杯瞬间，未完待续...",
      en: "17 cheers moments in Japan, and counting..."
    },
    items: [
      {
        id: "s3-cheers-teacher",
        displaySrc: "assets/personal/zine/s3-cheers-teacher.webp",
        fullSrc: "assets/personal/zine/s3-cheers-teacher.webp",
        kind: "polaroid",
        polaroidIcon: "assets/personal/elements/el-smile.webp",
        polaroidNote: {
          jp: "先生、数十年ぶりの「歩き飲み」！",
          zh: "老师阔别几十年的「边走边喝」！",
          en: "Sensei's first street-walk beer in decades!"
        },
        caption: {
          jp: "先生、数十年ぶりの「歩き飲み」！",
          zh: "老师阔别几十年的「边走边喝」！",
          en: "Sensei's first street-walk beer in decades!"
        },
        pos: { left: 2.6, top: 21.0, width: 28.4, rot: -2.2, z: 8 }
      },
      {
        id: "s3-cheers-01-izakaya7",
        displaySrc: "assets/personal/torn/s3-cheers-01-izakaya7.webp",
        fullSrc: "assets/personal/zine/s3-cheers-01-izakaya7.webp",
        kind: "torn-img",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 45.2, top: 19.6, width: 24.5, rot: -2.4, z: 5 }
      },
      {
        id: "s3-cheers-02-chiikawa",
        displaySrc: "assets/personal/stickers/cheers-02-chiikawa.webp",
        fullSrc: "assets/personal/zine/s3-cheers-02-chiikawa.webp",
        kind: "sticker",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 32.2, top: 21.6, width: 15.6, rot: 5.5, z: 10 }
      },
      {
        id: "s3-cheers-06-bonfire",
        displaySrc: "assets/personal/torn/s3-cheers-06-bonfire.webp",
        fullSrc: "assets/personal/zine/s3-cheers-06-bonfire.webp",
        kind: "torn-img",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 72.5, top: 20.8, width: 23.8, rot: 3.4, z: 6 }
      },
      {
        id: "s3-cheers-05-sake4",
        displaySrc: "assets/personal/zine/s3-cheers-05-sake4.webp",
        fullSrc: "assets/personal/zine/s3-cheers-05-sake4.webp",
        kind: "print",
        crop: "cheers-sq",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 33.4, top: 36.2, width: 20.6, rot: -3.0, z: 5 }
      },
      {
        id: "s3-cheers-03-picnic",
        displaySrc: "assets/personal/torn/s3-cheers-03-picnic.webp",
        fullSrc: "assets/personal/zine/s3-cheers-03-picnic.webp",
        kind: "torn-img",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 52.8, top: 33.5, width: 19.0, rot: 4.5, z: 7 }
      },
      {
        id: "s3-cheers-04-ktv",
        displaySrc: "assets/personal/zine/s3-cheers-04-ktv.webp",
        fullSrc: "assets/personal/zine/s3-cheers-04-ktv.webp",
        kind: "print",
        crop: "cheers-wide",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 71.8, top: 39.2, width: 24.0, rot: -2.8, z: 6 }
      },
      {
        id: "s3-cheers-07-cafe5",
        displaySrc: "assets/personal/zine/s3-cheers-07-cafe5.webp",
        fullSrc: "assets/personal/zine/s3-cheers-07-cafe5.webp",
        kind: "print",
        crop: "cheers-sq",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 2.6, top: 53.6, width: 21.8, rot: 2.8, z: 5 }
      },
      {
        id: "s3-cheers-10-mugs",
        displaySrc: "assets/personal/torn/s3-cheers-10-mugs.webp",
        fullSrc: "assets/personal/zine/s3-cheers-10-mugs.webp",
        kind: "torn-img",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 22.0, top: 51.8, width: 20.2, rot: -4.2, z: 7 }
      },
      {
        id: "s3-cheers-08-candle",
        displaySrc: "assets/personal/zine/s3-cheers-08-candle.webp",
        fullSrc: "assets/personal/zine/s3-cheers-08-candle.webp",
        kind: "print",
        crop: "cheers-sq",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 40.5, top: 55.2, width: 19.6, rot: 2.4, z: 5 }
      },
      {
        id: "s3-cheers-16-draft6",
        displaySrc: "assets/personal/zine/s3-cheers-16-draft6.webp",
        fullSrc: "assets/personal/zine/s3-cheers-16-draft6.webp",
        kind: "print",
        crop: "cheers-sq",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 60.4, top: 53.8, width: 21.4, rot: -2.6, z: 6 }
      },
      {
        id: "s3-cheers-11-ochoko",
        displaySrc: "assets/personal/stickers/s3-cheers-11-ochoko.webp",
        fullSrc: "assets/personal/zine/s3-cheers-11-ochoko.webp",
        kind: "sticker",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 81.2, top: 54.4, width: 15.6, rot: 8.0, z: 10 }
      },
      {
        id: "s3-cheers-09-home",
        displaySrc: "assets/personal/zine/s3-cheers-09-home.webp",
        fullSrc: "assets/personal/zine/s3-cheers-09-home.webp",
        kind: "print",
        crop: "cheers-sq",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 3.8, top: 72.8, width: 19.4, rot: -3.5, z: 5 }
      },
      {
        id: "s3-cheers-13-roundtable",
        displaySrc: "assets/personal/torn/s3-cheers-13-roundtable.webp",
        fullSrc: "assets/personal/zine/s3-cheers-13-roundtable.webp",
        kind: "torn-img",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 22.8, top: 70.4, width: 21.5, rot: 2.6, z: 6 }
      },
      {
        id: "s3-cheers-12-cans",
        displaySrc: "assets/personal/stickers/s3-cheers-12-cans.webp",
        fullSrc: "assets/personal/zine/s3-cheers-12-cans.webp",
        kind: "sticker",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 43.2, top: 71.2, width: 15.0, rot: -6.0, z: 10 }
      },
      {
        id: "s3-cheers-14-sashimi",
        displaySrc: "assets/personal/zine/s3-cheers-14-sashimi.webp",
        fullSrc: "assets/personal/zine/s3-cheers-14-sashimi.webp",
        kind: "print",
        crop: "cheers-sq",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 57.6, top: 73.2, width: 19.8, rot: 3.0, z: 5 }
      },
      {
        id: "s3-cheers-15-drinks",
        displaySrc: "assets/personal/zine/s3-cheers-15-drinks.webp",
        fullSrc: "assets/personal/zine/s3-cheers-15-drinks.webp",
        kind: "print",
        crop: "cheers-sq",
        caption: { jp: "乾杯！", zh: "碰杯！", en: "Cheers!" },
        pos: { left: 77.2, top: 74.6, width: 19.4, rot: -3.2, z: 6 }
      }
    ]
  }
};
