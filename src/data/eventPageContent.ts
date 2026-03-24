export const eventPageContent = {
  brand: {
    topLabel: "AOMORI DENTAL ALUMNI",
    japaneseName: "青森歯科医療専門学校",
    englishName: "DENTAL HYGIENIST ALUMNI",
    subheading: "歯科衛生士科同窓会",
  },
  event: {
    eyebrow: "2026 ALUMNI PARTY",
    title: "同窓会総会記念\n・パーティー",
    dateYear: "2026",
    date: "11.14",
    weekday: "土",
    time: "開催時間はご案内にてお知らせします",
    venue: "アップルパレス青森",
    calendarTitle: "青森歯科医療専門学校 歯科衛生士科同窓会 総会・パーティー",
    calendarStart: "20261114",
    calendarEnd: "20261115",
    calendarLocation: "アップルパレス青森（青森県青森市本町5丁目1-5）",
  },
  intro: {
    body:
      "青森歯科医療専門学校歯科衛生士科同窓会の皆さまへ、同窓会総会記念パーティーのご案内です。\n\n懐かしい仲間との再会を楽しみながら、近況を語り合うひとときをご一緒ください。",
    socialLabel: "学校公式サイト",
    socialUrl: "https://www.aomori-dental.ac.jp/",
  },
  message: {
    heading: "再会を祝うひととき",
    body:
      "同窓生の皆さまが集い、つながりを深める\n記念の場として準備を進めています。\n\nご多用中のところ誠に恐れ入りますが、\nぜひご出席賜りますよう\n心よりお願い申し上げます。",
  },
  access: {
    mapEmbedUrl:
      "https://maps.google.com/maps?q=%E3%82%A2%E3%83%83%E3%83%97%E3%83%AB%E3%83%91%E3%83%AC%E3%82%B9%E9%9D%92%E6%A3%AE+%E9%9D%92%E6%A3%AE%E7%9C%8C%E9%9D%92%E6%A3%AE%E5%B8%82%E6%9C%AC%E7%94%BA5%E4%B8%81%E7%9B%AE1-5&output=embed&hl=ja",
    venueLabel: "アップルパレス青森",
    address: "〒030-0802 青森県青森市本町5丁目1-5",
    phone: "017-723-5610",
    parking: "会場周辺に有料駐車場あり（近隣コインパーキング利用可）",
  },
  links: {
    label: "出欠フォームはこちら",
    // GASデプロイ後のウェブアプリURLを設定してください（gas/Code.gs 参照）
    gasFormUrl: "https://script.google.com/macros/s/AKfycbxoJWXA3nWGhSH7e9bqKOc0zhT5UvRPTuNpCDFlB8iIo2MEAYMz4Rp7D2mX0GNFwFiZDA/exec",
    iframeTitle: "青森歯科医療専門学校歯科衛生士科同窓会 出欠フォーム",
  },
  gallery: {
    heading: "思い出のギャラリー",
    subheading: "MEMORIES",
    items: [
      { caption: "同窓生との再会", year: "2023", photoIndex: 1 },
      { caption: "懇親会の様子", year: "2023", photoIndex: 2 },
      { caption: "恩師とのひととき", year: "2022", photoIndex: 3 },
      { caption: "記念撮影", year: "2022", photoIndex: 4 },
      { caption: "賑わうパーティー会場", year: "2021", photoIndex: 5 },
      { caption: "同期との集い", year: "2021", photoIndex: 6 },
    ],
  },
  rsvp: {
    heading: "出欠のご回答",
    eyebrow: "RSVP",
    body: "ご出席・欠席のご連絡をお願いいたします。\n下記のボタンよりフォームにアクセスし、ご回答をお願いいたします。",
    buttonLabel: "出欠フォームへ進む",
    deadline: "2026年10月1日（木）",
    deadlineIso: "2026-10-01T23:59:59",
    shareText: "【青森歯科医療専門学校 歯科衛生士科同窓会】2026年11月14日(土) アップルパレス青森にて同窓会パーティーを開催します！ぜひご参加ください。",
  },
  faq: [
    {
      question: "服装はどのようなものが適切ですか？",
      answer: "平服でお越しください。特に服装の制限はありませんが、パーティーにふさわしいカジュアルフォーマルを目安にしていただけると幸いです。",
    },
    {
      question: "お子様連れでの参加はできますか？",
      answer: "大変恐れ入りますが、会場の都合上、当日はお子様連れでのご参加はご遠慮いただいております。ご理解のほどよろしくお願い申し上げます。",
    },
    {
      question: "参加費はいくらですか？",
      answer: "参加費については、ご案内状にてお知らせいたします。詳細が決まり次第、別途ご連絡いたします。",
    },
    {
      question: "欠席の場合も連絡が必要ですか？",
      answer: "はい、準備の都合上、欠席の場合もフォームよりご回答をお願いいたします。締切は2026年10月1日（木）です。",
    },
    {
      question: "会場への駐車場はありますか？",
      answer: "会場周辺に有料のコインパーキングがございます。公共交通機関のご利用もぜひご検討ください。青森駅から徒歩約15分です。",
    },
    {
      question: "当日の緊急連絡先を教えてください。",
      answer: "当日はアップルパレス青森（017-723-5610）までご連絡ください。また、ご案内状に担当者の連絡先も記載いたします。",
    },
  ],
  assets: {
    logo: "/assets/logo-placeholder.svg",
    heroIllustration: "/assets/hero-placeholder.svg",
    leafImages: ["/assets/leaf-1.svg", "/assets/leaf-2.svg", "/assets/leaf-3.svg"],
  },
} as const;
