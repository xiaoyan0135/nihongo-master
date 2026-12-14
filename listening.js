// ══════════════════════════════════════════════
// I18N HELPER
// ══════════════════════════════════════════════
// Ambil string terjemahan dari translations.js (di-expose sebagai window.i18n
// oleh <script type="module"> di listening.html). vars memungkinkan template
// seperti "Sisa {n}× lagi" -> t("lst_audioHintRemaining", { n: 2 }).
// Pilih field multi-bahasa pada data konten (VOCAB_CATS, dst).
// Menerima objek seperti { id: "...", en: "..." } ATAU string biasa (untuk
// data yang belum dikonversi ke multi-bahasa), dan selalu mengembalikan string.
// Terjemahkan judul soal JLPT ("もんだい1 — Soal 3") sesuai bahasa aktif.
// もんだいN tetap (istilah Jepang universal), hanya kata "Soal"/"Question" yang diterjemahkan.
function jlptTitle(rawTitle) {
  if (!rawTitle) return "";
  const m = rawTitle.match(/^(もんだい\d+)\s*—\s*.*?(\d+)\s*$/);
  if (!m) return rawTitle;
  return `${m[1]} — ${t("lst_soalWord")} ${m[2]}`;
}

function tl(field) {
  if (field == null) return "";
  const lang =
    window.i18n && window.i18n.getCurrentLang
      ? window.i18n.getCurrentLang()
      : "id";
  // Shared content-translation lookup (quiz texts live in translations.js,
  // keyed by their Indonesian source string). Exposed via window.i18n.
  const lookup =
    window.i18n && window.i18n.getQuizText ? window.i18n.getQuizText : null;
  if (typeof field === "string") {
    return (lookup && lookup(field, lang)) || field;
  }
  // Prefer an inline translation if present; otherwise fall back to the shared
  // map (matched on field.id), then en / id.
  return (
    field[lang] ||
    (lookup && field.id && lookup(field.id, lang)) ||
    field.en ||
    field.id ||
    Object.values(field)[0] ||
    ""
  );
}

function t(key, vars) {
  let str =
    window.i18n && window.i18n.getTranslation
      ? window.i18n.getTranslation(key)
      : key;
  if (vars) {
    Object.keys(vars).forEach((k) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]);
    });
  }
  return str;
}

// ══════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════

// Label kategori untuk badge kategori di layar Quiz (multi-bahasa)
const QUIZ_CAT_LABELS = {
  Belanja: {
    id: "Belanja",
    en: "Shopping",
    ja: "買い物",
    zh: "购物",
    ko: "쇼핑",
    vi: "Mua sắm",
    my: "စျေးဝယ်ခြင်း",
    ne: "किनमेल",
    ru: "Покупки",
    si: "සාප්පු යාම",
  },
  Kehidupan: {
    id: "Kehidupan",
    en: "Daily Life",
    ja: "生活",
    zh: "生活",
    ko: "생활",
    vi: "Đời sống",
    my: "နေ့စဉ်ဘဝ",
    ne: "जीवन",
    ru: "Повседневная жизнь",
    si: "ජීවිතය",
  },
  Perkenalan: {
    id: "Perkenalan",
    en: "Introductions",
    ja: "自己紹介",
    zh: "自我介绍",
    ko: "자기소개",
    vi: "Giới thiệu",
    my: "မိတ်ဆက်",
    ne: "परिचय",
    ru: "Знакомство",
    si: "හැඳින්වීම",
  },
  Transportasi: {
    id: "Transportasi",
    en: "Transportation",
    ja: "交通",
    zh: "交通",
    ko: "교통",
    vi: "Giao thông",
    my: "သယ်ယူပို့ဆောင်ရေး",
    ne: "यातायात",
    ru: "Транспорт",
    si: "ප්‍රවාහනය",
  },
  Sekolah: {
    id: "Sekolah",
    en: "School",
    ja: "学校",
    zh: "学校",
    ko: "학교",
    vi: "Trường học",
    my: "ကျောင်း",
    ne: "विद्यालय",
    ru: "Школа",
    si: "පාසල",
  },
  Percakapan: {
    id: "Percakapan",
    en: "Conversation",
    ja: "会話",
    zh: "会话",
    ko: "회화",
    vi: "Hội thoại",
    my: "စကားပြော",
    ne: "कुराकानी",
    ru: "Разговор",
    si: "සංවාදය",
  },
  Kosakata: {
    id: "Kosakata",
    en: "Vocabulary",
    ja: "語彙",
    zh: "词汇",
    ko: "어휘",
    vi: "Từ vựng",
    my: "ဝေါဟာရ",
    ne: "शब्दावली",
    ru: "Лексика",
    si: "වචන මාලාව",
  },
};

const VOCAB_CATS = {
  // N5
  "Kata Kerja": {
    level: "N5",
    catLabel: {
      id: "Kata Kerja",
      en: "Verbs",
      ja: "動詞",
      zh: "动词",
      ko: "동사",
      vi: "Động từ",
      my: "ကြိယာများ",
      ne: "क्रिया",
      ru: "Глаголы",
      si: "ක්‍රියා පද",
    },
    desc: {
      id: "Kosakata kata kerja (doushi) level N5",
      en: "Verb (doushi) vocabulary — N5 level",
      ja: "N5レベル動詞（doushi）語彙",
      zh: "N5级别动词（doushi）词汇",
      ko: "N5레벨동사（doushi）어휘",
      vi: "Động từ (doushi) từ vựng — cấp độ N5",
      my: "ကြိယာ (doushi) ဝေါဟာရ — အဆင့် N5",
      ne: "क्रिया (doushi) शब्दावली — स्तर N5",
      ru: "Глагол (doushi) лексика — уровень N5",
      si: "ක්‍රියා පද (doushi) වචන මාලාව — මට්ටම N5",
    },
    items: [
      {
        jp: "いく",
        romaji: "Iku",
        meaning: {
          id: "Pergi",
          en: "Go",
          ja: "行く",
          zh: "去",
          ko: "가다",
          vi: "Đi",
          my: "သွားသည်",
          ne: "जानु",
          ru: "Идти (уходить)",
          si: "යනවා",
        },
      },
      {
        jp: "くる",
        romaji: "Kuru",
        meaning: {
          id: "Datang",
          en: "Come",
          ja: "来る",
          zh: "来",
          ko: "오다",
          vi: "Đến",
          my: "လာသည်",
          ne: "आउनु",
          ru: "Приходить",
          si: "එනවා",
        },
      },
      {
        jp: "かえる",
        romaji: "Kaeru",
        meaning: {
          id: "Pulang / Kembali",
          en: "Go home / Return",
          ja: "帰る",
          zh: "回家",
          ko: "돌아가다",
          vi: "Về nhà",
          my: "အိမ်ပြန်သည်",
          ne: "फर्कनु",
          ru: "Возвращаться домой",
          si: "ආපසු යාම",
        },
      },
      {
        jp: "たべる",
        romaji: "Taberu",
        meaning: {
          id: "Makan",
          en: "Eat",
          ja: "食べる",
          zh: "吃",
          ko: "먹다",
          vi: "Ăn",
          my: "စားသည်",
          ne: "खानु",
          ru: "Есть (кушать)",
          si: "කනවා",
        },
      },
      {
        jp: "のむ",
        romaji: "Nomu",
        meaning: {
          id: "Minum",
          en: "Drink",
          ja: "飲む",
          zh: "喝",
          ko: "마시다",
          vi: "Uống",
          my: "သောက်သည်",
          ne: "पिउनु",
          ru: "Пить",
          si: "බොනවා",
        },
      },
      {
        jp: "みる",
        romaji: "Miru",
        meaning: {
          id: "Melihat / Menonton",
          en: "See / Watch",
          ja: "見る",
          zh: "看",
          ko: "보다",
          vi: "Xem",
          my: "ကြည့်သည်",
          ne: "हेर्नु",
          ru: "Смотреть",
          si: "බලනවා",
        },
      },
      {
        jp: "きく",
        romaji: "Kiku",
        meaning: {
          id: "Mendengar / Bertanya",
          en: "Hear / Ask",
          ja: "聞く",
          zh: "听／问",
          ko: "듣다／묻다",
          vi: "Nghe / Hỏi",
          my: "ကြားသည် / မေးသည်",
          ne: "सुन्नु / सोध्नु",
          ru: "Слышать / Спрашивать",
          si: "අසනවා",
        },
      },
      {
        jp: "はなす",
        romaji: "Hanasu",
        meaning: {
          id: "Berbicara",
          en: "Speak",
          ja: "話す",
          zh: "说话",
          ko: "이야기하다",
          vi: "Nói chuyện",
          my: "စကားပြောသည်",
          ne: "कुरा गर्नु",
          ru: "Говорить",
          si: "කථා කිරීම",
        },
      },
      {
        jp: "よむ",
        romaji: "Yomu",
        meaning: {
          id: "Membaca",
          en: "Read",
          ja: "読む",
          zh: "读",
          ko: "읽다",
          vi: "Đọc",
          my: "ဖတ်သည်",
          ne: "पढ्नु",
          ru: "Читать",
          si: "කියවනවා",
        },
      },
      {
        jp: "かく",
        romaji: "Kaku",
        meaning: {
          id: "Menulis",
          en: "Write",
          ja: "書く",
          zh: "写",
          ko: "쓰다",
          vi: "Viết",
          my: "ရေးသည်",
          ne: "लेख्नु",
          ru: "Писать",
          si: "ලියනවා",
        },
      },
      {
        jp: "する",
        romaji: "Suru",
        meaning: {
          id: "Melakukan",
          en: "Do",
          ja: "する",
          zh: "做",
          ko: "하다",
          vi: "Làm",
          my: "လုပ်ဆောင်သည်",
          ne: "गर्नु",
          ru: "Делать",
          si: "කිරීම",
        },
      },
      {
        jp: "ある",
        romaji: "Aru",
        meaning: {
          id: "Ada (benda mati)",
          en: "There is (inanimate)",
          ja: "ある（無生物）",
          zh: "有（无生物）",
          ko: "있다（무생물）",
          vi: "Có (đồ vật)",
          my: "ရှိသည် (အသက်မဲ့)",
          ne: "छ (निर्जीव)",
          ru: "Есть (неодуш.)",
          si: "තිබේ (අජීවී)",
        },
      },
      {
        jp: "いる",
        romaji: "Iru",
        meaning: {
          id: "Ada (makhluk hidup)",
          en: "There is (living being)",
          ja: "いる（生物）",
          zh: "有（生物）",
          ko: "있다（생물）",
          vi: "Có (sinh vật)",
          my: "ရှိသည် (သက်ရှိ)",
          ne: "छ (सजीव)",
          ru: "Есть (одуш.)",
          si: "සිටී (ජීවී)",
        },
      },
      {
        jp: "かう",
        romaji: "Kau",
        meaning: {
          id: "Membeli",
          en: "Buy",
          ja: "買う",
          zh: "买",
          ko: "사다",
          vi: "Mua",
          my: "ဝယ်သည်",
          ne: "किन्नु",
          ru: "Покупать",
          si: "මිලට ගැනීම",
        },
      },
      {
        jp: "うる",
        romaji: "Uru",
        meaning: {
          id: "Menjual",
          en: "Sell",
          ja: "売る",
          zh: "卖",
          ko: "팔다",
          vi: "Bán",
          my: "ရောင်းသည်",
          ne: "बेच्नु",
          ru: "Продавать",
          si: "විකුණනවා",
        },
      },
      {
        jp: "おきる",
        romaji: "Okiru",
        meaning: {
          id: "Bangun tidur",
          en: "Wake up",
          ja: "起きる",
          zh: "起床",
          ko: "일어나다",
          vi: "Thức dậy",
          my: "အိပ်ရာမှ နိုးထသည်",
          ne: "ब्युँझनु",
          ru: "Просыпаться",
          si: "අවදි වීම",
        },
      },
      {
        jp: "ねる",
        romaji: "Neru",
        meaning: {
          id: "Tidur",
          en: "Sleep",
          ja: "寝る",
          zh: "睡觉",
          ko: "자다",
          vi: "Ngủ",
          my: "အိပ်သည်",
          ne: "सुत्नु",
          ru: "Спать",
          si: "නිදාගන්නවා",
        },
      },
      {
        jp: "はたらく",
        romaji: "Hataraku",
        meaning: {
          id: "Bekerja",
          en: "Work",
          ja: "働く",
          zh: "工作",
          ko: "일하다",
          vi: "Làm việc",
          my: "အလုပ်လုပ်သည်",
          ne: "काम गर्नु",
          ru: "Работать",
          si: "වැඩ කිරීම",
        },
      },
      {
        jp: "あそぶ",
        romaji: "Asobu",
        meaning: {
          id: "Bermain",
          en: "Play",
          ja: "遊ぶ",
          zh: "玩",
          ko: "놀다",
          vi: "Chơi",
          my: "ကစားသည်",
          ne: "खेल्नु",
          ru: "Играть",
          si: "සෙල්ලම් කිරීම",
        },
      },
      {
        jp: "わかる",
        romaji: "Wakaru",
        meaning: {
          id: "Mengerti",
          en: "Understand",
          ja: "分かる",
          zh: "明白",
          ko: "이해하다",
          vi: "Hiểu",
          my: "နားလည်သည်",
          ne: "बुझ्नु",
          ru: "Понимать",
          si: "තේරුම් ගැනීම",
        },
      },
    ],
  },
  "Kata Sifat I": {
    level: "N5",
    catLabel: {
      id: "Kata Sifat I",
      en: "I-Adjectives",
      ja: "い形容詞",
      zh: "い形容词",
      ko: "い형용사",
      vi: "Tính từ đuôi I",
      my: "i-နာမဝိသေသန",
      ne: "i-विशेषण",
      ru: "I-прилагательные",
      si: "i-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -i (i-keiyoushi) level N5",
      en: "I-adjective (i-keiyoushi) vocabulary — N5 level",
      ja: "N5レベルい形容詞（i-keiyoushi）語彙",
      zh: "N5级别い形容词（i-keiyoushi）词汇",
      ko: "N5레벨い형용사（i-keiyoushi）어휘",
      vi: "Tính từ đuôi i (i-keiyoushi) từ vựng — cấp độ N5",
      my: "i-နာမဝိသေသန (i-keiyoushi) ဝေါဟာရ — အဆင့် N5",
      ne: "i-विशेषण (i-keiyoushi) शब्दावली — स्तर N5",
      ru: "I-прилагательное (i-keiyoushi) лексика — уровень N5",
      si: "i-විශේෂණ (i-keiyoushi) වචන මාලාව — මට්ටම N5",
    },
    items: [
      {
        jp: "やすい",
        romaji: "Yasui",
        meaning: {
          id: "Murah",
          en: "Cheap",
          ja: "安い",
          zh: "便宜",
          ko: "싸다",
          vi: "Rẻ",
          my: "ဈေးပေါသော",
          ne: "सस्तो",
          ru: "Дешёвый",
          si: "ලාභ",
        },
      },
      {
        jp: "たかい",
        romaji: "Takai",
        meaning: {
          id: "Mahal / Tinggi",
          en: "Expensive / Tall",
          ja: "高い",
          zh: "贵／高",
          ko: "비싸다／높다",
          vi: "Đắt / Cao",
          my: "ဈေးကြီးသော / မြင့်သော",
          ne: "महँगो / अग्लो",
          ru: "Дорогой / Высокий",
          si: "මිල අධික / උස්",
        },
      },
      {
        jp: "おおきい",
        romaji: "Ookii",
        meaning: {
          id: "Besar",
          en: "Big",
          ja: "大きい",
          zh: "大",
          ko: "크다",
          vi: "To",
          my: "ကြီး",
          ne: "ठूलो",
          ru: "Большой",
          si: "විශාල",
        },
      },
      {
        jp: "ちいさい",
        romaji: "Chiisai",
        meaning: {
          id: "Kecil",
          en: "Small",
          ja: "小さい",
          zh: "小",
          ko: "작다",
          vi: "Nhỏ",
          my: "သေး",
          ne: "सानो",
          ru: "Маленький",
          si: "කුඩා",
        },
      },
      {
        jp: "あたらしい",
        romaji: "Atarashii",
        meaning: {
          id: "Baru",
          en: "New",
          ja: "新しい",
          zh: "新的",
          ko: "새롭다",
          vi: "Mới",
          my: "အသစ်",
          ne: "नयाँ",
          ru: "Новый",
          si: "අලුත්",
        },
      },
      {
        jp: "ふるい",
        romaji: "Furui",
        meaning: {
          id: "Lama / Tua (barang)",
          en: "Old (object)",
          ja: "古い",
          zh: "旧（物品）",
          ko: "오래된（물건）",
          vi: "Cũ (đồ vật)",
          my: "ဟောင်းနွမ်း (ပစ္စည်း)",
          ne: "पुरानो (वस्तु)",
          ru: "Старый (вещь)",
          si: "පරණ (භාණ්ඩ)",
        },
      },
      {
        jp: "いい",
        romaji: "Ii",
        meaning: {
          id: "Bagus",
          en: "Good",
          ja: "いい",
          zh: "好",
          ko: "좋다",
          vi: "Tốt",
          my: "ကောင်းသော",
          ne: "राम्रो",
          ru: "Хороший",
          si: "හොඳයි",
        },
      },
      {
        jp: "わるい",
        romaji: "Warui",
        meaning: {
          id: "Buruk",
          en: "Bad",
          ja: "悪い",
          zh: "不好",
          ko: "나쁘다",
          vi: "Xấu",
          my: "ဆိုးရွား",
          ne: "नराम्रो",
          ru: "Плохой",
          si: "නරක",
        },
      },
      {
        jp: "おもしろい",
        romaji: "Omoshiroi",
        meaning: {
          id: "Menarik",
          en: "Interesting",
          ja: "面白い",
          zh: "有趣",
          ko: "재미있다",
          vi: "Thú vị",
          my: "စိတ်ဝင်စားဖွယ်",
          ne: "रोचक",
          ru: "Интересный",
          si: "රසවත්",
        },
      },
      {
        jp: "つまらない",
        romaji: "Tsumaranai",
        meaning: {
          id: "Membosankan",
          en: "Boring",
          ja: "つまらない",
          zh: "无聊",
          ko: "지루한",
          vi: "Nhàm chán",
          my: "ငြီးငွေ့ဖွယ်",
          ne: "वाक्कलाग्दो",
          ru: "Скучный",
          si: "කම්මැලි",
        },
      },
      {
        jp: "むずかしい",
        romaji: "Muzukashii",
        meaning: {
          id: "Sulit",
          en: "Difficult",
          ja: "難しい",
          zh: "难",
          ko: "어렵다",
          vi: "Khó",
          my: "ခက်ခဲသော",
          ne: "गाह्रो",
          ru: "Трудный",
          si: "අමාරු",
        },
      },
      {
        jp: "やさしい",
        romaji: "Yasashii",
        meaning: {
          id: "Mudah / Baik hati",
          en: "Easy / Kind-hearted",
          ja: "優しい",
          zh: "温和／善良",
          ko: "상냥한",
          vi: "Dễ tính / Tốt bụng",
          my: "ကြင်နာသော",
          ne: "सजिलो / दयालु",
          ru: "Лёгкий / Добросердечный",
          si: "සුහද",
        },
      },
      {
        jp: "あつい",
        romaji: "Atsui",
        meaning: {
          id: "Panas",
          en: "Hot",
          ja: "暑い",
          zh: "热",
          ko: "덥다",
          vi: "Nóng",
          my: "ပူသော",
          ne: "तातो",
          ru: "Жаркий",
          si: "උණුසුම්",
        },
      },
      {
        jp: "さむい",
        romaji: "Samui",
        meaning: {
          id: "Dingin (udara)",
          en: "Cold (weather)",
          ja: "寒い（天気）",
          zh: "冷（天气）",
          ko: "춥다（날씨）",
          vi: "Lạnh (thời tiết)",
          my: "အေးသော (ရာသီဥတု)",
          ne: "जाडो (मौसम)",
          ru: "Холодный (погода)",
          si: "සීතල (කාලගුණය)",
        },
      },
      {
        jp: "つめたい",
        romaji: "Tsumetai",
        meaning: {
          id: "Dingin (benda)",
          en: "Cold (object)",
          ja: "冷たい（もの）",
          zh: "冷（物）",
          ko: "차갑다（물건）",
          vi: "Lạnh (đồ vật)",
          my: "အေးသော (အရာဝတ္ထု)",
          ne: "चिसो (वस्तु)",
          ru: "Холодный (предмет)",
          si: "සිසිල් (වස්තුව)",
        },
      },
      {
        jp: "おいしい",
        romaji: "Oishii",
        meaning: {
          id: "Enak",
          en: "Delicious",
          ja: "おいしい",
          zh: "好吃",
          ko: "맛있다",
          vi: "Ngon",
          my: "အရသာရှိသော",
          ne: "मिठो",
          ru: "Вкусный",
          si: "රසවත්",
        },
      },
      {
        jp: "はやい",
        romaji: "Hayai",
        meaning: {
          id: "Cepat / Awal",
          en: "Fast / Early",
          ja: "はやい",
          zh: "快／早",
          ko: "빠른／이른",
          vi: "Nhanh / Sớm",
          my: "မြန်သော / စောသော",
          ne: "छिटो / चाँडो",
          ru: "Быстрый / Ранний",
          si: "ඉක්මන් / කලින්",
        },
      },
      {
        jp: "おそい",
        romaji: "Osoi",
        meaning: {
          id: "Lambat / Terlambat",
          en: "Slow / Late",
          ja: "遅い",
          zh: "慢／迟到",
          ko: "느린／늦은",
          vi: "Chậm / Trễ",
          my: "နှေးကွေးသော / နောက်ကျသော",
          ne: "ढिलो",
          ru: "Медленный / Опаздывающий",
          si: "ප්‍රමාද",
        },
      },
      {
        jp: "ながい",
        romaji: "Nagai",
        meaning: {
          id: "Panjang",
          en: "Long",
          ja: "長い",
          zh: "长",
          ko: "길다",
          vi: "Dài",
          my: "ရှည်",
          ne: "लामो",
          ru: "Длинный",
          si: "දිගු",
        },
      },
      {
        jp: "みじかい",
        romaji: "Mijikai",
        meaning: {
          id: "Pendek",
          en: "Short",
          ja: "短い",
          zh: "短",
          ko: "짧다",
          vi: "Ngắn",
          my: "တို",
          ne: "छोटो",
          ru: "Короткий",
          si: "කෙටි",
        },
      },
    ],
  },
  "Kata Sifat Na": {
    level: "N5",
    catLabel: {
      id: "Kata Sifat Na",
      en: "Na-Adjectives",
      ja: "な形容詞",
      zh: "な形容词",
      ko: "な형용사",
      vi: "Tính từ đuôi Na",
      my: "na-နာမဝိသေသန",
      ne: "na-विशेषण",
      ru: "Na-прилагательные",
      si: "na-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -na (na-keiyoushi) level N5",
      en: "Na-adjective (na-keiyoushi) vocabulary — N5 level",
      ja: "N5レベルな形容詞（na-keiyoushi）語彙",
      zh: "N5级别な形容词（na-keiyoushi）词汇",
      ko: "N5레벨な형용사（na-keiyoushi）어휘",
      vi: "Tính từ đuôi na (na-keiyoushi) từ vựng — cấp độ N5",
      my: "na-နာမဝိသေသန (na-keiyoushi) ဝေါဟာရ — အဆင့် N5",
      ne: "na-विशेषण (na-keiyoushi) शब्दावली — स्तर N5",
      ru: "Na-прилагательное (na-keiyoushi) лексика — уровень N5",
      si: "na-විශේෂණ (na-keiyoushi) වචන මාලාව — මට්ටම N5",
    },
    items: [
      {
        jp: "げんき",
        romaji: "Genki",
        meaning: {
          id: "Sehat / Bersemangat",
          en: "Healthy / Energetic",
          ja: "元気な",
          zh: "精神好",
          ko: "활기찬",
          vi: "Khỏe khoắn / Hăng hái",
          my: "ကျန်းမာဖျတ်လတ်သော",
          ne: "स्वस्थ / उत्साही",
          ru: "Здоровый / Энергичный",
          si: "සෞඛ්‍ය සම්පන්න / ශක්තිමත්",
        },
      },
      {
        jp: "しずか",
        romaji: "Shizuka",
        meaning: {
          id: "Tenang / Sepi",
          en: "Quiet",
          ja: "静かな",
          zh: "安静",
          ko: "조용한",
          vi: "Yên tĩnh",
          my: "တိတ်ဆိတ်သော",
          ne: "शान्त (चुपचाप)",
          ru: "Тихий",
          si: "නිහඬ",
        },
      },
      {
        jp: "にぎやか",
        romaji: "Nigiyaka",
        meaning: {
          id: "Ramai",
          en: "Lively / Crowded",
          ja: "にぎやかな",
          zh: "热闹",
          ko: "북적이는",
          vi: "Nhộn nhịp",
          my: "ဆူညံသော",
          ne: "चहलपहलपूर्ण",
          ru: "Оживлённый",
          si: "ජනාකීර්ණ",
        },
      },
      {
        jp: "きれい",
        romaji: "Kirei",
        meaning: {
          id: "Cantik / Bersih",
          en: "Pretty / Clean",
          ja: "きれいな",
          zh: "漂亮／干净",
          ko: "예쁜／깨끗한",
          vi: "Đẹp / Sạch",
          my: "လှပသော / သန့်ရှင်းသော",
          ne: "राम्रो / सफा",
          ru: "Красивый / Чистый",
          si: "ලස්සන / පිරිසිදු",
        },
      },
      {
        jp: "ゆうめい",
        romaji: "Yuumei",
        meaning: {
          id: "Terkenal",
          en: "Famous",
          ja: "有名な",
          zh: "有名",
          ko: "유명한",
          vi: "Nổi tiếng",
          my: "နာမည်ကြီးသော",
          ne: "प्रसिद्ध",
          ru: "Известный",
          si: "ප්‍රසිද්ධ",
        },
      },
      {
        jp: "しんせつ",
        romaji: "Shinsetsu",
        meaning: {
          id: "Ramah / Baik hati",
          en: "Friendly / Kind-hearted",
          ja: "親切な",
          zh: "友善",
          ko: "친절한",
          vi: "Thân thiện / Tốt bụng",
          my: "ခင်မင်ရင်းနှီးသော",
          ne: "मैत्रीपूर्ण",
          ru: "Дружелюбный",
          si: "මිත්‍රශීලී",
        },
      },
      {
        jp: "たいせつ",
        romaji: "Taisetsu",
        meaning: {
          id: "Penting",
          en: "Important",
          ja: "大切な",
          zh: "重要",
          ko: "중요한",
          vi: "Quan trọng",
          my: "အရေးကြီးသော",
          ne: "महत्त्वपूर्ण",
          ru: "Важный",
          si: "වැදගත්",
        },
      },
      {
        jp: "すき",
        romaji: "Suki",
        meaning: {
          id: "Suka",
          en: "Like",
          ja: "好き",
          zh: "喜欢",
          ko: "좋아하다",
          vi: "Thích",
          my: "ကြိုက်သော",
          ne: "मनपर्ने",
          ru: "Нравится",
          si: "කැමතියි",
        },
      },
      {
        jp: "きらい",
        romaji: "Kirai",
        meaning: {
          id: "Tidak suka / Benci",
          en: "Dislike / Hate",
          ja: "嫌い",
          zh: "讨厌",
          ko: "싫어하다",
          vi: "Ghét",
          my: "မကြိုက်သော",
          ne: "मनपर्दैन",
          ru: "Не любить",
          si: "අකමැති",
        },
      },
      {
        jp: "ひま",
        romaji: "Hima",
        meaning: {
          id: "Senggang / Luang",
          en: "Free (time) / Leisurely",
          ja: "暇な",
          zh: "空闲",
          ko: "한가한",
          vi: "Rảnh rỗi",
          my: "အားလပ်သော",
          ne: "फुर्सद",
          ru: "Свободный (время)",
          si: "විවේකී",
        },
      },
      {
        jp: "べんり",
        romaji: "Benri",
        meaning: {
          id: "Praktis",
          en: "Practical",
          ja: "便利な",
          zh: "方便",
          ko: "편리한",
          vi: "Tiện lợi",
          my: "အသုံးဝင်သော",
          ne: "व्यावहारिक",
          ru: "Практичный",
          si: "ප්‍රායෝගික",
        },
      },
      {
        jp: "ふべん",
        romaji: "Fuben",
        meaning: {
          id: "Tidak praktis",
          en: "Impractical",
          ja: "不便な",
          zh: "不方便",
          ko: "불편한",
          vi: "Bất tiện",
          my: "အသုံးမဝင်သော",
          ne: "अव्यावहारिक",
          ru: "Непрактичный",
          si: "අප්‍රායෝගික",
        },
      },
      {
        jp: "じょうぶ",
        romaji: "Joubu",
        meaning: {
          id: "Kuat / Kokoh",
          en: "Strong / Sturdy",
          ja: "丈夫な",
          zh: "坚固",
          ko: "튼튼한",
          vi: "Chắc chắn",
          my: "ခိုင်ခံ့သော",
          ne: "बलियो / दरिलो",
          ru: "Крепкий",
          si: "ශක්තිමත් / ස්ථිර",
        },
      },
      {
        jp: "たいへん",
        romaji: "Taihen",
        meaning: {
          id: "Berat / Susah",
          en: "Tough / Hard",
          ja: "大変な",
          zh: "辛苦",
          ko: "힘든",
          vi: "Vất vả",
          my: "ခက်ခဲသော",
          ne: "कठिन",
          ru: "Трудный",
          si: "අමාරු",
        },
      },
      {
        jp: "すてき",
        romaji: "Suteki",
        meaning: {
          id: "Bagus / Keren",
          en: "Nice / Cool",
          ja: "すてきな",
          zh: "很棒／很酷",
          ko: "멋진",
          vi: "Đẹp / Ngầu",
          my: "ကောင်းသော / ချိုသော",
          ne: "राम्रो / कूल",
          ru: "Классный",
          si: "සුන්දර / පුදුම",
        },
      },
      {
        jp: "じょうず",
        romaji: "Jouzu",
        meaning: {
          id: "Pandai / Mahir",
          en: "Good at / Skilled",
          ja: "上手な",
          zh: "擅长",
          ko: "잘하다",
          vi: "Giỏi",
          my: "ကျွမ်းကျင်သော",
          ne: "निपुण",
          ru: "Умелый",
          si: "දක්ෂ",
        },
      },
      {
        jp: "へた",
        romaji: "Heta",
        meaning: {
          id: "Tidak pandai",
          en: "Not good at",
          ja: "下手な",
          zh: "不擅长",
          ko: "서투른",
          vi: "Không giỏi",
          my: "မကျွမ်းကျင်သော",
          ne: "निपुण नभएको",
          ru: "Неумелый",
          si: "දක්ෂ නොවේ",
        },
      },
      {
        jp: "かんたん",
        romaji: "Kantan",
        meaning: {
          id: "Sederhana",
          en: "Simple",
          ja: "単純な",
          zh: "简单",
          ko: "단순한",
          vi: "Đơn giản",
          my: "ရိုးရှင်းသော",
          ne: "सरल",
          ru: "Простой",
          si: "සරල",
        },
      },
      {
        jp: "いろいろ",
        romaji: "Iroiro",
        meaning: {
          id: "Beraneka ragam",
          en: "Various",
          ja: "いろいろな",
          zh: "多种多样",
          ko: "다양한",
          vi: "Đa dạng",
          my: "အမျိုးမျိုး",
          ne: "विविध",
          ru: "Разнообразный",
          si: "විවිධාකාර",
        },
      },
      {
        jp: "しんせん",
        romaji: "Shinsen",
        meaning: {
          id: "Segar",
          en: "Fresh",
          ja: "新鮮な",
          zh: "新鲜",
          ko: "신선한",
          vi: "Tươi",
          my: "လတ်ဆတ်သော",
          ne: "ताजा",
          ru: "Свежий",
          si: "නැවුම්",
        },
      },
    ],
  },
  "Kata Benda": {
    level: "N5",
    catLabel: {
      id: "Kata Benda",
      en: "Nouns",
      ja: "名詞",
      zh: "名词",
      ko: "명사",
      vi: "Danh từ",
      my: "နာမ်များ",
      ne: "नाम",
      ru: "Существительные",
      si: "නාම පද",
    },
    desc: {
      id: "Kosakata kata benda (meishi) level N5",
      en: "Noun (meishi) vocabulary — N5 level",
      ja: "N5レベル名詞（meishi）語彙",
      zh: "N5级别名词（meishi）词汇",
      ko: "N5레벨명사（meishi）어휘",
      vi: "Danh từ (meishi) từ vựng — cấp độ N5",
      my: "နာမ် (meishi) ဝေါဟာရ — အဆင့် N5",
      ne: "नाम (meishi) शब्दावली — स्तर N5",
      ru: "Существительное (meishi) лексика — уровень N5",
      si: "නාම පද (meishi) වචන මාලාව — මට්ටම N5",
    },
    items: [
      {
        jp: "がっこう",
        romaji: "Gakkou",
        meaning: {
          id: "Sekolah",
          en: "School",
          ja: "学校",
          zh: "学校",
          ko: "학교",
          vi: "Trường học",
          my: "ကျောင်း",
          ne: "विद्यालय",
          ru: "Школа",
          si: "පාසල",
        },
      },
      {
        jp: "せんせい",
        romaji: "Sensei",
        meaning: {
          id: "Guru",
          en: "Teacher",
          ja: "先生",
          zh: "老师",
          ko: "선생님",
          vi: "Giáo viên",
          my: "ဆရာ",
          ne: "शिक्षक",
          ru: "Учитель",
          si: "ගුරුවරයා",
        },
      },
      {
        jp: "がくせい",
        romaji: "Gakusei",
        meaning: {
          id: "Pelajar / Mahasiswa",
          en: "Student",
          ja: "学生",
          zh: "学生",
          ko: "학생",
          vi: "Học sinh / Sinh viên",
          my: "ကျောင်းသား",
          ne: "विद्यार्थी",
          ru: "Учащийся / Студент",
          si: "ශිෂ්‍යයා",
        },
      },
      {
        jp: "ほん",
        romaji: "Hon",
        meaning: {
          id: "Buku",
          en: "Book",
          ja: "本",
          zh: "书",
          ko: "책",
          vi: "Sách",
          my: "စာအုပ်",
          ne: "किताब",
          ru: "Книга",
          si: "පොත",
        },
      },
      {
        jp: "えんぴつ",
        romaji: "Enpitsu",
        meaning: {
          id: "Pensil",
          en: "Pencil",
          ja: "鉛筆",
          zh: "铅笔",
          ko: "연필",
          vi: "Bút chì",
          my: "ခဲတံ",
          ne: "पेन्सिल",
          ru: "Карандаш",
          si: "පැන්සල",
        },
      },
      {
        jp: "しゅくだい",
        romaji: "Shukudai",
        meaning: {
          id: "PR / Pekerjaan rumah",
          en: "Homework",
          ja: "宿題",
          zh: "作业",
          ko: "숙제",
          vi: "Bài tập về nhà",
          my: "အိမ်စာ",
          ne: "गृहकार्य",
          ru: "Домашнее задание",
          si: "ගෙදර වැඩ",
        },
      },
      {
        jp: "スーパー",
        romaji: "Suupaa",
        meaning: {
          id: "Supermarket",
          en: "Supermarket",
          ja: "スーパー",
          zh: "超市",
          ko: "슈퍼마켓",
          vi: "Siêu thị",
          my: "စူပါမားကက်",
          ne: "सुपरमार्केट",
          ru: "Супермаркет",
          si: "සුපිරි වෙළඳසැල",
        },
      },
      {
        jp: "おかね",
        romaji: "Okane",
        meaning: {
          id: "Uang",
          en: "Money",
          ja: "お金",
          zh: "钱",
          ko: "돈",
          vi: "Tiền",
          my: "ငွေ",
          ne: "पैसा",
          ru: "Деньги",
          si: "මුදල්",
        },
      },
      {
        jp: "でんしゃ",
        romaji: "Densha",
        meaning: {
          id: "Kereta listrik",
          en: "Electric train",
          ja: "電車",
          zh: "电车",
          ko: "전철",
          vi: "Tàu điện",
          my: "လျှပ်စစ်ရထား",
          ne: "विद्युतीय रेल",
          ru: "Электричка",
          si: "විදුලි දුම්රිය",
        },
      },
      {
        jp: "えき",
        romaji: "Eki",
        meaning: {
          id: "Stasiun",
          en: "Station",
          ja: "駅",
          zh: "车站",
          ko: "역",
          vi: "Nhà ga",
          my: "ဘူတာရုံ",
          ne: "स्टेसन",
          ru: "Станция",
          si: "දුම්රිය ස්ථානය",
        },
      },
      {
        jp: "バス",
        romaji: "Basu",
        meaning: {
          id: "Bus",
          en: "Bus",
          ja: "バス",
          zh: "公交车",
          ko: "버스",
          vi: "Xe buýt",
          my: "ဘတ်စ်ကား",
          ne: "बस",
          ru: "Автобус",
          si: "බස් රථය",
        },
      },
      {
        jp: "タクシー",
        romaji: "Takushii",
        meaning: {
          id: "Taksi",
          en: "Taxi",
          ja: "タクシー",
          zh: "出租车",
          ko: "택시",
          vi: "Taxi",
          my: "တက္ကစီ",
          ne: "ट्याक्सी",
          ru: "Такси",
          si: "ටැක්සිය",
        },
      },
      {
        jp: "くうこう",
        romaji: "Kuukou",
        meaning: {
          id: "Bandara",
          en: "Airport",
          ja: "空港",
          zh: "机场",
          ko: "공항",
          vi: "Sân bay",
          my: "လေဆိပ်",
          ne: "विमानस्थल",
          ru: "Аэропорт",
          si: "ගුවන් තොටුපොළ",
        },
      },
      {
        jp: "みぎ",
        romaji: "Migi",
        meaning: {
          id: "Kanan",
          en: "Right (direction)",
          ja: "右",
          zh: "右边",
          ko: "오른쪽",
          vi: "Bên phải",
          my: "ညာဘက်",
          ne: "दायाँ",
          ru: "Правая сторона",
          si: "දකුණ",
        },
      },
      {
        jp: "あさごはん",
        romaji: "Asagohan",
        meaning: {
          id: "Sarapan",
          en: "Breakfast",
          ja: "朝ごはん",
          zh: "早饭",
          ko: "아침밥",
          vi: "Bữa sáng",
          my: "မနက်စာ",
          ne: "बिहानको खाना",
          ru: "Завтрак",
          si: "උදේ ආහාරය",
        },
      },
      {
        jp: "ひるごはん",
        romaji: "Hirugohan",
        meaning: {
          id: "Makan siang",
          en: "Lunch",
          ja: "昼ごはん",
          zh: "午饭",
          ko: "점심밥",
          vi: "Bữa trưa",
          my: "နေ့လယ်စာ",
          ne: "दिउँसोको खाना",
          ru: "Обед",
          si: "දවල් ආහාරය",
        },
      },
      {
        jp: "ばんごはん",
        romaji: "Bangohan",
        meaning: {
          id: "Makan malam",
          en: "Dinner",
          ja: "晩ごはん",
          zh: "晚饭",
          ko: "저녁밥",
          vi: "Bữa tối",
          my: "ညစာ",
          ne: "बेलुकाको खाना",
          ru: "Ужин",
          si: "රාත්‍රී ආහාරය",
        },
      },
      {
        jp: "いえ",
        romaji: "Ie",
        meaning: {
          id: "Rumah",
          en: "House",
          ja: "家",
          zh: "家",
          ko: "집",
          vi: "Nhà",
          my: "အိမ်",
          ne: "घर",
          ru: "Дом",
          si: "ගෙදර",
        },
      },
      {
        jp: "ともだち",
        romaji: "Tomodachi",
        meaning: {
          id: "Teman",
          en: "Friend",
          ja: "友達",
          zh: "朋友",
          ko: "친구",
          vi: "Bạn",
          my: "သူငယ်ချင်း",
          ne: "साथी",
          ru: "Друг",
          si: "මිත්‍රයා",
        },
      },
      {
        jp: "しごと",
        romaji: "Shigoto",
        meaning: {
          id: "Pekerjaan",
          en: "Job",
          ja: "仕事",
          zh: "工作",
          ko: "일",
          vi: "Công việc",
          my: "အလုပ်",
          ne: "काम",
          ru: "Работа",
          si: "රැකියාව",
        },
      },
      {
        jp: "にほん",
        romaji: "Nihon",
        meaning: {
          id: "Jepang",
          en: "Japan",
          ja: "日本",
          zh: "日本",
          ko: "일본",
          vi: "Nhật Bản",
          my: "ဂျပန်နိုင်ငံ",
          ne: "जापान",
          ru: "Япония",
          si: "ජපානය",
        },
      },
      {
        jp: "にほんご",
        romaji: "Nihongo",
        meaning: {
          id: "Bahasa Jepang",
          en: "Japanese (language)",
          ja: "日本語",
          zh: "日语",
          ko: "일본어",
          vi: "Tiếng Nhật",
          my: "ဂျပန်ဘာသာ",
          ne: "जापानी भाषा",
          ru: "Японский язык",
          si: "ජපන් භාෂාව",
        },
      },
      {
        jp: "えいご",
        romaji: "Eigo",
        meaning: {
          id: "Bahasa Inggris",
          en: "English (language)",
          ja: "英語",
          zh: "英语",
          ko: "영어",
          vi: "Tiếng Anh",
          my: "အင်္ဂလိပ်ဘာသာ",
          ne: "अंग्रेजी भाषा",
          ru: "Английский язык",
          si: "ඉංග්‍රීසි භාෂාව",
        },
      },
      {
        jp: "いま",
        romaji: "Ima",
        meaning: {
          id: "Sekarang",
          en: "Now",
          ja: "今",
          zh: "现在",
          ko: "지금",
          vi: "Bây giờ",
          my: "အခု",
          ne: "अहिले",
          ru: "Сейчас",
          si: "දැන්",
        },
      },
      {
        jp: "あした",
        romaji: "Ashita",
        meaning: {
          id: "Besok",
          en: "Tomorrow",
          ja: "あした",
          zh: "明天",
          ko: "내일",
          vi: "Ngày mai",
          my: "မနက်ဖြန်",
          ne: "भोलि",
          ru: "Завтра",
          si: "හෙට",
        },
      },
      {
        jp: "きのう",
        romaji: "Kinou",
        meaning: {
          id: "Kemarin",
          en: "Yesterday",
          ja: "きのう",
          zh: "昨天",
          ko: "어제",
          vi: "Hôm qua",
          my: "မနေ့က",
          ne: "हिजो",
          ru: "Вчера",
          si: "ඊයේ",
        },
      },
      {
        jp: "みず",
        romaji: "Mizu",
        meaning: {
          id: "Air",
          en: "Water",
          ja: "水",
          zh: "水",
          ko: "물",
          vi: "Nước",
          my: "ရေ",
          ne: "पानी",
          ru: "Вода",
          si: "වතුර",
        },
      },
      {
        jp: "さかな",
        romaji: "Sakana",
        meaning: {
          id: "Ikan",
          en: "Fish",
          ja: "魚",
          zh: "鱼",
          ko: "생선",
          vi: "Cá",
          my: "ငါး",
          ne: "माछा",
          ru: "Рыба",
          si: "මාළු",
        },
      },
      {
        jp: "にく",
        romaji: "Niku",
        meaning: {
          id: "Daging",
          en: "Meat",
          ja: "肉",
          zh: "肉",
          ko: "고기",
          vi: "Thịt",
          my: "အသား",
          ne: "मासु",
          ru: "Мясо",
          si: "මස්",
        },
      },
      {
        jp: "やさい",
        romaji: "Yasai",
        meaning: {
          id: "Sayur",
          en: "Vegetable",
          ja: "野菜",
          zh: "蔬菜",
          ko: "채소",
          vi: "Rau",
          my: "အသီးအရွက်",
          ne: "तरकारी",
          ru: "Овощ",
          si: "එළවළු",
        },
      },
      {
        jp: "くるま",
        romaji: "Kuruma",
        meaning: {
          id: "Mobil",
          en: "Car",
          ja: "車",
          zh: "汽车",
          ko: "자동차",
          vi: "Ô tô",
          my: "ကား",
          ne: "कार",
          ru: "Автомобиль",
          si: "මෝටර් රථය",
        },
      },
      {
        jp: "でんわ",
        romaji: "Denwa",
        meaning: {
          id: "Telepon",
          en: "Telephone",
          ja: "電話",
          zh: "电话",
          ko: "전화",
          vi: "Điện thoại",
          my: "တယ်လီဖုန်း",
          ne: "टेलिफोन",
          ru: "Телефон",
          si: "දුරකථනය",
        },
      },
      {
        jp: "テレビ",
        romaji: "Terebi",
        meaning: {
          id: "Televisi",
          en: "Television",
          ja: "テレビ",
          zh: "电视",
          ko: "텔레비전",
          vi: "Ti vi",
          my: "တီဗီ",
          ne: "टेलिभिजन",
          ru: "Телевизор",
          si: "රූපවාහිනිය",
        },
      },
      {
        jp: "つくえ",
        romaji: "Tsukue",
        meaning: {
          id: "Meja",
          en: "Desk / Table",
          ja: "つくえ",
          zh: "桌子",
          ko: "책상",
          vi: "Bàn",
          my: "စားပွဲ",
          ne: "टेबल",
          ru: "Стол",
          si: "මේසය",
        },
      },
      {
        jp: "いす",
        romaji: "Isu",
        meaning: {
          id: "Kursi",
          en: "Chair",
          ja: "いす",
          zh: "椅子",
          ko: "의자",
          vi: "Ghế",
          my: "ကုလားထိုင်",
          ne: "कुर्सी",
          ru: "Стул",
          si: "පුටුව",
        },
      },
      {
        jp: "まど",
        romaji: "Mado",
        meaning: {
          id: "Jendela",
          en: "Window",
          ja: "窓",
          zh: "窗户",
          ko: "창문",
          vi: "Cửa sổ",
          my: "ပြတင်းပေါက်",
          ne: "झ्याल",
          ru: "Окно",
          si: "ජනේලය",
        },
      },
      {
        jp: "かばん",
        romaji: "Kaban",
        meaning: {
          id: "Tas",
          en: "Bag",
          ja: "かばん",
          zh: "包",
          ko: "가방",
          vi: "Túi xách",
          my: "အိတ်",
          ne: "झोला",
          ru: "Сумка",
          si: "බෑගය",
        },
      },
      {
        jp: "とけい",
        romaji: "Tokei",
        meaning: {
          id: "Jam",
          en: "Clock",
          ja: "時計",
          zh: "钟",
          ko: "시계",
          vi: "Đồng hồ",
          my: "နာရီ",
          ne: "घडी",
          ru: "Часы",
          si: "ඔරලෝසුව",
        },
      },
      {
        jp: "こうえん",
        romaji: "Kouen",
        meaning: {
          id: "Taman",
          en: "Park",
          ja: "公園",
          zh: "公园",
          ko: "공원",
          vi: "Công viên",
          my: "ပန်းခြံ",
          ne: "पार्क",
          ru: "Парк",
          si: "උද්‍යානය",
        },
      },
      {
        jp: "いぬ",
        romaji: "Inu",
        meaning: {
          id: "Anjing",
          en: "Dog",
          ja: "犬",
          zh: "狗",
          ko: "개",
          vi: "Con chó",
          my: "ခွေး",
          ne: "कुकुर",
          ru: "Собака",
          si: "බල්ලා",
        },
      },
    ],
  },

  // N4
  "N4_Kata Kerja": {
    level: "N4",
    catLabel: {
      id: "Kata Kerja",
      en: "Verbs",
      ja: "動詞",
      zh: "动词",
      ko: "동사",
      vi: "Động từ",
      my: "ကြိယာများ",
      ne: "क्रिया",
      ru: "Глаголы",
      si: "ක්‍රියා පද",
    },
    desc: {
      id: "Kosakata kata kerja (doushi) level N4",
      en: "Verb (doushi) vocabulary — N4 level",
      ja: "N4レベル動詞（doushi）語彙",
      zh: "N4级别动词（doushi）词汇",
      ko: "N4레벨동사（doushi）어휘",
      vi: "Động từ (doushi) từ vựng — cấp độ N4",
      my: "ကြိယာ (doushi) ဝေါဟာရ — အဆင့် N4",
      ne: "क्रिया (doushi) शब्दावली — स्तर N4",
      ru: "Глагол (doushi) лексика — уровень N4",
      si: "ක්‍රියා පද (doushi) වචන මාලාව — මට්ටම N4",
    },
    items: [
      {
        jp: "はじめる",
        romaji: "Hajimeru",
        meaning: {
          id: "Memulai",
          en: "Start",
          ja: "始める",
          zh: "开始",
          ko: "시작하다",
          vi: "Bắt đầu",
          my: "စတင်သည်",
          ne: "सुरु गर्नु",
          ru: "Начинать",
          si: "ආරම්භ කිරීම",
        },
      },
      {
        jp: "おわる",
        romaji: "Owaru",
        meaning: {
          id: "Berakhir / Selesai",
          en: "End / Finish",
          ja: "終わる",
          zh: "结束",
          ko: "끝나다",
          vi: "Kết thúc",
          my: "ပြီးဆုံးသည်",
          ne: "सकिनु",
          ru: "Заканчиваться",
          si: "අවසන් වේ",
        },
      },
      {
        jp: "つかれる",
        romaji: "Tsukareru",
        meaning: {
          id: "Lelah",
          en: "Tired",
          ja: "疲れる",
          zh: "累",
          ko: "피곤한",
          vi: "Mệt",
          my: "ပင်ပန်းသော",
          ne: "थकित",
          ru: "Уставший",
          si: "මහන්සි",
        },
      },
      {
        jp: "もらう",
        romaji: "Morau",
        meaning: {
          id: "Menerima",
          en: "Receive",
          ja: "受ける",
          zh: "接受",
          ko: "받다",
          vi: "Nhận",
          my: "လက်ခံသည်",
          ne: "पाउनु",
          ru: "Получать",
          si: "ලැබෙනවා",
        },
      },
      {
        jp: "あげる",
        romaji: "Ageru",
        meaning: {
          id: "Memberi",
          en: "Give",
          ja: "あげる",
          zh: "给",
          ko: "주다",
          vi: "Cho",
          my: "ပေးသည်",
          ne: "दिनु",
          ru: "Давать",
          si: "දෙනවා",
        },
      },
      {
        jp: "かりる",
        romaji: "Kariru",
        meaning: {
          id: "Meminjam",
          en: "Borrow",
          ja: "借りる",
          zh: "借（入）",
          ko: "빌리다",
          vi: "Mượn",
          my: "ငှားသည်",
          ne: "सापटी लिनु",
          ru: "Занимать (брать в долг)",
          si: "ණයට ගැනීම",
        },
      },
      {
        jp: "かす",
        romaji: "Kasu",
        meaning: {
          id: "Meminjamkan",
          en: "Lend",
          ja: "貸す",
          zh: "借（出）",
          ko: "빌려주다",
          vi: "Cho mượn",
          my: "ငှားပေးသည်",
          ne: "सापटी दिनु",
          ru: "Одалживать (давать в долг)",
          si: "ණයට දීම",
        },
      },
      {
        jp: "おしえる",
        romaji: "Oshieru",
        meaning: {
          id: "Mengajar",
          en: "Teach",
          ja: "教える",
          zh: "教",
          ko: "가르치다",
          vi: "Dạy",
          my: "သင်ကြားသည်",
          ne: "सिकाउनु",
          ru: "Учить (преподавать)",
          si: "උගන්වනවා",
        },
      },
      {
        jp: "ならう",
        romaji: "Narau",
        meaning: {
          id: "Belajar (dari orang lain)",
          en: "Learn (from someone)",
          ja: "習う",
          zh: "学习（向他人）",
          ko: "배우다",
          vi: "Học (từ người khác)",
          my: "လေ့လာသည် (သူများထံမှ)",
          ne: "सिक्नु (अरूबाट)",
          ru: "Учиться (у кого-то)",
          si: "ඉගෙනගැනීම (අන් අයගෙන්)",
        },
      },
      {
        jp: "つづける",
        romaji: "Tsudukeru",
        meaning: {
          id: "Melanjutkan",
          en: "Continue",
          ja: "続ける",
          zh: "继续",
          ko: "계속하다",
          vi: "Tiếp tục",
          my: "ဆက်လုပ်သည်",
          ne: "जारी राख्नु",
          ru: "Продолжать",
          si: "දිගටම කරගෙන යාම",
        },
      },
      {
        jp: "きめる",
        romaji: "Kimeru",
        meaning: {
          id: "Memutuskan",
          en: "Decide",
          ja: "決める",
          zh: "决定",
          ko: "결정하다",
          vi: "Quyết định",
          my: "ဆုံးဖြတ်သည်",
          ne: "निर्णय गर्नु",
          ru: "Решать",
          si: "තීරණය කිරීම",
        },
      },
      {
        jp: "かんがえる",
        romaji: "Kangaeru",
        meaning: {
          id: "Berpikir",
          en: "Think",
          ja: "考える",
          zh: "思考",
          ko: "생각하다",
          vi: "Suy nghĩ",
          my: "တွေးသည်",
          ne: "सोच्नु",
          ru: "Думать",
          si: "සිතීම",
        },
      },
      {
        jp: "おもう",
        romaji: "Omou",
        meaning: {
          id: "Berpikir / Merasa",
          en: "Think / Feel",
          ja: "思う",
          zh: "想／觉得",
          ko: "여기다／느끼다",
          vi: "Nghĩ / Cảm thấy",
          my: "တွေးသည် / ခံစားသည်",
          ne: "सोच्नु / महसुस गर्नु",
          ru: "Думать / Чувствовать",
          si: "සිතීම / හැඟීම",
        },
      },
      {
        jp: "しんじる",
        romaji: "Shinjiru",
        meaning: {
          id: "Percaya",
          en: "Believe",
          ja: "信じる",
          zh: "相信",
          ko: "믿다",
          vi: "Tin",
          my: "ယုံကြည်သည်",
          ne: "विश्वास गर्नु",
          ru: "Верить",
          si: "විශ්වාස කිරීම",
        },
      },
      {
        jp: "すすむ",
        romaji: "Susumu",
        meaning: {
          id: "Maju / Berkembang",
          en: "Advance / Develop",
          ja: "進む",
          zh: "前进／发展",
          ko: "진전되다",
          vi: "Tiến bộ / Phát triển",
          my: "တိုးတက်သည်",
          ne: "अगाडि बढ्नु",
          ru: "Продвигаться",
          si: "ඉදිරියට යාම",
        },
      },
      {
        jp: "かわる",
        romaji: "Kawaru",
        meaning: {
          id: "Berubah",
          en: "Change",
          ja: "変わる",
          zh: "改变",
          ko: "변하다",
          vi: "Thay đổi",
          my: "ပြောင်းလဲသည်",
          ne: "परिवर्तन हुनु",
          ru: "Меняться",
          si: "වෙනස් වේ",
        },
      },
      {
        jp: "かえす",
        romaji: "Kaesu",
        meaning: {
          id: "Mengembalikan",
          en: "Return (something)",
          ja: "返す",
          zh: "归还",
          ko: "돌려주다",
          vi: "Trả lại",
          my: "ပြန်ပေးသည်",
          ne: "फिर्ता गर्नु",
          ru: "Возвращать",
          si: "ආපසු දීම",
        },
      },
      {
        jp: "たのむ",
        romaji: "Tanomu",
        meaning: {
          id: "Meminta tolong",
          en: "Ask for help",
          ja: "頼む",
          zh: "请求帮助",
          ko: "부탁하다",
          vi: "Nhờ giúp đỡ",
          my: "အကူအညီတောင်းသည်",
          ne: "मद्दत माग्नु",
          ru: "Просить о помощи",
          si: "උදව් ඉල්ලීම",
        },
      },
      {
        jp: "しらべる",
        romaji: "Shiraberu",
        meaning: {
          id: "Memeriksa / Menyelidiki",
          en: "Check / Investigate",
          ja: "調べる",
          zh: "调查／检查",
          ko: "조사하다",
          vi: "Kiểm tra / Điều tra",
          my: "စစ်ဆေးသည်",
          ne: "जाँच गर्नु",
          ru: "Проверять / Расследовать",
          si: "පරීක්ෂා කිරීම",
        },
      },
      {
        jp: "けっこんする",
        romaji: "Kekkon suru",
        meaning: {
          id: "Menikah",
          en: "Marry",
          ja: "結婚する",
          zh: "结婚",
          ko: "결혼하다",
          vi: "Kết hôn",
          my: "လက်ထပ်သည်",
          ne: "विवाह गर्नु",
          ru: "Жениться / Выходить замуж",
          si: "විවාහ වීම",
        },
      },
    ],
  },
  "N4_Kata Sifat I": {
    level: "N4",
    catLabel: {
      id: "Kata Sifat I",
      en: "I-Adjectives",
      ja: "い形容詞",
      zh: "い形容词",
      ko: "い형용사",
      vi: "Tính từ đuôi I",
      my: "i-နာမဝိသေသန",
      ne: "i-विशेषण",
      ru: "I-прилагательные",
      si: "i-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -i (i-keiyoushi) level N4",
      en: "I-adjective (i-keiyoushi) vocabulary — N4 level",
      ja: "N4レベルい形容詞（i-keiyoushi）語彙",
      zh: "N4级别い形容词（i-keiyoushi）词汇",
      ko: "N4레벨い형용사（i-keiyoushi）어휘",
      vi: "Tính từ đuôi i (i-keiyoushi) từ vựng — cấp độ N4",
      my: "i-နာမဝိသေသန (i-keiyoushi) ဝေါဟာရ — အဆင့် N4",
      ne: "i-विशेषण (i-keiyoushi) शब्दावली — स्तर N4",
      ru: "I-прилагательное (i-keiyoushi) лексика — уровень N4",
      si: "i-විශේෂණ (i-keiyoushi) වචන මාලාව — මට්ටම N4",
    },
    items: [
      {
        jp: "うつくしい",
        romaji: "Utsukushii",
        meaning: {
          id: "Indah",
          en: "Beautiful",
          ja: "美しい",
          zh: "美丽",
          ko: "아름답다",
          vi: "Đẹp",
          my: "လှပသော",
          ne: "सुन्दर",
          ru: "Красивый",
          si: "සුන්දර",
        },
      },
      {
        jp: "きびしい",
        romaji: "Kibishii",
        meaning: {
          id: "Tegas / Keras",
          en: "Strict / Harsh",
          ja: "厳しい",
          zh: "严厉",
          ko: "엄격한",
          vi: "Nghiêm khắc",
          my: "တင်းကျပ်သော",
          ne: "कडा",
          ru: "Строгий",
          si: "දැඩි",
        },
      },
      {
        jp: "やわらかい",
        romaji: "Yawarakai",
        meaning: {
          id: "Lembut",
          en: "Soft",
          ja: "柔らかい",
          zh: "柔软",
          ko: "부드러운",
          vi: "Mềm",
          my: "နူးညံ့သော",
          ne: "नरम",
          ru: "Мягкий",
          si: "මෘදු",
        },
      },
      {
        jp: "かたい",
        romaji: "Katai",
        meaning: {
          id: "Keras / Kaku",
          en: "Hard / Stiff",
          ja: "硬い",
          zh: "硬",
          ko: "단단한",
          vi: "Cứng",
          my: "မာသော",
          ne: "कडा",
          ru: "Твёрдый",
          si: "තද",
        },
      },
      {
        jp: "ふかい",
        romaji: "Fukai",
        meaning: {
          id: "Dalam",
          en: "Deep",
          ja: "深い",
          zh: "深",
          ko: "깊다",
          vi: "Sâu",
          my: "နက်သော",
          ne: "गहिरो",
          ru: "Глубокий",
          si: "ගැඹුරු",
        },
      },
      {
        jp: "あさい",
        romaji: "Asai",
        meaning: {
          id: "Dangkal",
          en: "Shallow",
          ja: "浅い",
          zh: "浅",
          ko: "얕다",
          vi: "Nông",
          my: "ရေတိမ်",
          ne: "उथलो",
          ru: "Мелкий",
          si: "නොගැඹුරු",
        },
      },
      {
        jp: "ひろい",
        romaji: "Hiroi",
        meaning: {
          id: "Luas",
          en: "Spacious / Wide",
          ja: "広い",
          zh: "宽广",
          ko: "넓다",
          vi: "Rộng",
          my: "ကျယ်ဝန်းသော",
          ne: "फराकिलो",
          ru: "Просторный",
          si: "විශාල (පුළුල්)",
        },
      },
      {
        jp: "せまい",
        romaji: "Semai",
        meaning: {
          id: "Sempit",
          en: "Narrow",
          ja: "狭い",
          zh: "狭窄",
          ko: "좁다",
          vi: "Chật hẹp",
          my: "ကျဉ်းသော",
          ne: "साँघुरो",
          ru: "Узкий",
          si: "පටු",
        },
      },
      {
        jp: "おもい",
        romaji: "Omoi",
        meaning: {
          id: "Berat",
          en: "Heavy",
          ja: "重い",
          zh: "重",
          ko: "무겁다",
          vi: "Nặng",
          my: "လေး",
          ne: "गह्रौं",
          ru: "Тяжёлый",
          si: "බර",
        },
      },
      {
        jp: "かるい",
        romaji: "Karui",
        meaning: {
          id: "Ringan",
          en: "Light (weight)",
          ja: "軽い",
          zh: "轻",
          ko: "가볍다",
          vi: "Nhẹ",
          my: "ပေါ့သော",
          ne: "हल्का",
          ru: "Лёгкий (по весу)",
          si: "සැහැල්ලු",
        },
      },
      {
        jp: "つよい",
        romaji: "Tsuyoi",
        meaning: {
          id: "Kuat",
          en: "Strong",
          ja: "強い",
          zh: "强",
          ko: "강하다",
          vi: "Mạnh",
          my: "အားကောင်းသော",
          ne: "बलियो",
          ru: "Сильный",
          si: "ශක්තිමත්",
        },
      },
      {
        jp: "よわい",
        romaji: "Yowai",
        meaning: {
          id: "Lemah",
          en: "Weak",
          ja: "弱い",
          zh: "弱",
          ko: "약하다",
          vi: "Yếu",
          my: "အားနည်းသော",
          ne: "कमजोर",
          ru: "Слабый",
          si: "දුර්වල",
        },
      },
      {
        jp: "あぶない",
        romaji: "Abunai",
        meaning: {
          id: "Berbahaya",
          en: "Dangerous",
          ja: "危ない",
          zh: "危险",
          ko: "위험하다",
          vi: "Nguy hiểm",
          my: "အန္တရာယ်ရှိသော",
          ne: "खतरनाक",
          ru: "Опасный",
          si: "භයානක",
        },
      },
      {
        jp: "うれしい",
        romaji: "Ureshii",
        meaning: {
          id: "Senang",
          en: "Happy",
          ja: "うれしい",
          zh: "高兴",
          ko: "기쁘다",
          vi: "Vui",
          my: "ပျော်ရွှင်သော",
          ne: "खुसी",
          ru: "Радостный",
          si: "සතුටු",
        },
      },
      {
        jp: "かなしい",
        romaji: "Kanashii",
        meaning: {
          id: "Sedih",
          en: "Sad",
          ja: "悲しい",
          zh: "难过",
          ko: "슬프다",
          vi: "Buồn",
          my: "ဝမ်းနည်းသော",
          ne: "दु:खी",
          ru: "Грустный",
          si: "දුක්",
        },
      },
      {
        jp: "こわい",
        romaji: "Kowai",
        meaning: {
          id: "Takut / Menakutkan",
          en: "Scared / Scary",
          ja: "怖い",
          zh: "害怕／可怕",
          ko: "무섭다",
          vi: "Sợ hãi",
          my: "ကြောက်စရာ",
          ne: "डरलाग्दो",
          ru: "Страшный",
          si: "බියජනක",
        },
      },
      {
        jp: "はずかしい",
        romaji: "Hazukashii",
        meaning: {
          id: "Malu",
          en: "Embarrassed",
          ja: "恥ずかしい",
          zh: "害羞",
          ko: "부끄럽다",
          vi: "Xấu hổ",
          my: "ရှက်သော",
          ne: "लाज",
          ru: "Смущённый",
          si: "ලැජ්ජාව",
        },
      },
      {
        jp: "さびしい",
        romaji: "Sabishii",
        meaning: {
          id: "Sepi / Kesepian",
          en: "Lonely",
          ja: "寂しい",
          zh: "寂寞",
          ko: "쓸쓸한",
          vi: "Cô đơn",
          my: "အထီးကျန်သော",
          ne: "एक्लो",
          ru: "Одинокий",
          si: "හුදකලා",
        },
      },
      {
        jp: "ねむい",
        romaji: "Nemui",
        meaning: {
          id: "Mengantuk",
          en: "Sleepy",
          ja: "眠い",
          zh: "困",
          ko: "졸리다",
          vi: "Buồn ngủ",
          my: "အိပ်ငိုက်သော",
          ne: "निद्रा लाग्नु",
          ru: "Сонный",
          si: "නින්ද",
        },
      },
      {
        jp: "いたい",
        romaji: "Itai",
        meaning: {
          id: "Sakit",
          en: "Sick / Hurt",
          ja: "痛い",
          zh: "疼／生病",
          ko: "아프다",
          vi: "Đau / Ốm",
          my: "နာသော",
          ne: "दुखेको",
          ru: "Больной",
          si: "රෝගී / වේදනාව",
        },
      },
    ],
  },
  "N4_Kata Sifat Na": {
    level: "N4",
    catLabel: {
      id: "Kata Sifat Na",
      en: "Na-Adjectives",
      ja: "な形容詞",
      zh: "な形容词",
      ko: "な형용사",
      vi: "Tính từ đuôi Na",
      my: "na-နာမဝိသေသန",
      ne: "na-विशेषण",
      ru: "Na-прилагательные",
      si: "na-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -na (na-keiyoushi) level N4",
      en: "Na-adjective (na-keiyoushi) vocabulary — N4 level",
      ja: "N4レベルな形容詞（na-keiyoushi）語彙",
      zh: "N4级别な形容词（na-keiyoushi）词汇",
      ko: "N4레벨な형용사（na-keiyoushi）어휘",
      vi: "Tính từ đuôi na (na-keiyoushi) từ vựng — cấp độ N4",
      my: "na-နာမဝိသေသန (na-keiyoushi) ဝေါဟာရ — အဆင့် N4",
      ne: "na-विशेषण (na-keiyoushi) शब्दावली — स्तर N4",
      ru: "Na-прилагательное (na-keiyoushi) лексика — уровень N4",
      si: "na-විශේෂණ (na-keiyoushi) වචන මාලාව — මට්ටම N4",
    },
    items: [
      {
        jp: "じゅうぶん",
        romaji: "Juubun",
        meaning: {
          id: "Cukup",
          en: "Enough",
          ja: "十分な",
          zh: "足够",
          ko: "충분한",
          vi: "Đủ",
          my: "လုံလောက်သော",
          ne: "पर्याप्त",
          ru: "Достаточный",
          si: "ප්‍රමාණවත්",
        },
      },
      {
        jp: "べんり",
        romaji: "Benri",
        meaning: {
          id: "Praktis",
          en: "Practical",
          ja: "便利な",
          zh: "方便",
          ko: "편리한",
          vi: "Tiện lợi",
          my: "အသုံးဝင်သော",
          ne: "व्यावहारिक",
          ru: "Практичный",
          si: "ප්‍රායෝගික",
        },
      },
      {
        jp: "ふべん",
        romaji: "Fuben",
        meaning: {
          id: "Tidak praktis",
          en: "Impractical",
          ja: "不便な",
          zh: "不方便",
          ko: "불편한",
          vi: "Bất tiện",
          my: "အသုံးမဝင်သော",
          ne: "अव्यावहारिक",
          ru: "Непрактичный",
          si: "අප්‍රායෝගික",
        },
      },
      {
        jp: "ひつよう",
        romaji: "Hitsuyou",
        meaning: {
          id: "Diperlukan",
          en: "Necessary",
          ja: "必要な",
          zh: "必要",
          ko: "필요한",
          vi: "Cần thiết",
          my: "လိုအပ်သော",
          ne: "आवश्यक",
          ru: "Необходимый",
          si: "අවශ්‍ය",
        },
      },
      {
        jp: "ふくざつ",
        romaji: "Fukuzatsu",
        meaning: {
          id: "Rumit / Kompleks",
          en: "Complicated / Complex",
          ja: "複雑な",
          zh: "复杂",
          ko: "복잡한",
          vi: "Phức tạp",
          my: "ရှုပ်ထွေးသော",
          ne: "जटिल",
          ru: "Сложный",
          si: "සංකීර්ණ",
        },
      },
      {
        jp: "しんぱい",
        romaji: "Shinpai",
        meaning: {
          id: "Khawatir",
          en: "Worried",
          ja: "心配な",
          zh: "担心",
          ko: "걱정되는",
          vi: "Lo lắng",
          my: "စိုးရိမ်သော",
          ne: "चिन्तित",
          ru: "Обеспокоенный",
          si: "කනස්සල්ලෙන්",
        },
      },
      {
        jp: "ふあん",
        romaji: "Fuan",
        meaning: {
          id: "Cemas",
          en: "Anxious",
          ja: "不安な",
          zh: "焦虑",
          ko: "불안한",
          vi: "Lo lắng",
          my: "စိုးရိမ်သော",
          ne: "चिन्तित",
          ru: "Тревожный",
          si: "කනස්සල්ල",
        },
      },
      {
        jp: "たいくつ",
        romaji: "Taikutsu",
        meaning: {
          id: "Bosan",
          en: "Bored",
          ja: "退屈な",
          zh: "无聊",
          ko: "지루한",
          vi: "Chán",
          my: "ငြီးငွေ့သော",
          ne: "वाक्क",
          ru: "Скучный",
          si: "කම්මැලි",
        },
      },
      {
        jp: "ねっしん",
        romaji: "Nesshin",
        meaning: {
          id: "Tekun / Bersemangat",
          en: "Diligent / Enthusiastic",
          ja: "熱心な",
          zh: "热心",
          ko: "열심인",
          vi: "Chăm chỉ / Nhiệt tình",
          my: "အားထုတ်သော",
          ne: "लगनशील / उत्साही",
          ru: "Усердный / Увлечённый",
          si: "උද්‍යෝගිමත්",
        },
      },
      {
        jp: "ふしぎ",
        romaji: "Fushigi",
        meaning: {
          id: "Aneh / Misterius",
          en: "Strange / Mysterious",
          ja: "不思議な",
          zh: "神秘",
          ko: "신비한",
          vi: "Bí ẩn",
          my: "လျှို့ဝှက်ဆန်းကြယ်သော",
          ne: "रहस्यमय",
          ru: "Таинственный",
          si: "අද්භූත",
        },
      },
      {
        jp: "ざんねん",
        romaji: "Zannen",
        meaning: {
          id: "Sayang / Kecewa",
          en: "Regrettable / Disappointing",
          ja: "残念な",
          zh: "遗憾",
          ko: "아쉬운",
          vi: "Tiếc / Thất vọng",
          my: "စိတ်မကောင်းစရာ",
          ne: "निराशाजनक",
          ru: "Досадный",
          si: "කනගාටුදායක",
        },
      },
      {
        jp: "あんしん",
        romaji: "Anshin",
        meaning: {
          id: "Tenang / Lega",
          en: "Calm / Relieved",
          ja: "安心な",
          zh: "安心",
          ko: "안심되는",
          vi: "Yên tâm",
          my: "စိတ်သက်သာရာရသော",
          ne: "ढुक्क",
          ru: "Спокойный / С облегчением",
          si: "සැහැල්ලුවෙන්",
        },
      },
      {
        jp: "じゆう",
        romaji: "Jiyuu",
        meaning: {
          id: "Bebas",
          en: "Free",
          ja: "自由な",
          zh: "自由",
          ko: "자유로운",
          vi: "Tự do",
          my: "လွတ်လပ်သော",
          ne: "स्वतन्त्र",
          ru: "Свободный",
          si: "නිදහස්",
        },
      },
      {
        jp: "とくい",
        romaji: "Tokui",
        meaning: {
          id: "Mahir / Andal",
          en: "Skilled / Reliable",
          ja: "得意な",
          zh: "擅长／可靠",
          ko: "능숙한／믿음직한",
          vi: "Giỏi / Đáng tin",
          my: "ကျွမ်းကျင်ပြီး ယုံကြည်ရသော",
          ne: "दक्ष / भरपर्दो",
          ru: "Умелый / Надёжный",
          si: "දක්ෂ / විශ්වාසදායක",
        },
      },
      {
        jp: "にがて",
        romaji: "Nigate",
        meaning: {
          id: "Tidak pandai / Kurang mahir",
          en: "Not good at / Unskilled",
          ja: "苦手な",
          zh: "不太擅长",
          ko: "서투른",
          vi: "Kém cỏi",
          my: "ကျွမ်းကျင်မှုနည်းသော",
          ne: "कमजोर सीप",
          ru: "Не очень умелый",
          si: "අඩු දක්ෂතාව",
        },
      },
      {
        jp: "むだ",
        romaji: "Muda",
        meaning: {
          id: "Sia-sia / Boros",
          en: "Wasteful / Futile",
          ja: "無駄な",
          zh: "浪费",
          ko: "낭비인",
          vi: "Lãng phí",
          my: "အလဟဿဖြုန်းတီး",
          ne: "खेर",
          ru: "Расточительный",
          si: "නාස්තිකාර",
        },
      },
      {
        jp: "たしか",
        romaji: "Tashika",
        meaning: {
          id: "Pasti / Yakin",
          en: "Certain / Sure",
          ja: "確かな",
          zh: "确信",
          ko: "확신하는",
          vi: "Chắc chắn",
          my: "ယုံကြည်သော",
          ne: "पक्का",
          ru: "Уверенный",
          si: "විශ්වාසයෙන්",
        },
      },
      {
        jp: "すなお",
        romaji: "Sunao",
        meaning: {
          id: "Polos / Jujur",
          en: "Plain / Honest",
          ja: "素直な",
          zh: "率直／诚实",
          ko: "솔직한",
          vi: "Ngay thẳng / Trung thực",
          my: "ရိုးသားသော",
          ne: "सोझो / इमानदार",
          ru: "Простодушный / Честный",
          si: "අවංක",
        },
      },
      {
        jp: "しょうじき",
        romaji: "Shoujiki",
        meaning: {
          id: "Jujur",
          en: "Honest",
          ja: "正直な",
          zh: "诚实",
          ko: "정직한",
          vi: "Trung thực",
          my: "ရိုးသားသော",
          ne: "इमानदार",
          ru: "Честный",
          si: "අවංක",
        },
      },
      {
        jp: "けんこう",
        romaji: "Kenkou",
        meaning: {
          id: "Sehat",
          en: "Healthy",
          ja: "健やかな",
          zh: "健康",
          ko: "건강한",
          vi: "Khỏe mạnh",
          my: "ကျန်းမာသော",
          ne: "स्वस्थ",
          ru: "Здоровый",
          si: "සෞඛ්‍ය සම්පන්න",
        },
      },
    ],
  },
  "N4_Kata Benda": {
    level: "N4",
    catLabel: {
      id: "Kata Benda",
      en: "Nouns",
      ja: "名詞",
      zh: "名词",
      ko: "명사",
      vi: "Danh từ",
      my: "နာမ်များ",
      ne: "नाम",
      ru: "Существительные",
      si: "නාම පද",
    },
    desc: {
      id: "Kosakata kata benda (meishi) level N4",
      en: "Noun (meishi) vocabulary — N4 level",
      ja: "N4レベル名詞（meishi）語彙",
      zh: "N4级别名词（meishi）词汇",
      ko: "N4레벨명사（meishi）어휘",
      vi: "Danh từ (meishi) từ vựng — cấp độ N4",
      my: "နာမ် (meishi) ဝေါဟာရ — အဆင့် N4",
      ne: "नाम (meishi) शब्दावली — स्तर N4",
      ru: "Существительное (meishi) лексика — уровень N4",
      si: "නාම පද (meishi) වචන මාලාව — මට්ටම N4",
    },
    items: [
      {
        jp: "じゅぎょう",
        romaji: "Jugyou",
        meaning: {
          id: "Pelajaran / Kelas",
          en: "Lesson / Class",
          ja: "授業",
          zh: "课程",
          ko: "수업",
          vi: "Bài học / Lớp học",
          my: "သင်ခန်းစာ",
          ne: "पाठ / कक्षा",
          ru: "Урок / Класс",
          si: "පාඩම / පන්තිය",
        },
      },
      {
        jp: "テスト",
        romaji: "Tesuto",
        meaning: {
          id: "Ujian",
          en: "Exam",
          ja: "試験",
          zh: "考试",
          ko: "시험",
          vi: "Kỳ thi",
          my: "စာမေးပွဲ",
          ne: "परीक्षा",
          ru: "Экзамен",
          si: "විභාගය",
        },
      },
      {
        jp: "せいせき",
        romaji: "Seiseki",
        meaning: {
          id: "Nilai",
          en: "Grade / Score",
          ja: "成績",
          zh: "成绩",
          ko: "성적",
          vi: "Điểm số",
          my: "အမှတ်",
          ne: "नतिजा",
          ru: "Оценка",
          si: "ලකුණු",
        },
      },
      {
        jp: "きょうかしょ",
        romaji: "Kyoukasho",
        meaning: {
          id: "Buku pelajaran",
          en: "Textbook",
          ja: "教科書",
          zh: "教科书",
          ko: "교과서",
          vi: "Sách giáo khoa",
          my: "သင်ရိုးစာအုပ်",
          ne: "पाठ्यपुस्तक",
          ru: "Учебник",
          si: "පෙළපොත",
        },
      },
      {
        jp: "にっき",
        romaji: "Nikki",
        meaning: {
          id: "Buku harian",
          en: "Diary",
          ja: "日記",
          zh: "日记",
          ko: "일기",
          vi: "Nhật ký",
          my: "နေ့စဉ်မှတ်တမ်း",
          ne: "डायरी",
          ru: "Дневник",
          si: "දිනපොත",
        },
      },
      {
        jp: "しゅうかく",
        romaji: "Shuukaku",
        meaning: {
          id: "Prestasi",
          en: "Achievement",
          ja: "収穫",
          zh: "成果",
          ko: "성과",
          vi: "Thành tích",
          my: "အောင်မြင်မှု",
          ne: "उपलब्धि",
          ru: "Достижение",
          si: "ජයග්‍රහණය",
        },
      },
      {
        jp: "ちゅうもん",
        romaji: "Chuumon",
        meaning: {
          id: "Pesanan",
          en: "Order",
          ja: "注文",
          zh: "订单",
          ko: "주문",
          vi: "Đơn hàng",
          my: "မှာယူမှု",
          ne: "अर्डर",
          ru: "Заказ",
          si: "ඇණවුම",
        },
      },
      {
        jp: "へんぴん",
        romaji: "Henpin",
        meaning: {
          id: "Pengembalian barang",
          en: "Product return",
          ja: "返品",
          zh: "退货",
          ko: "반품",
          vi: "Trả hàng",
          my: "ပစ္စည်းပြန်ပေးမှု",
          ne: "सामान फिर्ता",
          ru: "Возврат товара",
          si: "භාණ්ඩ ආපසු දීම",
        },
      },
      {
        jp: "しょうひん",
        romaji: "Shouhin",
        meaning: {
          id: "Barang dagangan",
          en: "Merchandise",
          ja: "商品",
          zh: "商品",
          ko: "상품",
          vi: "Hàng hóa",
          my: "ကုန်ပစ္စည်း",
          ne: "सामान",
          ru: "Товар",
          si: "භාණ්ඩ",
        },
      },
      {
        jp: "ざいこ",
        romaji: "Zaiko",
        meaning: {
          id: "Stok",
          en: "Stock",
          ja: "在庫",
          zh: "库存",
          ko: "재고",
          vi: "Hàng tồn kho",
          my: "ကုန်လက်ကျန်",
          ne: "स्टक",
          ru: "Запас (склад)",
          si: "තොග",
        },
      },
      {
        jp: "れきし",
        romaji: "Rekishi",
        meaning: {
          id: "Riwayat",
          en: "History / Record",
          ja: "履歴",
          zh: "履历",
          ko: "이력",
          vi: "Lịch sử",
          my: "မှတ်တမ်း",
          ne: "विवरण",
          ru: "История (записи)",
          si: "ඉතිහාසය",
        },
      },
      {
        jp: "さいふ",
        romaji: "Saifu",
        meaning: {
          id: "Dompet",
          en: "Wallet",
          ja: "財布",
          zh: "钱包",
          ko: "지갑",
          vi: "Ví tiền",
          my: "ပိုက်ဆံအိတ်",
          ne: "पर्स",
          ru: "Кошелёк",
          si: "පසුම්බිය",
        },
      },
      {
        jp: "じどうしゃ",
        romaji: "Jidousha",
        meaning: {
          id: "Mobil",
          en: "Car",
          ja: "車",
          zh: "汽车",
          ko: "자동차",
          vi: "Ô tô",
          my: "ကား",
          ne: "कार",
          ru: "Автомобиль",
          si: "මෝටර් රථය",
        },
      },
      {
        jp: "じてんしゃ",
        romaji: "Jitensha",
        meaning: {
          id: "Sepeda",
          en: "Bicycle",
          ja: "自転車",
          zh: "自行车",
          ko: "자전거",
          vi: "Xe đạp",
          my: "စက်ဘီး",
          ne: "साइकल",
          ru: "Велосипед",
          si: "බයිසිකලය",
        },
      },
      {
        jp: "ろせん",
        romaji: "Rosen",
        meaning: {
          id: "Rute",
          en: "Route",
          ja: "路線",
          zh: "路线",
          ko: "노선",
          vi: "Tuyến đường",
          my: "လမ်းကြောင်း",
          ne: "मार्ग",
          ru: "Маршрут",
          si: "මාර්ගය",
        },
      },
      {
        jp: "のりば",
        romaji: "Noriba",
        meaning: {
          id: "Halte / Peron",
          en: "Stop / Platform",
          ja: "乗り場",
          zh: "站台",
          ko: "승강장",
          vi: "Bến / Sân ga",
          my: "ခရီးစဉ်ဂိတ်",
          ne: "स्टप / प्लेटफर्म",
          ru: "Остановка / Платформа",
          si: "නැවතුම්පොළ",
        },
      },
      {
        jp: "きっぷ",
        romaji: "Kippu",
        meaning: {
          id: "Tiket",
          en: "Ticket",
          ja: "切符",
          zh: "票",
          ko: "표",
          vi: "Vé",
          my: "လက်မှတ်",
          ne: "टिकट",
          ru: "Билет",
          si: "ටිකට් පත",
        },
      },
      {
        jp: "こうつう",
        romaji: "Koutsuu",
        meaning: {
          id: "Lalu lintas",
          en: "Traffic",
          ja: "交通",
          zh: "交通",
          ko: "교통",
          vi: "Giao thông",
          my: "ယာဉ်အသွားအလာ",
          ne: "ट्राफिक",
          ru: "Движение (транспорт)",
          si: "රථවාහන",
        },
      },
      {
        jp: "せいかつ",
        romaji: "Seikatsu",
        meaning: {
          id: "Kehidupan",
          en: "Life",
          ja: "生活",
          zh: "生活",
          ko: "생활",
          vi: "Cuộc sống",
          my: "ဘဝ",
          ne: "जीवन",
          ru: "Жизнь",
          si: "ජීවිතය",
        },
      },
      {
        jp: "しゅうかん",
        romaji: "Shuukan",
        meaning: {
          id: "Kebiasaan",
          en: "Habit",
          ja: "習慣",
          zh: "习惯",
          ko: "습관",
          vi: "Thói quen",
          my: "အလေ့အကျင့်",
          ne: "बानी",
          ru: "Привычка",
          si: "පුරුද්ද",
        },
      },
      {
        jp: "きゅうじつ",
        romaji: "Kyuujitsu",
        meaning: {
          id: "Hari libur",
          en: "Holiday",
          ja: "休日",
          zh: "假日",
          ko: "휴일",
          vi: "Ngày nghỉ",
          my: "အားလပ်ရက်",
          ne: "बिदा",
          ru: "Выходной день",
          si: "නිවාඩු දිනය",
        },
      },
      {
        jp: "おんがく",
        romaji: "Ongaku",
        meaning: {
          id: "Musik",
          en: "Music",
          ja: "音楽",
          zh: "音乐",
          ko: "음악",
          vi: "Âm nhạc",
          my: "ဂီတ",
          ne: "संगीत",
          ru: "Музыка",
          si: "සංගීතය",
        },
      },
      {
        jp: "えいが",
        romaji: "Eiga",
        meaning: {
          id: "Film",
          en: "Movie",
          ja: "映画",
          zh: "电影",
          ko: "영화",
          vi: "Phim",
          my: "ရုပ်ရှင်",
          ne: "फिल्म",
          ru: "Фильм",
          si: "චිත්‍රපටය",
        },
      },
      {
        jp: "どくしょ",
        romaji: "Dokusho",
        meaning: {
          id: "Membaca",
          en: "Read",
          ja: "読む",
          zh: "读",
          ko: "읽다",
          vi: "Đọc",
          my: "ဖတ်သည်",
          ne: "पढ्नु",
          ru: "Читать",
          si: "කියවනවා",
        },
      },
      {
        jp: "けいけん",
        romaji: "Keiken",
        meaning: {
          id: "Pengalaman",
          en: "Experience",
          ja: "経験",
          zh: "经验",
          ko: "경험",
          vi: "Kinh nghiệm",
          my: "အတွေ့အကြုံ",
          ne: "अनुभव",
          ru: "Опыт",
          si: "අත්දැකීම",
        },
      },
      {
        jp: "きかい",
        romaji: "Kikai",
        meaning: {
          id: "Kesempatan",
          en: "Opportunity",
          ja: "機会",
          zh: "机会",
          ko: "기회",
          vi: "Cơ hội",
          my: "အခွင့်အရေး",
          ne: "अवसर",
          ru: "Возможность",
          si: "අවස්ථාව",
        },
      },
      {
        jp: "ごしょうかい",
        romaji: "Go-shoukai",
        meaning: {
          id: "Perkenalan (formal)",
          en: "Introduction (formal)",
          ja: "ご紹介",
          zh: "介绍（正式）",
          ko: "소개（정중）",
          vi: "Giới thiệu (trang trọng)",
          my: "မိတ်ဆက်ခြင်း (တရားဝင်)",
          ne: "परिचय (औपचारिक)",
          ru: "Знакомство (формальное)",
          si: "හඳුන්වාදීම (විධිමත්)",
        },
      },
      {
        jp: "しんせき",
        romaji: "Shinseki",
        meaning: {
          id: "Kerabat",
          en: "Relative (family)",
          ja: "親戚",
          zh: "亲戚",
          ko: "친척",
          vi: "Họ hàng",
          my: "ဆွေမျိုး",
          ne: "नातेदार",
          ru: "Родственник",
          si: "ඥාතියා",
        },
      },
      {
        jp: "つきあい",
        romaji: "Tsukiai",
        meaning: {
          id: "Hubungan",
          en: "Relationship",
          ja: "付き合い",
          zh: "关系",
          ko: "교제",
          vi: "Mối quan hệ",
          my: "ဆက်ဆံရေး",
          ne: "सम्बन्ध",
          ru: "Отношения",
          si: "සම්බන්ධතාවය",
        },
      },
      {
        jp: "こうさい",
        romaji: "Kousai",
        meaning: {
          id: "Pergaulan",
          en: "Social interaction",
          ja: "交際",
          zh: "交际",
          ko: "교제",
          vi: "Giao tiếp xã hội",
          my: "ဆက်ဆံမှု",
          ne: "सामाजिक सम्पर्क",
          ru: "Общение",
          si: "සමාජ ගණුදෙනු",
        },
      },
      {
        jp: "しんらい",
        romaji: "Shinrai",
        meaning: {
          id: "Kepercayaan",
          en: "Trust",
          ja: "信頼",
          zh: "信任",
          ko: "신뢰",
          vi: "Sự tin tưởng",
          my: "ယုံကြည်မှု",
          ne: "विश्वास",
          ru: "Доверие",
          si: "විශ්වාසය",
        },
      },
      {
        jp: "けっこん",
        romaji: "Kekkon",
        meaning: {
          id: "Pernikahan",
          en: "Marriage",
          ja: "結婚",
          zh: "婚姻",
          ko: "결혼",
          vi: "Hôn nhân",
          my: "လက်ထပ်ခြင်း",
          ne: "विवाह",
          ru: "Брак",
          si: "විවාහය",
        },
      },
      {
        jp: "しゃちょう",
        romaji: "Shachou",
        meaning: {
          id: "Direktur",
          en: "Director",
          ja: "社長",
          zh: "社长",
          ko: "사장",
          vi: "Giám đốc",
          my: "အုပ်ချုပ်မှူး",
          ne: "सञ्चालक",
          ru: "Директор",
          si: "අධ්‍යක්ෂ",
        },
      },
      {
        jp: "かいぎ",
        romaji: "Kaigi",
        meaning: {
          id: "Rapat",
          en: "Meeting",
          ja: "会議",
          zh: "会议",
          ko: "회의",
          vi: "Cuộc họp",
          my: "အစည်းအဝေး",
          ne: "बैठक",
          ru: "Собрание",
          si: "රැස්වීම",
        },
      },
      {
        jp: "よやく",
        romaji: "Yoyaku",
        meaning: {
          id: "Reservasi",
          en: "Reservation",
          ja: "予約",
          zh: "预约",
          ko: "예약",
          vi: "Đặt chỗ",
          my: "ကြိုတင်မှာယူမှု",
          ne: "आरक्षण",
          ru: "Бронирование",
          si: "වෙන්කිරීම",
        },
      },
      {
        jp: "りょこう",
        romaji: "Ryokou",
        meaning: {
          id: "Perjalanan",
          en: "Trip",
          ja: "旅行",
          zh: "旅行",
          ko: "여행",
          vi: "Chuyến đi",
          my: "ခရီးသွားမှု",
          ne: "यात्रा",
          ru: "Поездка",
          si: "ගමන",
        },
      },
      {
        jp: "てんき",
        romaji: "Tenki",
        meaning: {
          id: "Cuaca",
          en: "Weather",
          ja: "天気",
          zh: "天气",
          ko: "날씨",
          vi: "Thời tiết",
          my: "ရာသီဥတု",
          ne: "मौसम",
          ru: "Погода",
          si: "කාලගුණය",
        },
      },
      {
        jp: "きせつ",
        romaji: "Kisetsu",
        meaning: {
          id: "Musim",
          en: "Season",
          ja: "季節",
          zh: "季节",
          ko: "계절",
          vi: "Mùa",
          my: "ရာသီ",
          ne: "मौसम (ऋतु)",
          ru: "Сезон",
          si: "ඍතුව",
        },
      },
      {
        jp: "かんこう",
        romaji: "Kankou",
        meaning: {
          id: "Wisata",
          en: "Tourism",
          ja: "観光",
          zh: "观光",
          ko: "관광",
          vi: "Du lịch",
          my: "ခရီးသွားလုပ်ငန်း",
          ne: "पर्यटन",
          ru: "Туризм",
          si: "සංචාරක",
        },
      },
      {
        jp: "しょるい",
        romaji: "Shorui",
        meaning: {
          id: "Dokumen",
          en: "Document",
          ja: "書類",
          zh: "文件",
          ko: "서류",
          vi: "Tài liệu",
          my: "စာရွက်စာတမ်း",
          ne: "कागजात",
          ru: "Документ",
          si: "ලේඛනය",
        },
      },
    ],
  },

  // N3
  "N3_Kata Kerja": {
    level: "N3",
    catLabel: {
      id: "Kata Kerja",
      en: "Verbs",
      ja: "動詞",
      zh: "动词",
      ko: "동사",
      vi: "Động từ",
      my: "ကြိယာများ",
      ne: "क्रिया",
      ru: "Глаголы",
      si: "ක්‍රියා පද",
    },
    desc: {
      id: "Kosakata kata kerja (doushi) level N3",
      en: "Verb (doushi) vocabulary — N3 level",
      ja: "N3レベル動詞（doushi）語彙",
      zh: "N3级别动词（doushi）词汇",
      ko: "N3레벨동사（doushi）어휘",
      vi: "Động từ (doushi) từ vựng — cấp độ N3",
      my: "ကြိယာ (doushi) ဝေါဟာရ — အဆင့် N3",
      ne: "क्रिया (doushi) शब्दावली — स्तर N3",
      ru: "Глагол (doushi) лексика — уровень N3",
      si: "ක්‍රියා පද (doushi) වචන මාලාව — මට්ටම N3",
    },
    items: [
      {
        jp: "かんじる",
        romaji: "Kanjiru",
        meaning: {
          id: "Merasakan",
          en: "Feel",
          ja: "感じる",
          zh: "感受",
          ko: "느끼다",
          vi: "Cảm nhận",
          my: "ခံစားသည်",
          ne: "महसुस गर्नु",
          ru: "Чувствовать",
          si: "හැඟීම",
        },
      },
      {
        jp: "あたえる",
        romaji: "Ataeru",
        meaning: {
          id: "Memberikan",
          en: "Give",
          ja: "与える",
          zh: "给予",
          ko: "부여하다",
          vi: "Trao cho",
          my: "ပေးအပ်သည်",
          ne: "प्रदान गर्नु",
          ru: "Предоставлять",
          si: "ලබා දීම",
        },
      },
      {
        jp: "ささえる",
        romaji: "Sasaeru",
        meaning: {
          id: "Mendukung",
          en: "Support",
          ja: "支える",
          zh: "支持",
          ko: "지지하다",
          vi: "Ủng hộ",
          my: "ထောက်ခံသည်",
          ne: "समर्थन गर्नु",
          ru: "Поддерживать",
          si: "සහාය දීම",
        },
      },
      {
        jp: "みとめる",
        romaji: "Mitomeru",
        meaning: {
          id: "Mengakui",
          en: "Admit",
          ja: "認める",
          zh: "承认",
          ko: "인정하다",
          vi: "Thừa nhận",
          my: "အသိအမှတ်ပြုသည်",
          ne: "स्वीकार गर्नु",
          ru: "Признавать",
          si: "පිළිගැනීම",
        },
      },
      {
        jp: "うったえる",
        romaji: "Uttaeru",
        meaning: {
          id: "Menggugat / Menyampaikan",
          en: "Sue / Convey",
          ja: "訴える",
          zh: "控诉／表达",
          ko: "호소하다",
          vi: "Kiện / Bày tỏ",
          my: "တရားစွဲသည်",
          ne: "उजुरी गर्नु",
          ru: "Подавать иск / Выражать",
          si: "පැමිණිලි කිරීම",
        },
      },
      {
        jp: "のぞむ",
        romaji: "Nozomu",
        meaning: {
          id: "Mengharapkan",
          en: "Hope for",
          ja: "望む",
          zh: "期望",
          ko: "바라다",
          vi: "Mong đợi",
          my: "မျှော်လင့်သည်",
          ne: "आशा गर्नु",
          ru: "Надеяться на",
          si: "බලාපොරොත්තු වීම",
        },
      },
      {
        jp: "したがう",
        romaji: "Shitagau",
        meaning: {
          id: "Mematuhi / Mengikuti",
          en: "Obey / Follow",
          ja: "従う",
          zh: "遵守／跟从",
          ko: "따르다",
          vi: "Tuân theo",
          my: "လိုက်နာသည်",
          ne: "पालना गर्नु",
          ru: "Подчиняться",
          si: "අනුගමනය කිරීම",
        },
      },
      {
        jp: "ふくむ",
        romaji: "Fukumu",
        meaning: {
          id: "Mengandung / Termasuk",
          en: "Contain / Include",
          ja: "含む",
          zh: "包含",
          ko: "포함하다",
          vi: "Chứa đựng",
          my: "ပါဝင်သည်",
          ne: "समावेश गर्नु",
          ru: "Содержать",
          si: "අඩංගු වීම",
        },
      },
      {
        jp: "あらわす",
        romaji: "Arawasu",
        meaning: {
          id: "Menyatakan / Menunjukkan",
          en: "State / Show",
          ja: "表す",
          zh: "表明",
          ko: "나타내다",
          vi: "Bày tỏ",
          my: "ဖော်ပြသည်",
          ne: "व्यक्त गर्नु",
          ru: "Заявлять",
          si: "ප්‍රකාශ කිරීම",
        },
      },
      {
        jp: "かんけいする",
        romaji: "Kankei suru",
        meaning: {
          id: "Berhubungan dengan",
          en: "Related to",
          ja: "関係する",
          zh: "与……有关",
          ko: "관계하다",
          vi: "Liên quan đến",
          my: "နှင့်ဆက်စပ်သည်",
          ne: "सँग सम्बन्धित",
          ru: "Связан с",
          si: "සම්බන්ධ වේ",
        },
      },
      {
        jp: "かつやくする",
        romaji: "Katsuyaku suru",
        meaning: {
          id: "Berperan aktif",
          en: "Play an active role",
          ja: "活躍する",
          zh: "发挥积极作用",
          ko: "활약하다",
          vi: "Đóng vai trò tích cực",
          my: "တက်ကြွစွာ ပါဝင်သည်",
          ne: "सक्रिय भूमिका खेल्नु",
          ru: "Играть активную роль",
          si: "ක්‍රියාකාරී කාර්යභාරයක් ඉටු කිරීම",
        },
      },
      {
        jp: "はんだんする",
        romaji: "Handan suru",
        meaning: {
          id: "Menilai / Memutuskan",
          en: "Judge / Decide",
          ja: "判断する",
          zh: "判断／决定",
          ko: "판단하다",
          vi: "Đánh giá / Quyết định",
          my: "အကဲဖြတ်သည်",
          ne: "मूल्याङ्कन गर्नु",
          ru: "Оценивать / Решать",
          si: "තක්සේරු කිරීම",
        },
      },
      {
        jp: "かいぜんする",
        romaji: "Kaizen suru",
        meaning: {
          id: "Memperbaiki",
          en: "Improve",
          ja: "改善する",
          zh: "改善",
          ko: "개선하다",
          vi: "Cải thiện",
          my: "တိုးတက်အောင်လုပ်သည်",
          ne: "सुधार गर्नु",
          ru: "Улучшать",
          si: "වැඩිදියුණු කිරීම",
        },
      },
      {
        jp: "かんりする",
        romaji: "Kanri suru",
        meaning: {
          id: "Mengelola",
          en: "Manage",
          ja: "管理する",
          zh: "管理",
          ko: "관리하다",
          vi: "Quản lý",
          my: "စီမံခန့်ခွဲသည်",
          ne: "व्यवस्थापन गर्नु",
          ru: "Управлять",
          si: "කළමනාකරණය කිරීම",
        },
      },
      {
        jp: "けいけんする",
        romaji: "Keiken suru",
        meaning: {
          id: "Mengalami",
          en: "Experience",
          ja: "経験する",
          zh: "经历",
          ko: "경험하다",
          vi: "Trải qua",
          my: "ကြုံတွေ့သည်",
          ne: "अनुभव गर्नु",
          ru: "Переживать",
          si: "අත්විඳීම",
        },
      },
      {
        jp: "もとめる",
        romaji: "Motomeru",
        meaning: {
          id: "Meminta / Menuntut",
          en: "Request / Demand",
          ja: "求める",
          zh: "要求",
          ko: "요구하다",
          vi: "Yêu cầu",
          my: "တောင်းဆိုသည်",
          ne: "माग गर्नु",
          ru: "Требовать",
          si: "ඉල්ලා සිටීම",
        },
      },
      {
        jp: "うけつぐ",
        romaji: "Uketsugu",
        meaning: {
          id: "Mewarisi",
          en: "Inherit",
          ja: "受け継ぐ",
          zh: "继承",
          ko: "물려받다",
          vi: "Kế thừa",
          my: "အမွေဆက်ခံသည်",
          ne: "उत्तराधिकार पाउनु",
          ru: "Наследовать",
          si: "උරුම වීම",
        },
      },
      {
        jp: "みのる",
        romaji: "Minoru",
        meaning: {
          id: "Berbuah / Membawa hasil",
          en: "Bear fruit / Pay off",
          ja: "実る",
          zh: "结果／有成效",
          ko: "결실을 맺다",
          vi: "Đơm hoa kết trái",
          my: "အသီးအပွင့်ပေးသည်",
          ne: "फल दिनु",
          ru: "Приносить плоды",
          si: "ඵල ගැන්වීම",
        },
      },
      {
        jp: "たもつ",
        romaji: "Tamotsu",
        meaning: {
          id: "Menjaga / Mempertahankan",
          en: "Keep / Maintain",
          ja: "保つ",
          zh: "保持",
          ko: "유지하다",
          vi: "Giữ gìn",
          my: "ထိန်းသိမ်းသည်",
          ne: "कायम राख्नु",
          ru: "Сохранять",
          si: "රැකගැනීම",
        },
      },
      {
        jp: "みちびく",
        romaji: "Michibiku",
        meaning: {
          id: "Membimbing / Mengarahkan",
          en: "Guide / Direct",
          ja: "導く",
          zh: "引导",
          ko: "이끌다",
          vi: "Dẫn dắt",
          my: "လမ်းညွှန်သည်",
          ne: "मार्गदर्शन गर्नु",
          ru: "Направлять",
          si: "මඟ පෙන්වීම",
        },
      },
    ],
  },
  "N3_Kata Sifat I": {
    level: "N3",
    catLabel: {
      id: "Kata Sifat I",
      en: "I-Adjectives",
      ja: "い形容詞",
      zh: "い形容词",
      ko: "い형용사",
      vi: "Tính từ đuôi I",
      my: "i-နာမဝိသေသန",
      ne: "i-विशेषण",
      ru: "I-прилагательные",
      si: "i-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -i (i-keiyoushi) level N3",
      en: "I-adjective (i-keiyoushi) vocabulary — N3 level",
      ja: "N3レベルい形容詞（i-keiyoushi）語彙",
      zh: "N3级别い形容词（i-keiyoushi）词汇",
      ko: "N3레벨い형용사（i-keiyoushi）어휘",
      vi: "Tính từ đuôi i (i-keiyoushi) từ vựng — cấp độ N3",
      my: "i-နာမဝိသေသန (i-keiyoushi) ဝေါဟာရ — အဆင့် N3",
      ne: "i-विशेषण (i-keiyoushi) शब्दावली — स्तर N3",
      ru: "I-прилагательное (i-keiyoushi) лексика — уровень N3",
      si: "i-විශේෂණ (i-keiyoushi) වචන මාලාව — මට්ටම N3",
    },
    items: [
      {
        jp: "たのもしい",
        romaji: "Tanomoshii",
        meaning: {
          id: "Bisa diandalkan",
          en: "Reliable",
          ja: "頼もしい",
          zh: "可靠",
          ko: "믿음직한",
          vi: "Đáng tin cậy",
          my: "ယုံကြည်စိတ်ချရသော",
          ne: "भरपर्दो",
          ru: "Надёжный",
          si: "විශ්වාසදායක",
        },
      },
      {
        jp: "このましい",
        romaji: "Konomashii",
        meaning: {
          id: "Diinginkan / Disukai",
          en: "Desirable / Favored",
          ja: "好ましい",
          zh: "受欢迎",
          ko: "선호되는",
          vi: "Được ưa chuộng",
          my: "နှစ်သက်ခံရသော",
          ne: "मनपर्ने",
          ru: "Предпочитаемый",
          si: "කැමති",
        },
      },
      {
        jp: "すばらしい",
        romaji: "Subarashii",
        meaning: {
          id: "Luar biasa",
          en: "Amazing",
          ja: "すばらしい",
          zh: "了不起",
          ko: "훌륭한",
          vi: "Tuyệt vời",
          my: "အံ့ဖွယ်ကောင်းသော",
          ne: "अद्भुत",
          ru: "Замечательный",
          si: "අති විශිෂ්ට",
        },
      },
      {
        jp: "すごい",
        romaji: "Sugoi",
        meaning: {
          id: "Hebat / Dahsyat",
          en: "Great / Tremendous",
          ja: "すごい",
          zh: "厉害",
          ko: "대단한",
          vi: "Tuyệt vời / Ghê gớm",
          my: "အံ့ဖွယ်ကောင်းသော",
          ne: "शानदार",
          ru: "Потрясающий",
          si: "විශිෂ්ට",
        },
      },
      {
        jp: "きたない",
        romaji: "Kitanai",
        meaning: {
          id: "Kotor",
          en: "Dirty",
          ja: "汚い",
          zh: "脏",
          ko: "더럽다",
          vi: "Bẩn",
          my: "အညစ်အကြေး",
          ne: "फोहोर",
          ru: "Грязный",
          si: "අපිරිසිදු",
        },
      },
      {
        jp: "くさい",
        romaji: "Kusai",
        meaning: {
          id: "Bau",
          en: "Smelly",
          ja: "臭い",
          zh: "臭",
          ko: "냄새나다",
          vi: "Có mùi",
          my: "အနံ့ဆိုးသော",
          ne: "गन्हाउने",
          ru: "Вонючий",
          si: "දුගඳ",
        },
      },
      {
        jp: "にがい",
        romaji: "Nigai",
        meaning: {
          id: "Pahit",
          en: "Bitter",
          ja: "苦い",
          zh: "苦",
          ko: "쓰다",
          vi: "Đắng",
          my: "ခါး",
          ne: "तितो",
          ru: "Горький",
          si: "තිත්ත",
        },
      },
      {
        jp: "あまい",
        romaji: "Amai",
        meaning: {
          id: "Manis",
          en: "Sweet",
          ja: "甘い",
          zh: "甜",
          ko: "달다",
          vi: "Ngọt",
          my: "ချိုသော",
          ne: "गुलियो",
          ru: "Сладкий",
          si: "මිහිරි",
        },
      },
      {
        jp: "すっぱい",
        romaji: "Suppai",
        meaning: {
          id: "Asam",
          en: "Sour",
          ja: "酸っぱい",
          zh: "酸",
          ko: "신",
          vi: "Chua",
          my: "ချဉ်",
          ne: "अमिलो",
          ru: "Кислый",
          si: "ඇඹුල්",
        },
      },
      {
        jp: "からい",
        romaji: "Karai",
        meaning: {
          id: "Pedas",
          en: "Spicy",
          ja: "辛い",
          zh: "辣",
          ko: "맵다",
          vi: "Cay",
          my: "စပ်သော",
          ne: "पिरो",
          ru: "Острый (вкус)",
          si: "රස්නෙයි",
        },
      },
      {
        jp: "あやしい",
        romaji: "Ayashii",
        meaning: {
          id: "Mencurigakan",
          en: "Suspicious",
          ja: "怪しい",
          zh: "可疑",
          ko: "수상한",
          vi: "Đáng ngờ",
          my: "သံသယရှိဖွယ်",
          ne: "शंकास्पद",
          ru: "Подозрительный",
          si: "සැක සහිත",
        },
      },
      {
        jp: "うらやましい",
        romaji: "Urayamashii",
        meaning: {
          id: "Cemburu / Iri",
          en: "Jealous / Envious",
          ja: "うらやましい",
          zh: "嫉妒",
          ko: "부러운",
          vi: "Ghen tị",
          my: "မနာလိုသော",
          ne: "डाही",
          ru: "Завистливый",
          si: "ඊර්ෂ්‍යාව",
        },
      },
      {
        jp: "もったいない",
        romaji: "Mottainai",
        meaning: {
          id: "Sayang / Mubazir",
          en: "Wasteful",
          ja: "もったいない",
          zh: "可惜／浪费",
          ko: "아까운",
          vi: "Phí phạm",
          my: "အလဟဿဖြစ်သော",
          ne: "फजुल खर्च",
          ru: "Расточительный",
          si: "නාස්තිකාර",
        },
      },
      {
        jp: "するどい",
        romaji: "Surudoi",
        meaning: {
          id: "Tajam (analisis/perasaan)",
          en: "Sharp (analysis/perception)",
          ja: "鋭い",
          zh: "敏锐",
          ko: "예리한",
          vi: "Sắc bén",
          my: "ထက်မြက်သော",
          ne: "तीक्ष्ण",
          ru: "Острый (анализ/чутьё)",
          si: "තියුණු",
        },
      },
      {
        jp: "おそろしい",
        romaji: "Osoroshii",
        meaning: {
          id: "Mengerikan",
          en: "Terrifying",
          ja: "恐ろしい",
          zh: "可怕",
          ko: "무서운",
          vi: "Đáng sợ",
          my: "ကြောက်စရာ",
          ne: "डरलाग्दो",
          ru: "Ужасающий",
          si: "භයංකර",
        },
      },
      {
        jp: "はげしい",
        romaji: "Hageshii",
        meaning: {
          id: "Sengit / Hebat",
          en: "Intense / Fierce",
          ja: "激しい",
          zh: "激烈",
          ko: "격렬한",
          vi: "Dữ dội",
          my: "ပြင်းထန်သော",
          ne: "तीव्र",
          ru: "Ожесточённый",
          si: "තීව්‍ර",
        },
      },
      {
        jp: "くわしい",
        romaji: "Kuwashii",
        meaning: {
          id: "Detail / Rinci",
          en: "Detailed",
          ja: "詳しい",
          zh: "详细",
          ko: "상세한",
          vi: "Chi tiết",
          my: "အသေးစိတ်",
          ne: "विस्तृत",
          ru: "Подробный",
          si: "විස්තරාත්මක",
        },
      },
      {
        jp: "ちかい",
        romaji: "Chikai",
        meaning: {
          id: "Dekat",
          en: "Near",
          ja: "近い",
          zh: "近",
          ko: "가깝다",
          vi: "Gần",
          my: "နီး",
          ne: "नजिक",
          ru: "Близкий",
          si: "ළඟ",
        },
      },
      {
        jp: "とおい",
        romaji: "Tooi",
        meaning: {
          id: "Jauh",
          en: "Far",
          ja: "遠い",
          zh: "远",
          ko: "멀다",
          vi: "Xa",
          my: "ဝေးသော",
          ne: "टाढा",
          ru: "Далёкий",
          si: "දුර",
        },
      },
      {
        jp: "まずい",
        romaji: "Mazui",
        meaning: {
          id: "Tidak enak (rasa)",
          en: "Not tasty",
          ja: "まずい",
          zh: "不好吃",
          ko: "맛없는",
          vi: "Không ngon",
          my: "အရသာမကောင်းသော",
          ne: "स्वादिलो नभएको",
          ru: "Невкусный",
          si: "රසවත් නොවේ",
        },
      },
    ],
  },
  "N3_Kata Sifat Na": {
    level: "N3",
    catLabel: {
      id: "Kata Sifat Na",
      en: "Na-Adjectives",
      ja: "な形容詞",
      zh: "な形容词",
      ko: "な형용사",
      vi: "Tính từ đuôi Na",
      my: "na-နာမဝိသေသန",
      ne: "na-विशेषण",
      ru: "Na-прилагательные",
      si: "na-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -na (na-keiyoushi) level N3",
      en: "Na-adjective (na-keiyoushi) vocabulary — N3 level",
      ja: "N3レベルな形容詞（na-keiyoushi）語彙",
      zh: "N3级别な形容词（na-keiyoushi）词汇",
      ko: "N3레벨な형용사（na-keiyoushi）어휘",
      vi: "Tính từ đuôi na (na-keiyoushi) từ vựng — cấp độ N3",
      my: "na-နာမဝိသေသန (na-keiyoushi) ဝေါဟာရ — အဆင့် N3",
      ne: "na-विशेषण (na-keiyoushi) शब्दावली — स्तर N3",
      ru: "Na-прилагательное (na-keiyoushi) лексика — уровень N3",
      si: "na-විශේෂණ (na-keiyoushi) වචන මාලාව — මට්ටම N3",
    },
    items: [
      {
        jp: "じゅうよう",
        romaji: "Juuyou",
        meaning: {
          id: "Penting",
          en: "Important",
          ja: "大切な",
          zh: "重要",
          ko: "중요한",
          vi: "Quan trọng",
          my: "အရေးကြီးသော",
          ne: "महत्त्वपूर्ण",
          ru: "Важный",
          si: "වැදගත්",
        },
      },
      {
        jp: "てきとう",
        romaji: "Tekitou",
        meaning: {
          id: "Sesuai / Asal-asalan",
          en: "Suitable / Careless",
          ja: "適当な",
          zh: "随便／敷衍",
          ko: "적당한",
          vi: "Phù hợp / Qua loa",
          my: "သင့်တော်သော / လျစ်လျူရှုသော",
          ne: "मिल्दो / लापरवाही",
          ru: "Подходящий / Небрежный",
          si: "සුදුසු / නොසැලකිලිමත්",
        },
      },
      {
        jp: "しんちょう",
        romaji: "Shinchou",
        meaning: {
          id: "Hati-hati / Cermat",
          en: "Careful / Meticulous",
          ja: "慎重な",
          zh: "谨慎",
          ko: "신중한",
          vi: "Cẩn thận",
          my: "သတိထားသော",
          ne: "सावधान",
          ru: "Осторожный",
          si: "ප්‍රවේශම්",
        },
      },
      {
        jp: "ゆうこう",
        romaji: "Yuukou",
        meaning: {
          id: "Efektif / Berlaku",
          en: "Effective / Valid",
          ja: "有効な",
          zh: "有效",
          ko: "유효한",
          vi: "Hiệu quả / Có hiệu lực",
          my: "ထိရောက်သော",
          ne: "प्रभावकारी",
          ru: "Эффективный",
          si: "ඵලදායී",
        },
      },
      {
        jp: "こうへい",
        romaji: "Kouhei",
        meaning: {
          id: "Adil",
          en: "Fair",
          ja: "公平な",
          zh: "公平",
          ko: "공평하다",
          vi: "Công bằng",
          my: "တရားမျှတသော",
          ne: "निष्पक्ष",
          ru: "Справедливый",
          si: "සාධාරණ",
        },
      },
      {
        jp: "ふこうへい",
        romaji: "Fukouhei",
        meaning: {
          id: "Tidak adil",
          en: "Unfair",
          ja: "不公平な",
          zh: "不公平",
          ko: "불공평한",
          vi: "Bất công",
          my: "မမျှတသော",
          ne: "अन्यायपूर्ण",
          ru: "Несправедливый",
          si: "අසාධාරණ",
        },
      },
      {
        jp: "せっきょくてき",
        romaji: "Sekkyokuteki",
        meaning: {
          id: "Aktif / Proaktif",
          en: "Active / Proactive",
          ja: "積極的な",
          zh: "积极主动",
          ko: "적극적인",
          vi: "Chủ động",
          my: "တက်ကြွသော / ကြိုတင်ဆောင်ရွက်သော",
          ne: "सक्रिय",
          ru: "Активный / Инициативный",
          si: "ක්‍රියාශීලී / ප්‍රගතිශීලී",
        },
      },
      {
        jp: "しょうきょくてき",
        romaji: "Shoukyokuteki",
        meaning: {
          id: "Pasif",
          en: "Passive",
          ja: "消極的な",
          zh: "消极",
          ko: "소극적인",
          vi: "Thụ động",
          my: "နိုးကြားမှုမရှိသော",
          ne: "निष्क्रिय",
          ru: "Пассивный",
          si: "උදාසීන",
        },
      },
      {
        jp: "いっぱんてき",
        romaji: "Ippanteki",
        meaning: {
          id: "Umum",
          en: "General / Common",
          ja: "一般的な",
          zh: "一般",
          ko: "일반적인",
          vi: "Chung / Phổ biến",
          my: "ယေဘုယျ",
          ne: "सामान्य",
          ru: "Общий",
          si: "සාමාන්‍ය",
        },
      },
      {
        jp: "かくじつ",
        romaji: "Kakujitsu",
        meaning: {
          id: "Pasti / Tepat",
          en: "Certain / Exact",
          ja: "確実な",
          zh: "确切",
          ko: "확실한",
          vi: "Chắc chắn / Chính xác",
          my: "သေချာသော",
          ne: "निश्चित",
          ru: "Точный",
          si: "නිශ්චිත",
        },
      },
      {
        jp: "みょう",
        romaji: "Myou",
        meaning: {
          id: "Aneh / Janggal",
          en: "Strange / Odd",
          ja: "変な",
          zh: "奇怪",
          ko: "이상한",
          vi: "Kỳ lạ",
          my: "ထူးဆန်းသော",
          ne: "अनौठो",
          ru: "Странный",
          si: "අමුතු",
        },
      },
      {
        jp: "とくべつ",
        romaji: "Tokubetsu",
        meaning: {
          id: "Khusus / Istimewa",
          en: "Special",
          ja: "大切な",
          zh: "重要／特别",
          ko: "소중한",
          vi: "Quan trọng / Đặc biệt",
          my: "အရေးကြီးသော",
          ne: "महत्त्वपूर्ण",
          ru: "Важный / Особый",
          si: "වැදගත් / විශේෂ",
        },
      },
      {
        jp: "いがい",
        romaji: "Igai",
        meaning: {
          id: "Di luar perkiraan",
          en: "Unexpected",
          ja: "意外な",
          zh: "出乎意料",
          ko: "의외의",
          vi: "Ngoài dự đoán",
          my: "မမျှော်လင့်ဘဲ",
          ne: "अनपेक्षित",
          ru: "Неожиданный",
          si: "අනපේක්ෂිත",
        },
      },
      {
        jp: "むり",
        romaji: "Muri",
        meaning: {
          id: "Mustahil / Tidak mungkin",
          en: "Impossible",
          ja: "無理な",
          zh: "不可能",
          ko: "무리한",
          vi: "Bất khả thi",
          my: "မဖြစ်နိုင်သော",
          ne: "असम्भव",
          ru: "Невозможный",
          si: "කළ නොහැකි",
        },
      },
      {
        jp: "てきせつ",
        romaji: "Tekisetsu",
        meaning: {
          id: "Tepat / Sesuai",
          en: "Precise / Suitable",
          ja: "適切な",
          zh: "恰当",
          ko: "적절한",
          vi: "Thích hợp",
          my: "သင့်လျော်သော",
          ne: "उपयुक्त",
          ru: "Подходящий",
          si: "සුදුසු",
        },
      },
      {
        jp: "じゅうなん",
        romaji: "Juunan",
        meaning: {
          id: "Fleksibel / Lentur",
          en: "Flexible",
          ja: "柔軟な",
          zh: "灵活",
          ko: "유연한",
          vi: "Linh hoạt",
          my: "ပြောင်းလွယ်ပြင်လွယ်ရှိသော",
          ne: "लचिलो",
          ru: "Гибкий",
          si: "නම්‍යශීලී",
        },
      },
      {
        jp: "けんじつ",
        romaji: "Kenjitsu",
        meaning: {
          id: "Realistis / Stabil",
          en: "Realistic / Stable",
          ja: "堅実な",
          zh: "务实／稳定",
          ko: "견실한",
          vi: "Thực tế / Ổn định",
          my: "လက်တွေ့ကျပြီး တည်ငြိမ်သော",
          ne: "यथार्थवादी / स्थिर",
          ru: "Реалистичный / Стабильный",
          si: "යථාර්ථවාදී / ස්ථාවර",
        },
      },
      {
        jp: "のんき",
        romaji: "Nonki",
        meaning: {
          id: "Santai / Tidak khawatir",
          en: "Laid-back / Untroubled",
          ja: "のんきな",
          zh: "悠闲",
          ko: "태평한",
          vi: "Ung dung",
          my: "စိတ်ပေါ့ပါးသော",
          ne: "निश्चिन्त",
          ru: "Беззаботный",
          si: "නොසැලකිලිමත්",
        },
      },
      {
        jp: "はで",
        romaji: "Hade",
        meaning: {
          id: "Mencolok / Flamboyan",
          en: "Flashy / Flamboyant",
          ja: "派手な",
          zh: "花哨",
          ko: "화려한",
          vi: "Sặc sỡ",
          my: "ထင်ရှားသော",
          ne: "चम्किलो",
          ru: "Яркий / Броский",
          si: "දර්ශනීය",
        },
      },
      {
        jp: "じみ",
        romaji: "Jimi",
        meaning: {
          id: "Sederhana / Kalem",
          en: "Simple / Understated",
          ja: "地味な",
          zh: "朴素",
          ko: "수수한",
          vi: "Giản dị",
          my: "ရိုးရှင်းသော / တည်ငြိမ်သော",
          ne: "सादा",
          ru: "Скромный",
          si: "සරල / නිහඬ",
        },
      },
    ],
  },
  "N3_Kata Benda": {
    level: "N3",
    catLabel: {
      id: "Kata Benda",
      en: "Nouns",
      ja: "名詞",
      zh: "名词",
      ko: "명사",
      vi: "Danh từ",
      my: "နာမ်များ",
      ne: "नाम",
      ru: "Существительные",
      si: "නාම පද",
    },
    desc: {
      id: "Kosakata kata benda (meishi) level N3",
      en: "Noun (meishi) vocabulary — N3 level",
      ja: "N3レベル名詞（meishi）語彙",
      zh: "N3级别名词（meishi）词汇",
      ko: "N3레벨명사（meishi）어휘",
      vi: "Danh từ (meishi) từ vựng — cấp độ N3",
      my: "နာမ် (meishi) ဝေါဟာရ — အဆင့် N3",
      ne: "नाम (meishi) शब्दावली — स्तर N3",
      ru: "Существительное (meishi) лексика — уровень N3",
      si: "නාම පද (meishi) වචන මාලාව — මට්ටම N3",
    },
    items: [
      {
        jp: "けんきゅうしつ",
        romaji: "Kenkyuushitsu",
        meaning: {
          id: "Ruang penelitian",
          en: "Research room",
          ja: "研究室",
          zh: "研究室",
          ko: "연구실",
          vi: "Phòng nghiên cứu",
          my: "သုတေသနခန်း",
          ne: "अनुसन्धान कोठा",
          ru: "Исследовательская комната",
          si: "පර්යේෂණ කාමරය",
        },
      },
      {
        jp: "ろんぶん",
        romaji: "Ronbun",
        meaning: {
          id: "Makalah / Tesis",
          en: "Paper / Thesis",
          ja: "論文",
          zh: "论文",
          ko: "논문",
          vi: "Luận văn",
          my: "သုတေသနစာတမ်း",
          ne: "शोधपत्र",
          ru: "Научная работа",
          si: "පර්යේෂණ පත්‍රිකාව",
        },
      },
      {
        jp: "しけん",
        romaji: "Shiken",
        meaning: {
          id: "Ujian",
          en: "Exam",
          ja: "試験",
          zh: "考试",
          ko: "시험",
          vi: "Kỳ thi",
          my: "စာမေးပွဲ",
          ne: "परीक्षा",
          ru: "Экзамен",
          si: "විභාගය",
        },
      },
      {
        jp: "がくい",
        romaji: "Gakui",
        meaning: {
          id: "Gelar akademik",
          en: "Academic degree",
          ja: "学位",
          zh: "学位",
          ko: "학위",
          vi: "Bằng cấp",
          my: "ပညာရေးဘွဲ့",
          ne: "शैक्षिक उपाधि",
          ru: "Учёная степень",
          si: "අධ්‍යාපන සුදුසුකම",
        },
      },
      {
        jp: "しゅうし",
        romaji: "Shuushi",
        meaning: {
          id: "Magister",
          en: "Master's degree",
          ja: "修士",
          zh: "硕士",
          ko: "석사",
          vi: "Thạc sĩ",
          my: "မဟာဘွဲ့",
          ne: "स्नातकोत्तर",
          ru: "Магистр",
          si: "ශාස්ත්‍රපති",
        },
      },
      {
        jp: "はかせ",
        romaji: "Hakase",
        meaning: {
          id: "Doktor",
          en: "Doctorate",
          ja: "博士",
          zh: "博士",
          ko: "박사",
          vi: "Tiến sĩ",
          my: "ပါရဂူဘွဲ့",
          ne: "विद्यावारिधि",
          ru: "Доктор наук",
          si: "ආචාර්ය උපාධිය",
        },
      },
      {
        jp: "ひんしつ",
        romaji: "Hinshitsu",
        meaning: {
          id: "Kualitas",
          en: "Quality",
          ja: "品質",
          zh: "质量",
          ko: "품질",
          vi: "Chất lượng",
          my: "အရည်အသွေး",
          ne: "गुणस्तर",
          ru: "Качество",
          si: "ගුණාත්මකභාවය",
        },
      },
      {
        jp: "りゅうつう",
        romaji: "Ryuutsuu",
        meaning: {
          id: "Distribusi",
          en: "Distribution",
          ja: "流通",
          zh: "流通",
          ko: "유통",
          vi: "Phân phối",
          my: "ဖြန့်ဖြူးမှု",
          ne: "वितरण",
          ru: "Распределение",
          si: "බෙදාහැරීම",
        },
      },
      {
        jp: "はんばい",
        romaji: "Hanbai",
        meaning: {
          id: "Penjualan",
          en: "Sales",
          ja: "販売",
          zh: "销售",
          ko: "판매",
          vi: "Bán hàng",
          my: "ရောင်းချမှု",
          ne: "बिक्री",
          ru: "Продажи",
          si: "විකිණීම",
        },
      },
      {
        jp: "こうこく",
        romaji: "Koukoku",
        meaning: {
          id: "Iklan",
          en: "Advertisement",
          ja: "広告",
          zh: "广告",
          ko: "광고",
          vi: "Quảng cáo",
          my: "ကြော်ငြာ",
          ne: "विज्ञापन",
          ru: "Реклама",
          si: "දැන්වීම",
        },
      },
      {
        jp: "しじょう",
        romaji: "Shijou",
        meaning: {
          id: "Pasar",
          en: "Market",
          ja: "市場",
          zh: "市场",
          ko: "시장",
          vi: "Thị trường",
          my: "ဈေးကွက်",
          ne: "बजार",
          ru: "Рынок",
          si: "වෙළඳපොළ",
        },
      },
      {
        jp: "きょうそう",
        romaji: "Kyousou",
        meaning: {
          id: "Persaingan",
          en: "Competition",
          ja: "競争",
          zh: "竞争",
          ko: "경쟁",
          vi: "Cạnh tranh",
          my: "ယှဉ်ပြိုင်မှု",
          ne: "प्रतिस्पर्धा",
          ru: "Конкуренция",
          si: "තරඟය",
        },
      },
      {
        jp: "こうそくどうろ",
        romaji: "Kousokudouro",
        meaning: {
          id: "Jalan tol",
          en: "Toll road",
          ja: "高速道路",
          zh: "高速公路",
          ko: "고속도로",
          vi: "Đường cao tốc",
          my: "အမြန်လမ်း",
          ne: "राजमार्ग",
          ru: "Платная автомагистраль",
          si: "අධිවේගී මාර්ගය",
        },
      },
      {
        jp: "しんかんせん",
        romaji: "Shinkansen",
        meaning: {
          id: "Kereta cepat",
          en: "Bullet train",
          ja: "新幹線",
          zh: "新干线",
          ko: "신칸센",
          vi: "Tàu cao tốc",
          my: "ချစင်ကန်လျင်မြန်ရထား",
          ne: "छिटो रेल",
          ru: "Скоростной поезд",
          si: "වේගවත් දුම්රිය",
        },
      },
      {
        jp: "ていきけん",
        romaji: "Teikiken",
        meaning: {
          id: "Tiket komuter",
          en: "Commuter pass",
          ja: "定期券",
          zh: "月票",
          ko: "정기권",
          vi: "Vé tháng",
          my: "လစဉ်လက်မှတ်",
          ne: "यात्रु पास",
          ru: "Проездной билет",
          si: "මාසික ටිකට් පත",
        },
      },
      {
        jp: "こうわん",
        romaji: "Kouwan",
        meaning: {
          id: "Pelabuhan",
          en: "Port",
          ja: "港湾",
          zh: "港口",
          ko: "항구",
          vi: "Cảng",
          my: "ဆိပ်ကမ်း",
          ne: "बन्दरगाह",
          ru: "Порт",
          si: "වරාය",
        },
      },
      {
        jp: "じゅうたい",
        romaji: "Juutai",
        meaning: {
          id: "Kemacetan",
          en: "Traffic jam",
          ja: "渋滞",
          zh: "堵车",
          ko: "정체",
          vi: "Kẹt xe",
          my: "ယာဉ်ကြောပိတ်ဆို့မှု",
          ne: "ट्राफिक जाम",
          ru: "Пробка",
          si: "රථවාහන තදබදය",
        },
      },
      {
        jp: "しゅっぱつ",
        romaji: "Shuppatsu",
        meaning: {
          id: "Keberangkatan",
          en: "Departure",
          ja: "出発",
          zh: "出发",
          ko: "출발",
          vi: "Khởi hành",
          my: "ထွက်ခွာမှု",
          ne: "प्रस्थान",
          ru: "Отправление",
          si: "පිටත්වීම",
        },
      },
      {
        jp: "しゃかい",
        romaji: "Shakai",
        meaning: {
          id: "Masyarakat",
          en: "Society",
          ja: "社会",
          zh: "社会",
          ko: "사회",
          vi: "Xã hội",
          my: "လူ့အဖွဲ့အစည်း",
          ne: "समाज",
          ru: "Общество",
          si: "සමාජය",
        },
      },
      {
        jp: "かんきょう",
        romaji: "Kankyou",
        meaning: {
          id: "Lingkungan",
          en: "Environment",
          ja: "環境",
          zh: "环境",
          ko: "환경",
          vi: "Môi trường",
          my: "ပတ်ဝန်းကျင်",
          ne: "वातावरण",
          ru: "Окружающая среда",
          si: "පරිසරය",
        },
      },
      {
        jp: "しぜん",
        romaji: "Shizen",
        meaning: {
          id: "Alam",
          en: "Nature",
          ja: "自然",
          zh: "自然",
          ko: "자연",
          vi: "Thiên nhiên",
          my: "သဘာဝ",
          ne: "प्रकृति",
          ru: "Природа",
          si: "ස්වභාවය",
        },
      },
      {
        jp: "じんかん",
        romaji: "Jinkan",
        meaning: {
          id: "Hubungan manusia",
          en: "Human relations",
          ja: "人間関係",
          zh: "人际关系",
          ko: "인간관계",
          vi: "Quan hệ con người",
          my: "လူသားဆက်ဆံရေး",
          ne: "मानव सम्बन्ध",
          ru: "Человеческие отношения",
          si: "මානව සම්බන්ධතා",
        },
      },
      {
        jp: "こころ",
        romaji: "Kokoro",
        meaning: {
          id: "Hati",
          en: "Heart",
          ja: "心",
          zh: "心",
          ko: "마음",
          vi: "Trái tim",
          my: "နှလုံးသား",
          ne: "मन",
          ru: "Сердце",
          si: "හදවත",
        },
      },
      {
        jp: "おもいやり",
        romaji: "Omoiyari",
        meaning: {
          id: "Empati",
          en: "Empathy",
          ja: "共鳴",
          zh: "共鸣",
          ko: "공감",
          vi: "Đồng cảm",
          my: "စာနာမှု",
          ne: "समानुभूति",
          ru: "Эмпатия",
          si: "සානුකම්පිතභාවය",
        },
      },
      {
        jp: "かんり",
        romaji: "Kanri",
        meaning: {
          id: "Manajemen",
          en: "Management",
          ja: "経営",
          zh: "经营管理",
          ko: "경영",
          vi: "Quản lý",
          my: "စီမံခန့်ခွဲမှု",
          ne: "व्यवस्थापन",
          ru: "Менеджмент",
          si: "කළමනාකරණය",
        },
      },
      {
        jp: "うんえい",
        romaji: "Un'ei",
        meaning: {
          id: "Operasi",
          en: "Operation",
          ja: "運営",
          zh: "运营",
          ko: "운영",
          vi: "Vận hành",
          my: "လည်ပတ်မှု",
          ne: "सञ्चालन",
          ru: "Эксплуатация",
          si: "මෙහෙයුම",
        },
      },
      {
        jp: "せいさん",
        romaji: "Seisan",
        meaning: {
          id: "Produksi",
          en: "Production",
          ja: "生産",
          zh: "生产",
          ko: "생산",
          vi: "Sản xuất",
          my: "ထုတ်လုပ်မှု",
          ne: "उत्पादन",
          ru: "Производство",
          si: "නිෂ්පාදනය",
        },
      },
      {
        jp: "しょり",
        romaji: "Shori",
        meaning: {
          id: "Pemrosesan",
          en: "Processing",
          ja: "処理",
          zh: "处理",
          ko: "처리",
          vi: "Xử lý",
          my: "ဆောင်ရွက်မှု",
          ne: "प्रशोधन",
          ru: "Обработка",
          si: "සැකසීම",
        },
      },
      {
        jp: "せってい",
        romaji: "Settei",
        meaning: {
          id: "Pengaturan",
          en: "Setting / Arrangement",
          ja: "設定",
          zh: "设置",
          ko: "설정",
          vi: "Cài đặt",
          my: "ဆက်တင်",
          ne: "सेटिङ",
          ru: "Настройка",
          si: "සැකසුම",
        },
      },
      {
        jp: "かいぜん",
        romaji: "Kaizen",
        meaning: {
          id: "Perbaikan",
          en: "Improvement",
          ja: "修理",
          zh: "修理",
          ko: "수리",
          vi: "Sửa chữa",
          my: "ပြုပြင်မှု",
          ne: "मर्मत",
          ru: "Ремонт",
          si: "අලුත්වැඩියාව",
        },
      },
      {
        jp: "しょくぎょう",
        romaji: "Shokugyou",
        meaning: {
          id: "Profesi",
          en: "Profession",
          ja: "職業",
          zh: "职业",
          ko: "직업",
          vi: "Nghề nghiệp",
          my: "အသက်မွေးဝမ်းကျောင်း",
          ne: "पेशा",
          ru: "Профессия",
          si: "වෘත්තිය",
        },
      },
      {
        jp: "きゃりあ",
        romaji: "Kyaria",
        meaning: {
          id: "Karir",
          en: "Career",
          ja: "キャリア",
          zh: "职业生涯",
          ko: "경력",
          vi: "Sự nghiệp",
          my: "အသက်မွေးဝမ်းကျောင်း",
          ne: "करियर",
          ru: "Карьера",
          si: "වෘත්තිය",
        },
      },
      {
        jp: "せんもんか",
        romaji: "Senmonka",
        meaning: {
          id: "Spesialis",
          en: "Specialist",
          ja: "専門家",
          zh: "专家",
          ko: "전문가",
          vi: "Chuyên gia",
          my: "ကျွမ်းကျင်သူ",
          ne: "विशेषज्ञ",
          ru: "Специалист",
          si: "විශේෂඥයා",
        },
      },
      {
        jp: "じつりょく",
        romaji: "Jitsuryoku",
        meaning: {
          id: "Kemampuan",
          en: "Ability",
          ja: "実力",
          zh: "能力",
          ko: "실력",
          vi: "Năng lực",
          my: "စွမ်းရည်",
          ne: "क्षमता",
          ru: "Способность",
          si: "හැකියාව",
        },
      },
      {
        jp: "しんにん",
        romaji: "Shinnin",
        meaning: {
          id: "Kepercayaan",
          en: "Trust",
          ja: "信頼",
          zh: "信任",
          ko: "신뢰",
          vi: "Sự tin tưởng",
          my: "ယုံကြည်မှု",
          ne: "विश्वास",
          ru: "Доверие",
          si: "විශ්වාසය",
        },
      },
      {
        jp: "そんちょう",
        romaji: "Sonchou",
        meaning: {
          id: "Penghormatan",
          en: "Respect",
          ja: "尊重",
          zh: "尊重",
          ko: "존중",
          vi: "Sự tôn trọng",
          my: "လေးစားမှု",
          ne: "सम्मान",
          ru: "Уважение",
          si: "ගෞරවය",
        },
      },
      {
        jp: "けいざい",
        romaji: "Keizai",
        meaning: {
          id: "Ekonomi",
          en: "Economy",
          ja: "経済",
          zh: "经济",
          ko: "경제",
          vi: "Kinh tế",
          my: "စီးပွားရေး",
          ne: "अर्थतन्त्र",
          ru: "Экономика",
          si: "ආර්ථිකය",
        },
      },
      {
        jp: "せいじ",
        romaji: "Seiji",
        meaning: {
          id: "Politik",
          en: "Politics",
          ja: "政治",
          zh: "政治",
          ko: "정치",
          vi: "Chính trị",
          my: "နိုင်ငံရေး",
          ne: "राजनीति",
          ru: "Политика",
          si: "දේශපාලනය",
        },
      },
      {
        jp: "ぶんか",
        romaji: "Bunka",
        meaning: {
          id: "Budaya",
          en: "Culture",
          ja: "文化",
          zh: "文化",
          ko: "문화",
          vi: "Văn hóa",
          my: "ယဉ်ကျေးမှု",
          ne: "संस्कृति",
          ru: "Культура",
          si: "සංස්කෘතිය",
        },
      },
      {
        jp: "ほうりつ",
        romaji: "Houritsu",
        meaning: {
          id: "Hukum",
          en: "Law",
          ja: "法律",
          zh: "法律",
          ko: "법률",
          vi: "Luật pháp",
          my: "ဥပဒေ",
          ne: "कानुन",
          ru: "Закон",
          si: "නීතිය",
        },
      },
    ],
  },

  // N2
  "N2_Kata Kerja": {
    level: "N2",
    catLabel: {
      id: "Kata Kerja",
      en: "Verbs",
      ja: "動詞",
      zh: "动词",
      ko: "동사",
      vi: "Động từ",
      my: "ကြိယာများ",
      ne: "क्रिया",
      ru: "Глаголы",
      si: "ක්‍රියා පද",
    },
    desc: {
      id: "Kosakata kata kerja (doushi) level N2",
      en: "Verb (doushi) vocabulary — N2 level",
      ja: "N2レベル動詞（doushi）語彙",
      zh: "N2级别动词（doushi）词汇",
      ko: "N2레벨동사（doushi）어휘",
      vi: "Động từ (doushi) từ vựng — cấp độ N2",
      my: "ကြိယာ (doushi) ဝေါဟာရ — အဆင့် N2",
      ne: "क्रिया (doushi) शब्दावली — स्तर N2",
      ru: "Глагол (doushi) лексика — уровень N2",
      si: "ක්‍රියා පද (doushi) වචන මාලාව — මට්ටම N2",
    },
    items: [
      {
        jp: "ともなう",
        romaji: "Tomonau",
        meaning: {
          id: "Menyertai / Disertai",
          en: "Accompany / Accompanied by",
          ja: "伴う",
          zh: "伴随",
          ko: "동반하다",
          vi: "Kèm theo",
          my: "ပါဝင်ပါသည်",
          ne: "साथमा हुनु",
          ru: "Сопровождать",
          si: "සමඟ එකතු වීම",
        },
      },
      {
        jp: "おうじる",
        romaji: "Oujiru",
        meaning: {
          id: "Merespons / Menanggapi",
          en: "Respond",
          ja: "応じる",
          zh: "回应",
          ko: "응답하다",
          vi: "Đáp lại",
          my: "တုံ့ပြန်သည်",
          ne: "प्रतिक्रिया दिनु",
          ru: "Отвечать",
          si: "ප්‍රතිචාර දැක්වීම",
        },
      },
      {
        jp: "もとづく",
        romaji: "Motozuku",
        meaning: {
          id: "Berdasarkan",
          en: "Based on",
          ja: "基づく",
          zh: "基于",
          ko: "기반하다",
          vi: "Dựa trên",
          my: "အခြေခံသော",
          ne: "आधारित",
          ru: "Основан на",
          si: "පදනම් වූ",
        },
      },
      {
        jp: "かかわる",
        romaji: "Kakawaru",
        meaning: {
          id: "Berhubungan / Terlibat",
          en: "Related / Involved",
          ja: "関わる",
          zh: "相关／涉及",
          ko: "관련되다",
          vi: "Liên quan",
          my: "ဆက်စပ်သော",
          ne: "सम्बन्धित",
          ru: "Связан / Вовлечён",
          si: "සම්බන්ධ",
        },
      },
      {
        jp: "たずさわる",
        romaji: "Tazusawaru",
        meaning: {
          id: "Terlibat dalam (pekerjaan)",
          en: "Engaged in (work)",
          ja: "携わる",
          zh: "从事（工作）",
          ko: "종사하다（업무）",
          vi: "Tham gia (công việc)",
          my: "ပါဝင်ဆောင်ရွက်သော (အလုပ်)",
          ne: "संलग्न (काम)",
          ru: "Занят (работой)",
          si: "සම්බන්ධ (රැකියාව)",
        },
      },
      {
        jp: "はかる",
        romaji: "Hakaru",
        meaning: {
          id: "Mengukur",
          en: "Measure",
          ja: "はかる",
          zh: "测量",
          ko: "측정하다",
          vi: "Đo lường",
          my: "တိုင်းတာသည်",
          ne: "नाप्नु",
          ru: "Измерять",
          si: "මැනීම",
        },
      },
      {
        jp: "みなす",
        romaji: "Minasu",
        meaning: {
          id: "Menganggap",
          en: "Regard as",
          ja: "みなす",
          zh: "视为",
          ko: "간주하다",
          vi: "Coi là",
          my: "သတ်မှတ်သည်",
          ne: "ठान्नु",
          ru: "Считать",
          si: "සලකනවා",
        },
      },
      {
        jp: "うけとめる",
        romaji: "Uketomeru",
        meaning: {
          id: "Menerima / Menanggapi",
          en: "Accept / Respond",
          ja: "受け止める",
          zh: "接纳／应对",
          ko: "받아들이다",
          vi: "Đón nhận",
          my: "လက်ခံတုံ့ပြန်သည်",
          ne: "स्वीकार्नु / प्रतिक्रिया दिनु",
          ru: "Принимать / Реагировать",
          si: "පිළිගැනීම",
        },
      },
      {
        jp: "つきとめる",
        romaji: "Tsukitomeru",
        meaning: {
          id: "Menemukan / Memastikan",
          en: "Discover / Confirm",
          ja: "突き止める",
          zh: "查明",
          ko: "밝혀내다",
          vi: "Tìm ra / Xác nhận",
          my: "တွေ့ရှိသည်",
          ne: "पत्ता लगाउनु",
          ru: "Обнаруживать / Устанавливать",
          si: "සොයාගැනීම",
        },
      },
      {
        jp: "かたよる",
        romaji: "Katayoru",
        meaning: {
          id: "Bias / Berat sebelah",
          en: "Biased / One-sided",
          ja: "偏る",
          zh: "偏颇",
          ko: "치우치다",
          vi: "Thiên vị",
          my: "မျှတမှုမရှိသော",
          ne: "पक्षपाती",
          ru: "Предвзятый",
          si: "පක්ෂග්‍රාහී",
        },
      },
      {
        jp: "おちいる",
        romaji: "Ochiiru",
        meaning: {
          id: "Terjerumus / Terperosok",
          en: "Fall into (a trap/state)",
          ja: "陥る",
          zh: "陷入",
          ko: "빠지다",
          vi: "Sa vào",
          my: "ကျရောက်သည်",
          ne: "फस्नु",
          ru: "Впадать (в состояние)",
          si: "ගැලවී වැටීම",
        },
      },
      {
        jp: "こころがける",
        romaji: "Kokorogakeru",
        meaning: {
          id: "Berusaha / Memperhatikan",
          en: "Make an effort / Pay attention",
          ja: "心がける",
          zh: "努力／留意",
          ko: "유의하다",
          vi: "Cố gắng / Chú ý",
          my: "ကြိုးစားသည် / အာရုံစိုက်သည်",
          ne: "प्रयास गर्नु / ध्यान दिनु",
          ru: "Стараться / Быть внимательным",
          si: "උත්සාහ කිරීම / අවධානය යොමු කිරීම",
        },
      },
      {
        jp: "みちる",
        romaji: "Michiru",
        meaning: {
          id: "Penuh",
          en: "Full",
          ja: "満ちる",
          zh: "满",
          ko: "가득한",
          vi: "Đầy",
          my: "ပြည့်သော",
          ne: "भरिएको",
          ru: "Полный",
          si: "පිරුණු",
        },
      },
      {
        jp: "ふくめる",
        romaji: "Fukumeru",
        meaning: {
          id: "Memasukkan / Menyertakan",
          en: "Include",
          ja: "含める",
          zh: "包含",
          ko: "포함하다",
          vi: "Bao gồm",
          my: "ထည့်သွင်းသည်",
          ne: "समावेश गर्नु",
          ru: "Включать",
          si: "ඇතුළත් කිරීම",
        },
      },
      {
        jp: "みなおす",
        romaji: "Minaosu",
        meaning: {
          id: "Meninjau ulang",
          en: "Review again",
          ja: "見直す",
          zh: "重新审视",
          ko: "재검토하다",
          vi: "Xem xét lại",
          my: "ပြန်လည်သုံးသပ်သည်",
          ne: "पुनरावलोकन गर्नु",
          ru: "Пересматривать",
          si: "නැවත සමාලෝචනය",
        },
      },
      {
        jp: "うけいれる",
        romaji: "Ukeireru",
        meaning: {
          id: "Menerima",
          en: "Receive",
          ja: "受ける",
          zh: "接受",
          ko: "받다",
          vi: "Nhận",
          my: "လက်ခံသည်",
          ne: "पाउनु",
          ru: "Получать",
          si: "ලැබෙනවා",
        },
      },
      {
        jp: "はんえいする",
        romaji: "Han'ei suru",
        meaning: {
          id: "Mencerminkan",
          en: "Reflect",
          ja: "反映する",
          zh: "反映",
          ko: "반영하다",
          vi: "Phản ánh",
          my: "ရောင်ပြန်ဟပ်သည်",
          ne: "प्रतिबिम्बित गर्नु",
          ru: "Отражать",
          si: "පිළිබිඹු කිරීම",
        },
      },
      {
        jp: "かいけつする",
        romaji: "Kaiketsu suru",
        meaning: {
          id: "Menyelesaikan (masalah)",
          en: "Resolve (a problem)",
          ja: "解決する",
          zh: "解决（问题）",
          ko: "해결하다",
          vi: "Giải quyết (vấn đề)",
          my: "ဖြေရှင်းသည်",
          ne: "समाधान गर्नु",
          ru: "Решать (проблему)",
          si: "විසඳීම",
        },
      },
      {
        jp: "しゅちょうする",
        romaji: "Shuchou suru",
        meaning: {
          id: "Mengklaim / Berargumen",
          en: "Claim / Argue",
          ja: "主張する",
          zh: "主张",
          ko: "주장하다",
          vi: "Khẳng định",
          my: "အခိုင်အမာဆိုသည်",
          ne: "दाबी गर्नु",
          ru: "Утверждать",
          si: "හිමිකම් කීම",
        },
      },
      {
        jp: "よくせいする",
        romaji: "Yokusei suru",
        meaning: {
          id: "Menekan / Mengendalikan",
          en: "Suppress / Control",
          ja: "抑制する",
          zh: "抑制／控制",
          ko: "억제하다",
          vi: "Kiềm chế",
          my: "ထိန်းချုပ်သည်",
          ne: "नियन्त्रण गर्नु",
          ru: "Подавлять / Контролировать",
          si: "පාලනය කිරීම",
        },
      },
    ],
  },
  "N2_Kata Sifat I": {
    level: "N2",
    catLabel: {
      id: "Kata Sifat I",
      en: "I-Adjectives",
      ja: "い形容詞",
      zh: "い形容词",
      ko: "い형용사",
      vi: "Tính từ đuôi I",
      my: "i-နာမဝိသေသန",
      ne: "i-विशेषण",
      ru: "I-прилагательные",
      si: "i-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -i (i-keiyoushi) level N2",
      en: "I-adjective (i-keiyoushi) vocabulary — N2 level",
      ja: "N2レベルい形容詞（i-keiyoushi）語彙",
      zh: "N2级别い形容词（i-keiyoushi）词汇",
      ko: "N2레벨い형용사（i-keiyoushi）어휘",
      vi: "Tính từ đuôi i (i-keiyoushi) từ vựng — cấp độ N2",
      my: "i-နာမဝိသေသန (i-keiyoushi) ဝေါဟာရ — အဆင့် N2",
      ne: "i-विशेषण (i-keiyoushi) शब्दावली — स्तर N2",
      ru: "I-прилагательное (i-keiyoushi) лексика — уровень N2",
      si: "i-විශේෂණ (i-keiyoushi) වචන මාලාව — මට්ටම N2",
    },
    items: [
      {
        jp: "のぞましい",
        romaji: "Nozomashii",
        meaning: {
          id: "Diharapkan / Ideal",
          en: "Desirable / Ideal",
          ja: "望ましい",
          zh: "理想／期望",
          ko: "바람직한",
          vi: "Mong muốn / Lý tưởng",
          my: "လိုချင်သော / စံပြ",
          ne: "चाहिने / आदर्श",
          ru: "Желательный / Идеальный",
          si: "අපේක්ෂිත / පරමාදර්ශී",
        },
      },
      {
        jp: "いちじるしい",
        romaji: "Ichijirushii",
        meaning: {
          id: "Mencolok / Signifikan",
          en: "Noticeable / Significant",
          ja: "著しい",
          zh: "显著",
          ko: "두드러진",
          vi: "Đáng chú ý",
          my: "သိသာထင်ရှားသော",
          ne: "उल्लेखनीय",
          ru: "Значительный",
          si: "කැපී පෙනෙන",
        },
      },
      {
        jp: "はなはだしい",
        romaji: "Hanahadashii",
        meaning: {
          id: "Sangat / Ekstrem",
          en: "Very / Extreme",
          ja: "甚だしい",
          zh: "极其",
          ko: "심한",
          vi: "Cực kỳ",
          my: "အလွန်",
          ne: "अत्यन्त",
          ru: "Крайний",
          si: "අතිශය",
        },
      },
      {
        jp: "あっけない",
        romaji: "Akkenai",
        meaning: {
          id: "Terlalu cepat berakhir",
          en: "Ends too soon",
          ja: "あっけない",
          zh: "太快结束",
          ko: "허무하게 끝나는",
          vi: "Kết thúc quá nhanh",
          my: "လျင်မြန်စွာပြီးဆုံးသွားသော",
          ne: "चाँडै सकिने",
          ru: "Слишком быстро заканчивается",
          si: "ඉක්මනින් අවසන් වන",
        },
      },
      {
        jp: "くだらない",
        romaji: "Kudaranai",
        meaning: {
          id: "Tidak berguna / Remeh",
          en: "Useless / Trivial",
          ja: "くだらない",
          zh: "无聊／没用",
          ko: "쓸데없는",
          vi: "Vô ích / Tầm thường",
          my: "အသုံးမဝင်သော",
          ne: "बेकामे",
          ru: "Бесполезный",
          si: "නිෂ්ඵල",
        },
      },
      {
        jp: "みっともない",
        romaji: "Mittomonai",
        meaning: {
          id: "Memalukan",
          en: "Embarrassing",
          ja: "みっともない",
          zh: "丢脸",
          ko: "창피한",
          vi: "Đáng xấu hổ",
          my: "အရှက်ကွဲစေသော",
          ne: "लाजमर्दो",
          ru: "Постыдный",
          si: "ලැජ්ජාසහගත",
        },
      },
      {
        jp: "そっけない",
        romaji: "Sokkenai",
        meaning: {
          id: "Dingin / Tak acuh",
          en: "Cold / Indifferent",
          ja: "そっけない",
          zh: "冷淡",
          ko: "쌀쌀맞은",
          vi: "Lạnh nhạt",
          my: "စိတ်မဝင်စားသော",
          ne: "बेवास्ता गर्ने",
          ru: "Холодный / Равнодушный",
          si: "උදාසීන",
        },
      },
      {
        jp: "ものたりない",
        romaji: "Monotarinai",
        meaning: {
          id: "Kurang memuaskan",
          en: "Unsatisfying",
          ja: "物足りない",
          zh: "不满足",
          ko: "아쉬운",
          vi: "Chưa thỏa mãn",
          my: "မကျေနပ်ဖွယ်",
          ne: "असन्तोषजनक",
          ru: "Неудовлетворительный",
          si: "අතෘප්තිකර",
        },
      },
      {
        jp: "かしこい",
        romaji: "Kashikoi",
        meaning: {
          id: "Pintar / Cerdas",
          en: "Smart / Intelligent",
          ja: "かしこい",
          zh: "聪明",
          ko: "똑똑한",
          vi: "Thông minh",
          my: "ဉာဏ်ကောင်းသော",
          ne: "चलाख",
          ru: "Умный",
          si: "බුද්ධිමත්",
        },
      },
      {
        jp: "ずるい",
        romaji: "Zurui",
        meaning: {
          id: "Licik",
          en: "Sly",
          ja: "ずるい",
          zh: "狡猾",
          ko: "교활한",
          vi: "Xảo quyệt",
          my: "ပရိယာယ်ကြံသော",
          ne: "धूर्त",
          ru: "Хитрый",
          si: "කපටි",
        },
      },
      {
        jp: "おしい",
        romaji: "Oshii",
        meaning: {
          id: "Sayang sekali",
          en: "What a pity",
          ja: "惜しい",
          zh: "真可惜",
          ko: "안타까운",
          vi: "Thật đáng tiếc",
          my: "တကယ်ကို ဝမ်းနည်းစရာ",
          ne: "धेरै दु:खको कुरा",
          ru: "Как жаль",
          si: "ඉතා කනගාටුයි",
        },
      },
      {
        jp: "くるしい",
        romaji: "Kurushii",
        meaning: {
          id: "Menyiksa / Berat",
          en: "Agonizing / Hard",
          ja: "苦しい",
          zh: "痛苦",
          ko: "괴로운",
          vi: "Đau khổ",
          my: "ပင်ပန်းဆင်းရဲသော",
          ne: "पीडादायक",
          ru: "Мучительный",
          si: "වේදනාකාරී",
        },
      },
      {
        jp: "たやすい",
        romaji: "Tayasui",
        meaning: {
          id: "Sangat mudah",
          en: "Very easy",
          ja: "たやすい",
          zh: "非常容易",
          ko: "매우 쉬운",
          vi: "Rất dễ",
          my: "အလွန်လွယ်",
          ne: "धेरै सजिलो",
          ru: "Очень лёгкий",
          si: "ඉතා පහසු",
        },
      },
      {
        jp: "のろい",
        romaji: "Noroi",
        meaning: {
          id: "Lambat",
          en: "Slow",
          ja: "鈍い",
          zh: "迟钝",
          ko: "둔한",
          vi: "Chậm chạp",
          my: "နှေးကွေးသော",
          ne: "सुस्त",
          ru: "Медлительный",
          si: "මන්දගාමී",
        },
      },
      {
        jp: "あぶなっかしい",
        romaji: "Abunakkashii",
        meaning: {
          id: "Berbahaya / Mengkhawatirkan",
          en: "Dangerous / Worrying",
          ja: "危なっかしい",
          zh: "令人担忧的危险",
          ko: "아슬아슬한",
          vi: "Nguy hiểm đáng lo",
          my: "စိုးရိမ်ဖွယ် အန္တရာယ်",
          ne: "चिन्ताजनक खतरा",
          ru: "Опасно тревожный",
          si: "කනස්සල්ලට කරුණක් වන අනතුරුදායක",
        },
      },
      {
        jp: "みすぼらしい",
        romaji: "Misuborashii",
        meaning: {
          id: "Kumal / Lusuh",
          en: "Shabby / Worn-out",
          ja: "みすぼらしい",
          zh: "破旧",
          ko: "초라한",
          vi: "Tồi tàn",
          my: "မလှသော",
          ne: "मैलो",
          ru: "Потрёпанный",
          si: "අවලස්සන",
        },
      },
      {
        jp: "けむたい",
        romaji: "Kemutai",
        meaning: {
          id: "Berasap / Menyesakkan",
          en: "Smoky / Stifling",
          ja: "煙たい",
          zh: "烟雾弥漫",
          ko: "연기 나는",
          vi: "Khói mù mịt",
          my: "ခေါင်းမူးဖွယ် ငွေ့ထူသော",
          ne: "धुँवायुक्त",
          ru: "Дымный",
          si: "දුම් සහිත",
        },
      },
      {
        jp: "しぶい",
        romaji: "Shibui",
        meaning: {
          id: "Sepat / Bergaya kalem",
          en: "Astringent / Understated (style)",
          ja: "渋い",
          zh: "涩／雅致",
          ko: "떫은／수수한",
          vi: "Chát / Trầm lắng",
          my: "ချဉ်ငန် / ရိုးရိုးလှသော",
          ne: "कसैलो / सादा शैली",
          ru: "Терпкий / Со вкусом сдержанный",
          si: "කරකාෂ / නිහඬ රුචිය",
        },
      },
      {
        jp: "なまぐさい",
        romaji: "Namagusai",
        meaning: {
          id: "Bau anyir",
          en: "Fishy smell",
          ja: "生臭い",
          zh: "腥味",
          ko: "비린내",
          vi: "Mùi tanh",
          my: "ငါးငွေ့ရ",
          ne: "कस्सिलो गन्ध",
          ru: "Рыбный запах",
          si: "මාළු ගඳ",
        },
      },
      {
        jp: "ねむたい",
        romaji: "Nemutai",
        meaning: {
          id: "Mengantuk",
          en: "Sleepy",
          ja: "眠い",
          zh: "困",
          ko: "졸리다",
          vi: "Buồn ngủ",
          my: "အိပ်ငိုက်သော",
          ne: "निद्रा लाग्नु",
          ru: "Сонный",
          si: "නින්ද",
        },
      },
    ],
  },
  "N2_Kata Sifat Na": {
    level: "N2",
    catLabel: {
      id: "Kata Sifat Na",
      en: "Na-Adjectives",
      ja: "な形容詞",
      zh: "な形容词",
      ko: "な형용사",
      vi: "Tính từ đuôi Na",
      my: "na-နာမဝိသေသန",
      ne: "na-विशेषण",
      ru: "Na-прилагательные",
      si: "na-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -na (na-keiyoushi) level N2",
      en: "Na-adjective (na-keiyoushi) vocabulary — N2 level",
      ja: "N2レベルな形容詞（na-keiyoushi）語彙",
      zh: "N2级别な形容词（na-keiyoushi）词汇",
      ko: "N2레벨な형용사（na-keiyoushi）어휘",
      vi: "Tính từ đuôi na (na-keiyoushi) từ vựng — cấp độ N2",
      my: "na-နာမဝိသေသန (na-keiyoushi) ဝေါဟာရ — အဆင့် N2",
      ne: "na-विशेषण (na-keiyoushi) शब्दावली — स्तर N2",
      ru: "Na-прилагательное (na-keiyoushi) лексика — уровень N2",
      si: "na-විශේෂණ (na-keiyoushi) වචන මාලාව — මට්ටම N2",
    },
    items: [
      {
        jp: "グローバル",
        romaji: "Gurōbaru",
        meaning: {
          id: "Global",
          en: "Global",
          ja: "グローバルな",
          zh: "全球的",
          ko: "글로벌한",
          vi: "Toàn cầu",
          my: "ကမ္ဘာလုံးဆိုင်ရာ",
          ne: "विश्वव्यापी",
          ru: "Глобальный",
          si: "ගෝලීය",
        },
      },
      {
        jp: "げんみつ",
        romaji: "Genmitsu",
        meaning: {
          id: "Ketat / Teliti",
          en: "Strict / Meticulous",
          ja: "厳密な",
          zh: "严谨",
          ko: "엄밀한",
          vi: "Nghiêm ngặt / Tỉ mỉ",
          my: "တိကျစွာစစ်ဆေးသော",
          ne: "कडा / सूक्ष्म",
          ru: "Строгий / Тщательный",
          si: "දැඩි / ප්‍රවේශම් සහිත",
        },
      },
      {
        jp: "そうとう",
        romaji: "Soutou",
        meaning: {
          id: "Cukup banyak / Sepadan",
          en: "Considerable / Fairly matched",
          ja: "相当な",
          zh: "相当多／相称",
          ko: "상당한",
          vi: "Kha khá / Tương xứng",
          my: "သိသိသာသာများသော",
          ne: "उल्लेखनीय",
          ru: "Довольно значительный",
          si: "සැලකිය හැකි",
        },
      },
      {
        jp: "ばくぜん",
        romaji: "Bakuzen",
        meaning: {
          id: "Samar / Tidak jelas",
          en: "Vague / Unclear",
          ja: "漠然とした",
          zh: "模糊",
          ko: "막연한",
          vi: "Mơ hồ",
          my: "မရေရာသော",
          ne: "अस्पष्ट",
          ru: "Смутный",
          si: "අපැහැදිලි",
        },
      },
      {
        jp: "けんちょ",
        romaji: "Kencho",
        meaning: {
          id: "Mencolok / Nyata",
          en: "Noticeable / Evident",
          ja: "顕著な",
          zh: "明显",
          ko: "현저한",
          vi: "Rõ rệt",
          my: "ထင်ရှားသော",
          ne: "स्पष्ट",
          ru: "Заметный",
          si: "පැහැදිලි",
        },
      },
      {
        jp: "しんけん",
        romaji: "Shinken",
        meaning: {
          id: "Serius / Sungguh-sungguh",
          en: "Serious / Earnest",
          ja: "真剣な",
          zh: "认真",
          ko: "진지한",
          vi: "Nghiêm túc",
          my: "လေးနက်သော",
          ne: "गम्भीर / इमानदार",
          ru: "Серьёзный",
          si: "බැරෑරුම්",
        },
      },
      {
        jp: "りこう",
        romaji: "Rikou",
        meaning: {
          id: "Pintar / Cerdik",
          en: "Smart / Clever",
          ja: "利口な",
          zh: "机灵",
          ko: "영리한",
          vi: "Khôn khéo",
          my: "လိမ္မာသော",
          ne: "होसियार",
          ru: "Сообразительный",
          si: "දක්ෂ",
        },
      },
      {
        jp: "びみょう",
        romaji: "Bimyou",
        meaning: {
          id: "Halus / Sulit dikatakan",
          en: "Subtle / Hard to say",
          ja: "微妙な",
          zh: "微妙",
          ko: "미묘한",
          vi: "Tinh tế / Khó nói",
          my: "နူးညံ့သော / ပြောရခက်သော",
          ne: "सूक्ष्म / भन्न गाह्रो",
          ru: "Тонкий / Трудно сказать",
          si: "සියුම් / පැවසීමට අපහසු",
        },
      },
      {
        jp: "たいとう",
        romaji: "Taitou",
        meaning: {
          id: "Setara",
          en: "Equal",
          ja: "対等な",
          zh: "对等",
          ko: "대등한",
          vi: "Ngang bằng",
          my: "ညီမျှသော",
          ne: "बराबर",
          ru: "Равный",
          si: "සමාන",
        },
      },
      {
        jp: "けんぜん",
        romaji: "Kenzen",
        meaning: {
          id: "Sehat (sistem/pikiran)",
          en: "Sound (system/mind)",
          ja: "健全な",
          zh: "健全",
          ko: "건전한",
          vi: "Lành mạnh (hệ thống/tâm trí)",
          my: "ကောင်းမွန်သော (စနစ်/စိတ်)",
          ne: "स्वस्थ (प्रणाली/मन)",
          ru: "Здравый (система/разум)",
          si: "හොඳින් ක්‍රියාත්මක (පද්ධතිය/මනස)",
        },
      },
      {
        jp: "じゅうじつ",
        romaji: "Juujitsu",
        meaning: {
          id: "Substansial / Berisi",
          en: "Substantial",
          ja: "充実した",
          zh: "充实",
          ko: "충실한",
          vi: "Thực chất",
          my: "အနှစ်သာရရှိသော",
          ne: "ठोस",
          ru: "Содержательный",
          si: "සාරවත්",
        },
      },
      {
        jp: "みっせつ",
        romaji: "Missetsu",
        meaning: {
          id: "Berkaitan erat",
          en: "Closely related",
          ja: "密接する",
          zh: "密切相关",
          ko: "밀접하다",
          vi: "Liên quan mật thiết",
          my: "နီးကပ်စွာ ဆက်စပ်သော",
          ne: "नजिकको सम्बन्ध",
          ru: "Тесно связан",
          si: "සමීපව සම්බන්ධ",
        },
      },
      {
        jp: "とくしゅ",
        romaji: "Tokushu",
        meaning: {
          id: "Khusus / Spesial",
          en: "Special / Particular",
          ja: "特殊な",
          zh: "特殊",
          ko: "특수한",
          vi: "Đặc biệt",
          my: "အထူးသော",
          ne: "विशेष",
          ru: "Особый",
          si: "විශේෂිත",
        },
      },
      {
        jp: "ふつう",
        romaji: "Futsuu",
        meaning: {
          id: "Biasa / Umum",
          en: "Usual / Common",
          ja: "普通の",
          zh: "普通",
          ko: "보통의",
          vi: "Bình thường",
          my: "ပုံမှန်",
          ne: "सामान्य",
          ru: "Обычный",
          si: "සාමාන්‍ය",
        },
      },
      {
        jp: "かっぱつ",
        romaji: "Kappatsu",
        meaning: {
          id: "Aktif / Dinamis",
          en: "Active / Dynamic",
          ja: "活発な・ダイナミックな",
          zh: "活跃／有活力",
          ko: "활발한／역동적인",
          vi: "Năng động",
          my: "တက်ကြွသော",
          ne: "सक्रिय / गतिशील",
          ru: "Активный / Динамичный",
          si: "ක්‍රියාශීලී",
        },
      },
      {
        jp: "げんかく",
        romaji: "Genkaku",
        meaning: {
          id: "Tegas / Ketat (orang)",
          en: "Strict / Stern (person)",
          ja: "厳格な",
          zh: "严格（人）",
          ko: "엄격한（사람）",
          vi: "Nghiêm khắc (người)",
          my: "တင်းကျပ်သော (လူပုဂ္ဂိုလ်)",
          ne: "कडा (व्यक्ति)",
          ru: "Строгий (человек)",
          si: "දැඩි (පුද්ගලයා)",
        },
      },
      {
        jp: "ようい",
        romaji: "Youi",
        meaning: {
          id: "Mudah",
          en: "Easy",
          ja: "やさしい",
          zh: "容易",
          ko: "쉽다",
          vi: "Dễ",
          my: "လွယ်",
          ne: "सजिलो",
          ru: "Лёгкий",
          si: "පහසු",
        },
      },
      {
        jp: "しんみつ",
        romaji: "Shinmitsu",
        meaning: {
          id: "Akrab",
          en: "Close / Familiar",
          ja: "親しい",
          zh: "亲密",
          ko: "친하다",
          vi: "Thân thiết",
          my: "ရင်းနှီးသော",
          ne: "घनिष्ठ",
          ru: "Близкий",
          si: "සමීප",
        },
      },
      {
        jp: "たんじゅん",
        romaji: "Tanjun",
        meaning: {
          id: "Sederhana",
          en: "Simple",
          ja: "単純な",
          zh: "简单",
          ko: "단순한",
          vi: "Đơn giản",
          my: "ရိုးရှင်းသော",
          ne: "सरल",
          ru: "Простой",
          si: "සරල",
        },
      },
      {
        jp: "まれ",
        romaji: "Mare",
        meaning: {
          id: "Jarang",
          en: "Rare",
          ja: "まれな",
          zh: "罕见",
          ko: "드문",
          vi: "Hiếm",
          my: "ရှားသော",
          ne: "विरलै",
          ru: "Редкий",
          si: "දුර්ලභ",
        },
      },
    ],
  },
  "N2_Kata Benda": {
    level: "N2",
    catLabel: {
      id: "Kata Benda",
      en: "Nouns",
      ja: "名詞",
      zh: "名词",
      ko: "명사",
      vi: "Danh từ",
      my: "နာမ်များ",
      ne: "नाम",
      ru: "Существительные",
      si: "නාම පද",
    },
    desc: {
      id: "Kosakata kata benda (meishi) level N2",
      en: "Noun (meishi) vocabulary — N2 level",
      ja: "N2レベル名詞（meishi）語彙",
      zh: "N2级别名词（meishi）词汇",
      ko: "N2레벨명사（meishi）어휘",
      vi: "Danh từ (meishi) từ vựng — cấp độ N2",
      my: "နာမ် (meishi) ဝေါဟာရ — အဆင့် N2",
      ne: "नाम (meishi) शब्दावली — स्तर N2",
      ru: "Существительное (meishi) лексика — уровень N2",
      si: "නාම පද (meishi) වචන මාලාව — මට්ටම N2",
    },
    items: [
      {
        jp: "がくもん",
        romaji: "Gakumon",
        meaning: {
          id: "Ilmu pengetahuan",
          en: "Science / Knowledge",
          ja: "学問",
          zh: "学问",
          ko: "학문",
          vi: "Học vấn",
          my: "ပညာရပ်",
          ne: "ज्ञान",
          ru: "Наука",
          si: "විද්‍යාව",
        },
      },
      {
        jp: "けんきゅう",
        romaji: "Kenkyuu",
        meaning: {
          id: "Penelitian",
          en: "Research",
          ja: "研究",
          zh: "研究",
          ko: "연구",
          vi: "Nghiên cứu",
          my: "သုတေသန",
          ne: "अनुसन्धान",
          ru: "Исследование",
          si: "පර්යේෂණය",
        },
      },
      {
        jp: "ろんり",
        romaji: "Ronri",
        meaning: {
          id: "Logika",
          en: "Logic",
          ja: "論理",
          zh: "逻辑",
          ko: "논리",
          vi: "Logic",
          my: "တင်းကျပ်ယုတ္တိ",
          ne: "तर्क",
          ru: "Логика",
          si: "තර්කනය",
        },
      },
      {
        jp: "てつがく",
        romaji: "Tetsugaku",
        meaning: {
          id: "Filsafat",
          en: "Philosophy",
          ja: "哲学",
          zh: "哲学",
          ko: "철학",
          vi: "Triết học",
          my: "ဒဿနိကဗေဒ",
          ne: "दर्शनशास्त्र",
          ru: "Философия",
          si: "දර්ශනය",
        },
      },
      {
        jp: "ぶんせき",
        romaji: "Bunseki",
        meaning: {
          id: "Analisis",
          en: "Analysis",
          ja: "分析",
          zh: "分析",
          ko: "분석",
          vi: "Phân tích",
          my: "ခွဲခြမ်းစိတ်ဖြာမှု",
          ne: "विश्लेषण",
          ru: "Анализ",
          si: "විශ්ලේෂණය",
        },
      },
      {
        jp: "はってん",
        romaji: "Hatten",
        meaning: {
          id: "Perkembangan",
          en: "Progress",
          ja: "発展",
          zh: "发展",
          ko: "발전",
          vi: "Tiến triển",
          my: "တိုးတက်မှု",
          ne: "प्रगति",
          ru: "Прогресс",
          si: "දියුණුව",
        },
      },
      {
        jp: "ロジスティクス",
        romaji: "Rojisutikusu",
        meaning: {
          id: "Logistik",
          en: "Logistics",
          ja: "ロジスティクス",
          zh: "物流",
          ko: "물류",
          vi: "Hậu cần",
          my: "ထောက်ပံ့ပို့ဆောင်ရေး",
          ne: "रसद",
          ru: "Логистика",
          si: "සැපයුම් කළමනාකරණය",
        },
      },
      {
        jp: "マーケティング",
        romaji: "Māketingu",
        meaning: {
          id: "Pemasaran",
          en: "Marketing",
          ja: "マーケティング",
          zh: "营销",
          ko: "마케팅",
          vi: "Tiếp thị",
          my: "စျေးကွက်ရှာဖွေရေး",
          ne: "बजारीकरण",
          ru: "Маркетинг",
          si: "අලෙවිකරණය",
        },
      },
      {
        jp: "ブランド",
        romaji: "Burando",
        meaning: {
          id: "Merek",
          en: "Brand",
          ja: "ブランド",
          zh: "品牌",
          ko: "브랜드",
          vi: "Thương hiệu",
          my: "ကုန်အမှတ်တံဆိပ်",
          ne: "ब्रान्ड",
          ru: "Бренд",
          si: "සන්නාමය",
        },
      },
      {
        jp: "イノベーション",
        romaji: "Inobēshon",
        meaning: {
          id: "Inovasi",
          en: "Innovation",
          ja: "イノベーション",
          zh: "创新",
          ko: "혁신",
          vi: "Đổi mới",
          my: "ဆန်းသစ်တီထွင်မှု",
          ne: "नवप्रवर्तन",
          ru: "Инновация",
          si: "නවෝත්පාදනය",
        },
      },
      {
        jp: "ストラテジー",
        romaji: "Sutoratejī",
        meaning: {
          id: "Strategi",
          en: "Strategy",
          ja: "ストラテジー",
          zh: "战略",
          ko: "전략",
          vi: "Chiến lược",
          my: "မဟာဗျူဟာ",
          ne: "रणनीति",
          ru: "Стратегия",
          si: "උපායමාර්ගය",
        },
      },
      {
        jp: "インフラ",
        romaji: "Infura",
        meaning: {
          id: "Infrastruktur",
          en: "Infrastructure",
          ja: "インフラ",
          zh: "基础设施",
          ko: "인프라",
          vi: "Cơ sở hạ tầng",
          my: "အခြေခံအဆောက်အအုံ",
          ne: "पूर्वाधार",
          ru: "Инфраструктура",
          si: "යටිතල පහසුකම්",
        },
      },
      {
        jp: "こうつうもう",
        romaji: "Koutsuumou",
        meaning: {
          id: "Jaringan transportasi",
          en: "Transportation network",
          ja: "交通網",
          zh: "交通网络",
          ko: "교통망",
          vi: "Mạng lưới giao thông",
          my: "သယ်ယူပို့ဆောင်ရေးကွန်ရက်",
          ne: "यातायात सञ्जाल",
          ru: "Транспортная сеть",
          si: "ප්‍රවාහන ජාලය",
        },
      },
      {
        jp: "りんかく",
        romaji: "Rinkaku",
        meaning: {
          id: "Sistem",
          en: "System",
          ja: "輪郭",
          zh: "系统",
          ko: "윤곽",
          vi: "Hệ thống",
          my: "ဖွဲ့စည်းပုံ",
          ne: "प्रणाली",
          ru: "Система",
          si: "ක්‍රමය",
        },
      },
      {
        jp: "きのう",
        romaji: "Kinou",
        meaning: {
          id: "Fungsi",
          en: "Function",
          ja: "機能",
          zh: "功能",
          ko: "기능",
          vi: "Chức năng",
          my: "လုပ်ဆောင်ချက်",
          ne: "कार्य",
          ru: "Функция",
          si: "කාර්යය",
        },
      },
      {
        jp: "せいび",
        romaji: "Seibi",
        meaning: {
          id: "Pengembangan",
          en: "Development",
          ja: "整備",
          zh: "建设／完善",
          ko: "정비",
          vi: "Phát triển",
          my: "ဖွံ့ဖြိုးတိုးတက်ရေး",
          ne: "विकास",
          ru: "Развитие (инфраструктуры)",
          si: "සංවර්ධනය",
        },
      },
      {
        jp: "しゅうり",
        romaji: "Shuuri",
        meaning: {
          id: "Perbaikan",
          en: "Improvement",
          ja: "修理",
          zh: "修理",
          ko: "수리",
          vi: "Sửa chữa",
          my: "ပြုပြင်မှု",
          ne: "मर्मत",
          ru: "Ремонт",
          si: "අලුත්වැඩියාව",
        },
      },
      {
        jp: "いしき",
        romaji: "Ishiki",
        meaning: {
          id: "Kesadaran",
          en: "Awareness",
          ja: "意識",
          zh: "意识",
          ko: "의식",
          vi: "Nhận thức",
          my: "သတိပညာ",
          ne: "चेतना",
          ru: "Осознание",
          si: "දැනුවත්භාවය",
        },
      },
      {
        jp: "そんざい",
        romaji: "Sonzai",
        meaning: {
          id: "Eksistensi",
          en: "Existence",
          ja: "存在",
          zh: "存在",
          ko: "존재",
          vi: "Sự tồn tại",
          my: "တည်ရှိမှု",
          ne: "अस्तित्व",
          ru: "Существование",
          si: "පැවැත්ම",
        },
      },
      {
        jp: "じぞく",
        romaji: "Jizoku",
        meaning: {
          id: "Keberlanjutan",
          en: "Sustainability",
          ja: "持続",
          zh: "可持续性",
          ko: "지속성",
          vi: "Tính bền vững",
          my: "ရေရှည်တည်တံ့မှု",
          ne: "दिगोपन",
          ru: "Устойчивость",
          si: "තිරසාරභාවය",
        },
      },
      {
        jp: "へんか",
        romaji: "Henka",
        meaning: {
          id: "Perubahan",
          en: "Change (noun)",
          ja: "変化",
          zh: "变化",
          ko: "변화",
          vi: "Sự thay đổi",
          my: "ပြောင်းလဲမှု",
          ne: "परिवर्तन",
          ru: "Изменение",
          si: "වෙනස",
        },
      },
      {
        jp: "みらい",
        romaji: "Mirai",
        meaning: {
          id: "Masa depan",
          en: "Future",
          ja: "未来",
          zh: "未来",
          ko: "미래",
          vi: "Tương lai",
          my: "အနာဂတ်",
          ne: "भविष्य",
          ru: "Будущее",
          si: "අනාගතය",
        },
      },
      {
        jp: "げんだい",
        romaji: "Gendai",
        meaning: {
          id: "Modern",
          en: "Modern",
          ja: "現代の",
          zh: "现代",
          ko: "현대의",
          vi: "Hiện đại",
          my: "ခေတ်မီ",
          ne: "आधुनिक",
          ru: "Современный",
          si: "නවීන",
        },
      },
      {
        jp: "ごぞんじ",
        romaji: "Go-zonji",
        meaning: {
          id: "Tahu (sopan)",
          en: "Know (polite)",
          ja: "ご存じ",
          zh: "知道（敬语）",
          ko: "아시다",
          vi: "Biết (lịch sự)",
          my: "သိသည် (ယဉ်ကျေး)",
          ne: "थाहा हुनु (विनम्र)",
          ru: "Знать (вежливо)",
          si: "දැනගැනීම (ආචාරශීලී)",
        },
      },
      {
        jp: "こうぞう",
        romaji: "Kouzou",
        meaning: {
          id: "Struktur",
          en: "Structure",
          ja: "構造",
          zh: "结构",
          ko: "구조",
          vi: "Cấu trúc",
          my: "ဖွဲ့စည်းပုံ",
          ne: "संरचना",
          ru: "Структура",
          si: "ව්‍යුහය",
        },
      },
      {
        jp: "かてい",
        romaji: "Katei",
        meaning: {
          id: "Proses",
          en: "Process",
          ja: "過程",
          zh: "过程",
          ko: "과정",
          vi: "Quá trình",
          my: "လုပ်ငန်းစဉ်",
          ne: "प्रक्रिया",
          ru: "Процесс",
          si: "ක්‍රියාවලිය",
        },
      },
      {
        jp: "しすう",
        romaji: "Shisuu",
        meaning: {
          id: "Indeks",
          en: "Index",
          ja: "指数",
          zh: "指数",
          ko: "지수",
          vi: "Chỉ số",
          my: "ညွှန်းကိန်း",
          ne: "सूचकांक",
          ru: "Индекс",
          si: "දර්ශකය",
        },
      },
      {
        jp: "こうか",
        romaji: "Kouka",
        meaning: {
          id: "Efek",
          en: "Effect",
          ja: "効果",
          zh: "效果",
          ko: "효과",
          vi: "Hiệu quả",
          my: "အကျိုးသက်ရောက်မှု",
          ne: "प्रभाव",
          ru: "Эффект",
          si: "බලපෑම",
        },
      },
      {
        jp: "ちょうせい",
        romaji: "Chousei",
        meaning: {
          id: "Penyesuaian",
          en: "Adjustment",
          ja: "調整",
          zh: "调整",
          ko: "조정",
          vi: "Điều chỉnh",
          my: "ချိန်ညှိမှု",
          ne: "समायोजन",
          ru: "Корректировка",
          si: "සකස් කිරීම",
        },
      },
      {
        jp: "せいぎょ",
        romaji: "Seigyo",
        meaning: {
          id: "Kontrol",
          en: "Control",
          ja: "制御",
          zh: "控制",
          ko: "제어",
          vi: "Kiểm soát",
          my: "ထိန်းချုပ်မှု",
          ne: "नियन्त्रण",
          ru: "Контроль",
          si: "පාලනය",
        },
      },
      {
        jp: "こうりゅう",
        romaji: "Kouryuu",
        meaning: {
          id: "Pertukaran",
          en: "Exchange",
          ja: "交流",
          zh: "交流",
          ko: "교류",
          vi: "Trao đổi",
          my: "အပြန်အလှန်ဖလှယ်မှု",
          ne: "आदानप्रदान",
          ru: "Обмен",
          si: "හුවමාරුව",
        },
      },
      {
        jp: "きょうめい",
        romaji: "Kyoumei",
        meaning: {
          id: "Empati",
          en: "Empathy",
          ja: "共鳴",
          zh: "共鸣",
          ko: "공감",
          vi: "Đồng cảm",
          my: "စာနာမှု",
          ne: "समानुभूति",
          ru: "Эмпатия",
          si: "සානුකම්පිතභාවය",
        },
      },
      {
        jp: "りかい",
        romaji: "Rikai",
        meaning: {
          id: "Pemahaman",
          en: "Understanding",
          ja: "理解",
          zh: "理解",
          ko: "이해",
          vi: "Sự hiểu biết",
          my: "နားလည်မှု",
          ne: "बुझाइ",
          ru: "Понимание",
          si: "අවබෝධය",
        },
      },
      {
        jp: "きょうちょう",
        romaji: "Kyouchou",
        meaning: {
          id: "Kerjasama",
          en: "Cooperation",
          ja: "協調",
          zh: "合作",
          ko: "협조",
          vi: "Hợp tác",
          my: "ပူးပေါင်းဆောင်ရွက်မှု",
          ne: "सहकार्य",
          ru: "Сотрудничество",
          si: "සහයෝගිතාව",
        },
      },
      {
        jp: "ちょうわ",
        romaji: "Chouwa",
        meaning: {
          id: "Keseimbangan",
          en: "Balance",
          ja: "調和",
          zh: "平衡",
          ko: "균형",
          vi: "Sự cân bằng",
          my: "ဟန်ချက်",
          ne: "सन्तुलन",
          ru: "Баланс",
          si: "සමතුලිතතාවය",
        },
      },
      {
        jp: "ゆうごう",
        romaji: "Yuugou",
        meaning: {
          id: "Fusi",
          en: "Fusion",
          ja: "融合",
          zh: "融合",
          ko: "융합",
          vi: "Sự hợp nhất",
          my: "ပေါင်းစပ်မှု",
          ne: "संयोजन",
          ru: "Слияние",
          si: "සංයෝජනය",
        },
      },
      {
        jp: "じんざい",
        romaji: "Jinzai",
        meaning: {
          id: "Sumber daya manusia",
          en: "Human resources",
          ja: "人材",
          zh: "人才",
          ko: "인재",
          vi: "Nguồn nhân lực",
          my: "လူ့စွမ်းအား အရင်းအမြစ်",
          ne: "मानव संसाधन",
          ru: "Человеческие ресурсы",
          si: "මානව සම්පත්",
        },
      },
      {
        jp: "のうりょく",
        romaji: "Nouryoku",
        meaning: {
          id: "Kemampuan",
          en: "Ability",
          ja: "実力",
          zh: "能力",
          ko: "실력",
          vi: "Năng lực",
          my: "စွမ်းရည်",
          ne: "क्षमता",
          ru: "Способность",
          si: "හැකියාව",
        },
      },
      {
        jp: "ぎじゅつ",
        romaji: "Gijutsu",
        meaning: {
          id: "Teknologi / Teknik",
          en: "Technology / Technique",
          ja: "技術",
          zh: "技术",
          ko: "기술",
          vi: "Công nghệ / Kỹ thuật",
          my: "နည်းပညာ",
          ne: "प्रविधि",
          ru: "Технология",
          si: "තාක්ෂණය",
        },
      },
      {
        jp: "きょういく",
        romaji: "Kyouiku",
        meaning: {
          id: "Pendidikan",
          en: "Education",
          ja: "教育",
          zh: "教育",
          ko: "교육",
          vi: "Giáo dục",
          my: "ပညာရေး",
          ne: "शिक्षा",
          ru: "Образование",
          si: "අධ්‍යාපනය",
        },
      },
    ],
  },

  // N1
  "N1_Kata Kerja": {
    level: "N1",
    catLabel: {
      id: "Kata Kerja",
      en: "Verbs",
      ja: "動詞",
      zh: "动词",
      ko: "동사",
      vi: "Động từ",
      my: "ကြိယာများ",
      ne: "क्रिया",
      ru: "Глаголы",
      si: "ක්‍රියා පද",
    },
    desc: {
      id: "Kosakata kata kerja (doushi) level N1",
      en: "Verb (doushi) vocabulary — N1 level",
      ja: "N1レベル動詞（doushi）語彙",
      zh: "N1级别动词（doushi）词汇",
      ko: "N1레벨동사（doushi）어휘",
      vi: "Động từ (doushi) từ vựng — cấp độ N1",
      my: "ကြိယာ (doushi) ဝေါဟာရ — အဆင့် N1",
      ne: "क्रिया (doushi) शब्दावली — स्तर N1",
      ru: "Глагол (doushi) лексика — уровень N1",
      si: "ක්‍රියා පද (doushi) වචන මාලාව — මට්ටම N1",
    },
    items: [
      {
        jp: "おもむく",
        romaji: "Omomuku",
        meaning: {
          id: "Menuju / Berangkat ke",
          en: "Head toward / Depart for",
          ja: "おもむく",
          zh: "前往",
          ko: "향하다",
          vi: "Hướng tới",
          my: "ဆီသို့ ထွက်ခွာသည်",
          ne: "तर्फ जानु",
          ru: "Направляться к",
          si: "දෙසට යාම",
        },
      },
      {
        jp: "つちかう",
        romaji: "Tsuchikau",
        meaning: {
          id: "Memupuk / Mengembangkan",
          en: "Cultivate / Develop",
          ja: "つちかう",
          zh: "培养",
          ko: "배양하다",
          vi: "Bồi dưỡng",
          my: "မွေးမြူသည်",
          ne: "विकास गर्नु",
          ru: "Культивировать",
          si: "වර්ධනය කිරීම",
        },
      },
      {
        jp: "うながす",
        romaji: "Unagasu",
        meaning: {
          id: "Mendorong / Memacu",
          en: "Push / Spur on",
          ja: "促す",
          zh: "促进",
          ko: "촉구하다",
          vi: "Thúc đẩy",
          my: "တွန်းအားပေးသည်",
          ne: "प्रोत्साहन दिनु",
          ru: "Побуждать",
          si: "දිරිගැන්වීම",
        },
      },
      {
        jp: "はぐくむ",
        romaji: "Hagukumu",
        meaning: {
          id: "Memupuk / Membina",
          en: "Nurture / Foster",
          ja: "はぐくむ",
          zh: "培育",
          ko: "기르다",
          vi: "Nuôi dưỡng",
          my: "ပျိုးထောင်သည်",
          ne: "पालनपोषण गर्नु",
          ru: "Взращивать",
          si: "පෝෂණය කිරීම",
        },
      },
      {
        jp: "おびる",
        romaji: "Obiru",
        meaning: {
          id: "Memiliki / Mengandung (sifat)",
          en: "Have / Possess (a trait)",
          ja: "帯びる",
          zh: "带有（性质）",
          ko: "띠다（성질）",
          vi: "Mang tính chất",
          my: "သဘောသဘာဝတစ်ခုပါဝင်သည်",
          ne: "गुण भएको",
          ru: "Обладать (свойством)",
          si: "ගුණයක් තිබීම",
        },
      },
      {
        jp: "たずさえる",
        romaji: "Tazusaeru",
        meaning: {
          id: "Membawa / Disertai",
          en: "Carry / Accompanied by",
          ja: "携える",
          zh: "携带",
          ko: "지니다",
          vi: "Mang theo",
          my: "ယူဆောင်သည်",
          ne: "साथमा लिनु",
          ru: "Носить с собой",
          si: "රැගෙන යාම",
        },
      },
      {
        jp: "けねんする",
        romaji: "Kenen suru",
        meaning: {
          id: "Mengkhawatirkan",
          en: "Worry about",
          ja: "懸念する",
          zh: "担心",
          ko: "염려하다",
          vi: "Lo ngại",
          my: "စိုးရိမ်သည်",
          ne: "चिन्ता गर्नु",
          ru: "Беспокоиться",
          si: "කනස්සල්ලට පත්වීම",
        },
      },
      {
        jp: "かんがみる",
        romaji: "Kangamiru",
        meaning: {
          id: "Mempertimbangkan",
          en: "Consider",
          ja: "かんがみる",
          zh: "考虑",
          ko: "고려하다",
          vi: "Cân nhắc",
          my: "ထည့်သွင်းစဉ်းစားသည်",
          ne: "विचार गर्नु",
          ru: "Учитывать",
          si: "සලකා බැලීම",
        },
      },
      {
        jp: "うかがう",
        romaji: "Ukagau",
        meaning: {
          id: "Menanyakan / Mengunjungi (sopan)",
          en: "Ask / Visit (polite)",
          ja: "うかがう",
          zh: "请教／拜访（礼貌）",
          ko: "여쭈다／찾아뵙다",
          vi: "Hỏi / Thăm (lịch sự)",
          my: "မေးမြန်းသည် / လည်ပတ်သည် (ယဉ်ကျေး)",
          ne: "सोध्नु / भेट्नु (विनम्र)",
          ru: "Спрашивать / Посещать (вежливо)",
          si: "විමසීම / පැමිණීම (ආචාරශීලී)",
        },
      },
      {
        jp: "つらぬく",
        romaji: "Tsuranuku",
        meaning: {
          id: "Menembus / Mempertahankan",
          en: "Pierce through / Uphold",
          ja: "貫く",
          zh: "贯穿／坚持",
          ko: "관통하다／지키다",
          vi: "Xuyên qua / Giữ vững",
          my: "ထိုးဖောက်သည် / ထိန်းသိမ်းသည်",
          ne: "पार गर्नु / कायम राख्नु",
          ru: "Пронизывать / Отстаивать",
          si: "විනිවිද යාම / රැකගැනීම",
        },
      },
      {
        jp: "みなぎる",
        romaji: "Minagiru",
        meaning: {
          id: "Meluap / Memenuhi (energi)",
          en: "Overflow / Brim (with energy)",
          ja: "みなぎる",
          zh: "充满（能量）",
          ko: "넘쳐흐르다（에너지）",
          vi: "Tràn đầy (năng lượng)",
          my: "စွမ်းအင်ပြည့်လျှံသော",
          ne: "भरिपूर्ण हुनु (ऊर्जा)",
          ru: "Переполняться (энергией)",
          si: "පිරී ගැලීම (ශක්තිය)",
        },
      },
      {
        jp: "かえりみる",
        romaji: "Kaerimiru",
        meaning: {
          id: "Merefleksikan / Menengok kembali",
          en: "Reflect on / Look back",
          ja: "かえりみる",
          zh: "反思／回顾",
          ko: "돌아보다",
          vi: "Nhìn lại",
          my: "ပြန်လည်သုံးသပ်သည်",
          ne: "पछाडि फर्केर हेर्नु",
          ru: "Оглядываться назад",
          si: "ආපසු හැරී බැලීම",
        },
      },
      {
        jp: "しいる",
        romaji: "Shiiru",
        meaning: {
          id: "Memaksa",
          en: "Force",
          ja: "強いる",
          zh: "强迫",
          ko: "강요하다",
          vi: "Ép buộc",
          my: "အတင်းအကျပ်လုပ်စေသည်",
          ne: "जबरजस्ती गर्नु",
          ru: "Заставлять",
          si: "බල කිරීම",
        },
      },
      {
        jp: "おとずれる",
        romaji: "Otozureru",
        meaning: {
          id: "Mengunjungi / Datang (waktu)",
          en: "Visit / Arrive (time)",
          ja: "訪れる",
          zh: "到访（时间）",
          ko: "방문하다",
          vi: "Ghé thăm",
          my: "လည်ပတ်သည်",
          ne: "भ्रमण गर्नु",
          ru: "Посещать",
          si: "ගොඩවැදීම",
        },
      },
      {
        jp: "はばむ",
        romaji: "Habamu",
        meaning: {
          id: "Menghalangi",
          en: "Obstruct",
          ja: "阻む",
          zh: "阻碍",
          ko: "방해하다",
          vi: "Cản trở",
          my: "အတားအဆီးဖြစ်စေသည်",
          ne: "रोक्नु",
          ru: "Препятствовать",
          si: "බාධා කිරීම",
        },
      },
      {
        jp: "ゆだねる",
        romaji: "Yudaneru",
        meaning: {
          id: "Mempercayakan / Menyerahkan",
          en: "Entrust / Hand over",
          ja: "ゆだねる",
          zh: "托付",
          ko: "맡기다",
          vi: "Giao phó",
          my: "အပ်နှံသည်",
          ne: "जिम्मा दिनु",
          ru: "Доверять / Поручать",
          si: "භාර දීම",
        },
      },
      {
        jp: "ほどこす",
        romaji: "Hodokosu",
        meaning: {
          id: "Memberikan / Menerapkan",
          en: "Give / Apply",
          ja: "施す",
          zh: "施加／实施",
          ko: "베풀다",
          vi: "Áp dụng",
          my: "အကောင်အထည်ဖော်သည်",
          ne: "लागू गर्नु",
          ru: "Применять",
          si: "ක්‍රියාත්මක කිරීම",
        },
      },
      {
        jp: "つのる",
        romaji: "Tsunoru",
        meaning: {
          id: "Memuncak / Mengumpulkan",
          en: "Peak / Gather",
          ja: "つのる",
          zh: "募集／高涨",
          ko: "고조되다／모으다",
          vi: "Lên cao / Thu thập",
          my: "အထွတ်အထိပ်ရောက်သည်",
          ne: "चुलिनु / जम्मा गर्नु",
          ru: "Достигать пика / Собирать",
          si: "ඉහළට යාම / රැස් කිරීම",
        },
      },
      {
        jp: "あやぶむ",
        romaji: "Ayabumu",
        meaning: {
          id: "Mengkhawatirkan / Meragukan",
          en: "Worry about / Doubt",
          ja: "危ぶむ",
          zh: "担忧／怀疑",
          ko: "의심하다",
          vi: "Lo lắng / Nghi ngờ",
          my: "သံသယရှိသည်",
          ne: "शंका गर्नु",
          ru: "Тревожиться / Сомневаться",
          si: "සැක කිරීම",
        },
      },
      {
        jp: "しのぐ",
        romaji: "Shinogu",
        meaning: {
          id: "Melampaui / Mengatasi",
          en: "Surpass / Overcome",
          ja: "しのぐ",
          zh: "超越／克服",
          ko: "뛰어넘다",
          vi: "Vượt qua",
          my: "ကျော်လွှားသည်",
          ne: "पार गर्नु",
          ru: "Превзойти / Преодолеть",
          si: "ජයගැනීම",
        },
      },
    ],
  },
  "N1_Kata Sifat I": {
    level: "N1",
    catLabel: {
      id: "Kata Sifat I",
      en: "I-Adjectives",
      ja: "い形容詞",
      zh: "い形容词",
      ko: "い형용사",
      vi: "Tính từ đuôi I",
      my: "i-နာမဝိသေသန",
      ne: "i-विशेषण",
      ru: "I-прилагательные",
      si: "i-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -i (i-keiyoushi) level N1",
      en: "I-adjective (i-keiyoushi) vocabulary — N1 level",
      ja: "N1レベルい形容詞（i-keiyoushi）語彙",
      zh: "N1级别い形容词（i-keiyoushi）词汇",
      ko: "N1레벨い형용사（i-keiyoushi）어휘",
      vi: "Tính từ đuôi i (i-keiyoushi) từ vựng — cấp độ N1",
      my: "i-နာမဝိသေသန (i-keiyoushi) ဝေါဟာရ — အဆင့် N1",
      ne: "i-विशेषण (i-keiyoushi) शब्दावली — स्तर N1",
      ru: "I-прилагательное (i-keiyoushi) лексика — уровень N1",
      si: "i-විශේෂණ (i-keiyoushi) වචන මාලාව — මට්ටම N1",
    },
    items: [
      {
        jp: "はかない",
        romaji: "Hakanai",
        meaning: {
          id: "Singkat / Fana",
          en: "Brief / Fleeting",
          ja: "はかない",
          zh: "短暂／虚幻",
          ko: "덧없는",
          vi: "Ngắn ngủi / Phù du",
          my: "ခဏတာ",
          ne: "क्षणिक",
          ru: "Краткий / Мимолётный",
          si: "සුළුකාලීන",
        },
      },
      {
        jp: "ものすごい",
        romaji: "Monosugoi",
        meaning: {
          id: "Dahsyat / Luar biasa",
          en: "Tremendous / Amazing",
          ja: "ものすごい",
          zh: "厉害／惊人",
          ko: "엄청난",
          vi: "Kinh khủng / Phi thường",
          my: "အံ့သြဖွယ်ကောင်းသော",
          ne: "अद्भुत",
          ru: "Потрясающий",
          si: "අති විශිෂ්ට",
        },
      },
      {
        jp: "あくどい",
        romaji: "Akudoi",
        meaning: {
          id: "Licik / Jahat",
          en: "Sly / Wicked",
          ja: "あくどい",
          zh: "阴险／邪恶",
          ko: "악랄한",
          vi: "Gian xảo / Độc ác",
          my: "လိမ်လည်ယုတ်မာသော",
          ne: "धूर्त / दुष्ट",
          ru: "Коварный / Злой",
          si: "කපටි / දුෂ්ට",
        },
      },
      {
        jp: "しぶとい",
        romaji: "Shibutoi",
        meaning: {
          id: "Gigih / Keras kepala",
          en: "Tenacious / Stubborn",
          ja: "しぶとい",
          zh: "顽强／固执",
          ko: "끈질긴",
          vi: "Ngoan cường / Bướng bỉnh",
          my: "ခေါင်းမာသော",
          ne: "जिद्दी",
          ru: "Упорный / Упрямый",
          si: "දැඩි / නොනැමෙන",
        },
      },
      {
        jp: "たどたどしい",
        romaji: "Tadotadoshii",
        meaning: {
          id: "Terbata-bata",
          en: "Stammering / Faltering",
          ja: "たどたどしい",
          zh: "结结巴巴",
          ko: "더듬거리는",
          vi: "Ấp úng",
          my: "ရွရွထွေးထွေး",
          ne: "हच्किँदै बोल्ने",
          ru: "Запинающийся",
          si: "හිරි වැටෙන",
        },
      },
      {
        jp: "ぎこちない",
        romaji: "Gikochinai",
        meaning: {
          id: "Kaku / Janggal (gerakan)",
          en: "Stiff / Awkward (movement)",
          ja: "ぎこちない",
          zh: "僵硬／别扭（动作）",
          ko: "어색한（동작）",
          vi: "Cứng nhắc / Vụng về (động tác)",
          my: "အားနာဖွယ် (လှုပ်ရှားမှု)",
          ne: "अफ्ठ्यारो (हरकत)",
          ru: "Неуклюжий (движение)",
          si: "අපහසු (චලනය)",
        },
      },
      {
        jp: "やましい",
        romaji: "Yamashii",
        meaning: {
          id: "Merasa bersalah",
          en: "Feel guilty",
          ja: "やましい",
          zh: "内疚",
          ko: "양심에 찔리는",
          vi: "Cảm thấy tội lỗi",
          my: "အပြစ်ရှိသည်ဟု ခံစားသည်",
          ne: "दोषी महसुस गर्नु",
          ru: "Чувствовать вину",
          si: "වරදකාරි හැඟීම",
        },
      },
      {
        jp: "いやらしい",
        romaji: "Iyarashii",
        meaning: {
          id: "Menjijikkan / Cabul",
          en: "Disgusting / Obscene",
          ja: "いやらしい",
          zh: "令人厌恶／猥亵",
          ko: "역겨운／음란한",
          vi: "Ghê tởm / Đồi trụy",
          my: "စက်ဆုပ်ဖွယ်",
          ne: "घृणित",
          ru: "Отвратительный / Непристойный",
          si: "පිළිකුල් සහගත",
        },
      },
      {
        jp: "なさけない",
        romaji: "Nasakenai",
        meaning: {
          id: "Menyedihkan / Memalukan",
          en: "Pitiful / Shameful",
          ja: "情けない",
          zh: "可悲／丢脸",
          ko: "한심한",
          vi: "Đáng thương / Xấu hổ",
          my: "သနားစရာကောင်းသော",
          ne: "दयनीय",
          ru: "Жалкий / Постыдный",
          si: "ශෝකජනක",
        },
      },
      {
        jp: "うっとうしい",
        romaji: "Uttoushii",
        meaning: {
          id: "Menjengkelkan / Mendung",
          en: "Annoying / Gloomy",
          ja: "うっとうしい",
          zh: "令人烦躁／阴沉",
          ko: "성가신／흐린",
          vi: "Khó chịu / U ám",
          my: "စိတ်တိုစရာ / မြူထူသော",
          ne: "रिसाउने / बादल लागेको",
          ru: "Раздражающий / Пасмурный",
          si: "කරදරකාරී / වළාකුළු සහිත",
        },
      },
      {
        jp: "すがすがしい",
        romaji: "Sugasugashii",
        meaning: {
          id: "Segar / Menyegarkan",
          en: "Fresh / Refreshing",
          ja: "すがすがしい",
          zh: "清爽",
          ko: "상쾌한",
          vi: "Sảng khoái",
          my: "လန်းဆန်းစေသော",
          ne: "ताजगीदायक",
          ru: "Освежающий",
          si: "සිත්ගන්නාසුළු",
        },
      },
      {
        jp: "たくましい",
        romaji: "Takumashii",
        meaning: {
          id: "Kuat / Tegap",
          en: "Strong / Robust",
          ja: "たくましい",
          zh: "强壮",
          ko: "다부진",
          vi: "Cường tráng",
          my: "ကြံ့ခိုင်သော",
          ne: "बलियो / हृष्टपुष्ट",
          ru: "Крепкого телосложения",
          si: "ශක්තිමත් / ශක්තිසම්පන්න",
        },
      },
      {
        jp: "はなばなしい",
        romaji: "Hanabanashii",
        meaning: {
          id: "Gemilang / Mencolok",
          en: "Brilliant / Flashy",
          ja: "華々しい",
          zh: "辉煌／显眼",
          ko: "화려한",
          vi: "Rực rỡ / Nổi bật",
          my: "တောက်ပသော",
          ne: "चम्किलो",
          ru: "Блестящий / Броский",
          si: "විචිත්‍රවත්",
        },
      },
      {
        jp: "もろい",
        romaji: "Moroi",
        meaning: {
          id: "Rapuh / Mudah pecah",
          en: "Fragile / Brittle",
          ja: "もろい",
          zh: "脆弱",
          ko: "약한",
          vi: "Mong manh",
          my: "အလွယ်တကူကျိုးပဲ့တတ်သော",
          ne: "कमजोर / नाजुक",
          ru: "Хрупкий",
          si: "සියුම් / පහසුවෙන් කැඩෙන",
        },
      },
      {
        jp: "ねばりづよい",
        romaji: "Nebarizuyoi",
        meaning: {
          id: "Tekun / Gigih",
          en: "Diligent / Persistent",
          ja: "粘り強い",
          zh: "坚韧",
          ko: "끈기 있는",
          vi: "Kiên trì",
          my: "ဇွဲရှိသော",
          ne: "लगनशील",
          ru: "Упорный",
          si: "නොසැලෙන",
        },
      },
      {
        jp: "かたくるしい",
        romaji: "Katakurushii",
        meaning: {
          id: "Formal / Kaku (suasana)",
          en: "Formal / Stiff (atmosphere)",
          ja: "堅苦しい",
          zh: "拘谨／正式",
          ko: "딱딱한（분위기）",
          vi: "Trang trọng / Cứng nhắc",
          my: "တရားဝင် / တင်းကျပ်သော",
          ne: "औपचारिक / कडा",
          ru: "Официальный / Напряжённый",
          si: "විධිමත් / තද",
        },
      },
      {
        jp: "きまずい",
        romaji: "Kimazui",
        meaning: {
          id: "Tidak nyaman / Awkward",
          en: "Uncomfortable / Awkward",
          ja: "気まずい",
          zh: "尴尬",
          ko: "어색한",
          vi: "Khó xử",
          my: "အဆင်မပြေသော",
          ne: "असजिलो",
          ru: "Неловкий",
          si: "අපහසු",
        },
      },
      {
        jp: "すさまじい",
        romaji: "Susamajii",
        meaning: {
          id: "Dahsyat / Mengerikan",
          en: "Tremendous / Terrifying",
          ja: "すさまじい",
          zh: "可怕",
          ko: "굉장한／무서운",
          vi: "Khủng khiếp",
          my: "ကြောက်စရာကောင်းသော",
          ne: "डरलाग्दो",
          ru: "Ужасающий",
          si: "භයංකර",
        },
      },
      {
        jp: "いさましい",
        romaji: "Isamashii",
        meaning: {
          id: "Berani / Gagah",
          en: "Brave / Valiant",
          ja: "勇ましい",
          zh: "勇敢",
          ko: "용감한",
          vi: "Dũng cảm",
          my: "သတ္တိရှိသော",
          ne: "साहसी",
          ru: "Смелый",
          si: "ධෛර්යවන්ත",
        },
      },
      {
        jp: "あやうい",
        romaji: "Ayaui",
        meaning: {
          id: "Berbahaya / Genting",
          en: "Dangerous / Critical",
          ja: "危うい",
          zh: "危急",
          ko: "위태로운",
          vi: "Nguy cấp",
          my: "ပြင်းထန်သော အန္တရာယ်",
          ne: "जोखिमपूर्ण",
          ru: "Критически опасный",
          si: "බරපතළ අනතුරුදායක",
        },
      },
    ],
  },
  "N1_Kata Sifat Na": {
    level: "N1",
    catLabel: {
      id: "Kata Sifat Na",
      en: "Na-Adjectives",
      ja: "な形容詞",
      zh: "な形容词",
      ko: "な형용사",
      vi: "Tính từ đuôi Na",
      my: "na-နာမဝိသေသန",
      ne: "na-विशेषण",
      ru: "Na-прилагательные",
      si: "na-විශේෂණ",
    },
    desc: {
      id: "Kosakata kata sifat -na (na-keiyoushi) level N1",
      en: "Na-adjective (na-keiyoushi) vocabulary — N1 level",
      ja: "N1レベルな形容詞（na-keiyoushi）語彙",
      zh: "N1级别な形容词（na-keiyoushi）词汇",
      ko: "N1레벨な형용사（na-keiyoushi）어휘",
      vi: "Tính từ đuôi na (na-keiyoushi) từ vựng — cấp độ N1",
      my: "na-နာမဝိသေသန (na-keiyoushi) ဝေါဟာရ — အဆင့် N1",
      ne: "na-विशेषण (na-keiyoushi) शब्दावली — स्तर N1",
      ru: "Na-прилагательное (na-keiyoushi) лексика — уровень N1",
      si: "na-විශේෂණ (na-keiyoushi) වචන මාලාව — මට්ටම N1",
    },
    items: [
      {
        jp: "けんめい",
        romaji: "Kenmei",
        meaning: {
          id: "Sungguh-sungguh / Gigih",
          en: "Earnest / Persistent",
          ja: "懸命な",
          zh: "竭尽全力",
          ko: "열심인",
          vi: "Tận tâm / Kiên trì",
          my: "ကြိုးစားပြီး ဇွဲရှိသော",
          ne: "निष्ठावान / लगनशील",
          ru: "Усердный / Настойчивый",
          si: "අවංකව / නොසැලෙන",
        },
      },
      {
        jp: "むぞうさ",
        romaji: "Muzousa",
        meaning: {
          id: "Santai / Tanpa beban",
          en: "Relaxed / Carefree",
          ja: "無造作な",
          zh: "随意",
          ko: "거리낌 없는",
          vi: "Thoải mái",
          my: "အလွယ်တကူနေထိုင်သော",
          ne: "फुर्सदिलो",
          ru: "Непринуждённый",
          si: "සැහැල්ලු",
        },
      },
      {
        jp: "ふとうめい",
        romaji: "Futoumei",
        meaning: {
          id: "Tidak transparan / Tidak jelas",
          en: "Opaque / Unclear",
          ja: "不透明な",
          zh: "不透明",
          ko: "불투명한",
          vi: "Không minh bạch",
          my: "မရေရာသော",
          ne: "अपारदर्शी",
          ru: "Непрозрачный",
          si: "විනිවිද නොපෙනෙන",
        },
      },
      {
        jp: "たいぜん",
        romaji: "Taizen",
        meaning: {
          id: "Tenang / Tegar",
          en: "Calm / Composed",
          ja: "泰然な",
          zh: "泰然",
          ko: "태연한",
          vi: "Điềm tĩnh",
          my: "တည်ငြိမ်သော",
          ne: "स्थिर",
          ru: "Невозмутимый",
          si: "ස්ථීර",
        },
      },
      {
        jp: "ごういん",
        romaji: "Gouin",
        meaning: {
          id: "Memaksa / Sembrono",
          en: "Forceful / Reckless",
          ja: "強引な",
          zh: "蛮横／鲁莽",
          ko: "무리한／무모한",
          vi: "Cưỡng ép / Liều lĩnh",
          my: "အတင်းအကျပ် / မဆင်ခြင်ဘဲ",
          ne: "बलपूर्वक / लापरवाह",
          ru: "Настойчивый / Опрометчивый",
          si: "බලහත්කාරී / නොසැලකිලිමත්",
        },
      },
      {
        jp: "しんらつ",
        romaji: "Shinratsu",
        meaning: {
          id: "Pedas / Sarkastis",
          en: "Sharp / Sarcastic",
          ja: "辛辣な",
          zh: "尖刻",
          ko: "신랄한",
          vi: "Cay nghiệt",
          my: "စူးရှသော",
          ne: "तिखो व्यङ्ग्यात्मक",
          ru: "Едкий / Саркастичный",
          si: "තියුණු / උපහාසාත්මක",
        },
      },
      {
        jp: "はんぱ",
        romaji: "Hanpa",
        meaning: {
          id: "Tidak tuntas / Setengah-setengah",
          en: "Incomplete / Half-hearted",
          ja: "半端な",
          zh: "半途而废",
          ko: "어중간한",
          vi: "Dở dang",
          my: "မပြီးမပြတ်",
          ne: "अधुरो",
          ru: "Незавершённый",
          si: "අසම්පූර්ණ",
        },
      },
      {
        jp: "けんあく",
        romaji: "Ken'aku",
        meaning: {
          id: "Tegang / Memburuk (hubungan)",
          en: "Tense / Strained (relationship)",
          ja: "険悪な",
          zh: "紧张（关系恶化）",
          ko: "험악한（관계）",
          vi: "Căng thẳng (quan hệ)",
          my: "ဆက်ဆံရေး ဆိုးရွားသော",
          ne: "तनावपूर्ण सम्बन्ध",
          ru: "Напряжённый (отношения)",
          si: "ආතතියෙන් (සම්බන්ධතාව)",
        },
      },
      {
        jp: "しんこく",
        romaji: "Shinkoku",
        meaning: {
          id: "Serius / Genting",
          en: "Serious / Critical",
          ja: "深刻な",
          zh: "严重",
          ko: "심각한",
          vi: "Nghiêm trọng",
          my: "ပြင်းထန်သော",
          ne: "गम्भीर",
          ru: "Серьёзный / Критичный",
          si: "බරපතළ",
        },
      },
      {
        jp: "のうこう",
        romaji: "Noukou",
        meaning: {
          id: "Kental / Pekat",
          en: "Thick / Concentrated",
          ja: "濃厚な",
          zh: "浓稠",
          ko: "진한",
          vi: "Đặc",
          my: "ပျစ်သော",
          ne: "बाक्लो",
          ru: "Густой",
          si: "ඝන",
        },
      },
      {
        jp: "ひさん",
        romaji: "Hisan",
        meaning: {
          id: "Tragis / Menyedihkan",
          en: "Tragic / Sorrowful",
          ja: "悲惨な",
          zh: "悲惨",
          ko: "비참한",
          vi: "Bi thảm",
          my: "ဝမ်းနည်းဖွယ်",
          ne: "दुःखद",
          ru: "Трагичный",
          si: "ශෝකජනක",
        },
      },
      {
        jp: "ざんこく",
        romaji: "Zankoku",
        meaning: {
          id: "Kejam",
          en: "Cruel",
          ja: "残酷な",
          zh: "残酷",
          ko: "잔인한",
          vi: "Tàn nhẫn",
          my: "ရက်စက်သော",
          ne: "निर्दयी",
          ru: "Жестокий",
          si: "කුරිරු",
        },
      },
      {
        jp: "ごうか",
        romaji: "Gouka",
        meaning: {
          id: "Mewah",
          en: "Luxurious",
          ja: "豪華な",
          zh: "豪华",
          ko: "호화로운",
          vi: "Sang trọng",
          my: "ဇိမ်ခံ",
          ne: "विलासी",
          ru: "Роскошный",
          si: "සුඛෝපභෝගී",
        },
      },
      {
        jp: "じゅんすい",
        romaji: "Junsui",
        meaning: {
          id: "Murni",
          en: "Pure",
          ja: "純粋な",
          zh: "纯粹",
          ko: "순수한",
          vi: "Thuần khiết",
          my: "စစ်မှန်သော",
          ne: "शुद्ध",
          ru: "Чистый (без примесей)",
          si: "පිරිසිදු",
        },
      },
      {
        jp: "みじゅく",
        romaji: "Mijuku",
        meaning: {
          id: "Belum matang / Mentah",
          en: "Unripe / Raw",
          ja: "未熟な・生の",
          zh: "未成熟／生的",
          ko: "덜 익은／날것의",
          vi: "Chưa chín / Sống",
          my: "မကျက်သေးသော / စိမ်း",
          ne: "नपाकेको / काँचो",
          ru: "Незрелый / Сырой",
          si: "මේරී නැති / අමු",
        },
      },
      {
        jp: "えんかつ",
        romaji: "Enkatsu",
        meaning: {
          id: "Lancar / Mulus",
          en: "Smooth",
          ja: "円滑な",
          zh: "顺畅",
          ko: "원활한",
          vi: "Trôi chảy",
          my: "ချောမွေ့သော",
          ne: "सहज",
          ru: "Плавный",
          si: "සුමට",
        },
      },
      {
        jp: "たくみ",
        romaji: "Takumi",
        meaning: {
          id: "Mahir / Terampil",
          en: "Skilled / Proficient",
          ja: "巧みな",
          zh: "熟练",
          ko: "솜씨 좋은",
          vi: "Khéo léo",
          my: "ကျွမ်းကျင်သော",
          ne: "निपुण",
          ru: "Искусный",
          si: "දක්ෂ",
        },
      },
      {
        jp: "みごと",
        romaji: "Migoto",
        meaning: {
          id: "Indah / Sempurna",
          en: "Beautiful / Perfect",
          ja: "見事な",
          zh: "精彩／完美",
          ko: "훌륭한",
          vi: "Tuyệt đẹp / Hoàn hảo",
          my: "လှပပြီး ပြီးပြည့်စုံသော",
          ne: "उत्कृष्ट",
          ru: "Прекрасный / Идеальный",
          si: "විශිෂ්ට / පරිපූර්ණ",
        },
      },
      {
        jp: "すこやか",
        romaji: "Sukoyaka",
        meaning: {
          id: "Sehat",
          en: "Healthy",
          ja: "健やかな",
          zh: "健康",
          ko: "건강한",
          vi: "Khỏe mạnh",
          my: "ကျန်းမာသော",
          ne: "स्वस्थ",
          ru: "Здоровый",
          si: "සෞඛ්‍ය සම්පන්න",
        },
      },
      {
        jp: "おだやか",
        romaji: "Odayaka",
        meaning: {
          id: "Tenang / Damai",
          en: "Calm / Peaceful",
          ja: "穏やかな",
          zh: "平静／安宁",
          ko: "평온한",
          vi: "Yên bình",
          my: "ငြိမ်းချမ်းသော",
          ne: "शान्त",
          ru: "Спокойный / Мирный",
          si: "සාමකාමී",
        },
      },
    ],
  },
  "N1_Kata Benda": {
    level: "N1",
    catLabel: {
      id: "Kata Benda",
      en: "Nouns",
      ja: "名詞",
      zh: "名词",
      ko: "명사",
      vi: "Danh từ",
      my: "နာမ်များ",
      ne: "नाम",
      ru: "Существительные",
      si: "නාම පද",
    },
    desc: {
      id: "Kosakata kata benda (meishi) level N1",
      en: "Noun (meishi) vocabulary — N1 level",
      ja: "N1レベル名詞（meishi）語彙",
      zh: "N1级别名词（meishi）词汇",
      ko: "N1레벨명사（meishi）어휘",
      vi: "Danh từ (meishi) từ vựng — cấp độ N1",
      my: "နာမ် (meishi) ဝေါဟာရ — အဆင့် N1",
      ne: "नाम (meishi) शब्दावली — स्तर N1",
      ru: "Существительное (meishi) лексика — уровень N1",
      si: "නාම පද (meishi) වචන මාලාව — මට්ටම N1",
    },
    items: [
      {
        jp: "ちゅうしん",
        romaji: "Chuushin",
        meaning: {
          id: "Inti",
          en: "Core",
          ja: "中心",
          zh: "核心",
          ko: "핵심",
          vi: "Cốt lõi",
          my: "အဓိကအချက်",
          ne: "केन्द्र",
          ru: "Ядро",
          si: "හරය",
        },
      },
      {
        jp: "ようし",
        romaji: "Youshi",
        meaning: {
          id: "Esensi",
          en: "Essence",
          ja: "要旨",
          zh: "要旨",
          ko: "요지",
          vi: "Điểm cốt lõi",
          my: "အနှစ်သာရ",
          ne: "सार",
          ru: "Суть",
          si: "සාරය",
        },
      },
      {
        jp: "こうぞう",
        romaji: "Kouzou",
        meaning: {
          id: "Struktur",
          en: "Structure",
          ja: "構造",
          zh: "结构",
          ko: "구조",
          vi: "Cấu trúc",
          my: "ဖွဲ့စည်းပုံ",
          ne: "संरचना",
          ru: "Структура",
          si: "ව්‍යුහය",
        },
      },
      {
        jp: "きのう",
        romaji: "Kinou",
        meaning: {
          id: "Fungsi",
          en: "Function",
          ja: "機能",
          zh: "功能",
          ko: "기능",
          vi: "Chức năng",
          my: "လုပ်ဆောင်ချက်",
          ne: "कार्य",
          ru: "Функция",
          si: "කාර්යය",
        },
      },
      {
        jp: "かてい",
        romaji: "Katei",
        meaning: {
          id: "Proses",
          en: "Process",
          ja: "過程",
          zh: "过程",
          ko: "과정",
          vi: "Quá trình",
          my: "လုပ်ငန်းစဉ်",
          ne: "प्रक्रिया",
          ru: "Процесс",
          si: "ක්‍රියාවලිය",
        },
      },
      {
        jp: "しすう",
        romaji: "Shisuu",
        meaning: {
          id: "Indeks",
          en: "Index",
          ja: "指数",
          zh: "指数",
          ko: "지수",
          vi: "Chỉ số",
          my: "ညွှန်းကိန်း",
          ne: "सूचकांक",
          ru: "Индекс",
          si: "දර්ශකය",
        },
      },
      {
        jp: "きょうそうりょく",
        romaji: "Kyousouryoku",
        meaning: {
          id: "Daya saing",
          en: "Competitiveness",
          ja: "競争力",
          zh: "竞争力",
          ko: "경쟁력",
          vi: "Sức cạnh tranh",
          my: "ယှဉ်ပြိုင်နိုင်စွမ်း",
          ne: "प्रतिस्पर्धात्मकता",
          ru: "Конкурентоспособность",
          si: "තරඟකාරිත්වය",
        },
      },
      {
        jp: "しじょうせい",
        romaji: "Shijousei",
        meaning: {
          id: "Pangsa pasar",
          en: "Market share",
          ja: "市場性",
          zh: "市场份额",
          ko: "시장성",
          vi: "Thị phần",
          my: "ဈေးကွက်ဝေစု",
          ne: "बजार हिस्सा",
          ru: "Доля рынка",
          si: "වෙළඳපොළ කොටස",
        },
      },
      {
        jp: "とうし",
        romaji: "Toushi",
        meaning: {
          id: "Investasi",
          en: "Investment",
          ja: "投資",
          zh: "投资",
          ko: "투자",
          vi: "Đầu tư",
          my: "ရင်းနှီးမြှုပ်နှံမှု",
          ne: "लगानी",
          ru: "Инвестиция",
          si: "ආයෝජනය",
        },
      },
      {
        jp: "きぎょう",
        romaji: "Kigyou",
        meaning: {
          id: "Perusahaan",
          en: "Company",
          ja: "企業",
          zh: "企业",
          ko: "기업",
          vi: "Công ty",
          my: "ကုမ္ပဏီ",
          ne: "कम्पनी",
          ru: "Компания",
          si: "සමාගම",
        },
      },
      {
        jp: "さんぎょう",
        romaji: "Sangyou",
        meaning: {
          id: "Industri",
          en: "Industry",
          ja: "産業",
          zh: "产业",
          ko: "산업",
          vi: "Công nghiệp",
          my: "စက်မှုလုပ်ငန်း",
          ne: "उद्योग",
          ru: "Промышленность",
          si: "කර්මාන්තය",
        },
      },
      {
        jp: "けいえい",
        romaji: "Keiei",
        meaning: {
          id: "Manajemen",
          en: "Management",
          ja: "経営",
          zh: "经营管理",
          ko: "경영",
          vi: "Quản lý",
          my: "စီမံခန့်ခွဲမှု",
          ne: "व्यवस्थापन",
          ru: "Менеджмент",
          si: "කළමනාකරණය",
        },
      },
      {
        jp: "こうつうせい",
        romaji: "Koutsuusei",
        meaning: {
          id: "Aksesibilitas",
          en: "Accessibility",
          ja: "アクセスのしやすさ",
          zh: "可达性",
          ko: "접근성",
          vi: "Khả năng tiếp cận",
          my: "ဆိုက်ရောက်နိုင်မှု",
          ne: "पहुँचयोग्यता",
          ru: "Доступность",
          si: "ප්‍රවේශ්‍යතාව",
        },
      },
      {
        jp: "りんかく",
        romaji: "Rinkaku",
        meaning: {
          id: "Sistem",
          en: "System",
          ja: "輪郭",
          zh: "系统",
          ko: "윤곽",
          vi: "Hệ thống",
          my: "ဖွဲ့စည်းပုံ",
          ne: "प्रणाली",
          ru: "Система",
          si: "ක්‍රමය",
        },
      },
      {
        jp: "せいび",
        romaji: "Seibi",
        meaning: {
          id: "Pengembangan",
          en: "Development",
          ja: "整備",
          zh: "建设／完善",
          ko: "정비",
          vi: "Phát triển",
          my: "ဖွံ့ဖြိုးတိုးတက်ရေး",
          ne: "विकास",
          ru: "Развитие (инфраструктуры)",
          si: "සංවර්ධනය",
        },
      },
      {
        jp: "しゅうり",
        romaji: "Shuuri",
        meaning: {
          id: "Perbaikan",
          en: "Improvement",
          ja: "修理",
          zh: "修理",
          ko: "수리",
          vi: "Sửa chữa",
          my: "ပြုပြင်မှု",
          ne: "मर्मत",
          ru: "Ремонт",
          si: "අලුත්වැඩියාව",
        },
      },
      {
        jp: "けいかく",
        romaji: "Keikaku",
        meaning: {
          id: "Perencanaan",
          en: "Planning",
          ja: "計画",
          zh: "计划",
          ko: "계획",
          vi: "Lập kế hoạch",
          my: "အစီအစဉ်",
          ne: "योजना",
          ru: "Планирование",
          si: "සැලසුම් කිරීම",
        },
      },
      {
        jp: "せっけい",
        romaji: "Sekkei",
        meaning: {
          id: "Desain",
          en: "Design",
          ja: "設計",
          zh: "设计",
          ko: "설계",
          vi: "Thiết kế",
          my: "ဒီဇိုင်း",
          ne: "डिजाइन",
          ru: "Дизайн",
          si: "සැලසුම",
        },
      },
      {
        jp: "いしき",
        romaji: "Ishiki",
        meaning: {
          id: "Kesadaran",
          en: "Awareness",
          ja: "意識",
          zh: "意识",
          ko: "의식",
          vi: "Nhận thức",
          my: "သတိပညာ",
          ne: "चेतना",
          ru: "Осознание",
          si: "දැනුවත්භාවය",
        },
      },
      {
        jp: "そんざい",
        romaji: "Sonzai",
        meaning: {
          id: "Eksistensi",
          en: "Existence",
          ja: "存在",
          zh: "存在",
          ko: "존재",
          vi: "Sự tồn tại",
          my: "တည်ရှိမှု",
          ne: "अस्तित्व",
          ru: "Существование",
          si: "පැවැත්ම",
        },
      },
      {
        jp: "じぞく",
        romaji: "Jizoku",
        meaning: {
          id: "Keberlanjutan",
          en: "Sustainability",
          ja: "持続",
          zh: "可持续性",
          ko: "지속성",
          vi: "Tính bền vững",
          my: "ရေရှည်တည်တံ့မှု",
          ne: "दिगोपन",
          ru: "Устойчивость",
          si: "තිරසාරභාවය",
        },
      },
      {
        jp: "みらい",
        romaji: "Mirai",
        meaning: {
          id: "Masa depan",
          en: "Future",
          ja: "未来",
          zh: "未来",
          ko: "미래",
          vi: "Tương lai",
          my: "အနာဂတ်",
          ne: "भविष्य",
          ru: "Будущее",
          si: "අනාගතය",
        },
      },
      {
        jp: "こだい",
        romaji: "Kodai",
        meaning: {
          id: "Kuno",
          en: "Ancient",
          ja: "古代の",
          zh: "古代",
          ko: "고대의",
          vi: "Cổ đại",
          my: "ရှေးအခါက",
          ne: "पुरातन",
          ru: "Древний",
          si: "පුරාණ",
        },
      },
      {
        jp: "げんだい",
        romaji: "Gendai",
        meaning: {
          id: "Modern",
          en: "Modern",
          ja: "現代の",
          zh: "现代",
          ko: "현대의",
          vi: "Hiện đại",
          my: "ခေတ်မီ",
          ne: "आधुनिक",
          ru: "Современный",
          si: "නවීන",
        },
      },
      {
        jp: "こうさつ",
        romaji: "Kousatsu",
        meaning: {
          id: "Refleksi",
          en: "Reflection",
          ja: "考察",
          zh: "考察",
          ko: "고찰",
          vi: "Sự suy ngẫm",
          my: "ပြန်လည်သုံးသပ်ချက်",
          ne: "चिन्तन",
          ru: "Размышление",
          si: "පරාවර්තනය",
        },
      },
      {
        jp: "ひはん",
        romaji: "Hihan",
        meaning: {
          id: "Kritik",
          en: "Criticism",
          ja: "批判",
          zh: "批评",
          ko: "비판",
          vi: "Chỉ trích",
          my: "ဝေဖန်ချက်",
          ne: "आलोचना",
          ru: "Критика",
          si: "විවේචනය",
        },
      },
      {
        jp: "しょうめい",
        romaji: "Shoumei",
        meaning: {
          id: "Bukti",
          en: "Evidence",
          ja: "証明",
          zh: "证明",
          ko: "증명",
          vi: "Bằng chứng",
          my: "သက်သေ",
          ne: "प्रमाण",
          ru: "Доказательство",
          si: "සාක්ෂිය",
        },
      },
      {
        jp: "じっしょう",
        romaji: "Jisshou",
        meaning: {
          id: "Verifikasi",
          en: "Verification",
          ja: "実証",
          zh: "实证",
          ko: "실증",
          vi: "Xác minh",
          my: "အတည်ပြုခြင်း",
          ne: "प्रमाणीकरण",
          ru: "Проверка",
          si: "සත්‍යාපනය",
        },
      },
      {
        jp: "ていしゅつ",
        romaji: "Teishutsu",
        meaning: {
          id: "Pengajuan",
          en: "Submission",
          ja: "提出",
          zh: "提交",
          ko: "제출",
          vi: "Nộp đơn",
          my: "တင်ပြမှု",
          ne: "पेश गर्ने",
          ru: "Подача (заявки)",
          si: "ඉදිරිපත් කිරීම",
        },
      },
      {
        jp: "けってい",
        romaji: "Kettei",
        meaning: {
          id: "Keputusan",
          en: "Decision",
          ja: "決定",
          zh: "决定",
          ko: "결정",
          vi: "Quyết định",
          my: "ဆုံးဖြတ်ချက်",
          ne: "निर्णय",
          ru: "Решение",
          si: "තීරණය",
        },
      },
      {
        jp: "こうりゅう",
        romaji: "Kouryuu",
        meaning: {
          id: "Pertukaran",
          en: "Exchange",
          ja: "交流",
          zh: "交流",
          ko: "교류",
          vi: "Trao đổi",
          my: "အပြန်အလှန်ဖလှယ်မှု",
          ne: "आदानप्रदान",
          ru: "Обмен",
          si: "හුවමාරුව",
        },
      },
      {
        jp: "きょうめい",
        romaji: "Kyoumei",
        meaning: {
          id: "Simpati",
          en: "Sympathy",
          ja: "共感",
          zh: "共感",
          ko: "공감",
          vi: "Cảm thông",
          my: "ကရုဏာသက်ခြင်း",
          ne: "सहानुभूति",
          ru: "Симпатия",
          si: "සානුකම්පිතභාවය",
        },
      },
      {
        jp: "りかい",
        romaji: "Rikai",
        meaning: {
          id: "Pemahaman",
          en: "Understanding",
          ja: "理解",
          zh: "理解",
          ko: "이해",
          vi: "Sự hiểu biết",
          my: "နားလည်မှု",
          ne: "बुझाइ",
          ru: "Понимание",
          si: "අවබෝධය",
        },
      },
      {
        jp: "きょうちょう",
        romaji: "Kyouchou",
        meaning: {
          id: "Harmoni",
          en: "Harmony",
          ja: "調和",
          zh: "和谐",
          ko: "조화",
          vi: "Hài hòa",
          my: "သဟဇာတဖြစ်မှု",
          ne: "सामञ्जस्य",
          ru: "Гармония",
          si: "සමගිය",
        },
      },
      {
        jp: "ちょうわ",
        romaji: "Chouwa",
        meaning: {
          id: "Keseimbangan",
          en: "Balance",
          ja: "調和",
          zh: "平衡",
          ko: "균형",
          vi: "Sự cân bằng",
          my: "ဟန်ချက်",
          ne: "सन्तुलन",
          ru: "Баланс",
          si: "සමතුලිතතාවය",
        },
      },
      {
        jp: "ゆうごう",
        romaji: "Yuugou",
        meaning: {
          id: "Fusi",
          en: "Fusion",
          ja: "融合",
          zh: "融合",
          ko: "융합",
          vi: "Sự hợp nhất",
          my: "ပေါင်းစပ်မှု",
          ne: "संयोजन",
          ru: "Слияние",
          si: "සංයෝජනය",
        },
      },
      {
        jp: "がいねん",
        romaji: "Gainen",
        meaning: {
          id: "Konsep",
          en: "Concept",
          ja: "概念",
          zh: "概念",
          ko: "개념",
          vi: "Khái niệm",
          my: "သဘောတရား",
          ne: "अवधारणा",
          ru: "Концепция",
          si: "සංකල්පය",
        },
      },
      {
        jp: "りんり",
        romaji: "Rinri",
        meaning: {
          id: "Etika",
          en: "Ethics",
          ja: "倫理",
          zh: "伦理",
          ko: "윤리",
          vi: "Đạo đức",
          my: "ကျင့်ဝတ်",
          ne: "नैतिकता",
          ru: "Этика",
          si: "සදාචාරය",
        },
      },
      {
        jp: "きじゅん",
        romaji: "Kijun",
        meaning: {
          id: "Standar / Kriteria",
          en: "Standard / Criteria",
          ja: "基準",
          zh: "标准",
          ko: "기준",
          vi: "Tiêu chuẩn",
          my: "စံနှုန်း",
          ne: "मापदण्ड",
          ru: "Стандарт",
          si: "ප්‍රමිතිය",
        },
      },
      {
        jp: "きそ",
        romaji: "Kiso",
        meaning: {
          id: "Dasar / Fondasi",
          en: "Basis / Foundation",
          ja: "基礎",
          zh: "基础",
          ko: "기초",
          vi: "Nền tảng",
          my: "အခြေခံ",
          ne: "आधार",
          ru: "Основа",
          si: "පදනම",
        },
      },
    ],
  },
};
const CONV_DATA = [
  // ===== N5 new =====
  {
    title: {
      id: "Beli Sepatu",
      en: "Buying Shoes",
      ja: "靴を買う",
      zh: "买鞋",
      ko: "신발 사기",
      vi: "Mua giày",
      ru: "Покупка обуви",
      ne: "जुत्ता किन्ने",
      si: "සපත්තු මිලදී ගැනීම",
      my: "ဖိနပ်ဝယ်ခြင်း",
    },
    level: "N5",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "いらっしゃいませ。なにをおさがしですか。",
        reading: "Irasshaimase. Nani wo osagashi desu ka.",
        id: {
          id: "Selamat datang. Anda mencari apa?",
          en: "Welcome. What are you looking for?",
          ja: "いらっしゃいませ。何をお探しですか。",
          zh: "欢迎光临，您在找什么？",
          ko: "어서 오세요. 무엇을 찾으세요?",
          vi: "Xin chào quý khách. Anh/chị đang tìm gì ạ?",
          ru: "Добро пожаловать. Что вы ищете?",
          ne: "स्वागत छ। तपाईं के खोज्दै हुनुहुन्छ?",
          si: "ආයුබෝවන්. ඔබ සොයන්නේ මොකක්ද?",
          my: "ကြိုဆိုပါတယ်။ ဘာရှာနေပါသလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "くろいくつがほしいです。",
        reading: "Kuroi kutsu ga hoshii desu.",
        id: {
          id: "Saya ingin sepatu hitam.",
          en: "I'd like black shoes.",
          ja: "黒い靴が欲しいです。",
          zh: "我想要黑色的鞋子。",
          ko: "검은색 신발을 원해요.",
          vi: "Tôi muốn giày màu đen.",
          ru: "Мне нужны чёрные туфли.",
          ne: "मलाई कालो जुत्ता चाहियो।",
          si: "මට කළු සපත්තු ඕන.",
          my: "အနက်ရောင်ဖိနပ် လိုချင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "サイズはいくつですか。",
        reading: "Saizu wa ikutsu desu ka.",
        id: {
          id: "Ukurannya berapa?",
          en: "What size?",
          ja: "サイズはいくつですか。",
          zh: "多大尺寸？",
          ko: "사이즈가 어떻게 되세요?",
          vi: "Size bao nhiêu ạ?",
          ru: "Какой размер?",
          ne: "साइज कति हो?",
          si: "ප්‍රමාණය කීයද?",
          my: "အရွယ်အစားက ဘယ်လောက်လဲ။",
        },
      },
      {
        speaker: "B",
        jp: "にじゅうろくセンチです。",
        reading: "Nijuuroku-senchi desu.",
        id: {
          id: "26 sentimeter.",
          en: "26 centimeters.",
          ja: "26センチです。",
          zh: "26厘米。",
          ko: "26센티미터입니다.",
          vi: "26 xăng-ti-mét.",
          ru: "26 сантиметров.",
          ne: "२६ सेन्टिमिटर।",
          si: "සෙන්ටිමීටර් 26කි.",
          my: "၂၆ စင်တီမီတာ။",
        },
      },
      {
        speaker: "A",
        jp: "こちらはどうですか。",
        reading: "Kochira wa dou desu ka.",
        id: {
          id: "Bagaimana dengan yang ini?",
          en: "How about this one?",
          ja: "こちらはいかがですか。",
          zh: "这个怎么样？",
          ko: "이건 어떠세요?",
          vi: "Cái này thì sao?",
          ru: "А как насчёт этого?",
          ne: "यो कस्तो छ?",
          si: "මේක ගැන කොහොමද?",
          my: "ဒါကတော့ ဘယ်လိုလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "いいですね。これをください。",
        reading: "Ii desu ne. Kore wo kudasai.",
        id: {
          id: "Bagus. Saya mau yang ini.",
          en: "Great. I'll take this one.",
          ja: "いいですね。これにします。",
          zh: "好的，我要这个。",
          ko: "좋아요. 이걸로 할게요.",
          vi: "Được rồi. Tôi lấy cái này.",
          ru: "Хорошо. Я возьму это.",
          ne: "राम्रो छ। मलाई यो चाहियो।",
          si: "හොඳයි. මට මේක ඕන.",
          my: "ကောင်းတယ်။ ဒါယူမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。ごせんえんです。",
        reading: "Arigatou gozaimasu. Gosen-en desu.",
        id: {
          id: "Terima kasih. 5000 yen.",
          en: "Thank you. That's 5,000 yen.",
          ja: "ありがとうございます。5000円です。",
          zh: "谢谢，一共5000日元。",
          ko: "감사합니다. 5000엔입니다.",
          vi: "Cảm ơn. 5000 yên.",
          ru: "Спасибо. 5000 иен.",
          ne: "धन्यवाद। ५०० येन।",
          si: "ස්තුතියි. යෙන් 5000ක්.",
          my: "ကျေးဇူးတင်ပါတယ်။ ယန်း ၅၀၀၀ ပါ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Rencana Akhir Pekan",
      en: "Weekend Plans",
      ja: "週末の予定",
      zh: "周末计划",
      ko: "주말 계획",
      vi: "Kế hoạch cuối tuần",
      ru: "Планы на выходные",
      ne: "सप्ताहान्तको योजना",
      si: "සති අන්ත සැලසුම්",
      my: "စနေ၊ တနင်္ဂနွေအစီအစဉ်",
    },
    level: "N5",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "しゅうまつ、なにをしますか。",
        reading: "Shuumatsu, nani wo shimasu ka.",
        id: {
          id: "Akhir pekan, kamu mau ngapain?",
          en: "What are you doing this weekend?",
          ja: "週末、何する？",
          zh: "周末你想做什么？",
          ko: "주말에 뭐 할 거야?",
          vi: "Cuối tuần bạn định làm gì?",
          ru: "Что будешь делать в выходные?",
          ne: "सप्ताहान्तमा के गर्ने विचार छ?",
          si: "සති අන්තයේ මොනවද කරන්න හිතාගෙන ඉන්නේ?",
          my: "စနေတနင်္ဂနွေမှာ ဘာလုပ်မလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "ともだちとえいがをみます。",
        reading: "Tomodachi to eiga wo mimasu.",
        id: {
          id: "Saya nonton film dengan teman.",
          en: "I'm watching a movie with a friend.",
          ja: "友達と映画を見ています。",
          zh: "我在和朋友看电影。",
          ko: "친구와 영화를 보고 있어요.",
          vi: "Tôi đang xem phim với bạn.",
          ru: "Смотрю фильм с другом.",
          ne: "म साथीसँग चलचित्र हेर्दैछु।",
          si: "මම යාළුවෙක් එක්ක චිත්‍රපටයක් බලනවා.",
          my: "သူငယ်ချင်းနဲ့ ရုပ်ရှင်ကြည့်နေပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "いいですね。なんじからですか。",
        reading: "Ii desu ne. Nan-ji kara desu ka.",
        id: {
          id: "Bagus ya. Mulai jam berapa?",
          en: "Good. What time does it start?",
          ja: "いいですね。何時からですか。",
          zh: "太好了。从几点开始？",
          ko: "좋네요. 몇 시부터예요?",
          vi: "Tốt quá. Bắt đầu từ mấy giờ?",
          ru: "Отлично. Во сколько начало?",
          ne: "राम्रो छ। कति बजेदेखि सुरु हुन्छ?",
          si: "හොඳයි. කීයටද පටන් ගන්නේ?",
          my: "ကောင်းတယ်နော်။ ဘယ်အချိန်ကစတာလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "ごごさんじからです。",
        reading: "Gogo san-ji kara desu.",
        id: {
          id: "Mulai jam 3 sore.",
          en: "Starting at 3 PM.",
          ja: "午後3時からです。",
          zh: "从下午3点开始。",
          ko: "오후 3시부터입니다.",
          vi: "Bắt đầu từ 3 giờ chiều.",
          ru: "Начиная с 15:00.",
          ne: "दिउँसो ३ बजेदेखि।",
          si: "පස්වරු 3ට පටන් ගන්නවා.",
          my: "နေ့လယ် ၃ နာရီကစပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "たのしんできてください。",
        reading: "Tanoshinde kite kudasai.",
        id: {
          id: "Selamat bersenang-senang.",
          en: "Have fun.",
          ja: "楽しんできてね。",
          zh: "玩得开心点。",
          ko: "재미있게 놀다 와.",
          vi: "Chúc vui vẻ nhé.",
          ru: "Хорошо повеселиться.",
          ne: "रमाइलो गर।",
          si: "විනෝද වෙන්න.",
          my: "ပျော်ရွှင်စွာနေပါစေ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Cerita Tentang Keluarga",
      en: "Talking About Family",
      ja: "家族について話す",
      zh: "谈论家人",
      ko: "가족 이야기",
      vi: "Nói về gia đình",
      ru: "Разговор о семье",
      ne: "परिवारको बारेमा कुरा गर्ने",
      si: "පවුල ගැන කතා කිරීම",
      my: "မိသားစုအကြောင်းပြောခြင်း",
    },
    level: "N5",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "かぞくはなんにんですか。",
        reading: "Kazoku wa nan-nin desu ka.",
        id: {
          id: "Keluargamu berapa orang?",
          en: "How many people are in your family?",
          ja: "家族は何人ですか。",
          zh: "你家里有几口人？",
          ko: "가족이 몇 명이야?",
          vi: "Gia đình bạn có bao nhiêu người?",
          ru: "Сколько человек в твоей семье?",
          ne: "तिम्रो परिवार कति जना छ?",
          si: "ඔයාගේ පවුලේ කීදෙනෙක් ඉන්නවද?",
          my: "မင်းမိသားစု ဘယ်နှစ်ယောက်ရှိလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "よにんです。ちちと、ははと、あねがいます。",
        reading: "Yo-nin desu. Chichi to, haha to, ane ga imasu.",
        id: {
          id: "4 orang. Ada ayah, ibu, dan kakak perempuan.",
          en: "Four people. My father, mother, and older sister.",
          ja: "4人です。父、母、姉がいます。",
          zh: "4个人，有爸爸、妈妈和姐姐。",
          ko: "4명이에요. 아버지, 어머니, 언니가 있어요.",
          vi: "4 người. Có bố, mẹ và chị gái.",
          ru: "4 человека. Отец, мать и старшая сестра.",
          ne: "४ जना। बुबा, आमा, र दिदी हुनुहुन्छ।",
          si: "හතර දෙනෙක්. තාත්තා, අම්මා, සහ අක්කා ඉන්නවා.",
          my: "၄ ယောက်ပါ။ အဖေ၊ အမေနဲ့ အစ်မရှိပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "おねえさんはなにをしていますか。",
        reading: "Oneesan wa nani wo shite imasu ka.",
        id: {
          id: "Kakakmu kerja apa?",
          en: "What does your older sister do for work?",
          ja: "お姉さんの仕事は何？",
          zh: "你姐姐是做什么工作的？",
          ko: "언니는 무슨 일을 해?",
          vi: "Chị của bạn làm nghề gì?",
          ru: "Кем работает твоя старшая сестра?",
          ne: "तिम्री दिदी के काम गर्नुहुन्छ?",
          si: "ඔයාගේ අක්කා මොන රැකියාවද කරන්නේ?",
          my: "မင်းအစ်မ ဘာအလုပ်လုပ်လဲ။",
        },
      },
      {
        speaker: "B",
        jp: "かいしゃではたらいています。",
        reading: "Kaisha de hataraite imasu.",
        id: {
          id: "Bekerja di perusahaan.",
          en: "He works at a company.",
          ja: "会社員です。",
          zh: "在公司上班。",
          ko: "회사원이에요.",
          vi: "Làm ở công ty.",
          ru: "Работает в компании.",
          ne: "कम्पनीमा काम गर्नुहुन्छ।",
          si: "සමාගමක වැඩ කරනවා.",
          my: "ကုမ္ပဏီမှာ အလုပ်လုပ်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "そうですか。たのしそうですね。",
        reading: "Sou desu ka. Tanoshisou desu ne.",
        id: {
          id: "Begitu ya. Kelihatannya menyenangkan ya.",
          en: "I see. That sounds fun.",
          ja: "そうですか。楽しそうですね。",
          zh: "这样啊，听起来很有趣呢。",
          ko: "그렇군요. 재미있을 것 같네요.",
          vi: "Ra vậy. Nghe có vẻ thú vị đấy.",
          ru: "Понятно. Звучит весело.",
          ne: "हो र। रमाइलो हुने जस्तो देखिन्छ।",
          si: "එහෙමද. විනෝදජනකද වගේ.",
          my: "ဟုတ်လား။ ပျော်ရွှင်ဖွယ်ကောင်းတယ်နော်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Hari Pertama Kerja Part-time",
      en: "First Day of a Part-time Job",
      ja: "アルバイト初日",
      zh: "打工第一天",
      ko: "아르바이트 첫날",
      vi: "Ngày đầu làm thêm",
      ru: "Первый день подработки",
      ne: "पार्ट-टाइम कामको पहिलो दिन",
      si: "අර්ධකාලීන රැකියාවේ පළමු දිනය",
      my: "အချိန်ပိုင်းအလုပ် ပထမနေ့",
    },
    level: "N5",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "きょうからよろしくおねがいします。",
        reading: "Kyou kara yoroshiku onegaishimasu.",
        id: {
          id: "Mulai hari ini, mohon bimbingannya.",
          en: "Starting today, I look forward to your guidance.",
          ja: "本日からよろしくお願いします。",
          zh: "从今天开始，请多多指教。",
          ko: "오늘부터 잘 부탁드립니다.",
          vi: "Từ hôm nay, mong được chỉ dẫn.",
          ru: "С сегодняшнего дня прошу вашего руководства.",
          ne: "आजदेखि, मार्गदर्शनको लागि अनुरोध।",
          si: "අද ඉඳන්, මඟපෙන්වීම ඉල්ලමි.",
          my: "ဒီနေ့ကစပြီး လမ်းညွှန်ပေးပါရန် တောင်းဆိုပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "はい、よろしくおねがいします。なんじにきますか。",
        reading: "Hai, yoroshiku onegaishimasu. Nan-ji ni kimasu ka.",
        id: {
          id: "Ya, mohon bimbingannya juga. Jam berapa kamu datang?",
          en: "Yes, likewise. What time do you arrive?",
          ja: "はい、こちらこそよろしくお願いします。何時に来る？",
          zh: "好的，也请多多指教，你几点来？",
          ko: "네, 저도 잘 부탁드려요. 몇 시에 오세요?",
          vi: "Vâng, cũng mong được chỉ dẫn. Mấy giờ bạn đến?",
          ru: "Да, и я тоже прошу вашего расположения. Во сколько ты придёшь?",
          ne: "हो, मार्गदर्शनको लागि पनि अनुरोध। तिमी कति बजे आउँछौ?",
          si: "ඔව්, මගේ පැත්තෙනුත් මඟපෙන්වීම ඉල්ලමි. ඔයා කීයටද එන්නේ?",
          my: "ဟုတ်ကဲ့၊ ကျွန်တော့်ဘက်ကလည်း လမ်းညွှန်ပေးပါရန် တောင်းဆိုပါတယ်။ မင်း ဘယ်အချိန်လာမလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "あさくじにきます。",
        reading: "Asa kuji ni kimasu.",
        id: {
          id: "Saya datang jam 9 pagi.",
          en: "I'll arrive at 9 AM.",
          ja: "朝9時に来ます。",
          zh: "我早上9点到。",
          ko: "아침 9시에 갈게요.",
          vi: "Tôi đến lúc 9 giờ sáng.",
          ru: "Я приду в 9 утра.",
          ne: "म बिहान ९ बजे आउँछु।",
          si: "මම උදේ 9ට එනවා.",
          my: "မနက် ၉ နာရီမှာလာပါမယ်။",
        },
      },
      {
        speaker: "B",
        jp: "わかりました。これがゆにふぉうむです。",
        reading: "Wakarimashita. Kore ga yunifoomu desu.",
        id: {
          id: "Mengerti. Ini seragamnya.",
          en: "Understood. Here's the uniform.",
          ja: "承知しました。こちらが制服です。",
          zh: "明白了，这是制服。",
          ko: "알겠습니다. 이게 유니폼이에요.",
          vi: "Hiểu rồi. Đây là đồng phục.",
          ru: "Понятно. Вот форма.",
          ne: "बुझें। यो युनिफर्म हो।",
          si: "තේරුණා. මේක නිල ඇඳුම.",
          my: "နားလည်ပါပြီ။ ဒါ ယူနီဖောင်းပါ။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。がんばります。",
        reading: "Arigatou gozaimasu. Ganbarimasu.",
        id: {
          id: "Terima kasih. Saya akan berusaha.",
          en: "Thank you. I'll do my best.",
          ja: "ありがとうございます。頑張ります。",
          zh: "谢谢，我会努力的。",
          ko: "감사합니다. 열심히 하겠습니다.",
          vi: "Cảm ơn. Tôi sẽ cố gắng.",
          ru: "Спасибо. Я постараюсь.",
          ne: "धन्यवाद। म प्रयास गर्नेछु।",
          si: "ස්තුතියි. මම උත්සාහ කරන්නම්.",
          my: "ကျေးဇူးတင်ပါတယ်။ ကြိုးစားပါမယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Telepon ke Kantor",
      en: "Calling the Office",
      ja: "会社への電話",
      zh: "打电话到公司",
      ko: "사무실에 전화하기",
      vi: "Gọi điện đến công ty",
      ru: "Звонок в офис",
      ne: "कार्यालयमा फोन गर्ने",
      si: "කාර්යාලයට ඇමතුමක්",
      my: "ရုံးသို့ ဖုန်းခေါ်ခြင်း",
    },
    level: "N5",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "もしもし、やまだですが、たなかさんはいますか。",
        reading: "Moshimoshi, Yamada desu ga, Tanaka-san wa imasu ka.",
        id: {
          id: "Halo, ini Yamada, apakah Tanaka ada?",
          en: "Hello, this is Yamada — is Tanaka available?",
          ja: "もしもし、山田ですが、田中さんはいらっしゃいますか。",
          zh: "喂，我是山田，请问田中先生在吗？",
          ko: "여보세요, 야마다인데요, 다나카 씨 계신가요?",
          vi: "A lô, tôi là Yamada, anh Tanaka có ở đó không ạ?",
          ru: "Алло, это Ямада, Танака на месте?",
          ne: "हेलो, यो यामादा हो, तानाका हुनुहुन्छ?",
          si: "හෙලෝ, මම යමදා, තනකා ඉන්නවද?",
          my: "ဟယ်လို၊ ဒါ ယမဒါပါ၊ တနကာရှိပါသလား။",
        },
      },
      {
        speaker: "B",
        jp: "すみません、いまでかけています。",
        reading: "Sumimasen, ima dekakete imasu.",
        id: {
          id: "Maaf, sekarang sedang keluar.",
          en: "I'm sorry, he's out right now.",
          ja: "申し訳ございません、ただいま外出しております。",
          zh: "不好意思，他现在外出了。",
          ko: "죄송합니다, 지금 외출 중이십니다.",
          vi: "Xin lỗi, hiện anh ấy đang ra ngoài.",
          ru: "Извините, сейчас его нет на месте.",
          ne: "माफ गर्नुहोस्, अहिले बाहिर जानुभएको छ।",
          si: "සමාවෙන්න, දැන් එතුමා පිටත ගිහින්.",
          my: "တောင်းပန်ပါတယ်၊ သူ အခုအပြင်ထွက်နေပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "なんじにかえりますか。",
        reading: "Nan-ji ni kaerimasu ka.",
        id: {
          id: "Jam berapa kembalinya?",
          en: "What time will you be back?",
          ja: "何時に戻りますか。",
          zh: "几点回来？",
          ko: "몇 시에 돌아와?",
          vi: "Mấy giờ về?",
          ru: "Во сколько вернёшься?",
          ne: "कति बजे फर्किन्छौ?",
          si: "කීයට ආපහු එන්නේ?",
          my: "ဘယ်အချိန်ပြန်လာမှာလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "ごじごろかえります。",
        reading: "Go-ji-goro kaerimasu.",
        id: {
          id: "Kira-kira jam 5 kembali.",
          en: "I'll be back around 5.",
          ja: "5時ごろ戻ります。",
          zh: "大概5点回来。",
          ko: "5시쯤 돌아올게요.",
          vi: "Khoảng 5 giờ tôi về.",
          ru: "Вернусь около 5 часов.",
          ne: "लगभग ५ बजे फर्किन्छु।",
          si: "පහට විතර ආපහු එනවා.",
          my: "၅ နာရီလောက် ပြန်ရောက်ပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "わかりました。またでんわします。",
        reading: "Wakarimashita. Mata denwa shimasu.",
        id: {
          id: "Mengerti. Saya akan telepon lagi.",
          en: "Understood. I'll call again.",
          ja: "わかりました。また電話します。",
          zh: "明白了，我再打电话过来。",
          ko: "알겠습니다. 다시 전화드릴게요.",
          vi: "Hiểu rồi. Tôi sẽ gọi lại.",
          ru: "Понятно. Я перезвоню.",
          ne: "बुझें। म फेरि फोन गर्नेछु।",
          si: "තේරුණා. මම නැවත අමතන්නම්.",
          my: "နားလည်ပါပြီ။ နောက်တစ်ခါဖုန်းခေါ်ပါမယ်။",
        },
      },
    ],
  },
  // ===== N4 new =====
  {
    title: {
      id: "Tukar Barang",
      en: "Exchanging an Item",
      ja: "商品の交換",
      zh: "换货",
      ko: "물건 교환하기",
      vi: "Đổi hàng",
      ru: "Обмен товара",
      ne: "सामान साट्ने",
      si: "භාණ්ඩ හුවමාරු කිරීම",
      my: "ပစ္စည်းလဲလှယ်ခြင်း",
    },
    level: "N4",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "すみません、きのうかったこのシャツ、サイズがあわなかったんです。",
        reading:
          "Sumimasen, kinou katta kono shatsu, saizu ga awanakattan desu.",
        id: {
          id: "Permisi, kemarin saya beli kemeja ini, tapi ukurannya tidak cocok.",
          en: "Excuse me, I bought this shirt yesterday, but the size doesn't fit.",
          ja: "すみません、昨日このシャツを買ったのですが、サイズが合いませんでした。",
          zh: "不好意思，我昨天买了这件衬衫，但尺寸不合适。",
          ko: "저기, 어제 이 셔츠를 샀는데 사이즈가 안 맞아요.",
          vi: "Xin lỗi, hôm qua tôi mua chiếc áo này nhưng size không vừa.",
          ru: "Извините, вчера я купил эту рубашку, но размер не подошёл.",
          ne: "माफ गर्नुहोस्, हिजो मैले यो सर्ट किनेको थिएँ, तर साइज मिलेन।",
          si: "සමාවෙන්න, ඊයේ මම මේ කමිසය ගත්තා, නමුත් ප්‍රමාණය ගැලපුණේ නෑ.",
          my: "တောင်းပန်ပါတယ်၊ မနေ့က ဒီရှပ်အင်္ကျီကို ဝယ်ခဲ့တာ အရွယ်အစားမကိုက်ဘူး။",
        },
      },
      {
        speaker: "B",
        jp: "かしこまりました。レシートはおもちですか。",
        reading: "Kashikomarimashita. Reshiito wa omochi desu ka.",
        id: {
          id: "Baik. Apakah Anda membawa struknya?",
          en: "Okay. Do you have the receipt with you?",
          ja: "承知しました。レシートはお持ちですか。",
          zh: "好的。您带收据了吗？",
          ko: "알겠습니다. 영수증 가지고 계신가요?",
          vi: "Vâng. Anh/chị có mang hóa đơn theo không?",
          ru: "Хорошо. У вас есть чек?",
          ne: "ठीक छ। तपाईंसँग रसिद छ?",
          si: "හරි. ඔබ බිල්පත ගෙනාවද?",
          my: "ကောင်းပါပြီ။ ပြေစာယူလာပါသလား။",
        },
      },
      {
        speaker: "A",
        jp: "はい、これです。おおきいサイズにかえたいです。",
        reading: "Hai, kore desu. Ookii saizu ni kaetai desu.",
        id: {
          id: "Ya, ini. Saya ingin menukarnya ke ukuran lebih besar.",
          en: "Yes, here it is. I'd like to exchange it for a bigger size.",
          ja: "はい、これです。大きいサイズに交換したいです。",
          zh: "是的，就是这个，我想换成大一号的。",
          ko: "네, 여기요. 더 큰 사이즈로 교환하고 싶어요.",
          vi: "Vâng, đây ạ. Tôi muốn đổi sang size lớn hơn.",
          ru: "Да, вот. Я хочу обменять на больший размер.",
          ne: "हो, यो। म ठूलो साइजमा साट्न चाहन्छु।",
          si: "ඔව්, මේක. මට වැඩි ප්‍රමාණයකට හුවමාරු කරගන්න ඕන.",
          my: "ဟုတ်ကဲ့၊ ဒါပါ။ ပိုကြီးတဲ့အရွယ်အစားနဲ့ လဲချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "しょうしょうおまちください。こちらでよろしいでしょうか。",
        reading: "Shoushou omachi kudasai. Kochira de yoroshii deshou ka.",
        id: {
          id: "Mohon tunggu sebentar. Apakah yang ini sudah cocok?",
          en: "Please wait a moment. Is this one a good fit?",
          ja: "少々お待ちください。こちらでよろしいでしょうか。",
          zh: "请稍等，这个合适吗？",
          ko: "잠시만 기다려주세요. 이거 맞으신가요?",
          vi: "Xin đợi một chút. Cái này đã vừa chưa ạ?",
          ru: "Пожалуйста, подождите немного. Этот вариант подходит?",
          ne: "कृपया केही समय पर्खनुहोस्। यो मिल्यो?",
          si: "මඳක් රැඳී සිටින්න. මේක හරියටද?",
          my: "ခဏစောင့်ပေးပါ။ ဒါ ကိုက်ညီပါသလား။",
        },
      },
      {
        speaker: "A",
        jp: "はい、これでだいじょうぶです。ありがとうございます。",
        reading: "Hai, kore de daijoubu desu. Arigatou gozaimasu.",
        id: {
          id: "Ya, ini sudah pas. Terima kasih.",
          en: "Yes, this fits well. Thank you.",
          ja: "はい、これでちょうどいいです。ありがとうございます。",
          zh: "是的，这个正合适，谢谢。",
          ko: "네, 이거 딱 맞아요. 감사합니다.",
          vi: "Vâng, cái này vừa rồi. Cảm ơn.",
          ru: "Да, это как раз подходит. Спасибо.",
          ne: "हो, यो मिल्यो। धन्यवाद।",
          si: "ඔව්, මේක හරියටම හැඩගැහෙනවා. ස්තුතියි.",
          my: "ဟုတ်ကဲ့၊ ဒါကတော့ ကိုက်ညီပါပြီ။ ကျေးဇူးတင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Pindah Rumah",
      en: "Moving House",
      ja: "引っ越し",
      zh: "搬家",
      ko: "이사하기",
      vi: "Chuyển nhà",
      ru: "Переезд",
      ne: "घर सर्ने",
      si: "නිවස මාරු කිරීම",
      my: "အိမ်ပြောင်းရွှေ့ခြင်း",
    },
    level: "N4",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "きたつき、アパートをひっこすつもりです。",
        reading: "Kitatsuki, apaato wo hikkosu tsumori desu.",
        id: {
          id: "Bulan depan, saya berencana pindah apartemen.",
          en: "Next month, I'm planning to move to a new apartment.",
          ja: "来月、アパートを引っ越す予定です。",
          zh: "下个月我打算搬公寓。",
          ko: "다음 달에 아파트를 이사할 계획이에요.",
          vi: "Tháng sau, tôi dự định chuyển căn hộ.",
          ru: "В следующем месяце планирую переехать в новую квартиру.",
          ne: "अर्को महिना, म अपार्टमेन्ट सार्ने योजना बनाइरहेको छु।",
          si: "ලබන මාසේ, මම මහල් නිවසක් මාරු වෙන්න බලාපොරොත්තුවෙන් ඉන්නවා.",
          my: "လာမည့်လတွင် တိုက်ခန်းပြောင်းရွှေ့ရန် စီစဉ်ထားပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "そうなんですか。どうしてですか。",
        reading: "Sou nan desu ka. Doushite desu ka.",
        id: {
          id: "Oh begitu? Kenapa?",
          en: "Oh really? Why?",
          ja: "そうなんですか？どうして？",
          zh: "是吗？为什么呢？",
          ko: "아 그래요? 왜요?",
          vi: "Ồ vậy à? Sao vậy?",
          ru: "О, правда? Почему?",
          ne: "ओहो, हो र? किन?",
          si: "ඕහො එහෙමද? ඇයි?",
          my: "ဪ ဟုတ်လား။ ဘာလို့လဲ။",
        },
      },
      {
        speaker: "A",
        jp: "かいしゃにちかいところにすみたいんです。",
        reading: "Kaisha ni chikai tokoro ni sumitain desu.",
        id: {
          id: "Saya ingin tinggal di tempat yang dekat dengan kantor.",
          en: "I want to live somewhere close to the office.",
          ja: "会社に近い場所に住みたいです。",
          zh: "我想住在离公司近的地方。",
          ko: "회사와 가까운 곳에 살고 싶어요.",
          vi: "Tôi muốn sống ở nơi gần công ty.",
          ru: "Я хочу жить рядом с офисом.",
          ne: "म कार्यालय नजिकैको ठाउँमा बस्न चाहन्छु।",
          si: "කාර්යාලයට ළඟ තැනක ජීවත් වෙන්න ඕන.",
          my: "ရုံးနှင့်နီးတဲ့နေရာမှာ နေချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "いいですね。あたらしいアパートはもうきめましたか。",
        reading: "Ii desu ne. Atarashii apaato wa mou kimemashita ka.",
        id: {
          id: "Bagus ya. Apartemen barunya sudah ditentukan?",
          en: "That's good. Have you decided on your new apartment?",
          ja: "いいですね。新しいアパートはもう決まりましたか。",
          zh: "太好了。新公寓定下来了吗？",
          ko: "좋네요. 새 아파트는 정해졌어요?",
          vi: "Tốt quá. Đã chọn được căn hộ mới chưa?",
          ru: "Отлично. Новую квартиру уже выбрали?",
          ne: "राम्रो छ। नयाँ अपार्टमेन्ट तय भयो?",
          si: "හොඳයි. අලුත් මහල් නිවස තීරණය කළාද?",
          my: "ကောင်းတယ်နော်။ တိုက်ခန်းသစ် ရွေးပြီးပြီလား။",
        },
      },
      {
        speaker: "A",
        jp: "はい、えきからあるいてごふんのところにきめました。",
        reading: "Hai, eki kara aruite go-fun no tokoro ni kimemashita.",
        id: {
          id: "Ya, saya pilih yang jaraknya 5 menit jalan kaki dari stasiun.",
          en: "Yes, I chose one that's a 5-minute walk from the station.",
          ja: "はい、駅から徒歩5分のところを選びました。",
          zh: "是的，我选了一个离车站步行5分钟的地方。",
          ko: "네, 역에서 도보 5분 거리인 곳을 선택했어요.",
          vi: "Vâng, tôi đã chọn nơi cách ga 5 phút đi bộ.",
          ru: "Да, я выбрал место в 5 минутах ходьбы от станции.",
          ne: "हो, मैले स्टेसनबाट ५ मिनेट हिँडेर पुग्ने ठाउँ छानें।",
          si: "ඔව්, මම ස්ටේෂමෙන් විනාඩි 5ක ඇවිදින දුරක තියෙන එක තෝරාගත්තා.",
          my: "ဟုတ်ကဲ့၊ ဘူတာရုံမှ ၅ မိနစ်လမ်းလျှောက်ရာနေရာကို ရွေးချယ်ခဲ့ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Pesan Makanan Online",
      en: "Ordering Food Online",
      ja: "オンラインで食事を注文",
      zh: "网上订餐",
      ko: "온라인으로 음식 주문하기",
      vi: "Đặt đồ ăn trực tuyến",
      ru: "Заказ еды онлайн",
      ne: "अनलाइन खाना अर्डर गर्ने",
      si: "අන්තර්ජාලයෙන් ආහාර ඇණවුම් කිරීම",
      my: "အွန်လိုင်းမှ အစားအစာမှာယူခြင်း",
    },
    level: "N4",
    cat: {
      id: "Makanan",
      en: "Food",
      ja: "食べ物",
      zh: "美食",
      ko: "음식",
      vi: "Ẩm thực",
      ru: "Еда",
      ne: "खाना",
      si: "ආහාර",
      my: "အစားအစာ",
    },
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "おひるごはん、なにかちゅうもんしませんか。",
        reading: "Ohirugohan, nanika chuumon shimasen ka.",
        id: {
          id: "Untuk makan siang, mau pesan sesuatu?",
          en: "Do you want to order something for lunch?",
          ja: "お昼、何か注文する？",
          zh: "午饭要不要点点什么？",
          ko: "점심에 뭐 주문할까?",
          vi: "Bữa trưa có muốn đặt gì không?",
          ru: "На обед что-нибудь закажем?",
          ne: "दिउँसोको खानाका लागि केही अर्डर गर्ने हो?",
          si: "දවල් කෑමට මොනවා හරි ඇණවුම් කරනවද?",
          my: "နေ့လယ်စာအတွက် တစ်ခုခုမှာမလား။",
        },
      },
      {
        speaker: "B",
        jp: "いいですね。なにがおすすめですか。",
        reading: "Ii desu ne. Nani ga osusume desu ka.",
        id: {
          id: "Boleh. Apa yang direkomendasikan?",
          en: "Sure. What would you recommend?",
          ja: "いいですよ。おすすめは何ですか。",
          zh: "好的。有什么推荐的吗？",
          ko: "좋아요. 추천 메뉴가 뭔가요?",
          vi: "Được. Có gì được giới thiệu không?",
          ru: "Хорошо. Что порекомендуете?",
          ne: "हुन्छ। के सिफारिस गर्नुहुन्छ?",
          si: "හොඳයි. නිර්දේශ කරන්නේ මොකක්ද?",
          my: "ရပါတယ်။ ဘာကို အကြံပြုပါသလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "このアプリのラーメンがおいしいとひょうばんです。",
        reading: "Kono apuri no raamen ga oishii to hyouban desu.",
        id: {
          id: "Ramen di aplikasi ini katanya enak.",
          en: "They say the ramen on this app is delicious.",
          ja: "このアプリのラーメン、おいしいらしいよ。",
          zh: "听说这个App上的拉面很好吃。",
          ko: "이 앱에 나오는 라멘 맛있대.",
          vi: "Nghe nói ramen trên ứng dụng này ngon lắm.",
          ru: "Говорят, рамен в этом приложении вкусный.",
          ne: "यो एपमा रहेको रामेन मीठो छ भन्छन्।",
          si: "මේ ඇප් එකේ රාමන් රසයි කියලා අහන්නේ.",
          my: "ဒီအက်ပ်ထဲက ရာမင်ဆိုတာ အရသာရှိတယ်လို့ ကြားရတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "じゃあ、それにしましょう。とどくまでどれくらいかかりますか。",
        reading:
          "Jaa, sore ni shimashou. Todoku made dore kurai kakarimasu ka.",
        id: {
          id: "Kalau begitu, ambil itu saja. Sampai diantar kira-kira berapa lama?",
          en: "In that case, I'll take that one. About how long until it's delivered?",
          ja: "では、それにします。届くまでどのくらいかかりますか。",
          zh: "那就要这个吧，大概多久能送到？",
          ko: "그럼 그걸로 할게요. 배송까지 얼마나 걸리나요?",
          vi: "Vậy thì tôi lấy cái đó. Giao hàng mất khoảng bao lâu?",
          ru: "Тогда я возьму это. Сколько примерно займёт доставка?",
          ne: "त्यसो भए, त्यही लिन्छु। पुर्‍याउन कति समय लाग्छ?",
          si: "එහෙනම්, ඒක ගන්නම්. ගෙනාවට කොපමණ වෙලාවක් යනවද?",
          my: "ဒါဆို အဲဒါကိုပဲယူမယ်။ ပို့ပေးဖို့ ဘယ်လောက်ကြာမလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "たぶんさんじゅっぷんぐらいだとおもいます。",
        reading: "Tabun sanjuppun gurai da to omoimasu.",
        id: {
          id: "Mungkin kira-kira 30 menit.",
          en: "Probably around 30 minutes.",
          ja: "おそらく30分ほどです。",
          zh: "大概30分钟左右。",
          ko: "아마 30분 정도일 거예요.",
          vi: "Có lẽ khoảng 30 phút.",
          ru: "Возможно, около 30 минут.",
          ne: "सायद लगभग ३० मिनेट।",
          si: "සමහරවිට විනාඩි 30ක් විතර.",
          my: "ခန့်မှန်းခြေ မိနစ် ၃၀ လောက်ပါ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Kenalan dengan Tetangga Baru",
      en: "Meeting a New Neighbor",
      ja: "新しい隣人との挨拶",
      zh: "认识新邻居",
      ko: "새 이웃과 인사하기",
      vi: "Làm quen với hàng xóm mới",
      ru: "Знакомство с новым соседом",
      ne: "नयाँ छिमेकीसँग चिनजान",
      si: "අලුත් අසල්වැසියෙකු හඳුනාගැනීම",
      my: "အိမ်နီးချင်းသစ်နှင့်မိတ်ဆက်ခြင်း",
    },
    level: "N4",
    cat: {
      id: "Perkenalan",
      en: "Introductions",
      ja: "自己紹介",
      zh: "自我介绍",
      ko: "자기소개",
      vi: "Giới thiệu",
      ru: "Знакомство",
      ne: "परिचय",
      si: "හැඳින්වීම",
      my: "မိတ်ဆက်",
    },
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "こんにちは。きょう、おとなりにひっこしてきました。やまだです。",
        reading:
          "Konnichiwa. Kyou, otonari ni hikkoshite kimashita. Yamada desu.",
        id: {
          id: "Halo. Hari ini saya pindah ke sebelah. Saya Yamada.",
          en: "Hello. I moved in next door today. I'm Yamada.",
          ja: "こんにちは。本日隣に引っ越してきました、山田です。",
          zh: "您好，我今天搬到隔壁了，我叫山田。",
          ko: "안녕하세요. 오늘 옆집으로 이사왔습니다. 야마다입니다.",
          vi: "Xin chào. Hôm nay tôi dọn đến ở bên cạnh. Tôi là Yamada.",
          ru: "Здравствуйте. Сегодня я переехал по соседству. Меня зовут Ямада.",
          ne: "नमस्ते। आज म छिमेकमा सरेको हुँ। म यामादा हुँ।",
          si: "හෙලෝ. අද මම අසල්වැසි නිවසට මාරු වුණා. මම යමදා.",
          my: "မင်္ဂလာပါ။ ဒီနေ့ ဘေးနားကို ပြောင်းရွှေ့လာခဲ့ပါတယ်။ ကျွန်တော် ယမဒါပါ။",
        },
      },
      {
        speaker: "B",
        jp: "あ、はじめまして。となりのすずきです。よろしくおねがいします。",
        reading:
          "A, hajimemashite. Tonari no Suzuki desu. Yoroshiku onegaishimasu.",
        id: {
          id: "Oh, senang bertemu. Saya Suzuki, tetangga sebelah. Mohon bimbingannya.",
          en: "Oh, nice to meet you. I'm Suzuki, your neighbor. I look forward to knowing you.",
          ja: "はじめまして。お隣の鈴木です。よろしくお願いします。",
          zh: "初次见面，我是隔壁的铃木，请多多指教。",
          ko: "아, 반갑습니다. 옆집 스즈키입니다. 잘 부탁드려요.",
          vi: "Ồ, rất vui được gặp. Tôi là Suzuki, hàng xóm bên cạnh. Mong được chỉ dẫn.",
          ru: "О, приятно познакомиться. Я Судзуки, ваш сосед. Прошу вашего расположения.",
          ne: "ओहो, भेटेर खुसी लाग्यो। म सुजुकी, छेउको छिमेकी। मार्गदर्शनको लागि अनुरोध।",
          si: "ඕහො, හමුවුණාට සතුටුයි. මම සුසුකි, අසල්වැසියා. මඟපෙන්වීම ඉල්ලමි.",
          my: "ဪ၊ တွေ့ရတာဝမ်းသာပါတယ်။ ကျွန်တော် ဆူဇူကီး၊ ဘေးအိမ်နီးချင်းပါ။ လမ်းညွှန်ပေးပါရန် တောင်းဆိုပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "なにかこまったことがあったら、いってくださいね。",
        reading: "Nanika komatta koto ga attara, itte kudasai ne.",
        id: {
          id: "Kalau ada kesulitan apa pun, tolong beri tahu saya ya.",
          en: "If you have any difficulties at all, please let me know.",
          ja: "何か困ったことがあれば教えてくださいね。",
          zh: "有任何困难请告诉我。",
          ko: "어려운 일이 있으면 알려주세요.",
          vi: "Nếu có bất kỳ khó khăn nào, hãy cho tôi biết nhé.",
          ru: "Если возникнут трудности, пожалуйста, сообщите мне.",
          ne: "कुनै कठिनाइ भएमा मलाई बताउनुहोस्।",
          si: "කිසියම් අපහසුතාවයක් ඇත්නම්, කරුණාකර මට කියන්න.",
          my: "ခက်ခဲမှုတစ်ခုခုရှိရင် ကျေးဇူးပြု၍ ပြောပြပါ။",
        },
      },
      {
        speaker: "B",
        jp: "ありがとうございます。たすかります。",
        reading: "Arigatou gozaimasu. Tasukarimasu.",
        id: {
          id: "Terima kasih. Sangat membantu.",
          en: "Thank you. That's very helpful.",
          ja: "ありがとうございます。とても助かります。",
          zh: "谢谢，帮了大忙了。",
          ko: "감사합니다. 큰 도움이 됩니다.",
          vi: "Cảm ơn. Rất hữu ích.",
          ru: "Спасибо. Это очень помогло.",
          ne: "धन्यवाद। धेरै मद्दत भयो।",
          si: "ස්තුතියි. ගොඩක් උපකාරී වුණා.",
          my: "ကျေးဇူးတင်ပါတယ်။ အလွန်အထောက်အကူပြုပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "これからよろしくおねがいします。",
        reading: "Korekara yoroshiku onegaishimasu.",
        id: {
          id: "Mulai sekarang, mohon kerja samanya.",
          en: "I look forward to working with you from now on.",
          ja: "これからよろしくお願いします。",
          zh: "以后请多多合作。",
          ko: "앞으로 잘 부탁드립니다.",
          vi: "Từ giờ mong được hợp tác.",
          ru: "Отныне прошу вашего сотрудничества.",
          ne: "अबदेखि, सहकार्यको लागि अनुरोध।",
          si: "දැන් ඉඳන්, සහයෝගය ඉල්ලමි.",
          my: "အခုကစပြီး ပူးပေါင်းဆောင်ရွက်ပေးပါရန် တောင်းဆိုပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Telat Naik Pesawat",
      en: "Almost Missing a Flight",
      ja: "飛行機に乗り遅れそうになる",
      zh: "差点赶不上飞机",
      ko: "비행기를 놓칠 뻔하기",
      vi: "Suýt trễ chuyến bay",
      ru: "Чуть не опоздал на рейс",
      ne: "उडान छुट्ने अवस्था",
      si: "ගුවන් යානය මග හැරෙන අවස්ථාව",
      my: "လေယာဉ်နောက်ကျမည့်အခြေအနေ",
    },
    level: "N4",
    cat: {
      id: "Transportasi",
      en: "Transportation",
      ja: "交通",
      zh: "交通",
      ko: "교통",
      vi: "Giao thông",
      ru: "Транспорт",
      ne: "यातायात",
      si: "ප්‍රවාහනය",
      my: "သယ်ယူပို့ဆောင်ရေး",
    },
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "すみません、ひこうきのじかんにまにあいそうにないんです。",
        reading: "Sumimasen, hikouki no jikan ni maniaisou ni nain desu.",
        id: {
          id: "Permisi, sepertinya saya tidak akan sempat mengejar waktu pesawat.",
          en: "Excuse me, it seems I won't make it in time for my flight.",
          ja: "すみません、飛行機の時間に間に合わないかもしれません。",
          zh: "不好意思，我可能赶不上飞机时间了。",
          ko: "저기, 비행기 시간에 못 맞출 것 같아요.",
          vi: "Xin lỗi, có vẻ tôi sẽ không kịp giờ bay.",
          ru: "Извините, похоже, я не успею на свой рейс.",
          ne: "माफ गर्नुहोस्, मैले उडानको समय पुर्‍याउन नसक्ने जस्तो देखिन्छ।",
          si: "සමාවෙන්න, මට ගුවන් ගමන් වේලාවට එළඹෙන්න බැරි වේවි වගේ.",
          my: "တောင်းပန်ပါတယ်၊ လေယာဉ်အချိန်မီမှာမဟုတ်တော့ဘူးလို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "フライトはなんじですか。",
        reading: "Furaito wa nan-ji desu ka.",
        id: {
          id: "Penerbangannya jam berapa?",
          en: "What time is the flight?",
          ja: "フライトは何時ですか。",
          zh: "航班是几点？",
          ko: "비행기는 몇 시인가요?",
          vi: "Chuyến bay mấy giờ?",
          ru: "Во сколько рейс?",
          ne: "उडान कति बजे हो?",
          si: "ගුවන් ගමන කීයටද?",
          my: "လေယာဉ်က ဘယ်အချိန်ပါလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "じゅうごじはんです。",
        reading: "Juugo-ji-han desu.",
        id: {
          id: "Jam 15:30.",
          en: "3:30 PM.",
          ja: "15時30分です。",
          zh: "下午3点30分。",
          ko: "15시 30분입니다.",
          vi: "15 giờ 30 phút.",
          ru: "15:30.",
          ne: "दिउँसो ३:३० बजे।",
          si: "පස්වරු 3.30ට.",
          my: "၁၅:၃၀ နာရီ။",
        },
      },
      {
        speaker: "B",
        jp: "では、いそいでセキュリティをとおってください。",
        reading: "Dewa, isoide sekyuriti wo tootte kudasai.",
        id: {
          id: "Kalau begitu, segera lewati pemeriksaan keamanan.",
          en: "In that case, please go through security right away.",
          ja: "それでは、すぐに保安検査場をお通りください。",
          zh: "那么请尽快通过安检。",
          ko: "그럼 바로 보안 검색대를 통과해주세요.",
          vi: "Vậy thì, xin hãy đi qua kiểm tra an ninh ngay.",
          ru: "В таком случае, пожалуйста, скорее пройдите досмотр безопасности.",
          ne: "त्यसो भए, तुरुन्तै सुरक्षा जाँच पार गर्नुहोस्।",
          si: "එහෙනම්, ඉක්මනින් ආරක්ෂක පරීක්ෂණය හරහා යන්න.",
          my: "ဒါဆို လုံခြုံရေးစစ်ဆေးရေးကို အမြန်ဖြတ်ကျော်ပါ။",
        },
      },
      {
        speaker: "A",
        jp: "わかりました。ありがとうございます。",
        reading: "Wakarimashita. Arigatou gozaimasu.",
        id: {
          id: "Mengerti. Terima kasih.",
          en: "Understood. Thank you.",
          ja: "承知しました。ありがとうございます。",
          zh: "明白了，谢谢。",
          ko: "알겠습니다. 감사합니다.",
          vi: "Hiểu rồi. Cảm ơn.",
          ru: "Понятно. Спасибо.",
          ne: "बुझें। धन्यवाद।",
          si: "තේරුණා. ස්තුතියි.",
          my: "နားလည်ပါပြီ။ ကျေးဇူးတင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Lapor ke Atasan",
      en: "Reporting to a Supervisor",
      ja: "上司への報告",
      zh: "向上司汇报",
      ko: "상사에게 보고하기",
      vi: "Báo cáo với cấp trên",
      ru: "Доклад начальнику",
      ne: "माथिल्लो अधिकारीलाई रिपोर्ट गर्ने",
      si: "ප්‍රධානියාට වාර්තා කිරීම",
      my: "အထက်လူကြီးထံ အစီရင်ခံခြင်း",
    },
    level: "N4",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "ぶちょう、いまよろしいですか。きのうのかいぎのほうこくをしたいんですが。",
        reading:
          "Buchou, ima yoroshii desu ka. Kinou no kaigi no houkoku wo shitain desu ga.",
        id: {
          id: "Pak Kepala, apakah sekarang bisa? Saya ingin melaporkan rapat kemarin.",
          en: "Sir, do you have a moment? I'd like to report on yesterday's meeting.",
          ja: "課長、今よろしいですか。昨日の会議について報告したいのですが。",
          zh: "科长，现在方便吗？我想汇报一下昨天的会议。",
          ko: "과장님, 지금 시간 괜찮으세요? 어제 회의에 대해 보고드리고 싶어서요.",
          vi: "Trưởng phòng, bây giờ có được không ạ? Tôi muốn báo cáo về cuộc họp hôm qua.",
          ru: "Господин начальник, сейчас удобно? Я хотел бы доложить о вчерашнем совещании.",
          ne: "प्रमुखज्यू, अहिले सम्भव छ? म हिजोको बैठकबारे रिपोर्ट गर्न चाहन्छु।",
          si: "ප්‍රධානි, දැන් පුළුවන්ද? ඊයේ රැස්වීම ගැන වාර්තා කරන්න ඕන.",
          my: "ဌာနမှူးရှင့်၊ အခုအချိန်ကောင်းပါသလား။ မနေ့ကအစည်းအဝေးအကြောင်း အစီရင်ခံလိုပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "はい、どうぞ。",
        reading: "Hai, douzo.",
        id: {
          id: "Ya, silakan.",
          en: "Yes, please go ahead.",
          ja: "はい、どうぞ。",
          zh: "好的，请。",
          ko: "네, 그러세요.",
          vi: "Vâng, mời anh/chị.",
          ru: "Да, пожалуйста.",
          ne: "हो, हजुर।",
          si: "ඔව්, කරුණාකර.",
          my: "ဟုတ်ကဲ့၊ ပါလျက်ပါ။",
        },
      },
      {
        speaker: "A",
        jp: "おきゃくさまから、しんせいひんについてよいへんじをいただきました。",
        reading:
          "Okyakusama kara, shinseihin ni tsuite yoi henji wo itadakimashita.",
        id: {
          id: "Dari pelanggan, kami mendapat respons baik mengenai produk baru.",
          en: "We've been getting good feedback from customers about the new product.",
          ja: "お客様から新商品について良い反応をいただいています。",
          zh: "我们收到了顾客对新产品的良好反馈。",
          ko: "고객분들로부터 신제품에 대해 좋은 반응을 얻고 있습니다.",
          vi: "Chúng tôi nhận được phản hồi tốt từ khách hàng về sản phẩm mới.",
          ru: "От клиентов мы получаем хорошие отзывы о новом продукте.",
          ne: "ग्राहकहरूबाट हामीले नयाँ उत्पादनबारे राम्रो प्रतिक्रिया पाइरहेका छौं।",
          si: "පාරිභෝගිකයන්ගෙන් අලුත් නිෂ්පාදනය ගැන හොඳ ප්‍රතිචාර ලැබෙනවා.",
          my: "ဖောက်သည်များထံမှ ကုန်ပစ္စည်းသစ်နှင့်ပတ်သက်၍ ကောင်းသောတုန့်ပြန်မှုများရရှိနေပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "それはよかったですね。つぎのステップはなんですか。",
        reading: "Sore wa yokatta desu ne. Tsugi no suteppu wa nan desu ka.",
        id: {
          id: "Bagus sekali ya. Apa langkah selanjutnya?",
          en: "That's great. What's the next step?",
          ja: "素晴らしいですね。次のステップは何ですか。",
          zh: "太好了。下一步是什么？",
          ko: "정말 잘됐네요. 다음 단계는 뭔가요?",
          vi: "Tuyệt quá. Bước tiếp theo là gì?",
          ru: "Отлично. Какой следующий шаг?",
          ne: "धेरै राम्रो। अर्को चरण के हो?",
          si: "ඉතාම හොඳයි. ඊළඟ පියවර මොකක්ද?",
          my: "အရမ်းကောင်းတယ်နော်။ နောက်လုပ်ရမှာကဘာလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "らいしゅう、けんとうかいぎをよていしています。",
        reading: "Raishuu, kentou kaigi wo yotei shite imasu.",
        id: {
          id: "Minggu depan, kami berencana mengadakan rapat tinjauan.",
          en: "Next week, we're planning to hold a review meeting.",
          ja: "来週、振り返りの会議を開催する予定です。",
          zh: "下周我们计划召开总结会议。",
          ko: "다음 주에 리뷰 회의를 개최할 예정입니다.",
          vi: "Tuần sau, chúng tôi dự định tổ chức cuộc họp đánh giá lại.",
          ru: "На следующей неделе мы планируем провести совещание по итогам.",
          ne: "अर्को हप्ता, हामी समीक्षा बैठक गर्ने योजना बनाइरहेका छौं।",
          si: "ලබන සතියේ, අපි සමාලෝචන රැස්වීමක් පැවැත්වීමට සැලසුම් කරනවා.",
          my: "လာမည့်အပတ်တွင် ပြန်လည်သုံးသပ်ရေးအစည်းအဝေးကို ကျင်းပရန်စီစဉ်ထားပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Minta Cuti",
      en: "Requesting Time Off",
      ja: "休暇を申請する",
      zh: "请假",
      ko: "휴가 신청하기",
      vi: "Xin nghỉ phép",
      ru: "Запрос отпуска",
      ne: "बिदा माग्ने",
      si: "නිවාඩුවක් ඉල්ලීම",
      my: "အားလပ်ရက်တောင်းခံခြင်း",
    },
    level: "N4",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "すみません、らいしゅうのきんようび、やすみをとりたいんですが。",
        reading: "Sumimasen, raishuu no kinyoubi, yasumi wo toritain desu ga.",
        id: {
          id: "Permisi, Jumat minggu depan, saya ingin mengambil cuti.",
          en: "Excuse me, I'd like to take a day off next Friday.",
          ja: "すみません、来週の金曜日に休みをいただきたいのですが。",
          zh: "不好意思，下周五我想请假。",
          ko: "저기, 다음 주 금요일에 휴가를 쓰고 싶습니다.",
          vi: "Xin lỗi, thứ Sáu tuần sau tôi muốn xin nghỉ phép.",
          ru: "Извините, в пятницу на следующей неделе я хотел бы взять отгул.",
          ne: "माफ गर्नुहोस्, अर्को हप्ता शुक्रबार, म बिदा लिन चाहन्छु।",
          si: "සමාවෙන්න, ලබන සිකුරාදා, මට නිවාඩුවක් ගන්න ඕන.",
          my: "တောင်းပန်ပါတယ်၊ လာမည့်သောကြာနေ့တွင် အားလပ်ရက်ယူချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "どうしたんですか。",
        reading: "Dou shitan desu ka.",
        id: {
          id: "Ada apa?",
          en: "What's wrong?",
          ja: "どうしたの？",
          zh: "怎么了？",
          ko: "무슨 일이야?",
          vi: "Có chuyện gì vậy?",
          ru: "Что случилось?",
          ne: "के भयो?",
          si: "මොකද වුණේ?",
          my: "ဘာဖြစ်လဲ။",
        },
      },
      {
        speaker: "A",
        jp: "かぞくのようじがあるんです。",
        reading: "Kazoku no youji ga arun desu.",
        id: {
          id: "Ada keperluan keluarga.",
          en: "I have a family matter to attend to.",
          ja: "家庭の事情があります。",
          zh: "有家事要处理。",
          ko: "집안일이 있어서요.",
          vi: "Tôi có việc gia đình.",
          ru: "У меня семейные дела.",
          ne: "पारिवारिक काम छ।",
          si: "පවුලේ කාරණාවක් තියෙනවා.",
          my: "မိသားစုကိစ္စရှိလို့ပါ။",
        },
      },
      {
        speaker: "B",
        jp: "わかりました。もんだいないですよ。",
        reading: "Wakarimashita. Mondai nai desu yo.",
        id: {
          id: "Mengerti. Tidak masalah.",
          en: "Understood. No problem.",
          ja: "わかりました。問題ありません。",
          zh: "明白了，没问题。",
          ko: "알겠습니다. 문제없어요.",
          vi: "Hiểu rồi. Không sao.",
          ru: "Понятно. Без проблем.",
          ne: "बुझें। कुनै समस्या छैन।",
          si: "තේරුණා. කමක් නෑ.",
          my: "နားလည်ပါပြီ။ ပြဿနာမရှိပါဘူး။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。たすかります。",
        reading: "Arigatou gozaimasu. Tasukarimasu.",
        id: {
          id: "Terima kasih. Sangat membantu.",
          en: "Thank you. That's very helpful.",
          ja: "ありがとうございます。とても助かります。",
          zh: "谢谢，帮了大忙了。",
          ko: "감사합니다. 큰 도움이 됩니다.",
          vi: "Cảm ơn. Rất hữu ích.",
          ru: "Спасибо. Это очень помогло.",
          ne: "धन्यवाद। धेरै मद्दत भयो।",
          si: "ස්තුතියි. ගොඩක් උපකාරී වුණා.",
          my: "ကျေးဇူးတင်ပါတယ်။ အလွန်အထောက်အကူပြုပါတယ်။",
        },
      },
    ],
  },
  // ===== N3 new =====
  {
    title: {
      id: "Membahas Kebiasaan Sehat",
      en: "Discussing Healthy Habits",
      ja: "健康習慣について話す",
      zh: "讨论健康习惯",
      ko: "건강한 습관에 대해 이야기하기",
      vi: "Bàn về thói quen lành mạnh",
      ru: "Обсуждение здоровых привычек",
      ne: "स्वस्थ बानीबारे छलफल",
      si: "සෞඛ්‍ය සම්පන්න පුරුදු ගැන සාකච්ඡාව",
      my: "ကျန်းမာရေးအလေ့အကျင့်များအကြောင်း ဆွေးနွေးခြင်း",
    },
    level: "N3",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、けんこうのために、はやおきをはじめたんです。",
        reading: "Saikin, kenkou no tame ni, hayaoki wo hajimetan desu.",
        id: {
          id: "Belakangan ini, demi kesehatan, saya mulai bangun pagi.",
          en: "Lately, for the sake of my health, I've started waking up early.",
          ja: "最近、健康のために早起きを始めました。",
          zh: "最近为了健康，我开始早起了。",
          ko: "요즘 건강을 위해 일찍 일어나기 시작했어요.",
          vi: "Gần đây, vì sức khỏe, tôi bắt đầu dậy sớm.",
          ru: "В последнее время ради здоровья я начал рано вставать.",
          ne: "हिजोआज स्वास्थ्यका लागि बिहान उठ्न थालेको छु।",
          si: "මෑතකදී, සෞඛ්‍යය වෙනුවෙන් මම උදේට අවදි වෙන්න පටන් ගත්තා.",
          my: "မကြာသေးမီက ကျန်းမာရေးအတွက် စောစောနိုးဖို့ စတင်ခဲ့ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "いいですね。なにかかわったことがありますか。",
        reading: "Ii desu ne. Nanika kawatta koto ga arimasu ka.",
        id: {
          id: "Bagus ya. Ada perubahan yang dirasakan?",
          en: "That's good. Have you noticed any changes?",
          ja: "いいですね。何か変化を感じますか。",
          zh: "很好。有感觉到什么变化吗？",
          ko: "좋네요. 느껴지는 변화가 있나요?",
          vi: "Tốt quá. Có cảm nhận được thay đổi gì không?",
          ru: "Хорошо. Заметили какие-то изменения?",
          ne: "राम्रो छ। केही परिवर्तन महसुस भयो?",
          si: "හොඳයි. දැනෙන වෙනසක් තියෙනවද?",
          my: "ကောင်းတယ်နော်။ ပြောင်းလဲမှုတစ်ခုခု ခံစားရလား။",
        },
      },
      {
        speaker: "A",
        jp: "あさごはんをちゃんとたべるようになって、ちょうしがいいです。",
        reading: "Asagohan wo chanto taberu you ni natte, choushi ga ii desu.",
        id: {
          id: "Saya jadi makan sarapan dengan benar, dan kondisi badan jadi bagus.",
          en: "I've started eating breakfast properly, and my physical condition has improved.",
          ja: "朝食をきちんと食べるようになり、体調も良くなりました。",
          zh: "我开始好好吃早饭，身体状态也变好了。",
          ko: "아침을 제대로 먹게 되었고, 몸 상태도 좋아졌어요.",
          vi: "Tôi đã ăn sáng đầy đủ, và thể trạng cũng tốt lên.",
          ru: "Я стал правильно завтракать, и самочувствие улучшилось.",
          ne: "म राम्ररी बिहानको खाना खान थालें, र शरीरको अवस्था पनि राम्रो भयो।",
          si: "මම හරියට උදේ ආහාරය ගන්න පටන් ගත්තා, සහ සෞඛ්‍ය තත්ත්වයත් හොඳ වුණා.",
          my: "မနက်စာကို မှန်မှန်စားလာပြီး၊ ကျန်းမာရေးလည်း ပိုကောင်းလာပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "わたしもみならわなくちゃ。なんじにおきているんですか。",
        reading: "Watashi mo minarawanakucha. Nan-ji ni okite irun desu ka.",
        id: {
          id: "Saya juga harus ikut contoh. Kamu bangun jam berapa?",
          en: "I should follow your example too. What time do you wake up?",
          ja: "私も見習わなきゃ。何時に起きるの？",
          zh: "我也得向你学习。你几点起床？",
          ko: "저도 본받아야겠어요. 몇 시에 일어나세요?",
          vi: "Tôi cũng phải học theo mới được. Bạn dậy mấy giờ?",
          ru: "Мне тоже нужно брать пример. Во сколько ты встаёшь?",
          ne: "मैले पनि उदाहरण पछ्याउनुपर्छ। तिमी कति बजे उठ्छौ?",
          si: "මමත් ආදර්ශය අනුගමනය කරන්න ඕන. ඔයා කීයටද අවදි වෙන්නේ?",
          my: "ကျွန်တော်လည်း အတုယူရပါမယ်။ မင်း ဘယ်အချိန်နိုးလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "ろくじごろにおきて、さんぽしてからしごとにいきます。",
        reading: "Roku-ji-goro ni okite, sanpo shite kara shigoto ni ikimasu.",
        id: {
          id: "Bangun kira-kira jam 6, jalan-jalan dulu baru pergi kerja.",
          en: "I wake up around 6, go for a walk, and then head to work.",
          ja: "6時ごろ起きて、散歩してから仕事に行きます。",
          zh: "大约6点起床，先散步再去上班。",
          ko: "6시쯤 일어나서 산책을 하고 나서 출근해요.",
          vi: "Tôi dậy khoảng 6 giờ, đi dạo một chút rồi mới đi làm.",
          ru: "Просыпаюсь около 6, сначала гуляю, потом иду на работу.",
          ne: "लगभग ६ बजे उठ्छु, हिँड्डुल गरेपछि मात्र काममा जान्छु।",
          si: "හය පමණ වන විට අවදි වෙනවා, පළමුව ඇවිදින්න ගිහින් පස්සේ රස්සාවට යනවා.",
          my: "၆ နာရီလောက် နိုးပြီး၊ လမ်းလျှောက်ပြီးမှ အလုပ်သွားပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Membuat Reservasi Restoran",
      en: "Making a Restaurant Reservation",
      ja: "レストランの予約",
      zh: "预订餐厅",
      ko: "레스토랑 예약하기",
      vi: "Đặt bàn nhà hàng",
      ru: "Бронирование столика в ресторане",
      ne: "रेस्टुरेन्ट आरक्षण गर्ने",
      si: "අවන්හලක වෙන්කිරීමක් කිරීම",
      my: "စားသောက်ဆိုင်ကြိုတင်မှာယူခြင်း",
    },
    level: "N3",
    cat: {
      id: "Makanan",
      en: "Food",
      ja: "食べ物",
      zh: "美食",
      ko: "음식",
      vi: "Ẩm thực",
      ru: "Еда",
      ne: "खाना",
      si: "ආහාර",
      my: "အစားအစာ",
    },
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "こんしゅうのきんようびに、よにんでよやくをおねがいしたいんですが。",
        reading:
          "Konshuu no kinyoubi ni, yo-nin de yoyaku wo onegai shitain desu ga.",
        id: {
          id: "Saya ingin reservasi untuk 4 orang pada Jumat minggu ini.",
          en: "I'd like to make a reservation for 4 people this Friday.",
          ja: "今週の金曜日に4名で予約したいのですが。",
          zh: "我想预订本周五4个人的位子。",
          ko: "이번 주 금요일 4명 예약하고 싶어요.",
          vi: "Tôi muốn đặt bàn cho 4 người vào thứ Sáu tuần này.",
          ru: "Я хочу забронировать столик на 4 человека в эту пятницу.",
          ne: "म यस हप्ता शुक्रबार ४ जनाको लागि आरक्षण गर्न चाहन्छु।",
          si: "මේ සිකුරාදා අය 4කට වෙන්කිරීමක් ඕන.",
          my: "ဒီအပတ် သောကြာနေ့ ၄ ယောက်စာ ကြိုတင်မှာယူချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "かしこまりました。おじかんはなんじごろがよろしいですか。",
        reading:
          "Kashikomarimashita. Ojikan wa nan-ji-goro ga yoroshii desu ka.",
        id: {
          id: "Baik. Jam berapa yang sesuai?",
          en: "Alright. What time works for you?",
          ja: "承知しました。何時がよろしいですか。",
          zh: "好的。几点方便呢？",
          ko: "알겠습니다. 몇 시가 괜찮으세요?",
          vi: "Vâng. Mấy giờ thì tiện cho anh/chị?",
          ru: "Хорошо. Во сколько вам удобно?",
          ne: "ठीक छ। कति बजे उपयुक्त होला?",
          si: "හරි. කීයට හොඳද?",
          my: "ကောင်းပါပြီ။ ဘယ်အချိန်သင့်ပါသလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "ごごしちじからおねがいします。アレルギーのあるひともいるので、つたえておきたいんですが。",
        reading:
          "Gogo shichi-ji kara onegai shimasu. Arerugii no aru hito mo iru node, tsutaete okitain desu ga.",
        id: {
          id: "Mulai jam 7 malam. Ada juga yang punya alergi, jadi saya ingin memberitahukannya.",
          en: "Starting at 7 PM. There are also some people with allergies, so I'd like to let you know about that.",
          ja: "夜7時からです。アレルギーのある方もいるので、お伝えしておきたいです。",
          zh: "从晚上7点开始。另外有人对某些食物过敏，我想提前告知一下。",
          ko: "저녁 7시부터입니다. 알레르기가 있는 분도 계셔서 미리 말씀드리고 싶어요.",
          vi: "Bắt đầu từ 7 giờ tối. Cũng có người bị dị ứng nên tôi muốn báo trước.",
          ru: "Начиная с 19:00. Есть также люди с аллергией, поэтому хочу предупредить об этом.",
          ne: "साँझ ७ बजेदेखि। एलर्जी भएका पनि हुनुहुन्छ, त्यसैले भन्न चाहन्छु।",
          si: "රාත්‍රී 7ට පටන් ගන්නවා. ආසාත්මිකතා තියෙන අයත් ඉන්නවා නිසා කියන්න ඕන.",
          my: "ညနေ ၇ နာရီကစပါမယ်။ ဓာတ်မတည့်သူတွေလည်းရှိလို့ ကြိုတင်အသိပေးလိုပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "もちろんです。どのようなアレルギーですか。",
        reading: "Mochiron desu. Donoyouna arerugii desu ka.",
        id: {
          id: "Tentu saja. Alergi seperti apa?",
          en: "Of course. What kind of allergy?",
          ja: "もちろんです。どのようなアレルギーですか。",
          zh: "当然可以，是什么样的过敏？",
          ko: "물론이죠. 어떤 알레르기인가요?",
          vi: "Tất nhiên rồi. Dị ứng loại nào ạ?",
          ru: "Конечно. Какая именно аллергия?",
          ne: "अवश्य। कस्तो एलर्जी हो?",
          si: "ඇත්තෙන්ම. මොන වගේ ආසාත්මිකතාවක්ද?",
          my: "မုချပါ။ ဘယ်လိုဓာတ်မတည့်မှုမျိုးလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "えびとピーナッツです。よろしくおねがいします。",
        reading: "Ebi to piinattsu desu. Yoroshiku onegaishimasu.",
        id: {
          id: "Udang dan kacang tanah. Mohon bantuannya.",
          en: "Shrimp and peanuts. Thank you for taking note.",
          ja: "エビとピーナッツです。よろしくお願いします。",
          zh: "虾和花生，拜托您了。",
          ko: "새우와 땅콩이요. 잘 부탁드립니다.",
          vi: "Tôm và đậu phộng. Mong được lưu ý giúp.",
          ru: "Креветки и арахис. Прошу учесть это.",
          ne: "झिंगे माछा र भुटेको बदाम। ध्यान दिनुहोस्।",
          si: "ඉස්සන් සහ රටකජු. සලකා බලන්න.",
          my: "ပုစွန်နှင့် မြေပဲ။ ဂရုစိုက်ပေးပါရန်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Wawancara Kerja",
      en: "Job Interview",
      ja: "就職面接",
      zh: "求职面试",
      ko: "취업 면접",
      vi: "Phỏng vấn xin việc",
      ru: "Собеседование на работу",
      ne: "जागिर अन्तर्वार्ता",
      si: "රැකියා සම්මුඛ පරීක්ෂණය",
      my: "အလုပ်အင်တာဗျူး",
    },
    level: "N3",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "では、じこしょうかいをおねがいします。",
        reading: "Dewa, jiko shoukai wo onegai shimasu.",
        id: {
          id: "Kalau begitu, mohon perkenalkan diri Anda.",
          en: "In that case, please introduce yourself.",
          ja: "それでは、自己紹介をお願いします。",
          zh: "那么，请做一下自我介绍。",
          ko: "그럼 자기소개를 부탁드립니다.",
          vi: "Vậy thì, xin hãy giới thiệu bản thân.",
          ru: "Тогда, пожалуйста, представьтесь.",
          ne: "त्यसो भए, कृपया आफ्नो परिचय दिनुहोस्।",
          si: "එහෙනම්, කරුණාකර ඔබ ගැන හඳුන්වා දෙන්න.",
          my: "ဒါဆို ကိုယ့်ကိုယ်ကို မိတ်ဆက်ပေးပါ။",
        },
      },
      {
        speaker: "B",
        jp: "はい。だいがくではけいざいをせんこうしていて、いまのかいしゃではえいぎょうをたんとうしています。",
        reading:
          "Hai. Daigaku de wa keizai wo senkou shite ite, ima no kaisha de wa eigyou wo tantou shite imasu.",
        id: {
          id: "Baik. Di universitas saya mengambil jurusan ekonomi, dan di perusahaan sekarang saya bertugas di bidang penjualan.",
          en: "Sure. I majored in economics at university, and at my current company I work in sales.",
          ja: "はい。大学では経済学を専攻し、今の会社では営業を担当しています。",
          zh: "好的。我大学读的是经济学专业，现在公司负责销售工作。",
          ko: "네. 대학에서는 경제학을 전공했고, 지금 회사에서는 영업을 담당하고 있습니다.",
          vi: "Vâng. Ở đại học tôi học chuyên ngành kinh tế, và ở công ty hiện tại tôi phụ trách mảng bán hàng.",
          ru: "Да. В университете я изучал экономику, а в нынешней компании занимаюсь продажами.",
          ne: "हो। विश्वविद्यालयमा मैले अर्थशास्त्र पढेको थिएँ, र अहिलेको कम्पनीमा बिक्री विभागमा काम गर्छु।",
          si: "ඔව්. විශ්වවිද්‍යාලයේ මම ආර්ථික විද්‍යාව හැදෑරුවා, දැන් සමාගමේ විකුණුම් අංශයේ වැඩ කරනවා.",
          my: "ဟုတ်ကဲ့။ တက္ကသိုလ်မှာ စီးပွားရေးဘာသာရပ်ကို လေ့လာခဲ့ပြီး၊ လက်ရှိကုမ္ပဏီမှာ အရောင်းဌာနမှာ တာဝန်ထမ်းဆောင်နေပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "なぜ、てんしょくをかんがえているんですか。",
        reading: "Naze, tenshoku wo kangaete irun desu ka.",
        id: {
          id: "Mengapa Anda mempertimbangkan untuk pindah kerja?",
          en: "Why are you considering changing jobs?",
          ja: "なぜ転職をお考えなのですか。",
          zh: "您为什么考虑换工作？",
          ko: "이직을 고려하시는 이유가 뭔가요?",
          vi: "Vì sao anh/chị cân nhắc chuyển việc?",
          ru: "Почему вы рассматриваете смену работы?",
          ne: "तपाईं किन जागिर परिवर्तन गर्ने विचार गर्दै हुनुहुन्छ?",
          si: "ඔබ රැකියාව මාරු කිරීම ගැන සලකා බලන්නේ ඇයි?",
          my: "အလုပ်ပြောင်းဖို့ ဘာကြောင့် စဉ်းစားနေတာလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "もっとせきにんのあるしごとにちょうせんしたいとおもったからです。",
        reading:
          "Motto sekinin no aru shigoto ni chousen shitai to omotta kara desu.",
        id: {
          id: "Karena saya ingin mencoba pekerjaan dengan tanggung jawab yang lebih besar.",
          en: "Because I want to try work with greater responsibility.",
          ja: "もっと責任のある仕事に挑戦したいからです。",
          zh: "因为我想挑战责任更大的工作。",
          ko: "더 큰 책임이 있는 일에 도전하고 싶어서요.",
          vi: "Vì tôi muốn thử sức với công việc có trách nhiệm lớn hơn.",
          ru: "Потому что я хочу попробовать себя в работе с большей ответственностью.",
          ne: "किनभने म ठूलो जिम्मेवारी भएको काम प्रयास गर्न चाहन्छु।",
          si: "ලොකු වගකීමක් තියෙන රැකියාවක් උත්සාහ කරන්න මට ඕන නිසා.",
          my: "ပိုကြီးမားတဲ့ တာဝန်ယူမှုရှိတဲ့ အလုပ်ကို စမ်းသပ်ကြည့်ချင်လို့ပါ။",
        },
      },
      {
        speaker: "A",
        jp: "わかりました。それでは、なにかしつもんはありますか。",
        reading: "Wakarimashita. Soredewa, nanika shitsumon wa arimasu ka.",
        id: {
          id: "Mengerti. Kalau begitu, apakah ada pertanyaan?",
          en: "Understood. In that case, are there any questions?",
          ja: "承知しました。それでは、何かご質問はありますか。",
          zh: "明白了，那么有什么问题吗？",
          ko: "알겠습니다. 그럼 질문 있으신가요?",
          vi: "Hiểu rồi. Vậy có câu hỏi gì không?",
          ru: "Понятно. Тогда есть ли вопросы?",
          ne: "बुझें। त्यसो भए, कुनै प्रश्न छ?",
          si: "තේරුණා. එහෙනම්, ප්‍රශ්නයක් තියෙනවද?",
          my: "နားလည်ပါပြီ။ ဒါဆို မေးခွန်းရှိပါသလား။",
        },
      },
    ],
  },
  {
    title: {
      id: "Bertemu Klien Baru",
      en: "Meeting a New Client",
      ja: "新しい取引先との面会",
      zh: "会见新客户",
      ko: "신규 고객과의 만남",
      vi: "Gặp khách hàng mới",
      ru: "Встреча с новым клиентом",
      ne: "नयाँ ग्राहकसँग भेट्ने",
      si: "නව සේවාදායකයකු හමුවීම",
      my: "ဖောက်သည်သစ်နှင့်တွေ့ဆုံခြင်း",
    },
    level: "N3",
    cat: {
      id: "Perkenalan",
      en: "Introductions",
      ja: "自己紹介",
      zh: "自我介绍",
      ko: "자기소개",
      vi: "Giới thiệu",
      ru: "Знакомство",
      ne: "परिचय",
      si: "හැඳින්වීම",
      my: "မိတ်ဆက်",
    },
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "はじめまして。やまだしょうじのたなかともうします。",
        reading: "Hajimemashite. Yamada shouji no Tanaka to moushimasu.",
        id: {
          id: "Senang bertemu Anda. Saya Tanaka dari Yamada Shoji.",
          en: "Nice to meet you. I'm Tanaka from Yamada Shoji.",
          ja: "はじめまして。山田商事の田中です。",
          zh: "很高兴认识您，我是山田商事的田中。",
          ko: "반갑습니다. 야마다상사의 다나카입니다.",
          vi: "Rất vui được gặp anh/chị. Tôi là Tanaka từ Yamada Shoji.",
          ru: "Приятно познакомиться. Я Танака из Ямада Сёдзи.",
          ne: "भेटेर खुसी लाग्यो। म यामादा शोजीको तानाका हुँ।",
          si: "හමුවීම සතුටක්. මම යමදා ෂෝජිගේ තනකා.",
          my: "တွေ့ရတာဝမ်းသာပါတယ်။ ကျွန်တော် ယမဒါရှိုဂျီက တနကာပါ။",
        },
      },
      {
        speaker: "B",
        jp: "はじめまして。エービーシーしゃのリーともうします。よろしくおねがいします。",
        reading:
          "Hajimemashite. Eebiishii-sha no Rii to moushimasu. Yoroshiku onegaishimasu.",
        id: {
          id: "Senang bertemu Anda. Saya Lee dari perusahaan ABC. Mohon bimbingannya.",
          en: "Nice to meet you. I'm Lee from ABC Company. I look forward to working with you.",
          ja: "はじめまして。ABC社のリーです。よろしくお願いします。",
          zh: "很高兴认识您，我是ABC公司的李，请多多指教。",
          ko: "반갑습니다. ABC사의 이입니다. 잘 부탁드립니다.",
          vi: "Rất vui được gặp anh/chị. Tôi là Lee từ công ty ABC. Mong được chỉ dẫn.",
          ru: "Приятно познакомиться. Я Ли из компании ABC. Прошу вашего расположения.",
          ne: "भेटेर खुसी लाग्यो। म ABC कम्पनीको ली हुँ। मार्गदर्शनको लागि अनुरोध।",
          si: "හමුවීම සතුටක්. මම ABC සමාගමේ ලී. මඟපෙන්වීම ඉල්ලමි.",
          my: "တွေ့ရတာဝမ်းသာပါတယ်။ ကျွန်တော် ABC ကုမ္ပဏီက လီပါ။ လမ်းညွှန်ပေးပါရန် တောင်းဆိုပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "きょうは、おじかんをいただき、ありがとうございます。",
        reading: "Kyou wa, ojikan wo itadaki, arigatou gozaimasu.",
        id: {
          id: "Terima kasih sudah menyediakan waktu hari ini.",
          en: "Thank you for taking the time today.",
          ja: "本日はお時間をいただきありがとうございます。",
          zh: "感谢您今天抽出时间。",
          ko: "오늘 시간 내주셔서 감사합니다.",
          vi: "Cảm ơn đã dành thời gian hôm nay.",
          ru: "Спасибо, что нашли время сегодня.",
          ne: "आज समय दिनुभएकोमा धन्यवाद।",
          si: "අද වේලාව ලබාදීම ගැන ස්තුතියි.",
          my: "ဒီနေ့အချိန်ပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "いえいえ、こちらこそ。さっそくですが、ごあいさつにきました。",
        reading: "Ieie, kochira koso. Sassoku desu ga, goaisatsu ni kimashita.",
        id: {
          id: "Tidak, sama-sama. Langsung saja, saya datang untuk memberi salam.",
          en: "No, not at all. Actually, I came by to say hello.",
          ja: "いえいえ。早速ですが、ご挨拶に伺いました。",
          zh: "不客气。那我就直说了，我是来打招呼的。",
          ko: "아니에요, 별말씀을요. 다름이 아니라 인사드리러 왔어요.",
          vi: "Không, có gì đâu. Tôi đến đây để chào hỏi thôi.",
          ru: "Нет, не за что. Собственно, я пришёл поздороваться.",
          ne: "होइन, केही होइन। सिधै भन्दा, म अभिवादन गर्न आएको हुँ।",
          si: "නෑ, කමක් නෑ. සෘජුවම කිව්වොත්, මම ආවේ සුබ පැතුම් කියන්න.",
          my: "မဟုတ်ပါဘူး၊ ရပါတယ်။ တိုက်ရိုက်ပြောရရင် နှုတ်ဆက်ဖို့ လာခဲ့တာပါ။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。これからながいおつきあいになればとおもっております。",
        reading:
          "Arigatou gozaimasu. Korekara nagai otsukiai ni nareba to omotte orimasu.",
        id: {
          id: "Terima kasih. Saya harap ke depannya bisa menjalin hubungan kerja sama yang lama.",
          en: "Thank you. I hope we can build a long-lasting partnership going forward.",
          ja: "ありがとうございます。今後、長いお付き合いができればと思います。",
          zh: "谢谢，希望今后能建立长久的合作关系。",
          ko: "감사합니다. 앞으로 오랫동안 협력 관계를 이어가고 싶습니다.",
          vi: "Cảm ơn. Tôi mong sau này có thể xây dựng mối quan hệ hợp tác lâu dài.",
          ru: "Спасибо. Надеюсь, в будущем мы сможем наладить долгосрочное сотрудничество.",
          ne: "धन्यवाद। भविष्यमा लामो सहकार्य सम्बन्ध बनाउन सकिन्छ भन्ने आशा गर्छु।",
          si: "ස්තුතියි. ඉදිරියේදී දිගුකාලීන සහයෝගිතා සම්බන්ධතාවක් ගොඩනගා ගන්න පුළුවන් වේවි කියලා බලාපොරොත්තු වෙනවා.",
          my: "ကျေးဇူးတင်ပါတယ်။ နောင်တွင် ရေရှည်ပူးပေါင်းဆောင်ရွက်မှုတည်ဆောက်နိုင်ပါစေလို့ မျှော်လင့်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Komplain Keterlambatan Bus",
      en: "Complaining About a Late Bus",
      ja: "バスの遅延のクレーム",
      zh: "投诉公交车误点",
      ko: "버스 지연 항의",
      vi: "Khiếu nại xe buýt trễ giờ",
      ru: "Жалоба на опоздание автобуса",
      ne: "बसको ढिलाइको उजुरी",
      si: "බස් ප්‍රමාදය ගැන පැමිණිල්ල",
      my: "ဘတ်စ်ကားနှောင့်နှေးမှု တိုင်ကြားခြင်း",
    },
    level: "N3",
    cat: {
      id: "Transportasi",
      en: "Transportation",
      ja: "交通",
      zh: "交通",
      ko: "교통",
      vi: "Giao thông",
      ru: "Транспорт",
      ne: "यातायात",
      si: "ප්‍රවාහනය",
      my: "သယ်ယူပို့ဆောင်ရေး",
    },
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "すみません、このバス、よていよりずいぶんおくれていますね。",
        reading: "Sumimasen, kono basu, yotei yori zuibun okurete imasu ne.",
        id: {
          id: "Permisi, bus ini terlambat cukup jauh dari jadwal ya.",
          en: "Excuse me, this bus is quite late compared to the schedule.",
          ja: "すみません、このバスは予定より随分遅れていますね。",
          zh: "请问，这辆公交车比时刻表晚了很多呢。",
          ko: "저기요, 이 버스 시간표보다 많이 늦네요.",
          vi: "Xin lỗi, xe buýt này trễ khá nhiều so với lịch trình nhỉ.",
          ru: "Извините, этот автобус довольно сильно опаздывает по расписанию.",
          ne: "माफ गर्नुहोस्, यो बस तालिकाभन्दा धेरै ढिलो छ है।",
          si: "සමාවෙන්න, මේ බස් එක කාලසටහනට වඩා හොඳටම ප්‍රමාදයි නේද.",
          my: "တောင်းပန်ပါတယ်၊ ဒီဘတ်စ်ကားက အချိန်ဇယားထက် တော်တော်နောက်ကျနေပါတယ်နော်။",
        },
      },
      {
        speaker: "B",
        jp: "そうですね。じこがあったらしいです。",
        reading: "Sou desu ne. Jiko ga atta rashii desu.",
        id: {
          id: "Iya. Sepertinya ada kecelakaan.",
          en: "Yes. It seems there was an accident.",
          ja: "はい。事故があったようです。",
          zh: "是的，好像发生了事故。",
          ko: "네. 사고가 있었던 것 같아요.",
          vi: "Vâng. Có vẻ như đã xảy ra tai nạn.",
          ru: "Да. Похоже, произошла авария.",
          ne: "हो। दुर्घटना भएको जस्तो देखिन्छ।",
          si: "ඔව්. අනතුරක් වුණා වගේ.",
          my: "ဟုတ်ကဲ့။ မတော်တဆမှုတစ်ခုရှိပုံရပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "つぎのよやくにまにあうかどうか、しんぱいです。",
        reading: "Tsugi no yoyaku ni maniau ka dou ka, shinpai desu.",
        id: {
          id: "Saya khawatir tidak sempat untuk reservasi selanjutnya.",
          en: "I'm worried I won't make it in time for my next reservation.",
          ja: "次の予約に間に合わないか心配です。",
          zh: "我担心赶不上下一个预约。",
          ko: "다음 예약 시간에 못 맞출까 걱정이에요.",
          vi: "Tôi lo là sẽ không kịp giờ đặt chỗ tiếp theo.",
          ru: "Я беспокоюсь, что не успею на следующую бронь.",
          ne: "मलाई अर्को आरक्षणको समयमा नपुग्ला भन्ने चिन्ता छ।",
          si: "ඊළඟ වෙන්කිරීමට වේලාවට එළඹෙන්නේ නැති වේවි කියලා මට කනස්සල්ලක් තියෙනවා.",
          my: "နောက်ကြိုတင်မှာယူမှုအတွက် အချိန်မမီမှာ စိုးရိမ်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "タクシーをつかったほうがいいかもしれません。",
        reading: "Takushii wo tsukatta hou ga ii kamo shiremasen.",
        id: {
          id: "Mungkin lebih baik pakai taksi.",
          en: "It might be better to take a taxi.",
          ja: "タクシーを使ったほうがいいかもしれません。",
          zh: "可能坐出租车比较好。",
          ko: "택시를 타는 게 나을지도 몰라요.",
          vi: "Có lẽ nên đi taxi thì tốt hơn.",
          ru: "Возможно, лучше воспользоваться такси.",
          ne: "सायद ट्याक्सी प्रयोग गर्नु राम्रो होला।",
          si: "ටැක්සියක් පාවිච්චි කිරීම වඩා හොඳ වෙයි විය හැක.",
          my: "တက္ကစီစီးတာ ပိုကောင်းနိုင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "そうします。ありがとうございます。",
        reading: "Sou shimasu. Arigatou gozaimasu.",
        id: {
          id: "Saya akan begitu. Terima kasih.",
          en: "I will do that. Thank you.",
          ja: "そうします。ありがとうございます。",
          zh: "我会那样做的，谢谢。",
          ko: "그렇게 할게요. 감사합니다.",
          vi: "Tôi sẽ làm vậy. Cảm ơn.",
          ru: "Так и сделаю. Спасибо.",
          ne: "म त्यसै गर्छु। धन्यवाद।",
          si: "මම ඒක කරන්නම්. ස්තුතියි.",
          my: "အဲဒီလိုပဲလုပ်ပါမယ်။ ကျေးဇူးတင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Negosiasi Harga di Pasar",
      en: "Negotiating Prices at the Market",
      ja: "市場での値段交渉",
      zh: "在市场上讨价还价",
      ko: "시장에서 가격 흥정하기",
      vi: "Trả giá ở chợ",
      ru: "Торг на рынке",
      ne: "बजारमा मूल्य मोलमोलाई",
      si: "වෙළඳපොළේ මිල ගණන් කතා කිරීම",
      my: "ဈေးတွင် ဈေးနှုန်းညှိနှိုင်းခြင်း",
    },
    level: "N3",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "すみません、これ、ちょっとたかいとおもうんですが、もうすこしやすくなりませんか。",
        reading:
          "Sumimasen, kore, chotto takai to omoun desu ga, mou sukoshi yasuku narimasen ka.",
        id: {
          id: "Permisi, ini menurut saya agak mahal, bisakah lebih murah sedikit lagi?",
          en: "Excuse me, I think this is a bit expensive — could it be a little cheaper?",
          ja: "すみません、これは少し高いと思うのですが、もう少し安くなりませんか。",
          zh: "不好意思，我觉得这个有点贵，能不能再便宜一点？",
          ko: "저기, 이거 좀 비싼 것 같은데 조금만 더 싸게 안 될까요?",
          vi: "Xin lỗi, tôi thấy cái này hơi đắt, có thể rẻ hơn một chút không?",
          ru: "Извините, мне кажется, это немного дорого, можно чуть подешевле?",
          ne: "माफ गर्नुहोस्, मलाई यो अलि महँगो लाग्छ, अलि सस्तो हुन सक्छ?",
          si: "සමාවෙන්න, මට මේක ටිකක් මිල අධිකයි කියලා හිතෙනවා, ටිකක් ලාභ කරන්න පුළුවන්ද?",
          my: "တောင်းပန်ပါတယ်၊ ဒါက ခေတ္တဈေးကြီးတယ်လို့ ထင်ပါတယ်၊ နည်းနည်းလျှော့ပေးနိုင်မလား။",
        },
      },
      {
        speaker: "B",
        jp: "うーん、では、すこしだけわりびきしますよ。",
        reading: "Uun, dewa, sukoshi dake waribiki shimasu yo.",
        id: {
          id: "Hmm, baiklah, saya beri diskon sedikit.",
          en: "Hmm, alright, I'll give you a small discount.",
          ja: "うーん、わかりました、少し値引きしますね。",
          zh: "嗯，好吧，我给您打点折扣。",
          ko: "음, 알겠어요, 조금 깎아드릴게요.",
          vi: "Ừm, được rồi, tôi giảm giá một chút.",
          ru: "Хм, хорошо, сделаю небольшую скидку.",
          ne: "हुम्, ठीक छ, म अलिकति छुट दिन्छु।",
          si: "හම්, හරි, මම ටිකක් වට්ටමක් දෙන්නම්.",
          my: "အင်း၊ ကောင်းပါပြီ၊ နည်းနည်းလျှော့ပေးပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。にこかったら、もっとやすくなりますか。",
        reading: "Arigatou gozaimasu. Niko kattara, motto yasuku narimasu ka.",
        id: {
          id: "Terima kasih. Kalau saya beli dua, apakah jadi lebih murah?",
          en: "Thank you. If I buy two, would it be cheaper?",
          ja: "ありがとうございます。2つ買ったら安くなりますか。",
          zh: "谢谢，如果我买两个的话会便宜一点吗？",
          ko: "감사합니다. 두 개 사면 더 싸지나요?",
          vi: "Cảm ơn. Nếu tôi mua hai cái thì có rẻ hơn không?",
          ru: "Спасибо. Если я куплю два, будет дешевле?",
          ne: "धन्यवाद। दुइटा किन्यो भने सस्तो हुन्छ?",
          si: "ස්තුතියි. මම දෙකක් ගත්තොත් ලාභද?",
          my: "ကျေးဇူးတင်ပါတယ်။ ၂ ခုဝယ်ရင် ပိုသက်သာမလား။",
        },
      },
      {
        speaker: "B",
        jp: "そうですね、にこなら、とくべつかかくにします。",
        reading: "Sou desu ne, niko nara, tokubetsu kakaku ni shimasu.",
        id: {
          id: "Begitu ya, kalau dua, saya beri harga khusus.",
          en: "I see — if you take two, I'll give you a special price.",
          ja: "そうですか、2つなら特別価格にしますよ。",
          zh: "这样啊，如果买两个的话，我给您特价。",
          ko: "그렇군요, 두 개 사시면 특별가로 드릴게요.",
          vi: "Vậy à, nếu lấy hai cái tôi sẽ cho giá đặc biệt.",
          ru: "Понятно, если возьмёте два, сделаю специальную цену.",
          ne: "त्यसो भए, दुइटा लिनुभयो भने विशेष मूल्य दिन्छु।",
          si: "එහෙමද, දෙකක් ගත්තොත් මම විශේෂ මිලක් දෙන්නම්.",
          my: "ဟုတ်လား၊ ၂ ခုယူရင် အထူးဈေးနှုန်းပေးပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "それでおねがいします。",
        reading: "Sore de onegai shimasu.",
        id: {
          id: "Tolong begitu saja.",
          en: "Please do that.",
          ja: "それでお願いします。",
          zh: "就那样吧，麻烦您了。",
          ko: "그렇게 부탁드려요.",
          vi: "Xin cứ làm như vậy.",
          ru: "Пожалуйста, сделайте так.",
          ne: "त्यसै गरिदिनुहोस्।",
          si: "කරුණාකර එහෙම කරන්න.",
          my: "ကျေးဇူးပြု၍ အဲဒီအတိုင်းလုပ်ပေးပါ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Komplain Barang Cacat",
      en: "Complaining About a Defective Item",
      ja: "不良品のクレーム",
      zh: "投诉不良品",
      ko: "불량품 항의",
      vi: "Khiếu nại hàng lỗi",
      ru: "Жалоба на бракованный товар",
      ne: "बिग्रेको सामानको उजुरी",
      si: "අඩුපාඩු සහිත භාණ්ඩයක් ගැන පැමිණිල්ල",
      my: "ချို့ယွင်းချက်ရှိပစ္စည်း တိုင်ကြားခြင်း",
    },
    level: "N3",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "すみません、きのうかったこのせいひん、つかってみたらこわれていたんです。",
        reading:
          "Sumimasen, kinou katta kono seihin, tsukatte mitara kowareteitan desu.",
        id: {
          id: "Permisi, produk yang saya beli kemarin, setelah dicoba ternyata rusak.",
          en: "Excuse me, the product I bought yesterday turned out to be broken when I tried it.",
          ja: "すみません、昨日買った商品ですが、試したら壊れていました。",
          zh: "不好意思，我昨天买的商品，试用后发现坏了。",
          ko: "저기, 어제 산 제품인데 써보니 고장 났더라고요.",
          vi: "Xin lỗi, sản phẩm tôi mua hôm qua, sau khi thử thì bị hỏng.",
          ru: "Извините, товар, который я купил вчера, оказался сломан, когда я его опробовал.",
          ne: "माफ गर्नुहोस्, हिजो किनेको सामान प्रयोग गर्दा बिग्रेको रहेछ।",
          si: "සමාවෙන්න, ඊයේ ගත්ත භාණ්ඩය පාවිච්චි කරලා බැලුවම බිඳී තිබුණා.",
          my: "တောင်းပန်ပါတယ်၊ မနေ့ကဝယ်ခဲ့တဲ့ ကုန်ပစ္စည်းက စမ်းသုံးကြည့်တော့ ပျက်နေတာတွေ့ရပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "もうしわけございません。かくにんさせていただきます。",
        reading: "Moushiwake gozaimasen. Kakunin sasete itadakimasu.",
        id: {
          id: "Saya minta maaf. Saya akan periksa dulu.",
          en: "I'm sorry. Let me check first.",
          ja: "申し訳ございません。まず確認いたします。",
          zh: "非常抱歉，我先确认一下。",
          ko: "죄송합니다. 먼저 확인해보겠습니다.",
          vi: "Tôi xin lỗi. Tôi sẽ kiểm tra trước đã.",
          ru: "Извините. Я сначала проверю.",
          ne: "माफ गर्नुहोस्। म पहिले जाँच गर्छु।",
          si: "සමාවෙන්න. මම මුලින්ම පරීක්ෂා කරන්නම්.",
          my: "တောင်းပန်ပါတယ်။ အရင်စစ်ဆေးကြည့်ပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "できれば、こうかんしてほしいです。",
        reading: "Dekireba, koukan shite hoshii desu.",
        id: {
          id: "Kalau bisa, saya ingin ditukar.",
          en: "If possible, I'd like to exchange it.",
          ja: "できれば交換したいのですが。",
          zh: "如果可以的话，我想换货。",
          ko: "가능하다면 교환하고 싶어요.",
          vi: "Nếu có thể, tôi muốn đổi hàng.",
          ru: "Если можно, я хотел бы обменять это.",
          ne: "सकिन्छ भने, म साट्न चाहन्छु।",
          si: "පුළුවන් නම්, මට හුවමාරු කරගන්න ඕන.",
          my: "ဖြစ်နိုင်ရင် လဲလှယ်ချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "かしこまりました。レシートとせいひんをおかしください。",
        reading: "Kashikomarimashita. Reshiito to seihin wo okashi kudasai.",
        id: {
          id: "Baik. Mohon serahkan struk dan produknya.",
          en: "Alright. Please hand over the receipt and the item.",
          ja: "承知しました。レシートと商品をお願いします。",
          zh: "好的，请出示收据和商品。",
          ko: "알겠습니다. 영수증과 제품을 주세요.",
          vi: "Vâng. Xin vui lòng đưa hóa đơn và sản phẩm.",
          ru: "Хорошо. Пожалуйста, передайте чек и товар.",
          ne: "ठीक छ। कृपया रसिद र सामान दिनुहोस्।",
          si: "හරි. කරුණාකර බිල්පත සහ භාණ්ඩය දෙන්න.",
          my: "ကောင်းပါပြီ။ ပြေစာနှင့်ကုန်ပစ္စည်းကို ပေးပါ။",
        },
      },
      {
        speaker: "A",
        jp: "はい、どうぞ。",
        reading: "Hai, douzo.",
        id: {
          id: "Ya, ini.",
          en: "Yes, here it is.",
          ja: "はい、これです。",
          zh: "是的，就是这个。",
          ko: "네, 여기요.",
          vi: "Vâng, đây ạ.",
          ru: "Да, вот.",
          ne: "हो, यो।",
          si: "ඔව්, මේක.",
          my: "ဟုတ်ကဲ့၊ ဒါပါ။",
        },
      },
    ],
  },
  // ===== N2 new =====
  {
    title: {
      id: "Berkenalan di Acara Networking",
      en: "Meeting People at a Networking Event",
      ja: "交流会での自己紹介",
      zh: "在社交活动上认识新朋友",
      ko: "네트워킹 행사에서 인사 나누기",
      vi: "Làm quen tại sự kiện kết nối",
      ru: "Знакомство на нетворкинг-мероприятии",
      ne: "नेटवर्किङ कार्यक्रममा चिनजान गर्ने",
      si: "ජාලකරණ අවස්ථාවක දී හඳුනාගැනීම",
      my: "ချိတ်ဆက်ရေးပွဲတွင် မိတ်ဆက်ခြင်း",
    },
    level: "N2",
    cat: {
      id: "Perkenalan",
      en: "Introductions",
      ja: "自己紹介",
      zh: "自我介绍",
      ko: "자기소개",
      vi: "Giới thiệu",
      ru: "Знакомство",
      ne: "परिचय",
      si: "හැඳින්වීම",
      my: "မိတ်ဆက်",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "はじめまして。おめにかかれてうれしいです。わたしは、アイティーぎょうかいでマーケティングをたんとうしております。",
        reading:
          "Hajimemashite. Ome ni kakarete ureshii desu. Watashi wa, ai-tii gyoukai de maaketingu wo tantou shite orimasu.",
        id: {
          id: "Senang bertemu Anda. Saya bertugas di bidang pemasaran di industri IT.",
          en: "Nice to meet you. I work in marketing in the IT industry.",
          ja: "はじめまして。IT業界でマーケティングを担当しています。",
          zh: "很高兴认识您，我在IT行业负责市场营销工作。",
          ko: "반갑습니다. IT업계에서 마케팅을 담당하고 있습니다.",
          vi: "Rất vui được gặp anh/chị. Tôi phụ trách mảng marketing trong ngành IT.",
          ru: "Приятно познакомиться. Я занимаюсь маркетингом в IT-индустрии.",
          ne: "भेटेर खुसी लाग्यो। म IT उद्योगमा मार्केटिङ विभागमा काम गर्छु।",
          si: "හමුවීම සතුටක්. මම IT කර්මාන්තයේ අලෙවිකරණ අංශයේ වැඩ කරනවා.",
          my: "တွေ့ရတာဝမ်းသာပါတယ်။ ကျွန်တော် IT လုပ်ငန်းတွင် ဈေးကွက်ရှာဖွေရေးဌာနမှာ တာဝန်ထမ်းဆောင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "はじめまして。わたしは、きんゆうぎょうかいでコンサルタントをしております。きょうのイベントには、なにかきっかけがあって、さんかされたんですか。",
        reading:
          "Hajimemashite. Watashi wa, kin'yuu gyoukai de konsarutanto wo shite orimasu. Kyou no ibento ni wa, nanika kikkake ga atte, sanka saretan desu ka.",
        id: {
          id: "Senang bertemu Anda. Saya bekerja sebagai konsultan di industri keuangan. Apakah ada alasan khusus Anda mengikuti acara hari ini?",
          en: "Nice to meet you. I work as a consultant in the finance industry. Is there a particular reason you came to today's event?",
          ja: "はじめまして。金融業界でコンサルタントをしています。本日のイベントに参加された理由は何かありますか。",
          zh: "很高兴认识您，我在金融行业做顾问工作。请问您今天参加这个活动有什么特别的原因吗？",
          ko: "반갑습니다. 저는 금융업계에서 컨설턴트로 일하고 있습니다. 오늘 행사에 참가하신 특별한 이유가 있으신가요?",
          vi: "Rất vui được gặp anh/chị. Tôi làm tư vấn viên trong ngành tài chính. Anh/chị có lý do đặc biệt nào khi tham gia sự kiện hôm nay không?",
          ru: "Приятно познакомиться. Я работаю консультантом в финансовой отрасли. Есть ли особая причина, по которой вы пришли на сегодняшнее мероприятие?",
          ne: "भेटेर खुसी लाग्यो। म वित्तीय उद्योगमा सल्लाहकारको रूपमा काम गर्छु। तपाईं आजको कार्यक्रममा सामेल हुनुको कुनै विशेष कारण छ?",
          si: "හමුවීම සතුටක්. මම මූල්‍ය කර්මාන්තයේ උපදේශකයෙකු ලෙස වැඩ කරනවා. අද අවස්ථාවට ඔබ සහභාගී වීමට විශේෂ හේතුවක් තියෙනවද?",
          my: "တွေ့ရတာဝမ်းသာပါတယ်။ ကျွန်တော် ဘဏ္ဍာရေးလုပ်ငန်းတွင် အတိုင်ပင်ခံအဖြစ်လုပ်ကိုင်နေပါတယ်။ ဒီနေ့ပွဲကို တက်ရောက်တဲ့ အထူးအကြောင်းရင်းတစ်ခုခုရှိပါသလား။",
        },
      },
      {
        speaker: "A",
        jp: "あたらしいビジネスチャンスをみつけたいとおもって、さんかしました。",
        reading:
          "Atarashii bijinesu chansu wo mitsuketai to omotte, sanka shimashita.",
        id: {
          id: "Saya ikut karena ingin menemukan peluang bisnis baru.",
          en: "I joined because I wanted to find new business opportunities.",
          ja: "新しいビジネスチャンスを見つけたくて参加しました。",
          zh: "我参加是因为想寻找新的商业机会。",
          ko: "새로운 비즈니스 기회를 찾고 싶어서 참가했어요.",
          vi: "Tôi tham gia vì muốn tìm cơ hội kinh doanh mới.",
          ru: "Я участвую, потому что хочу найти новые деловые возможности.",
          ne: "म नयाँ व्यापारिक अवसर खोज्न चाहेकाले सामेल भएको हुँ।",
          si: "අලුත් ව්‍යාපාරික අවස්ථා සොයාගන්න ඕන නිසා මම සම්බන්ධ වුණේ.",
          my: "စီးပွားရေးအခွင့်အလမ်းသစ်ရှာဖွေချင်လို့ ပါဝင်ခဲ့ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "それはすばらしいですね。なにかこまったことがあれば、いつでもごれんらくください。",
        reading:
          "Sore wa subarashii desu ne. Nanika komatta koto ga areba, itsudemo gorenraku kudasai.",
        id: {
          id: "Itu luar biasa. Kalau ada kesulitan apa pun, jangan ragu menghubungi saya kapan saja.",
          en: "That's great. If you have any difficulties at all, feel free to contact me anytime.",
          ja: "それは素晴らしいですね。何か困ったことがあれば、いつでもご連絡ください。",
          zh: "太棒了。如果有任何困难，请随时联系我。",
          ko: "정말 대단하네요. 어려운 일이 있으면 언제든 연락 주세요.",
          vi: "Tuyệt vời quá. Nếu có bất kỳ khó khăn nào, đừng ngần ngại liên hệ với tôi bất cứ lúc nào.",
          ru: "Это замечательно. Если возникнут какие-либо трудности, не стесняйтесь обращаться ко мне в любое время.",
          ne: "त्यो त उत्कृष्ट छ। कुनै पनि कठिनाइ भएमा जुनसुकै बेला मलाई सम्पर्क गर्न नहिचकिचाउनुहोस्।",
          si: "ඒක අති විශිෂ්ටයි. කිසියම් අපහසුතාවයක් ඇත්නම්, කවදා හෝ මාව සම්බන්ධ කරගන්න පසුබට වෙන්න එපා.",
          my: "အဲဒါ အံ့ဩစရာကောင်းတယ်။ ခက်ခဲမှုတစ်ခုခုရှိရင် ဘယ်အချိန်မဆို ဆက်သွယ်ဖို့ ဆိုင်းငံ့စရာမလိုပါဘူး။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。こちらこそ、よろしくおねがいいたします。",
        reading:
          "Arigatou gozaimasu. Kochira koso, yoroshiku onegai itashimasu.",
        id: {
          id: "Terima kasih. Saya juga mohon kerja samanya.",
          en: "Thank you. I look forward to working with you too.",
          ja: "ありがとうございます。こちらこそよろしくお願いします。",
          zh: "谢谢，也请您多多合作。",
          ko: "감사합니다. 저도 잘 부탁드립니다.",
          vi: "Cảm ơn. Tôi cũng mong được hợp tác.",
          ru: "Спасибо. Я тоже прошу вашего сотрудничества.",
          ne: "धन्यवाद। म पनि सहकार्यको लागि अनुरोध गर्छु।",
          si: "ස්තුතියි. මමත් සහයෝගය ඉල්ලමි.",
          my: "ကျေးဇူးတင်ပါတယ်။ ကျွန်တော်လည်း ပူးပေါင်းဆောင်ရွက်မှု တောင်းဆိုပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Memperkenalkan Anggota Tim Baru",
      en: "Introducing a New Team Member",
      ja: "新しいチームメンバーの紹介",
      zh: "介绍新团队成员",
      ko: "새 팀원 소개하기",
      vi: "Giới thiệu thành viên mới của nhóm",
      ru: "Представление нового члена команды",
      ne: "नयाँ टिम सदस्य परिचय गराउने",
      si: "නව කණ්ඩායම් සාමාජිකයෙකු හඳුන්වා දීම",
      my: "အဖွဲ့ဝင်သစ်ကို မိတ်ဆက်ခြင်း",
    },
    level: "N2",
    cat: {
      id: "Perkenalan",
      en: "Introductions",
      ja: "自己紹介",
      zh: "自我介绍",
      ko: "자기소개",
      vi: "Giới thiệu",
      ru: "Знакомство",
      ne: "परिचय",
      si: "හැඳින්වීම",
      my: "မိတ်ဆက်",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "みなさん、ちゅうもくしてください。きょうから、わたしたちのチームにくわわった、すずきさんをごしょうかいします。",
        reading:
          "Minasan, chuumoku shite kudasai. Kyou kara, watashitachi no chiimu ni kuwawatta, Suzuki-san wo goshoukai shimasu.",
        id: {
          id: "Semuanya, mohon perhatiannya. Hari ini, saya ingin memperkenalkan Suzuki yang baru bergabung dengan tim kita.",
          en: "Everyone, may I have your attention. Today, I'd like to introduce Suzuki, who has just joined our team.",
          ja: "皆さん、お知らせします。本日は新しくチームに加わった鈴木さんを紹介します。",
          zh: "大家请注意，今天我想介绍一下新加入我们团队的铃木。",
          ko: "여러분, 주목해주세요. 오늘 새로 팀에 합류한 스즈키 씨를 소개하고 싶습니다.",
          vi: "Mọi người chú ý nhé. Hôm nay tôi muốn giới thiệu bạn Suzuki vừa gia nhập nhóm chúng ta.",
          ru: "Внимание всем. Сегодня я хочу представить Судзуки, который недавно присоединился к нашей команде.",
          ne: "सबैजना, ध्यान दिनुहोस्। आज, म हाम्रो टिममा नयाँ सामेल भएका सुजुकीलाई परिचय गराउन चाहन्छु।",
          si: "හැමෝටම, අවධානය යොමු කරන්න. අද, අපේ කණ්ඩායමට අලුතින් සම්බන්ධ වුණ සුසුකි හඳුන්වා දෙන්න ඕන.",
          my: "အားလုံးအာရုံစိုက်ပေးပါ။ ဒီနေ့ ကျွန်ုပ်တို့အဖွဲ့ထဲ အသစ်ပါဝင်လာတဲ့ ဆူဇူကီးကို မိတ်ဆက်ချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "はじめまして、すずきです。まえのかいしゃでは、えいぎょうをたんとうしておりました。みなさんとごいっしょにしごとができることを、たのしみにしております。",
        reading:
          "Hajimemashite, Suzuki desu. Mae no kaisha de wa, eigyou wo tantou shite orimashita. Minasan to goissho ni shigoto ga dekiru koto wo, tanoshimi ni shite orimasu.",
        id: {
          id: "Senang bertemu Anda semua, saya Suzuki. Di perusahaan sebelumnya saya bertugas di bidang penjualan. Saya menantikan bisa bekerja sama dengan Anda semua.",
          en: "Nice to meet you all, I'm Suzuki. At my previous company I worked in sales. I look forward to working with all of you.",
          ja: "皆さん、はじめまして、鈴木です。前職では営業を担当していました。よろしくお願いします。",
          zh: "大家好，我是铃木，很高兴认识大家。我在上一家公司负责销售工作，期待与大家合作。",
          ko: "여러분 반갑습니다, 스즈키입니다. 이전 회사에서는 영업을 담당했습니다. 함께 일하게 되어 기쁩니다.",
          vi: "Rất vui được gặp mọi người, tôi là Suzuki. Ở công ty trước, tôi phụ trách mảng bán hàng. Tôi mong được hợp tác cùng mọi người.",
          ru: "Приятно познакомиться со всеми вами, я Судзуки. На предыдущей работе я занимался продажами. Жду возможности сотрудничать с вами.",
          ne: "तपाईंहरू सबैलाई भेटेर खुसी लाग्यो, म सुजुकी हुँ। अघिल्लो कम्पनीमा म बिक्री विभागमा काम गर्थें। तपाईंहरूसँग सहकार्य गर्न पाउने आशा गर्छु।",
          si: "ඔබ සියලුදෙනා හමුවීම සතුටක්, මම සුසුකි. පෙර සමාගමේ මම විකුණුම් අංශයේ වැඩ කළා. ඔබ සියලුදෙනා සමඟ එකට වැඩ කරන්න බලාපොරොත්තුවෙන් ඉන්නවා.",
          my: "အားလုံးနဲ့တွေ့ရတာ ဝမ်းသာပါတယ်၊ ကျွန်တော် ဆူဇူကီးပါ။ ယခင်ကုမ္ပဏီမှာ အရောင်းဌာနမှာ တာဝန်ထမ်းခဲ့ပါတယ်။ အားလုံးနဲ့ အတူတကွ လုပ်ဆောင်ရမှာကို မျှော်လင့်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "すずきさんには、しばらくわたしのアシスタントについてもらいます。",
        reading:
          "Suzuki-san ni wa, shibaraku watashi no ashisutanto ni tsuite moraimasu.",
        id: {
          id: "Suzuki untuk sementara akan menjadi asisten saya.",
          en: "Suzuki will be my assistant for the time being.",
          ja: "当面、鈴木さんが私のアシスタントを務めます。",
          zh: "铃木暂时会担任我的助理。",
          ko: "스즈키 씨가 당분간 제 보조를 맡게 됩니다.",
          vi: "Suzuki sẽ tạm thời làm trợ lý cho tôi.",
          ru: "Судзуки временно будет моим ассистентом.",
          ne: "सुजुकी अस्थायी रूपमा मेरो सहायक बन्नुहुनेछ।",
          si: "සුසුකි තාවකාලිකව මගේ සහායක වේවි.",
          my: "ဆူဇူကီးက ယာယီအနေနဲ့ ကျွန်တော့်အကူအရာရှိ ဖြစ်ပါလိမ့်မယ်။",
        },
      },
      {
        speaker: "B",
        jp: "わからないことがおおいとおもいますので、いろいろおしえていただければとおもいます。",
        reading:
          "Wakaranai koto ga ooi to omoimasu node, iroiro oshiete itadakereba to omoimasu.",
        id: {
          id: "Saya rasa masih banyak yang belum saya pahami, jadi saya harap bisa diajari berbagai hal.",
          en: "I feel there's still a lot I don't understand, so I hope you can teach me many things.",
          ja: "まだわからないことが多いので、いろいろ教えていただければと思います。",
          zh: "我觉得还有很多不懂的地方，希望能多多请教。",
          ko: "아직 모르는 게 많아서, 여러 가지 가르쳐주셨으면 합니다.",
          vi: "Tôi nghĩ vẫn còn nhiều điều tôi chưa hiểu, nên mong được chỉ dạy nhiều điều.",
          ru: "Думаю, есть ещё многое, чего я не понимаю, поэтому надеюсь многому научиться.",
          ne: "मलाई लाग्छ अझै धेरै कुरा बुझेको छैन, त्यसैले विभिन्न कुरा सिकाइयोस् भन्ने आशा गर्छु।",
          si: "මට තවම තේරෙන්නේ නැති දේවල් ගොඩක් තියෙනවා කියලා මම හිතනවා, ඒනිසා විවිධ දේවල් උගන්වනවා කියලා බලාපොරොත්තු වෙනවා.",
          my: "မသိသေးတာတွေ အများကြီးရှိသေးတယ်လို့ ထင်ပါတယ်၊ ဒါကြောင့် အမျိုးမျိုးသင်ပေးစေချင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "もちろんです。きがねなく、なんでもしつもんしてください。",
        reading: "Mochiron desu. Kigane naku, nandemo shitsumon shite kudasai.",
        id: {
          id: "Tentu saja. Jangan sungkan untuk bertanya apa saja.",
          en: "Of course. Feel free to ask anything.",
          ja: "もちろんです。何でも遠慮なく聞いてください。",
          zh: "当然可以，有什么问题请随时问。",
          ko: "물론이죠. 뭐든지 편하게 물어보세요.",
          vi: "Tất nhiên rồi. Đừng ngại hỏi bất cứ điều gì.",
          ru: "Конечно. Не стесняйтесь спрашивать что угодно.",
          ne: "अवश्य। केही पनि सोध्न नहिचकिचाउनुहोस्।",
          si: "ඇත්තෙන්ම. මොනවා හරි අහන්න පසුබට වෙන්න එපා.",
          my: "မုချပါ။ ဘာမဆိုမေးဖို့ ဆိုင်းငံ့စရာမလိုပါဘူး။",
        },
      },
    ],
  },
  {
    title: {
      id: "Membahas Tren Kuliner",
      en: "Discussing Food Trends",
      ja: "食のトレンドについて",
      zh: "讨论美食潮流",
      ko: "음식 트렌드에 대해 이야기하기",
      vi: "Bàn về xu hướng ẩm thực",
      ru: "Обсуждение кулинарных трендов",
      ne: "खाना प्रवृत्तिबारे छलफल",
      si: "ආහාර ප්‍රවණතා ගැන සාකච්ඡාව",
      my: "အစားအသောက်လမ်းကြောင်းအကြောင်း ဆွေးနွေးခြင်း",
    },
    level: "N2",
    cat: {
      id: "Makanan",
      en: "Food",
      ja: "食べ物",
      zh: "美食",
      ko: "음식",
      vi: "Ẩm thực",
      ru: "Еда",
      ne: "खाना",
      si: "ආහාර",
      my: "အစားအစာ",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、けんこうしこうのレストランがふえてきましたね。",
        reading: "Saikin, kenkou shikou no resutoran ga fuete kimashita ne.",
        id: {
          id: "Belakangan ini, restoran yang berorientasi sehat makin bertambah ya.",
          en: "Lately, there have been more and more health-oriented restaurants, haven't there?",
          ja: "最近、健康志向のレストランが増えてきましたね。",
          zh: "最近注重健康的餐厅越来越多了呢。",
          ko: "요즘 건강 지향적인 레스토랑이 늘고 있네요.",
          vi: "Gần đây các nhà hàng theo hướng lành mạnh ngày càng nhiều nhỉ.",
          ru: "В последнее время становится всё больше ресторанов здорового питания.",
          ne: "हिजोआज स्वास्थ्य-केन्द्रित रेस्टुरेन्टहरू बढ्दै गएका छन् है।",
          si: "මෑතකදී සෞඛ්‍ය සම්පන්න අවන්හල් වැඩිවෙනවා නේද.",
          my: "မကြာသေးမီက ကျန်းမာရေးလိုက်တဲ့ စားသောက်ဆိုင်တွေ ပိုများလာတယ်နော်။",
        },
      },
      {
        speaker: "B",
        jp: "ほんとうですね。やさいをちゅうしんにしたメニューが、とくにちゅうもくをあつめているようです。",
        reading:
          "Hontou desu ne. Yasai wo chuushin ni shita menyuu ga, tokuni chuumoku wo atsumete iru you desu.",
        id: {
          id: "Betul. Menu yang berbasis sayuran sepertinya khususnya sedang menarik perhatian.",
          en: "Right. Vegetable-based menus in particular seem to be attracting attention.",
          ja: "そうですね。特に野菜中心のメニューが注目されているようです。",
          zh: "没错，尤其是以蔬菜为主的菜单似乎特别受关注。",
          ko: "맞아요. 특히 채소 위주의 메뉴가 주목받고 있는 것 같아요.",
          vi: "Đúng vậy. Đặc biệt là thực đơn dựa trên rau củ có vẻ đang thu hút sự chú ý.",
          ru: "Верно. Особенно привлекает внимание меню на основе овощей.",
          ne: "ठीक हो। विशेष गरी तरकारीमा आधारित मेनुले ध्यान तानिरहेको जस्तो लाग्छ।",
          si: "හරි. විශේෂයෙන් එළවළු පදනම් වූ මෙනුව අවධානය ආකර්ෂණය කරගන්නවා වගේ.",
          my: "မှန်ပါတယ်။ အထူးသဖြင့် အသီးအရွက်အခြေခံသော မီနူးများက အာရုံစိုက်မှုရနေဟန်ရှိပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "わたしも、さいきんはしょくじにきをつかうようになりました。",
        reading:
          "Watashi mo, saikin wa shokuji ni ki wo tsukau you ni narimashita.",
        id: {
          id: "Saya juga belakangan ini jadi lebih memperhatikan makanan.",
          en: "Lately I've also started paying more attention to food.",
          ja: "私も最近、食事に気を使うようになりました。",
          zh: "我最近也开始更加注意饮食了。",
          ko: "저도 요즘 음식에 더 신경 쓰게 되었어요.",
          vi: "Gần đây tôi cũng chú ý hơn đến việc ăn uống.",
          ru: "В последнее время я тоже стал больше уделять внимание питанию.",
          ne: "मैले पनि हिजोआज खानामा बढी ध्यान दिन थालेको छु।",
          si: "මමත් මෑතකදී ආහාර ගැන වැඩිපුර සැලකිලිමත් වෙන්න පටන් ගත්තා.",
          my: "ကျွန်တော်လည်း မကြာသေးမီက အစားအသောက်ကို ပိုအာရုံစိုက်လာပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "からだにいいものをえらぶことで、しごとのパフォーマンスもあがるとおもいます。",
        reading:
          "Karada ni ii mono wo erabu koto de, shigoto no pafoomansu mo agaru to omoimasu.",
        id: {
          id: "Dengan memilih sesuatu yang baik untuk tubuh, saya rasa performa kerja juga meningkat.",
          en: "By choosing things that are good for my body, I feel my work performance has also improved.",
          ja: "体に良いものを選ぶことで、仕事のパフォーマンスも上がった気がします。",
          zh: "选择对身体好的东西后，我感觉工作效率也提高了。",
          ko: "몸에 좋은 것을 선택하니 업무 성과도 좋아진 것 같아요.",
          vi: "Nhờ chọn những thứ tốt cho cơ thể, tôi cảm thấy hiệu suất công việc cũng tăng lên.",
          ru: "Выбирая полезное для организма, я чувствую, что и работоспособность повышается.",
          ne: "शरीरका लागि राम्रो कुरा छानेपछि, कामको प्रदर्शन पनि बढेको महसुस हुन्छ।",
          si: "ශරීරයට හොඳ දේවල් තෝරාගැනීමෙන් රැකියා කාර්යක්ෂමතාවත් වැඩිවෙනවා කියලා මට හැඟෙනවා.",
          my: "ခန္ဓာကိုယ်အတွက်ကောင်းတာကို ရွေးချယ်ခြင်းဖြင့် အလုပ်စွမ်းဆောင်ရည်ကလည်း တိုးတက်လာသလိုပါပဲ။",
        },
      },
      {
        speaker: "A",
        jp: "なるほど。こんど、けんこうてきなレストランをさがしてみます。",
        reading: "Naruhodo. Kondo, kenkoutekina resutoran wo sagashite mimasu.",
        id: {
          id: "Begitu ya. Lain kali saya akan coba cari restoran yang sehat.",
          en: "I see. I'll try to find a healthy restaurant next time.",
          ja: "そうですか。今度、健康的なレストランを探してみます。",
          zh: "这样啊，下次我也去找家健康餐厅试试。",
          ko: "그렇군요. 다음에는 저도 건강한 레스토랑을 찾아볼게요.",
          vi: "Ra vậy. Lần sau tôi sẽ thử tìm một nhà hàng lành mạnh.",
          ru: "Понятно. В следующий раз я тоже попробую найти здоровый ресторан.",
          ne: "हो र। अर्को पटक म पनि स्वस्थ रेस्टुरेन्ट खोज्ने प्रयास गर्छु।",
          si: "එහෙමද. ඊළඟ වතාවේ මමත් සෞඛ්‍ය සම්පන්න අවන්හලක් හොයන්න බලන්නම්.",
          my: "ဟုတ်လား။ နောက်တစ်ခါ ကျန်းမာရေးနဲ့ညီညွတ်တဲ့ စားသောက်ဆိုင်ကို ရှာကြည့်ပါမယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Memesan Catering untuk Acara Kantor",
      en: "Ordering Catering for an Office Event",
      ja: "社内イベントのケータリング注文",
      zh: "为公司活动订购餐饮",
      ko: "사내 행사 케이터링 주문하기",
      vi: "Đặt tiệc cho sự kiện công ty",
      ru: "Заказ кейтеринга для офисного мероприятия",
      ne: "कार्यालय कार्यक्रमका लागि क्याटरिङ अर्डर गर्ने",
      si: "කාර්යාල අවස්ථාවකට කේටරින් ඇණවුම් කිරීම",
      my: "ရုံးပွဲအတွက် စားသောက်ကြိုတင်မှာယူခြင်း",
    },
    level: "N2",
    cat: {
      id: "Makanan",
      en: "Food",
      ja: "食べ物",
      zh: "美食",
      ko: "음식",
      vi: "Ẩm thực",
      ru: "Еда",
      ne: "खाना",
      si: "ආහාර",
      my: "အစားအစာ",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "らいしゅうのかんげいかいのために、ケータリングをちゅうもんしたいんですが、おすすめはありますか。",
        reading:
          "Raishuu no kangeikai no tame ni, keetaringu wo chuumon shitain desu ga, osusume wa arimasu ka.",
        id: {
          id: "Untuk acara penyambutan minggu depan, saya ingin memesan katering, apakah ada rekomendasi?",
          en: "For next week's welcome event, I'd like to order catering — do you have any recommendations?",
          ja: "来週の歓迎会用にケータリングを頼みたいのですが、何かおすすめはありますか。",
          zh: "下周的欢迎会我想订餐饮，有什么推荐吗？",
          ko: "다음 주 환영회 케이터링을 주문하고 싶은데, 추천해주실 만한 게 있나요?",
          vi: "Cho buổi tiệc chào mừng tuần sau, tôi muốn đặt tiệc, có gợi ý nào không?",
          ru: "Для приветственного мероприятия на следующей неделе я хочу заказать кейтеринг, есть какие-то рекомендации?",
          ne: "अर्को हप्ताको स्वागत कार्यक्रमका लागि, म क्याटरिङ अर्डर गर्न चाहन्छु, कुनै सिफारिस छ?",
          si: "ලබන සතියේ පිළිගැනීමේ අවස්ථාව සඳහා, කේටරින් ඇණවුම් කරන්න ඕන, යෝජනාවක් තියෙනවද?",
          my: "လာမည့်အပတ် ကြိုဆိုပွဲအတွက် စားသောက်ကြိုတင်မှာယူချင်ပါတယ်၊ အကြံပြုစရာရှိပါသလား။",
        },
      },
      {
        speaker: "B",
        jp: "にんずうとよさんをおしえていただければ、いくつかプランをごあんないできます。",
        reading:
          "Ninzuu to yosan wo oshiete itadakereba, ikutsuka puran wo goannai dekimasu.",
        id: {
          id: "Kalau Anda beritahu jumlah orang dan budgetnya, saya bisa memberikan beberapa pilihan paket.",
          en: "If you let me know the number of people and the budget, I can offer a few package options.",
          ja: "人数とご予算を教えていただければ、いくつかプランをご提案できます。",
          zh: "如果您能告知人数和预算，我可以为您提供几种套餐方案。",
          ko: "인원수와 예산을 알려주시면 몇 가지 패키지를 제안해드릴 수 있어요.",
          vi: "Nếu anh/chị cho biết số người và ngân sách, tôi có thể đưa ra vài lựa chọn gói.",
          ru: "Если вы сообщите количество человек и бюджет, я смогу предложить несколько вариантов пакетов.",
          ne: "यदि तपाईंले संख्या र बजेट बताउनुभयो भने, म केही प्याकेज विकल्पहरू दिन सक्छु।",
          si: "ඔබ පිරිසේ ගණන සහ අයවැය කිව්වොත්, මට පැකේජ කිහිපයක් යෝජනා කරන්න පුළුවන්.",
          my: "လူဦးရေနဲ့ ဘတ်ဂျက်ကို ပြောပြပါက အစီအစဉ်များစွာကို ကမ်းလှမ်းနိုင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "にんずうはにじゅうにんで、よさんはひとりごせんえんいないでおねがいしたいです。",
        reading:
          "Ninzuu wa nijuu-nin de, yosan wa hitori gosen-en inai de onegai shitai desu.",
        id: {
          id: "Jumlahnya 20 orang, budgetnya saya minta di bawah 5000 yen per orang.",
          en: "It's for 20 people, and I'd like the budget to be under 5,000 yen per person.",
          ja: "人数は20人で、予算は一人5000円以内でお願いします。",
          zh: "一共20人，预算希望控制在每人5000日元以内。",
          ko: "인원은 20명이고, 예산은 1인당 5000엔 이하로 부탁드려요.",
          vi: "Số lượng là 20 người, ngân sách tôi mong muốn dưới 5000 yên mỗi người.",
          ru: "Количество — 20 человек, бюджет прошу до 5000 иен на человека.",
          ne: "संख्या २० जना हो, बजेट प्रति व्यक्ति ५०० येन भन्दा कम चाहन्छु।",
          si: "ගණන 20ක්, අයවැය එක් අයෙකුට යෙන් 5000ට අඩුවෙන් තියෙන්න ඕන.",
          my: "လူဦးရေ ၂၀ ပါ၊ ဘတ်ဂျက်ကတော့ တစ်ယောက်ကို ယန်း ၅၀၀၀ အောက်ဖြစ်ချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "かしこまりました。それでは、わしょくとようしょくのまぜたプランをごていあんします。",
        reading:
          "Kashikomarimashita. Soredewa, washoku to youshoku wo mazeta puran wo goteian shimasu.",
        id: {
          id: "Baik. Kalau begitu, saya usulkan paket campuran makanan Jepang dan Barat.",
          en: "Alright, in that case I'd suggest a mixed Japanese and Western food package.",
          ja: "承知しました。では和洋折衷のプランをご提案します。",
          zh: "好的，那我建议采用日西混合套餐。",
          ko: "알겠습니다. 그럼 일식과 양식이 섞인 코스를 제안 드릴게요.",
          vi: "Vâng. Vậy tôi đề xuất gói kết hợp món Nhật và món Tây.",
          ru: "Хорошо, тогда я предложу смешанный набор из японской и западной кухни.",
          ne: "ठीक छ। त्यसो भए, म जापानी र पश्चिमी खानाको मिश्रित प्याकेज सुझाव दिन्छु।",
          si: "හරි. එහෙනම් මම ජපන් සහ බටහිර ආහාර මිශ්‍ර පැකේජයක් යෝජනා කරන්නම්.",
          my: "ကောင်းပါပြီ။ ဒါဆို ဂျပန်နှင့်အနောက်တိုင်းအစားအစာ ရောနှောပလန်ကို အကြံပြုပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "いいですね。それでおねがいします。",
        reading: "Ii desu ne. Sore de onegai shimasu.",
        id: {
          id: "Bagus. Tolong yang itu saja.",
          en: "Great. I'll just take that one, please.",
          ja: "いいですね。それだけお願いします。",
          zh: "好的，就要那个吧。",
          ko: "좋아요. 그것만 주세요.",
          vi: "Được rồi. Cho tôi cái đó thôi.",
          ru: "Хорошо. Дайте только то, пожалуйста.",
          ne: "राम्रो छ। त्यही मात्र दिनुहोस्।",
          si: "හොඳයි. ඒක විතරක් දෙන්න.",
          my: "ကောင်းတယ်။ အဲဒါပဲပေးပါ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Diskusi Masalah Kemacetan Kota",
      en: "Discussing the City's Traffic Problem",
      ja: "都市の渋滞問題の話し合い",
      zh: "讨论城市交通拥堵问题",
      ko: "도시 교통 정체 문제 논의",
      vi: "Thảo luận về vấn đề kẹt xe trong thành phố",
      ru: "Обсуждение проблемы городских пробок",
      ne: "शहरको ट्राफिक जाम समस्या छलफल",
      si: "නගර රථවාහන තදබදය පිළිබඳ සාකච්ඡාව",
      my: "မြို့ယာဉ်ကြောပိတ်ဆို့မှု ပြဿနာဆွေးနွေးခြင်း",
    },
    level: "N2",
    cat: {
      id: "Transportasi",
      en: "Transportation",
      ja: "交通",
      zh: "交通",
      ko: "교통",
      vi: "Giao thông",
      ru: "Транспорт",
      ne: "यातायात",
      si: "ප්‍රවාහනය",
      my: "သယ်ယူပို့ဆောင်ရေး",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、このえりあのこうつうじゅうたいが、ひどくなってきていますね。",
        reading:
          "Saikin, kono eria no koutsuu juutai ga, hidoku natte kite imasu ne.",
        id: {
          id: "Belakangan ini, kemacetan lalu lintas di area ini semakin parah ya.",
          en: "Traffic congestion in this area has been getting worse lately, hasn't it?",
          ja: "最近、この辺りの渋滞がひどくなっていますね。",
          zh: "最近这一带的交通拥堵越来越严重了。",
          ko: "요즘 이 지역 교통 정체가 점점 심해지고 있네요.",
          vi: "Gần đây tình trạng kẹt xe ở khu vực này ngày càng nghiêm trọng nhỉ.",
          ru: "В последнее время пробки в этом районе становятся всё хуже.",
          ne: "हिजोआज यो क्षेत्रमा ट्राफिक जाम झन् बिग्रँदै गएको छ है।",
          si: "මෑතකදී මේ ප්‍රදේශයේ රථවාහන තදබදය නරක අතට හැරෙනවා නේද.",
          my: "မကြာသေးမီက ဒီနေရာမှာ ယာဉ်ကြောပိတ်ဆို့မှု ပိုဆိုးလာနေတယ်နော်။",
        },
      },
      {
        speaker: "B",
        jp: "そうですね。じんこうがふえたことが、げんいんのひとつだとおもいます。",
        reading:
          "Sou desu ne. Jinkou ga fueta koto ga, gen'in no hitotsu da to omoimasu.",
        id: {
          id: "Betul. Saya rasa salah satu sebabnya adalah bertambahnya populasi.",
          en: "That's right. I think one of the causes is the growing population.",
          ja: "そうですね。原因の一つは人口の増加だと思います。",
          zh: "没错，我觉得原因之一是人口增加。",
          ko: "맞아요. 원인 중 하나는 인구 증가라고 생각해요.",
          vi: "Đúng vậy. Tôi nghĩ một trong những nguyên nhân là dân số tăng lên.",
          ru: "Верно. Думаю, одна из причин — рост населения.",
          ne: "ठीक हो। जनसंख्या बढ्नु पनि एउटा कारण हो जस्तो लाग्छ।",
          si: "හරි. හේතුවක් ජනගහනය වැඩිවීම කියලයි මම හිතන්නේ.",
          my: "မှန်ပါတယ်။ အကြောင်းရင်းတစ်ခုက လူဦးရေတိုးလာခြင်းလို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "なにかかいけつさくはないでしょうか。",
        reading: "Nanika kaiketsusaku wa nai deshou ka.",
        id: {
          id: "Apakah tidak ada solusinya?",
          en: "Isn't there a solution?",
          ja: "解決策はないのでしょうか。",
          zh: "难道没有解决办法吗？",
          ko: "해결책이 없는 걸까요?",
          vi: "Không có giải pháp nào sao?",
          ru: "Разве нет решения?",
          ne: "के समाधान छैन र?",
          si: "විසඳුමක් නැද්ද?",
          my: "ဖြေရှင်းချက်မရှိဘူးလား။",
        },
      },
      {
        speaker: "B",
        jp: "こうつうきかんをじゅうじつさせることが、ひつようだとおもいます。",
        reading:
          "Koutsuu kikan wo juujitsu saseru koto ga, hitsuyou da to omoimasu.",
        id: {
          id: "Saya rasa perlu memperkuat sarana transportasi.",
          en: "I think transportation facilities need to be strengthened.",
          ja: "交通インフラを強化する必要があると思います。",
          zh: "我认为需要加强交通设施建设。",
          ko: "교통 인프라를 강화할 필요가 있다고 생각합니다.",
          vi: "Tôi nghĩ cần tăng cường cơ sở hạ tầng giao thông.",
          ru: "Я думаю, необходимо укрепить транспортную инфраструктуру.",
          ne: "मलाई लाग्छ यातायात सुविधा बलियो बनाउनु आवश्यक छ।",
          si: "ප්‍රවාහන පහසුකම් ශක්තිමත් කිරීම අවශ්‍යයි කියලා මම හිතනවා.",
          my: "သယ်ယူပို့ဆောင်ရေးအထောက်အပံ့ကို အားကောင်းအောင်လုပ်ဖို့ လိုအပ်တယ်လို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "わたしも、もっとでんしゃをつかうべきだとおもいます。",
        reading: "Watashi mo, motto densha wo tsukau beki da to omoimasu.",
        id: {
          id: "Saya juga berpikir sebaiknya lebih banyak menggunakan kereta.",
          en: "I also think it would be better to use trains more.",
          ja: "電車をもっと利用したほうがいいとも思います。",
          zh: "我也觉得应该多坐电车。",
          ko: "저도 전철을 더 많이 이용하는 게 좋겠다고 생각해요.",
          vi: "Tôi cũng nghĩ nên dùng tàu điện nhiều hơn.",
          ru: "Я тоже думаю, что лучше чаще пользоваться поездом.",
          ne: "मलाई पनि रेल बढी प्रयोग गर्नुपर्छ भन्ने लाग्छ।",
          si: "මමත් දුම්රිය වැඩිපුර පාවිච්චි කරන එක හොඳයි කියලා හිතනවා.",
          my: "ကျွန်တော်လည်း ရထားကို ပိုသုံးသင့်တယ်လို့ထင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Naik Pesawat dengan Penundaan",
      en: "Flying with a Delay",
      ja: "遅延した飛行機に搭乗する",
      zh: "搭乘延误的航班",
      ko: "지연된 비행기 탑승하기",
      vi: "Lên máy bay bị hoãn chuyến",
      ru: "Полёт с задержкой рейса",
      ne: "ढिलाइ भएको उडानमा चढ्ने",
      si: "ප්‍රමාදයක් සහිතව ගුවන් යානයට ගොඩවීම",
      my: "နှောင့်နှေးနေသော လေယာဉ်တွင် စီးနင်းခြင်း",
    },
    level: "N2",
    cat: {
      id: "Transportasi",
      en: "Transportation",
      ja: "交通",
      zh: "交通",
      ko: "교통",
      vi: "Giao thông",
      ru: "Транспорт",
      ne: "यातायात",
      si: "ප්‍රවාහනය",
      my: "သယ်ယူပို့ဆောင်ရေး",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "すみません、このフライトはおくれているようですが、げんいんをおしえていただけますか。",
        reading:
          "Sumimasen, kono furaito wa okurete iru you desu ga, gen'in wo oshiete itadakemasu ka.",
        id: {
          id: "Permisi, sepertinya penerbangan ini terlambat, bisa diberitahu alasannya?",
          en: "Excuse me, this flight seems to be delayed — could you tell me the reason?",
          ja: "すみません、このフライトは遅延しているようですが、理由を教えていただけますか。",
          zh: "请问，这趟航班好像延误了，能告诉我原因吗？",
          ko: "저기, 이 비행기 지연되는 것 같은데 이유를 알 수 있을까요?",
          vi: "Xin lỗi, có vẻ chuyến bay này bị trễ, có thể cho tôi biết lý do không?",
          ru: "Извините, похоже, этот рейс задерживается, можете сказать причину?",
          ne: "माफ गर्नुहोस्, यो उडान ढिलो भएको जस्तो देखिन्छ, कारण बताउन सक्नुहुन्छ?",
          si: "සමාවෙන්න, මේ ගුවන් ගමන ප්‍රමාද වෙනවා වගේ, හේතුව කියන්න පුළුවන්ද?",
          my: "တောင်းပန်ပါတယ်၊ ဒီလေယာဉ်ပျံ နောက်ကျနေပုံရပါတယ်၊ အကြောင်းရင်းပြောပြပေးနိုင်မလား။",
        },
      },
      {
        speaker: "B",
        jp: "もうしわけございません。てんこうのえいきょうで、しゅっぱつがおくれております。",
        reading:
          "Moushiwake gozaimasen. Tenkou no eikyou de, shuppatsu ga okurete orimasu.",
        id: {
          id: "Saya minta maaf. Akibat pengaruh cuaca, keberangkatan tertunda.",
          en: "I'm sorry. Due to weather conditions, the departure has been delayed.",
          ja: "申し訳ございません。天候の影響で出発が遅れております。",
          zh: "非常抱歉，由于天气原因，出发时间延误了。",
          ko: "죄송합니다. 기상 영향으로 출발이 지연되고 있습니다.",
          vi: "Tôi xin lỗi. Do ảnh hưởng của thời tiết, giờ khởi hành bị hoãn.",
          ru: "Приношу извинения. Из-за погодных условий вылет задерживается.",
          ne: "माफ गर्नुहोस्। मौसमको प्रभावका कारण प्रस्थान ढिलो भएको छ।",
          si: "සමාවෙන්න. කාලගුණයේ බලපෑම නිසා පිටත්වීම ප්‍රමාද වෙනවා.",
          my: "တောင်းပန်ပါတယ်။ ရာသီဥတုသက်ရောက်မှုကြောင့် ထွက်ခွာချိန် နောက်ကျနေပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "どのくらいおくれそうですか。",
        reading: "Dono kurai okuresou desu ka.",
        id: {
          id: "Kira-kira berapa lama tertundanya?",
          en: "About how long is it delayed?",
          ja: "どのくらい遅れそうですか。",
          zh: "大概会延误多久？",
          ko: "얼마나 지연될까요?",
          vi: "Bị hoãn khoảng bao lâu?",
          ru: "Насколько примерно отложено?",
          ne: "कति समय स्थगित हुन्छ?",
          si: "කොපමණ කාලයක් ප්‍රමාද වේවිද?",
          my: "ဘယ်လောက်နှောင့်နှေးနိုင်မလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "いまのところ、いちじかんほどとみこんでおります。",
        reading: "Ima no tokoro, ichi-jikan hodo to mikonde orimasu.",
        id: {
          id: "Untuk saat ini, kami memperkirakan sekitar satu jam.",
          en: "For now, we estimate about one hour.",
          ja: "現時点では、およそ1時間を見込んでいます。",
          zh: "目前我们预计大约需要一个小时。",
          ko: "현재로서는 약 1시간 정도로 예상하고 있습니다.",
          vi: "Hiện tại, chúng tôi ước tính khoảng một giờ.",
          ru: "На данный момент мы оцениваем это примерно в один час.",
          ne: "अहिलेको लागि, हामीले लगभग एक घण्टा अनुमान गरेका छौं।",
          si: "දැනට, අපි විනාඩි 60ක් පමණ ගණන් බලා තියෙනවා.",
          my: "လက်ရှိအချိန်တွင် တစ်နာရီခန့် ခန့်မှန်းထားပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "わかりました。じょうほうがあれば、おしらせください。",
        reading: "Wakarimashita. Jouhou ga areba, oshirase kudasai.",
        id: {
          id: "Mengerti. Kalau ada informasi, mohon beri tahu.",
          en: "Understood. Please let me know if there's any information.",
          ja: "承知しました。何か情報があれば教えてください。",
          zh: "明白了，有消息的话请告诉我。",
          ko: "알겠습니다. 정보가 있으면 알려주세요.",
          vi: "Hiểu rồi. Nếu có thông tin gì, xin hãy cho tôi biết.",
          ru: "Понятно. Если будет информация, пожалуйста, сообщите.",
          ne: "बुझें। जानकारी भएमा कृपया बताउनुहोस्।",
          si: "තේරුණා. තොරතුරු තියෙනවා නම් කරුණාකර කියන්න.",
          my: "နားလည်ပါပြီ။ သတင်းအချက်အလက်ရှိရင် ပြောပြပါ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Negosiasi Kontrak Bisnis",
      en: "Negotiating a Business Contract",
      ja: "ビジネス契約の交渉",
      zh: "协商商业合同",
      ko: "비즈니스 계약 협상",
      vi: "Đàm phán hợp đồng kinh doanh",
      ru: "Переговоры по деловому контракту",
      ne: "व्यापार सम्झौता वार्ता",
      si: "ව්‍යාපාරික ගිවිසුමක් සාකච්ඡා කිරීම",
      my: "စီးပွားရေးစာချုပ် ညှိနှိုင်းခြင်း",
    },
    level: "N2",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのおとりひきについて、もうすこしじょうけんをみなおしていただけないでしょうか。",
        reading:
          "Konkai no otorihiki ni tsuite, mou sukoshi jouken wo minaoshite itadakenai deshou ka.",
        id: {
          id: "Mengenai transaksi kali ini, bisakah kami minta tinjau ulang sedikit kondisinya?",
          en: "Regarding this deal, could we ask you to reconsider the terms a little?",
          ja: "今回の取引について、条件を少し見直していただけますか。",
          zh: "关于这次的交易，能否请您重新考虑一下条件？",
          ko: "이번 거래에 대해 조건을 조금 재검토해주실 수 있을까요?",
          vi: "Về giao dịch lần này, chúng tôi có thể xin xem xét lại điều kiện một chút được không?",
          ru: "Можем ли мы попросить немного пересмотреть условия этой сделки?",
          ne: "यसपटकको लेनदेनको सन्दर्भमा, के हामीले सर्तहरू अलिकति पुनरावलोकन गर्न अनुरोध गर्न सक्छौं?",
          si: "මෙම ගනුදෙනුව සම්බන්ධයෙන්, කොන්දේසි ටිකක් නැවත සලකා බලන්න ඉල්ලා සිටිය හැකිද?",
          my: "ဒီတစ်ကြိမ်ရောင်းဝယ်မှုနှင့်ပတ်သက်၍ စည်းကမ်းချက်များကို ခဏပြန်သုံးသပ်ပေးဖို့ တောင်းဆိုနိုင်မလား။",
        },
      },
      {
        speaker: "B",
        jp: "どのてんについて、ごけねんがあるのでしょうか。",
        reading: "Dono ten ni tsuite, gokenen ga aru no deshou ka.",
        id: {
          id: "Mengenai poin apa Anda merasa khawatir?",
          en: "Which point are you concerned about?",
          ja: "どの点についてご心配ですか。",
          zh: "您对哪一点感到担忧？",
          ko: "어떤 점이 걱정되시나요?",
          vi: "Anh/chị lo lắng về điểm nào?",
          ru: "Какой момент вас беспокоит?",
          ne: "कुन बुँदामा तपाईं चिन्तित हुनुहुन्छ?",
          si: "ඔබ කුමන කරුණ ගැන කනස්සල්ලට පත්වෙනවද?",
          my: "ဘယ်အချက်အတွက် စိုးရိမ်နေတာလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "のうきについて、もうすこしよゆうをもたせていただきたいんです。",
        reading:
          "Nouki ni tsuite, mou sukoshi yoyuu wo motasete itadakitain desu.",
        id: {
          id: "Mengenai jadwal pengiriman, kami ingin diberikan sedikit kelonggaran lagi.",
          en: "Regarding the delivery schedule, we'd like a bit more flexibility.",
          ja: "納期についてもう少し余裕をいただきたいのですが。",
          zh: "关于交货时间，我们希望能再宽限一些。",
          ko: "납기 일정에 대해 조금 더 여유를 주셨으면 합니다.",
          vi: "Về lịch giao hàng, chúng tôi muốn được cho thêm chút thời gian linh hoạt.",
          ru: "Что касается сроков поставки, мы хотели бы получить немного больше времени.",
          ne: "डेलिभरी समयतालिकाको सन्दर्भमा, हामी अलिकति थप सहजता चाहन्छौं।",
          si: "බෙදාහැරීමේ කාලසටහන සම්බන්ධයෙන්, අපිට ටිකක් වැඩි නම්‍යශීලීත්වයක් ලබා දෙන්න ඕන.",
          my: "ပို့ဆောင်ချိန်ဇယားနှင့်ပတ်သက်၍ နည်းနည်းပိုပြောင်းလွယ်ပြင်လွယ်ရှိစေချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "かしこまりました。しゃないでけんとうして、あしたまでにごへんじいたします。",
        reading:
          "Kashikomarimashita. Shanai de kentou shite, ashita made ni gohenji itashimasu.",
        id: {
          id: "Baik. Kami akan pertimbangkan secara internal dan memberikan balasan paling lambat besok.",
          en: "Understood. We'll discuss it internally and respond by tomorrow at the latest.",
          ja: "承知しました。社内で検討し、遅くとも明日までにご返答いたします。",
          zh: "好的，我们会内部讨论，最迟明天答复您。",
          ko: "알겠습니다. 내부적으로 검토하여 늦어도 내일까지 답변드리겠습니다.",
          vi: "Vâng. Chúng tôi sẽ xem xét nội bộ và phản hồi chậm nhất là vào ngày mai.",
          ru: "Хорошо. Мы обсудим это внутри компании и дадим ответ не позднее завтрашнего дня.",
          ne: "बुझें। हामी आन्तरिक रूपमा विचार गरी भोलिसम्ममा जवाफ दिनेछौं।",
          si: "හරි. අපි අභ්‍යන්තරව සලකා බලා අවම වශයෙන් හෙට වන විට පිළිතුරු දෙන්නම්.",
          my: "ကောင်းပါပြီ။ အတွင်းရေးအရ ဆွေးနွေးပြီး နောက်ဆုံးမနက်ဖြန် ပြန်လည်ဖြေကြားပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。よろしくおねがいいたします。",
        reading: "Arigatou gozaimasu. Yoroshiku onegai itashimasu.",
        id: {
          id: "Terima kasih. Mohon kerja samanya.",
          en: "Thank you. I look forward to working with you.",
          ja: "ありがとうございます。よろしくお願いします。",
          zh: "谢谢，请多多合作。",
          ko: "감사합니다. 잘 부탁드립니다.",
          vi: "Cảm ơn. Mong được hợp tác.",
          ru: "Спасибо. Прошу вашего сотрудничества.",
          ne: "धन्यवाद। सहकार्यको लागि अनुरोध।",
          si: "ස්තුතියි. සහයෝගය ඉල්ලමි.",
          my: "ကျေးဇူးတင်ပါတယ်။ ပူးပေါင်းဆောင်ရွက်မှု တောင်းဆိုပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Komplain Layanan Pelanggan",
      en: "Customer Service Complaint",
      ja: "カスタマーサービスへの苦情",
      zh: "投诉客户服务",
      ko: "고객 서비스 불만 접수",
      vi: "Khiếu nại dịch vụ khách hàng",
      ru: "Жалоба в службу поддержки",
      ne: "ग्राहक सेवाको उजुरी",
      si: "පාරිභෝගික සේවා පැමිණිල්ල",
      my: "ဖောက်သည်ဝန်ဆောင်မှု တိုင်ကြားခြင်း",
    },
    level: "N2",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "せんしゅう、おたくのサービスについて、もうしいれをしたんですが、まだごへんじがありません。",
        reading:
          "Senshuu, otaku no saabisu ni tsuite, moushiire wo shitan desu ga, mada gohenji ga arimasen.",
        id: {
          id: "Minggu lalu, saya menyampaikan keluhan mengenai layanan perusahaan Anda, tapi belum ada balasan.",
          en: "Last week, I raised a complaint about your company's service, but I haven't received a response yet.",
          ja: "先週、貴社のサービスについて苦情をお伝えしましたが、まだ返答をいただいていません。",
          zh: "上周我就贵公司的服务提出了投诉，但至今还没有回复。",
          ko: "지난주에 귀사 서비스에 대해 불만을 전달했는데, 아직 답변이 없습니다.",
          vi: "Tuần trước, tôi đã gửi khiếu nại về dịch vụ của công ty anh/chị, nhưng vẫn chưa có phản hồi.",
          ru: "На прошлой неделе я подал жалобу на услуги вашей компании, но ответа пока не получил.",
          ne: "गएको हप्ता, मैले तपाईंको कम्पनीको सेवाबारे उजुरी दिएको थिएँ, तर अझै जवाफ आएको छैन।",
          si: "ගිය සතියේ, මම ඔබේ සමාගමේ සේවාව ගැන පැමිණිල්ලක් කළා, නමුත් තවම පිළිතුරක් ලැබී නෑ.",
          my: "ပြီးခဲ့သောအပတ်က သင့်ကုမ္ပဏီ၏ဝန်ဆောင်မှုအကြောင်း တိုင်ကြားခဲ့သော်လည်း ယနေ့အထိ ပြန်ကြားချက်မရသေးပါ။",
        },
      },
      {
        speaker: "B",
        jp: "それはたいへんしつれいいたしました。すぐにかくにんいたします。",
        reading:
          "Sore wa taihen shitsurei itashimashita. Sugu ni kakunin itashimasu.",
        id: {
          id: "Saya sangat minta maaf untuk hal itu. Kami akan segera memeriksanya.",
          en: "I'm very sorry about that. We will check on it right away.",
          ja: "その件については大変申し訳ございません。すぐに確認いたします。",
          zh: "对此我们深感抱歉，我们会立即进行核查。",
          ko: "그 점에 대해 진심으로 사과드립니다. 즉시 확인해보겠습니다.",
          vi: "Tôi thành thật xin lỗi về điều đó. Chúng tôi sẽ kiểm tra ngay.",
          ru: "Приношу глубочайшие извинения за это. Мы немедленно всё проверим.",
          ne: "त्यसका लागि म अत्यन्तै माफी माग्छु। हामी तुरुन्तै जाँच गर्नेछौं।",
          si: "ඒ ගැන මම හරිම කනගාටුයි. අපි ඒක වහාම පරීක්ෂා කරන්නම්.",
          my: "အဲဒီအတွက် အလွန်တောင်းပန်ပါတယ်။ ချက်ချင်းစစ်ဆေးပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "できるだけはやくたいおうしていただきたいです。",
        reading: "Dekiru dake hayaku taiou shite itadakitai desu.",
        id: {
          id: "Saya ingin ditanggapi secepat mungkin.",
          en: "I would like this to be addressed as soon as possible.",
          ja: "できるだけ早く対応していただきたいです。",
          zh: "我希望能尽快得到处理。",
          ko: "가능한 한 빨리 처리해주셨으면 합니다.",
          vi: "Tôi muốn được xử lý càng sớm càng tốt.",
          ru: "Я хочу, чтобы это было рассмотрено как можно скорее.",
          ne: "म यथाशीघ्र समाधान चाहन्छु।",
          si: "හැකි ඉක්මනින් මේකට ප්‍රතිචාර දක්වන්න මට ඕන.",
          my: "တတ်နိုင်သမျှမြန်မြန် ကိုင်တွယ်ပေးစေချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "かしこまりました。ほんじつちゅうに、たんとうしゃからごれんらくさせていただきます。",
        reading:
          "Kashikomarimashita. Honjitsu-chuu ni, tantousha kara gorenraku sasete itadakimasu.",
        id: {
          id: "Baik. Hari ini juga, petugas yang bertanggung jawab akan menghubungi Anda.",
          en: "Understood. The person in charge will contact you today.",
          ja: "承知しました。本日中に担当者からご連絡します。",
          zh: "好的，今天负责人会与您联系。",
          ko: "알겠습니다. 오늘 중으로 담당자가 연락드리겠습니다.",
          vi: "Vâng. Ngay hôm nay, người phụ trách sẽ liên hệ với anh/chị.",
          ru: "Хорошо. Сегодня же с вами свяжется ответственный сотрудник.",
          ne: "बुझें। आज नै जिम्मेवार व्यक्तिले तपाईंलाई सम्पर्क गर्नुहुनेछ।",
          si: "හරි. අද දිනයේම වගකිව යුතු නිලධාරියා ඔබව සම්බන්ධ කරගනීවි.",
          my: "ကောင်းပါပြီ။ ဒီနေ့ပဲ တာဝန်ရှိသူက ဆက်သွယ်ပါလိမ့်မယ်။",
        },
      },
      {
        speaker: "A",
        jp: "おねがいします。",
        reading: "Onegai shimasu.",
        id: {
          id: "Tolong begitu.",
          en: "Please do that.",
          ja: "それでお願いします。",
          zh: "麻烦您就那样处理。",
          ko: "그렇게 해주세요.",
          vi: "Xin làm như vậy.",
          ru: "Пожалуйста, сделайте так.",
          ne: "त्यसै गरिदिनुहोस्।",
          si: "කරුණාකර එහෙම කරන්න.",
          my: "ကျေးဇူးပြု၍ အဲဒီအတိုင်းလုပ်ပေးပါ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Membahas Work-Life Balance",
      en: "Discussing Work-Life Balance",
      ja: "ワークライフバランスについて",
      zh: "讨论工作与生活的平衡",
      ko: "워라밸에 대해 이야기하기",
      vi: "Bàn về cân bằng công việc - cuộc sống",
      ru: "Обсуждение баланса работы и жизни",
      ne: "कार्य-जीवन सन्तुलनबारे छलफल",
      si: "රැකියා-ජීවිත සමතුලිතතාවය ගැන සාකච්ඡාව",
      my: "အလုပ်နှင့်ဘဝမျှခြေအကြောင်း ဆွေးနွေးခြင်း",
    },
    level: "N2",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、ワークライフバランスについて、かんがえるようになりました。",
        reading:
          "Saikin, waaku raifu baransu ni tsuite, kangaeru you ni narimashita.",
        id: {
          id: "Belakangan ini, saya mulai memikirkan tentang work-life balance.",
          en: "Lately, I've started thinking about work-life balance.",
          ja: "最近、ワークライフバランスについて考えるようになりました。",
          zh: "最近我开始思考工作与生活的平衡问题。",
          ko: "요즘 워라밸에 대해 생각하기 시작했어요.",
          vi: "Gần đây tôi bắt đầu suy nghĩ về cân bằng công việc - cuộc sống.",
          ru: "В последнее время я начал задумываться о балансе работы и жизни.",
          ne: "हिजोआज म कार्य-जीवन सन्तुलनबारे सोच्न थालेको छु।",
          si: "මෑතකදී මම රැකියා-ජීවිත සමතුලිතතාවය ගැන සිතන්න පටන් ගත්තා.",
          my: "မကြာသေးမီက အလုပ်နှင့်ဘဝမျှခြေအကြောင်း စဉ်းစားလာမိပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "どうしてですか。",
        reading: "Doushite desu ka.",
        id: {
          id: "Kenapa begitu?",
          en: "Why is that?",
          ja: "それはなぜですか。",
          zh: "为什么呢？",
          ko: "왜 그런가요?",
          vi: "Sao vậy?",
          ru: "Почему так?",
          ne: "किन त्यसो हो?",
          si: "ඇයි එහෙම?",
          my: "ဘာလို့လဲ။",
        },
      },
      {
        speaker: "A",
        jp: "しごとばかりで、じぶんのじかんがぜんぜんなかったんです。",
        reading: "Shigoto bakari de, jibun no jikan ga zenzen nakattan desu.",
        id: {
          id: "Karena hanya kerja terus, saya sama sekali tidak punya waktu untuk diri sendiri.",
          en: "Because I just kept working non-stop, I had no time for myself at all.",
          ja: "仕事ばかりで、自分の時間が全くありませんでした。",
          zh: "因为一直只顾工作，完全没有自己的时间。",
          ko: "일만 계속하다 보니 제 시간이 전혀 없었어요.",
          vi: "Vì chỉ toàn làm việc, tôi hoàn toàn không có thời gian cho bản thân.",
          ru: "Так как я только работал, у меня совсем не было времени на себя.",
          ne: "निरन्तर काम मात्र गरेकोले, मसँग आफ्नै लागि बिल्कुलै समय थिएन।",
          si: "හැම වෙලේම වැඩ කරපු නිසා, මට මගේම වෙලාවක් කිසිසේත් තිබුණේ නැහැ.",
          my: "အလုပ်ချည်းလုပ်ခဲ့တာကြောင့် ကိုယ့်အတွက် အချိန်လုံးဝမရှိခဲ့ပါဘူး။",
        },
      },
      {
        speaker: "B",
        jp: "それはたいへんですね。なにかかいぜんしましたか。",
        reading: "Sore wa taihen desu ne. Nanika kaizen shimashita ka.",
        id: {
          id: "Itu berat ya. Apa ada perbaikan yang dilakukan?",
          en: "That sounds tough. Has anything been done to improve it?",
          ja: "それは大変ですね。何か改善策はありますか。",
          zh: "那挺辛苦的。有做过什么改善吗？",
          ko: "힘드시겠네요. 어떤 개선책이 있었나요?",
          vi: "Vất vả nhỉ. Có cải thiện gì được thực hiện không?",
          ru: "Это тяжело. Были ли предприняты какие-то улучшения?",
          ne: "त्यो त गाह्रो रहेछ। केही सुधार गरिएको छ?",
          si: "ඒක අමාරුයි නේද. කිසියම් වැඩිදියුණු කිරීමක් කරලා තියෙනවද?",
          my: "အဲဒါ ခက်ခဲတာနော်။ တိုးတက်အောင်ဆောင်ရွက်ခဲ့တာရှိလား။",
        },
      },
      {
        speaker: "A",
        jp: "ざんぎょうをへらして、しゅみのじかんをふやすようにしました。",
        reading:
          "Zangyou wo herashite, shumi no jikan wo fuyasu you ni shimashita.",
        id: {
          id: "Saya mengurangi lembur, dan menambah waktu untuk hobi.",
          en: "I've cut down on overtime and increased time for my hobbies.",
          ja: "残業を減らして、趣味の時間を増やしました。",
          zh: "我减少了加班，增加了兴趣爱好的时间。",
          ko: "야근을 줄이고 취미 시간을 늘렸어요.",
          vi: "Tôi giảm làm thêm giờ, và tăng thời gian cho sở thích.",
          ru: "Я сократил сверхурочную работу и увеличил время на хобби.",
          ne: "मैले ओभरटाइम घटाएँ, र शौकका लागि समय बढाएँ।",
          si: "මම අතිකාල අඩු කරලා, විනෝදාංශ සඳහා කාලය වැඩි කළා.",
          my: "အချိန်ပိုအလုပ်ကို လျှော့ချပြီး၊ ဝါသနာအတွက်အချိန်ကို ပိုမိုသုံးစွဲလာပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Mempertimbangkan Pindah ke Luar Negeri",
      en: "Considering Moving Abroad",
      ja: "海外移住を検討する",
      zh: "考虑移居海外",
      ko: "해외 이주 고려하기",
      vi: "Cân nhắc chuyển ra nước ngoài",
      ru: "Рассмотрение переезда за границу",
      ne: "विदेश जाने विचार गर्ने",
      si: "විදේශගත වීම සලකා බැලීම",
      my: "နိုင်ငံခြားသို့ ပြောင်းရွှေ့ရန် စဉ်းစားခြင်း",
    },
    level: "N2",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "じつは、かいがいではたらくことをかんがえているんです。",
        reading: "Jitsu wa, kaigai de hataraku koto wo kangaete irun desu.",
        id: {
          id: "Sebenarnya, saya berpikir untuk bekerja di luar negeri.",
          en: "Actually, I've been thinking about working abroad.",
          ja: "実は、海外で働くことを考えています。",
          zh: "其实，我在考虑去国外工作。",
          ko: "사실 해외에서 일하는 것을 생각하고 있어요.",
          vi: "Thực ra, tôi đang nghĩ đến việc làm việc ở nước ngoài.",
          ru: "На самом деле, я думаю о работе за границей.",
          ne: "वास्तवमा, म विदेशमा काम गर्ने सोचिरहेको छु।",
          si: "ඇත්තටම, විදේශයක වැඩ කරන්න මම හිතමින් ඉන්නවා.",
          my: "တကယ်တော့ နိုင်ငံခြားမှာ အလုပ်လုပ်ဖို့ စဉ်းစားနေပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "それはおおきなけつだんですね。どこのくにを、かんがえているんですか。",
        reading:
          "Sore wa ookina ketsudan desu ne. Doko no kuni wo, kangaete irun desu ka.",
        id: {
          id: "Itu keputusan besar ya. Negara mana yang sedang Anda pertimbangkan?",
          en: "That's a big decision. Which country are you considering?",
          ja: "それは大きな決断ですね。どの国を検討していますか。",
          zh: "那是个重大决定呢。您在考虑哪个国家？",
          ko: "큰 결정이네요. 어느 나라를 고려하고 계세요?",
          vi: "Đó là một quyết định lớn đấy. Anh/chị đang cân nhắc nước nào?",
          ru: "Это серьёзное решение. Какую страну вы рассматриваете?",
          ne: "त्यो त ठूलो निर्णय हो। कुन देश विचार गरिरहनुभएको छ?",
          si: "ඒක විශාල තීරණයක් නේද. ඔබ සලකා බලන්නේ මොන රටද?",
          my: "အဲဒါ ကြီးမားတဲ့ဆုံးဖြတ်ချက်နော်။ ဘယ်နိုင်ငံကို စဉ်းစားနေလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "シンガポールです。ぎじゅつしゃのきゅうじんがおおいらしいんです。",
        reading: "Shingapooru desu. Gijutsusha no kyuujin ga ooi rashiin desu.",
        id: {
          id: "Singapura. Katanya lowongan untuk teknisi banyak di sana.",
          en: "Singapore. They say there are a lot of openings for engineers there.",
          ja: "シンガポールです。技術者の求人が多いそうです。",
          zh: "新加坡，听说那里技术人员的职位很多。",
          ko: "싱가포르요. 기술자 채용이 많다고 하더라고요.",
          vi: "Singapore. Nghe nói ở đó có nhiều vị trí tuyển kỹ sư.",
          ru: "Сингапур. Говорят, там много вакансий для инженеров.",
          ne: "सिंगापुर। त्यहाँ प्राविधिकहरूका लागि रिक्त पद धेरै छन् भन्छन्।",
          si: "සිංගප්පූරුව. එහේ තාක්ෂණික ශිල්පීන් සඳහා පුරප්පාඩු ගොඩක් තියෙනවා කියලා අහන්නේ.",
          my: "စင်္ကာပူပါ။ အဲဒီမှာ အင်ဂျင်နီယာများအတွက် အလုပ်ခေါ်ဖို့ များတယ်လို့ ကြားရပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "ことばのもんだいはどうしますか。",
        reading: "Kotoba no mondai wa dou shimasu ka.",
        id: {
          id: "Bagaimana dengan masalah bahasa?",
          en: "What about the language issue?",
          ja: "言葉の問題はどうですか。",
          zh: "语言问题怎么办？",
          ko: "언어 문제는 어떻게 하죠?",
          vi: "Còn vấn đề ngôn ngữ thì sao?",
          ru: "А как насчёт языкового барьера?",
          ne: "भाषाको समस्या के हुन्छ त?",
          si: "භාෂා ගැටලුව ගැන කොහොමද?",
          my: "ဘာသာစကားပြဿနာကတော့ ဘယ်လိုလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "えいごのべんきょうを、すこしずつすすめています。",
        reading: "Eigo no benkyou wo, sukoshizutsu susumete imasu.",
        id: {
          id: "Saya sedikit demi sedikit melanjutkan belajar bahasa Inggris.",
          en: "I've been continuing to study English little by little.",
          ja: "少しずつ英語の勉強を続けています。",
          zh: "我一点一点地坚持学习英语。",
          ko: "조금씩 영어 공부를 계속하고 있어요.",
          vi: "Tôi vẫn tiếp tục học tiếng Anh từng chút một.",
          ru: "Я понемногу продолжаю учить английский.",
          ne: "म बिस्तारै अंग्रेजी भाषा सिक्न जारी राखेको छु।",
          si: "මම ටිකෙන් ටික ඉංග්‍රීසි ඉගෙනීම දිගටම කරගෙන යනවා.",
          my: "အင်္ဂလိပ်စာလေ့လာမှုကို နည်းနည်းစီ ဆက်လက်လုပ်ဆောင်နေပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Diskusi Evaluasi Kinerja",
      en: "Performance Review Discussion",
      ja: "人事評価の話し合い",
      zh: "绩效评估讨论",
      ko: "인사 평가 논의",
      vi: "Thảo luận đánh giá hiệu suất",
      ru: "Обсуждение оценки эффективности",
      ne: "कार्यसम्पादन मूल्यांकन छलफल",
      si: "කාර්යසාධන ඇගයීම් සාකච්ඡාව",
      my: "စွမ်းဆောင်ရည်အကဲဖြတ်ခြင်း ဆွေးနွေးမှု",
    },
    level: "N2",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "こんきのひょうかについて、おはなしさせていただきたいんですが。",
        reading:
          "Konki no hyouka ni tsuite, ohanashi sasete itadakitain desu ga.",
        id: {
          id: "Saya ingin membicarakan tentang evaluasi periode ini.",
          en: "I'd like to talk about this period's performance evaluation.",
          ja: "今期の評価についてお話ししたいです。",
          zh: "我想谈谈这个周期的绩效评估。",
          ko: "이번 기간 평가에 대해 이야기하고 싶습니다.",
          vi: "Tôi muốn nói về đánh giá kỳ này.",
          ru: "Я хотел бы поговорить об оценке за этот период.",
          ne: "म यस अवधिको मूल्यांकनबारे कुरा गर्न चाहन्छु।",
          si: "මේ කාලපරිච්ඡේදයේ ඇගයීම ගැන කතා කරන්න ඕන.",
          my: "ဒီကာလအတွက် အကဲဖြတ်မှုအကြောင်း ပြောချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "はい、どうぞ。",
        reading: "Hai, douzo.",
        id: {
          id: "Ya, silakan.",
          en: "Yes, please go ahead.",
          ja: "はい、どうぞ。",
          zh: "好的，请。",
          ko: "네, 그러세요.",
          vi: "Vâng, mời anh/chị.",
          ru: "Да, пожалуйста.",
          ne: "हो, हजुर।",
          si: "ඔව්, කරුණාකර.",
          my: "ဟုတ်ကဲ့၊ ပါလျက်ပါ။",
        },
      },
      {
        speaker: "A",
        jp: "もくひょうをほぼたっせいできたとおもうのですが、ひょうかにはんえいされていないようにかんじました。",
        reading:
          "Mokuhyou wo hobo tassei dekita to omou no desu ga, hyouka ni han'ei sareteinai you ni kanjimashita.",
        id: {
          id: "Saya rasa hampir mencapai target, tapi saya merasa hal itu tidak tercermin di evaluasi.",
          en: "I feel like I nearly reached the target, but I don't think that's reflected in the evaluation.",
          ja: "目標にほぼ到達したと思うのですが、それが評価に反映されていない気がします。",
          zh: "我觉得几乎已经达到目标了，但感觉这在评估中没有体现出来。",
          ko: "목표에 거의 도달했다고 생각하는데, 그게 평가에 반영되지 않은 것 같아요.",
          vi: "Tôi cảm thấy gần đạt mục tiêu, nhưng lại thấy điều đó không được phản ánh trong đánh giá.",
          ru: "Мне кажется, я почти достиг цели, но чувствую, что это не отражено в оценке.",
          ne: "मलाई लक्ष्यको नजिक पुगेको जस्तो लाग्छ, तर त्यो मूल्यांकनमा प्रतिबिम्बित नभएको महसुस हुन्छ।",
          si: "ඉලක්කයට ආසන්නව ළඟාවුණා කියලා මට හැඟෙනවා, නමුත් ඒක ඇගයීමේ පිළිබිඹු වුණේ නෑ කියලා හැඟෙනවා.",
          my: "ပန်းတိုင်နီးပါးရောက်ခဲ့တယ်လို့ ခံစားရပေမယ့် အဲဒါက အကဲဖြတ်ချက်မှာ ထင်ဟပ်မလာဘူးလို့ ခံစားရပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "なるほど。げんいんをいっしょにかくにんしましょう。",
        reading: "Naruhodo. Gen'in wo isshoni kakunin shimashou.",
        id: {
          id: "Begitu ya. Mari kita periksa bersama alasannya.",
          en: "I see. Let's look into the reason together.",
          ja: "そうですか。一緒に原因を確認しましょう。",
          zh: "这样啊，我们一起来查一下原因吧。",
          ko: "그렇군요. 같이 원인을 확인해봅시다.",
          vi: "Ra vậy. Hãy cùng kiểm tra nguyên nhân nhé.",
          ru: "Понятно. Давайте вместе проверим причину.",
          ne: "हो र। कारण सँगै जाँच गरौं।",
          si: "එහෙමද. හේතුව එකට පරීක්ෂා කරමු.",
          my: "ဟုတ်လား။ အကြောင်းရင်းကို အတူတူစစ်ဆေးကြည့်ကြရအောင်။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。よろしくおねがいします。",
        reading: "Arigatou gozaimasu. Yoroshiku onegai shimasu.",
        id: {
          id: "Terima kasih. Mohon bantuannya.",
          en: "Thank you. I appreciate your support.",
          ja: "ありがとうございます。よろしくお願いします。",
          zh: "谢谢，请多关照。",
          ko: "감사합니다. 잘 부탁드립니다.",
          vi: "Cảm ơn. Mong được giúp đỡ.",
          ru: "Спасибо. Прошу вашей поддержки.",
          ne: "धन्यवाद। सहयोगको लागि अनुरोध।",
          si: "ස්තුතියි. සහයෝගය ඉල්ලමි.",
          my: "ကျေးဇူးတင်ပါတယ်။ ကူညီပေးပါရန် တောင်းဆိုပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Negosiasi Deadline Proyek",
      en: "Negotiating a Project Deadline",
      ja: "プロジェクト納期の交渉",
      zh: "协商项目截止日期",
      ko: "프로젝트 마감일 협상",
      vi: "Đàm phán hạn chót dự án",
      ru: "Переговоры о сроках проекта",
      ne: "परियोजनाको समयसीमा वार्ता",
      si: "ව්‍යාපෘති අවසාන දිනය සාකච්ඡා කිරීම",
      my: "စီမံကိန်းသတ်မှတ်ရက် ညှိနှိုင်းခြင်း",
    },
    level: "N2",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのプロジェクト、げんざいのスケジュールでは、きじつにまにあわないかもしれません。",
        reading:
          "Konkai no purojekuto, genzai no sukejuuru de wa, kijitsu ni maniawanai kamoshiremasen.",
        id: {
          id: "Proyek kali ini, dengan jadwal saat ini, sepertinya tidak akan tepat waktu.",
          en: "For this project, at the current pace, it seems we won't make the deadline.",
          ja: "今回のプロジェクトですが、現在のスケジュールでは間に合わなそうです。",
          zh: "这次的项目，按目前的进度，恐怕赶不上截止日期了。",
          ko: "이번 프로젝트는 지금 일정으로는 마감을 못 지킬 것 같아요.",
          vi: "Dự án lần này, với lịch trình hiện tại, có vẻ sẽ không kịp thời hạn.",
          ru: "Похоже, этот проект при текущем графике не уложится в срок.",
          ne: "यसपटकको परियोजना, हालको तालिकाअनुसार, समयमा पूरा नहुने जस्तो देखिन्छ।",
          si: "මෙම ව්‍යාපෘතිය, දැනට ඇති කාලසටහන අනුව, කාලසීමාව ඇතුළත අවසන් වේවි යැයි නොපෙනේ.",
          my: "ဒီစီမံကိန်း လက်ရှိအချိန်ဇယားနဲ့ဆို အချိန်မီမပြီးနိုင်တော့ဘူးလို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "どのくらいのおくれがしょうじそうですか。",
        reading: "Dono kurai no okure ga shoujisou desu ka.",
        id: {
          id: "Kira-kira berapa lama keterlambatannya?",
          en: "About how long is the delay?",
          ja: "遅延はどのくらいの見込みですか。",
          zh: "大概会延误多久？",
          ko: "지연이 대략 얼마나 될까요?",
          vi: "Trễ khoảng bao lâu?",
          ru: "Насколько примерно задержка?",
          ne: "ढिलाइ लगभग कति समय हो?",
          si: "ප්‍රමාදය කොපමණ වෙනවද?",
          my: "နှောင့်နှေးမှုက ဘယ်လောက်ကြာမလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "いっしゅうかんほど、よけいにかかりそうです。",
        reading: "Isshuukan hodo, yokeini kakarisou desu.",
        id: {
          id: "Sepertinya akan butuh tambahan sekitar satu minggu.",
          en: "It seems it will take about one more week.",
          ja: "あと1週間ほどかかりそうです。",
          zh: "看来还需要大约一周的时间。",
          ko: "앞으로 일주일 정도 더 걸릴 것 같아요.",
          vi: "Có vẻ sẽ cần thêm khoảng một tuần nữa.",
          ru: "Похоже, понадобится ещё около недели.",
          ne: "थप लगभग एक हप्ता लाग्ने जस्तो देखिन्छ।",
          si: "තව සතියක් විතර අවශ්‍ය වේවි වගේ.",
          my: "နောက်ထပ်တစ်ပတ်လောက် ထပ်လိုအပ်နိုင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "わかりました。クライアントに、じじょうをせつめいして、きじつをそうだんしてみます。",
        reading:
          "Wakarimashita. Kuraianto ni, jijou wo setsumei shite, kijitsu wo soudan shite mimasu.",
        id: {
          id: "Mengerti. Saya akan jelaskan situasinya ke klien, dan coba diskusikan soal deadline.",
          en: "Understood. I'll explain the situation to the client and try to discuss the deadline.",
          ja: "承知しました。クライアントに状況を説明し、納期について相談してみます。",
          zh: "明白了，我会向客户说明情况，并商量截止日期的事。",
          ko: "알겠습니다. 고객에게 상황을 설명하고 마감일에 대해 논의해보겠습니다.",
          vi: "Hiểu rồi. Tôi sẽ giải thích tình hình cho khách hàng và thử thảo luận về hạn chót.",
          ru: "Понятно. Я объясню ситуацию клиенту и постараюсь обсудить сроки.",
          ne: "बुझें। म ग्राहकलाई परिस्थिति व्याख्या गर्नेछु र समयसीमाबारे छलफल गर्ने प्रयास गर्नेछु।",
          si: "තේරුණා. මම සේවාදායකයාට තත්ත්වය පැහැදිලි කර, කාලසීමාව ගැන සාකච්ඡා කරන්න බලන්නම්.",
          my: "နားလည်ပါပြီ။ ဖောက်သည်ကို အခြေအနေရှင်းပြပြီး သတ်မှတ်ရက်နှင့်ပတ်သက်၍ ဆွေးနွေးကြည့်ပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。たすかります。",
        reading: "Arigatou gozaimasu. Tasukarimasu.",
        id: {
          id: "Terima kasih. Sangat membantu.",
          en: "Thank you. That's very helpful.",
          ja: "ありがとうございます。とても助かります。",
          zh: "谢谢，帮了大忙了。",
          ko: "감사합니다. 큰 도움이 됩니다.",
          vi: "Cảm ơn. Rất hữu ích.",
          ru: "Спасибо. Это очень помогло.",
          ne: "धन्यवाद। धेरै मद्दत भयो।",
          si: "ස්තුතියි. ගොඩක් උපකාරී වුණා.",
          my: "ကျေးဇူးတင်ပါတယ်။ အလွန်အထောက်အကူပြုပါတယ်။",
        },
      },
    ],
  },
  // ===== N1 new =====
  {
    title: {
      id: "Sambutan dalam Konferensi Bisnis",
      en: "Opening Remarks at a Business Conference",
      ja: "ビジネス会議での挨拶",
      zh: "商务会议开场致辞",
      ko: "비즈니스 컨퍼런스 인사말",
      vi: "Phát biểu khai mạc hội nghị kinh doanh",
      ru: "Приветственная речь на бизнес-конференции",
      ne: "व्यापार सम्मेलनमा स्वागत भाषण",
      si: "ව්‍යාපාරික සම්මන්ත්‍රණයක පිළිගැනීමේ කථාව",
      my: "စီးပွားရေးညီလာခံတွင် ကြိုဆိုစကားပြောခြင်း",
    },
    level: "N1",
    cat: {
      id: "Perkenalan",
      en: "Introductions",
      ja: "自己紹介",
      zh: "自我介绍",
      ko: "자기소개",
      vi: "Giới thiệu",
      ru: "Знакомство",
      ne: "परिचय",
      si: "හැඳින්වීම",
      my: "မိတ်ဆက်",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ほんじつは、おいそがしいなか、おあつまりいただき、まことにありがとうございます。",
        reading:
          "Honjitsu wa, oisogashii naka, oatsumari itadaki, makoto ni arigatou gozaimasu.",
        id: {
          id: "Hari ini, di tengah kesibukan Anda, terima kasih banyak sudah berkumpul.",
          en: "Thank you very much for gathering here today despite your busy schedules.",
          ja: "本日はお忙しい中お集まりいただき、ありがとうございます。",
          zh: "感谢各位在百忙之中前来参加今天的活动。",
          ko: "바쁘신 와중에 오늘 이렇게 모여주셔서 감사합니다.",
          vi: "Cảm ơn mọi người rất nhiều vì đã dành thời gian bận rộn để tập trung hôm nay.",
          ru: "Спасибо большое, что собрались сегодня, несмотря на занятость.",
          ne: "आज तपाईंहरूको व्यस्तताको बीचमा जम्मा हुनुभएकोमा धेरै धन्यवाद।",
          si: "අද, ඔබේ කාර්යබහුල කාලය මධ්‍යයේ එකතු වීම ගැන බොහෝම ස්තුතියි.",
          my: "ဒီနေ့ အလုပ်များနေတဲ့ကြားက စုစည်းလာကြတဲ့အတွက် အထူးကျေးဇူးတင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "とんでもございません。こちらこそ、このようなきかいをいただき、かんしゃしております。",
        reading:
          "Tondemo gozaimasen. Kochira koso, kono youna kikai wo itadaki, kansha shite orimasu.",
        id: {
          id: "Sama sekali tidak. Kami yang berterima kasih atas kesempatan seperti ini.",
          en: "Not at all. We're the ones who are grateful for an opportunity like this.",
          ja: "とんでもないです。このような機会をいただき、こちらこそありがとうございます。",
          zh: "完全不会，能有这样的机会，我们才要感谢您。",
          ko: "전혀요. 오히려 이런 기회를 주셔서 저희가 감사하죠.",
          vi: "Không có gì đâu. Chính chúng tôi mới là người phải cảm ơn vì cơ hội như thế này.",
          ru: "Вовсе нет. Это мы благодарны за такую возможность.",
          ne: "बिल्कुलै होइन। यस्तो अवसरका लागि हामी नै धन्यवादी छौं।",
          si: "කිසිසේත්ම නෑ. මෙවැනි අවස්ථාවක් ලබාදීම ගැන ස්තුති කළ යුත්තේ අපිමයි.",
          my: "လုံးဝမဟုတ်ပါဘူး။ ဒီလိုအခွင့်အရေးအတွက် ကျေးဇူးတင်ရမှာက ကျွန်ုပ်တို့ပါ။",
        },
      },
      {
        speaker: "A",
        jp: "さっそくですが、ほんじつのぎだいについて、せつめいさせていただきます。",
        reading:
          "Sassoku desu ga, honjitsu no gidai ni tsuite, setsumei sasete itadakimasu.",
        id: {
          id: "Langsung saja, izinkan saya menjelaskan tentang agenda hari ini.",
          en: "Without further ado, allow me to explain today's agenda.",
          ja: "早速ですが、本日の議題についてご説明します。",
          zh: "那我们开始吧，我先说明一下今天的议程。",
          ko: "바로 오늘의 안건에 대해 설명드리겠습니다.",
          vi: "Không dài dòng nữa, cho phép tôi trình bày về chương trình nghị sự hôm nay.",
          ru: "Без лишних слов, позвольте объяснить повестку дня.",
          ne: "सीधै, आजको एजेन्डाबारे व्याख्या गर्न दिनुहोस्।",
          si: "සෘජුවම, අද කාරක සටහන ගැන පැහැදිලි කරන්න ඉඩ දෙන්න.",
          my: "ချက်ချင်းပါပဲ၊ ဒီနေ့ရဲ့ဆွေးနွေးစရာများကို ရှင်းပြခွင့်ပြုပါ။",
        },
      },
      {
        speaker: "B",
        jp: "よろしくおねがいいたします。",
        reading: "Yoroshiku onegai itashimasu.",
        id: {
          id: "Mohon bimbingannya.",
          en: "I look forward to your guidance.",
          ja: "ご指導よろしくお願いします。",
          zh: "请多多指教。",
          ko: "많은 지도 부탁드립니다.",
          vi: "Mong được chỉ dẫn.",
          ru: "Прошу вашего руководства.",
          ne: "मार्गदर्शनको लागि अनुरोध।",
          si: "මඟපෙන්වීම ඉල්ලමි.",
          my: "လမ်းညွှန်ပေးပါရန် တောင်းဆိုပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "では、はじめさせていただきます。",
        reading: "Dewa, hajimesasete itadakimasu.",
        id: {
          id: "Baiklah, izinkan saya memulai.",
          en: "Alright, let me begin.",
          ja: "それでは、始めさせていただきます。",
          zh: "好的，那我开始了。",
          ko: "그럼 시작하겠습니다.",
          vi: "Được rồi, cho phép tôi bắt đầu.",
          ru: "Хорошо, позвольте мне начать.",
          ne: "ठीक छ, मलाई सुरु गर्न दिनुहोस्।",
          si: "හරි, මට පටන් ගන්න ඉඩ දෙන්න.",
          my: "ကောင်းပါပြီ၊ စတင်ခွင့်ပြုပါ။",
        },
      },
    ],
  },
  {
    title: {
      id: "Mengucapkan Selamat Tinggal Setelah Mutasi",
      en: "Saying Goodbye After a Transfer",
      ja: "異動後の挨拶",
      zh: "调职后的告别",
      ko: "인사 발령 후 작별 인사",
      vi: "Lời tạm biệt sau khi thuyên chuyển",
      ru: "Прощание после перевода",
      ne: "सरुवा पछि बिदाइ",
      si: "ස්ථාන මාරුවෙන් පසු සමුගැනීම",
      my: "ရာထူးပြောင်းရွှေ့ပြီးနောက် နှုတ်ဆက်ခြင်း",
    },
    level: "N1",
    cat: {
      id: "Perkenalan",
      en: "Introductions",
      ja: "自己紹介",
      zh: "自我介绍",
      ko: "자기소개",
      vi: "Giới thiệu",
      ru: "Знакомство",
      ne: "परिचय",
      si: "හැඳින්වීම",
      my: "မိတ်ဆက်",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ながらく、たいへんおせわになりました。らいげつから、おおさかししゃにてんきんすることになりました。",
        reading:
          "Nagaraku, taihen osewa ni narimashita. Raigetsu kara, Oosaka shisha ni tenkin suru koto ni narimashita.",
        id: {
          id: "Sudah lama, saya banyak dibantu oleh Anda semua. Mulai bulan depan, saya akan dimutasi ke kantor cabang Osaka.",
          en: "You've all helped me so much over the years. Starting next month, I'll be transferred to the Osaka branch office.",
          ja: "長い間、大変お世話になりました。来月から大阪支店に異動になります。",
          zh: "一直以来承蒙大家照顾，非常感谢。从下个月起，我将调往大阪分公司。",
          ko: "그동안 정말 많은 도움을 받았습니다. 다음 달부터 오사카 지사로 발령이 났습니다.",
          vi: "Bấy lâu nay tôi đã được mọi người giúp đỡ rất nhiều. Từ tháng sau, tôi sẽ được thuyên chuyển đến chi nhánh Osaka.",
          ru: "Долгое время вы все мне очень помогали. С следующего месяца меня переводят в филиал в Осаке.",
          ne: "लामो समयदेखि, तपाईंहरू सबैबाट धेरै मद्दत पाएँ। अर्को महिनादेखि, म ओसाका शाखा कार्यालयमा सरुवा हुनेछु।",
          si: "බොහෝ කාලයක් තිස්සේ, ඔබ සියලුදෙනාගෙන් මට විශාල සහයෝගයක් ලැබුණා. ලබන මාසේ ඉඳන්, මම ඔසාකා ශාඛා කාර්යාලයට මාරු වෙනවා.",
          my: "ကြာမြင့်စွာ အားလုံးကနေ များစွာအကူအညီရခဲ့ပါတယ်။ လာမည့်လကစပြီး အိုဆာကာ ရုံးခွဲသို့ ပြောင်းရွှေ့ရတော့မှာပါ။",
        },
      },
      {
        speaker: "B",
        jp: "それはおめでとうございます。これまで、ほんとうにありがとうございました。",
        reading:
          "Sore wa omedetou gozaimasu. Korekara mo, hontou ni arigatou gozaimashita.",
        id: {
          id: "Itu selamat ya. Sungguh terima kasih untuk semuanya selama ini.",
          en: "Congratulations. Thank you so much for everything up until now.",
          ja: "おめでとうございます。今まで本当にありがとうございました。",
          zh: "恭喜您。一直以来真的非常感谢。",
          ko: "축하드려요. 그동안 정말 감사했습니다.",
          vi: "Chúc mừng nhé. Thật sự cảm ơn vì tất cả mọi thứ từ trước đến giờ.",
          ru: "Поздравляю. Спасибо вам большое за всё это время.",
          ne: "बधाई छ। अहिलेसम्मका सबै कुराका लागि साँच्चै धन्यवाद।",
          si: "සුබ පැතුම්. මේ කාලය පුරාම ඔබ කළ සියල්ලට ඉතාම ස්තුතියි.",
          my: "ဂုဏ်ယူပါတယ်နော်။ ဒီအချိန်ထိ အားလုံးအတွက် အထူးကျေးဇူးတင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "みなさまとごいっしょできて、たいへんこうふくでした。",
        reading: "Minasama to goissho dekite, taihen koufuku deshita.",
        id: {
          id: "Bisa bersama Anda semua adalah hal yang sangat membahagiakan.",
          en: "Being able to work with all of you has made me very happy.",
          ja: "皆さんとご一緒できて、とても幸せです。",
          zh: "能和大家在一起，我感到非常幸福。",
          ko: "여러분과 함께할 수 있어서 정말 행복합니다.",
          vi: "Được ở cùng mọi người là một điều rất hạnh phúc.",
          ru: "Быть рядом со всеми вами — это большое счастье.",
          ne: "तपाईंहरू सबैसँग हुन पाउनु धेरै खुसीको कुरा हो।",
          si: "ඔබ සියලුදෙනා සමඟ සිටීම ඉතාම සතුටක්.",
          my: "အားလုံးနဲ့အတူရှိနိုင်တာ အလွန်ပျော်ရွှင်စရာပါ။",
        },
      },
      {
        speaker: "B",
        jp: "あたらしいばしょでも、ごかつやくをきたいしております。",
        reading: "Atarashii basho de mo, gokatsuyaku wo kitai shite orimasu.",
        id: {
          id: "Di tempat baru pun, kami menantikan kiprah Anda.",
          en: "We look forward to your success at your new place too.",
          ja: "新しい場所でのご活躍を楽しみにしています。",
          zh: "我们也期待您在新岗位大展身手。",
          ko: "새로운 곳에서도 활약을 기대하겠습니다.",
          vi: "Ở nơi mới, chúng tôi cũng mong chờ sự thể hiện của anh/chị.",
          ru: "Мы будем ждать ваших успехов и на новом месте.",
          ne: "नयाँ ठाउँमा पनि तपाईंको सक्रियताको प्रतीक्षा गर्दैछौं।",
          si: "අලුත් තැනකදීත් ඔබේ ක්‍රියාකාරීත්වය අපි බලාපොරොත්තුවෙන් ඉන්නවා.",
          my: "နေရာသစ်မှာလည်း သင့်ရဲ့ ပါဝင်ဆောင်ရွက်မှုကို မျှော်လင့်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "ありがとうございます。これからも、おつきあいいただければさいわいです。",
        reading:
          "Arigatou gozaimasu. Korekara mo, otsukiai itadakereba saiwai desu.",
        id: {
          id: "Terima kasih. Saya akan senang jika ke depannya hubungan ini tetap terjalin.",
          en: "Thank you. I'd be glad if this relationship continues going forward.",
          ja: "ありがとうございます。今後もこの関係が続けば嬉しいです。",
          zh: "谢谢，希望今后这段关系能继续保持下去。",
          ko: "감사합니다. 앞으로도 이 관계가 계속되면 좋겠어요.",
          vi: "Cảm ơn. Tôi sẽ rất vui nếu mối quan hệ này tiếp tục được duy trì.",
          ru: "Спасибо. Буду рад, если эти отношения продолжатся в будущем.",
          ne: "धन्यवाद। भविष्यमा पनि यो सम्बन्ध कायम रहे खुसी हुनेछु।",
          si: "ස්තුතියි. ඉදිරියේදීත් මේ සම්බන්ධතාව පවතිනවා නම් සතුටුයි.",
          my: "ကျေးဇူးတင်ပါတယ်။ နောင်တွင်လည်း ဒီဆက်ဆံရေးဆက်ရှိနေရင် ဝမ်းသာပါလိမ့်မယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Membahas Filosofi Kuliner dengan Chef",
      en: "Discussing Culinary Philosophy with a Chef",
      ja: "シェフと料理哲学について語る",
      zh: "与主厨探讨烹饪理念",
      ko: "셰프와 요리 철학 이야기",
      vi: "Trò chuyện với đầu bếp về triết lý ẩm thực",
      ru: "Беседа с шеф-поваром о философии кухни",
      ne: "सेफसँग खानाको दर्शनबारे कुरा गर्ने",
      si: "සූපශාස්ත්‍රඥයා සමඟ ආහාර දර්ශනය ගැන කතා කිරීම",
      my: "ဟင်းချက်ဆရာနှင့် ချက်ပြုတ်ရေးအယူအဆအကြောင်းပြောဆိုခြင်း",
    },
    level: "N1",
    cat: {
      id: "Makanan",
      en: "Food",
      ja: "食べ物",
      zh: "美食",
      ko: "음식",
      vi: "Ẩm thực",
      ru: "Еда",
      ne: "खाना",
      si: "ආහාර",
      my: "အစားအစာ",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "シェフのおりょうりには、なにかとくべつなこだわりがあるのでしょうか。",
        reading:
          "Shefu no oryouri ni wa, nanika tokubetsuna kodawari ga aru no deshou ka.",
        id: {
          id: "Apakah masakan Anda sebagai chef memiliki suatu prinsip khusus?",
          en: "As a chef, does your cooking follow a particular principle?",
          ja: "シェフとして、お料理に何か特別なこだわりはありますか。",
          zh: "您作为主厨，做菜有什么特别的原则吗？",
          ko: "셰프로서 요리에 특별한 원칙이 있으신가요?",
          vi: "Là một đầu bếp, món ăn của anh/chị có nguyên tắc đặc biệt nào không?",
          ru: "Есть ли у вас как у шеф-повара особые принципы в приготовлении блюд?",
          ne: "सेफको रूपमा तपाईंको खानामा कुनै विशेष सिद्धान्त छ?",
          si: "සූපශාස්ත්‍රඥයෙකු ලෙස ඔබේ ආහාරවලට විශේෂ මූලධර්මයක් තියෙනවද?",
          my: "ဟင်းချက်ဆရာအနေနဲ့ သင့်ဟင်းလျာတွေမှာ အထူးအခြေခံမူရှိပါသလား။",
        },
      },
      {
        speaker: "B",
        jp: "そぼくなしざいをいかすことを、もっともたいせつにしております。",
        reading:
          "Sobokuna shizai wo ikasu koto wo, mottomo taisetsu ni shite orimasu.",
        id: {
          id: "Saya paling mengutamakan untuk memaksimalkan bahan baku yang sederhana.",
          en: "What I prioritize most is bringing out the best in simple ingredients.",
          ja: "シンプルな素材の良さを最大限引き出すことを一番大切にしています。",
          zh: "我最重视的是最大限度地发挥简单食材的本味。",
          ko: "저는 단순한 재료의 맛을 최대한 살리는 것을 가장 중요하게 생각해요.",
          vi: "Điều tôi ưu tiên nhất là phát huy tối đa nguyên liệu đơn giản.",
          ru: "Больше всего я стремлюсь максимально раскрыть простые ингредиенты.",
          ne: "मलाई सरल सामग्रीको स्वादलाई अधिकतम बनाउनु सबैभन्दा महत्त्वपूर्ण लाग्छ।",
          si: "සරල අමුද්‍රව්‍යවල රසය උපරිම කිරීමට තමයි මම වැඩිම ප්‍රමුඛත්වය දෙන්නේ.",
          my: "ရိုးရှင်းသောပါဝင်ပစ္စည်းများ၏ အကောင်းဆုံးအရသာကို ထုတ်ဖော်ဖို့ အများဆုံးအလေးထားပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "それは、どういういみでしょうか。",
        reading: "Sore wa, dou iu imi deshou ka.",
        id: {
          id: "Apa maksudnya itu?",
          en: "What do you mean by that?",
          ja: "それはどういう意味ですか。",
          zh: "那是什么意思？",
          ko: "그게 무슨 뜻인가요?",
          vi: "Ý đó là gì vậy?",
          ru: "Что это значит?",
          ne: "त्यसको अर्थ के हो?",
          si: "ඒකෙන් අදහස් වෙන්නේ මොකක්ද?",
          my: "ဒါဆိုလိုတာက ဘာလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "ふくざつなあじつけよりも、しざいほんらいのあじをひきだすことに、せんねんしているということです。",
        reading:
          "Fukuzatsuna ajitsuke yori mo, shizai honrai no aji wo hikidasu koto ni, sennen shite iru to iu koto desu.",
        id: {
          id: "Maksudnya, saya berkonsentrasi untuk mengeluarkan rasa asli bahan, daripada bumbu yang rumit.",
          en: "What I mean is, I focus on bringing out the ingredients' true flavor rather than using complicated seasoning.",
          ja: "つまり、複雑な調味料よりも、素材本来の味を引き出すことに集中しています。",
          zh: "也就是说，比起复杂的调味，我更专注于呈现食材本身的味道。",
          ko: "즉, 복잡한 양념보다는 재료 본연의 맛을 살리는 데 집중하고 있어요.",
          vi: "Ý là, tôi tập trung làm nổi bật hương vị nguyên bản của nguyên liệu, hơn là dùng gia vị phức tạp.",
          ru: "То есть, я сосредотачиваюсь на раскрытии натурального вкуса ингредиентов, а не на сложных приправах.",
          ne: "अर्थात्, जटिल मसलाभन्दा सामग्रीको मौलिक स्वाद निकाल्नमा म केन्द्रित हुन्छु।",
          si: "අදහස් වන්නේ, සංකීර්ණ කුළුබඩුවලට වඩා අමුද්‍රව්‍යවල මුල් රසය එළියට ගැනීමට මම අවධානය යොමු කරනවා.",
          my: "ဆိုလိုတာက ရှုပ်ထွေးတဲ့ ဟင်းခတ်အမွှေးအကြိုင်ထက် ပါဝင်ပစ္စည်းရဲ့ မူလအရသာကို ဖော်ထုတ်ဖို့ အာရုံစိုက်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "なるほど。そのこだわりが、このりょうりのおいしさをささえているんですね。",
        reading:
          "Naruhodo. Sono kodawari ga, kono ryouri no oishisa wo sasaete irun desu ne.",
        id: {
          id: "Begitu ya. Prinsip itu yang mendukung kelezatan masakan ini ya.",
          en: "I see. So that principle is what makes this dish so delicious.",
          ja: "そうですか。そのこだわりがこの料理のおいしさを支えているんですね。",
          zh: "原来如此，正是这个理念成就了这道菜的美味。",
          ko: "그렇군요. 그 원칙이 이 요리의 맛을 뒷받침하는 거군요.",
          vi: "Ra vậy. Chính nguyên tắc đó làm nên vị ngon của món ăn này.",
          ru: "Понятно. Значит, именно этот принцип и делает это блюдо таким вкусным.",
          ne: "हो र। त्यही सिद्धान्तले यो खानाको स्वादिष्टतालाई साथ दिएको रहेछ।",
          si: "එහෙමද. ඒ මූලධර්මය තමයි මේ ආහාරයේ රසට උපකාරී වෙන්නේ.",
          my: "ဟုတ်လား။ ဒီအခြေခံမူကပဲ ဒီဟင်းလျာရဲ့ အရသာကို ထောက်ကူပေးနေတာပေါ့။",
        },
      },
    ],
  },
  {
    title: {
      id: "Diskusi tentang Keberlanjutan Industri Makanan",
      en: "Discussing Sustainability in the Food Industry",
      ja: "食品業界の持続可能性について",
      zh: "讨论食品产业的可持续性",
      ko: "식품 산업의 지속가능성 논의",
      vi: "Thảo luận về tính bền vững của ngành thực phẩm",
      ru: "Обсуждение устойчивости пищевой промышленности",
      ne: "खाद्य उद्योगको दिगोपनबारे छलफल",
      si: "ආහාර කර්මාන්තයේ තිරසාරභාවය පිළිබඳ සාකච්ඡාව",
      my: "အစားအစာလုပ်ငန်း ရေရှည်တည်တံ့မှုအကြောင်း ဆွေးနွေးခြင်း",
    },
    level: "N1",
    cat: {
      id: "Makanan",
      en: "Food",
      ja: "食べ物",
      zh: "美食",
      ko: "음식",
      vi: "Ẩm thực",
      ru: "Еда",
      ne: "खाना",
      si: "ආහාර",
      my: "အစားအစာ",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "しょくひんろすのもんだいについて、どうおもわれますか。",
        reading: "Shokuhin rosu no mondai ni tsuite, dou omowaremasu ka.",
        id: {
          id: "Apa pendapat Anda mengenai masalah food waste?",
          en: "What's your opinion on the issue of food waste?",
          ja: "食品廃棄の問題についてどう思いますか。",
          zh: "您对食物浪费问题有什么看法？",
          ko: "음식물 쓰레기 문제에 대해 어떻게 생각하시나요?",
          vi: "Anh/chị nghĩ gì về vấn đề lãng phí thực phẩm?",
          ru: "Что вы думаете о проблеме пищевых отходов?",
          ne: "खाना बर्बादीको समस्याबारे तपाईंको विचार के छ?",
          si: "ආහාර නාස්තිය පිළිබඳ ඔබේ අදහස මොකක්ද?",
          my: "အစားအသောက်ဖြုန်းတီးမှုပြဿနာအကြောင်း ဘယ်လိုထင်ပါသလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "せかいてきにみて、たいへんおもいかだいだとかんじています。",
        reading: "Sekaiteki ni mite, taihen omoi kadai da to kanjite imasu.",
        id: {
          id: "Secara global, saya merasa ini adalah isu yang sangat berat.",
          en: "Globally, I feel this is a very serious issue.",
          ja: "世界的に見て、これは非常に重い問題だと感じます。",
          zh: "从全球来看，我觉得这是一个非常严峻的问题。",
          ko: "전 세계적으로 봤을 때 이건 매우 무거운 문제라고 느껴요.",
          vi: "Nhìn chung trên toàn cầu, tôi cảm thấy đây là một vấn đề rất nghiêm trọng.",
          ru: "В глобальном масштабе я чувствую, что это очень серьёзная проблема.",
          ne: "विश्वव्यापी रूपमा, यो धेरै गम्भीर मुद्दा हो जस्तो लाग्छ।",
          si: "ගෝලීයව බැලුවහම, මේක ඉතාම බරපතළ ගැටලුවක් කියලා මට හැඟෙනවා.",
          my: "ကမ္ဘာလုံးဆိုင်ရာအားဖြင့် ဒါက အလွန်ကြီးမားသောပြဿနာလို့ ခံစားရပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "なにか、かいけつにむけて、こうりつできることはあるのでしょうか。",
        reading:
          "Nanika, kaiketsu ni mukete, kouritsu dekiru koto wa aru no deshou ka.",
        id: {
          id: "Apakah ada hal yang bisa dilakukan menuju solusi?",
          en: "Is there anything that can be done toward a solution?",
          ja: "解決に向けて何かできることはありますか。",
          zh: "有什么可以做的来解决这个问题吗？",
          ko: "해결을 위해 할 수 있는 일이 있을까요?",
          vi: "Có điều gì có thể làm để hướng tới giải pháp không?",
          ru: "Есть ли что-то, что можно сделать для решения этой проблемы?",
          ne: "समाधानका लागि केही गर्न सकिन्छ?",
          si: "විසඳුමකට කළ හැකි දෙයක් තියෙනවද?",
          my: "ဖြေရှင်းရန် လုပ်နိုင်တဲ့ဟာရှိပါသလား။",
        },
      },
      {
        speaker: "B",
        jp: "しょうひしゃひとりひとりが、ひつようなりょうだけをこうにゅうするいしきをもつことが、たいせつだとかんがえます。",
        reading:
          "Shouhisha hitorihitori ga, hitsuyouna ryou dake wo kounyuu suru ishiki wo motsu koto ga, taisetsu da to kangaemasu.",
        id: {
          id: "Saya pikir penting bagi setiap konsumen untuk memiliki kesadaran membeli hanya jumlah yang diperlukan.",
          en: "I think it's important for every consumer to be conscious of buying only what's needed.",
          ja: "消費者一人ひとりが必要な分だけ買う意識を持つことが大切だと思います。",
          zh: "我认为每位消费者只购买所需数量的意识很重要。",
          ko: "소비자 한 사람 한 사람이 필요한 만큼만 구매하는 의식을 갖는 것이 중요하다고 생각해요.",
          vi: "Tôi nghĩ quan trọng là mỗi người tiêu dùng có ý thức chỉ mua đủ số lượng cần thiết.",
          ru: "Я думаю, важно, чтобы каждый потребитель осознанно покупал только нужное количество.",
          ne: "मलाई लाग्छ हरेक उपभोक्ताले आवश्यक मात्र मात्रा किन्ने चेतना राख्नु महत्त्वपूर्ण छ।",
          si: "හැම පාරිභෝගිකයෙක්ම අවශ්‍ය ප්‍රමාණය පමණක් මිලදී ගැනීමේ දැනුවත්භාවයක් තිබීම වැදගත් කියලා මම හිතනවා.",
          my: "စားသုံးသူတိုင်းက လိုအပ်သလောက်သာ ဝယ်ယူမည့်သတိရှိမှု ရှိသင့်တယ်လို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "それにくわえて、きぎょうがわのとりくみも、もとめられているとおもいます。",
        reading:
          "Sore ni kuwaete, kigyougawa no torikumi mo, motomerarete iru to omoimasu.",
        id: {
          id: "Selain itu, saya rasa upaya dari pihak perusahaan juga dituntut.",
          en: "On top of that, I think efforts from companies are also required.",
          ja: "それに加えて、企業側の取り組みも求められると思います。",
          zh: "除此之外，我认为企业方面也需要付出努力。",
          ko: "그 외에도 기업 측의 노력도 요구된다고 생각해요.",
          vi: "Ngoài ra, tôi nghĩ nỗ lực từ phía doanh nghiệp cũng được yêu cầu.",
          ru: "Кроме того, я думаю, требуются усилия и со стороны компаний.",
          ne: "त्यसबाहेक, कम्पनीको पक्षबाट पनि प्रयास आवश्यक छ जस्तो लाग्छ।",
          si: "ඒ වගේම, සමාගම් පැත්තෙන් උත්සාහයක්ද අවශ්‍යයි කියලා මම හිතනවා.",
          my: "ထို့အပြင် ကုမ္ပဏီဘက်ကလည်း ကြိုးပမ်းအားထုတ်မှု လိုအပ်တယ်လို့ ထင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Debat Kebijakan Infrastruktur Transportasi",
      en: "Debating Transportation Infrastructure Policy",
      ja: "交通インフラ政策の議論",
      zh: "讨论交通基础设施政策",
      ko: "교통 인프라 정책 토론",
      vi: "Tranh luận về chính sách hạ tầng giao thông",
      ru: "Дискуссия о политике транспортной инфраструктуры",
      ne: "यातायात पूर्वाधार नीतिबारे बहस",
      si: "ප්‍රවාහන යටිතල ප්‍රතිපත්තිය පිළිබඳ විවාදය",
      my: "သယ်ယူပို့ဆောင်ရေးအခြေခံအဆောက်အအုံ မူဝါဒဆွေးနွေးခြင်း",
    },
    level: "N1",
    cat: {
      id: "Transportasi",
      en: "Transportation",
      ja: "交通",
      zh: "交通",
      ko: "교통",
      vi: "Giao thông",
      ru: "Транспорт",
      ne: "यातायात",
      si: "ප්‍රවාහනය",
      my: "သယ်ယူပို့ဆောင်ရေး",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "こうつうインフラのせいびに、もっとよさんをかけるべきだという、いけんについてどうおもいますか。",
        reading:
          "Koutsuu infura no seibi ni, motto yosan wo kakeru beki da to iu, iken ni tsuite dou omoimasu ka.",
        id: {
          id: "Bagaimana pendapat Anda tentang pendapat bahwa pemerintah seharusnya mengalokasikan lebih banyak anggaran untuk pengembangan infrastruktur transportasi?",
          en: "What do you think about the view that the government should allocate more budget to developing transportation infrastructure?",
          ja: "政府が交通インフラ整備にもっと予算を割くべきだという意見について、どう思いますか。",
          zh: "您对政府应该拨更多预算发展交通基础设施这一观点有什么看法？",
          ko: "정부가 교통 인프라 개발에 더 많은 예산을 배정해야 한다는 의견에 대해 어떻게 생각하세요?",
          vi: "Anh/chị nghĩ gì về ý kiến cho rằng chính phủ nên phân bổ nhiều ngân sách hơn cho phát triển hạ tầng giao thông?",
          ru: "Что вы думаете о мнении, что правительству следует выделять больше бюджета на развитие транспортной инфраструктуры?",
          ne: "सरकारले यातायात पूर्वाधार विकासका लागि थप बजेट छुट्याउनुपर्छ भन्ने विचारबारे तपाईंको के भनाइ छ?",
          si: "රජය ප්‍රවාහන යටිතල පහසුකම් සංවර්ධනයට වැඩි අයවැයක් වෙන් කළ යුතුයි යන අදහස ගැන ඔබ සිතන්නේ කුමක්ද?",
          my: "အစိုးရသည် သယ်ယူပို့ဆောင်ရေးအခြေခံအဆောက်အအုံဖွံ့ဖြိုးရေးအတွက် ဘတ်ဂျက်ပိုမိုသုံးစွဲသင့်သည်ဟူသောအမြင်ကို ဘယ်လိုထင်ပါသလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "きほんてきには、さんせいです。ただ、ゆうせんじゅんいをみさだめることが、かかせないとおもいます。",
        reading:
          "Kihontekini wa, sansei desu. Tada, yuusen jun'i wo misadameru koto ga, kakasenai to omoimasu.",
        id: {
          id: "Secara dasar, saya setuju. Tapi, saya rasa menentukan urutan prioritas itu tidak bisa dihindari.",
          en: "Basically, I agree. But I think setting priorities is unavoidable.",
          ja: "基本的には賛成です。ただ、優先順位を決めることは避けられないと思います。",
          zh: "基本上我是同意的，但我觉得确定优先顺序是不可避免的。",
          ko: "기본적으로는 동의합니다. 다만 우선순위를 정하는 것은 피할 수 없다고 생각해요.",
          vi: "Về cơ bản tôi đồng ý. Nhưng tôi nghĩ việc xác định thứ tự ưu tiên là không thể tránh khỏi.",
          ru: "В целом я согласен. Но думаю, определение приоритетов неизбежно.",
          ne: "आधारभूत रूपमा, म सहमत छु। तर, प्राथमिकता क्रम निर्धारण गर्नु अपरिहार्य छ जस्तो लाग्छ।",
          si: "මූලිකවම, මම එකඟයි. නමුත් ප්‍රමුඛතා අනුපිළිවෙළ තීරණය කිරීම වැළැක්විය නොහැකියි කියලා මම හිතනවා.",
          my: "အခြေခံအားဖြင့် သဘောတူပါတယ်။ ဒါပေမဲ့ ဦးစားပေးအစီအစဉ်ချမှတ်ခြင်းက မရှောင်လွဲနိုင်ဘူးလို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "たとえば、どのようなぶんやがゆうせんされるべきでしょうか。",
        reading: "Tatoeba, dono youna bun'ya ga yuusen sareru beki deshou ka.",
        id: {
          id: "Misalnya, bidang seperti apa yang seharusnya diprioritaskan?",
          en: "For example, what areas should be prioritized?",
          ja: "例えば、どのような分野を優先すべきでしょうか。",
          zh: "比如说，应该优先考虑哪些领域？",
          ko: "예를 들어, 어떤 분야를 우선시해야 할까요?",
          vi: "Ví dụ, lĩnh vực nào nên được ưu tiên?",
          ru: "Например, какие направления следует считать приоритетными?",
          ne: "उदाहरणका लागि, कस्तो क्षेत्रलाई प्राथमिकता दिनुपर्छ?",
          si: "උදාහරණයක් ලෙස, කුමන ක්ෂේත්‍රවලට ප්‍රමුඛත්වය දිය යුතුද?",
          my: "ဥပမာ ဘယ်နယ်ပယ်ကို ဦးစားပေးသင့်ပါသလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "ちほうのこうつうもうのかいぜんが、もっともきんきゅうせいがたかいとかんがえます。",
        reading:
          "Chihou no koutsuumou no kaizen ga, mottomo kinkyuusei ga takai to kangaemasu.",
        id: {
          id: "Saya pikir perbaikan jaringan transportasi daerah memiliki tingkat urgensi yang paling tinggi.",
          en: "I think improving the regional transportation network is the most urgent priority.",
          ja: "地方の交通網の整備が最も緊急性が高いと思います。",
          zh: "我认为改善地方交通网络的紧迫性最高。",
          ko: "지역 교통망 개선이 가장 시급하다고 생각합니다.",
          vi: "Tôi nghĩ cải thiện mạng lưới giao thông khu vực là điều cấp thiết nhất.",
          ru: "Я считаю, что улучшение региональной транспортной сети имеет наивысший приоритет.",
          ne: "मलाई लाग्छ क्षेत्रीय यातायात सञ्जाल सुधार सबैभन्दा जरुरी छ।",
          si: "ප්‍රාදේශීය ප්‍රවාහන ජාලය වැඩිදියුණු කිරීම වඩාත්ම හදිසි කාරණාව කියලා මම හිතනවා.",
          my: "ဒေသဆိုင်ရာသယ်ယူပို့ဆောင်ရေးကွန်ရက် ပြုပြင်တိုးတက်မှုသည် အရေးအကြီးဆုံးဖြစ်တယ်လို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "なるほど、ちいきかんのかくさをちぢめることが、かぎになりそうですね。",
        reading:
          "Naruhodo, chiikikan no kakusa wo chijimeru koto ga, kagi ni narisou desu ne.",
        id: {
          id: "Begitu ya, sepertinya mengecilkan kesenjangan antar daerah akan jadi kuncinya.",
          en: "I see. Narrowing the gap between regions does seem to be the key.",
          ja: "なるほど、地域間格差を縮めることが鍵になりそうですね。",
          zh: "原来如此，缩小地区差距似乎是关键。",
          ko: "그렇군요, 지역 간 격차를 줄이는 게 핵심이 될 것 같네요.",
          vi: "Ra vậy, có vẻ việc thu hẹp khoảng cách giữa các vùng sẽ là chìa khóa.",
          ru: "Понятно, похоже, что сокращение разрыва между регионами станет ключевым решением.",
          ne: "हो, क्षेत्रबीचको खाडल घटाउनु नै मुख्य कुरा हुने देखिन्छ।",
          si: "එහෙමද, ප්‍රදේශ අතර පරතරය අඩු කිරීම ප්‍රධාන කාරණය වෙනවා වගේ.",
          my: "ဟုတ်လား၊ ဒေသများကြား ကွာဟချက်ကို လျှော့ချခြင်းက အဓိကသော့ချက်ဖြစ်လာလိမ့်မယ်လို့ ထင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Investigasi Insiden Penundaan Besar",
      en: "Investigating a Major Delay Incident",
      ja: "大規模遅延事故の調査",
      zh: "调查重大延误事故",
      ko: "대규모 지연 사고 조사",
      vi: "Điều tra sự cố chậm trễ lớn",
      ru: "Расследование крупной задержки",
      ne: "ठूलो ढिलाइ घटनाको अनुसन्धान",
      si: "මහා ප්‍රමාද සිද්ධියක් පිළිබඳ විමර්ශනය",
      my: "ကြီးမားသောနှောင့်နှေးမှုအဖြစ်အပျက် စုံစမ်းစစ်ဆေးခြင်း",
    },
    level: "N1",
    cat: {
      id: "Transportasi",
      en: "Transportation",
      ja: "交通",
      zh: "交通",
      ko: "교통",
      vi: "Giao thông",
      ru: "Транспорт",
      ne: "यातायात",
      si: "ප්‍රවාහනය",
      my: "သယ်ယူပို့ဆောင်ရေး",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのおおはばなうんこうみだれについて、げんいんはあきらかになったのでしょうか。",
        reading:
          "Konkai no oohabana unkou midare ni tsuite, gen'in wa akiraka ni nattan deshou ka.",
        id: {
          id: "Mengenai gangguan operasional besar kali ini, apakah penyebabnya sudah jelas?",
          en: "Regarding this major operational disruption, has the cause been identified?",
          ja: "今回の大規模な運行障害について、原因は判明していますか。",
          zh: "关于这次的重大运营故障，原因已经查清了吗？",
          ko: "이번 대규모 운행 장애에 대해 원인이 밝혀졌나요?",
          vi: "Về sự cố vận hành lớn lần này, nguyên nhân đã rõ chưa?",
          ru: "Что касается этого крупного сбоя в работе, причина уже выяснена?",
          ne: "यसपटकको ठूलो सञ्चालन अवरोधको कारण स्पष्ट भइसक्यो?",
          si: "මෙම වර මහා මෙහෙයුම් බාධාව සම්බන්ධයෙන්, හේතුව පැහැදිලිද?",
          my: "ဒီတစ်ကြိမ် ကြီးမားသော လုပ်ငန်းလည်ပတ်မှုပျက်ကွက်မှုနှင့်ပတ်သက်၍ အကြောင်းရင်းကို ရှင်းလင်းပြီလား။",
        },
      },
      {
        speaker: "B",
        jp: "せつびのこしょうが、しゅなげんいんとみられていますが、げんざいくわしくちょうさしております。",
        reading:
          "Setsubi no koshou ga, shu na gen'in to mirarete imasu ga, genzai kuwashiku chousa shite orimasu.",
        id: {
          id: "Kerusakan peralatan dianggap sebagai penyebab utama, namun saat ini kami sedang meneliti secara detail.",
          en: "Equipment failure is considered the main cause, but we are currently investigating the details.",
          ja: "設備の故障が主な原因と考えられますが、現在詳細を調査しております。",
          zh: "设备故障被认为是主要原因，但目前我们正在详细调查。",
          ko: "설비 고장이 주된 원인으로 보이지만, 현재 자세히 조사 중입니다.",
          vi: "Sự cố thiết bị được xem là nguyên nhân chính, nhưng hiện tại chúng tôi đang điều tra chi tiết.",
          ru: "Основной причиной считается поломка оборудования, но сейчас мы детально расследуем это.",
          ne: "उपकरण बिग्रिनु मुख्य कारण मानिन्छ, तर हामी अहिले विस्तृत रूपमा अनुसन्धान गरिरहेका छौं।",
          si: "උපකරණ දෝෂය ප්‍රධාන හේතුව ලෙස සලකනවා, නමුත් දැන් අපි විස්තරාත්මකව පරීක්ෂා කරමින් සිටිනවා.",
          my: "ကိရိယာချို့ယွင်းမှုကို အဓိကအကြောင်းရင်းအဖြစ် သတ်မှတ်ထားသော်လည်း လက်ရှိတွင် အသေးစိတ်စစ်ဆေးနေပါသည်။",
        },
      },
      {
        speaker: "A",
        jp: "りようしゃへのほしょうについては、どうたいおうされるのでしょうか。",
        reading:
          "Riyousha he no hoshou ni tsuite wa, dou taiou sareru no deshou ka.",
        id: {
          id: "Mengenai kompensasi untuk pengguna, bagaimana itu akan ditangani?",
          en: "Regarding compensation for users, how will that be handled?",
          ja: "利用者への補償はどのように対応されますか。",
          zh: "关于对用户的赔偿，将如何处理？",
          ko: "이용자에 대한 보상은 어떻게 처리되나요?",
          vi: "Về việc bồi thường cho người dùng, việc đó sẽ được xử lý thế nào?",
          ru: "Как будет решён вопрос компенсации для пользователей?",
          ne: "प्रयोगकर्ताहरूका लागि क्षतिपूर्तिको सन्दर्भमा, त्यसलाई कसरी सम्हालिन्छ?",
          si: "පරිශීලකයන් සඳහා වන්දිය සම්බන්ධයෙන්, ඒක කොහොමද හසුරුවන්නේ?",
          my: "အသုံးပြုသူများအတွက် လျော်ကြေးနှင့်ပတ်သက်၍ ဘယ်လိုကိုင်တွယ်မှာလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "ごめいわくをおかけしたかたがたに、てきせつなたいおうをけんとうしております。",
        reading:
          "Gomeiwaku wo okakeshita katagata ni, tekisetsuna taiou wo kentou shite orimasu.",
        id: {
          id: "Kami sedang mempertimbangkan penanganan yang tepat bagi pihak-pihak yang dirugikan.",
          en: "We are considering the appropriate response for the affected parties.",
          ja: "被害を受けられた方々への適切な対応を検討しております。",
          zh: "我们正在考虑对受影响各方的妥善处理方式。",
          ko: "피해를 입으신 분들께 적절한 대응을 검토하고 있습니다.",
          vi: "Chúng tôi đang cân nhắc cách xử lý phù hợp cho những bên bị thiệt hại.",
          ru: "Мы сейчас рассматриваем надлежащие меры для пострадавших сторон.",
          ne: "हामी प्रभावित पक्षहरूका लागि उपयुक्त उपचार विचार गरिरहेका छौं।",
          si: "හානියට පත් පාර්ශව සඳහා සුදුසු ප්‍රතිකාරයක් අපි සලකා බලමින් සිටිනවා.",
          my: "ထိခိုက်နစ်နာသူများအတွက် သင့်လျော်သောကိုင်တွယ်မှုကို စဉ်းစားနေပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "いちじもはやく、ふっきゅうにつとめていただきたいとおもいます。",
        reading:
          "Ichiji mo hayaku, fukkyuu ni tsutomete itadakitai to omoimasu.",
        id: {
          id: "Saya harap pemulihan diupayakan secepat mungkin.",
          en: "I hope recovery is made as quickly as possible.",
          ja: "できるだけ早い復旧をお願いします。",
          zh: "希望能尽快恢复。",
          ko: "가능한 한 빨리 복구되길 바랍니다.",
          vi: "Tôi mong việc khắc phục được thực hiện càng sớm càng tốt.",
          ru: "Надеюсь, восстановление будет проведено как можно скорее.",
          ne: "म आशा गर्छु कि पुनर्स्थापना यथाशीघ्र गरिनेछ।",
          si: "හැකි ඉක්මනින් යථා තත්ත්වයට පත්කිරීම සිදුවේවි කියලා බලාපොරොත්තු වෙනවා.",
          my: "တတ်နိုင်သမျှမြန်မြန် ပြန်လည်ကောင်းမွန်စေရေး ကြိုးစားပေးစေချင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Negosiasi Kerja Sama Bisnis Jangka Panjang",
      en: "Negotiating a Long-term Business Partnership",
      ja: "長期ビジネス提携の交渉",
      zh: "协商长期业务合作",
      ko: "장기 사업 제휴 협상",
      vi: "Đàm phán hợp tác kinh doanh dài hạn",
      ru: "Переговоры о долгосрочном партнёрстве",
      ne: "दीर्घकालीन व्यापार साझेदारी वार्ता",
      si: "දිගුකාලීන ව්‍යාපාරික හවුල්කාරිත්වයක් සාකච්ඡා කිරීම",
      my: "ရေရှည်စီးပွားရေးပူးပေါင်းဆောင်ရွက်မှု ညှိနှိုင်းခြင်း",
    },
    level: "N1",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ごしゃとのぎょうむていけいについて、ほんじつは、ぐたいてきなじょうけんをおはなしできればとかんがえております。",
        reading:
          "Gosha to no gyoumu teikei ni tsuite, honjitsu wa, gutaitekina jouken wo ohanashi dekireba to kangaete orimasu.",
        id: {
          id: "Mengenai kerja sama bisnis dengan perusahaan Anda, hari ini kami berharap bisa membicarakan kondisi yang konkret.",
          en: "Regarding the business partnership with your company, today we hope to discuss the concrete terms.",
          ja: "貴社との業務提携について、本日は具体的な条件をお話しできればと思います。",
          zh: "关于与贵公司的业务合作，今天我们希望能商谈具体条件。",
          ko: "귀사와의 비즈니스 제휴에 대해 오늘 구체적인 조건을 논의하고 싶습니다.",
          vi: "Về việc hợp tác kinh doanh với công ty anh/chị, hôm nay chúng tôi mong có thể bàn về các điều kiện cụ thể.",
          ru: "Что касается делового сотрудничества с вашей компанией, сегодня мы надеемся обсудить конкретные условия.",
          ne: "तपाईंको कम्पनीसँगको व्यापारिक साझेदारीको सन्दर्भमा, आज हामी ठोस सर्तहरूबारे कुरा गर्न आशा गर्दछौं।",
          si: "ඔබේ සමාගම සමඟ ව්‍යාපාරික සහයෝගිතාව සම්බන්ධයෙන්, අද අපි නිශ්චිත කොන්දේසි ගැන කතා කරන්න බලාපොරොත්තුවෙන් ඉන්නවා.",
          my: "သင့်ကုမ္ပဏီနှင့် စီးပွားရေးပူးပေါင်းဆောင်ရွက်မှုနှင့်ပတ်သက်၍ ဒီနေ့ တိကျသောစည်းကမ်းချက်များကို ဆွေးနွေးနိုင်ပါစေလို့ မျှော်လင့်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "ありがとうございます。まずは、せんぽうのきょうりょくたいせいについて、かくにんさせていただけますか。",
        reading:
          "Arigatou gozaimasu. Mazu wa, senpou no kyouryoku taisei ni tsuite, kakunin sasete itadakemasu ka.",
        id: {
          id: "Terima kasih. Pertama, bisa kami pastikan dulu mengenai sistem kerja sama dari pihak Anda?",
          en: "Thank you. First, could we confirm your company's collaboration framework?",
          ja: "ありがとうございます。まず貴社の協力体制について確認させていただけますか。",
          zh: "谢谢，首先能否让我们确认一下贵方的合作体制？",
          ko: "감사합니다. 먼저 귀사의 협력 체계에 대해 확인할 수 있을까요?",
          vi: "Cảm ơn. Trước tiên, chúng tôi có thể xác nhận về cơ chế hợp tác từ phía anh/chị không?",
          ru: "Спасибо. Прежде всего, можем ли мы уточнить систему сотрудничества с вашей стороны?",
          ne: "धन्यवाद। पहिला, के हामीले तपाईंको पक्षबाट सहकार्य प्रणालीबारे सुनिश्चित गर्न सक्छौं?",
          si: "ස්තුතියි. මුලින්ම, ඔබේ පැත්තෙන් සහයෝගිතා ක්‍රමය ගැන තහවුරු කරගන්න පුළුවන්ද?",
          my: "ကျေးဇူးတင်ပါတယ်။ ပထမဆုံး သင့်ဘက်မှ ပူးပေါင်းဆောင်ရွက်မှုစနစ်အကြောင်း အတည်ပြုနိုင်ပါသလား။",
        },
      },
      {
        speaker: "A",
        jp: "もちろんです。とうしゃとしては、ちょうきてきなパートナーシップをきずいていきたいとかんがえております。",
        reading:
          "Mochiron desu. Tousha to shite wa, choukitekina paatonaashippu wo kizuite ikitai to kangaete orimasu.",
        id: {
          id: "Tentu saja. Perusahaan kami berharap bisa membangun kemitraan jangka panjang.",
          en: "Of course. Our company hopes to build a long-term partnership.",
          ja: "もちろんです。弊社としても長期的な提携を築きたいと考えています。",
          zh: "当然，我们公司也希望能建立长期的合作关系。",
          ko: "물론입니다. 저희도 장기적인 협력 관계를 구축하고 싶습니다.",
          vi: "Tất nhiên. Công ty chúng tôi mong muốn xây dựng quan hệ đối tác lâu dài.",
          ru: "Конечно. Наша компания надеется построить долгосрочное партнёрство.",
          ne: "अवश्य। हाम्रो कम्पनीले दीर्घकालीन साझेदारी निर्माण गर्न चाहन्छ।",
          si: "ඇත්තෙන්ම. අපේ සමාගම දිගුකාලීන හවුල්කාරිත්වයක් ගොඩනගා ගැනීමට බලාපොරොත්තු වෙනවා.",
          my: "မုချပါ။ ကျွန်ုပ်တို့ကုမ္ပဏီက ရေရှည်မိတ်ဖက်ဆက်ဆံရေးတည်ဆောက်ဖို့ မျှော်လင့်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "そのてんについては、とうしゃもどういけんです。では、しょうさいについて、けんとうをすすめましょう。",
        reading:
          "Sono ten ni tsuite wa, tousha mo douiken desu. Dewa, shousai ni tsuite, kentou wo susumemashou.",
        id: {
          id: "Mengenai hal itu, perusahaan kami juga sependapat. Kalau begitu, mari lanjutkan pembahasan detailnya.",
          en: "Regarding that, our company agrees as well. In that case, let's proceed with the detailed discussion.",
          ja: "その点については弊社も同意見です。それでは、詳細な話を進めましょう。",
          zh: "关于这一点，我们公司也有同感。那我们就继续详细讨论吧。",
          ko: "그 점에 대해서는 저희도 동의합니다. 그럼 세부 사항을 계속 논의해봅시다.",
          vi: "Về điều đó, công ty chúng tôi cũng đồng ý. Vậy hãy tiếp tục thảo luận chi tiết.",
          ru: "По этому поводу наша компания также согласна. Тогда давайте продолжим детальное обсуждение.",
          ne: "त्यसबारे, हाम्रो कम्पनी पनि सहमत छ। त्यसो भए, विस्तृत छलफल जारी राखौं।",
          si: "ඒ පිළිබඳව, අපේ සමාගමත් එකඟයි. එහෙනම්, විස්තරාත්මක සාකච්ඡාව දිගටම කරගෙන යමු.",
          my: "အဲဒီအချက်နှင့်ပတ်သက်၍ ကျွန်ုပ်တို့ကုမ္ပဏီကလည်း သဘောတူပါတယ်။ ဒါဆို အသေးစိတ်ဆွေးနွေးမှုကို ဆက်လက်လုပ်ဆောင်ကြပါစို့။",
        },
      },
      {
        speaker: "A",
        jp: "ぜひ、よろしくおねがいいたします。",
        reading: "Zehi, yoroshiku onegai itashimasu.",
        id: {
          id: "Mohon bantuannya.",
          en: "Thank you for your support.",
          ja: "よろしくお願いします。",
          zh: "请多关照。",
          ko: "잘 부탁드립니다.",
          vi: "Mong được giúp đỡ.",
          ru: "Прошу вашей поддержки.",
          ne: "सहयोगको लागि अनुरोध।",
          si: "සහයෝගය ඉල්ලමි.",
          my: "ကူညီပေးပါရန် တောင်းဆိုပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Menangani Komplain Berat dari Klien Korporat",
      en: "Handling a Serious Complaint from a Corporate Client",
      ja: "法人クライアントからの重大クレーム対応",
      zh: "处理企业客户的重大投诉",
      ko: "기업 고객의 중대한 항의 대응",
      vi: "Xử lý khiếu nại nghiêm trọng từ khách hàng doanh nghiệp",
      ru: "Разбор серьёзной жалобы корпоративного клиента",
      ne: "कर्पोरेट ग्राहकको गम्भीर उजुरी सम्हाल्ने",
      si: "සංස්ථාපිත සේවාදායකයෙකුගේ බරපතළ පැමිණිල්ලක් හසුරුවීම",
      my: "ကုမ္ပဏီဖောက်သည်၏ ပြင်းထန်သောတိုင်ကြားမှုကို ကိုင်တွယ်ခြင်း",
    },
    level: "N1",
    cat: {
      id: "Belanja",
      en: "Shopping",
      ja: "買い物",
      zh: "购物",
      ko: "쇼핑",
      vi: "Mua sắm",
      ru: "Покупки",
      ne: "किनमेल",
      si: "සාප්පු යාම",
      my: "စျေးဝယ်ခြင်း",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "たびかさなるトラブルについて、げんじゅうにこうぎをもうしあげたいとおもいます。",
        reading:
          "Tabikasanaru toraburu ni tsuite, genjuuni kougi wo moushiagetai to omoimasu.",
        id: {
          id: "Mengenai masalah yang berulang kali terjadi, saya ingin menyampaikan protes secara serius.",
          en: "Regarding this recurring issue, I want to lodge a serious complaint.",
          ja: "この度、繰り返し発生している問題について、厳重に抗議いたします。",
          zh: "关于这个反复出现的问题，我要提出严正抗议。",
          ko: "반복적으로 발생하는 이 문제에 대해 강력히 항의하고자 합니다.",
          vi: "Về vấn đề lặp đi lặp lại này, tôi muốn bày tỏ sự phản đối nghiêm túc.",
          ru: "Что касается этой повторяющейся проблемы, я хочу выразить серьёзный протест.",
          ne: "बारम्बार भइरहेको यो समस्याको सन्दर्भमा, म गम्भीर विरोध व्यक्त गर्न चाहन्छु।",
          si: "නැවත නැවත සිදුවන මෙම ගැටලුව සම්බන්ධයෙන්, මට බරපතළ විරෝධයක් පළ කරන්න ඕන.",
          my: "ထပ်ခါထပ်ခါဖြစ်ပေါ်နေတဲ့ ဒီပြဿနာနှင့်ပတ်သက်၍ လေးနက်စွာ ကန့်ကွက်ချက်တင်ပြလိုပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "たいへんもうしわけございません。けいいについて、せつめいさせていただいてもよろしいでしょうか。",
        reading:
          "Taihen moushiwake gozaimasen. Keii ni tsuite, setsumei sasete itadaite mo yoroshii deshou ka.",
        id: {
          id: "Kami sangat minta maaf. Apakah kami boleh menjelaskan kronologinya?",
          en: "We're very sorry. May we explain the sequence of events?",
          ja: "大変申し訳ございません。経緯をご説明してもよろしいでしょうか。",
          zh: "我们深表歉意。可以让我们说明一下事情经过吗？",
          ko: "대단히 죄송합니다. 경위를 설명드려도 될까요?",
          vi: "Chúng tôi thành thật xin lỗi. Chúng tôi có thể giải thích diễn biến sự việc được không?",
          ru: "Мы приносим глубочайшие извинения. Можем ли мы объяснить последовательность событий?",
          ne: "हामी अत्यन्तै माफी माग्छौं। के हामीले क्रमबद्ध विवरण व्याख्या गर्न सक्छौं?",
          si: "අපි ඉතාම කනගාටුයි. සිද්ධීන් අනුපිළිවෙළ පැහැදිලි කරන්න අවසර දෙනවද?",
          my: "အလွန်တောင်းပန်ပါတယ်။ ဖြစ်စဉ်အစဉ်လိုက်ကို ရှင်းပြခွင့်ရနိုင်မလား။",
        },
      },
      {
        speaker: "A",
        jp: "うかがいましょう。ただ、こんごのたいさくについても、めいかくにしめしていただきたいです。",
        reading:
          "Ukagaimashou. Tada, kongo no taisaku ni tsuite mo, meikaku ni shimeshite itadakitai desu.",
        id: {
          id: "Saya akan dengarkan. Tapi, saya juga ingin penanganan ke depannya ditunjukkan dengan jelas.",
          en: "I'll listen. But I'd also like to see clearly how this will be handled going forward.",
          ja: "伺います。ただ、今後の対応についても明確に示していただきたいです。",
          zh: "我会听的。不过，我也希望今后的处理方式能明确说明。",
          ko: "들어보겠습니다. 다만 앞으로의 대응도 명확히 알려주셨으면 합니다.",
          vi: "Tôi sẽ lắng nghe. Nhưng tôi cũng muốn cách xử lý sắp tới được thể hiện rõ ràng.",
          ru: "Я выслушаю. Но я также хочу, чтобы дальнейшие меры были чётко обозначены.",
          ne: "म सुन्छु। तर, भविष्यको समाधान पनि स्पष्ट रूपमा देखाइयोस् भन्ने चाहन्छु।",
          si: "මම අහන්නම්. නමුත්, ඉදිරියේදී අනුගමනය කරන ක්‍රියාමාර්ගය පැහැදිලිව පෙන්වන්න ඕන.",
          my: "နားထောင်ပါမယ်။ ဒါပေမဲ့ နောင်လာမည့်ကိုင်တွယ်ဆောင်ရွက်မှုကိုလည်း ရှင်းလင်းစွာဖော်ပြစေချင်ပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "かしこまりました。さいはつぼうしさくを、ぐたいてきにごていしょうさせていただきます。",
        reading:
          "Kashikomarimashita. Saihatsu boushisaku wo, gutaitekini goteishou sasete itadakimasu.",
        id: {
          id: "Baik. Kami akan mengusulkan langkah pencegahan secara konkret.",
          en: "Understood. We will propose concrete preventive measures.",
          ja: "承知しました。具体的な再発防止策をご提案いたします。",
          zh: "好的，我们会提出具体的预防措施。",
          ko: "알겠습니다. 구체적인 재발 방지 대책을 제안하겠습니다.",
          vi: "Vâng. Chúng tôi sẽ đề xuất các biện pháp phòng ngừa cụ thể.",
          ru: "Хорошо. Мы предложим конкретные меры по предотвращению.",
          ne: "बुझें। हामी ठोस रोकथाम उपायहरू प्रस्ताव गर्नेछौं।",
          si: "හරි. අපි නිශ්චිත වැළැක්වීමේ පියවර යෝජනා කරන්නම්.",
          my: "ကောင်းပါပြီ။ တိကျသောကာကွယ်ရေးအစီအမံများ အကြံပြုပါမယ်။",
        },
      },
      {
        speaker: "A",
        jp: "ぜひ、まんぞくのいくたいおうをおねがいします。",
        reading: "Zehi, manzoku no iku taiou wo onegai shimasu.",
        id: {
          id: "Mohon penanganan yang memuaskan.",
          en: "Please handle this to my satisfaction.",
          ja: "納得のいく対応をお願いします。",
          zh: "请给予令人满意的处理。",
          ko: "만족스러운 처리를 부탁드립니다.",
          vi: "Mong được xử lý thỏa đáng.",
          ru: "Прошу удовлетворительного решения вопроса.",
          ne: "सन्तोषजनक समाधानको लागि अनुरोध।",
          si: "සතුටුදායක විසඳුමක් ඉල්ලමි.",
          my: "ကျေနပ်ဖွယ်ကိုင်တွယ်ဆောင်ရွက်မှု တောင်းဆိုပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Refleksi tentang Makna Kehidupan Kerja",
      en: "Reflecting on the Meaning of Work Life",
      ja: "仕事の意味についての振り返り",
      zh: "反思工作生活的意义",
      ko: "일의 의미에 대한 성찰",
      vi: "Suy ngẫm về ý nghĩa cuộc sống công việc",
      ru: "Размышления о смысле трудовой жизни",
      ne: "कामको अर्थबारे चिन्तन",
      si: "රැකියා ජීවිතයේ අර්ථය පිළිබඳ මෙනෙහි කිරීම",
      my: "အလုပ်ဘဝ၏အဓိပ္ပါယ်အကြောင်း ပြန်လည်သုံးသပ်ခြင်း",
    },
    level: "N1",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ちょうねんはたらいてきて、しごとのいみについて、かんがえることがおおくなりました。",
        reading:
          "Chounen hataraite kite, shigoto no imi ni tsuite, kangaeru koto ga ookuku narimashita.",
        id: {
          id: "Setelah bekerja selama bertahun-tahun, saya semakin banyak memikirkan tentang makna pekerjaan.",
          en: "After working for many years, I've been thinking more and more about the meaning of work.",
          ja: "長年働いてきて、仕事の意味についてより考えるようになりました。",
          zh: "工作多年后，我越来越多地思考工作的意义。",
          ko: "오랫동안 일하면서 일의 의미에 대해 더 많이 생각하게 되었어요.",
          vi: "Sau nhiều năm làm việc, tôi ngày càng suy nghĩ nhiều hơn về ý nghĩa của công việc.",
          ru: "Проработав много лет, я всё больше задумываюсь о смысле работы.",
          ne: "धेरै वर्षसम्म काम गरेपछि, म कामको अर्थबारे झन् धेरै सोच्न थालेको छु।",
          si: "අවුරුදු ගණනාවක් වැඩ කිරීමෙන් පසුව, රැකියාවේ අර්ථය ගැන මම වැඩිපුර සිතන්න පටන් ගත්තා.",
          my: "နှစ်ပေါင်းများစွာ အလုပ်လုပ်ခဲ့ပြီးနောက် အလုပ်၏အဓိပ္ပါယ်အကြောင်း ပိုမိုစဉ်းစားလာမိပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "どのようなことを、かんがえられるんですか。",
        reading: "Donoyouna koto wo, kangaerareru ndesu ka.",
        id: {
          id: "Hal seperti apa yang Anda pikirkan?",
          en: "What kind of thing did you have in mind?",
          ja: "どのようなことをお考えですか。",
          zh: "您在考虑什么样的方案？",
          ko: "어떤 것을 생각하고 계신가요?",
          vi: "Anh/chị đang nghĩ đến điều gì?",
          ru: "Что именно вы имеете в виду?",
          ne: "तपाईं कस्तो कुरा सोचिरहनुभएको छ?",
          si: "ඔබ මොන වගේ දෙයක් සිතාගෙනද ඉන්නේ?",
          my: "ဘယ်လိုဟာမျိုး စဉ်းစားထားပါသလဲ။",
        },
      },
      {
        speaker: "A",
        jp: "たんに、せいかつのためにはたらくだけでなく、しゃかいにこうけんしたいというおもいが、つよくなったんです。",
        reading:
          "Tan ni, seikatsu no tame ni hataraku dake de naku, shakai ni kouken shitai to iu omoi ga, tsuyoku nattan desu.",
        id: {
          id: "Bukan hanya sekadar bekerja demi kehidupan, tapi keinginan untuk berkontribusi pada masyarakat menjadi semakin kuat.",
          en: "It's not just about working to make a living — the desire to contribute to society has grown stronger too.",
          ja: "生活のためだけでなく、社会に貢献したいという思いが強くなりました。",
          zh: "不仅仅是为了生活而工作，为社会做贡献的想法也越来越强烈了。",
          ko: "단순히 생계를 위한 일이 아니라, 사회에 기여하고 싶은 마음이 점점 강해졌어요.",
          vi: "Không chỉ đơn thuần là làm việc để sống, mà mong muốn đóng góp cho xã hội cũng ngày càng mạnh mẽ hơn.",
          ru: "Дело не только в работе ради жизни — желание внести вклад в общество становится всё сильнее.",
          ne: "जीवनयापनका लागि मात्र काम गर्ने होइन, समाजमा योगदान गर्ने इच्छा पनि बलियो हुँदै गएको छ।",
          si: "ජීවත් වීම වෙනුවෙන් පමණක් නොව, සමාජයට දායක වීමේ ආශාව වඩ වඩාත් තීව්‍ර වුණා.",
          my: "အသက်မွေးဝမ်းကျောင်းအတွက်ပဲ အလုပ်လုပ်တာမဟုတ်ဘဲ လူ့အဖွဲ့အစည်းအတွက် ပါဝင်ကူညီလိုစိတ်ကလည်း ပိုပြင်းထန်လာပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "それは、とてもいみのあるへんかですね。",
        reading: "Sore wa, totemo imi no aru henka desu ne.",
        id: {
          id: "Itu perubahan yang sangat bermakna ya.",
          en: "That's a very meaningful change.",
          ja: "それはとても意義深い変化ですね。",
          zh: "那是非常有意义的变化呢。",
          ko: "정말 의미 있는 변화네요.",
          vi: "Đó là một sự thay đổi rất có ý nghĩa đấy.",
          ru: "Это очень значимое изменение.",
          ne: "त्यो धेरै अर्थपूर्ण परिवर्तन हो।",
          si: "ඒක ඉතාම අර්ථවත් වෙනසක් නේද.",
          my: "အဲဒါ အလွန်အဓိပ္ပါယ်ရှိတဲ့ ပြောင်းလဲမှုပါပဲနော်။",
        },
      },
      {
        speaker: "A",
        jp: "ええ。これからは、そのおもいをもとに、しごとをえらんでいきたいとおもいます。",
        reading:
          "Ee. Korekara wa, sono omoi wo moto ni, shigoto wo erande ikitai to omoimasu.",
        id: {
          id: "Iya. Mulai sekarang, saya ingin memilih pekerjaan berdasarkan perasaan itu.",
          en: "Yes. From now on, I want to choose my work based on that feeling.",
          ja: "はい。これからはその気持ちを基準に仕事を選びたいと思います。",
          zh: "是的，从现在起，我想根据那种感觉来选择工作。",
          ko: "네. 이제부터는 그 마음을 기준으로 일을 선택하고 싶어요.",
          vi: "Vâng. Từ giờ, tôi muốn chọn công việc dựa trên cảm giác đó.",
          ru: "Да. Отныне я хочу выбирать работу, руководствуясь этим чувством.",
          ne: "हो। अबदेखि, म त्यही भावनाका आधारमा काम छान्न चाहन्छु।",
          si: "ඔව්. දැන් ඉඳන් ඒ හැඟීම මත පදනම්ව රැකියාවක් තෝරගන්න මට ඕන.",
          my: "ဟုတ်ကဲ့။ အခုကစပြီး အဲဒီခံစားချက်ကို အခြေခံပြီး အလုပ်ကို ရွေးချယ်ချင်ပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Membahas Perubahan Sosial dan Generasi",
      en: "Discussing Social and Generational Change",
      ja: "社会と世代の変化について",
      zh: "讨论社会与世代变迁",
      ko: "사회와 세대 변화에 대해 논의하기",
      vi: "Bàn về thay đổi xã hội và thế hệ",
      ru: "Обсуждение социальных и поколенческих изменений",
      ne: "सामाजिक र पुस्ता परिवर्तनबारे छलफल",
      si: "සමාජ හා පරම්පරා වෙනස්කම් ගැන සාකච්ඡාව",
      my: "လူ့အဖွဲ့အစည်းနှင့် မျိုးဆက်ပြောင်းလဲမှုအကြောင်း ဆွေးနွေးခြင်း",
    },
    level: "N1",
    cat: {
      id: "Kehidupan",
      en: "Daily Life",
      ja: "生活",
      zh: "生活",
      ko: "생활",
      vi: "Đời sống",
      ru: "Повседневная жизнь",
      ne: "जीवन",
      si: "ජීවිතය",
      my: "နေ့စဉ်ဘဝ",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "せだいによって、かちかんがおおきくかわってきていると、かんじることがあります。",
        reading:
          "Sedai ni yotte, kachikan ga ookiku kawatte kite iru to, kanjiru koto ga arimasu.",
        id: {
          id: "Saya kadang merasa nilai-nilai berubah besar tergantung generasinya.",
          en: "I sometimes feel that values change a lot depending on the generation.",
          ja: "世代によって価値観が大きく違うと感じることがあります。",
          zh: "我有时觉得价值观会因世代不同而有很大差异。",
          ko: "세대에 따라 가치관이 크게 다르다고 느낄 때가 있어요.",
          vi: "Đôi khi tôi cảm thấy giá trị quan thay đổi lớn tùy theo thế hệ.",
          ru: "Иногда я чувствую, что ценности сильно меняются в зависимости от поколения.",
          ne: "कहिलेकाहीं म मूल्यमान्यताहरू पुस्ताअनुसार धेरै फरक हुन्छन् भन्ने महसुस गर्छु।",
          si: "සමහරවිට පරම්පරාව අනුව අගය පද්ධති විශාල ලෙස වෙනස් වෙනවා කියලා මට හැඟෙනවා.",
          my: "တစ်ခါတစ်ရံ တန်ဖိုးထားမှုတွေက မျိုးဆက်ပေါ်မူတည်ပြီး များစွာကွာခြားနေတယ်လို့ ခံစားရပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "たしかに。とくに、しごとにたいするかんがえかたは、いちじるしくかわってきたとおもいます。",
        reading:
          "Tashikani. Tokuni, shigoto ni taisuru kangaekata wa, ichijirushiku kawatte kita to omoimasu.",
        id: {
          id: "Memang. Khususnya, cara pandang terhadap pekerjaan, saya rasa berubah secara signifikan.",
          en: "That's true. In particular, I think the way people view work has changed significantly.",
          ja: "そうですね。特に仕事に対する考え方は大きく変わったと思います。",
          zh: "确实如此，尤其是对工作的看法，我觉得变化很大。",
          ko: "맞아요. 특히 일에 대한 관점이 크게 바뀐 것 같아요.",
          vi: "Đúng vậy. Đặc biệt là cách nhìn về công việc, tôi nghĩ đã thay đổi đáng kể.",
          ru: "Действительно. Особенно взгляд на работу, я думаю, значительно изменился.",
          ne: "साँच्चै हो। विशेष गरी, कामप्रतिको दृष्टिकोण महत्त्वपूर्ण रूपमा परिवर्तन भएको लाग्छ।",
          si: "ඇත්තටම. විශේෂයෙන් රැකියාව දෙස බලන ආකාරය සැලකිය යුතු ලෙස වෙනස් වුණා කියලා මම හිතනවා.",
          my: "မှန်ပါတယ်။ အထူးသဖြင့် အလုပ်ကိုကြည့်တဲ့ရှုထောင့်က သိသိသာသာပြောင်းလဲသွားတယ်လို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "わかいせだいは、ワークライフバランスをよりじゅうしするけいこうがあるようですね。",
        reading:
          "Wakai sedai wa, waaku raifu baransu wo yori juushi suru keikou ga aru you desu ne.",
        id: {
          id: "Generasi muda sepertinya punya kecenderungan lebih mengutamakan work-life balance.",
          en: "The younger generation seems to tend to prioritize work-life balance more.",
          ja: "若い世代はワークライフバランスを重視する傾向があるようです。",
          zh: "年轻一代似乎更倾向于重视工作与生活的平衡。",
          ko: "젊은 세대는 워라밸을 더 중시하는 경향이 있는 것 같아요.",
          vi: "Thế hệ trẻ dường như có xu hướng ưu tiên cân bằng công việc - cuộc sống hơn.",
          ru: "У молодого поколения, похоже, есть склонность больше ценить баланс работы и жизни.",
          ne: "युवा पुस्तालाई कार्य-जीवन सन्तुलनलाई बढी प्राथमिकता दिने प्रवृत्ति भएको देखिन्छ।",
          si: "තරුණ පරම්පරාවට රැකියා-ජීවිත සමතුලිතතාවයට වැඩි ප්‍රමුඛත්වයක් දෙන ප්‍රවණතාවක් තියෙනවා වගේ.",
          my: "လူငယ်မျိုးဆက်တွေက အလုပ်နှင့်ဘဝမျှခြေကို ပိုအလေးထားတဲ့ ဝိသေသရှိပုံရပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "それは、けっしてわるいことではなく、しゃかいぜんたいのへんかをしめすものだとおもいます。",
        reading:
          "Sore wa, kesshite warui koto de wa naku, shakai zentai no henka wo shimesu mono da to omoimasu.",
        id: {
          id: "Itu sama sekali bukan hal buruk, saya pikir itu menunjukkan perubahan masyarakat secara keseluruhan.",
          en: "That's not a bad thing at all — I think it reflects a change in society as a whole.",
          ja: "それは決して悪いことではなく、社会全体の変化を表していると思います。",
          zh: "这一点都不是坏事，我认为这反映了整个社会的变化。",
          ko: "그건 전혀 나쁜 일이 아니라, 사회 전체의 변화를 보여주는 거라고 생각해요.",
          vi: "Đó hoàn toàn không phải là điều xấu, tôi nghĩ nó thể hiện sự thay đổi của toàn xã hội.",
          ru: "Это вовсе не плохо, я думаю, это отражает изменения в обществе в целом.",
          ne: "त्यो कुनै नराम्रो कुरा होइन, मलाई लाग्छ त्यसले समग्र समाजको परिवर्तन देखाउँछ।",
          si: "ඒක කිසිසේත්ම නරක දෙයක් නොවේ, එය සමස්ත සමාජයේ වෙනසක් පෙන්නුම් කරනවා කියලා මම හිතනවා.",
          my: "အဲဒါ ဘယ်လိုမှမဆိုးပါဘူး၊ လူ့အဖွဲ့အစည်းတစ်ခုလုံးရဲ့ ပြောင်းလဲမှုကို ဖော်ပြနေတာလို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "わたしたちも、そのへんかにじゅうなんにたいおうしていくひつようがありそうです。",
        reading:
          "Watashitachi mo, sono henka ni juunan ni taiou shite iku hitsuyou ga arisou desu.",
        id: {
          id: "Kita juga sepertinya perlu menanggapi perubahan itu secara fleksibel.",
          en: "It seems we also need to respond to that change flexibly.",
          ja: "私たちもその変化に柔軟に対応する必要がありそうですね。",
          zh: "我们似乎也需要灵活应对这种变化。",
          ko: "우리도 그 변화에 유연하게 대응할 필요가 있을 것 같아요.",
          vi: "Có vẻ chúng ta cũng cần ứng phó linh hoạt với sự thay đổi đó.",
          ru: "Похоже, нам тоже нужно гибко реагировать на эти изменения.",
          ne: "हामीले पनि त्यो परिवर्तनलाई लचिलो तरिकाले सामना गर्नु आवश्यक देखिन्छ।",
          si: "අපිත් ඒ වෙනසට නම්‍යශීලීව ප්‍රතිචාර දක්වන්න ඕන වෙනවා වගේ.",
          my: "ကျွန်ုပ်တို့လည်း အဲဒီပြောင်းလဲမှုကို ပြောင်းလွယ်ပြင်လွယ်စွာ တုံ့ပြန်ဖို့ လိုအပ်ပုံရပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Presentasi Strategi Bisnis kepada Eksekutif",
      en: "Presenting Business Strategy to Executives",
      ja: "経営陣へのビジネス戦略プレゼン",
      zh: "向高管展示商业战略",
      ko: "임원 대상 사업 전략 발표",
      vi: "Thuyết trình chiến lược kinh doanh cho ban điều hành",
      ru: "Презентация бизнес-стратегии руководству",
      ne: "कार्यकारीलाई व्यापार रणनीति प्रस्तुत गर्ने",
      si: "විධායකයින්ට ව්‍යාපාරික උපායමාර්ග ඉදිරිපත් කිරීම",
      my: "အုပ်ချုပ်ရေးအဖွဲ့ထံ စီးပွားရေးမဟာဗျူဟာ တင်ပြခြင်း",
    },
    level: "N1",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ほんじつは、こんごのちゅうきけいかくについて、ごせつめいさせていただきます。",
        reading:
          "Honjitsu wa, kongo no chuuki keikaku ni tsuite, gosetsumei sasete itadakimasu.",
        id: {
          id: "Hari ini, izinkan saya menjelaskan tentang rencana jangka menengah ke depan.",
          en: "Today, allow me to explain our medium-term plan going forward.",
          ja: "本日は今後の中期計画についてご説明させていただきます。",
          zh: "今天请允许我说明今后的中期计划。",
          ko: "오늘은 향후 중기 계획에 대해 설명드리겠습니다.",
          vi: "Hôm nay, cho phép tôi trình bày về kế hoạch trung hạn sắp tới.",
          ru: "Сегодня позвольте мне рассказать о среднесрочном плане на будущее.",
          ne: "आज, आगामी मध्यमकालीन योजनाबारे व्याख्या गर्न दिनुहोस्।",
          si: "අද, ඉදිරි මධ්‍යකාලීන සැලැස්ම ගැන පැහැදිලි කරන්න ඉඩ දෙන්න.",
          my: "ဒီနေ့မှာ အနာဂတ်အလယ်အလတ်ကာလအစီအစဉ်အကြောင်း ရှင်းပြခွင့်ပြုပါ။",
        },
      },
      {
        speaker: "B",
        jp: "よろしくおねがいします。とくに、リスクについては、くわしくうかがいたいとおもいます。",
        reading:
          "Yoroshiku onegai shimasu. Tokuni, risuku ni tsuite wa, kuwashiku ukagaitai to omoimasu.",
        id: {
          id: "Mohon bantuannya. Khususnya mengenai risiko, saya ingin mendengar secara detail.",
          en: "Thank you in advance. I'd especially like to hear the details about the risks.",
          ja: "よろしくお願いします。特にリスクについて詳しくお聞きしたいです。",
          zh: "拜托了，特别是关于风险方面，我想详细了解一下。",
          ko: "잘 부탁드립니다. 특히 리스크에 대해 자세히 듣고 싶습니다.",
          vi: "Mong được giúp đỡ. Đặc biệt về rủi ro, tôi muốn nghe chi tiết.",
          ru: "Прошу вашей поддержки. Особенно хотел бы подробно узнать о рисках.",
          ne: "सहयोगको लागि अनुरोध। विशेष गरी जोखिमबारे विस्तृत रूपमा सुन्न चाहन्छु।",
          si: "සහයෝගය ඉල්ලමි. විශේෂයෙන් අවදානම් ගැන විස්තරාත්මකව අහන්න ඕන.",
          my: "ကူညီပေးပါရန် တောင်းဆိုပါတယ်။ အထူးသဖြင့် အန္တရာယ်နှင့်ပတ်သက်၍ အသေးစိတ်ကြားလိုပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "しじょうのへんかにたいおうするため、ふくすうのシナリオをそうていして、たいさくをじゅんびしております。",
        reading:
          "Shijou no henka ni taiou suru tame, fukusuu no shinario wo soutei shite, taisaku wo junbi shite orimasu.",
        id: {
          id: "Untuk menanggapi perubahan pasar, kami mengasumsikan beberapa skenario dan menyiapkan langkah-langkahnya.",
          en: "To respond to market changes, we've assumed several scenarios and prepared measures for them.",
          ja: "市場の変化に対応するため、いくつかのシナリオを想定して対策を準備しています。",
          zh: "为了应对市场变化，我们设想了几种情景并准备了相应对策。",
          ko: "시장 변화에 대응하기 위해 여러 시나리오를 가정하고 대책을 준비하고 있습니다.",
          vi: "Để ứng phó với thay đổi thị trường, chúng tôi giả định vài kịch bản và chuẩn bị các biện pháp.",
          ru: "Чтобы реагировать на изменения рынка, мы рассматриваем несколько сценариев и готовим меры.",
          ne: "बजार परिवर्तनको सामना गर्न, हामीले धेरै परिदृश्यहरू मानेर उपायहरू तयार गरेका छौं।",
          si: "වෙළඳපොළ වෙනස්කම්වලට ප්‍රතිචාර දැක්වීමට, අපි වින්‍යාස කිහිපයක් උපකල්පනය කරලා පියවර සූදානම් කරනවා.",
          my: "ဈေးကွက်ပြောင်းလဲမှုများကို တုံ့ပြန်ရန်အတွက် အခြေအနေအမျိုးမျိုးကို ယူဆကာ အစီအမံများ ပြင်ဆင်ထားပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "それは、しんちょうなアプローチですね。じっこうにあたって、なにかかだいはありますか。",
        reading:
          "Sore wa, shinchouna apuroochi desu ne. Jikkou ni atatte, nanika kadai wa arimasu ka.",
        id: {
          id: "Itu pendekatan yang hati-hati ya. Dalam pelaksanaannya, apakah ada tantangan?",
          en: "That's a careful approach. Are there any challenges in carrying it out?",
          ja: "それは慎重なアプローチですね。実施にあたって課題はありますか。",
          zh: "那是个谨慎的做法呢。在实施过程中有遇到什么挑战吗？",
          ko: "신중한 접근이네요. 실행하면서 어려운 점은 없나요?",
          vi: "Đó là một cách tiếp cận thận trọng đấy. Trong quá trình thực hiện có thách thức gì không?",
          ru: "Это осторожный подход. Есть ли трудности в его реализации?",
          ne: "त्यो सावधान दृष्टिकोण हो। कार्यान्वयनमा कुनै चुनौती छ?",
          si: "ඒක ප්‍රවේශම් ප්‍රවේශයක් නේද. ක්‍රියාත්මක කිරීමේදී අභියෝගයන් තියෙනවද?",
          my: "အဲဒါ သတိထားတဲ့ ချဉ်းကပ်မှုပါပဲနော်။ အကောင်အထည်ဖော်ရာမှာ စိန်ခေါ်မှုတွေ ရှိလား။",
        },
      },
      {
        speaker: "A",
        jp: "じんざいのかくほが、もっともおおきなかだいだとにんしきしております。",
        reading:
          "Jinzai no kakuho ga, mottomo ookina kadai da to ninshiki shite orimasu.",
        id: {
          id: "Kami menyadari bahwa perekrutan sumber daya manusia adalah tantangan terbesar.",
          en: "We recognize that hiring human resources is our biggest challenge.",
          ja: "人材採用が最大の課題だと認識しています。",
          zh: "我们意识到人力资源招聘是最大的挑战。",
          ko: "인재 채용이 가장 큰 과제라는 것을 인식하고 있습니다.",
          vi: "Chúng tôi nhận thấy việc tuyển dụng nhân lực là thách thức lớn nhất.",
          ru: "Мы осознаём, что подбор персонала — это самая большая проблема.",
          ne: "हामीले मानव संसाधन भर्ती नै सबैभन्दा ठूलो चुनौती हो भन्ने महसुस गरेका छौं।",
          si: "මානව සම්පත් බඳවා ගැනීම විශාලතම අභියෝගය බව අපි වටහාගෙන ඉන්නවා.",
          my: "လူ့စွမ်းအားရင်းမြစ်စုဆောင်းမှုက အကြီးမားဆုံးစိန်ခေါ်မှုဖြစ်တယ်ဆိုတာကို အသိအမှတ်ပြုပါတယ်။",
        },
      },
    ],
  },
  {
    title: {
      id: "Membahas Restrukturisasi Organisasi",
      en: "Discussing Organizational Restructuring",
      ja: "組織再編について",
      zh: "讨论组织重组",
      ko: "조직 개편 논의",
      vi: "Bàn về tái cơ cấu tổ chức",
      ru: "Обсуждение реструктуризации организации",
      ne: "संगठन पुनर्संरचनाबारे छलफल",
      si: "සංවිධාන ප්‍රතිව්‍යුහගත කිරීම ගැන සාකච්ඡාව",
      my: "အဖွဲ့အစည်းပြန်လည်ပြင်ဆင်မှုအကြောင်း ဆွေးနွေးခြင်း",
    },
    level: "N1",
    cat: {
      id: "Pekerjaan",
      en: "Work",
      ja: "仕事",
      zh: "工作",
      ko: "업무",
      vi: "Công việc",
      ru: "Работа",
      ne: "काम",
      si: "රැකියාව",
      my: "အလုပ်",
    },
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのくみしきかいかくについて、しゃいんから、ふあんのこえもあがっているようです。",
        reading:
          "Konkai no kumishiki kaikaku ni tsuite, shain kara, fuan no koe mo agatte iru you desu.",
        id: {
          id: "Mengenai restrukturisasi organisasi kali ini, sepertinya ada juga suara kecemasan dari karyawan.",
          en: "Regarding this organizational restructuring, it seems there are also some voices of concern from employees.",
          ja: "今回の組織再編について、社員から不安の声も上がっているようです。",
          zh: "关于这次的组织重组，似乎也有员工表示担忧。",
          ko: "이번 조직 개편에 대해 직원들 사이에서 우려의 목소리도 있는 것 같습니다.",
          vi: "Về việc tái cơ cấu tổ chức lần này, có vẻ cũng có tiếng nói lo lắng từ nhân viên.",
          ru: "Что касается этой реструктуризации организации, похоже, есть и обеспокоенность со стороны сотрудников.",
          ne: "यसपटकको संगठन पुनर्संरचनाको सन्दर्भमा, कर्मचारीहरूबाट पनि चिन्ताको आवाज आएको देखिन्छ।",
          si: "මෙම වර සංවිධාන ප්‍රතිව්‍යුහගත කිරීම සම්බන්ධයෙන්, සේවකයන්ගෙන් කනස්සල්ලේ හඬද තියෙනවා වගේ.",
          my: "ဒီတစ်ကြိမ် အဖွဲ့အစည်းပြန်လည်ပြင်ဆင်မှုနှင့်ပတ်သက်၍ ဝန်ထမ်းများထံမှ စိုးရိမ်သောအသံလည်း ရှိပုံရပါတယ်။",
        },
      },
      {
        speaker: "B",
        jp: "それは、むりもないことだとおもいます。へんかにたいするふあんは、だれにでもあるものですから。",
        reading:
          "Sore wa, muri mo nai koto da to omoimasu. Henka ni taisuru fuan wa, dare ni demo aru mono desu kara.",
        id: {
          id: "Saya rasa itu tidak bisa dihindari. Kecemasan terhadap perubahan adalah hal yang dimiliki siapa saja.",
          en: "I think that's unavoidable. Anxiety about change is something everyone experiences.",
          ja: "それは避けられないと思います。変化への不安は誰にでもあるものです。",
          zh: "我觉得这是难以避免的，对变化的不安是每个人都会有的。",
          ko: "그건 피할 수 없다고 생각해요. 변화에 대한 불안은 누구나 가지고 있는 거니까요.",
          vi: "Tôi nghĩ điều đó không thể tránh khỏi. Sự lo lắng trước thay đổi là điều ai cũng có.",
          ru: "Думаю, этого не избежать. Тревога перед переменами есть у каждого.",
          ne: "मलाई लाग्छ त्यो अपरिहार्य छ। परिवर्तनप्रतिको चिन्ता जोसुकैमा हुने कुरा हो।",
          si: "ඒක වැළැක්විය නොහැකියි කියලා මම හිතනවා. වෙනසක් ගැන කනස්සල්ල හැමෝටම තියෙන දෙයක්.",
          my: "အဲဒါ ရှောင်လွှဲလို့မရဘူးလို့ ထင်ပါတယ်။ ပြောင်းလဲမှုအပေါ် စိုးရိမ်ခြင်းက လူတိုင်းမှာရှိတဲ့ဟာပါ။",
        },
      },
      {
        speaker: "A",
        jp: "けいえいがわとして、どのようにせつめいせきにんをはたすべきでしょうか。",
        reading:
          "Keieigawa to shite, donoyouni setsumei sekinin wo hatasu beki deshou ka.",
        id: {
          id: "Sebagai pihak manajemen, bagaimana sebaiknya kami menjalankan tanggung jawab penjelasan?",
          en: "As management, how should we go about fulfilling our responsibility to explain this?",
          ja: "経営側として、説明責任をどう果たすべきでしょうか。",
          zh: "作为管理层，我们应该如何履行说明责任？",
          ko: "경영진으로서 설명 책임을 어떻게 다해야 할까요?",
          vi: "Với tư cách là ban quản lý, chúng tôi nên thực hiện trách nhiệm giải trình như thế nào?",
          ru: "Как руководству, как нам следует выполнять обязанность разъяснения?",
          ne: "व्यवस्थापनको पक्षबाट, हामीले व्याख्याको जिम्मेवारी कसरी निभाउनुपर्छ?",
          si: "කළමනාකරණය ලෙස, පැහැදිලි කිරීමේ වගකීම අප කොහොමද ඉටු කළ යුත්තේ?",
          my: "စီမံခန့်ခွဲရေးအဖွဲ့အနေနဲ့ ရှင်းလင်းချက်ပေးရေးတာဝန်ကို ဘယ်လိုဆောင်ရွက်သင့်ပါသလဲ။",
        },
      },
      {
        speaker: "B",
        jp: "かいかくのはいけいと、もくてきを、ていねいにつたえることが、なによりもじゅうようだとおもいます。",
        reading:
          "Kaikaku no haikei to, mokuteki wo, teineini tsutaeru koto ga, naniyorimo juuyou da to omoimasu.",
        id: {
          id: "Saya pikir yang paling penting adalah menyampaikan latar belakang dan tujuan reformasi dengan cermat.",
          en: "I think the most important thing is to carefully communicate the background and purpose of the reform.",
          ja: "最も大切なのは改革の背景と目的を丁寧に伝えることだと思います。",
          zh: "我认为最重要的是仔细传达改革的背景和目的。",
          ko: "가장 중요한 것은 개혁의 배경과 목적을 신중하게 전달하는 것이라고 생각합니다.",
          vi: "Tôi nghĩ điều quan trọng nhất là truyền đạt cẩn thận bối cảnh và mục đích của cải cách.",
          ru: "Я думаю, самое важное — тщательно донести предпосылки и цели реформы.",
          ne: "मलाई लाग्छ सुधारको पृष्ठभूमि र उद्देश्य होसियारीपूर्वक सम्प्रेषण गर्नु सबैभन्दा महत्त्वपूर्ण छ।",
          si: "ප්‍රතිසංස්කරණයේ පසුබිම සහ අරමුණ ප්‍රවේශමෙන් ප්‍රකාශ කිරීම වඩාත්ම වැදගත් කියලා මම හිතනවා.",
          my: "အရေးကြီးဆုံးအချက်က ပြုပြင်ပြောင်းလဲရေး၏ နောက်ခံနှင့်ရည်ရွယ်ချက်ကို ဂရုတစိုက်ဖော်ပြခြင်းဖြစ်တယ်လို့ ထင်ပါတယ်။",
        },
      },
      {
        speaker: "A",
        jp: "わかりました。ぜんしゃいんむけのせつめいかいを、はやめにかいさいすることにします。",
        reading:
          "Wakarimashita. Zen-shainmuke no setsumeikai wo, hayameni kaisai suru koto ni shimasu.",
        id: {
          id: "Mengerti. Kami akan menyelenggarakan sesi penjelasan untuk semua karyawan lebih awal.",
          en: "Understood. We will hold an explanatory session for all employees as soon as possible.",
          ja: "承知しました。全社員向けの説明会を早めに開催いたします。",
          zh: "明白了，我们会尽快为全体员工举办说明会。",
          ko: "알겠습니다. 전 직원 대상 설명회를 조속히 개최하겠습니다.",
          vi: "Hiểu rồi. Chúng tôi sẽ tổ chức buổi giải thích cho toàn thể nhân viên sớm nhất có thể.",
          ru: "Понятно. Мы как можно скорее проведём разъяснительное собрание для всех сотрудников.",
          ne: "बुझें। हामी सबै कर्मचारीहरूका लागि व्याख्या सत्र चाँडै आयोजना गर्नेछौं।",
          si: "තේරුණා. අපි සියලුම සේවකයන් සඳහා පැහැදිලි කිරීමේ සැසියක් ඉක්මනින් පවත්වන්නම්.",
          my: "နားလည်ပါပြီ။ ဝန်ထမ်းအားလုံးအတွက် ရှင်းလင်းပွဲကို စောစောကျင်းပပါမယ်။",
        },
      },
    ],
  },
];
const QUIZ_QUESTIONS = [
  // ========== KATEGORI PERKENALAN (10 soal N5) ==========
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: はじめまして。私は田中です。B: 田中さん、よろしくお願いします。",
    hint: { id: "Perkenalan diri", en: "Self-introduction" },
    q: {
      id: "Siapa yang memperkenalkan diri?",
      en: "Who is introducing themselves?",
    },
    opts: [
      { id: "Yamada-san", en: "Yamada-san" },
      { id: "Tanaka-san", en: "Tanaka-san" },
      { id: "Suzuki-san", en: "Suzuki-san" },
      { id: "Satou-san", en: "Satou-san" },
    ],
    ans: 1,
    exp: {
      id: "私は田中です (watashi wa Tanaka desu) = Saya Tanaka. Ini adalah perkenalan diri.",
      en: "私は田中です (watashi wa Tanaka desu) = I am Tanaka. This is a self-introduction.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: お名前は何ですか。B: 山田花子です。",
    hint: { id: "Menanyakan nama", en: "Asking for a name" },
    q: { id: "Siapa nama orang tersebut?", en: "What is that person's name?" },
    opts: [
      { id: "Yamada Hanako", en: "Yamada Hanako" },
      { id: "Tanaka Hanako", en: "Tanaka Hanako" },
      { id: "Suzuki Hanako", en: "Suzuki Hanako" },
      { id: "Satou Hanako", en: "Satou Hanako" },
    ],
    ans: 0,
    exp: {
      id: "山田花子 (Yamada Hanako) = nama orang tersebut.",
      en: "山田花子 (Yamada Hanako) = that person's name.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: あなたは学生ですか。B: はい、学生です。",
    hint: { id: "Pekerjaan", en: "Occupation" },
    q: { id: "Apa pekerjaan B?", en: "What is B's job?" },
    opts: [
      { id: "Karyawan", en: "Employee" },
      { id: "Guru", en: "Teacher" },
      { id: "Mahasiswa", en: "Student" },
      { id: "Dokter", en: "Doctor" },
    ],
    ans: 2,
    exp: { id: "学生 (gakusei) = mahasiswa.", en: "学生 (gakusei) = student." },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: おいくつですか。B: 二十歳です。",
    hint: { id: "Menanyakan umur", en: "Asking about age" },
    q: { id: "Berapa umur B?", en: "How old is B?" },
    opts: ["18歳", "19歳", "20歳", "21歳"],
    ans: 2,
    exp: {
      id: "二十歳 (hatachi) = 20 tahun.",
      en: "二十歳 (hatachi) = 20 years old.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: お国はどちらですか。B: インドネシアです。",
    hint: { id: "Menanyakan asal negara", en: "Asking about home country" },
    q: { id: "Dari mana asal B?", en: "Where is B from?" },
    opts: [
      { id: "Jepang", en: "Japan" },
      { id: "Korea", en: "Korea" },
      { id: "Indonesia", en: "Indonesia" },
      { id: "Cina", en: "China" },
    ],
    ans: 2,
    exp: {
      id: "インドネシア (Indoneshia) = Indonesia.",
      en: "インドネシア (Indoneshia) = Indonesia.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 私は会社員です。B: 私も会社員です。",
    hint: { id: "Pekerjaan", en: "Occupation" },
    q: { id: "Apa pekerjaan A dan B?", en: "What are A's and B's jobs?" },
    opts: [
      { id: "Keduanya karyawan", en: "Both are employees" },
      { id: "A karyawan, B bukan", en: "A is an employee, B is not" },
      { id: "A bukan karyawan, B karyawan", en: "A is not an employee, B is" },
      { id: "Keduanya bukan karyawan", en: "Neither is an employee" },
    ],
    ans: 0,
    exp: {
      id: "会社員 (kaishain) = karyawan; 私も (watashi mo) = saya juga.",
      en: "会社員 (kaishain) = company employee; 私も (watashi mo) = me too.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 初めまして。私は鈴木です。B: 鈴木さん、こんにちは。",
    hint: { id: "Sapaan", en: "Greeting" },
    q: { id: "Apa yang diucapkan B kepada A?", en: "What does B say to A?" },
    opts: [
      { id: "Selamat pagi", en: "Good morning" },
      { id: "Selamat siang", en: "Good afternoon" },
      { id: "Selamat malam", en: "Good evening" },
      { id: "Sampai jumpa", en: "See you" },
    ],
    ans: 1,
    exp: {
      id: "こんにちは (konnichiwa) = selamat siang.",
      en: "こんにちは (konnichiwa) = good afternoon.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 私は日本語を勉強しています。B: そうですか。",
    hint: { id: "Kegiatan", en: "Activity" },
    q: { id: "Apa yang dilakukan A?", en: "What is A doing?" },
    opts: [
      { id: "Belajar bahasa Inggris", en: "Studying English" },
      { id: "Belajar bahasa Jepang", en: "Studying Japanese" },
      { id: "Bekerja", en: "Working" },
      { id: "Berlibur", en: "On vacation" },
    ],
    ans: 1,
    exp: {
      id: "日本語を勉強しています (nihongo o benkyou shite imasu) = sedang belajar bahasa Jepang.",
      en: "日本語を勉強しています (nihongo o benkyou shite imasu) = is studying Japanese.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: これは私の友達です。B: はじめまして。",
    hint: { id: "Memperkenalkan teman", en: "Introducing a friend" },
    q: { id: "Siapa yang diperkenalkan?", en: "Who is being introduced?" },
    opts: [
      { id: "Keluarga", en: "Family" },
      { id: "Teman", en: "Friend" },
      { id: "Guru", en: "Teacher" },
      { id: "Dokter", en: "Doctor" },
    ],
    ans: 1,
    exp: { id: "友達 (tomodachi) = teman.", en: "友達 (tomodachi) = friend." },
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 私は毎日七時に起きます。B: 私は六時に起きます。",
    hint: { id: "Kebiasaan bangun pagi", en: "Morning wake-up habit" },
    q: {
      id: "Jam berapa A bangun setiap hari?",
      en: "What time does A wake up every day?",
    },
    opts: ["6:00", "6:30", "7:00", "7:30"],
    ans: 2,
    exp: { id: "七時 (shichi-ji) = 7:00.", en: "七時 (shichi-ji) = 7:00." },
  },

  // ========== KATEGORI SEKOLAH (10 soal N5) ==========
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: これは何ですか。B: それは本です。",
    hint: { id: "Benda di sekolah", en: "Objects at school" },
    q: { id: "Apa benda yang ditunjukkan?", en: "What object is being shown?" },
    opts: [
      { id: "Pensil", en: "Pencil" },
      { id: "Buku", en: "Book" },
      { id: "Penghapus", en: "Eraser" },
      { id: "Penggaris", en: "Ruler" },
    ],
    ans: 1,
    exp: { id: "本 (hon) = buku.", en: "本 (hon) = book." },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 学校はどこですか。B: あそこです。",
    hint: { id: "Lokasi sekolah", en: "School location" },
    q: { id: "Di mana sekolah?", en: "Where is the school?" },
    opts: [
      { id: "Dekat sini", en: "Near here" },
      { id: "Di sana", en: "Over there" },
      { id: "Jauh", en: "Far" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 1,
    exp: {
      id: "あそこ (asoko) = di sana.",
      en: "あそこ (asoko) = over there.",
    },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 今、何時ですか。B: 九時です。",
    hint: { id: "Waktu", en: "Time" },
    q: { id: "Jam berapa sekarang?", en: "What time is it now?" },
    opts: ["8:00", "9:00", "10:00", "11:00"],
    ans: 1,
    exp: { id: "九時 (ku-ji) = 9:00.", en: "九時 (ku-ji) = 9:00." },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 明日は何曜日ですか。B: 月曜日です。",
    hint: { id: "Hari", en: "Day" },
    q: { id: "Hari apa besok?", en: "What day is tomorrow?" },
    opts: [
      { id: "Senin", en: "Monday" },
      { id: "Selasa", en: "Tuesday" },
      { id: "Rabu", en: "Wednesday" },
      { id: "Kamis", en: "Thursday" },
    ],
    ans: 0,
    exp: {
      id: "月曜日 (getsuyoubi) = Senin.",
      en: "月曜日 (getsuyoubi) = Monday.",
    },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: これはいくらですか。B: 五百円です。",
    hint: { id: "Harga barang", en: "Price of an item" },
    q: { id: "Berapa harga barang ini?", en: "How much does this item cost?" },
    opts: ["100円", "300円", "500円", "1,000円"],
    ans: 2,
    exp: {
      id: "五百円 (go-hyaku-en) = 500 yen.",
      en: "五百円 (go-hyaku-en) = 500 yen.",
    },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 先生はどこにいますか。B: 教室にいます。",
    hint: { id: "Lokasi guru", en: "Teacher's location" },
    q: { id: "Di mana guru?", en: "Where is the teacher?" },
    opts: [
      { id: "Perpustakaan", en: "Library" },
      { id: "Kantin", en: "Cafeteria" },
      { id: "Ruang kelas", en: "Classroom" },
      { id: "Lapangan", en: "Field" },
    ],
    ans: 2,
    exp: {
      id: "教室 (kyoushitsu) = ruang kelas.",
      en: "教室 (kyoushitsu) = classroom.",
    },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: これは何の教科書ですか。B: 日本語の教科書です。",
    hint: { id: "Buku pelajaran", en: "Textbook" },
    q: { id: "Buku pelajaran apa ini?", en: "What textbook is this?" },
    opts: [
      { id: "Matematika", en: "Mathematics" },
      { id: "Bahasa Jepang", en: "Japanese" },
      { id: "Sejarah", en: "History" },
      { id: "Sains", en: "Science" },
    ],
    ans: 1,
    exp: {
      id: "日本語の教科書 (nihongo no kyoukasho) = buku pelajaran bahasa Jepang.",
      en: "日本語の教科書 (nihongo no kyoukasho) = Japanese language textbook.",
    },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 学校に何がありますか。B: 図書館があります。",
    hint: { id: "Fasilitas sekolah", en: "School facilities" },
    q: { id: "Apa yang ada di sekolah?", en: "What is at school?" },
    opts: [
      { id: "Taman", en: "Park" },
      { id: "Kolam renang", en: "Swimming pool" },
      { id: "Perpustakaan", en: "Library" },
      { id: "Restoran", en: "Restaurant" },
    ],
    ans: 2,
    exp: {
      id: "図書館 (toshokan) = perpustakaan.",
      en: "図書館 (toshokan) = library.",
    },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 私は九時に学校に行きます。B: 私は八時に行きます。",
    hint: { id: "Waktu berangkat", en: "Departure time" },
    q: {
      id: "Jam berapa A pergi ke sekolah?",
      en: "What time does A go to school?",
    },
    opts: ["8:00", "8:30", "9:00", "9:30"],
    ans: 2,
    exp: { id: "九時 (ku-ji) = 9:00.", en: "九時 (ku-ji) = 9:00." },
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: この問題は難しいですか。B: いいえ、やさしいです。",
    hint: { id: "Tingkat kesulitan", en: "Difficulty level" },
    q: { id: "Bagaimana soal ini?", en: "How about this one?" },
    opts: [
      { id: "Sulit", en: "Difficult" },
      { id: "Mudah", en: "Easy" },
      { id: "Menarik", en: "Interesting" },
      { id: "Membosankan", en: "Boring" },
    ],
    ans: 1,
    exp: {
      id: "やさしい (yasashii) = mudah.",
      en: "やさしい (yasashii) = easy.",
    },
  },

  // ========== KATEGORI BELANJA (10 soal N5) ==========
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これをください。B: はい、ありがとうございます。",
    hint: { id: "Membeli barang", en: "Buying an item" },
    q: { id: "Apa yang dilakukan A?", en: "What is A doing?" },
    opts: [
      { id: "Melihat barang", en: "Looking at items" },
      { id: "Membeli barang", en: "Buying an item" },
      { id: "Mengembalikan barang", en: "Returning an item" },
      { id: "Meminjam barang", en: "Borrowing an item" },
    ],
    ans: 1,
    exp: {
      id: "ください (kudasai) = tolong berikan/minta (digunakan saat membeli).",
      en: "ください (kudasai) = please give/I'd like (used when buying).",
    },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これはいくらですか。B: 三百円です。",
    hint: { id: "Harga barang", en: "Price of an item" },
    q: { id: "Berapa harga barang ini?", en: "How much is this item?" },
    opts: ["100円", "200円", "300円", "400円"],
    ans: 2,
    exp: {
      id: "三百円 (san-byaku-en) = 300 yen.",
      en: "三百円 (san-byaku-en) = 300 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: りんごをください。B: はい、どうぞ。",
    hint: { id: "Membeli buah", en: "Buying fruit" },
    q: { id: "Apa yang dibeli A?", en: "What did A buy?" },
    opts: [
      { id: "Pisang", en: "Banana" },
      { id: "Apel", en: "Apple" },
      { id: "Jeruk", en: "Orange" },
      { id: "Anggur", en: "Grapes" },
    ],
    ans: 1,
    exp: { id: "りんご (ringo) = apel.", en: "りんご (ringo) = apple." },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: おいくらですか。B: 二千円です。",
    hint: { id: "Total belanja", en: "Total purchase" },
    q: {
      id: "Berapa total belanja?",
      en: "What is the total purchase amount?",
    },
    opts: ["1,000円", "2,000円", "3,000円", "4,000円"],
    ans: 1,
    exp: {
      id: "二千円 (ni-sen-en) = 2,000 yen.",
      en: "二千円 (ni-sen-en) = 2,000 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: 赤い靴が欲しいです。B: こちらはどうですか。",
    hint: { id: "Keinginan membeli", en: "Desire to buy" },
    q: { id: "Apa yang diinginkan A?", en: "What does A want?" },
    opts: [
      { id: "Baju merah", en: "Red shirt" },
      { id: "Sepatu merah", en: "Red shoes" },
      { id: "Tas merah", en: "Red bag" },
      { id: "Topi merah", en: "Red hat" },
    ],
    ans: 1,
    exp: {
      id: "赤い靴 (akai kutsu) = sepatu merah.",
      en: "赤い靴 (akai kutsu) = red shoes.",
    },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: この店は何時に閉まりますか。B: 八時に閉まります。",
    hint: { id: "Jam tutup toko", en: "Store closing hours" },
    q: { id: "Jam berapa toko tutup?", en: "What time does the store close?" },
    opts: ["7:00", "7:30", "8:00", "8:30"],
    ans: 2,
    exp: { id: "八時 (hachi-ji) = 8:00.", en: "八時 (hachi-ji) = 8:00." },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これを試着してもいいですか。B: はい、どうぞ。",
    hint: { id: "Mencoba pakaian", en: "Trying on clothes" },
    q: { id: "Apa yang ingin dilakukan A?", en: "What does A want to do?" },
    opts: [
      { id: "Membeli", en: "Buying" },
      { id: "Mencoba", en: "Trying on" },
      { id: "Melihat", en: "Looking" },
      { id: "Mengembalikan", en: "Returning" },
    ],
    ans: 1,
    exp: {
      id: "試着 (shichaku) = mencoba pakaian.",
      en: "試着 (shichaku) = trying on clothes.",
    },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これ、安いですね。B: ええ、千円ですから。",
    hint: { id: "Harga murah", en: "Low price" },
    q: { id: "Berapa harga barang tersebut?", en: "How much is that item?" },
    opts: ["500円", "1,000円", "1,500円", "2,000円"],
    ans: 1,
    exp: {
      id: "千円 (sen-en) = 1,000 yen; 安い (yasui) = murah.",
      en: "千円 (sen-en) = 1,000 yen; 安い (yasui) = cheap.",
    },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: このかばんは大きいですか。B: いいえ、小さいです。",
    hint: { id: "Ukuran tas", en: "Bag size" },
    q: { id: "Bagaimana ukuran tas ini?", en: "How is the size of this bag?" },
    opts: [
      { id: "Besar", en: "Large" },
      { id: "Kecil", en: "Small" },
      { id: "Sedang", en: "Medium" },
      { id: "Sangat besar", en: "Very large" },
    ],
    ans: 1,
    exp: { id: "小さい (chiisai) = kecil.", en: "小さい (chiisai) = small." },
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これを包んでください。B: はい、かしこまりました。",
    hint: { id: "Membungkus barang", en: "Wrapping an item" },
    q: { id: "Apa yang diminta A?", en: "What did A ask for?" },
    opts: [
      { id: "Membayar", en: "Paying" },
      { id: "Membungkus", en: "Wrapping" },
      { id: "Mengganti", en: "Exchanging" },
      { id: "Mengambil", en: "Picking up" },
    ],
    ans: 1,
    exp: {
      id: "包んでください (tsutsunde kudasai) = tolong bungkus.",
      en: "包んでください (tsutsunde kudasai) = please wrap it.",
    },
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N5) ==========
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 駅はどこですか。B: あそこです。",
    hint: { id: "Lokasi stasiun", en: "Station location" },
    q: { id: "Di mana stasiun?", en: "Where is the station?" },
    opts: [
      { id: "Dekat sini", en: "Near here" },
      { id: "Di sana", en: "Over there" },
      { id: "Jauh", en: "Far" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 1,
    exp: {
      id: "駅 (eki) = stasiun; あそこ (asoko) = di sana.",
      en: "駅 (eki) = station; あそこ (asoko) = over there.",
    },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 電車は何時に来ますか。B: 九時に来ます。",
    hint: { id: "Jadwal kereta", en: "Train schedule" },
    q: {
      id: "Jam berapa kereta datang?",
      en: "What time does the train arrive?",
    },
    opts: ["8:00", "8:30", "9:00", "9:30"],
    ans: 2,
    exp: { id: "九時 (ku-ji) = 9:00.", en: "九時 (ku-ji) = 9:00." },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: バスで行きますか。B: いいえ、歩きます。",
    hint: { id: "Cara pergi", en: "How to get there" },
    q: { id: "Bagaimana B pergi?", en: "How does B go there?" },
    opts: [
      { id: "Naik bus", en: "Taking the bus" },
      { id: "Jalan kaki", en: "On foot" },
      { id: "Naik taksi", en: "Taking a taxi" },
      { id: "Naik kereta", en: "Taking the train" },
    ],
    ans: 1,
    exp: {
      id: "歩きます (arukimasu) = berjalan kaki.",
      en: "歩きます (arukimasu) = to walk.",
    },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: この電車は東京に行きますか。B: はい、行きます。",
    hint: { id: "Tujuan kereta", en: "Train destination" },
    q: { id: "Ke mana kereta ini pergi?", en: "Where does this train go?" },
    opts: [
      { id: "Osaka", en: "Osaka" },
      { id: "Tokyo", en: "Tokyo" },
      { id: "Nagoya", en: "Nagoya" },
      { id: "Kyoto", en: "Kyoto" },
    ],
    ans: 1,
    exp: { id: "東京 (Toukyou) = Tokyo.", en: "東京 (Toukyou) = Tokyo." },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 自転車はありますか。B: はい、あります。",
    hint: { id: "Ketersediaan sepeda", en: "Bicycle availability" },
    q: { id: "Apakah ada sepeda?", en: "Is there a bicycle?" },
    opts: [
      { id: "Ada", en: "Yes, there is" },
      { id: "Tidak ada", en: "None" },
      { id: "Mungkin", en: "Maybe" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 0,
    exp: {
      id: "あります (arimasu) = ada.",
      en: "あります (arimasu) = there is.",
    },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: ここから学校まで遠いですか。B: いいえ、近いです。",
    hint: { id: "Jarak", en: "Distance" },
    q: {
      id: "Apakah sekolah jauh dari sini?",
      en: "Is the school far from here?",
    },
    opts: [
      { id: "Jauh", en: "Far" },
      { id: "Dekat", en: "Near" },
      { id: "Sangat jauh", en: "Very far" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 1,
    exp: { id: "近い (chikai) = dekat.", en: "近い (chikai) = near." },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: タクシーはどこにいますか。B: あそこにいます。",
    hint: { id: "Lokasi taksi", en: "Taxi location" },
    q: { id: "Di mana taksi?", en: "Where is the taxi?" },
    opts: [
      { id: "Di sini", en: "Here" },
      { id: "Di sana", en: "Over there" },
      { id: "Di rumah", en: "At home" },
      { id: "Di kantor", en: "At the office" },
    ],
    ans: 1,
    exp: {
      id: "あそこ (asoko) = di sana.",
      en: "あそこ (asoko) = over there.",
    },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 何分かかりますか。B: 十分です。",
    hint: { id: "Waktu tempuh", en: "Travel time" },
    q: {
      id: "Berapa menit waktu yang dibutuhkan?",
      en: "How many minutes are needed?",
    },
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: { id: "十分 (juppun) = 10 menit.", en: "十分 (juppun) = 10 minutes." },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: このバスは学校に行きますか。B: いいえ、行きません。",
    hint: { id: "Rute bus", en: "Bus route" },
    q: {
      id: "Apakah bus ini pergi ke sekolah?",
      en: "Does this bus go to school?",
    },
    opts: [
      { id: "Ya, pergi", en: "Yes, it goes there" },
      { id: "Tidak, tidak pergi", en: "No, it doesn't go there" },
      { id: "Mungkin", en: "Maybe" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 1,
    exp: {
      id: "行きません (ikimasen) = tidak pergi.",
      en: "行きません (ikimasen) = does not go.",
    },
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 飛行機は速いですか。B: はい、とても速いです。",
    hint: { id: "Kecepatan pesawat", en: "Airplane speed" },
    q: { id: "Bagaimana pesawat?", en: "How is the airplane?" },
    opts: [
      { id: "Lambat", en: "Slow" },
      { id: "Cepat", en: "Fast" },
      { id: "Besar", en: "Large" },
      { id: "Kecil", en: "Small" },
    ],
    ans: 1,
    exp: {
      id: "速い (hayai) = cepat; とても (totemo) = sangat.",
      en: "速い (hayai) = fast; とても (totemo) = very.",
    },
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N5) ==========
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 朝ごはんを食べますか。B: はい、食べます。",
    hint: { id: "Kebiasaan sarapan", en: "Breakfast habit" },
    q: { id: "Apakah B sarapan?", en: "Does B eat breakfast?" },
    opts: [
      { id: "Ya, sarapan", en: "Yes, eats breakfast" },
      { id: "Tidak, tidak sarapan", en: "No, doesn't eat breakfast" },
      { id: "Kadang-kadang", en: "Sometimes" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 0,
    exp: {
      id: "食べます (tabemasu) = makan.",
      en: "食べます (tabemasu) = to eat.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 私は七時に起きます。B: 私は六時に起きます。",
    hint: { id: "Waktu bangun", en: "Wake-up time" },
    q: { id: "Jam berapa A bangun?", en: "What time does A wake up?" },
    opts: ["6:00", "6:30", "7:00", "7:30"],
    ans: 2,
    exp: { id: "七時 (shichi-ji) = 7:00.", en: "七時 (shichi-ji) = 7:00." },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: コーヒーが好きですか。B: はい、好きです。",
    hint: { id: "Kesukaan", en: "Preference" },
    q: { id: "Apakah B suka kopi?", en: "Does B like coffee?" },
    opts: [
      { id: "Suka", en: "Like" },
      { id: "Tidak suka", en: "Dislike" },
      { id: "Biasa saja", en: "So-so" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 0,
    exp: { id: "好き (suki) = suka.", en: "好き (suki) = to like." },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 毎日何をしますか。B: 勉強します。",
    hint: { id: "Kegiatan harian", en: "Daily activity" },
    q: {
      id: "Apa yang B lakukan setiap hari?",
      en: "What does B do every day?",
    },
    opts: [
      { id: "Bekerja", en: "Working" },
      { id: "Belajar", en: "Studying" },
      { id: "Olahraga", en: "Exercise" },
      { id: "Tidur", en: "Sleeping" },
    ],
    ans: 1,
    exp: {
      id: "勉強します (benkyou shimasu) = belajar.",
      en: "勉強します (benkyou shimasu) = to study.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 週末は何をしますか。B: 映画を見ます。",
    hint: { id: "Kegiatan akhir pekan", en: "Weekend activity" },
    q: {
      id: "Apa yang B lakukan di akhir pekan?",
      en: "What does B do on weekends?",
    },
    opts: [
      { id: "Menonton TV", en: "Watching TV" },
      { id: "Menonton film", en: "Watching a movie" },
      { id: "Membaca buku", en: "Reading a book" },
      { id: "Bermain game", en: "Playing games" },
    ],
    ans: 1,
    exp: {
      id: "映画を見ます (eiga o mimasu) = menonton film.",
      en: "映画を見ます (eiga o mimasu) = to watch a movie.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: お酒を飲みますか。B: いいえ、飲みません。",
    hint: { id: "Minum alkohol", en: "Drinking alcohol" },
    q: { id: "Apakah B minum alkohol?", en: "Does B drink alcohol?" },
    opts: [
      { id: "Ya, minum", en: "Yes, drinks" },
      { id: "Tidak, tidak minum", en: "No, doesn't drink" },
      { id: "Kadang-kadang", en: "Sometimes" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 1,
    exp: {
      id: "飲みません (nomimasen) = tidak minum.",
      en: "飲みません (nomimasen) = does not drink.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 毎日何時間寝ますか。B: 七時間寝ます。",
    hint: { id: "Waktu tidur", en: "Sleep time" },
    q: {
      id: "Berapa jam B tidur setiap hari?",
      en: "How many hours does B sleep every day?",
    },
    opts: ["5時間", "6時間", "7時間", "8時間"],
    ans: 2,
    exp: {
      id: "七時間 (nana-jikan) = 7 jam.",
      en: "七時間 (nana-jikan) = 7 hours.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: あなたの趣味は何ですか。B: 音楽を聞くことです。",
    hint: { id: "Hobi", en: "Hobby" },
    q: { id: "Apa hobi B?", en: "What is B's hobby?" },
    opts: [
      { id: "Mendengarkan musik", en: "Listening to music" },
      { id: "Bermain musik", en: "Playing music" },
      { id: "Menyanyi", en: "Singing" },
      { id: "Menari", en: "Dancing" },
    ],
    ans: 0,
    exp: {
      id: "音楽を聞くこと (ongaku o kiku koto) = mendengarkan musik.",
      en: "音楽を聞くこと (ongaku o kiku koto) = listening to music.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 疲れましたか。B: はい、疲れました。",
    hint: { id: "Kondisi", en: "Condition" },
    q: { id: "Bagaimana perasaan B?", en: "How does B feel?" },
    opts: [
      { id: "Senang", en: "Happy" },
      { id: "Sedih", en: "Sad" },
      { id: "Lelah", en: "Tired" },
      { id: "Marah", en: "Angry" },
    ],
    ans: 2,
    exp: {
      id: "疲れました (tsukaremashita) = lelah.",
      en: "疲れました (tsukaremashita) = tired.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 今日は暑いですね。B: ええ、とても暑いです。",
    hint: { id: "Cuaca", en: "Weather" },
    q: { id: "Bagaimana cuaca hari ini?", en: "How is the weather today?" },
    opts: [
      { id: "Dingin", en: "Cold" },
      { id: "Panas", en: "Hot" },
      { id: "Hujan", en: "Rain" },
      { id: "Berawan", en: "Cloudy" },
    ],
    ans: 1,
    exp: { id: "暑い (atsui) = panas.", en: "暑い (atsui) = hot." },
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N5) ==========
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: こんにちは。B: こんにちは。",
    hint: { id: "Sapaan", en: "Greeting" },
    q: { id: "Apa yang diucapkan mereka?", en: "What did they say?" },
    opts: [
      { id: "Selamat pagi", en: "Good morning" },
      { id: "Selamat siang", en: "Good afternoon" },
      { id: "Selamat malam", en: "Good evening" },
      { id: "Sampai jumpa", en: "See you" },
    ],
    ans: 1,
    exp: {
      id: "こんにちは (konnichiwa) = selamat siang.",
      en: "こんにちは (konnichiwa) = good afternoon.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お元気ですか。B: はい、元気です。",
    hint: { id: "Menanyakan kabar", en: "Asking how someone is" },
    q: { id: "Bagaimana kabar B?", en: "How is B doing?" },
    opts: [
      { id: "Baik", en: "Fine" },
      { id: "Kurang baik", en: "Not very well" },
      { id: "Sakit", en: "Sick" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 0,
    exp: {
      id: "元気です (genki desu) = baik/ sehat.",
      en: "元気です (genki desu) = fine/well.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: すみません。B: はい、何ですか。",
    hint: { id: "Meminta perhatian", en: "Asking for attention" },
    q: { id: "Apa yang diucapkan A?", en: "What did A say?" },
    opts: [
      { id: "Maaf", en: "Sorry" },
      { id: "Terima kasih", en: "Thank you" },
      { id: "Selamat pagi", en: "Good morning" },
      { id: "Sampai jumpa", en: "See you" },
    ],
    ans: 0,
    exp: {
      id: "すみません (sumimasen) = maaf/ permisi.",
      en: "すみません (sumimasen) = sorry/excuse me.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: ありがとうございます。B: どういたしまして。",
    hint: { id: "Ucapan terima kasih", en: "Expression of thanks" },
    q: { id: "Apa yang diucapkan B?", en: "What did B say?" },
    opts: [
      { id: "Maaf", en: "Sorry" },
      { id: "Terima kasih", en: "Thank you" },
      { id: "Sama-sama", en: "You're welcome" },
      { id: "Selamat tinggal", en: "Goodbye" },
    ],
    ans: 2,
    exp: {
      id: "どういたしまして (dou itashimashite) = sama-sama.",
      en: "どういたしまして (dou itashimashite) = you're welcome.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お名前は。B: 田中です。",
    hint: { id: "Menanyakan nama", en: "Asking for a name" },
    q: { id: "Siapa nama B?", en: "What is B's name?" },
    opts: [
      { id: "Suzuki", en: "Suzuki" },
      { id: "Tanaka", en: "Tanaka" },
      { id: "Yamada", en: "Yamada" },
      { id: "Satou", en: "Satou" },
    ],
    ans: 1,
    exp: {
      id: "田中 (Tanaka) = nama keluarga.",
      en: "田中 (Tanaka) = family name.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お茶を飲みませんか。B: はい、飲みます。",
    hint: { id: "Ajakan minum teh", en: "Invitation for tea" },
    q: { id: "Apakah B mau minum teh?", en: "Does B want to drink tea?" },
    opts: [
      { id: "Mau", en: "Wants to" },
      { id: "Tidak mau", en: "Doesn't want to" },
      { id: "Mungkin", en: "Maybe" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 0,
    exp: {
      id: "飲みます (nomimasu) = minum.",
      en: "飲みます (nomimasu) = to drink.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: さようなら。B: さようなら。",
    hint: { id: "Perpisahan", en: "Farewell" },
    q: { id: "Apa yang mereka ucapkan?", en: "What did they say?" },
    opts: [
      { id: "Selamat pagi", en: "Good morning" },
      { id: "Selamat siang", en: "Good afternoon" },
      { id: "Selamat malam", en: "Good evening" },
      { id: "Sampai jumpa", en: "See you" },
    ],
    ans: 3,
    exp: {
      id: "さようなら (sayounara) = selamat tinggal/sampai jumpa.",
      en: "さようなら (sayounara) = goodbye/farewell.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: これは何ですか。B: これは本です。",
    hint: { id: "Menanyakan benda", en: "Asking about an object" },
    q: { id: "Apa benda itu?", en: "What is that object?" },
    opts: [
      { id: "Pensil", en: "Pencil" },
      { id: "Buku", en: "Book" },
      { id: "Penghapus", en: "Eraser" },
      { id: "Penggaris", en: "Ruler" },
    ],
    ans: 1,
    exp: { id: "本 (hon) = buku.", en: "本 (hon) = book." },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お腹が空きました。B: 私もです。",
    hint: { id: "Rasa lapar", en: "Feeling hungry" },
    q: { id: "Bagaimana perasaan A?", en: "How does A feel?" },
    opts: [
      { id: "Lapar", en: "Hungry" },
      { id: "Haus", en: "Thirsty" },
      { id: "Lelah", en: "Tired" },
      { id: "Kenyang", en: "Full (not hungry)" },
    ],
    ans: 0,
    exp: {
      id: "お腹が空きました (onaka ga sukimashita) = lapar.",
      en: "お腹が空きました (onaka ga sukimashita) = hungry.",
    },
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: これをください。B: はい、どうぞ。",
    hint: { id: "Meminta barang", en: "Requesting an item" },
    q: { id: "Apa yang diminta A?", en: "What did A ask for?" },
    opts: [
      { id: "Membeli", en: "Buying" },
      { id: "Melihat", en: "Looking" },
      { id: "Meminjam", en: "Borrowing" },
      { id: "Memberi", en: "Giving" },
    ],
    ans: 0,
    exp: {
      id: "ください (kudasai) = tolong berikan (digunakan saat membeli/ meminta).",
      en: "ください (kudasai) = please give (used when buying/asking for something).",
    },
  },

  // ========== KATEGORI KOSAKATA (10 soal N5) ==========
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: これは何の色ですか。B: 赤です。",
    hint: { id: "Warna", en: "Color" },
    q: { id: "Apa warna ini?", en: "What color is this?" },
    opts: [
      { id: "Biru", en: "Blue" },
      { id: "Merah", en: "Red" },
      { id: "Kuning", en: "Yellow" },
      { id: "Hijau", en: "Green" },
    ],
    ans: 1,
    exp: { id: "赤 (aka) = merah.", en: "赤 (aka) = red." },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: この食べ物は何ですか。B: りんごです。",
    hint: { id: "Makanan", en: "Food" },
    q: { id: "Apa makanan ini?", en: "What is this food?" },
    opts: [
      { id: "Pisang", en: "Banana" },
      { id: "Apel", en: "Apple" },
      { id: "Jeruk", en: "Orange" },
      { id: "Anggur", en: "Grapes" },
    ],
    ans: 1,
    exp: { id: "りんご (ringo) = apel.", en: "りんご (ringo) = apple." },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 今日は何日ですか。B: 十五日です。",
    hint: { id: "Tanggal", en: "Date" },
    q: { id: "Tanggal berapa hari ini?", en: "What is today's date?" },
    opts: ["10日", "12日", "15日", "20日"],
    ans: 2,
    exp: {
      id: "十五日 (juugo-nichi) = tanggal 15.",
      en: "十五日 (juugo-nichi) = the 15th.",
    },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: この動物は何ですか。B: 猫です。",
    hint: { id: "Hewan", en: "Animal" },
    q: { id: "Hewan apa ini?", en: "What animal is this?" },
    opts: [
      { id: "Anjing", en: "Dog" },
      { id: "Kucing", en: "Cat" },
      { id: "Kelinci", en: "Rabbit" },
      { id: "Burung", en: "Bird" },
    ],
    ans: 1,
    exp: { id: "猫 (neko) = kucing.", en: "猫 (neko) = cat." },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 私は毎日水を飲みます。B: 私もです。",
    hint: { id: "Minuman", en: "Drink" },
    q: {
      id: "Apa yang diminum A setiap hari?",
      en: "What does A drink every day?",
    },
    opts: [
      { id: "Teh", en: "Tea" },
      { id: "Kopi", en: "Coffee" },
      { id: "Air", en: "Water" },
      { id: "Susu", en: "Milk" },
    ],
    ans: 2,
    exp: { id: "水 (mizu) = air.", en: "水 (mizu) = water." },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: これはいくらですか。B: 百円です。",
    hint: { id: "Harga", en: "Price" },
    q: { id: "Berapa harga ini?", en: "How much is this?" },
    opts: ["50円", "100円", "150円", "200円"],
    ans: 1,
    exp: { id: "百円 (hyaku-en) = 100 yen.", en: "百円 (hyaku-en) = 100 yen." },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 私は大学生です。B: 私も大学生です。",
    hint: { id: "Pekerjaan", en: "Occupation" },
    q: { id: "Apa pekerjaan A?", en: "What is A's occupation?" },
    opts: [
      { id: "Guru", en: "Teacher" },
      { id: "Dokter", en: "Doctor" },
      { id: "Mahasiswa", en: "Student" },
      { id: "Karyawan", en: "Employee" },
    ],
    ans: 2,
    exp: {
      id: "大学生 (daigakusei) = mahasiswa.",
      en: "大学生 (daigakusei) = university student.",
    },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 今は何月ですか。B: 四月です。",
    hint: { id: "Bulan", en: "Month" },
    q: { id: "Bulan apa sekarang?", en: "What month is it now?" },
    opts: [
      { id: "Maret", en: "March" },
      { id: "April", en: "April" },
      { id: "Mei", en: "May" },
      { id: "Juni", en: "June" },
    ],
    ans: 1,
    exp: { id: "四月 (shigatsu) = April.", en: "四月 (shigatsu) = April." },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: この車は大きいですか。B: はい、大きいです。",
    hint: { id: "Ukuran", en: "Size" },
    q: { id: "Bagaimana mobil ini?", en: "How is this car?" },
    opts: [
      { id: "Besar", en: "Big" },
      { id: "Kecil", en: "Small" },
      { id: "Cepat", en: "Fast" },
      { id: "Lambat", en: "Slow" },
    ],
    ans: 0,
    exp: { id: "大きい (ookii) = besar.", en: "大きい (ookii) = big." },
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: あなたの国はどこですか。B: インドネシアです。",
    hint: { id: "Negara", en: "Country" },
    q: { id: "Dari mana asal B?", en: "Where is B from?" },
    opts: [
      { id: "Jepang", en: "Japan" },
      { id: "Korea", en: "Korea" },
      { id: "Indonesia", en: "Indonesia" },
      { id: "Cina", en: "China" },
    ],
    ans: 2,
    exp: {
      id: "インドネシア (Indoneshia) = Indonesia.",
      en: "インドネシア (Indoneshia) = Indonesia.",
    },
  },

  // ========== KATEGORI SEKOLAH (10 soal N4) ==========
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 明日の日本語のテストは何時からですか。B: 九時半からです。遅れないでくださいね。",
    hint: { id: "Jadwal ujian", en: "Exam schedule" },
    q: {
      id: "Jam berapa ujian bahasa Jepang dimulai?",
      en: "What time does the Japanese exam start?",
    },
    opts: ["9:00", "9:15", "9:30", "10:00"],
    ans: 2,
    exp: {
      id: "九時半 (kuji han) = 9:30; 遅れないで (okurenai de) = jangan terlambat.",
      en: "九時半 (kuji han) = 9:30; 遅れないで (okurenai de) = don't be late.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: このクラスには生徒が何人いますか。B: 二十五人です。そのうち、留学生は五人です。",
    hint: { id: "Jumlah siswa", en: "Number of students" },
    q: {
      id: "Berapa jumlah siswa di kelas ini?",
      en: "How many students are in this class?",
    },
    opts: ["20人", "25人", "30人", "35人"],
    ans: 1,
    exp: {
      id: "二十五人 (nijuugo-nin) = 25 orang; 留学生 (ryuugakusei) = mahasiswa asing.",
      en: "二十五人 (nijuugo-nin) = 25 people; 留学生 (ryuugakusei) = foreign student.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 次の授業は何の授業ですか。B: 数学の授業です。一時間目の終わりに教室を移動してください。",
    hint: { id: "Jadwal pelajaran", en: "Class schedule" },
    q: {
      id: "Mata pelajaran apa yang akan datang?",
      en: "What subject is coming up next?",
    },
    opts: [
      { id: "Bahasa Jepang", en: "Japanese" },
      { id: "Matematika", en: "Mathematics" },
      { id: "Sejarah", en: "History" },
      { id: "Sains", en: "Science" },
    ],
    ans: 1,
    exp: {
      id: "数学 (suugaku) = matematika; 移動してください (idou shite kudasai) = tolong pindah.",
      en: "数学 (suugaku) = mathematics; 移動してください (idou shite kudasai) = please move.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この大学の図書館は何時まで開いていますか。B: 平日は八時まで、週末は六時までです。",
    hint: { id: "Jam buka perpustakaan", en: "Library opening hours" },
    q: {
      id: "Jam berapa perpustakaan tutup pada hari kerja?",
      en: "What time does the library close on weekdays?",
    },
    opts: ["6:00", "7:00", "8:00", "9:00"],
    ans: 2,
    exp: {
      id: "平日 (heijitsu) = hari kerja; 週末 (shuumatsu) = akhir pekan; 八時まで (hachi-ji made) = sampai jam 8.",
      en: "平日 (heijitsu) = weekday; 週末 (shuumatsu) = weekend; 八時まで (hachi-ji made) = until 8 o'clock.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 来週の月曜日は何の日ですか。B: 祝日です。だから、学校は休みです。",
    hint: { id: "Libur sekolah", en: "School holiday" },
    q: {
      id: "Apa yang terjadi pada hari Senin depan?",
      en: "What happens next Monday?",
    },
    opts: [
      { id: "Ada ujian", en: "There is an exam" },
      { id: "Libur", en: "Day off" },
      { id: "Ada acara", en: "There is an event" },
      { id: "Masuk sekolah", en: "School starts" },
    ],
    ans: 1,
    exp: {
      id: "祝日 (shukujitsu) = hari libur nasional; 休み (yasumi) = libur.",
      en: "祝日 (shukujitsu) = national holiday; 休み (yasumi) = day off.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この本は図書館から借りられますか。B: はい、借りられますが、一週間以内に返してください。",
    hint: { id: "Meminjam buku", en: "Borrowing a book" },
    q: {
      id: "Berapa batas waktu meminjam buku?",
      en: "What is the time limit for borrowing a book?",
    },
    opts: [
      { id: "3 hari", en: "3 days" },
      { id: "5 hari", en: "5 days" },
      { id: "1 minggu", en: "1 week" },
      { id: "2 minggu", en: "2 weeks" },
    ],
    ans: 2,
    exp: {
      id: "借りられます (kararemasu) = bisa dipinjam; 一週間以内 (isshuukan inai) = dalam 1 minggu; 返す (kaesu) = mengembalikan.",
      en: "借りられます (kararemasu) = can be borrowed; 一週間以内 (isshuukan inai) = within 1 week; 返す (kaesu) = to return.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 試験の結果はいつわかりますか。B: 来週の金曜日までに発表されます。",
    hint: { id: "Pengumuman hasil ujian", en: "Exam result announcement" },
    q: {
      id: "Kapan hasil ujian diumumkan?",
      en: "When will the exam results be announced?",
    },
    opts: [
      { id: "Kamis depan", en: "Next Thursday" },
      { id: "Jumat depan", en: "Next Friday" },
      { id: "Sabtu depan", en: "Next Saturday" },
      { id: "Minggu depan", en: "Next week" },
    ],
    ans: 1,
    exp: {
      id: "結果 (kekka) = hasil; 発表されます (happyou saremasu) = akan diumumkan; 金曜日 (kinyoubi) = Jumat.",
      en: "結果 (kekka) = result; 発表されます (happyou saremasu) = will be announced; 金曜日 (kinyoubi) = Friday.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この学校には日本語の先生が何人いますか。B: 八人います。そのうち三人は女性です。",
    hint: { id: "Jumlah guru", en: "Number of teachers" },
    q: {
      id: "Berapa jumlah guru bahasa Jepang di sekolah?",
      en: "How many Japanese teachers are at the school?",
    },
    opts: ["5人", "6人", "7人", "8人"],
    ans: 3,
    exp: {
      id: "八人 (hachi-nin) = 8 orang; 女性 (josei) = perempuan.",
      en: "八人 (hachi-nin) = 8 people; 女性 (josei) = female.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: このクラスは何階にありますか。B: 三階です。エレベーターを使うと便利ですよ。",
    hint: { id: "Lokasi kelas", en: "Classroom location" },
    q: {
      id: "Di lantai berapa kelas ini?",
      en: "What floor is this classroom on?",
    },
    opts: ["1階", "2階", "3階", "4階"],
    ans: 2,
    exp: {
      id: "三階 (san-kai) = lantai 3; エレベーター (erebeetaa) = elevator.",
      en: "三階 (san-kai) = 3rd floor; エレベーター (erebeetaa) = elevator.",
    },
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この大学の入学試験は難しいですか。B: そうですね。毎年、倍率が三倍ぐらいです。",
    hint: {
      id: "Tingkat kesulitan ujian masuk",
      en: "Entrance exam difficulty level",
    },
    q: {
      id: "Apa arti dari '倍率が三倍' dalam konteks ini?",
      en: "What does '倍率が三倍' mean in this context?",
    },
    opts: [
      { id: "1 dari 3 diterima", en: "1 out of 3 accepted" },
      { id: "3 dari 10 diterima", en: "3 out of 10 accepted" },
      { id: "Semua diterima", en: "All accepted" },
      { id: "Tidak ada yang diterima", en: "None accepted" },
    ],
    ans: 0,
    exp: {
      id: "倍率 (bairitsu) = rasio persaingan; 三倍 (sanbai) = 3 kali. Artinya dari 3 pendaftar, 1 yang diterima.",
      en: "倍率 (bairitsu) = competition ratio; 三倍 (sanbai) = 3 times. This means out of 3 applicants, 1 is accepted.",
    },
  },

  // ========== KATEGORI BELANJA (10 soal N4) ==========
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この青いシャツはいくらですか。B: 三千五百円です。今、セール中で、全部二割引きです。",
    hint: { id: "Harga dan diskon", en: "Price and discount" },
    q: {
      id: "Berapa harga kemeja biru setelah diskon?",
      en: "How much is the blue shirt after the discount?",
    },
    opts: ["2,500円", "2,800円", "3,000円", "3,500円"],
    ans: 1,
    exp: {
      id: "青い (aoi) = biru; 三千五百円 (sanzen go-hyaku-en) = 3,500 yen; 二割引き (ni-wari-biki) = diskon 20%. 3,500 × 80% = 2,800円.",
      en: "青い (aoi) = blue; 三千五百円 (sanzen go-hyaku-en) = 3,500 yen; 二割引き (ni-wari-biki) = 20% discount. 3,500 × 80% = 2,800 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この店ではポイントカードが使えますか。B: はい、使えます。百円で一点貯まります。",
    hint: { id: "Sistem poin", en: "Point system" },
    q: {
      id: "Berapa poin yang didapat per 100 yen?",
      en: "How many points are earned per 100 yen?",
    },
    opts: ["1点", "2点", "5点", "10点"],
    ans: 0,
    exp: {
      id: "ポイントカード = kartu poin; 百円で一点 (hyaku-en de itten) = 1 poin per 100 yen; 貯まります (tamarimasu) = terkumpul.",
      en: "ポイントカード = point card; 百円で一点 (hyaku-en de itten) = 1 point per 100 yen; 貯まります (tamarimasu) = accumulates.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この店は何時から何時までですか。B: 午前九時から午後八時までです。日曜日は午後六時までです。",
    hint: { id: "Jam operasional toko", en: "Store business hours" },
    q: {
      id: "Jam berapa toko tutup pada hari Minggu?",
      en: "What time does the store close on Sunday?",
    },
    opts: ["18:00", "19:00", "20:00", "21:00"],
    ans: 0,
    exp: {
      id: "日曜日 (nichiyoubi) = Minggu; 午後六時 (gogo roku-ji) = 6:00 PM.",
      en: "日曜日 (nichiyoubi) = Sunday; 午後六時 (gogo roku-ji) = 6:00 PM.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この靴のサイズは何センチですか。B: 二十五センチです。試着してもいいですよ。",
    hint: { id: "Ukuran sepatu", en: "Shoe size" },
    q: { id: "Berapa ukuran sepatu ini?", en: "What size is this shoe?" },
    opts: [
      { id: "23 cm", en: "23 cm" },
      { id: "24 cm", en: "24 cm" },
      { id: "25 cm", en: "25 cm" },
      { id: "26 cm", en: "26 cm" },
    ],
    ans: 2,
    exp: {
      id: "サイズ = ukuran; 二十五センチ (nijuugo senchi) = 25 cm; 試着 (shichaku) = mencoba.",
      en: "サイズ = size; 二十五センチ (nijuugo senchi) = 25 cm; 試着 (shichaku) = trying on.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: これを三つ買ったら、いくらですか。B: 一つ二百円ですから、三つで六百円です。",
    hint: { id: "Perhitungan total", en: "Total calculation" },
    q: {
      id: "Berapa total harga untuk 3 buah?",
      en: "What is the total price for 3 pieces?",
    },
    opts: ["400円", "500円", "600円", "700円"],
    ans: 2,
    exp: {
      id: "三つ (mittsu) = 3 buah; 一つ (hitotsu) = 1 buah; 二百円 (ni-hyaku-en) = 200 yen. 200 × 3 = 600円.",
      en: "三つ (mittsu) = 3 pieces; 一つ (hitotsu) = 1 piece; 二百円 (ni-hyaku-en) = 200 yen. 200 × 3 = 600 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この商品は保証がありますか。B: はい、一年間の保証があります。",
    hint: { id: "Garansi produk", en: "Product warranty" },
    q: {
      id: "Berapa lama garansi produk ini?",
      en: "How long is the warranty for this product?",
    },
    opts: [
      { id: "3 bulan", en: "3 months" },
      { id: "6 bulan", en: "6 months" },
      { id: "1 tahun", en: "1 year" },
      { id: "2 tahun", en: "2 years" },
    ],
    ans: 2,
    exp: {
      id: "保証 (hoshou) = garansi; 一年間 (ichinen-kan) = 1 tahun.",
      en: "保証 (hoshou) = warranty; 一年間 (ichinen-kan) = 1 year.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: すみません、この品物はどこにありますか。B: あちらの棚にあります。二階にもありますよ。",
    hint: { id: "Lokasi barang", en: "Item location" },
    q: { id: "Di mana barang tersebut?", en: "Where is that item?" },
    opts: [
      { id: "Di rak sana dan lantai 2", en: "On that shelf and the 2nd floor" },
      { id: "Di lantai 1 saja", en: "Only on the 1st floor" },
      { id: "Di rak sini", en: "On this shelf" },
      { id: "Tidak ada", en: "None" },
    ],
    ans: 0,
    exp: {
      id: "棚 (tana) = rak; あちら (achira) = di sana; 二階 (ni-kai) = lantai 2.",
      en: "棚 (tana) = shelf; あちら (achira) = over there; 二階 (ni-kai) = 2nd floor.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この服は洗濯できますか。B: はい、できますが、冷たい水で洗ってください。",
    hint: { id: "Cara merawat pakaian", en: "How to care for clothing" },
    q: {
      id: "Apa yang harus diperhatikan saat mencuci pakaian?",
      en: "What should be noted when washing the clothing?",
    },
    opts: [
      { id: "Pakai air panas", en: "Use hot water" },
      { id: "Pakai air dingin", en: "Use cold water" },
      { id: "Jangan dicuci", en: "Do not wash" },
      { id: "Hanya dry clean", en: "Dry clean only" },
    ],
    ans: 1,
    exp: {
      id: "洗濯 (sentaku) = mencuci; 冷たい水 (tsumetai mizu) = air dingin; 洗ってください (aratte kudasai) = tolong cuci.",
      en: "洗濯 (sentaku) = washing; 冷たい水 (tsumetai mizu) = cold water; 洗ってください (aratte kudasai) = please wash it.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この店ではクレジットカードは使えますか。B: 申し訳ありませんが、現金だけです。",
    hint: { id: "Metode pembayaran", en: "Payment method" },
    q: {
      id: "Apa metode pembayaran yang tersedia?",
      en: "What payment methods are available?",
    },
    opts: [
      { id: "Kartu kredit", en: "Credit card" },
      { id: "Tunai", en: "Cash" },
      { id: "Kartu debit", en: "Debit card" },
      { id: "Semua metode", en: "All methods" },
    ],
    ans: 1,
    exp: {
      id: "クレジットカード = kartu kredit; 現金 (genkin) = tunai; 使えます (tsukaemasu) = bisa digunakan.",
      en: "クレジットカード = credit card; 現金 (genkin) = cash; 使えます (tsukaemasu) = can be used.",
    },
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この商品を返品できますか。B: はい、一週間以内なら返品可能です。",
    hint: { id: "Kebijakan retur", en: "Return policy" },
    q: {
      id: "Berapa batas waktu untuk mengembalikan barang?",
      en: "What is the deadline for returning an item?",
    },
    opts: [
      { id: "3 hari", en: "3 days" },
      { id: "5 hari", en: "5 days" },
      { id: "1 minggu", en: "1 week" },
      { id: "2 minggu", en: "2 weeks" },
    ],
    ans: 2,
    exp: {
      id: "返品 (henpin) = pengembalian barang; 一週間以内 (isshuukan inai) = dalam 1 minggu; 可能 (kanou) = mungkin/bisa.",
      en: "返品 (henpin) = returning goods; 一週間以内 (isshuukan inai) = within 1 week; 可能 (kanou) = possible.",
    },
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N4) ==========
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: このバスは何分おきに来ますか。B: 十五分おきに来ます。次のバスは十分後です。",
    hint: { id: "Frekuensi bus", en: "Bus frequency" },
    q: {
      id: "Berapa lama menunggu bus berikutnya?",
      en: "How long until the next bus?",
    },
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: {
      id: "十五分おき (juugo-fun oki) = setiap 15 menit; 十分後 (juppun-go) = 10 menit lagi.",
      en: "十五分おき (juugo-fun oki) = every 15 minutes; 十分後 (juppun-go) = in 10 more minutes.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: ここから駅まで歩いてどのくらいですか。B: 歩いて十五分ぐらいです。でも、バスを使えば五分です。",
    hint: { id: "Jarak ke stasiun", en: "Distance to the station" },
    q: {
      id: "Berapa waktu jalan kaki ke stasiun?",
      en: "How long is the walk to the station?",
    },
    opts: ["5分", "10分", "15分", "20分"],
    ans: 2,
    exp: {
      id: "歩いて (aruite) = dengan berjalan kaki; 十五分ぐらい (juugo-fun gurai) = sekitar 15 menit.",
      en: "歩いて (aruite) = on foot; 十五分ぐらい (juugo-fun gurai) = about 15 minutes.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この電車は大阪に行きますか。B: いいえ、この電車は京都行きです。大阪には次の電車で行ってください。",
    hint: { id: "Tujuan kereta", en: "Train destination" },
    q: { id: "Ke mana kereta ini pergi?", en: "Where does this train go?" },
    opts: [
      { id: "Osaka", en: "Osaka" },
      { id: "Kyoto", en: "Kyoto" },
      { id: "Nagoya", en: "Nagoya" },
      { id: "Tokyo", en: "Tokyo" },
    ],
    ans: 1,
    exp: {
      id: "京都行き (Kyouto-iki) = tujuan Kyoto; 次の電車 (tsugi no densha) = kereta berikutnya.",
      en: "京都行き (Kyouto-iki) = bound for Kyoto; 次の電車 (tsugi no densha) = next train.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: 飛行機のチケットはいくらでしたか。B: 往復で五万円でした。片道は三万五千円です。",
    hint: { id: "Harga tiket pesawat", en: "Airplane ticket price" },
    q: {
      id: "Berapa harga tiket pulang-pergi?",
      en: "How much is the round-trip ticket?",
    },
    opts: ["35,000円", "40,000円", "50,000円", "55,000円"],
    ans: 2,
    exp: {
      id: "往復 (oufuku) = pulang-pergi; 五万円 (go-man-en) = 50,000 yen; 片道 (katamichi) = satu arah.",
      en: "往復 (oufuku) = round trip; 五万円 (go-man-en) = 50,000 yen; 片道 (katamichi) = one way.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この道路はいつも混んでいますね。B: ええ、朝の七時から九時までは特に混雑します。",
    hint: { id: "Kemacetan", en: "Traffic jam" },
    q: {
      id: "Jam berapa biasanya jalan ramai?",
      en: "What time is the road usually busy?",
    },
    opts: ["6:00-8:00", "7:00-9:00", "8:00-10:00", "9:00-11:00"],
    ans: 1,
    exp: {
      id: "混んでいます (konde imasu) = ramai; 特に (toku ni) = terutama; 混雑 (konzatsu) = kemacetan.",
      en: "混んでいます (konde imasu) = crowded; 特に (toku ni) = especially; 混雑 (konzatsu) = congestion.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: 新幹線の指定席を予約したいんですが。B: かしこまりました。何日の何時ごろがよろしいですか。",
    hint: { id: "Pemesanan tiket shinkansen", en: "Shinkansen ticket booking" },
    q: { id: "Apa yang ingin dilakukan A?", en: "What does A want to do?" },
    opts: [
      { id: "Membeli tiket biasa", en: "Buying a regular ticket" },
      { id: "Memesan tiket terpesan", en: "Booking a reserved ticket" },
      { id: "Membatalkan tiket", en: "Cancelling the ticket" },
      { id: "Mengganti tiket", en: "Exchanging the ticket" },
    ],
    ans: 1,
    exp: {
      id: "指定席 (shiteiseki) = kursi terpesan; 予約 (yoyaku) = reservasi.",
      en: "指定席 (shiteiseki) = reserved seat; 予約 (yoyaku) = reservation.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: タクシーの乗り場はどこですか。B: 駅の東口を出て、左に曲がったところです。",
    hint: { id: "Lokasi pangkalan taksi", en: "Taxi stand location" },
    q: { id: "Di mana pangkalan taksi?", en: "Where is the taxi stand?" },
    opts: [
      { id: "Di depan stasiun", en: "In front of the station" },
      {
        id: "Di keluar pintu timur dan belok kiri",
        en: "Out the east exit and turn left",
      },
      { id: "Di belakang stasiun", en: "Behind the station" },
      { id: "Di samping stasiun", en: "Next to the station" },
    ],
    ans: 1,
    exp: {
      id: "東口 (higashiguchi) = pintu keluar timur; 左に曲がったところ (hidari ni magatta tokoro) = tempat setelah belok kiri.",
      en: "東口 (higashiguchi) = east exit; 左に曲がったところ (hidari ni magatta tokoro) = the place after turning left.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: このバスは空港へ行きますか。B: はい、行きますが、一時間に一本です。",
    hint: { id: "Rute bus ke bandara", en: "Bus route to the airport" },
    q: {
      id: "Berapa frekuensi bus ke bandara?",
      en: "How often does the bus to the airport run?",
    },
    opts: ["30分に一本", "1時間に一本", "2時間に一本", "3時間に一本"],
    ans: 1,
    exp: {
      id: "一時間に一本 (ichi-jikan ni ippon) = 1 bus per jam.",
      en: "一時間に一本 (ichi-jikan ni ippon) = 1 bus per hour.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この自転車は駅まで借りられますか。B: はい、貸し出しサービスがあります。一日五百円です。",
    hint: { id: "Sewa sepeda", en: "Bicycle rental" },
    q: {
      id: "Berapa biaya sewa sepeda per hari?",
      en: "How much is the bicycle rental fee per day?",
    },
    opts: ["300円", "400円", "500円", "600円"],
    ans: 2,
    exp: {
      id: "貸し出し (kashidashi) = peminjaman; 一日 (ichinichi) = 1 hari; 五百円 (go-hyaku-en) = 500 yen.",
      en: "貸し出し (kashidashi) = rental; 一日 (ichinichi) = 1 day; 五百円 (go-hyaku-en) = 500 yen.",
    },
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この道をまっすぐ行くと、何分ぐらいかかりますか。B: 十分ぐらいです。右に大きなビルがあります。",
    hint: { id: "Petunjuk arah", en: "Directions" },
    q: {
      id: "Berapa waktu yang dibutuhkan jika lurus terus?",
      en: "How much time is needed if going straight ahead?",
    },
    opts: ["5分", "8分", "10分", "15分"],
    ans: 2,
    exp: {
      id: "まっすぐ (massugu) = lurus; 十分ぐらい (juppun gurai) = sekitar 10 menit; ビル = gedung.",
      en: "まっすぐ (massugu) = straight ahead; 十分ぐらい (juppun gurai) = about 10 minutes; ビル = building.",
    },
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N4) ==========
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎日何時に起きて、何時に寝ますか。B: 六時に起きて、十一時に寝ます。",
    hint: { id: "Rutinitas harian", en: "Daily routine" },
    q: {
      id: "Jam berapa B bangun dan tidur?",
      en: "What time does B wake up and sleep?",
    },
    opts: [
      { id: "6:00 dan 10:00", en: "6:00 and 10:00" },
      { id: "6:00 dan 11:00", en: "6:00 and 11:00" },
      { id: "7:00 dan 11:00", en: "7:00 and 11:00" },
      { id: "7:00 dan 12:00", en: "7:00 and 12:00" },
    ],
    ans: 1,
    exp: {
      id: "六時 (roku-ji) = 6:00; 十一時 (juu-ichi-ji) = 11:00.",
      en: "六時 (roku-ji) = 6:00; 十一時 (juu-ichi-ji) = 11:00.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 週末はいつも何をしますか。B: よく映画を見たり、本を読んだりします。",
    hint: { id: "Kegiatan akhir pekan", en: "Weekend activity" },
    q: {
      id: "Apa yang sering B lakukan di akhir pekan?",
      en: "What does B often do on weekends?",
    },
    opts: [
      {
        id: "Menonton film dan membaca buku",
        en: "Watching movies and reading books",
      },
      { id: "Olahraga", en: "Exercise" },
      { id: "Bekerja", en: "Working" },
      { id: "Tidur", en: "Sleeping" },
    ],
    ans: 0,
    exp: {
      id: "よく (yoku) = sering; 〜たり〜たりする = melakukan berbagai hal.",
      en: "よく (yoku) = often; 〜たり〜たりする = doing various things.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎月の家賃はいくらですか。B: 八万円です。水道代とガス代は別です。",
    hint: { id: "Biaya sewa", en: "Rent cost" },
    q: {
      id: "Berapa biaya sewa per bulan?",
      en: "What is the monthly rent cost?",
    },
    opts: ["60,000円", "70,000円", "80,000円", "90,000円"],
    ans: 2,
    exp: {
      id: "家賃 (yachin) = sewa; 八万円 (hachi-man-en) = 80,000 yen; 水道代 (suidou-dai) = biaya air; ガス代 (gasu-dai) = biaya gas.",
      en: "家賃 (yachin) = rent; 八万円 (hachi-man-en) = 80,000 yen; 水道代 (suidou-dai) = water bill; ガス代 (gasu-dai) = gas bill.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎日どのぐらい運動していますか。B: 三十分ぐらいです。週に三回ジムにも行っています。",
    hint: { id: "Olahraga", en: "Exercise" },
    q: {
      id: "Berapa lama B berolahraga setiap hari?",
      en: "How long does B exercise every day?",
    },
    opts: ["15分", "20分", "30分", "45分"],
    ans: 2,
    exp: {
      id: "三十分 (sanjuu-pun) = 30 menit; ジム = gym; 週に三回 (shuu ni sankai) = 3 kali seminggu.",
      en: "三十分 (sanjuu-pun) = 30 minutes; ジム = gym; 週に三回 (shuu ni sankai) = 3 times a week.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 誕生日に何をもらいましたか。B: 友達から花と本をもらいました。",
    hint: { id: "Hadiah ulang tahun", en: "Birthday gift" },
    q: {
      id: "Apa yang didapat B dari teman?",
      en: "What did B get from a friend?",
    },
    opts: [
      { id: "Bunga dan buku", en: "Flowers and a book" },
      { id: "Bunga dan kue", en: "Flowers and a cake" },
      { id: "Buku dan kue", en: "A book and a cake" },
      { id: "Bunga dan permen", en: "Flowers and candy" },
    ],
    ans: 0,
    exp: {
      id: "花 (hana) = bunga; 本 (hon) = buku; もらいました (moraimashita) = menerima.",
      en: "花 (hana) = flower; 本 (hon) = book; もらいました (moraimashita) = received.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: この町は住みやすいですか。B: ええ、静かで便利です。スーパーも駅も近いです。",
    hint: { id: "Tempat tinggal", en: "Place of residence" },
    q: {
      id: "Apa kelebihan kota ini?",
      en: "What are the advantages of this city?",
    },
    opts: [
      {
        id: "Tenang, dekat dengan supermarket dan stasiun",
        en: "Quiet, close to a supermarket and station",
      },
      { id: "Ramai dan ramai", en: "Lively and crowded" },
      { id: "Jauh dari kota", en: "Far from the city" },
      { id: "Mahal", en: "Expensive" },
    ],
    ans: 0,
    exp: {
      id: "住みやすい (sumiyasui) = mudah ditinggali; 静か (shizuka) = tenang; 便利 (benri) = nyaman.",
      en: "住みやすい (sumiyasui) = easy to live in; 静か (shizuka) = quiet; 便利 (benri) = convenient.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 週に何回外食しますか。B: だいたい二回か三回です。",
    hint: { id: "Makan di luar", en: "Eating out" },
    q: {
      id: "Berapa kali B makan di luar dalam seminggu?",
      en: "How many times a week does B eat out?",
    },
    opts: [
      { id: "1-2 kali", en: "1-2 times" },
      { id: "2-3 kali", en: "2-3 times" },
      { id: "3-4 kali", en: "3-4 times" },
      { id: "4-5 kali", en: "4-5 times" },
    ],
    ans: 1,
    exp: {
      id: "外食 (gaishoku) = makan di luar; だいたい (daitai) = sekitar; 二回か三回 (ni-kai ka san-kai) = 2 atau 3 kali.",
      en: "外食 (gaishoku) = eating out; だいたい (daitai) = about; 二回か三回 (ni-kai ka san-kai) = 2 or 3 times.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 休みの日は何をしていますか。B: 家でゆっくりしています。時々、友達に会います。",
    hint: { id: "Kegiatan hari libur", en: "Holiday activity" },
    q: {
      id: "Apa yang B lakukan di hari libur?",
      en: "What does B do on holidays?",
    },
    opts: [
      {
        id: "Istirahat di rumah dan kadang bertemu teman",
        en: "Resting at home and sometimes meeting friends",
      },
      { id: "Selalu keluar", en: "Always going out" },
      { id: "Bekerja", en: "Working" },
      { id: "Tidur seharian", en: "Sleeping all day" },
    ],
    ans: 0,
    exp: {
      id: "ゆっくり (yukkuri) = santai; 時々 (tokidoki) = kadang-kadang; 友達に会います (tomodachi ni aimasu) = bertemu teman.",
      en: "ゆっくり (yukkuri) = relaxed; 時々 (tokidoki) = sometimes; 友達に会います (tomodachi ni aimasu) = meet a friend.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: あなたの家には誰が住んでいますか。B: 両親と妹です。四人です。",
    hint: { id: "Anggota keluarga", en: "Family members" },
    q: {
      id: "Berapa anggota keluarga B?",
      en: "How many family members does B have?",
    },
    opts: ["2人", "3人", "4人", "5人"],
    ans: 2,
    exp: {
      id: "両親 (ryoushin) = orang tua; 妹 (imouto) = adik perempuan; 四人 (yo-nin) = 4 orang.",
      en: "両親 (ryoushin) = parents; 妹 (imouto) = younger sister; 四人 (yo-nin) = 4 people.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎日どのくらいテレビを見ますか。B: 一時間ぐらいです。でも、週末は三時間ぐらい見ます。",
    hint: { id: "Kebiasaan menonton TV", en: "TV watching habit" },
    q: {
      id: "Berapa jam B menonton TV pada hari kerja?",
      en: "How many hours does B watch TV on weekdays?",
    },
    opts: ["30分", "1時間", "2時間", "3時間"],
    ans: 1,
    exp: {
      id: "一時間ぐらい (ichi-jikan gurai) = sekitar 1 jam; 週末 (shuumatsu) = akhir pekan; 三時間 (san-jikan) = 3 jam.",
      en: "一時間ぐらい (ichi-jikan gurai) = about 1 hour; 週末 (shuumatsu) = weekend; 三時間 (san-jikan) = 3 hours.",
    },
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N4) ==========
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: もうすぐお昼ですね。何を食べますか。B: そうですね。今日はうどんを食べたいです。",
    hint: { id: "Rencana makan siang", en: "Lunch plan" },
    q: {
      id: "Apa yang ingin dimakan B untuk makan siang?",
      en: "What does B want to eat for lunch?",
    },
    opts: [
      { id: "Ramen", en: "Ramen" },
      { id: "Udon", en: "Udon" },
      { id: "Soba", en: "Soba" },
      { id: "Nasi", en: "Rice" },
    ],
    ans: 1,
    exp: {
      id: "お昼 (ohiru) = makan siang; うどん (udon) = mie udon; 食べたい (tabetai) = ingin makan.",
      en: "お昼 (ohiru) = lunch; うどん (udon) = udon noodles; 食べたい (tabetai) = want to eat.",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: 週末、映画を見に行きませんか。B: いいですね。何を見ますか。",
    hint: { id: "Ajakan menonton film", en: "Invitation to watch a movie" },
    q: { id: "Apa yang diajukan A kepada B?", en: "What did A propose to B?" },
    opts: [
      { id: "Pergi ke restoran", en: "Going to a restaurant" },
      { id: "Menonton film", en: "Watching a movie" },
      { id: "Pergi ke taman", en: "Going to the park" },
      { id: "Belanja", en: "Shopping" },
    ],
    ans: 1,
    exp: {
      id: "映画を見に行きませんか (eiga o mi ni ikimasen ka) = maukah pergi menonton film?",
      en: "映画を見に行きませんか (eiga o mi ni ikimasen ka) = would you like to go watch a movie?",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: 明日の約束は何時でしたか。B: 三時に駅前で会うことになっています。",
    hint: { id: "Janji bertemu", en: "Meeting appointment" },
    q: {
      id: "Jam berapa dan di mana mereka bertemu?",
      en: "What time and where will they meet?",
    },
    opts: [
      { id: "2:00 di depan stasiun", en: "2:00 in front of the station" },
      { id: "3:00 di depan stasiun", en: "3:00 in front of the station" },
      { id: "3:00 di taman", en: "3:00 at the park" },
      { id: "4:00 di depan stasiun", en: "4:00 in front of the station" },
    ],
    ans: 1,
    exp: {
      id: "三時 (san-ji) = 3:00; 駅前 (ekimae) = depan stasiun; 会う (au) = bertemu.",
      en: "三時 (san-ji) = 3:00; 駅前 (ekimae) = in front of the station; 会う (au) = to meet.",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この問題、わかりますか。B: すみません、私もよくわかりません。",
    hint: { id: "Meminta bantuan", en: "Asking for help" },
    q: {
      id: "Apa yang B katakan tentang soal tersebut?",
      en: "What did B say about the problem?",
    },
    opts: [
      { id: "Mengerti", en: "Understands" },
      { id: "Tidak mengerti", en: "Doesn't understand" },
      { id: "Menarik", en: "Interesting" },
      { id: "Membosankan", en: "Boring" },
    ],
    ans: 1,
    exp: {
      id: "わかりません (wakarimasen) = tidak mengerti; すみません (sumimasen) = maaf.",
      en: "わかりません (wakarimasen) = don't understand; すみません (sumimasen) = sorry.",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この辺にいいレストランがありますか。B: はい、あそこにイタリア料理の店があります。",
    hint: { id: "Rekomendasi restoran", en: "Restaurant recommendation" },
    q: { id: "Apa yang direkomendasikan B?", en: "What did B recommend?" },
    opts: [
      { id: "Restoran Italia", en: "Italian restaurant" },
      { id: "Restoran Jepang", en: "Japanese restaurant" },
      { id: "Restoran Cina", en: "Chinese restaurant" },
      { id: "Restoran Prancis", en: "French restaurant" },
    ],
    ans: 0,
    exp: {
      id: "イタリア料理 (Itaria ryouri) = masakan Italia; 店 (mise) = toko/restoran.",
      en: "イタリア料理 (Itaria ryouri) = Italian cuisine; 店 (mise) = shop/restaurant.",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この仕事はいつまでに終わりますか。B: 明日の午前中には終わらせます。",
    hint: { id: "Tenggat waktu pekerjaan", en: "Work deadline" },
    q: {
      id: "Kapan pekerjaan akan selesai?",
      en: "When will the work be finished?",
    },
    opts: [
      { id: "Besok pagi", en: "Tomorrow morning" },
      { id: "Besok siang", en: "Tomorrow afternoon" },
      { id: "Besok malam", en: "Tomorrow evening" },
      { id: "Lusa", en: "The day after tomorrow" },
    ],
    ans: 0,
    exp: {
      id: "午前中 (gozenchuu) = sepanjang pagi; 終わらせます (owarase masu) = akan selesaikan.",
      en: "午前中 (gozenchuu) = throughout the morning; 終わらせます (owarase masu) = will finish.",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この服、どう思いますか。B: とても似合っていますよ。",
    hint: { id: "Pendapat tentang pakaian", en: "Opinion about clothing" },
    q: {
      id: "Apa pendapat B tentang pakaian A?",
      en: "What does B think about A's clothing?",
    },
    opts: [
      { id: "Cocok", en: "Suits well" },
      { id: "Tidak cocok", en: "Doesn't suit" },
      { id: "Biasa saja", en: "So-so" },
      { id: "Jelek", en: "Bad" },
    ],
    ans: 0,
    exp: {
      id: "似合っています (niatte imasu) = cocok; どう思いますか (dou omoimasu ka) = bagaimana pendapatmu?",
      en: "似合っています (niatte imasu) = it suits you; どう思いますか (dou omoimasu ka) = what do you think?",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: このパソコン、使い方を教えてくれませんか。B: いいですよ。今、教えます。",
    hint: { id: "Meminta bantuan", en: "Asking for help" },
    q: { id: "Apa yang ingin A pelajari?", en: "What does A want to learn?" },
    opts: [
      { id: "Cara menggunakan komputer", en: "How to use the computer" },
      { id: "Cara menggunakan telepon", en: "How to use the phone" },
      { id: "Cara menggunakan TV", en: "How to use the TV" },
      { id: "Cara menggunakan radio", en: "How to use the radio" },
    ],
    ans: 0,
    exp: {
      id: "パソコン (pasokon) = komputer; 使い方 (tsukaikata) = cara menggunakan; 教えます (oshiemasu) = mengajari.",
      en: "パソコン (pasokon) = computer; 使い方 (tsukaikata) = how to use; 教えます (oshiemasu) = to teach.",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: 明日の天気はどうですか。B: 雨が降るそうです。傘を持って行ったほうがいいですよ。",
    hint: { id: "Perkiraan cuaca", en: "Weather forecast" },
    q: {
      id: "Apa yang disarankan B untuk besok?",
      en: "What did B suggest for tomorrow?",
    },
    opts: [
      { id: "Bawa payung", en: "Bring an umbrella" },
      { id: "Bawa jas hujan", en: "Bring a raincoat" },
      { id: "Tidak perlu bawa apa-apa", en: "No need to bring anything" },
      { id: "Bawa topi", en: "Bring a hat" },
    ],
    ans: 0,
    exp: {
      id: "雨が降る (ame ga furu) = hujan turun; 傘 (kasa) = payung; 持って行ったほうがいい (motte itta hou ga ii) = sebaiknya bawa.",
      en: "雨が降る (ame ga furu) = it rains; 傘 (kasa) = umbrella; 持って行ったほうがいい (motte itta hou ga ii) = better to bring it.",
    },
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: すみません、トイレはどこですか。B: あちらにあります。二階にもありますよ。",
    hint: { id: "Lokasi toilet", en: "Restroom location" },
    q: { id: "Di mana toilet?", en: "Where is the restroom?" },
    opts: [
      { id: "Di sana dan lantai 2", en: "Over there and 2nd floor" },
      { id: "Hanya di lantai 1", en: "Only on the 1st floor" },
      { id: "Di belakang", en: "Behind" },
      { id: "Tidak ada", en: "None" },
    ],
    ans: 0,
    exp: {
      id: "トイレ (toire) = toilet; あちら (achira) = di sana; 二階 (ni-kai) = lantai 2.",
      en: "トイレ (toire) = restroom; あちら (achira) = over there; 二階 (ni-kai) = 2nd floor.",
    },
  },

  // ========== KATEGORI KOSAKATA (10 soal N4) ==========
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この漢字は何と読みますか。B: 新しいです。",
    hint: { id: "Membaca kanji", en: "Reading kanji" },
    q: {
      id: "Bagaimana cara membaca kanji ini?",
      en: "How is this kanji read?",
    },
    opts: ["あたらしい", "あかい", "あおい", "あつい"],
    ans: 0,
    exp: {
      id: "新しい (atarashii) = baru; 読みます (yomimasu) = membaca.",
      en: "新しい (atarashii) = new; 読みます (yomimasu) = to read.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この単語の意味は何ですか。B: 美しいという意味です。",
    hint: { id: "Arti kata", en: "Word meaning" },
    q: {
      id: "Apa arti kata tersebut?",
      en: "What is the meaning of that word?",
    },
    opts: [
      { id: "Cantik/indah", en: "Beautiful" },
      { id: "Jelek", en: "Bad" },
      { id: "Besar", en: "Big" },
      { id: "Kecil", en: "Small" },
    ],
    ans: 0,
    exp: {
      id: "美しい (utsukushii) = cantik/indah; 意味 (imi) = arti.",
      en: "美しい (utsukushii) = beautiful; 意味 (imi) = meaning.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この季節は何月ですか。B: 夏ですね。七月と八月です。",
    hint: { id: "Musim", en: "Season" },
    q: {
      id: "Bulan apa yang termasuk musim panas?",
      en: "Which months are in summer?",
    },
    opts: [
      { id: "Juni dan Juli", en: "June and July" },
      { id: "Juli dan Agustus", en: "July and August" },
      { id: "Agustus dan September", en: "August and September" },
      { id: "September dan Oktober", en: "September and October" },
    ],
    ans: 1,
    exp: {
      id: "季節 (kisetsu) = musim; 夏 (natsu) = musim panas; 七月 (shichigatsu) = Juli; 八月 (hachigatsu) = Agustus.",
      en: "季節 (kisetsu) = season; 夏 (natsu) = summer; 七月 (shichigatsu) = July; 八月 (hachigatsu) = August.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この料理の材料は何ですか。B: 卵と小麦粉と牛乳です。",
    hint: { id: "Bahan makanan", en: "Food ingredients" },
    q: {
      id: "Apa bahan-bahan yang digunakan?",
      en: "What ingredients are used?",
    },
    opts: [
      { id: "Telur, tepung, susu", en: "Egg, flour, milk" },
      { id: "Telur, gula, susu", en: "Egg, sugar, milk" },
      { id: "Telur, tepung, air", en: "Egg, flour, water" },
      { id: "Tepung, susu, garam", en: "Flour, milk, salt" },
    ],
    ans: 0,
    exp: {
      id: "材料 (zairyou) = bahan; 卵 (tamago) = telur; 小麦粉 (komugiko) = tepung; 牛乳 (gyuunyuu) = susu.",
      en: "材料 (zairyou) = ingredient; 卵 (tamago) = egg; 小麦粉 (komugiko) = flour; 牛乳 (gyuunyuu) = milk.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: 明日は何度ぐらいですか。B: 二十五度ぐらいでしょう。",
    hint: { id: "Suhu", en: "Temperature" },
    q: {
      id: "Berapa suhu yang diperkirakan untuk besok?",
      en: "What temperature is forecast for tomorrow?",
    },
    opts: [
      { id: "20℃", en: "20°C" },
      { id: "25℃", en: "25°C" },
      { id: "30℃", en: "30°C" },
      { id: "35℃", en: "35°C" },
    ],
    ans: 1,
    exp: {
      id: "何度 (nando) = berapa derajat; 二十五度 (nijuugo-do) = 25 derajat.",
      en: "何度 (nando) = how many degrees; 二十五度 (nijuugo-do) = 25 degrees.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この建物はいつ建てられましたか。B: 五十年前に建てられました。",
    hint: { id: "Usia bangunan", en: "Building age" },
    q: {
      id: "Kapan bangunan ini dibangun?",
      en: "When was this building built?",
    },
    opts: ["30年前", "40年前", "50年前", "60年前"],
    ans: 2,
    exp: {
      id: "建物 (tatemono) = bangunan; 建てられました (taterare mashita) = dibangun; 五十年前 (gojuu-nen mae) = 50 tahun yang lalu.",
      en: "建物 (tatemono) = building; 建てられました (taterare mashita) = was built; 五十年前 (gojuu-nen mae) = 50 years ago.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: このあたりはよく知っていますか。B: いいえ、私も初めてです。",
    hint: { id: "Pengetahuan tempat", en: "Knowledge of a place" },
    q: {
      id: "Apa yang B katakan tentang daerah ini?",
      en: "What does B say about this area?",
    },
    opts: [
      { id: "Tahu daerah ini", en: "Knows this area" },
      { id: "Pertama kali ke sini", en: "First time here" },
      { id: "Sering ke sini", en: "Comes here often" },
      { id: "Tinggal di sini", en: "Lives here" },
    ],
    ans: 1,
    exp: {
      id: "初めて (hajimete) = pertama kali; 知っていますか (shitte imasu ka) = apakah tahu?",
      en: "初めて (hajimete) = for the first time; 知っていますか (shitte imasu ka) = do you know?",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この魚は何という名前ですか。B: サケです。北海道でよく取れます。",
    hint: { id: "Jenis ikan", en: "Type of fish" },
    q: { id: "Apa nama ikan ini?", en: "What is the name of this fish?" },
    opts: [
      { id: "Tuna", en: "Tuna" },
      { id: "Salmon", en: "Salmon" },
      { id: "Makarel", en: "Mackerel" },
      { id: "Sarden", en: "Sardine" },
    ],
    ans: 1,
    exp: {
      id: "魚 (sakana) = ikan; サケ (sake) = salmon; 取れます (tore masu) = ditangkap/diperoleh.",
      en: "魚 (sakana) = fish; サケ (sake) = salmon; 取れます (tore masu) = caught/obtained.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この薬は何のために飲みますか。B: 頭痛に効きます。",
    hint: { id: "Penggunaan obat", en: "Medicine usage" },
    q: { id: "Untuk apa obat ini?", en: "What is this medicine for?" },
    opts: [
      { id: "Sakit kepala", en: "Headache" },
      { id: "Sakit perut", en: "Stomachache" },
      { id: "Demam", en: "Fever" },
      { id: "Alergi", en: "Allergy" },
    ],
    ans: 0,
    exp: {
      id: "薬 (kusuri) = obat; 頭痛 (zutsuu) = sakit kepala; 効きます (kikimasu) = efektif/berfungsi.",
      en: "薬 (kusuri) = medicine; 頭痛 (zutsuu) = headache; 効きます (kikimasu) = effective/works.",
    },
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この町には何がありますか。B: 古いお寺や神社があります。",
    hint: { id: "Tempat wisata", en: "Tourist spot" },
    q: { id: "Apa yang ada di kota ini?", en: "What is there in this city?" },
    opts: [
      { id: "Kuil Buddha dan Shinto", en: "Buddhist and Shinto temples" },
      { id: "Gereja", en: "Church" },
      { id: "Masjid", en: "Mosque" },
      { id: "Museum", en: "Museum" },
    ],
    ans: 0,
    exp: {
      id: "お寺 (otera) = kuil Buddha; 神社 (jinja) = kuil Shinto; 古い (furui) = tua.",
      en: "お寺 (otera) = Buddhist temple; 神社 (jinja) = Shinto shrine; 古い (furui) = old.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: はじめまして。私は山田と申します。新しくこの部署に配属されました。B: 山田さん、よろしくお願いします。私、鈴木と申します。",
    hint: { id: "Perkenalan di tempat kerja", en: "Workplace introduction" },
    q: {
      id: "Siapa yang baru bergabung di departemen tersebut?",
      en: "Who just joined that department?",
    },
    opts: [
      { id: "Yamada-san", en: "Yamada-san" },
      { id: "Suzuki-san", en: "Suzuki-san" },
      { id: "Keduanya baru", en: "Both are new" },
      { id: "Tidak ada yang baru", en: "No one is new" },
    ],
    ans: 0,
    exp: {
      id: "新しくこの部署に配属されました (atarashiku kono busho ni haizoku saremashita) = baru ditempatkan di departemen ini. Yamada adalah orang yang baru bergabung.",
      en: "新しくこの部署に配属されました (atarashiku kono busho ni haizoku saremashita) = newly assigned to this department. Yamada is the one who just joined.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 佐藤さんはどちらから来られましたか。B: 大阪から来ました。もう十年住んでいます。",
    hint: { id: "Menanyakan asal", en: "Asking where someone is from" },
    q: {
      id: "Berapa lama B tinggal di tempat sekarang?",
      en: "How long has B lived in the current place?",
    },
    opts: ["5年", "8年", "10年", "12年"],
    ans: 2,
    exp: {
      id: "もう十年住んでいます (mou juunen sunde imasu) = sudah tinggal 10 tahun.",
      en: "もう十年住んでいます (mou juunen sunde imasu) = have already lived here for 10 years.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 田中さんはお仕事は何をされていますか。B: 私は高校で英語を教えています。",
    hint: { id: "Menanyakan pekerjaan", en: "Asking about occupation" },
    q: { id: "Apa pekerjaan B?", en: "What is B's job?" },
    opts: [
      {
        id: "Guru bahasa Inggris di SMA",
        en: "English teacher at a high school",
      },
      {
        id: "Guru bahasa Jepang di SMA",
        en: "Japanese teacher at a high school",
      },
      { id: "Dosen di universitas", en: "University lecturer" },
      { id: "Karyawan perusahaan", en: "Company employee" },
    ],
    ans: 0,
    exp: {
      id: "高校で英語を教えています (koukou de eigo o oshiete imasu) = mengajar bahasa Inggris di SMA.",
      en: "高校で英語を教えています (koukou de eigo o oshiete imasu) = teaches English at a high school.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: ご家族は何人ですか。B: 五人です。両親と姉と妹がいます。私は真ん中です。",
    hint: { id: "Menanyakan keluarga", en: "Asking about family" },
    q: {
      id: "Berapa jumlah anggota keluarga B dan posisinya?",
      en: "How many family members does B have and what is B's position?",
    },
    opts: [
      { id: "4 orang, anak sulung", en: "4 people, eldest child" },
      { id: "5 orang, anak tengah", en: "5 people, middle child" },
      { id: "5 orang, anak bungsu", en: "5 people, youngest child" },
      { id: "6 orang, anak tengah", en: "6 people, middle child" },
    ],
    ans: 1,
    exp: {
      id: "五人 (gonin) = 5 orang; 真ん中 (mannaka) = di tengah. B adalah anak tengah dari 5 bersaudara.",
      en: "五人 (gonin) = 5 people; 真ん中 (mannaka) = middle. B is the middle child among 5 siblings.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 山田さんはいつ日本に来ましたか。B: 三年前の四月に来ました。最初は日本語がほとんどできませんでした。",
    hint: { id: "Kedatangan ke Jepang", en: "Arrival in Japan" },
    q: {
      id: "Kapan B datang ke Jepang dan bagaimana kemampuan bahasa Jepangnya saat itu?",
      en: "When did B come to Japan and what was B's Japanese ability like at that time?",
    },
    opts: [
      {
        id: "3 tahun lalu di April, bahasa Jepang sangat baik",
        en: "3 years ago in April, Japanese was very good",
      },
      {
        id: "3 tahun lalu di April, hampir tidak bisa bahasa Jepang",
        en: "3 years ago in April, could barely speak Japanese",
      },
      {
        id: "2 tahun lalu di April, bisa sedikit",
        en: "2 years ago in April, could speak a little",
      },
      {
        id: "4 tahun lalu di Maret, tidak bisa sama sekali",
        en: "4 years ago in March, couldn't speak at all",
      },
    ],
    ans: 1,
    exp: {
      id: "三年前の四月 (sannen mae no shigatsu) = 3 tahun lalu di bulan April; 最初は日本語がほとんどできませんでした (saisho wa nihongo ga hotondo dekimasen deshita) = awalnya hampir tidak bisa bahasa Jepang.",
      en: "三年前の四月 (sannen mae no shigatsu) = April, 3 years ago; 最初は日本語がほとんどできませんでした (saisho wa nihongo ga hotondo dekimasen deshita) = at first could barely speak Japanese.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 趣味は何ですか。B: 写真を撮ることです。特に風景写真が好きで、週末はよくカメラを持って出かけます。",
    hint: { id: "Menanyakan hobi", en: "Asking about hobbies" },
    q: {
      id: "Apa hobi B dan apa yang sering dilakukannya?",
      en: "What is B's hobby and what does B often do?",
    },
    opts: [
      { id: "Menggambar, pergi ke museum", en: "Drawing, goes to museums" },
      {
        id: "Fotografi, pergi memotret di akhir pekan",
        en: "Photography, goes out taking photos on weekends",
      },
      { id: "Memasak, pergi belanja", en: "Cooking, goes shopping" },
      { id: "Olahraga, pergi ke gym", en: "Sports, goes to the gym" },
    ],
    ans: 1,
    exp: {
      id: "写真を撮ること (shashin o toru koto) = memotret; 風景写真 (fuukei shashin) = foto pemandangan; カメラを持って出かけます (kamera o motte dekakemasu) = pergi membawa kamera.",
      en: "写真を撮ること (shashin o toru koto) = taking photos; 風景写真 (fuukei shashin) = landscape photo; カメラを持って出かけます (kamera o motte dekakemasu) = go out carrying a camera.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 日本の生活に慣れましたか。B: 最初は大変でしたが、今はだいぶ慣れました。でも、まだ漢字が難しいです。",
    hint: { id: "Kehidupan di Jepang", en: "Life in Japan" },
    q: {
      id: "Apa yang masih sulit bagi B di Jepang?",
      en: "What is still difficult for B in Japan?",
    },
    opts: [
      { id: "Bahasa lisan", en: "Spoken language" },
      { id: "Menulis", en: "Writing" },
      { id: "Kanji", en: "Kanji" },
      { id: "Makanan", en: "Food" },
    ],
    ans: 2,
    exp: {
      id: "最初は大変でした (saisho wa taihen deshita) = awalnya sulit; だいぶ慣れました (daibu naremashita) = sudah cukup terbiasa; まだ漢字が難しい (mada kanji ga muzukashii) = kanji masih sulit.",
      en: "最初は大変でした (saisho wa taihen deshita) = it was hard at first; だいぶ慣れました (daibu naremashita) = have gotten quite used to it; まだ漢字が難しい (mada kanji ga muzukashii) = kanji is still difficult.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 田中さんは将来、何になりたいですか。B: 私は通訳になりたいです。日本語を活かして、国と国の橋渡しをしたいです。",
    hint: { id: "Cita-cita", en: "Dream/ambition" },
    q: {
      id: "Apa cita-cita B dan tujuannya?",
      en: "What is B's dream and its purpose?",
    },
    opts: [
      {
        id: "Guru bahasa, mengajar bahasa Jepang",
        en: "Language teacher, teaches Japanese",
      },
      {
        id: "Penerjemah, menjadi jembatan antar negara",
        en: "Interpreter, being a bridge between countries",
      },
      { id: "Dokter, membantu orang sakit", en: "Doctor, helps sick people" },
      { id: "Insinyur, membangun jembatan", en: "Engineer, builds bridges" },
    ],
    ans: 1,
    exp: {
      id: "通訳 (tsuuyaku) = penerjemah lisan; 日本語を活かして (nihongo o ikashite) = memanfaatkan bahasa Jepang; 国と国の橋渡し (kuni to kuni no hashidatashi) = menjadi jembatan antar negara.",
      en: "通訳 (tsuuyaku) = interpreter; 日本語を活かして (nihongo o ikashite) = making use of Japanese; 国と国の橋渡し (kuni to kuni no hashidatashi) = being a bridge between countries.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: すみません、お名前は何とおっしゃいますか。B: 私は木村と申します。先月まで大阪支社で働いていました。",
    hint: { id: "Perkenalan formal", en: "Formal introduction" },
    q: { id: "Di mana B bekerja sebelumnya?", en: "Where did B work before?" },
    opts: [
      { id: "Kantor pusat di Tokyo", en: "Head office in Tokyo" },
      { id: "Cabang Osaka", en: "Osaka branch" },
      { id: "Cabang Nagoya", en: "Nagoya branch" },
      { id: "Cabang Fukuoka", en: "Fukuoka branch" },
    ],
    ans: 1,
    exp: {
      id: "先月まで大阪支社で働いていました (sengetsu made Osaka shisha de hataraite imashita) = sampai bulan lalu bekerja di cabang Osaka.",
      en: "先月まで大阪支社で働いていました (sengetsu made Osaka shisha de hataraite imashita) = worked at the Osaka branch until last month.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: あなたの町はどんな町ですか。B: 海が近くて、魚がとても新鮮です。夏にはたくさん観光客が来ます。",
    hint: { id: "Deskripsi kota asal", en: "Description of hometown" },
    q: {
      id: "Apa ciri khas kota B?",
      en: "What is characteristic about B's city?",
    },
    opts: [
      {
        id: "Dekat gunung, udaranya sejuk",
        en: "Near the mountains, cool air",
      },
      {
        id: "Dekat laut, ikan segar, banyak turis",
        en: "Near the sea, fresh fish, many tourists",
      },
      { id: "Kota besar, ramai", en: "Big city, lively" },
      { id: "Kota kecil, sepi", en: "Small city, quiet" },
    ],
    ans: 1,
    exp: {
      id: "海が近くて (umi ga chikakute) = dekat laut; 魚が新鮮 (sakana ga shinsen) = ikan segar; 夏にはたくさん観光客が来ます (natsu ni wa takusan kankoukyaku ga kimasu) = di musim panas banyak turis datang.",
      en: "海が近くて (umi ga chikakute) = near the sea; 魚が新鮮 (sakana ga shinsen) = fresh fish; 夏にはたくさん観光客が来ます (natsu ni wa takusan kankoukyaku ga kimasu) = many tourists come in summer.",
    },
  },
  // ─── N3 ───────────────────────────────────────
  // ========== KATEGORI SEKOLAH (10 soal N3) ==========
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 明日のテストは何時からですか。B: 九時半からです。",
    hint: { id: "Jadwal ujian", en: "Exam schedule" },
    q: {
      id: "Jam berapa ujian dimulai?",
      en: "What time does the exam start?",
    },
    opts: ["9:00", "9:15", "9:30", "10:00"],
    ans: 2,
    exp: {
      id: "九時半 (kuji han) = 9:30. '半 (han)' = setengah jam.",
      en: "九時半 (kuji han) = 9:30. '半 (han)' = half past.",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: この学校には生徒が何人いますか。B: 約八百人です。",
    hint: { id: "Jumlah siswa", en: "Number of students" },
    q: {
      id: "Berapa jumlah siswa di sekolah?",
      en: "How many students are at the school?",
    },
    opts: ["600人", "700人", "800人", "900人"],
    ans: 2,
    exp: {
      id: "八百人 (happyaku-nin) = 800 orang. '約 (yaku)' = sekitar.",
      en: "八百人 (happyaku-nin) = 800 people. '約 (yaku)' = approximately.",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 授業は一日に何時間ありますか。B: 六時間です。",
    hint: { id: "Jam pelajaran per hari", en: "Class hours per day" },
    q: {
      id: "Berapa jam pelajaran per hari?",
      en: "How many class hours are there per day?",
    },
    opts: ["4時間", "5時間", "6時間", "7時間"],
    ans: 2,
    exp: {
      id: "六時間 (roku-jikan) = 6 jam. '時間 (jikan)' = jam (durasi).",
      en: "六時間 (roku-jikan) = 6 hours. '時間 (jikan)' = hours (duration).",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: このクラスは何人ですか。B: 三十五人です。",
    hint: { id: "Jumlah siswa dalam kelas", en: "Number of students in class" },
    q: {
      id: "Berapa siswa di kelas ini?",
      en: "How many students are in this class?",
    },
    opts: ["25人", "30人", "35人", "40人"],
    ans: 2,
    exp: {
      id: "三十五人 (sanjuu-go-nin) = 35 orang.",
      en: "三十五人 (sanjuu-go-nin) = 35 people.",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: この教科書はいくらですか。B: 二千五百円です。",
    hint: { id: "Harga buku teks", en: "Price of the textbook" },
    q: {
      id: "Berapa harga buku teks?",
      en: "How much does the textbook cost?",
    },
    opts: ["2,000円", "2,500円", "3,000円", "3,500円"],
    ans: 1,
    exp: {
      id: "二千五百円 (nisen go-hyaku-en) = 2,500 yen.",
      en: "二千五百円 (nisen go-hyaku-en) = 2,500 yen.",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 休み時間は何分ですか。B: 十分です。",
    hint: { id: "Waktu istirahat", en: "Break time" },
    q: {
      id: "Berapa menit waktu istirahat?",
      en: "How many minutes is the break time?",
    },
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: { id: "十分 (juppun) = 10 menit.", en: "十分 (juppun) = 10 minutes." },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 試験はいつですか。B: 来週の水曜日です。",
    hint: { id: "Jadwal ujian", en: "Exam schedule" },
    q: { id: "Kapan ujian dilaksanakan?", en: "When is the exam held?" },
    opts: [
      { id: "Senin", en: "Monday" },
      { id: "Selasa", en: "Tuesday" },
      { id: "Rabu", en: "Wednesday" },
      { id: "Kamis", en: "Thursday" },
    ],
    ans: 2,
    exp: {
      id: "水曜日 (suiyoubi) = Rabu.",
      en: "水曜日 (suiyoubi) = Wednesday.",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 日本語のクラスは週に何回ありますか。B: 週に三回あります。",
    hint: {
      id: "Frekuensi kelas bahasa Jepang",
      en: "Frequency of Japanese classes",
    },
    q: {
      id: "Berapa kali kelas bahasa Jepang dalam seminggu?",
      en: "How many times a week is Japanese class held?",
    },
    opts: ["1回", "2回", "3回", "4回"],
    ans: 2,
    exp: {
      id: "週に三回 (shuu ni sankai) = 3 kali seminggu.",
      en: "週に三回 (shuu ni sankai) = 3 times a week.",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: この大学の入学金はいくらですか。B: 三十万円です。",
    hint: { id: "Biaya masuk universitas", en: "University entrance fee" },
    q: {
      id: "Berapa biaya masuk universitas?",
      en: "How much is the university entrance fee?",
    },
    opts: ["10万円", "20万円", "30万円", "40万円"],
    ans: 2,
    exp: {
      id: "三十万円 (sanjuu-man-en) = 300,000 yen.",
      en: "三十万円 (sanjuu-man-en) = 300,000 yen.",
    },
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 夏休みはいつからですか。B: 七月二十日からです。",
    hint: { id: "Liburan musim panas", en: "Summer vacation" },
    q: {
      id: "Kapan liburan musim panas dimulai?",
      en: "When does summer vacation start?",
    },
    opts: ["7月15日", "7月20日", "7月25日", "8月1日"],
    ans: 1,
    exp: {
      id: "七月二十日 (shichigatsu hatsuka) = 20 Juli.",
      en: "七月二十日 (shichigatsu hatsuka) = July 20.",
    },
  },

  // ========== KATEGORI BELANJA (10 soal N3) ==========
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このりんごは一ついくらですか。B: 百五十円です。",
    hint: { id: "Harga apel", en: "Price of an apple" },
    q: { id: "Berapa harga satu apel?", en: "How much is one apple?" },
    opts: ["100円", "150円", "200円", "250円"],
    ans: 1,
    exp: {
      id: "百五十円 (hyaku go-juu-en) = 150 yen.",
      en: "百五十円 (hyaku go-juu-en) = 150 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: 全部でいくらですか。B: 三千二百円です。",
    hint: { id: "Total belanja", en: "Total purchase" },
    q: {
      id: "Berapa total belanja?",
      en: "What is the total purchase amount?",
    },
    opts: ["3,000円", "3,200円", "3,500円", "4,000円"],
    ans: 1,
    exp: {
      id: "三千二百円 (sanzen ni-hyaku-en) = 3,200 yen.",
      en: "三千二百円 (sanzen ni-hyaku-en) = 3,200 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このシャツは安いですね。B: はい、二千円です。",
    hint: { id: "Harga kemeja", en: "Price of a shirt" },
    q: { id: "Berapa harga kemeja?", en: "How much is the shirt?" },
    opts: ["1,000円", "2,000円", "3,000円", "4,000円"],
    ans: 1,
    exp: {
      id: "二千円 (nisen-en) = 2,000 yen.",
      en: "二千円 (nisen-en) = 2,000 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このペンは一本いくらですか。B: 百二十円です。",
    hint: { id: "Harga pulpen", en: "Price of a pen" },
    q: { id: "Berapa harga satu pulpen?", en: "How much is one pen?" },
    opts: ["100円", "120円", "150円", "200円"],
    ans: 1,
    exp: {
      id: "百二十円 (hyaku ni-juu-en) = 120 yen.",
      en: "百二十円 (hyaku ni-juu-en) = 120 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: この靴は何センチですか。B: 二十五センチです。",
    hint: { id: "Ukuran sepatu", en: "Shoe size" },
    q: { id: "Berapa ukuran sepatu ini?", en: "What size is this shoe?" },
    opts: [
      { id: "23 cm", en: "23 cm" },
      { id: "24 cm", en: "24 cm" },
      { id: "25 cm", en: "25 cm" },
      { id: "26 cm", en: "26 cm" },
    ],
    ans: 2,
    exp: {
      id: "二十五センチ (niju-go senchi) = 25 cm.",
      en: "二十五センチ (niju-go senchi) = 25 cm.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: この店は何時に開きますか。B: 十時に開きます。",
    hint: { id: "Jam buka toko", en: "Store opening hours" },
    q: {
      id: "Jam berapa toko ini buka?",
      en: "What time does this store open?",
    },
    opts: ["9:00", "9:30", "10:00", "10:30"],
    ans: 2,
    exp: { id: "十時 (juu-ji) = 10:00.", en: "十時 (juu-ji) = 10:00." },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このケーキは一個いくらですか。B: 三百五十円です。",
    hint: { id: "Harga kue", en: "Price of a cake" },
    q: { id: "Berapa harga satu kue?", en: "How much is one cake?" },
    opts: ["250円", "300円", "350円", "400円"],
    ans: 2,
    exp: {
      id: "三百五十円 (sanbyaku go-juu-en) = 350 yen.",
      en: "三百五十円 (sanbyaku go-juu-en) = 350 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: 千円でおつりはありますか。B: 五百円おつりです。",
    hint: { id: "Kembalian", en: "Change (money)" },
    q: {
      id: "Jika membayar dengan 1,000 yen, berapa kembalian?",
      en: "If paying with 1,000 yen, how much change is there?",
    },
    opts: ["300円", "400円", "500円", "600円"],
    ans: 2,
    exp: {
      id: "五百円 (go-hyaku-en) = 500 yen kembalian.",
      en: "五百円 (go-hyaku-en) = 500 yen in change.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このかばんはいくらですか。B: 六千五百円です。",
    hint: { id: "Harga tas", en: "Price of a bag" },
    q: { id: "Berapa harga tas?", en: "How much is the bag?" },
    opts: ["5,500円", "6,000円", "6,500円", "7,000円"],
    ans: 2,
    exp: {
      id: "六千五百円 (rokusen go-hyaku-en) = 6,500 yen.",
      en: "六千五百円 (rokusen go-hyaku-en) = 6,500 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: この店は何時に閉まりますか。B: 八時に閉まります。",
    hint: { id: "Jam tutup toko", en: "Store closing hours" },
    q: {
      id: "Jam berapa toko ini tutup?",
      en: "What time does this store close?",
    },
    opts: ["7:00", "7:30", "8:00", "8:30"],
    ans: 2,
    exp: { id: "八時 (hachi-ji) = 8:00.", en: "八時 (hachi-ji) = 8:00." },
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N3) ==========
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 駅までどのくらいかかりますか。B: 歩いて十分です。",
    hint: { id: "Jarak ke stasiun", en: "Distance to the station" },
    q: {
      id: "Berapa menit jalan kaki ke stasiun?",
      en: "How many minutes is it on foot to the station?",
    },
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: { id: "十分 (juppun) = 10 menit.", en: "十分 (juppun) = 10 minutes." },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 次の電車は何時ですか。B: 九時十五分です。",
    hint: { id: "Jadwal kereta", en: "Train schedule" },
    q: {
      id: "Jam berapa kereta berikutnya?",
      en: "What time is the next train?",
    },
    opts: ["9:00", "9:10", "9:15", "9:30"],
    ans: 2,
    exp: {
      id: "九時十五分 (kuji juugo-fun) = 9:15.",
      en: "九時十五分 (kuji juugo-fun) = 9:15.",
    },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 東京までどのくらいかかりますか。B: 新幹線で二時間かかります。",
    hint: { id: "Waktu tempuh ke Tokyo", en: "Travel time to Tokyo" },
    q: {
      id: "Berapa lama ke Tokyo dengan shinkansen?",
      en: "How long does it take to Tokyo by shinkansen?",
    },
    opts: ["1時間", "1.5時間", "2時間", "2.5時間"],
    ans: 2,
    exp: {
      id: "二時間 (ni-jikan) = 2 jam.",
      en: "二時間 (ni-jikan) = 2 hours.",
    },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: このバスは何分おきに来ますか。B: 十五分おきに来ます。",
    hint: { id: "Frekuensi bus", en: "Bus frequency" },
    q: {
      id: "Berapa interval kedatangan bus?",
      en: "What is the interval between bus arrivals?",
    },
    opts: ["5分", "10分", "15分", "20分"],
    ans: 2,
    exp: {
      id: "十五分おき (juugo-fun oki) = setiap 15 menit.",
      en: "十五分おき (juugo-fun oki) = every 15 minutes.",
    },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 飛行機は何時に着きますか。B: 十時半に着きます。",
    hint: { id: "Waktu kedatangan pesawat", en: "Airplane arrival time" },
    q: {
      id: "Jam berapa pesawat tiba?",
      en: "What time does the plane arrive?",
    },
    opts: ["10:00", "10:15", "10:30", "11:00"],
    ans: 2,
    exp: {
      id: "十時半 (juu-ji han) = 10:30.",
      en: "十時半 (juu-ji han) = 10:30.",
    },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: ここから空港までタクシーでいくらですか。B: 約三千円です。",
    hint: { id: "Biaya taksi ke bandara", en: "Taxi fare to the airport" },
    q: {
      id: "Berapa biaya taksi ke bandara?",
      en: "How much is the taxi fare to the airport?",
    },
    opts: ["2,000円", "2,500円", "3,000円", "3,500円"],
    ans: 2,
    exp: {
      id: "三千円 (sanzen-en) = 3,000 yen.",
      en: "三千円 (sanzen-en) = 3,000 yen.",
    },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 自転車で駅まで何分ですか。B: 五分です。",
    hint: {
      id: "Waktu ke stasiun dengan sepeda",
      en: "Time to the station by bicycle",
    },
    q: {
      id: "Berapa menit ke stasiun dengan sepeda?",
      en: "How many minutes to the station by bicycle?",
    },
    opts: ["3分", "5分", "8分", "10分"],
    ans: 1,
    exp: { id: "五分 (go-fun) = 5 menit.", en: "五分 (go-fun) = 5 minutes." },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 電車の料金はいくらですか。B: 二百円です。",
    hint: { id: "Tarif kereta", en: "Train fare" },
    q: { id: "Berapa tarif kereta?", en: "How much is the train fare?" },
    opts: ["150円", "180円", "200円", "220円"],
    ans: 2,
    exp: {
      id: "二百円 (ni-hyaku-en) = 200 yen.",
      en: "二百円 (ni-hyaku-en) = 200 yen.",
    },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: この道は何キロメートルですか。B: 三キロメートルです。",
    hint: { id: "Jarak jalan", en: "Road distance" },
    q: {
      id: "Berapa kilometer jarak jalan ini?",
      en: "How many kilometers is this road?",
    },
    opts: [
      { id: "1 km", en: "1 km" },
      { id: "2 km", en: "2 km" },
      { id: "3 km", en: "3 km" },
      { id: "4 km", en: "4 km" },
    ],
    ans: 2,
    exp: {
      id: "三キロメートル (san kiro-me-toru) = 3 km.",
      en: "三キロメートル (san kiro-me-toru) = 3 km.",
    },
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 新幹線は何時に出発しますか。B: 七時四十分に出発します。",
    hint: {
      id: "Jadwal keberangkatan shinkansen",
      en: "Shinkansen departure schedule",
    },
    q: {
      id: "Jam berapa shinkansen berangkat?",
      en: "What time does the shinkansen depart?",
    },
    opts: ["7:20", "7:30", "7:40", "8:00"],
    ans: 2,
    exp: {
      id: "七時四十分 (shichiji yonjuppun) = 7:40.",
      en: "七時四十分 (shichiji yonjuppun) = 7:40.",
    },
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N3) ==========
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 私は毎朝七時に起きます。B: 私も七時です。",
    hint: { id: "Kebiasaan bangun pagi", en: "Morning wake-up habit" },
    q: {
      id: "Jam berapa A bangun setiap pagi?",
      en: "What time does A wake up every morning?",
    },
    opts: ["6:00", "6:30", "7:00", "7:30"],
    ans: 2,
    exp: { id: "七時 (shichi-ji) = 7:00.", en: "七時 (shichi-ji) = 7:00." },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 夜は何時に寝ますか。B: 十一時ごろ寝ます。",
    hint: { id: "Waktu tidur", en: "Sleep time" },
    q: { id: "Jam berapa B tidur?", en: "What time does B sleep?" },
    opts: ["10:00", "10:30", "11:00", "11:30"],
    ans: 2,
    exp: {
      id: "十一時ごろ (juu-ichi-ji goro) = sekitar 11:00.",
      en: "十一時ごろ (juu-ichi-ji goro) = around 11:00.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 毎日何時間働きますか。B: 八時間働きます。",
    hint: { id: "Jam kerja", en: "Working hours" },
    q: {
      id: "Berapa jam kerja per hari?",
      en: "How many working hours per day?",
    },
    opts: ["6時間", "7時間", "8時間", "9時間"],
    ans: 2,
    exp: {
      id: "八時間 (hachi-jikan) = 8 jam.",
      en: "八時間 (hachi-jikan) = 8 hours.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 週末は何をしますか。B: 運動をします。毎週二時間です。",
    hint: { id: "Olahraga akhir pekan", en: "Weekend exercise" },
    q: {
      id: "Berapa jam B berolahraga setiap minggu?",
      en: "How many hours does B exercise each week?",
    },
    opts: ["1時間", "1.5時間", "2時間", "2.5時間"],
    ans: 2,
    exp: {
      id: "二時間 (ni-jikan) = 2 jam.",
      en: "二時間 (ni-jikan) = 2 hours.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 一ヶ月の生活費はいくらですか。B: 約十五万円です。",
    hint: { id: "Biaya hidup per bulan", en: "Monthly cost of living" },
    q: {
      id: "Berapa biaya hidup per bulan?",
      en: "What is the monthly cost of living?",
    },
    opts: ["10万円", "15万円", "20万円", "25万円"],
    ans: 1,
    exp: {
      id: "十五万円 (juugo-man-en) = 150,000 yen.",
      en: "十五万円 (juugo-man-en) = 150,000 yen.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 毎日何時間テレビを見ますか。B: 一時間半です。",
    hint: { id: "Waktu menonton TV", en: "TV watching time" },
    q: {
      id: "Berapa jam B menonton TV setiap hari?",
      en: "How many hours does B watch TV every day?",
    },
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 2,
    exp: {
      id: "一時間半 (ichi-jikan han) = 1.5 jam.",
      en: "一時間半 (ichi-jikan han) = 1.5 hours.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 何時に朝ごはんを食べますか。B: 七時半に食べます。",
    hint: { id: "Waktu sarapan", en: "Breakfast time" },
    q: { id: "Jam berapa B sarapan?", en: "What time does B eat breakfast?" },
    opts: ["7:00", "7:15", "7:30", "8:00"],
    ans: 2,
    exp: {
      id: "七時半 (shichi-ji han) = 7:30.",
      en: "七時半 (shichi-ji han) = 7:30.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 今何時ですか。B: 三時二十分です。",
    hint: { id: "Waktu saat ini", en: "Current time" },
    q: { id: "Jam berapa sekarang?", en: "What time is it now?" },
    opts: ["3:10", "3:15", "3:20", "3:25"],
    ans: 2,
    exp: {
      id: "三時二十分 (san-ji nijuppun) = 3:20.",
      en: "三時二十分 (san-ji nijuppun) = 3:20.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 誕生日はいつですか。B: 八月十五日です。",
    hint: { id: "Tanggal lahir", en: "Date of birth" },
    q: { id: "Kapan ulang tahun B?", en: "When is B's birthday?" },
    opts: ["8月14日", "8月15日", "8月16日", "8月17日"],
    ans: 1,
    exp: {
      id: "八月十五日 (hachigatsu juugo-nichi) = 15 Agustus.",
      en: "八月十五日 (hachigatsu juugo-nichi) = August 15.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 毎日何時に家を出ますか。B: 八時十分に家を出ます。",
    hint: { id: "Waktu berangkat rumah", en: "Time of leaving home" },
    q: {
      id: "Jam berapa B berangkat dari rumah?",
      en: "What time does B leave home?",
    },
    opts: ["8:00", "8:05", "8:10", "8:15"],
    ans: 2,
    exp: {
      id: "八時十分 (hachi-ji juppun) = 8:10.",
      en: "八時十分 (hachi-ji juppun) = 8:10.",
    },
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N3) ==========
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: このパーティーには何人ぐらい来ますか。B: 二十人ぐらい来ます。",
    hint: { id: "Jumlah tamu pesta", en: "Number of party guests" },
    q: {
      id: "Berapa perkiraan jumlah tamu?",
      en: "What is the estimated number of guests?",
    },
    opts: ["10人", "15人", "20人", "25人"],
    ans: 2,
    exp: {
      id: "二十人ぐらい (nijuu-nin gurai) = sekitar 20 orang.",
      en: "二十人ぐらい (nijuu-nin gurai) = about 20 people.",
    },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 明日の会議は何時からですか。B: 十時からです。",
    hint: { id: "Waktu rapat", en: "Meeting time" },
    q: {
      id: "Jam berapa rapat dimulai?",
      en: "What time does the meeting start?",
    },
    opts: ["9:00", "9:30", "10:00", "10:30"],
    ans: 2,
    exp: { id: "十時 (juu-ji) = 10:00.", en: "十時 (juu-ji) = 10:00." },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: この仕事はどのくらいかかりますか。B: 三時間ぐらいです。",
    hint: { id: "Waktu pekerjaan", en: "Work time" },
    q: {
      id: "Berapa lama pekerjaan ini?",
      en: "How long will this work take?",
    },
    opts: ["1時間", "2時間", "3時間", "4時間"],
    ans: 2,
    exp: {
      id: "三時間ぐらい (san-jikan gurai) = sekitar 3 jam.",
      en: "三時間ぐらい (san-jikan gurai) = about 3 hours.",
    },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 昼ごはんは何時に食べますか。B: 十二時に食べます。",
    hint: { id: "Waktu makan siang", en: "Lunch time" },
    q: { id: "Jam berapa B makan siang?", en: "What time does B eat lunch?" },
    opts: ["11:00", "11:30", "12:00", "12:30"],
    ans: 2,
    exp: {
      id: "十二時 (juu-ni-ji) = 12:00.",
      en: "十二時 (juu-ni-ji) = 12:00.",
    },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 今週の土曜日は暇ですか。B: いいえ、午後から予定があります。",
    hint: { id: "Rencana akhir pekan", en: "Weekend plan" },
    q: {
      id: "Apa yang B lakukan pada hari Sabtu?",
      en: "What does B do on Saturday?",
    },
    opts: [
      { id: "Ada rencana dari siang", en: "Has plans from the afternoon" },
      { id: "Tidak ada rencana", en: "No plans" },
      { id: "Bekerja", en: "Working" },
      { id: "Tidak tahu", en: "Don't know" },
    ],
    ans: 0,
    exp: {
      id: "午後から (gogo kara) = dari siang; 予定があります (yotei ga arimasu) = ada rencana.",
      en: "午後から (gogo kara) = from the afternoon; 予定があります (yotei ga arimasu) = have plans.",
    },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 今度の旅行はいつですか。B: 来月の五日です。",
    hint: { id: "Jadwal perjalanan", en: "Travel schedule" },
    q: { id: "Kapan perjalanan tersebut?", en: "When is that trip?" },
    opts: [
      "4日",
      "5日",
      "6日",
      { id: "Bulan depan tanggal 5", en: "The 5th of next month" },
    ],
    ans: 3,
    exp: {
      id: "来月の五日 (raigetsu no itsuka) = bulan depan tanggal 5.",
      en: "来月の五日 (raigetsu no itsuka) = the 5th of next month.",
    },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: コーヒーを何杯飲みますか。B: 二杯飲みます。",
    hint: { id: "Minum kopi", en: "Drinking coffee" },
    q: {
      id: "Berapa gelas kopi yang diminum?",
      en: "How many cups of coffee were drunk?",
    },
    opts: ["1杯", "2杯", "3杯", "4杯"],
    ans: 1,
    exp: { id: "二杯 (ni-hai) = 2 gelas.", en: "二杯 (ni-hai) = 2 cups." },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 映画は何時に終わりますか。B: 九時半に終わります。",
    hint: { id: "Waktu selesai film", en: "Movie end time" },
    q: { id: "Jam berapa film selesai?", en: "What time does the movie end?" },
    opts: ["9:00", "9:15", "9:30", "10:00"],
    ans: 2,
    exp: { id: "九時半 (ku-ji han) = 9:30.", en: "九時半 (ku-ji han) = 9:30." },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: この町には何人が住んでいますか。B: 約二万人です。",
    hint: { id: "Populasi kota", en: "City population" },
    q: {
      id: "Berapa populasi kota ini?",
      en: "What is the population of this city?",
    },
    opts: ["10,000人", "15,000人", "20,000人", "25,000人"],
    ans: 2,
    exp: {
      id: "二万人 (ni-man-nin) = 20,000 orang.",
      en: "二万人 (ni-man-nin) = 20,000 people.",
    },
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 今月の給料はいくらでしたか。B: 二十二万円でした。",
    hint: { id: "Gaji bulanan", en: "Monthly salary" },
    q: { id: "Berapa gaji bulan ini?", en: "How much is this month's salary?" },
    opts: ["20万円", "21万円", "22万円", "23万円"],
    ans: 2,
    exp: {
      id: "二十二万円 (nijuu-ni-man-en) = 220,000 yen.",
      en: "二十二万円 (nijuu-ni-man-en) = 220,000 yen.",
    },
  },

  // ========== KATEGORI KOSAKATA (10 soal N3) ==========
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この本は何ページありますか。B: 二百ページあります。",
    hint: { id: "Jumlah halaman buku", en: "Number of book pages" },
    q: {
      id: "Berapa halaman buku ini?",
      en: "How many pages does this book have?",
    },
    opts: ["100頁", "150頁", "200頁", "250頁"],
    ans: 2,
    exp: {
      id: "二百ページ (ni-hyaku peeji) = 200 halaman.",
      en: "二百ページ (ni-hyaku peeji) = 200 pages.",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この箱の中に何個ありますか。B: 十二個あります。",
    hint: { id: "Jumlah benda", en: "Number of objects" },
    q: {
      id: "Berapa jumlah benda di dalam kotak?",
      en: "How many objects are in the box?",
    },
    opts: ["8個", "10個", "12個", "15個"],
    ans: 2,
    exp: {
      id: "十二個 (juu-ni-ko) = 12 buah.",
      en: "十二個 (juu-ni-ko) = 12 pieces.",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この花は何本買いましたか。B: 五本買いました。",
    hint: { id: "Membeli bunga", en: "Buying flowers" },
    q: {
      id: "Berapa tangkai bunga yang dibeli?",
      en: "How many stems of flowers were bought?",
    },
    opts: ["2本", "3本", "4本", "5本"],
    ans: 3,
    exp: {
      id: "五本 (go-hon) = 5 tangkai (benda panjang).",
      en: "五本 (go-hon) = 5 stems (long thin objects).",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: このケーキは何切れありますか。B: 八切れあります。",
    hint: { id: "Potongan kue", en: "Cake slices" },
    q: { id: "Berapa potong kue ini?", en: "How many slices is this cake?" },
    opts: ["4切れ", "6切れ", "8切れ", "10切れ"],
    ans: 2,
    exp: {
      id: "八切れ (hachi-kire) = 8 potong.",
      en: "八切れ (hachi-kire) = 8 slices.",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この町の人口は何万人ですか。B: 十二万人です。",
    hint: { id: "Populasi kota", en: "City population" },
    q: {
      id: "Berapa populasi kota ini?",
      en: "What is the population of this city?",
    },
    opts: ["10万人", "11万人", "12万人", "13万人"],
    ans: 2,
    exp: {
      id: "十二万人 (juu-ni-man-nin) = 120,000 orang.",
      en: "十二万人 (juu-ni-man-nin) = 120,000 people.",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この漢字は何画ですか。B: 十五画です。",
    hint: { id: "Jumlah coretan kanji", en: "Number of kanji strokes" },
    q: {
      id: "Berapa coretan kanji ini?",
      en: "How many strokes does this kanji have?",
    },
    opts: ["12画", "13画", "14画", "15画"],
    ans: 3,
    exp: {
      id: "十五画 (juugo-kaku) = 15 coretan.",
      en: "十五画 (juugo-kaku) = 15 strokes.",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: このバイクは何台ありますか。B: 七台あります。",
    hint: { id: "Jumlah motor", en: "Number of motorcycles" },
    q: {
      id: "Berapa unit motor di sini?",
      en: "How many motorcycle units are here?",
    },
    opts: ["4台", "5台", "6台", "7台"],
    ans: 3,
    exp: { id: "七台 (nana-dai) = 7 unit.", en: "七台 (nana-dai) = 7 units." },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: 今日は何月何日ですか。B: 五月三日です。",
    hint: { id: "Tanggal hari ini", en: "Today's date" },
    q: { id: "Tanggal berapa hari ini?", en: "What is today's date?" },
    opts: ["5月2日", "5月3日", "5月4日", "5月5日"],
    ans: 1,
    exp: {
      id: "五月三日 (gogatsu mikka) = 3 Mei.",
      en: "五月三日 (gogatsu mikka) = May 3.",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: あなたは何歳ですか。B: 二十八歳です。",
    hint: { id: "Umur", en: "Age" },
    q: { id: "Berapa umur B?", en: "How old is B?" },
    opts: ["26歳", "27歳", "28歳", "29歳"],
    ans: 2,
    exp: {
      id: "二十八歳 (nijuu-hachi-sai) = 28 tahun.",
      en: "二十八歳 (nijuu-hachi-sai) = 28 years old.",
    },
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: このレストランは何階にありますか。B: 三階にあります。",
    hint: { id: "Lantai restoran", en: "Restaurant floor" },
    q: {
      id: "Di lantai berapa restoran ini?",
      en: "What floor is this restaurant on?",
    },
    opts: ["1階", "2階", "3階", "4階"],
    ans: 2,
    exp: {
      id: "三階 (san-kai) = lantai 3.",
      en: "三階 (san-kai) = 3rd floor.",
    },
  },

  // ========== KATEGORI PERKENALAN (10 soal N3) ==========
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 初めまして。私は佐藤です。B: 佐藤さんはおいくつですか。",
    hint: { id: "Perkenalan", en: "Introduction" },
    q: { id: "Apa yang ditanyakan B kepada A?", en: "What does B ask A?" },
    opts: [
      { id: "Nama", en: "Name" },
      { id: "Umur", en: "Age" },
      { id: "Pekerjaan", en: "Occupation" },
      { id: "Hobi", en: "Hobby" },
    ],
    ans: 1,
    exp: {
      id: "おいくつ (oikutsu) = umur (cara sopan).",
      en: "おいくつ (oikutsu) = age (polite way of asking).",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は日本人です。B: 私も日本人です。",
    hint: { id: "Kebangsaan", en: "Nationality" },
    q: {
      id: "Apa kebangsaan A dan B?",
      en: "What are A's and B's nationalities?",
    },
    opts: [
      { id: "Keduanya orang Jepang", en: "Both are Japanese" },
      { id: "A orang Jepang, B bukan", en: "A is Japanese, B is not" },
      {
        id: "A bukan orang Jepang, B orang Jepang",
        en: "A is not Japanese, B is",
      },
      { id: "Keduanya bukan orang Jepang", en: "Neither is Japanese" },
    ],
    ans: 0,
    exp: {
      id: "私は日本人です (watashi wa nihonjin desu) = saya orang Jepang; 私も (watashi mo) = saya juga.",
      en: "私は日本人です (watashi wa nihonjin desu) = I am Japanese; 私も (watashi mo) = me too.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は会社員です。B: 私は大学生です。",
    hint: { id: "Pekerjaan", en: "Occupation" },
    q: { id: "Apa pekerjaan A dan B?", en: "What are A's and B's jobs?" },
    opts: [
      { id: "Keduanya karyawan", en: "Both are employees" },
      { id: "A karyawan, B mahasiswa", en: "A is an employee, B is a student" },
      { id: "A mahasiswa, B karyawan", en: "A is a student, B is an employee" },
      { id: "Keduanya mahasiswa", en: "Both are students" },
    ],
    ans: 1,
    exp: {
      id: "会社員 (kaishain) = karyawan; 大学生 (daigakusei) = mahasiswa.",
      en: "会社員 (kaishain) = company employee; 大学生 (daigakusei) = university student.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私の趣味は音楽を聞くことです。B: 私も音楽が好きです。",
    hint: { id: "Hobi", en: "Hobby" },
    q: { id: "Apa hobi A?", en: "What is A's hobby?" },
    opts: [
      { id: "Mendengarkan musik", en: "Listening to music" },
      { id: "Bermain musik", en: "Playing music" },
      { id: "Menyanyi", en: "Singing" },
      { id: "Menari", en: "Dancing" },
    ],
    ans: 0,
    exp: {
      id: "音楽を聞くこと (ongaku o kiku koto) = mendengarkan musik.",
      en: "音楽を聞くこと (ongaku o kiku koto) = listening to music.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は三年間日本語を勉強しました。B: それで、日本語が上手ですね。",
    hint: { id: "Studi bahasa", en: "Language study" },
    q: {
      id: "Berapa lama A belajar bahasa Jepang?",
      en: "How long has A been studying Japanese?",
    },
    opts: ["1年", "2年", "3年", "4年"],
    ans: 2,
    exp: {
      id: "三年間 (sannen-kan) = 3 tahun.",
      en: "三年間 (sannen-kan) = 3 years.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私の家族は五人家族です。B: にぎやかでいいですね。",
    hint: { id: "Keluarga", en: "Family" },
    q: {
      id: "Berapa anggota keluarga A?",
      en: "How many family members does A have?",
    },
    opts: ["3人", "4人", "5人", "6人"],
    ans: 2,
    exp: {
      id: "五人家族 (gonin kazoku) = 5 orang.",
      en: "五人家族 (gonin kazoku) = a family of 5.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は一昨年、日本に来ました。B: もう二年になりますね。",
    hint: { id: "Kedatangan ke Jepang", en: "Arrival in Japan" },
    q: {
      id: "Jika sekarang tahun 2024, kapan A datang ke Jepang?",
      en: "If it is currently 2024, when did A come to Japan?",
    },
    opts: ["2021年", "2022年", "2023年", "2024年"],
    ans: 1,
    exp: {
      id: "一昨年 (ototoshi) = 2 tahun lalu. 2024 - 2 = 2022年.",
      en: "一昨年 (ototoshi) = 2 years ago. 2024 - 2 = 2022.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は毎日一時間日本語を勉強します。B: 一時間は短いですね。",
    hint: { id: "Belajar bahasa", en: "Studying a language" },
    q: {
      id: "Berapa jam A belajar bahasa Jepang setiap hari?",
      en: "How many hours does A study Japanese every day?",
    },
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 1,
    exp: {
      id: "一時間 (ichi-jikan) = 1 jam.",
      en: "一時間 (ichi-jikan) = 1 hour.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は三年前に大学を卒業しました。B: それで、今は働いていますか。",
    hint: { id: "Riwayat pendidikan", en: "Educational background" },
    q: {
      id: "Kapan A lulus dari universitas?",
      en: "When did A graduate from university?",
    },
    opts: ["1年前", "2年前", "3年前", "4年前"],
    ans: 2,
    exp: {
      id: "三年前 (sannen mae) = 3 tahun yang lalu.",
      en: "三年前 (sannen mae) = 3 years ago.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は二十歳です。B: 私は二十五歳です。",
    hint: { id: "Perkenalan umur", en: "Introducing age" },
    q: {
      id: "Berapa selisih umur A dan B?",
      en: "What is the age difference between A and B?",
    },
    opts: ["3歳", "4歳", "5歳", "6歳"],
    ans: 2,
    exp: {
      id: "A = 20歳, B = 25歳. Selisih = 5歳.",
      en: "A = 20 years old, B = 25 years old. Difference = 5 years.",
    },
  },
  // ─── N2 ───────────────────────────────────────
  // ========== KATEGORI SEKOLAH (10 soal N2) ==========
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 今学期の履修登録は十五単位までしかできません。B: それなら、必修の六単位を除くと、選択科目は九単位までしか取れませんね。",
    hint: { id: "Pendaftaran mata kuliah", en: "Course registration" },
    q: {
      id: "Berapa maksimal SKS untuk mata kuliah pilihan?",
      en: "What is the maximum credits for elective courses?",
    },
    opts: [
      { id: "6 SKS", en: "6 credits" },
      { id: "9 SKS", en: "9 credits" },
      { id: "12 SKS", en: "12 credits" },
      { id: "15 SKS", en: "15 credits" },
    ],
    ans: 1,
    exp: {
      id: "履修登録 (rishuu touroku) = pendaftaran mata kuliah; 必修 (hisshuu) = mata kuliah wajib; 選択科目 (sentaku kamoku) = mata kuliah pilihan. 15 - 6 = 9 SKS.",
      en: "履修登録 (rishuu touroku) = course registration; 必修 (hisshuu) = required course; 選択科目 (sentaku kamoku) = elective course. 15 - 6 = 9 credits.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 今回の試験の合格率は何パーセントでしたか。B: 受験者百二十名のうち、合格者は七十二名でした。",
    hint: { id: "Hasil ujian", en: "Exam results" },
    q: {
      id: "Berapa persen tingkat kelulusan ujian tersebut?",
      en: "What is the pass rate percentage of the exam?",
    },
    opts: ["50%", "60%", "70%", "80%"],
    ans: 1,
    exp: {
      id: "合格率 (goukaku-ritsu) = tingkat kelulusan; 受験者 (jukensha) = peserta ujian; 合格者 (goukakusha) = peserta yang lulus. 72/120 × 100 = 60%.",
      en: "合格率 (goukaku-ritsu) = pass rate; 受験者 (jukensha) = exam taker; 合格者 (goukakusha) = person who passed. 72/120 × 100 = 60%.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 博士課程に進学するなら、三年間の研究計画を綿密に立てる必要があります。B: 三年はあっという間ですから、計画性が重要ですね。",
    hint: { id: "Pendidikan doktoral", en: "Doctoral education" },
    q: {
      id: "Berapa lama durasi program doktoral yang dibahas?",
      en: "How long is the doctoral program discussed?",
    },
    opts: [
      { id: "1 tahun", en: "1 year" },
      { id: "2 tahun", en: "2 years" },
      { id: "3 tahun", en: "3 years" },
      { id: "4 tahun", en: "4 years" },
    ],
    ans: 2,
    exp: {
      id: "博士課程 (hakushi katei) = program doktoral; 三年間 (sannen-kan) = 3 tahun; 綿密 (mimmitsu) = teliti/detail.",
      en: "博士課程 (hakushi katei) = doctoral program; 三年間 (sannen-kan) = 3 years; 綿密 (mimmitsu) = meticulous/detailed.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 小論文の字数制限は八百字以上、千二百字以内です。B: では、ちょうど千字程度にまとめるのが理想ですね。",
    hint: {
      id: "Batasan jumlah kata dalam esai",
      en: "Word count limit for the essay",
    },
    q: {
      id: "Berapa jumlah kata yang ideal untuk esai tersebut?",
      en: "What is the ideal word count for the essay?",
    },
    opts: ["600字", "800字", "1000字", "1200字"],
    ans: 2,
    exp: {
      id: "字数制限 (jisuu seigen) = batasan jumlah karakter; 以上 (ijou) = di atas; 以内 (inai) = di bawah; 千字程度 (senji teido) = sekitar 1000 karakter.",
      en: "字数制限 (jisuu seigen) = character count limit; 以上 (ijou) = at least; 以内 (inai) = within; 千字程度 (senji teido) = about 1000 characters.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 夏休みはいつからいつまでですか。B: 八月一日から九月十五日までです。",
    hint: { id: "Jadwal liburan sekolah", en: "School holiday schedule" },
    q: {
      id: "Berapa lama liburan musim panas tersebut?",
      en: "How long is the summer vacation?",
    },
    opts: [
      { id: "1 bulan", en: "1 month" },
      { id: "1.5 bulan", en: "1.5 months" },
      { id: "2 bulan", en: "2 months" },
      { id: "2.5 bulan", en: "2.5 months" },
    ],
    ans: 1,
    exp: {
      id: "八月一日 (hachigatsu tsuitachi) = 1 Agustus; 九月十五日 (kugatsu juugo-nichi) = 15 September. Total = 1.5 bulan.",
      en: "八月一日 (hachigatsu tsuitachi) = August 1; 九月十五日 (kugatsu juugo-nichi) = September 15. Total = 1.5 months.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 論文の提出期限は今月末ですが、まだ三分の二しか書き終えていません。B: それは大変ですね。残り十日で仕上げるのは厳しいかもしれません。",
    hint: { id: "Penyelesaian tesis", en: "Thesis completion" },
    q: {
      id: "Jika deadline akhir bulan dan hari ini tanggal 20, berapa hari tersisa untuk menyelesaikan tesis?",
      en: "If the deadline is at the end of the month and today is the 20th, how many days are left to finish the thesis?",
    },
    opts: [
      { id: "5 hari", en: "5 days" },
      { id: "7 hari", en: "7 days" },
      { id: "10 hari", en: "10 days" },
      { id: "12 hari", en: "12 days" },
    ],
    ans: 2,
    exp: {
      id: "提出期限 (teishutsu kigen) = batas pengumpulan; 三分の二 (sanbun no ni) = 2/3; 残り (nokori) = sisa. 30 - 20 = 10 hari.",
      en: "提出期限 (teishutsu kigen) = submission deadline; 三分の二 (sanbun no ni) = 2/3; 残り (nokori) = remaining. 30 - 20 = 10 days.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: このクラスは男子が十八人、女子が二十二人で、合計四十人です。B: 女子の比率の方が高いですね。",
    hint: { id: "Komposisi kelas", en: "Class composition" },
    q: {
      id: "Berapa perbandingan jumlah siswa laki-laki dan perempuan?",
      en: "What is the ratio of male to female students?",
    },
    opts: ["45%:55%", "50%:50%", "55%:45%", "40%:60%"],
    ans: 0,
    exp: {
      id: "男子 (danshi) = laki-laki; 女子 (joshi) = perempuan. 18/40 = 45%, 22/40 = 55%.",
      en: "男子 (danshi) = male; 女子 (joshi) = female. 18/40 = 45%, 22/40 = 55%.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 研究費の申請額は五百万円ですが、採択されれば設備投資に使えます。B: それが通れば、かなり研究環境が改善されますね。",
    hint: { id: "Pengajuan dana penelitian", en: "Research fund application" },
    q: {
      id: "Berapa jumlah dana penelitian yang diajukan?",
      en: "How much research funding was applied for?",
    },
    opts: ["300万円", "400万円", "500万円", "600万円"],
    ans: 2,
    exp: {
      id: "研究費 (kenkyuu-hi) = dana penelitian; 申請額 (shinsei-gaku) = jumlah yang diajukan; 採択 (saitaku) = diterima/disetujui.",
      en: "研究費 (kenkyuu-hi) = research funding; 申請額 (shinsei-gaku) = amount requested; 採択 (saitaku) = approved/accepted.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: この大学の学生数は約一万二千人で、そのうち留学生は八百人だそうです。B: 留学生の割合は一割にも満たないのですね。",
    hint: { id: "Statistik universitas", en: "University statistics" },
    q: {
      id: "Berapa persentase mahasiswa asing di universitas tersebut?",
      en: "What percentage of the university's students are foreign students?",
    },
    opts: ["約5%", "約7%", "約9%", "約11%"],
    ans: 1,
    exp: {
      id: "学生数 (gakusei-suu) = jumlah mahasiswa; 留学生 (ryuugakusei) = mahasiswa asing; 割合 (wariai) = persentase. 800/12.000 = 6.67% ≈ 7%.",
      en: "学生数 (gakusei-suu) = number of students; 留学生 (ryuugakusei) = foreign student; 割合 (wariai) = percentage. 800/12,000 = 6.67% ≈ 7%.",
    },
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 来年度の入試倍率は約三倍と予想されています。B: それなら、合格するのはかなり難しいでしょうね。",
    hint: {
      id: "Prediksi tingkat persaingan ujian masuk",
      en: "Prediction of entrance exam competition rate",
    },
    q: {
      id: "Apa arti dari '倍率三倍' dalam konteks ini?",
      en: "What does '倍率三倍' mean in this context?",
    },
    opts: [
      {
        id: "1 dari 3 pendaftar diterima",
        en: "1 out of 3 applicants accepted",
      },
      {
        id: "3 dari 10 pendaftar diterima",
        en: "3 out of 10 applicants accepted",
      },
      { id: "30% dari pendaftar diterima", en: "30% of applicants accepted" },
      { id: "Semua pendaftar diterima", en: "All applicants accepted" },
    ],
    ans: 0,
    exp: {
      id: "倍率 (bairitsu) = rasio persaingan; 三倍 (sanbai) = 3 kali lipat. Artinya dari 3 pendaftar, hanya 1 yang diterima.",
      en: "倍率 (bairitsu) = competition ratio; 三倍 (sanbai) = 3 times. This means out of 3 applicants, only 1 is accepted.",
    },
  },

  // ========== KATEGORI BELANJA (10 soal N2) ==========
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: このスーパーは火曜日がポイント五倍デーです。一万円以上買うと、さらに割引が適用されます。B: それなら、まとめ買いするのが得策ですね。",
    hint: { id: "Program poin supermarket", en: "Supermarket point program" },
    q: {
      id: "Pada hari apa poin belanja menjadi 5 kali lipat?",
      en: "On what day do shopping points become 5 times?",
    },
    opts: [
      { id: "Senin", en: "Monday" },
      { id: "Selasa", en: "Tuesday" },
      { id: "Rabu", en: "Wednesday" },
      { id: "Kamis", en: "Thursday" },
    ],
    ans: 1,
    exp: {
      id: "火曜日 (kayoubi) = Selasa; ポイント五倍 (pointo gobai) = poin 5x lipat; 得策 (tokusaku) = strategi yang menguntungkan.",
      en: "火曜日 (kayoubi) = Tuesday; ポイント五倍 (pointo gobai) = 5x points; 得策 (tokusaku) = advantageous strategy.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この服は定価二万円のところ、七割引きになっています。B: それなら六千円ですね。安いですね。",
    hint: { id: "Diskon pakaian", en: "Clothing discount" },
    q: {
      id: "Berapa harga pakaian setelah diskon?",
      en: "How much is the clothing after the discount?",
    },
    opts: ["4.000円", "6.000円", "8.000円", "10.000円"],
    ans: 1,
    exp: {
      id: "定価 (teika) = harga normal; 七割引き (nana-wari-biki) = diskon 70%. 20.000 × 30% = 6.000円.",
      en: "定価 (teika) = regular price; 七割引き (nana-wari-biki) = 70% discount. 20,000 × 30% = 6,000 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この商品は三個入りで五百円です。一個だけ欲しいのですが。B: バラ売りもしていますよ。一個二百円です。",
    hint: {
      id: "Pembelian satuan vs paket",
      en: "Buying individually vs. in a pack",
    },
    q: {
      id: "Berapa lebih mahal membeli 1 buah dibanding membeli per paket (3 buah)?",
      en: "How much more expensive is buying 1 piece compared to buying a pack of 3?",
    },
    opts: ["約30円", "約50円", "約80円", "約100円"],
    ans: 0,
    exp: {
      id: "三個入り (sanko-iri) = paket 3 buah; バラ売り (bara-uri) = dijual satuan. Paket = 500/3 ≈ 167円/buah, satuan = 200円. Selisih ≈ 33円.",
      en: "三個入り (sanko-iri) = pack of 3; バラ売り (bara-uri) = sold individually. Pack = 500/3 ≈ 167 yen/piece, individual = 200 yen. Difference ≈ 33 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 今年の百貨店の売上は前年比で九十八パーセントでした。B: わずか二パーセントの減少ですが、それでも消費者マインドの低下が伺えますね。",
    hint: {
      id: "Tren penjualan department store",
      en: "Department store sales trend",
    },
    q: {
      id: "Bagaimana tren penjualan department store tahun ini?",
      en: "What is the department store sales trend this year?",
    },
    opts: [
      { id: "Meningkat 2% dari tahun lalu", en: "Increased 2% from last year" },
      { id: "Menurun 2% dari tahun lalu", en: "Decreased 2% from last year" },
      { id: "Stabil dari tahun lalu", en: "Stable from last year" },
      { id: "Meningkat 8% dari tahun lalu", en: "Increased 8% from last year" },
    ],
    ans: 1,
    exp: {
      id: "前年比 (zennen-hi) = perbandingan tahun sebelumnya; 九十八パーセント = 98%. Ini berarti penurunan 2% dari tahun lalu.",
      en: "前年比 (zennen-hi) = compared to the previous year; 九十八パーセント = 98%. This means a 2% decrease from last year.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 予算は三万円ですが、このセットを買うと二万五千円ですから、五千円余りますね。B: その余ったお金で何か買い足せますね。",
    hint: { id: "Belanja dengan budget", en: "Shopping on a budget" },
    q: {
      id: "Berapa sisa uang setelah membeli barang tersebut?",
      en: "How much money is left after buying that item?",
    },
    opts: ["2.000円", "3.000円", "5.000円", "8.000円"],
    ans: 2,
    exp: {
      id: "予算 (yosan) = budget; 余る (amaru) = sisa. 30.000 - 25.000 = 5.000円.",
      en: "予算 (yosan) = budget; 余る (amaru) = leftover. 30,000 - 25,000 = 5,000 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 来月から消費税率が八パーセントから十パーセントに上がります。B: それでは、一万円の買い物をすると、税金が二百円増える計算ですね。",
    hint: { id: "Kenaikan pajak konsumsi", en: "Consumption tax increase" },
    q: {
      id: "Berapa kenaikan pajak untuk pembelian 10.000 yen?",
      en: "How much is the tax increase for a 10,000 yen purchase?",
    },
    opts: ["100円", "150円", "200円", "250円"],
    ans: 2,
    exp: {
      id: "消費税 (shouhizei) = pajak konsumsi; 増える (fueru) = meningkat. 10% - 8% = 2%; 10.000 × 2% = 200円.",
      en: "消費税 (shouhizei) = consumption tax; 増える (fueru) = to increase. 10% - 8% = 2%; 10,000 × 2% = 200 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: このメンバーシップカードは年会費五千円ですが、年間一万円以上買うと元が取れます。B: それなら、頻繁に買う人にはお得ですね。",
    hint: { id: "Keanggotaan berbayar", en: "Paid membership" },
    q: {
      id: "Berapa minimal belanja per tahun agar kartu keanggotaan menguntungkan?",
      en: "What is the minimum annual spending for the membership card to be worthwhile?",
    },
    opts: ["5.000円", "8.000円", "10.000円", "15.000円"],
    ans: 2,
    exp: {
      id: "年会費 (nenkai-hi) = biaya tahunan; 元が取れる (moto ga toreru) = balik modal. Minimal belanja 10.000円.",
      en: "年会費 (nenkai-hi) = annual fee; 元が取れる (moto ga toreru) = breaking even. Minimum spending 10,000 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 三割引のセールが今週末までです。B: では、一万五千円のジャケットが一万五百円になるのですね。",
    hint: { id: "Perhitungan diskon", en: "Discount calculation" },
    q: {
      id: "Berapa harga jaket setelah diskon 30%?",
      en: "How much is the jacket after a 30% discount?",
    },
    opts: ["9.000円", "10.000円", "10.500円", "11.000円"],
    ans: 2,
    exp: {
      id: "三割引 (san-wari-biki) = diskon 30%. 15.000 × 70% = 10.500円.",
      en: "三割引 (san-wari-biki) = 30% discount. 15,000 × 70% = 10,500 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この新製品は初回限定で五千円ですが、通常価格は八千円です。B: それなら、今買うのが一番お得ですね。",
    hint: {
      id: "Harga promo produk baru",
      en: "Promotional price of a new product",
    },
    q: {
      id: "Berapa selisih antara harga promo dan harga normal?",
      en: "What is the difference between the promo price and the normal price?",
    },
    opts: ["2.000円", "3.000円", "4.000円", "5.000円"],
    ans: 1,
    exp: {
      id: "初回限定 (shokai gentei) = edisi terbatas pertama; 通常価格 (tsuujou kakaku) = harga normal. 8.000 - 5.000 = 3.000円.",
      en: "初回限定 (shokai gentei) = first-time limited offer; 通常価格 (tsuujou kakaku) = regular price. 8,000 - 5,000 = 3,000 yen.",
    },
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この商品は昨年より価格が十五パーセント値上がりしました。B: それでも、他社よりはまだ安いので購入を検討しています。",
    hint: { id: "Kenaikan harga produk", en: "Product price increase" },
    q: {
      id: "Jika harga tahun lalu 20.000円, berapa harga sekarang?",
      en: "If last year's price was 20,000 yen, what is the price now?",
    },
    opts: ["21.000円", "22.000円", "23.000円", "24.000円"],
    ans: 2,
    exp: {
      id: "値上がり (neagari) = kenaikan harga; 十五パーセント (juugo paasento) = 15%. 20.000 × 1.15 = 23.000円.",
      en: "値上がり (neagari) = price increase; 十五パーセント (juugo paasento) = 15%. 20,000 × 1.15 = 23,000 yen.",
    },
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N2) ==========
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 東京から大阪まで新幹線で約二時間半です。B: 飛行機なら一時間半で着きますが、空港までの時間を考えると新幹線の方が便利ですね。",
    hint: { id: "Perbandingan waktu tempuh", en: "Travel time comparison" },
    q: {
      id: "Berapa selisih waktu tempuh antara shinkansen dan pesawat?",
      en: "What is the travel time difference between shinkansen and airplane?",
    },
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 1,
    exp: {
      id: "新幹線 (shinkansen) = kereta cepat; 飛行機 (hikouki) = pesawat. 2.5 - 1.5 = 1 jam.",
      en: "新幹線 (shinkansen) = bullet train; 飛行機 (hikouki) = airplane. 2.5 - 1.5 = 1 hour.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: このバスは一時間に三本運行しています。B: ということは、平均して二十分に一本の割合ですね。",
    hint: { id: "Frekuensi bus", en: "Bus frequency" },
    q: {
      id: "Berapa interval waktu antar bus?",
      en: "What is the time interval between buses?",
    },
    opts: ["15分", "20分", "25分", "30分"],
    ans: 1,
    exp: {
      id: "運行 (unkou) = beroperasi; 割合 (wariai) = rasio. 60/3 = 20 menit.",
      en: "運行 (unkou) = operate; 割合 (wariai) = ratio. 60/3 = 20 minutes.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 通勤時間は片道一時間半で、そのうち四十分は電車の中です。B: 往復で三時間、電車内だけで八十分も費やすのですね。",
    hint: { id: "Waktu perjalanan pulang-pergi", en: "Round-trip travel time" },
    q: {
      id: "Berapa total waktu perjalanan pulang-pergi?",
      en: "What is the total round-trip travel time?",
    },
    opts: ["2時間", "2.5時間", "3時間", "3.5時間"],
    ans: 2,
    exp: {
      id: "片道 (katamichi) = satu arah; 往復 (oufuku) = pulang-pergi. 1.5 × 2 = 3 jam.",
      en: "片道 (katamichi) = one way; 往復 (oufuku) = round trip. 1.5 × 2 = 3 hours.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 次の電車は八時十五分発で、九時三分着です。B: それなら所要時間は四十八分ですね。",
    hint: { id: "Jadwal kereta", en: "Train schedule" },
    q: {
      id: "Berapa lama waktu perjalanan kereta tersebut?",
      en: "How long is that train journey?",
    },
    opts: ["45分", "48分", "50分", "55分"],
    ans: 1,
    exp: {
      id: "発 (hatsu) = berangkat; 着 (chaku) = tiba. 9:03 - 8:15 = 48 menit.",
      en: "発 (hatsu) = departure; 着 (chaku) = arrival. 9:03 - 8:15 = 48 minutes.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 首都高速の渋滞で、通常三十分のところを二時間もかかりました。B: それはひどい渋滞ですね。時間に余裕を持って出発すべきでした。",
    hint: {
      id: "Keterlambatan akibat kemacetan",
      en: "Delay due to traffic jam",
    },
    q: {
      id: "Berapa lama tambahan waktu akibat kemacetan?",
      en: "How much extra time is added due to the traffic jam?",
    },
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 2,
    exp: {
      id: "渋滞 (juutai) = kemacetan; 通常 (tsuujou) = biasanya; 余裕 (yoyuu) = kelonggaran waktu. 2 - 0.5 = 1.5 jam.",
      en: "渋滞 (juutai) = traffic jam; 通常 (tsuujou) = usually; 余裕 (yoyuu) = margin/buffer time. 2 - 0.5 = 1.5 hours.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: タクシーで行くと五千円くらいかかります。B: 地下鉄なら二百八十円で行けますから、地下鉄の方が安いですね。",
    hint: {
      id: "Perbandingan biaya transportasi",
      en: "Transportation cost comparison",
    },
    q: {
      id: "Berapa selisih biaya antara taksi dan subway?",
      en: "What is the cost difference between taxi and subway?",
    },
    opts: ["3.000円", "4.000円", "4.500円", "5.000円"],
    ans: 2,
    exp: {
      id: "タクシー = taksi; 地下鉄 (chikatetsu) = subway. 5.000 - 280 = 4.720円 ≈ 4.500円.",
      en: "タクシー = taxi; 地下鉄 (chikatetsu) = subway. 5,000 - 280 = 4,720 yen ≈ 4,500 yen.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: この路線は一日の平均利用者数が二十五万人で、ピーク時は四十万人に達します。B: 朝夕のラッシュ時は特に混雑が激しいでしょうね。",
    hint: {
      id: "Statistik pengguna transportasi",
      en: "Transportation user statistics",
    },
    q: {
      id: "Berapa selisih antara rata-rata pengguna dan pengguna pada jam sibuk?",
      en: "What is the difference between average users and users during peak hours?",
    },
    opts: ["10万人", "15万人", "20万人", "25万人"],
    ans: 1,
    exp: {
      id: "平均利用者数 (heikin riyousha-suu) = rata-rata pengguna; ピーク時 (piiku-ji) = jam sibuk. 40 - 25 = 15万人.",
      en: "平均利用者数 (heikin riyousha-suu) = average users; ピーク時 (piiku-ji) = peak hours. 40 - 25 = 150,000 people.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 自転車で駅まで十五分、電車で二十分、会社まで徒歩で五分です。B: 合計すると四十分の通勤時間ですね。",
    hint: { id: "Rincian waktu perjalanan", en: "Travel time details" },
    q: {
      id: "Berapa total waktu perjalanan ke kantor?",
      en: "What is the total commute time?",
    },
    opts: ["30分", "35分", "40分", "45分"],
    ans: 2,
    exp: {
      id: "自転車 (jitensha) = sepeda; 徒歩 (toho) = jalan kaki. 15 + 20 + 5 = 40分.",
      en: "自転車 (jitensha) = bicycle; 徒歩 (toho) = on foot. 15 + 20 + 5 = 40 minutes.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 新幹線の自由席は一万二千円、指定席は一万五千円です。B: それなら、自由席の方が三千円安いのですね。",
    hint: {
      id: "Perbandingan harga tiket shinkansen",
      en: "Shinkansen ticket price comparison",
    },
    q: {
      id: "Berapa selisih harga antara tiket bebas dan tiket terpesan?",
      en: "What is the price difference between an unreserved and a reserved ticket?",
    },
    opts: ["2.000円", "3.000円", "4.000円", "5.000円"],
    ans: 1,
    exp: {
      id: "自由席 (jiyuuseki) = tiket bebas; 指定席 (shiteiseki) = tiket terpesan. 15.000 - 12.000 = 3.000円.",
      en: "自由席 (jiyuuseki) = non-reserved seat; 指定席 (shiteiseki) = reserved seat. 15,000 - 12,000 = 3,000 yen.",
    },
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: ここから空港までタクシーで一時間、バスでは一時間半かかります。B: では、タクシーの方が三十分早く着きますね。",
    hint: {
      id: "Perbandingan waktu ke bandara",
      en: "Comparison of travel time to the airport",
    },
    q: {
      id: "Berapa selisih waktu antara taksi dan bus?",
      en: "What is the time difference between taxi and bus?",
    },
    opts: ["15分", "30分", "45分", "60分"],
    ans: 1,
    exp: {
      id: "タクシー = taksi; バス = bus. 90 - 60 = 30分.",
      en: "タクシー = taxi; バス = bus. 90 - 60 = 30 minutes.",
    },
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N2) ==========
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 国民の平均寿命は男性が八十一歳、女性が八十七歳です。B: 女性の方が六年長生きするのですね。",
    hint: { id: "Statistik harapan hidup", en: "Life expectancy statistics" },
    q: {
      id: "Berapa selisih harapan hidup antara pria dan wanita?",
      en: "What is the life expectancy gap between men and women?",
    },
    opts: ["4年", "5年", "6年", "7年"],
    ans: 2,
    exp: {
      id: "平均寿命 (heikin jumyou) = rata-rata harapan hidup; 長生き (nagaiki) = berumur panjang. 87 - 81 = 6年.",
      en: "平均寿命 (heikin jumyou) = average life expectancy; 長生き (nagaiki) = long life. 87 - 81 = 6 years.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 日本人の平均的な年間所得は四百四十万円だそうです。B: 都市部と地方ではかなり差がありますよね。",
    hint: { id: "Pendapatan rata-rata", en: "Average income" },
    q: {
      id: "Berapa pendapatan rata-rata tahunan orang Jepang?",
      en: "What is the average annual income of Japanese people?",
    },
    opts: ["400万円", "440万円", "480万円", "500万円"],
    ans: 1,
    exp: {
      id: "年間所得 (nenkan shotoku) = pendapatan tahunan; 四百四十万円 (yonhyaku yonjuu-man-en) = 4.400.000 yen.",
      en: "年間所得 (nenkan shotoku) = annual income; 四百四十万円 (yonhyaku yonjuu-man-en) = 4,400,000 yen.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: この地域の高齢化率は三十パーセントを超えています。B: 三人に一人が高齢者という計算ですね。",
    hint: { id: "Tingkat penuaan penduduk", en: "Population aging rate" },
    q: {
      id: "Apa arti dari tingkat penuaan 30% tersebut?",
      en: "What does that 30% aging rate mean?",
    },
    opts: [
      { id: "1/2 orang adalah lansia", en: "1/2 of people are elderly" },
      { id: "1/3 orang adalah lansia", en: "1/3 of people are elderly" },
      { id: "1/4 orang adalah lansia", en: "1/4 of people are elderly" },
      { id: "1/5 orang adalah lansia", en: "1/5 of people are elderly" },
    ],
    ans: 1,
    exp: {
      id: "高齢化率 (koureika-ritsu) = tingkat penuaan; 超える (koeru) = melebihi. 30% = 3 dari 10 = sekitar 1/3.",
      en: "高齢化率 (koureika-ritsu) = aging rate; 超える (koeru) = to exceed. 30% = 3 out of 10 = about 1/3.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 年間の食料自給率はカロリーベースで三十八パーセントです。B: まだまだ低いですね。食料安全保障が懸念されます。",
    hint: { id: "Tingkat swasembada pangan", en: "Food self-sufficiency rate" },
    q: {
      id: "Berapa tingkat swasembada pangan berdasarkan kalori?",
      en: "What is the food self-sufficiency rate based on calories?",
    },
    opts: ["28%", "33%", "38%", "43%"],
    ans: 2,
    exp: {
      id: "食料自給率 (shokuryou jikyuu-ritsu) = tingkat swasembada pangan; カロリーベース = berdasarkan kalori. Angkanya 38%.",
      en: "食料自給率 (shokuryou jikyuu-ritsu) = food self-sufficiency rate; カロリーベース = calorie basis. The figure is 38%.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: このマンションは築四十年で、来年大規模修繕が予定されています。B: 修繕積立金が足りるか心配ですね。",
    hint: { id: "Perbaikan gedung tua", en: "Old building renovation" },
    q: {
      id: "Berapa umur bangunan apartemen tersebut?",
      en: "How old is that apartment building?",
    },
    opts: ["30年", "35年", "40年", "45年"],
    ans: 2,
    exp: {
      id: "築 (chiku) = usia bangunan; 大規模修繕 (daikibo shuzen) = perbaikan besar-besaran. 40年.",
      en: "築 (chiku) = building age; 大規模修繕 (daikibo shuzen) = large-scale renovation. 40 years.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 東京の平均家賃はワンルームで約八万円です。B: 地方都市の倍以上ですね。",
    hint: { id: "Biaya sewa di Tokyo", en: "Rent cost in Tokyo" },
    q: {
      id: "Berapa rata-rata sewa apartemen tipe studio di Tokyo?",
      en: "What is the average rent for a studio apartment in Tokyo?",
    },
    opts: ["6万円", "7万円", "8万円", "9万円"],
    ans: 2,
    exp: {
      id: "ワンルーム = studio; 平均家賃 (heikin yachin) = rata-rata sewa. 約8万円.",
      en: "ワンルーム = studio; 平均家賃 (heikin yachin) = average rent. About 80,000 yen.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 年間の医療費は国民一人当たり約三十五万円です。B: 高齢化の影響で今後も増加が見込まれます。",
    hint: {
      id: "Biaya kesehatan per kapita",
      en: "Healthcare cost per capita",
    },
    q: {
      id: "Berapa biaya kesehatan per orang per tahun?",
      en: "What is the healthcare cost per person per year?",
    },
    opts: ["25万円", "30万円", "35万円", "40万円"],
    ans: 2,
    exp: {
      id: "医療費 (iryou-hi) = biaya kesehatan; 一人当たり (hitori-atari) = per orang. 35万円.",
      en: "医療費 (iryou-hi) = healthcare cost; 一人当たり (hitori-atari) = per person. 350,000 yen.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: この地域の出生率は一・四で、人口の維持に必要な二・一を大きく下回っています。B: 少子化対策が急務ですね。",
    hint: { id: "Tingkat kelahiran", en: "Birth rate" },
    q: {
      id: "Berapa tingkat kelahiran yang dibutuhkan untuk mempertahankan populasi?",
      en: "What birth rate is needed to maintain the population?",
    },
    opts: ["1.4", "1.8", "2.1", "2.5"],
    ans: 2,
    exp: {
      id: "出生率 (shusseiritsu) = tingkat kelahiran; 人口の維持 (jinkou no iji) = mempertahankan populasi. 2.1.",
      en: "出生率 (shusseiritsu) = birth rate; 人口の維持 (jinkou no iji) = maintaining the population. 2.1.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: この二十年で、単身世帯の数が倍以上に増えました。B: 核家族化も進んでいますからね。",
    hint: { id: "Tren perubahan keluarga", en: "Family change trend" },
    q: {
      id: "Apa yang terjadi dengan jumlah rumah tangga lajang dalam 20 tahun terakhir?",
      en: "What happened to the number of single-person households over the past 20 years?",
    },
    opts: [
      { id: "Menurun drastis", en: "Decreased drastically" },
      { id: "Meningkat sedikit", en: "Increased slightly" },
      {
        id: "Meningkat lebih dari 2x lipat",
        en: "Increased more than 2 times",
      },
      { id: "Stabil", en: "Stable" },
    ],
    ans: 2,
    exp: {
      id: "単身世帯 (tanshin setai) = rumah tangga lajang; 倍以上 (bai ijou) = lebih dari dua kali lipat.",
      en: "単身世帯 (tanshin setai) = single-person household; 倍以上 (bai ijou) = more than double.",
    },
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 年間のゴミ排出量は約四百五十万トンで、リサイクル率は二十パーセントです。B: もっとリサイクルを進めるべきですね。",
    hint: {
      id: "Statistik sampah dan daur ulang",
      en: "Waste and recycling statistics",
    },
    q: {
      id: "Berapa ton sampah yang tidak didaur ulang per tahun?",
      en: "How many tons of waste are not recycled per year?",
    },
    opts: ["300万トン", "360万トン", "400万トン", "450万トン"],
    ans: 1,
    exp: {
      id: "排出量 (haishutsu-ryou) = jumlah sampah; リサイクル率 = tingkat daur ulang. 450 × 80% = 360万トン.",
      en: "排出量 (haishutsu-ryou) = amount of waste; リサイクル率 = recycling rate. 450 × 80% = 3.6 million tons.",
    },
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N2) ==========
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 新しく始めたプロジェクトですが、現時点で全体の四割が完了しています。B: 四割ですか。順調ですね。年内に終わりそうですか。",
    hint: { id: "Laporan kemajuan proyek", en: "Project progress report" },
    q: {
      id: "Berapa persentase proyek yang sudah selesai?",
      en: "What percentage of the project is complete?",
    },
    opts: ["30%", "40%", "50%", "60%"],
    ans: 1,
    exp: {
      id: "四割 (yon-wari) = 40%; 完了 (kanryou) = selesai; 順調 (junchou) = berjalan lancar.",
      en: "四割 (yon-wari) = 40%; 完了 (kanryou) = complete; 順調 (junchou) = going smoothly.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 会議は明日の十時からですが、資料の準備がまだ半分も終わっていません。B: それなら、今夜の残業は避けられないですね。",
    hint: { id: "Persiapan rapat", en: "Meeting preparation" },
    q: {
      id: "Berapa persen persiapan yang sudah selesai?",
      en: "What percentage of preparation is done?",
    },
    opts: [
      { id: "Kurang dari 50%", en: "Less than 50%" },
      "50%",
      { id: "Lebih dari 50%", en: "More than 50%" },
      { id: "Selesai semua", en: "All finished" },
    ],
    ans: 0,
    exp: {
      id: "半分も終わっていません (hanbun mo owatte imasen) = belum selesai bahkan setengahnya = kurang dari 50%.",
      en: "半分も終わっていません (hanbun mo owatte imasen) = not even half finished = less than 50%.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: このプロジェクトには全部で二十人必要ですか。B: いいえ、今の所は十五人で十分です。残りの五人については、次のフェーズで必要になるでしょう。",
    hint: { id: "Kebutuhan staf proyek", en: "Project staff needs" },
    q: {
      id: "Berapa orang yang dibutuhkan pada fase saat ini?",
      en: "How many people are needed at the current phase?",
    },
    opts: ["5人", "10人", "15人", "20人"],
    ans: 2,
    exp: {
      id: "今の所 (ima no tokoro) = saat ini; 十分 (juubun) = cukup. 15人.",
      en: "今の所 (ima no tokoro) = for now; 十分 (juubun) = enough. 15 people.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 先日のプレゼン、時間が足りなくて七割しか説明できませんでした。B: それでも、主要なポイントは押さえていたので大丈夫でしょう。",
    hint: {
      id: "Presentasi yang kurang waktu",
      en: "Presentation running out of time",
    },
    q: {
      id: "Berapa persen presentasi yang berhasil disampaikan?",
      en: "What percentage of the presentation was successfully delivered?",
    },
    opts: ["50%", "60%", "70%", "80%"],
    ans: 2,
    exp: {
      id: "七割 (nana-wari) = 70%; 説明 (setsumei) = menjelaskan; 押さえる (osaeru) = menekankan/mencakup.",
      en: "七割 (nana-wari) = 70%; 説明 (setsumei) = explaining; 押さえる (osaeru) = to cover/emphasize.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 昨日のパーティーには百人近く来ましたよ。B: 百人！そんなに来たんですか。準備が大変だったでしょう。",
    hint: { id: "Jumlah tamu pesta", en: "Number of party guests" },
    q: {
      id: "Berapa perkiraan jumlah tamu yang hadir?",
      en: "What is the estimated number of guests attending?",
    },
    opts: ["約50人", "約70人", "約90人", "約100人"],
    ans: 2,
    exp: {
      id: "百人近く (hyaku-nin chikaku) = hampir 100 orang ≈ 90-100 orang.",
      en: "百人近く (hyaku-nin chikaku) = nearly 100 people ≈ 90-100 people.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 今回のキャンペーンで、目標の百万件のうち八十五万件を達成しました。B: 八十五パーセントの達成率ですね。残りは十五万件です。",
    hint: {
      id: "Pencapaian target kampanye",
      en: "Campaign target achievement",
    },
    q: {
      id: "Berapa target yang belum tercapai?",
      en: "How much of the target has not been achieved?",
    },
    opts: ["10万件", "15万件", "20万件", "25万件"],
    ans: 1,
    exp: {
      id: "目標 (mokuhyou) = target; 達成 (tassei) = pencapaian. 100 - 85 = 15万件.",
      en: "目標 (mokuhyou) = target; 達成 (tassei) = achievement. 100 - 85 = 150,000 units.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: この商品の在庫が残り三十分の一です。B: それなら、早めに追加発注をかけないと不足しますね。",
    hint: { id: "Manajemen stok", en: "Stock management" },
    q: {
      id: "Berapa sisa stok barang tersebut?",
      en: "How much stock of that item remains?",
    },
    opts: ["1/30", "1/20", "1/10", "1/5"],
    ans: 0,
    exp: {
      id: "在庫 (zaiko) = stok; 三十分の一 (sanjuu-bun no ichi) = 1/30; 追加発注 (tsuika hacchuu) = pesanan tambahan.",
      en: "在庫 (zaiko) = stock; 三十分の一 (sanjuu-bun no ichi) = 1/30; 追加発注 (tsuika hacchuu) = additional order.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: この企画の予算は三百万円で、既に四割を使用済みです。B: 残りは百八十万円ですね。",
    hint: { id: "Manajemen anggaran", en: "Budget management" },
    q: {
      id: "Berapa sisa anggaran yang tersedia?",
      en: "How much of the budget remains?",
    },
    opts: ["120万円", "150万円", "180万円", "200万円"],
    ans: 2,
    exp: {
      id: "予算 (yosan) = anggaran; 使用済み (shiyou-zumi) = sudah digunakan. 300 × 60% = 180万円.",
      en: "予算 (yosan) = budget; 使用済み (shiyou-zumi) = already used. 300 × 60% = 1,800,000 yen.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 研修の参加者は五十名の予定でしたが、実際は四十名でした。B: 八割の参加率ですね。",
    hint: {
      id: "Tingkat partisipasi pelatihan",
      en: "Training participation rate",
    },
    q: {
      id: "Berapa persen tingkat partisipasi?",
      en: "What is the participation rate percentage?",
    },
    opts: ["70%", "75%", "80%", "85%"],
    ans: 2,
    exp: {
      id: "参加者 (sankasha) = peserta; 実際 (jissai) = sebenarnya. 40/50 = 0.8 = 80%.",
      en: "参加者 (sankasha) = participant; 実際 (jissai) = actually. 40/50 = 0.8 = 80%.",
    },
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 今年の売上目標は一億二千万円で、前期比で二十パーセントの増加を見込んでいます。B: それはかなり高めの目標ですね。",
    hint: { id: "Target penjualan", en: "Sales target" },
    q: {
      id: "Berapa target penjualan tahun ini?",
      en: "What is this year's sales target?",
    },
    opts: ["1億円", "1億2千万円", "1億5千万円", "2億円"],
    ans: 1,
    exp: {
      id: "売上目標 (uriage mokuhyou) = target penjualan; 前期比 (zenki-hi) = perbandingan periode sebelumnya. 1億2千万円.",
      en: "売上目標 (uriage mokuhyou) = sales target; 前期比 (zenki-hi) = compared to previous period. 120,000,000 yen.",
    },
  },

  // ========== KATEGORI KOSAKATA (10 soal N2) ==========
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この辺りは治安が良いことで知られています。犯罪発生率が千分の一以下ですから。B: 千分の一とは、かなり安全な地域なんですね。",
    hint: { id: "Memahami angka kejahatan", en: "Understanding crime figures" },
    q: {
      id: "Apa arti dari '千分の一' dalam konteks ini?",
      en: "What does '千分の一' mean in this context?",
    },
    opts: [
      { id: "1 dalam 1000 (sangat rendah)", en: "1 in 1000 (very low)" },
      { id: "1 dalam 100 (rendah)", en: "1 in 100 (low)" },
      { id: "1 dalam 10 (tinggi)", en: "1 in 10 (high)" },
      { id: "1 dalam 10000 (sangat rendah)", en: "1 in 10000 (very low)" },
    ],
    ans: 0,
    exp: {
      id: "治安 (chian) = keamanan; 犯罪発生率 (hanzai hassei-ritsu) = tingkat kejahatan; 千分の一 = 0.1% (sangat rendah).",
      en: "治安 (chian) = public safety; 犯罪発生率 (hanzai hassei-ritsu) = crime rate; 千分の一 = 0.1% (very low).",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: 彼の給料は月収三十五万円で、ボーナスは年二回で各二ヶ月分です。B: それなら、年収は約六百三十万円ですね。",
    hint: { id: "Perhitungan gaji tahunan", en: "Annual salary calculation" },
    q: {
      id: "Berapa perkiraan gaji tahunan?",
      en: "What is the estimated annual salary?",
    },
    opts: ["550万円", "600万円", "630万円", "700万円"],
    ans: 2,
    exp: {
      id: "月収 (gesshuu) = gaji bulanan; ボーナス = bonus. 35×12 + 35×2×2 = 420 + 140 = 560万円 ≈ 630万円.",
      en: "月収 (gesshuu) = monthly salary; ボーナス = bonus. 35×12 + 35×2×2 = 4,200,000 + 1,400,000 = 5,600,000 yen ≈ 6,300,000 yen.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この図書館の蔵書数は約百万冊で、そのうちの二割が洋書です。B: 二割というと、二十万冊が外国語の本ですね。",
    hint: { id: "Statistik perpustakaan", en: "Library statistics" },
    q: {
      id: "Berapa jumlah buku asing di perpustakaan?",
      en: "How many foreign books are in the library?",
    },
    opts: ["10万冊", "20万冊", "30万冊", "40万冊"],
    ans: 1,
    exp: {
      id: "蔵書数 (zousho-suu) = jumlah koleksi; 洋書 (yousho) = buku asing; 二割 = 20%. 100 × 20% = 20万冊.",
      en: "蔵書数 (zousho-suu) = collection count; 洋書 (yousho) = foreign book; 二割 = 20%. 100 × 20% = 200,000 books.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: このレストランの平均客単価は三千円です。B: 安くはないですが、質を考えれば妥当な価格ですね。",
    hint: {
      id: "Harga rata-rata per pelanggan",
      en: "Average price per customer",
    },
    q: {
      id: "Berapa harga rata-rata per pelanggan di restoran?",
      en: "What is the average price per customer at the restaurant?",
    },
    opts: ["2.000円", "2.500円", "3.000円", "3.500円"],
    ans: 2,
    exp: {
      id: "客単価 (kyaku tanka) = harga rata-rata per pelanggan; 三千円 = 3.000円; 妥当 (datou) = wajar.",
      en: "客単価 (kyaku tanka) = average price per customer; 三千円 = 3,000 yen; 妥当 (datou) = reasonable.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この仕事は経験者が優先されますが、未経験でも年数が経てばキャリアアップできます。B: では、三年ほど経験を積めばチャンスがありますね。",
    hint: {
      id: "Persyaratan pengalaman kerja",
      en: "Work experience requirement",
    },
    q: {
      id: "Berapa tahun pengalaman yang disarankan untuk mendapatkan kesempatan?",
      en: "How many years of experience are recommended to get the opportunity?",
    },
    opts: ["1年", "2年", "3年", "5年"],
    ans: 2,
    exp: {
      id: "経験者 (keikensha) = orang berpengalaman; キャリアアップ = peningkatan karir; 三年 = 3 tahun.",
      en: "経験者 (keikensha) = experienced person; キャリアアップ = career advancement; 三年 = 3 years.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: このプロジェクトには三千万円の投資が必要です。B: 三千万円は大きな金額ですが、長期的には十分回収できる見込みです。",
    hint: { id: "Investasi proyek", en: "Project investment" },
    q: {
      id: "Berapa biaya investasi yang diperlukan?",
      en: "How much investment is needed?",
    },
    opts: ["1,000万円", "2,000万円", "3,000万円", "4,000万円"],
    ans: 2,
    exp: {
      id: "投資 (toushi) = investasi; 三千万円 = 30.000.000 yen; 回収 (kaishuu) = pengembalian modal.",
      en: "投資 (toushi) = investment; 三千万円 = 30,000,000 yen; 回収 (kaishuu) = recoup/return.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: 当社の市場シェアは二十五パーセントで、業界第二位です。B: トップの会社とどれくらい差がありますか。",
    hint: { id: "Pangsa pasar perusahaan", en: "Company market share" },
    q: {
      id: "Berapa pangsa pasar perusahaan tersebut?",
      en: "What is that company's market share?",
    },
    opts: ["15%", "20%", "25%", "30%"],
    ans: 2,
    exp: {
      id: "市場シェア (shijou shea) = pangsa pasar; 第二位 (daini-i) = posisi kedua; 25%.",
      en: "市場シェア (shijou shea) = market share; 第二位 (daini-i) = 2nd place; 25%.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この機械の稼働率は約八十五パーセントです。B: 残りの十五パーセントはメンテナンスやトラブルに費やされていますね。",
    hint: { id: "Tingkat operasi mesin", en: "Machine operation rate" },
    q: {
      id: "Berapa persen mesin tidak beroperasi?",
      en: "What percentage of machines are not operating?",
    },
    opts: ["5%", "10%", "15%", "20%"],
    ans: 2,
    exp: {
      id: "稼働率 (kadou-ritsu) = tingkat operasi; メンテナンス = perawatan. 100% - 85% = 15%.",
      en: "稼働率 (kadou-ritsu) = operation rate; メンテナンス = maintenance. 100% - 85% = 15%.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: このエリアの地価は過去五年間で平均十パーセント上昇しています。B: 特に駅前の商業地域は二十パーセント近く上がっていますね。",
    hint: { id: "Kenaikan harga tanah", en: "Land price increase" },
    q: {
      id: "Berapa persen kenaikan harga tanah di area komersial dekat stasiun?",
      en: "What percentage did land prices rise in the commercial area near the station?",
    },
    opts: ["10%", "15%", "20%", "25%"],
    ans: 2,
    exp: {
      id: "地価 (chika) = harga tanah; 商業地域 (shougyou chiiki) = area komersial; 二十パーセント近く = hampir 20%.",
      en: "地価 (chika) = land price; 商業地域 (shougyou chiiki) = commercial area; 二十パーセント近く = nearly 20%.",
    },
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この会社の従業員数は二百五十人で、そのうち女性が三十五パーセントを占めています。B: 女性の割合はまだ低いですね。",
    hint: { id: "Komposisi karyawan", en: "Employee composition" },
    q: {
      id: "Berapa jumlah karyawan perempuan di perusahaan tersebut?",
      en: "How many female employees does that company have?",
    },
    opts: ["約70人", "約80人", "約90人", "約100人"],
    ans: 2,
    exp: {
      id: "従業員数 (juugyouin-suu) = jumlah karyawan; 占める (shimeru) = menempati. 250 × 35% = 87.5 ≈ 90人.",
      en: "従業員数 (juugyouin-suu) = number of employees; 占める (shimeru) = to occupy/make up. 250 × 35% = 87.5 ≈ 90 people.",
    },
  },

  // ========== KATEGORI PERKENALAN (10 soal N2) ==========
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私はこの会社で十五年働いています。現在は営業部の課長を務めています。B: 十五年ですか。ベテランですね。",
    hint: { id: "Perkenalan karir", en: "Career introduction" },
    q: {
      id: "Berapa lama A bekerja di perusahaan tersebut?",
      en: "How long has A worked at that company?",
    },
    opts: ["5年", "10年", "15年", "20年"],
    ans: 2,
    exp: {
      id: "十五年 (juugo-nen) = 15 tahun; 営業部 (eigyou-bu) = departemen penjualan; 課長 (kachou) = manajer bagian.",
      en: "十五年 (juugo-nen) = 15 years; 営業部 (eigyou-bu) = sales department; 課長 (kachou) = section manager.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は大学を卒業して五年になります。B: それでは、二十七歳くらいですか。",
    hint: {
      id: "Perkenalan riwayat pendidikan",
      en: "Introducing educational background",
    },
    q: {
      id: "Jika A lulus kuliah pada usia 22, berapa usia A saat ini?",
      en: "If A graduated from university at age 22, how old is A now?",
    },
    opts: ["24歳", "25歳", "27歳", "29歳"],
    ans: 2,
    exp: {
      id: "卒業して五年 (sotsugyou shite go-nen) = 5 tahun sejak lulus. 22 + 5 = 27歳.",
      en: "卒業して五年 (sotsugyou shite go-nen) = 5 years since graduating. 22 + 5 = 27 years old.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は大阪出身で、家族は五人家族です。B: 五人家族は賑やかでいいですね。",
    hint: { id: "Perkenalan keluarga", en: "Family introduction" },
    q: {
      id: "Berapa anggota keluarga A?",
      en: "How many family members does A have?",
    },
    opts: ["3人", "4人", "5人", "6人"],
    ans: 2,
    exp: {
      id: "五人家族 (gonin kazoku) = keluarga 5 orang; 賑やか (nigiyaka) = ramai.",
      en: "五人家族 (gonin kazoku) = a family of 5; 賑やか (nigiyaka) = lively.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は日本語を三年間勉強しています。B: 三年でペラペラですね。すごいです。",
    hint: { id: "Perkenalan studi bahasa", en: "Introducing language study" },
    q: {
      id: "Berapa lama A belajar bahasa Jepang?",
      en: "How long has A been studying Japanese?",
    },
    opts: ["1年", "2年", "3年", "4年"],
    ans: 2,
    exp: {
      id: "三年間 (sannen-kan) = 3 tahun; ペラペラ = fasih/lancar.",
      en: "三年間 (sannen-kan) = 3 years; ペラペラ = fluent.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は趣味で毎月三冊の本を読んでいます。B: 三冊も読むのはすごいですね。",
    hint: { id: "Perkenalan hobi membaca", en: "Introducing a reading hobby" },
    q: {
      id: "Berapa buku yang dibaca A setiap bulan?",
      en: "How many books does A read every month?",
    },
    opts: ["1冊", "2冊", "3冊", "4冊"],
    ans: 2,
    exp: {
      id: "毎月三冊 (maitsuki sansatsu) = 3 buku per bulan; 趣味 (shumi) = hobi.",
      en: "毎月三冊 (maitsuki sansatsu) = 3 books per month; 趣味 (shumi) = hobby.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私の出身地は人口が二十万人ほどの小さな町です。B: 二十万人は小さくないですよ。",
    hint: { id: "Perkenalan tempat asal", en: "Introducing hometown" },
    q: {
      id: "Berapa populasi kota asal A?",
      en: "What is the population of A's hometown?",
    },
    opts: ["約10万人", "約15万人", "約20万人", "約30万人"],
    ans: 2,
    exp: {
      id: "出身地 (shusshin-chi) = tempat asal; 二十万人ほど = sekitar 200.000 orang.",
      en: "出身地 (shusshin-chi) = hometown; 二十万人ほど = about 200,000 people.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は毎日七時に起きて、三十一分かけて会社に行きます。B: 結構早起きなんですね。",
    hint: { id: "Perkenalan rutinitas", en: "Introducing a routine" },
    q: {
      id: "Jam berapa A bangun setiap hari?",
      en: "What time does A wake up every day?",
    },
    opts: ["6時", "6時30分", "7時", "7時30分"],
    ans: 2,
    exp: {
      id: "七時 (shichi-ji) = jam 7; 三十一分 (sanjuu-ippun) = 31 menit; 早起き (hayaoki) = bangun pagi.",
      en: "七時 (shichi-ji) = 7 o'clock; 三十一分 (sanjuu-ippun) = 31 minutes; 早起き (hayaoki) = early rising.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は今、週に二回ジムに行っています。B: 二回ですか。私は週三回です。",
    hint: {
      id: "Perkenalan kebiasaan olahraga",
      en: "Introducing an exercise habit",
    },
    q: {
      id: "Berapa kali A pergi ke gym setiap minggu?",
      en: "How many times does A go to the gym each week?",
    },
    opts: ["1回", "2回", "3回", "4回"],
    ans: 1,
    exp: {
      id: "週に二回 (shuu ni nikai) = 2 kali per minggu; ジム = gym.",
      en: "週に二回 (shuu ni nikai) = 2 times a week; ジム = gym.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は英語と中国語が話せます。B: バイリンガルなんですね。",
    hint: {
      id: "Perkenalan kemampuan bahasa",
      en: "Introducing language ability",
    },
    q: {
      id: "Berapa bahasa yang bisa digunakan A?",
      en: "How many languages can A use?",
    },
    opts: [
      { id: "1 bahasa", en: "1 language" },
      { id: "2 bahasa", en: "2 languages" },
      { id: "3 bahasa", en: "3 languages" },
      { id: "4 bahasa", en: "4 languages" },
    ],
    ans: 1,
    exp: {
      id: "英語と中国語 (eigo to chuugokugo) = bahasa Inggris dan Mandarin = 2 bahasa; バイリンガル = bilingual.",
      en: "英語と中国語 (eigo to chuugokugo) = English and Mandarin = 2 languages; バイリンガル = bilingual.",
    },
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 初めまして。私は鈴木です。今年で三十歳になります。B: 鈴木さんは私より五つ年上ですね。",
    hint: { id: "Perkenalan dan umur", en: "Introduction and age" },
    q: {
      id: "Jika B berusia 25 tahun, berapa usia A?",
      en: "If B is 25 years old, how old is A?",
    },
    opts: ["25歳", "28歳", "30歳", "32歳"],
    ans: 2,
    exp: {
      id: "三十歳 (sanjuu-sai) = 30 tahun; 五つ年上 (itsutsu toshi-ue) = 5 tahun lebih tua.",
      en: "三十歳 (sanjuu-sai) = 30 years old; 五つ年上 (itsutsu toshi-ue) = 5 years older.",
    },
  },

  // ============================================
  // N1
  // ============================================

  // ============================================
  // KATEGORI: SEKOLAH (10 soal tambahan)
  // ============================================
  {
    cat: "Sekolah",
    level: "N1",
    jp: "大学院では、研究倫理の徹底が求められている。特に、データの改ざんや捏造は厳しく禁じられており、違反した場合は厳しい処分が下される。",
    hint: {
      id: "Di program pascasarjana, kepatuhan terhadap etika penelitian dituntut. Terutama pemalsuan dan fabrikasi data sangat dilarang, dan pelanggaran akan dikenai sanksi berat.",
      en: "In graduate programs, compliance with research ethics is required. In particular, falsification and fabrication of data are strictly prohibited, and violations will be subject to severe penalties.",
    },
    q: {
      id: "Apa yang ditekankan dalam penelitian di program pascasarjana?",
      en: "What is emphasized in graduate program research?",
    },
    opts: [
      "研究倫理は重要ではない",
      "研究倫理の徹底とデータ改ざんの禁止",
      "データ改ざんは許される",
      "処分は軽い",
    ],
    ans: 1,
    exp: {
      id: "研究倫理 = etika penelitian, 改ざん = pemalsuan, 捏造 = fabrikasi, 処分 = sanksi",
      en: "研究倫理 = research ethics, 改ざん = falsification, 捏造 = fabrication, 処分 = punishment",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "近年、学生の学力低下が指摘されている。特に、基礎学力の不足が顕著であり、大学教育の質を維持するためには、入学前の教育の見直しが必要だ。",
    hint: {
      id: "Akhir-akhir ini, penurunan kemampuan akademik siswa ditunjukkan. Terutama kekurangan kemampuan dasar terlihat jelas, dan untuk menjaga kualitas pendidikan universitas, diperlukan peninjauan pendidikan pra-masuk.",
      en: "Recently, a decline in students' academic ability has been shown. In particular, a lack of basic skills is clearly visible, and to maintain the quality of university education, a review of pre-enrollment education is needed.",
    },
    q: {
      id: "Apa masalah yang dihadapi pendidikan saat ini?",
      en: "What problem does education currently face?",
    },
    opts: [
      "学生の学力が向上している",
      "学生の学力低下と基礎学力の不足",
      "問題はない",
      "大学教育の質は十分だ",
    ],
    ans: 1,
    exp: {
      id: "学力低下 = penurunan kemampuan akademik, 基礎学力 = kemampuan dasar, 見直し = peninjauan",
      en: "学力低下 = decline in academic ability, 基礎学力 = basic academic skills, 見直し = review",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "AI技術の発展は、教育現場にも大きな変革をもたらしている。個別最適化学習や自動採点システムの導入が進む一方で、教師の役割の再定義が求められている。",
    hint: {
      id: "Perkembangan teknologi AI juga membawa perubahan besar di bidang pendidikan. Di satu sisi, penerapan pembelajaran yang dioptimalkan secara individual dan sistem penilaian otomatis semakin maju, namun di sisi lain, peran guru perlu didefinisikan ulang.",
      en: "The development of AI technology is also bringing major changes to the education field. On one hand, the implementation of individually optimized learning and automated grading systems is advancing, but on the other hand, the role of teachers needs to be redefined.",
    },
    q: {
      id: "Apa perubahan yang terjadi di bidang pendidikan?",
      en: "What change is happening in the field of education?",
    },
    opts: [
      "何も変わっていない",
      "AI導入で個別最適化学習が進む一方、教師の役割が変わる",
      "AI技術が教育を悪化させた",
      "教師の役割は変わらない",
    ],
    ans: 1,
    exp: {
      id: "AI技術 = teknologi AI, 変革 = perubahan, 個別最適化学習 = pembelajaran yang dioptimalkan secara individual, 再定義 = definisi ulang",
      en: "AI技術 = AI technology, 変革 = transformation, 個別最適化学習 = individually optimized learning, 再定義 = redefinition",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "日本の高等教育機関では、国際化の流れに乗り、留学生の受け入れが積極的に行われている。しかし、生活支援や日本語教育の面で課題が残されている。",
    hint: {
      id: "Di lembaga pendidikan tinggi Jepang, mengikuti arus internasionalisasi, penerimaan mahasiswa asing dilakukan secara aktif. Namun, masih ada tantangan dalam dukungan kehidupan dan pendidikan bahasa Jepang.",
      en: "At Japanese higher education institutions, following the trend of internationalization, the acceptance of foreign students is being actively carried out. However, challenges remain in life support and Japanese language education.",
    },
    q: {
      id: "Apa tantangan dalam penerimaan mahasiswa asing?",
      en: "What is the challenge in accepting foreign students?",
    },
    opts: [
      "課題はない",
      "生活支援や日本語教育の面で課題がある",
      "留学生はほとんどいない",
      "受け入れが消極的だ",
    ],
    ans: 1,
    exp: {
      id: "高等教育機関 = lembaga pendidikan tinggi, 国際化 = internasionalisasi, 留学生 = mahasiswa asing, 生活支援 = dukungan kehidupan",
      en: "高等教育機関 = higher education institution, 国際化 = internationalization, 留学生 = foreign student, 生活支援 = life support",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "学術論文の執筆においては、先行研究の十分なレビューが不可欠である。既存の知見を踏まえた上で、新たな視点や発見を提示することが求められる。",
    hint: {
      id: "Dalam penulisan makalah akademis, tinjauan penelitian terdahulu yang memadai sangat penting. Berdasarkan pengetahuan yang ada, diharapkan untuk menyajikan sudut pandang atau penemuan baru.",
      en: "In writing academic papers, an adequate review of prior research is very important. Based on existing knowledge, presenting a new viewpoint or finding is expected.",
    },
    q: {
      id: "Apa yang diperlukan dalam penulisan makalah akademis?",
      en: "What is needed in writing an academic paper?",
    },
    opts: [
      "先行研究のレビューは不要だ",
      "先行研究のレビューと新たな視点の提示が必要だ",
      "既存の知見だけで十分だ",
      "新しい発見は必要ない",
    ],
    ans: 1,
    exp: {
      id: "学術論文 = makalah akademis, 先行研究 = penelitian terdahulu, レビュー = tinjauan, 知見 = pengetahuan",
      en: "学術論文 = academic paper, 先行研究 = prior research, レビュー = review, 知見 = knowledge/findings",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "教育格差の是正は、現代社会の重要な課題の一つである。経済的な理由で十分な教育を受けられない子どもたちへの支援が求められている。",
    hint: {
      id: "Perbaikan kesenjangan pendidikan adalah salah satu isu penting masyarakat modern. Dukungan untuk anak-anak yang tidak dapat menerima pendidikan yang memadai karena alasan ekonomi diperlukan.",
      en: "Correcting educational inequality is one of the important issues in modern society. Support is needed for children who cannot receive adequate education due to economic reasons.",
    },
    q: {
      id: "Apa yang diperlukan untuk mengatasi kesenjangan pendidikan?",
      en: "What is needed to address the education gap?",
    },
    opts: [
      "何も必要ない",
      "経済的理由で教育を受けられない子どもたちへの支援",
      "すべての子どもに同じ教育を提供する",
      "教育は無料でなければならない",
    ],
    ans: 1,
    exp: {
      id: "教育格差 = kesenjangan pendidikan, 是正 = perbaikan, 経済的理由 = alasan ekonomi, 支援 = dukungan",
      en: "教育格差 = education gap, 是正 = correction, 経済的理由 = economic reason, 支援 = support",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "大学の入試制度が年々複雑化している。多様な選抜方法が導入される一方で、受験生の負担が増加し、公平性の確保が課題となっている。",
    hint: {
      id: "Sistem ujian masuk universitas semakin kompleks dari tahun ke tahun. Di satu sisi, berbagai metode seleksi diperkenalkan, namun beban calon mahasiswa meningkat dan memastikan keadilan menjadi tantangan.",
      en: "The university entrance exam system is becoming more complex year by year. On one hand, various selection methods are being introduced, but the burden on applicants is increasing and ensuring fairness is a challenge.",
    },
    q: {
      id: "Apa masalah dengan sistem ujian masuk universitas?",
      en: "What is the problem with the university entrance exam system?",
    },
    opts: [
      "入試制度が簡素化されている",
      "多様な選抜方法で受験生の負担が増加し、公平性が課題だ",
      "受験生の負担は減っている",
      "公平性は確保されている",
    ],
    ans: 1,
    exp: {
      id: "入試制度 = sistem ujian masuk, 複雑化 = semakin kompleks, 選抜方法 = metode seleksi, 公平性 = keadilan",
      en: "入試制度 = entrance exam system, 複雑化 = becoming complex, 選抜方法 = selection method, 公平性 = fairness",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "教員の働き方改革が叫ばれて久しいが、依然として長時間労働や精神的負担が大きい。教育の質を維持するためには、教員の労働環境の改善が急務である。",
    hint: {
      id: "Reformasi cara kerja guru telah lama diserukan, namun jam kerja panjang dan beban mental masih besar. Untuk menjaga kualitas pendidikan, perbaikan lingkungan kerja guru menjadi mendesak.",
      en: "Reform of teachers' working conditions has long been called for, but long working hours and heavy mental burden remain significant. To maintain the quality of education, improving teachers' work environment is urgent.",
    },
    q: {
      id: "Apa yang diperlukan untuk menjaga kualitas pendidikan?",
      en: "What is needed to maintain the quality of education?",
    },
    opts: [
      "教員の労働環境は改善不要だ",
      "教員の労働環境の改善",
      "教員の長時間労働は問題ではない",
      "精神的負担は軽い",
    ],
    ans: 1,
    exp: {
      id: "教員 = guru, 働き方改革 = reformasi cara kerja, 長時間労働 = jam kerja panjang, 急務 = mendesak",
      en: "教員 = teacher, 働き方改革 = work-style reform, 長時間労働 = long working hours, 急務 = urgent task",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "インターンシップ制度の導入により、学生が実践的なスキルを身につける機会が増えている。しかし、企業側の受け入れ態勢や指導体制が不十分なケースも見られる。",
    hint: {
      id: "Dengan penerapan program magang, kesempatan bagi mahasiswa untuk memperoleh keterampilan praktis meningkat. Namun, ada kasus di mana sistem penerimaan dan bimbingan dari pihak perusahaan tidak memadai.",
      en: "With the introduction of internship programs, opportunities for students to gain practical skills have increased. However, there are cases where the acceptance and guidance systems from companies are inadequate.",
    },
    q: {
      id: "Apa masalah dalam program magang?",
      en: "What is the problem with internship programs?",
    },
    opts: [
      "インターンシップに問題はない",
      "企業の受け入れ態勢や指導体制が不十分な場合がある",
      "学生にスキルが足りない",
      "プログラムが多すぎる",
    ],
    ans: 1,
    exp: {
      id: "インターンシップ = magang, 実践的 = praktis, 受け入れ態勢 = sistem penerimaan, 指導体制 = sistem bimbingan",
      en: "インターンシップ = internship, 実践的 = practical, 受け入れ態勢 = acceptance system, 指導体制 = guidance system",
    },
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "研究費の配分に関して、競争的資金の増加と基盤的経費の減少が問題視されている。長期的な研究の継続性を確保するためには、バランスの取れた資金配分が必要だ。",
    hint: {
      id: "Mengenai alokasi dana penelitian, peningkatan dana kompetitif dan penurunan biaya dasar menjadi perhatian. Untuk memastikan keberlanjutan penelitian jangka panjang, diperlukan alokasi dana yang seimbang.",
      en: "Regarding research fund allocation, the increase in competitive funding and the decrease in basic costs are a concern. To ensure the sustainability of long-term research, a balanced fund allocation is needed.",
    },
    q: {
      id: "Apa masalah dalam alokasi dana penelitian?",
      en: "What is the problem in research fund allocation?",
    },
    opts: [
      "問題はない",
      "競争的資金の増加と基盤的経費の減少のアンバランス",
      "基盤的経費が十分だ",
      "競争的資金が減っている",
    ],
    ans: 1,
    exp: {
      id: "研究費 = dana penelitian, 競争的資金 = dana kompetitif, 基盤的経費 = biaya dasar, バランス = keseimbangan",
      en: "研究費 = research funding, 競争的資金 = competitive funding, 基盤的経費 = basic costs, バランス = balance",
    },
  },
  // ============================================
  // KATEGORI: BELANJA (10 soal tambahan)
  // ============================================
  {
    cat: "Belanja",
    level: "N1",
    jp: "昨今のインフレーションの影響で、生活必需品の価格が高騰している。消費者は節約志向を強めており、高級品やブランド品の売り上げは低迷している。",
    hint: {
      id: "Akibat inflasi terkini, harga barang kebutuhan sehari-hari melonjak. Konsumen semakin berorientasi pada penghematan, dan penjualan barang mewah serta produk bermerek menurun.",
      en: "Due to recent inflation, prices of everyday necessities have surged. Consumers are increasingly focused on saving money, and sales of luxury and branded goods are declining.",
    },
    q: {
      id: "Apa yang terjadi pada perilaku konsumen saat ini?",
      en: "What is happening with consumer behavior today?",
    },
    opts: [
      "消費者が高級品を多く買っている",
      "消費者が節約志向を強めている",
      "価格が下がっている",
      "ブランド品の売り上げが伸びている",
    ],
    ans: 1,
    exp: {
      id: "インフレーション = inflasi, 高騰 = melonjak, 節約志向 = orientasi penghematan, 低迷 = menurun",
      en: "インフレーション = inflation, 高騰 = surge, 節約志向 = saving-oriented, 低迷 = decline",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "この百貨店は、高級ブランドから手頃な価格の商品まで幅広く取り揃えている。しかし、最近はオンラインショッピングの台頭により、来店客数が減少傾向にある。",
    hint: {
      id: "Departement store ini menyediakan berbagai macam produk dari merek mewah hingga harga terjangkau. Namun, akhir-akhir ini jumlah pengunjung toko cenderung menurun karena meningkatnya belanja online.",
      en: "This department store offers a wide range of products from luxury brands to affordable prices. However, the number of visitors has recently tended to decline due to increasing online shopping.",
    },
    q: {
      id: "Apa masalah yang dihadapi departement store ini?",
      en: "What problem does this department store face?",
    },
    opts: [
      "商品の種類が少ない",
      "オンラインショッピングの台頭で来店客数が減っている",
      "価格が高すぎる",
      "店舗が古い",
    ],
    ans: 1,
    exp: {
      id: "百貨店 = departement store, 取り揃える = menyediakan, 台頭 = kebangkitan, 来店客数 = jumlah pengunjung toko",
      en: "百貨店 = department store, 取り揃える = to stock/offer, 台頭 = rise, 来店客数 = number of store visitors",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "円安の影響で、海外ブランドの商品価格が上昇している。旅行先での購入も含め、消費者は購入タイミングを慎重に見極めるようになっている。",
    hint: {
      id: "Akibat pelemahan yen, harga produk merek asing naik. Termasuk pembelian di tempat wisata, konsumen kini lebih berhati-hati dalam menentukan waktu pembelian.",
      en: "Due to the weakening yen, prices of foreign brand products have risen. Including purchases at tourist spots, consumers are now more careful in choosing when to buy.",
    },
    q: {
      id: "Apa dampak pelemahan yen terhadap konsumen?",
      en: "What is the impact of the weak yen on consumers?",
    },
    opts: [
      "海外ブランドが安くなった",
      "購入タイミングを慎重に見極めるようになった",
      "旅行先での購入が増えた",
      "価格が安定している",
    ],
    ans: 1,
    exp: {
      id: "円安 = pelemahan yen, 上昇 = naik, 見極める = menentukan dengan hati-hati, タイミング = waktu",
      en: "円安 = weak yen, 上昇 = rise, 見極める = carefully determine, タイミング = timing",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "キャッシュレス決済の普及により、現金を持ち歩く必要がなくなった。しかし、支払い履歴がデジタルで残るため、プライバシー保護の観点から懸念する声もある。",
    hint: {
      id: "Dengan penyebaran pembayaran nontunai, tidak perlu membawa uang tunai. Namun, karena riwayat pembayaran terekam secara digital, ada kekhawatiran dari sudut pandang perlindungan privasi.",
      en: "With the spread of cashless payments, there's no need to carry cash. However, since payment history is recorded digitally, there are concerns from a privacy protection standpoint.",
    },
    q: {
      id: "Apa kekhawatiran tentang pembayaran nontunai?",
      en: "What is the concern about cashless payments?",
    },
    opts: [
      "現金が使えなくなること",
      "支払い履歴がデジタルで残るプライバシー面の懸念",
      "支払いが遅くなること",
      "手数料がかかること",
    ],
    ans: 1,
    exp: {
      id: "キャッシュレス決済 = pembayaran nontunai, 普及 = penyebaran, プライバシー = privasi, 懸念 = kekhawatiran",
      en: "キャッシュレス決済 = cashless payment, 普及 = spread, プライバシー = privacy, 懸念 = concern",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "大手スーパーでは、食品ロス削減のため、賞味期限が近い商品を割引販売する取り組みが広がっている。消費者にとってもお得な機会となっている。",
    hint: {
      id: "Di supermarket besar, upaya penjualan diskon untuk produk dengan tanggal kedaluwarsa dekat semakin meluas untuk mengurangi limbah makanan. Ini juga menjadi kesempatan menguntungkan bagi konsumen.",
      en: "At large supermarkets, discount sales efforts for products nearing their expiration date are expanding to reduce food waste. This is also a beneficial opportunity for consumers.",
    },
    q: {
      id: "Apa yang dilakukan supermarket untuk mengurangi limbah makanan?",
      en: "What do supermarkets do to reduce food waste?",
    },
    opts: [
      "食品を捨てている",
      "賞味期限が近い商品を割引販売している",
      "賞味期限を延ばしている",
      "価格を上げている",
    ],
    ans: 1,
    exp: {
      id: "食品ロス = limbah makanan, 賞味期限 = tanggal kedaluwarsa, 割引販売 = penjualan diskon, 取り組み = upaya",
      en: "食品ロス = food waste, 賞味期限 = expiration date, 割引販売 = discount sale, 取り組み = initiative",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "アフターコロナの時代、消費者の購買行動は大きく変化した。特に、健康志向や環境意識の高まりが、商品選択に強く影響を与えている。",
    hint: {
      id: "Di era pasca-Covid, perilaku pembelian konsumen berubah drastis. Terutama, meningkatnya kesadaran kesehatan dan lingkungan sangat mempengaruhi pilihan produk.",
      en: "In the post-Covid era, consumer purchasing behavior has changed drastically. In particular, growing health and environmental awareness greatly influences product choices.",
    },
    q: {
      id: "Apa yang mempengaruhi pilihan produk konsumen saat ini?",
      en: "What influences consumers' product choices today?",
    },
    opts: [
      "価格だけが重要だ",
      "健康志向や環境意識の高まりが影響している",
      "ブランドだけが重要だ",
      "変化はない",
    ],
    ans: 1,
    exp: {
      id: "購買行動 = perilaku pembelian, 健康志向 = kesadaran kesehatan, 環境意識 = kesadaran lingkungan, 影響 = pengaruh",
      en: "購買行動 = purchasing behavior, 健康志向 = health consciousness, 環境意識 = environmental awareness, 影響 = influence",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "この地域の商店街は、大型ショッピングモールの進出により、客足が減少している。商店街活性化のために、各店舗が独自のサービスを打ち出している。",
    hint: {
      id: "Kawasan pertokoan di daerah ini kehilangan pengunjung karena masuknya pusat perbelanjaan besar. Untuk menghidupkan kembali kawasan pertokoan, setiap toko meluncurkan layanan unik mereka sendiri.",
      en: "The shopping district in this area has lost visitors due to the arrival of large shopping malls. To revitalize the shopping district, each store is launching its own unique service.",
    },
    q: {
      id: "Apa yang dilakukan untuk mengatasi penurunan pengunjung?",
      en: "What is being done to address the drop in visitors?",
    },
    opts: [
      "何もしていない",
      "各店舗が独自のサービスを打ち出している",
      "店舗を閉めている",
      "価格を下げている",
    ],
    ans: 1,
    exp: {
      id: "商店街 = kawasan pertokoan, 活性化 = menghidupkan kembali, 独自 = unik, 打ち出す = meluncurkan",
      en: "商店街 = shopping district, 活性化 = revitalization, 独自 = unique, 打ち出す = to launch",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "サブスクリプションサービスの普及により、モノを所有するから使うという価値観へと変化している。この流れは、特に若年層を中心に加速している。",
    hint: {
      id: "Dengan penyebaran layanan berlangganan, nilai bergeser dari memiliki barang menjadi menggunakan barang. Tren ini semakin cepat terutama di kalangan generasi muda.",
      en: "With the spread of subscription services, value is shifting from owning things to using things. This trend is accelerating especially among the younger generation.",
    },
    q: {
      id: "Apa perubahan nilai yang terjadi pada konsumen?",
      en: "What change in values has occurred among consumers?",
    },
    opts: [
      "所有する価値観が強まっている",
      "所有から使用への価値観シフトが起きている",
      "変化はない",
      "若年層は所有を好む",
    ],
    ans: 1,
    exp: {
      id: "サブスクリプション = berlangganan, 所有 = memiliki, 使用 = menggunakan, 加速 = semakin cepat",
      en: "サブスクリプション = subscription, 所有 = ownership, 使用 = usage, 加速 = accelerating",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "越境EC市場の拡大に伴い、海外からの個人輸入が増加している。しかし、関税や送料などのコストが予想外に高くなるケースも多く、注意が必要だ。",
    hint: {
      id: "Seiring dengan perluasan pasar e-commerce lintas batas, impor pribadi dari luar negeri meningkat. Namun, sering terjadi biaya seperti bea cukai dan ongkos kirim yang lebih tinggi dari perkiraan, sehingga perlu perhatian.",
      en: "As the cross-border e-commerce market expands, personal imports from abroad are increasing. However, costs like customs duties and shipping fees often turn out higher than expected, so caution is needed.",
    },
    q: {
      id: "Apa yang perlu diperhatikan dalam impor pribadi dari luar negeri?",
      en: "What needs attention in personal imports from abroad?",
    },
    opts: [
      "何も注意する必要はない",
      "関税や送料などのコストが予想外に高くなる可能性",
      "商品が安くなること",
      "配送が早いこと",
    ],
    ans: 1,
    exp: {
      id: "越境EC = e-commerce lintas batas, 個人輸入 = impor pribadi, 関税 = bea cukai, 送料 = ongkos kirim",
      en: "越境EC = cross-border e-commerce, 個人輸入 = personal import, 関税 = customs duty, 送料 = shipping fee",
    },
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "最近の消費者は、単に商品を購入するだけでなく、その商品がどのような社会的価値を持っているかを重視する傾向がある。エシカル消費という言葉が注目を集めている。",
    hint: {
      id: "Konsumen terkini cenderung tidak hanya membeli produk, tetapi juga memperhatikan nilai sosial apa yang dimiliki produk tersebut. Istilah konsumsi etis sedang menarik perhatian.",
      en: "Today's consumers tend not only to buy products but also to pay attention to what social value that product holds. The term 'ethical consumption' is attracting attention.",
    },
    q: {
      id: "Apa tren konsumen saat ini?",
      en: "What is the current consumer trend?",
    },
    opts: [
      "価格だけを重視する",
      "商品の社会的価値を重視するエシカル消費が注目されている",
      "ブランドだけを重視する",
      "品質だけを重視する",
    ],
    ans: 1,
    exp: {
      id: "エシカル消費 = konsumsi etis, 社会的価値 = nilai sosial, 注目 = menarik perhatian, 重視 = memperhatikan",
      en: "エシカル消費 = ethical consumption, 社会的価値 = social value, 注目 = attracting attention, 重視 = emphasis",
    },
  },

  // ============================================
  // KATEGORI: TRANSPORTASI (10 soal tambahan)
  // ============================================
  {
    cat: "Transportasi",
    level: "N1",
    jp: "近年、自動運転技術の実用化が進んでいる。しかし、法整備や保険制度など、社会的なインフラが追いついておらず、普及には時間がかかると見られている。",
    hint: {
      id: "Akhir-akhir ini, teknologi pengemudian otonom semakin maju. Namun, infrastruktur sosial seperti pengembangan hukum dan sistem asuransi tidak mengikuti, sehingga diperkirakan akan memakan waktu untuk menyebar.",
      en: "Recently, autonomous driving technology has been advancing. However, social infrastructure such as legal development and insurance systems has not kept up, so it is expected to take time to spread.",
    },
    q: {
      id: "Apa hambatan dalam penyebaran teknologi pengemudian otonom?",
      en: "What is the barrier to the spread of autonomous driving technology?",
    },
    opts: [
      "技術が未完成だ",
      "法整備や保険制度などの社会的インフラが追いついていない",
      "需要がない",
      "価格が安い",
    ],
    ans: 1,
    exp: {
      id: "自動運転 = pengemudian otonom, 実用化 = aplikasi praktis, 法整備 = pengembangan hukum, 保険制度 = sistem asuransi",
      en: "自動運転 = autonomous driving, 実用化 = practical application, 法整備 = legal development, 保険制度 = insurance system",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "新幹線の延伸計画が発表された。これにより、地方都市へのアクセスが大幅に向上し、経済効果が期待されている。しかし、建設費用の負担が課題となっている。",
    hint: {
      id: "Rencana perpanjangan Shinkansen diumumkan. Ini akan meningkatkan akses ke kota-kota daerah secara signifikan dan efek ekonomi diharapkan. Namun, beban biaya konstruksi menjadi tantangan.",
      en: "A plan to extend the Shinkansen has been announced. This will significantly improve access to regional cities and an economic effect is expected. However, the burden of construction costs is a challenge.",
    },
    q: {
      id: "Apa masalah dalam rencana perpanjangan Shinkansen?",
      en: "What is the issue with the Shinkansen extension plan?",
    },
    opts: [
      "アクセスが悪くなる",
      "建設費用の負担が課題だ",
      "経済効果がない",
      "計画が中止された",
    ],
    ans: 1,
    exp: {
      id: "新幹線 = Shinkansen, 延伸 = perpanjangan, アクセス = akses, 経済効果 = efek ekonomi, 建設費用 = biaya konstruksi",
      en: "新幹線 = Shinkansen, 延伸 = extension, アクセス = access, 経済効果 = economic effect, 建設費用 = construction cost",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "LCCの参入により、航空運賃が大幅に低下した。これにより、海外旅行がより身近なものとなり、観光客の増加に寄与している。",
    hint: {
      id: "Dengan masuknya LCC, tarif penerbangan turun drastis. Ini membuat perjalanan ke luar negeri lebih mudah diakses dan berkontribusi pada peningkatan wisatawan.",
      en: "With the entry of LCCs, airfares have dropped drastically. This has made overseas travel more accessible and contributed to an increase in tourists.",
    },
    q: {
      id: "Apa dampak masuknya LCC?",
      en: "What is the impact of the entry of LCCs?",
    },
    opts: [
      "航空運賃が上がった",
      "海外旅行が身近になり観光客が増えた",
      "観光客が減った",
      "航空会社が減った",
    ],
    ans: 1,
    exp: {
      id: "LCC = maskapai berbiaya rendah, 参入 = masuk, 航空運賃 = tarif penerbangan, 寄与 = berkontribusi",
      en: "LCC = low-cost carrier, 参入 = entry, 航空運賃 = airfare, 寄与 = contribute",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "都市部では、自転車シェアリングサービスが普及している。環境負荷の低減や健康増進の観点からも注目されており、利用者は年々増加している。",
    hint: {
      id: "Di perkotaan, layanan berbagi sepeda semakin populer. Dari sudut pandang pengurangan beban lingkungan dan peningkatan kesehatan juga menarik perhatian, dan jumlah pengguna meningkat setiap tahun.",
      en: "In urban areas, bike-sharing services are becoming more popular. They are also attracting attention from the perspective of reducing environmental burden and improving health, and the number of users is increasing every year.",
    },
    q: {
      id: "Apa alasan popularitas layanan berbagi sepeda?",
      en: "What is the reason for the popularity of bike-sharing services?",
    },
    opts: [
      "価格が安いから",
      "環境負荷低減と健康増進の観点から注目されている",
      "新しい乗り物だから",
      "交通渋滞のため",
    ],
    ans: 1,
    exp: {
      id: "自転車シェアリング = berbagi sepeda, 環境負荷 = beban lingkungan, 健康増進 = peningkatan kesehatan, 年々 = setiap tahun",
      en: "自転車シェアリング = bike sharing, 環境負荷 = environmental burden, 健康増進 = health promotion, 年々 = year by year",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "鉄道会社は、災害時の運行計画を見直している。自然災害の頻発により、輸送の安定性が求められる中、バスやタクシーとの連携強化が進められている。",
    hint: {
      id: "Perusahaan kereta api sedang meninjau rencana operasi saat bencana. Dengan seringnya bencana alam, stabilitas transportasi dituntut, dan penguatan kerjasama dengan bus dan taksi sedang berlangsung.",
      en: "Railway companies are reviewing their disaster operation plans. With frequent natural disasters, transportation stability is required, and strengthening cooperation with buses and taxis is underway.",
    },
    q: {
      id: "Apa yang dilakukan perusahaan kereta api untuk menghadapi bencana?",
      en: "What are railway companies doing to prepare for disasters?",
    },
    opts: [
      "何もしていない",
      "バスやタクシーとの連携強化を進めている",
      "運行を停止している",
      "価格を上げている",
    ],
    ans: 1,
    exp: {
      id: "運行計画 = rencana operasi, 災害 = bencana, 頻発 = sering terjadi, 連携強化 = penguatan kerjasama",
      en: "運行計画 = operation plan, 災害 = disaster, 頻発 = frequent occurrence, 連携強化 = strengthened cooperation",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "地方では、過疎化により公共交通機関の維持が困難になっている。コミュニティバスの導入やデマンドタクシーの活用など、地域に合わせた対策が模索されている。",
    hint: {
      id: "Di daerah, pemeliharaan transportasi umum menjadi sulit karena depopulasi. Berbagai langkah seperti pengenalan bus komunitas dan penggunaan taksi sesuai permintaan sedang dicari sesuai dengan kebutuhan daerah.",
      en: "In rural areas, maintaining public transportation has become difficult due to depopulation. Various measures such as introducing community buses and on-demand taxis are being explored to suit local needs.",
    },
    q: {
      id: "Apa masalah transportasi di daerah?",
      en: "What is the transportation problem in rural areas?",
    },
    opts: [
      "公共交通機関が充実している",
      "過疎化で公共交通機関の維持が困難だ",
      "交通が発展している",
      "問題はない",
    ],
    ans: 1,
    exp: {
      id: "過疎化 = depopulasi, 公共交通機関 = transportasi umum, 維持 = pemeliharaan, 模索 = mencari",
      en: "過疎化 = depopulation, 公共交通機関 = public transportation, 維持 = maintenance, 模索 = searching for",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "環境意識の高まりから、電気自動車の需要が急増している。しかし、充電インフラの整備が追いつかず、普及の障壁となっている。",
    hint: {
      id: "Karena meningkatnya kesadaran lingkungan, permintaan kendaraan listrik melonjak. Namun, pengembangan infrastruktur pengisian daya tidak mengikuti dan menjadi penghambat penyebaran.",
      en: "Due to increasing environmental awareness, demand for electric vehicles has surged. However, the development of charging infrastructure has not kept up, becoming a barrier to its spread.",
    },
    q: {
      id: "Apa hambatan penyebaran kendaraan listrik?",
      en: "What is the barrier to the spread of electric vehicles?",
    },
    opts: [
      "価格が安いから",
      "充電インフラの整備が追いついていない",
      "需要がない",
      "環境に悪い",
    ],
    ans: 1,
    exp: {
      id: "電気自動車 = kendaraan listrik, 需要 = permintaan, 充電インフラ = infrastruktur pengisian daya, 障壁 = penghambat",
      en: "電気自動車 = electric vehicle, 需要 = demand, 充電インフラ = charging infrastructure, 障壁 = barrier",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "空港の民営化が進められている。効率化やサービス向上が期待される一方で、利用料金の値上げや雇用不安などの懸念も根強い。",
    hint: {
      id: "Privatisasi bandara sedang berlangsung. Di satu sisi, peningkatan efisiensi dan layanan diharapkan, namun kekhawatiran seperti kenaikan biaya penggunaan dan ketidakpastian pekerjaan juga masih kuat.",
      en: "Airport privatization is underway. On one hand, improved efficiency and service are expected, but concerns such as rising usage fees and job insecurity remain strong.",
    },
    q: {
      id: "Apa kekhawatiran tentang privatisasi bandara?",
      en: "What is the concern about airport privatization?",
    },
    opts: [
      "何も問題はない",
      "利用料金の値上げや雇用不安の懸念がある",
      "サービスが悪化する",
      "効率が下がる",
    ],
    ans: 1,
    exp: {
      id: "民営化 = privatisasi, 効率化 = peningkatan efisiensi, 利用料金 = biaya penggunaan, 雇用不安 = ketidakpastian pekerjaan",
      en: "民営化 = privatization, 効率化 = efficiency improvement, 利用料金 = usage fee, 雇用不安 = job insecurity",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "MaaSの概念が注目されている。交通手段を統合的に提供するプラットフォームの構築により、移動の利便性が飛躍的に向上すると期待されている。",
    hint: {
      id: "Konsep MaaS sedang menarik perhatian. Diharapkan dengan pembangunan platform yang menyediakan moda transportasi secara terintegrasi, kemudahan mobilitas akan meningkat secara dramatis.",
      en: "The MaaS concept is attracting attention. It is hoped that by building a platform that provides transportation modes in an integrated way, ease of mobility will improve dramatically.",
    },
    q: {
      id: "Apa yang diharapkan dari konsep MaaS?",
      en: "What is expected from the MaaS concept?",
    },
    opts: [
      "交通が不便になる",
      "移動の利便性が飛躍的に向上する",
      "交通手段が減る",
      "価格が上がる",
    ],
    ans: 1,
    exp: {
      id: "MaaS = Mobility as a Service, 統合的 = terintegrasi, プラットフォーム = platform, 飛躍的 = dramatis",
      en: "MaaS = Mobility as a Service, 統合的 = integrated, プラットフォーム = platform, 飛躍的 = dramatic",
    },
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "新型コロナ禍を経て、テレワークの定着により、通勤需要が減少している。鉄道会社は収益構造の見直しを迫られており、抜本的な改革が求められている。",
    hint: {
      id: "Setelah pandemi Covid-19, dengan berkembangnya kerja jarak jauh, permintaan perjalanan ke kantor menurun. Perusahaan kereta api dipaksa untuk meninjau ulang struktur pendapatan dan reformasi mendasar diperlukan.",
      en: "After the Covid-19 pandemic, with the growth of remote work, demand for commuting has decreased. Railway companies are forced to review their revenue structure and fundamental reform is needed.",
    },
    q: {
      id: "Apa dampak pandemi terhadap perusahaan kereta api?",
      en: "What impact did the pandemic have on railway companies?",
    },
    opts: [
      "需要が増えた",
      "通勤需要が減少し、収益構造の見直しが迫られている",
      "収益が増えた",
      "変化はない",
    ],
    ans: 1,
    exp: {
      id: "テレワーク = kerja jarak jauh, 通勤需要 = permintaan perjalanan ke kantor, 収益構造 = struktur pendapatan, 抜本的 = mendasar",
      en: "テレワーク = remote work, 通勤需要 = commuting demand, 収益構造 = revenue structure, 抜本的 = fundamental",
    },
  },
  // ============================================
  // KATEGORI: KEHIDUPAN (10 soal tambahan)
  // ============================================
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "少子高齢化が進行する日本では、介護施設の不足が深刻な社会問題となっている。政府は対策を急いでいるが、抜本的な解決には至っていない。",
    hint: {
      id: "Di Jepang yang mengalami penuaan populasi dan penurunan kelahiran, kekurangan fasilitas perawatan menjadi masalah sosial yang serius. Pemerintah buru-buru mengambil langkah tapi belum mencapai solusi mendasar.",
      en: "In Japan, which is experiencing an aging population and declining birth rate, a shortage of care facilities has become a serious social problem. The government is hastily taking measures, but a fundamental solution has not yet been reached.",
    },
    q: {
      id: "Apa masalah sosial yang sedang terjadi di Jepang?",
      en: "What social problem is currently happening in Japan?",
    },
    opts: [
      "若者が増えている",
      "介護施設が不足している",
      "介護施設が余っている",
      "問題はない",
    ],
    ans: 1,
    exp: {
      id: "少子高齢化 = penuaan populasi dan penurunan kelahiran, 介護施設 = fasilitas perawatan, 抜本的 = mendasar",
      en: "少子高齢化 = declining birthrate and aging population, 介護施設 = care facility, 抜本的 = fundamental",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "近年、働き方の多様化が進み、副業やフリーランスとして働く人が増えている。しかし、社会保障制度がこの変化に追いついておらず、新たな課題が生じている。",
    hint: {
      id: "Akhir-akhir ini, diversifikasi cara kerja semakin maju dan orang yang bekerja sampingan atau sebagai freelancer meningkat. Namun, sistem jaminan sosial tidak mengikuti perubahan ini, menimbulkan tantangan baru.",
      en: "Recently, work styles have become more diversified, and the number of people doing side jobs or working as freelancers has increased. However, the social security system has not kept up with this change, creating new challenges.",
    },
    q: {
      id: "Apa masalah yang timbul dari diversifikasi cara kerja?",
      en: "What problem arises from the diversification of work styles?",
    },
    opts: [
      "社会保障制度が追いついていない",
      "働き方が多様化していない",
      "副業が禁止されている",
      "問題はない",
    ],
    ans: 0,
    exp: {
      id: "多様化 = diversifikasi, 副業 = pekerjaan sampingan, フリーランス = freelancer, 社会保障制度 = sistem jaminan sosial",
      en: "多様化 = diversification, 副業 = side job, フリーランス = freelancer, 社会保障制度 = social security system",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "デジタルデバイスの普及により、人々の生活様式は大きく変わった。しかし、その便利さの裏で、プライバシーの侵害や情報漏洩といったリスクも増大している。",
    hint: {
      id: "Dengan penyebaran perangkat digital, gaya hidup orang berubah drastis. Namun, di balik kenyamanan itu, risiko seperti pelanggaran privasi dan kebocoran informasi juga meningkat.",
      en: "With the spread of digital devices, people's lifestyles have changed drastically. However, behind that convenience, risks such as privacy violations and information leaks are also increasing.",
    },
    q: {
      id: "Apa dampak negatif dari penyebaran perangkat digital?",
      en: "What is the negative impact of the spread of digital devices?",
    },
    opts: [
      "生活が不便になった",
      "プライバシー侵害や情報漏洩のリスクが増えた",
      "デジタルデバイスが減った",
      "問題はない",
    ],
    ans: 1,
    exp: {
      id: "デジタルデバイス = perangkat digital, 普及 = penyebaran, プライバシー = privasi, 情報漏洩 = kebocoran informasi",
      en: "デジタルデバイス = digital device, 普及 = spread, プライバシー = privacy, 情報漏洩 = information leak",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "都市部では、地価の高騰により、若い世代が住宅を購入することが困難になっている。このため、賃貸需要が高まり、家賃も上昇傾向にある。",
    hint: {
      id: "Di perkotaan, karena melonjaknya harga tanah, generasi muda kesulitan membeli rumah. Akibatnya, permintaan sewa meningkat dan harga sewa juga cenderung naik.",
      en: "In urban areas, due to soaring land prices, the younger generation is finding it difficult to buy homes. As a result, rental demand is increasing and rent prices also tend to rise.",
    },
    q: {
      id: "Apa yang terjadi di perkotaan terkait perumahan?",
      en: "What is happening in urban areas regarding housing?",
    },
    opts: [
      "地価が下がっている",
      "若い世代が住宅を購入しにくくなっている",
      "賃貸需要が減っている",
      "家賃が下がっている",
    ],
    ans: 1,
    exp: {
      id: "地価 = harga tanah, 高騰 = melonjak, 賃貸 = sewa, 上昇傾向 = tren naik",
      en: "地価 = land price, 高騰 = surge, 賃貸 = rent, 上昇傾向 = upward trend",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "食品ロスの問題が深刻化している。消費者は、賞味期限が近い食品を避ける傾向があり、それが大量の廃棄につながっている。教育や啓発活動が求められている。",
    hint: {
      id: "Masalah limbah makanan semakin parah. Konsumen cenderung menghindari makanan dengan tanggal kedaluwarsa dekat, yang menyebabkan pembuangan massal. Pendidikan dan kampanye kesadaran diperlukan.",
      en: "The food waste problem is worsening. Consumers tend to avoid food nearing its expiration date, leading to mass disposal. Education and awareness campaigns are needed.",
    },
    q: {
      id: "Apa penyebab utama limbah makanan?",
      en: "What is the main cause of food waste?",
    },
    opts: [
      "食品が足りないから",
      "消費者が賞味期限が近い食品を避けるから",
      "食品が高すぎるから",
      "廃棄が少ないから",
    ],
    ans: 1,
    exp: {
      id: "食品ロス = limbah makanan, 賞味期限 = tanggal kedaluwarsa, 廃棄 = pembuangan, 啓発活動 = kampanye kesadaran",
      en: "食品ロス = food waste, 賞味期限 = expiration date, 廃棄 = disposal, 啓発活動 = awareness campaign",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "災害時の備えとして、各家庭での防災意識の向上が叫ばれている。しかし、実際には、十分な備蓄や避難計画を立てている家庭はまだ少ないのが現状だ。",
    hint: {
      id: "Peningkatan kesadaran bencana di setiap rumah tangga diserukan sebagai persiapan saat bencana. Namun kenyataannya, masih sedikit rumah tangga yang memiliki persediaan yang cukup dan rencana evakuasi.",
      en: "Raising disaster awareness in every household is called for as disaster preparedness. In reality, however, few households have sufficient supplies and an evacuation plan.",
    },
    q: {
      id: "Apa masalah dalam persiapan bencana saat ini?",
      en: "What is the problem with current disaster preparedness?",
    },
    opts: [
      "防災意識が十分だ",
      "十分な備蓄や避難計画がある家庭が少ない",
      "災害が起こらない",
      "準備は不要だ",
    ],
    ans: 1,
    exp: {
      id: "防災意識 = kesadaran bencana, 備蓄 = persediaan, 避難計画 = rencana evakuasi, 現状 = kenyataan saat ini",
      en: "防災意識 = disaster awareness, 備蓄 = stockpile, 避難計画 = evacuation plan, 現状 = current situation",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "ソーシャルメディアの普及により、誰でも簡単に情報を発信できる時代になった。しかし、その反面、フェイクニュースの拡散や誹謗中傷の問題も深刻化している。",
    hint: {
      id: "Dengan penyebaran media sosial, siapa pun bisa dengan mudah menyebarkan informasi. Namun di sisi lain, masalah penyebaran berita palsu dan pencemaran nama baik juga semakin parah.",
      en: "With the spread of social media, anyone can easily spread information. However, on the other hand, the spread of fake news and defamation is also becoming more serious.",
    },
    q: {
      id: "Apa dampak negatif dari penyebaran media sosial?",
      en: "What is the negative impact of the spread of social media?",
    },
    opts: [
      "情報が少なくなった",
      "フェイクニュースと誹謗中傷が深刻だ",
      "すべての情報が正しい",
      "問題はない",
    ],
    ans: 1,
    exp: {
      id: "ソーシャルメディア = media sosial, フェイクニュース = berita palsu, 拡散 = penyebaran, 誹謗中傷 = pencemaran nama baik",
      en: "ソーシャルメディア = social media, フェイクニュース = fake news, 拡散 = spread, 誹謗中傷 = defamation",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "リモートワークの普及に伴い、オフィスの役割が変化している。従来の出社型から、社員が自由に働く場所を選べるハイブリッド型へと移行する企業が増えている。",
    hint: {
      id: "Dengan penyebaran kerja jarak jauh, peran kantor berubah. Semakin banyak perusahaan beralih dari model kerja di kantor konvensional ke model hibrida di mana karyawan dapat memilih tempat kerja yang bebas.",
      en: "With the spread of remote work, the role of the office is changing. More and more companies are shifting from the conventional office work model to a hybrid model where employees can freely choose their workplace.",
    },
    q: {
      id: "Bagaimana tren kerja saat ini?",
      en: "What is the current work trend?",
    },
    opts: [
      "すべての企業が出社型だ",
      "ハイブリッド型へ移行する企業が増えている",
      "リモートワークが衰退している",
      "変化はない",
    ],
    ans: 1,
    exp: {
      id: "リモートワーク = kerja jarak jauh, 普及 = penyebaran, ハイブリッド型 = model hibrida, 移行 = beralih",
      en: "リモートワーク = remote work, 普及 = spread, ハイブリッド型 = hybrid model, 移行 = transition",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "キャッシュレス決済の導入が進む中、高齢者や地方在住者の中には、この変化についていけないという声も聞かれる。デジタルデバイドが新たな社会問題となっている。",
    hint: {
      id: "Di tengah penerapan pembayaran nontunai, ada suara dari lansia dan penduduk pedesaan yang tidak bisa mengikuti perubahan ini. Kesenjangan digital menjadi masalah sosial baru.",
      en: "Amid the adoption of cashless payments, there are voices from the elderly and rural residents who cannot keep up with this change. The digital divide has become a new social problem.",
    },
    q: {
      id: "Apa masalah sosial baru yang muncul?",
      en: "What new social problem has emerged?",
    },
    opts: [
      "キャッシュレス決済が普及していない",
      "デジタルデバイドが問題になっている",
      "高齢者が変化に対応できている",
      "問題はない",
    ],
    ans: 1,
    exp: {
      id: "キャッシュレス決済 = pembayaran nontunai, デジタルデバイド = kesenjangan digital, 対応する = merespons/mengikuti",
      en: "キャッシュレス決済 = cashless payment, デジタルデバイド = digital divide, 対応する = to respond/keep up",
    },
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "国際化の進展に伴い、異文化コミュニケーションの重要性が増している。しかし、言語の壁だけでなく、価値観や習慣の違いが誤解を生むことも少なくない。",
    hint: {
      id: "Seiring dengan perkembangan internasionalisasi, pentingnya komunikasi lintas budaya meningkat. Namun, tidak hanya hambatan bahasa, perbedaan nilai dan kebiasaan sering menimbulkan kesalahpahaman.",
      en: "With the progress of internationalization, the importance of cross-cultural communication is increasing. However, not just language barriers, but differences in values and customs often cause misunderstandings.",
    },
    q: {
      id: "Apa tantangan dalam komunikasi lintas budaya?",
      en: "What is the challenge in cross-cultural communication?",
    },
    opts: [
      "言語の壁だけが問題だ",
      "言語の壁に加えて価値観や習慣の違いも問題だ",
      "問題はない",
      "すべてがスムーズだ",
    ],
    ans: 1,
    exp: {
      id: "国際化 = internasionalisasi, 異文化コミュニケーション = komunikasi lintas budaya, 価値観 = nilai, 習慣 = kebiasaan",
      en: "国際化 = internationalization, 異文化コミュニケーション = cross-cultural communication, 価値観 = values, 習慣 = customs",
    },
  },

  // ============================================
  // KATEGORI: PERCAKAPAN (10 soal tambahan)
  // ============================================
  {
    cat: "Percakapan",
    level: "N1",
    jp: "先般の取締役会において、今後の事業展開に関する重要事項が協議されたが、具体的な結論には至らなかった。次回会議までに各部門で更なる検討を重ねることとなった。",
    hint: {
      id: "Rapat dewan direksi membahas hal-hal penting tentang pengembangan bisnis ke depan, namun belum mencapai kesimpulan spesifik. Diputuskan untuk melakukan pertimbangan lebih lanjut di setiap departemen sebelum rapat berikutnya.",
      en: "The board of directors' meeting discussed important matters about future business development, but did not reach a specific conclusion. It was decided that each department would consider it further before the next meeting.",
    },
    q: {
      id: "Apa yang diputuskan dalam rapat tersebut?",
      en: "What was decided in that meeting?",
    },
    opts: [
      "具体的な結論が出た",
      "結論は出ず、次回まで検討を続けることになった",
      "すべての提案が承認された",
      "会議は中止になった",
    ],
    ans: 1,
    exp: {
      id: "協議された = dibahas, 結論に至らなかった = belum mencapai kesimpulan, 検討を重ねる = melakukan pertimbangan berulang",
      en: "協議された = was discussed, 結論に至らなかった = did not reach a conclusion, 検討を重ねる = to deliberate repeatedly",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 先方からの提案についてですが、我々の想定よりも大幅に譲歩してきております。B: それは予想外ですね。しかし、何か裏がある可能性も考慮すべきでしょう。A: 同感です。慎重に検討した上で、返答を決めましょう。",
    hint: {
      id: "A: Mengenai proposal dari pihak lain, mereka memberikan konsesi yang jauh lebih besar dari perkiraan kami. B: Itu di luar dugaan. Tapi kita harus pertimbangkan kemungkinan ada maksud tersembunyi. A: Setuju. Mari kita pertimbangkan dengan hati-hati sebelum memutuskan jawaban.",
      en: "A: Regarding the other party's proposal, they offered a concession far bigger than we expected. B: That's unexpected. But we should consider there might be a hidden motive. A: Agreed. Let's think it over carefully before deciding on a response.",
    },
    q: {
      id: "Apa sikap yang diambil terhadap proposal tersebut?",
      en: "What stance was taken regarding the proposal?",
    },
    opts: [
      "すぐに受け入れる",
      "裏がある可能性を考慮して慎重に検討する",
      "完全に拒否する",
      "無視する",
    ],
    ans: 1,
    exp: {
      id: "譲歩 = konsesi, 予想外 = di luar dugaan, 裏 = maksud tersembunyi, 慎重に検討 = mempertimbangkan dengan hati-hati",
      en: "譲歩 = concession, 予想外 = unexpected, 裏 = hidden motive, 慎重に検討 = carefully consider",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回のプロジェクト、納期が非常に厳しいですね。B: そうですね。しかし、品質を犠牲にするわけにはいきません。A: では、リソースを再配分して、優先順位を明確にしましょう。",
    hint: {
      id: "A: Proyek ini tenggat waktunya sangat ketat ya. B: Ya. Tapi kita tidak bisa mengorbankan kualitas. A: Kalau begitu, mari kita alokasikan ulang sumber daya dan perjelas prioritas.",
      en: "A: This project's deadline is very tight, isn't it? B: Yes. But we can't sacrifice quality. A: In that case, let's reallocate resources and clarify priorities.",
    },
    q: {
      id: "Apa yang akan mereka lakukan untuk mengatasi masalah tersebut?",
      en: "What will they do to solve the problem?",
    },
    opts: [
      "品質を犠牲にする",
      "リソースを再配分して優先順位を明確にする",
      "納期を延長する",
      "プロジェクトを中止する",
    ],
    ans: 1,
    exp: {
      id: "納期 = tenggat waktu, 品質 = kualitas, 犠牲にする = mengorbankan, リソース = sumber daya, 再配分 = alokasi ulang",
      en: "納期 = deadline, 品質 = quality, 犠牲にする = to sacrifice, リソース = resource, 再配分 = reallocation",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 最近の市場動向を鑑みると、来期の売上目標は下方修正せざるを得ないでしょう。B: しかし、下方修正は株主への説明責任が問われます。A: では、コスト削減策と併せて提案するしかありませんね。",
    hint: {
      id: "A: Melihat tren pasar terkini, target penjualan periode depan terpaksa harus direvisi ke bawah. B: Tapi revisi ke bawah akan menimbulkan pertanggungjawaban kepada pemegang saham. A: Kalau begitu, kita harus mengusulkannya bersama dengan langkah pengurangan biaya.",
      en: "A: Looking at recent market trends, next period's sales target has to be revised downward. B: But a downward revision will create accountability issues with shareholders. A: In that case, we need to propose it together with cost-cutting measures.",
    },
    q: { id: "Apa yang akan mereka lakukan?", en: "What will they do?" },
    opts: [
      "売上目標を維持する",
      "下方修正をコスト削減策と共に提案する",
      "株主に説明しない",
      "市場動向を無視する",
    ],
    ans: 1,
    exp: {
      id: "下方修正 = revisi ke bawah, 株主 = pemegang saham, 説明責任 = pertanggungjawaban, コスト削減策 = langkah pengurangan biaya",
      en: "下方修正 = downward revision, 株主 = shareholder, 説明責任 = accountability, コスト削減策 = cost-cutting measure",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回の不祥事について、社内外からの批判が殺到しています。B: 早急に謝罪と再発防止策を公表すべきでしょう。A: では、明日の緊急会議で案をまとめましょう。",
    hint: {
      id: "A: Mengenai skandal kali ini, kritik dari dalam dan luar perusahaan membanjir. B: Kita harus segera mengumumkan permintaan maaf dan langkah pencegahan terulang. A: Kalau begitu, mari kita rangkum proposal di rapat darurat besok.",
      en: "A: Regarding this scandal, criticism is flooding in from both inside and outside the company. B: We need to promptly announce an apology and preventive measures. A: In that case, let's put together a proposal at tomorrow's emergency meeting.",
    },
    q: {
      id: "Apa yang akan mereka lakukan untuk menangani skandal tersebut?",
      en: "What will they do to handle the scandal?",
    },
    opts: [
      "批判を無視する",
      "謝罪と再発防止策を公表する",
      "不祥事を隠蔽する",
      "何もしない",
    ],
    ans: 1,
    exp: {
      id: "不祥事 = skandal, 批判 = kritik, 謝罪 = permintaan maaf, 再発防止策 = langkah pencegahan terulang",
      en: "不祥事 = scandal, 批判 = criticism, 謝罪 = apology, 再発防止策 = recurrence prevention measure",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 提携先との交渉ですが、相手方はかなり強気の姿勢を崩していません。B: では、こちらの譲歩案を提示してみてはどうでしょう。A: そうですね。ただし、下限ラインは明確にしておく必要があります。",
    hint: {
      id: "A: Dalam negosiasi dengan mitra, pihak lain tetap pada sikap kerasnya. B: Kalau begitu, bagaimana kalau kita tawarkan proposal konsesi dari sisi kita? A: Ya. Tapi kita harus jelas tentang batas bawahnya.",
      en: "A: In the negotiation with our partner, the other side is sticking to their firm stance. B: In that case, how about we offer a concession proposal from our side? A: Yes. But we need to be clear about our bottom line.",
    },
    q: {
      id: "Apa strategi yang akan mereka gunakan dalam negosiasi?",
      en: "What strategy will they use in the negotiation?",
    },
    opts: [
      "強気の姿勢を続ける",
      "譲歩案を提示するが下限ラインを明確にする",
      "交渉を打ち切る",
      "相手の要求を全て受け入れる",
    ],
    ans: 1,
    exp: {
      id: "提携先 = mitra, 強気 = keras/kukuh, 譲歩案 = proposal konsesi, 下限ライン = batas bawah",
      en: "提携先 = partner, 強気 = firm/aggressive, 譲歩案 = concession proposal, 下限ライン = bottom line",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 新規事業の採択について、社長の最終判断が下りました。B: どのような判断だったのですか。A: 現段階では見送るが、来年度の再検討を条件付きで認めるという内容です。",
    hint: {
      id: "A: Mengenai persetujuan bisnis baru, keputusan akhir dari presiden telah keluar. B: Bagaimana keputusannya? A: Untuk saat ini ditunda, tetapi dengan syarat akan dipertimbangkan ulang tahun depan.",
      en: "A: Regarding the approval of the new business, the president's final decision is out. B: What was the decision? A: For now it's postponed, but with the condition that it will be reconsidered next year.",
    },
    q: {
      id: "Apa keputusan tentang bisnis baru tersebut?",
      en: "What was the decision about the new business?",
    },
    opts: [
      "即時承認された",
      "見送りだが来年度再検討の条件付きで認められた",
      "完全に却下された",
      "決定は保留された",
    ],
    ans: 1,
    exp: {
      id: "採択 = persetujuan, 見送る = menunda, 再検討 = pertimbangan ulang, 条件付き = dengan syarat",
      en: "採択 = adoption, 見送る = to postpone, 再検討 = reconsideration, 条件付き = conditional",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回のキャンペーンの効果測定結果が出ました。B: いかがでしたか。A: 想定よりも認知度が低く、改善の余地が大きいという結論です。B: では、ターゲットを再定義する必要がありますね。",
    hint: {
      id: "A: Hasil pengukuran efektivitas kampanye kali ini telah keluar. B: Bagaimana hasilnya? A: Kesimpulannya, tingkat kesadaran lebih rendah dari perkiraan dan ada ruang perbaikan yang besar. B: Kalau begitu, kita perlu mendefinisikan ulang target.",
      en: "A: The results of this campaign's effectiveness measurement are out. B: How were the results? A: In conclusion, brand awareness was lower than expected and there's significant room for improvement. B: In that case, we need to redefine our target.",
    },
    q: {
      id: "Apa yang akan mereka lakukan selanjutnya?",
      en: "What will they do next?",
    },
    opts: [
      "キャンペーンを継続する",
      "ターゲットを再定義する",
      "キャンペーンを中止する",
      "何も変更しない",
    ],
    ans: 1,
    exp: {
      id: "効果測定 = pengukuran efektivitas, 認知度 = tingkat kesadaran, 改善の余地 = ruang perbaikan, 再定義 = definisi ulang",
      en: "効果測定 = effectiveness measurement, 認知度 = awareness level, 改善の余地 = room for improvement, 再定義 = redefinition",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 人事異動についてですが、来月の定期異動で部長が交代するそうです。B: それは大きな変革ですね。A: ええ、新しい部長はデジタル化を推進してきた方ですから、今後の方針に影響が出るでしょう。",
    hint: {
      id: "A: Mengenai mutasi personel, kabarnya akan ada pergantian kepala departemen dalam mutasi rutin bulan depan. B: Itu perubahan besar ya. A: Ya, kepala departemen baru adalah orang yang telah mendorong digitalisasi, jadi akan mempengaruhi kebijakan ke depan.",
      en: "A: Regarding personnel changes, I hear there will be a department head change in next month's regular reshuffle. B: That's a big change. A: Yes, the new department head is someone who has been pushing digitalization, so it will affect future policy.",
    },
    q: {
      id: "Apa yang akan terjadi dengan pergantian kepala departemen tersebut?",
      en: "What will happen with the department head change?",
    },
    opts: [
      "何も変わらない",
      "デジタル化の推進に影響が出る",
      "人事異動は中止された",
      "新しい部長は来年になる",
    ],
    ans: 1,
    exp: {
      id: "人事異動 = mutasi personel, 交代 = pergantian, デジタル化 = digitalisasi, 推進 = mendorong",
      en: "人事異動 = personnel transfer, 交代 = replacement, デジタル化 = digitalization, 推進 = promoting",
    },
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回のクレーム対応について、お客様の満足度調査を実施しました。B: 結果はどうでしたか。A: 全体的には改善傾向ですが、一部の対応に課題が残りました。B: では、その部分を重点的に改善しましょう。",
    hint: {
      id: "A: Kami melakukan survei kepuasan pelanggan mengenai penanganan keluhan kali ini. B: Bagaimana hasilnya? A: Secara keseluruhan ada tren perbaikan, tapi masih ada tantangan di beberapa penanganan. B: Kalau begitu, mari kita fokus perbaiki bagian itu.",
      en: "A: We conducted a customer satisfaction survey regarding this complaint handling. B: How were the results? A: Overall there's an improving trend, but there are still challenges in some of the handling. B: In that case, let's focus on improving that part.",
    },
    q: {
      id: "Apa yang akan mereka lakukan berdasarkan hasil survei?",
      en: "What will they do based on the survey results?",
    },
    opts: [
      "すべてが完璧だ",
      "課題のある部分を重点的に改善する",
      "調査結果を無視する",
      "改善は必要ない",
    ],
    ans: 1,
    exp: {
      id: "クレーム対応 = penanganan keluhan, 満足度調査 = survei kepuasan, 改善傾向 = tren perbaikan, 重点的に = secara fokus",
      en: "クレーム対応 = complaint handling, 満足度調査 = satisfaction survey, 改善傾向 = improving trend, 重点的に = with focus",
    },
  },

  // ============================================
  // KATEGORI: KOSAKATA (10 soal tambahan)
  // ============================================
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼の弁舌は流麗で、聴衆を魅了した。しかし、その内容には具体性が欠けており、説得力には疑問が残った。",
    hint: {
      id: "Penjelasannya fasih dan memikat penonton. Namun, isinya kurang konkret dan daya persuasinya dipertanyakan.",
      en: "His explanation was eloquent and captivated the audience. However, the content lacked concreteness and its persuasive power was questionable.",
    },
    q: {
      id: "Bagaimana penilaian terhadap pidato tersebut?",
      en: "How was the speech evaluated?",
    },
    opts: [
      "内容が具体的で説得力があった",
      "弁舌は流麗だが内容が抽象的で説得力に欠けた",
      "弁舌が拙く内容も悪かった",
      "聴衆は全く興味を示さなかった",
    ],
    ans: 1,
    exp: {
      id: "弁舌 = pidato/penjelasan, 流麗 = fasih, 魅了 = memikat, 具体性 = konkret, 説得力 = daya persuasi",
      en: "弁舌 = speech/explanation, 流麗 = eloquent, 魅了 = to captivate, 具体性 = concreteness, 説得力 = persuasive power",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼女は忍耐強く、困難な状況でも決して諦めることはなかった。その粘り強い姿勢が、最終的な成功をもたらしたのである。",
    hint: {
      id: "Dia sabar dan tidak pernah menyerah bahkan dalam situasi sulit. Sikap gigihnya itulah yang membawa kesuksesan akhir.",
      en: "He is patient and never gives up even in difficult situations. That persistent attitude is what brought about his eventual success.",
    },
    q: {
      id: "Apa yang menyebabkan kesuksesannya?",
      en: "What caused his success?",
    },
    opts: [
      "運が良かったから",
      "忍耐強く諦めなかったから",
      "才能があったから",
      "周囲の助けがあったから",
    ],
    ans: 1,
    exp: {
      id: "忍耐強い = sabar, 諦める = menyerah, 粘り強い = gigih, もたらす = membawa",
      en: "忍耐強い = patient, 諦める = to give up, 粘り強い = persistent, もたらす = to bring about",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "そのプロジェクトは、当初の予想をはるかに上回る成果を挙げた。これは、チームの結束力と各メンバーの高い専門性が相乗効果を生んだ結果である。",
    hint: {
      id: "Proyek tersebut menghasilkan pencapaian yang jauh melebihi perkiraan awal. Ini adalah hasil sinergi antara kekompakan tim dan keahlian tinggi setiap anggota.",
      en: "The project achieved results far exceeding initial expectations. This is the result of synergy between team cohesion and the high expertise of each member.",
    },
    q: {
      id: "Apa yang menyebabkan keberhasilan proyek tersebut?",
      en: "What caused the success of that project?",
    },
    opts: [
      "運が良かっただけだ",
      "チームの結束力と専門性の相乗効果だ",
      "一人のメンバーの力だ",
      "予算が多かったからだ",
    ],
    ans: 1,
    exp: {
      id: "上回る = melebihi, 結束力 = kekompakan, 専門性 = keahlian, 相乗効果 = sinergi",
      en: "上回る = to exceed, 結束力 = cohesion, 専門性 = expertise, 相乗効果 = synergy",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "現代社会では、情報の氾濫により、何が真実で何が虚偽かを見極めることがますます困難になっている。メディアリテラシーの向上が急務である。",
    hint: {
      id: "Di masyarakat modern, karena banjir informasi, semakin sulit membedakan mana yang benar dan mana yang palsu. Peningkatan literasi media menjadi mendesak.",
      en: "In modern society, due to the flood of information, it is increasingly difficult to distinguish what is true from what is false. Improving media literacy has become urgent.",
    },
    q: {
      id: "Apa masalah utama yang dihadapi masyarakat modern?",
      en: "What is the main problem facing modern society?",
    },
    opts: [
      "情報が不足している",
      "情報の氾濫で真偽の見極めが困難だ",
      "メディアが信頼できる",
      "リテラシーが十分だ",
    ],
    ans: 1,
    exp: {
      id: "氾濫 = banjir, 真実 = kebenaran, 虚偽 = kepalsuan, 見極める = membedakan, メディアリテラシー = literasi media",
      en: "氾濫 = flood, 真実 = truth, 虚偽 = falsehood, 見極める = to discern, メディアリテラシー = media literacy",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼の行動は一貫性がなく、周囲を困惑させた。昨日と今日で言っていることが全く異なり、信頼を損なう結果となった。",
    hint: {
      id: "Tindakannya tidak konsisten dan membingungkan orang di sekitarnya. Apa yang dikatakan kemarin dan hari ini sangat berbeda, mengakibatkan hilangnya kepercayaan.",
      en: "His actions are inconsistent and confuse those around him. What he said yesterday and today are very different, resulting in a loss of trust.",
    },
    q: {
      id: "Apa yang terjadi akibat ketidakonsistenannya?",
      en: "What happened as a result of his inconsistency?",
    },
    opts: [
      "周囲から信頼された",
      "周囲を困惑させ、信頼を損なった",
      "周囲に好影響を与えた",
      "何も起こらなかった",
    ],
    ans: 1,
    exp: {
      id: "一貫性 = konsistensi, 困惑 = bingung, 信頼を損なう = merusak kepercayaan",
      en: "一貫性 = consistency, 困惑 = confusion, 信頼を損なう = to damage trust",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "新たな制度の導入に際して、現場の従業員からは戸惑いの声が上がっている。十分な説明と研修が行われなかったことが主な要因だ。",
    hint: {
      id: "Dalam penerapan sistem baru, ada suara kebingungan dari karyawan di lapangan. Kurangnya penjelasan dan pelatihan yang memadai menjadi faktor utama.",
      en: "In implementing the new system, there are voices of confusion from employees on the ground. The lack of adequate explanation and training is the main factor.",
    },
    q: {
      id: "Mengapa karyawan kebingungan dengan sistem baru?",
      en: "Why are employees confused by the new system?",
    },
    opts: [
      "システムが複雑だから",
      "説明と研修が不十分だったから",
      "従業員の能力が低いから",
      "システムに問題があるから",
    ],
    ans: 1,
    exp: {
      id: "導入 = penerapan, 戸惑い = kebingungan, 要因 = faktor, 研修 = pelatihan",
      en: "導入 = implementation, 戸惑い = confusion, 要因 = factor, 研修 = training",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "その小説は、緻密に計算された構成と豊かな表現力で、多くの読者を魅了している。特に、主人公の心理描写が秀逸である。",
    hint: {
      id: "Novel ini memikat banyak pembaca dengan struktur yang terhitung dengan cermat dan ekspresi yang kaya. Terutama, penggambaran psikologis tokoh utama sangat unggul.",
      en: "This novel captivates many readers with its carefully calculated structure and rich expression. In particular, the psychological portrayal of the main character is outstanding.",
    },
    q: {
      id: "Apa keunggulan utama novel tersebut?",
      en: "What is the main strength of that novel?",
    },
    opts: [
      "ストーリーが単純だ",
      "構成と表現力、特に心理描写が優れている",
      "登場人物が少ない",
      "長さが適切だ",
    ],
    ans: 1,
    exp: {
      id: "緻密 = cermat/detail, 構成 = struktur, 表現力 = ekspresi, 魅了 = memikat, 心理描写 = penggambaran psikologis",
      en: "緻密 = meticulous/detailed, 構成 = structure, 表現力 = expressiveness, 魅了 = to captivate, 心理描写 = psychological portrayal",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "環境問題への取り組みは、企業の存続に関わる重要課題である。持続可能な社会の実現に向けて、各企業が本気で対策を講じる必要がある。",
    hint: {
      id: "Upaya terhadap isu lingkungan adalah isu penting yang berkaitan dengan kelangsungan hidup perusahaan. Untuk mewujudkan masyarakat berkelanjutan, setiap perusahaan perlu mengambil langkah serius.",
      en: "Efforts toward environmental issues are an important matter related to a company's survival. To realize a sustainable society, every company needs to take serious action.",
    },
    q: {
      id: "Mengapa isu lingkungan dianggap penting bagi perusahaan?",
      en: "Why is the environmental issue considered important for the company?",
    },
    opts: [
      "環境問題は重要ではない",
      "企業の存続に関わるから",
      "政府の指示だから",
      "利益にならないから",
    ],
    ans: 1,
    exp: {
      id: "取り組み = upaya, 存続 = kelangsungan hidup, 持続可能 = berkelanjutan, 講じる = mengambil langkah",
      en: "取り組み = effort, 存続 = survival, 持続可能 = sustainable, 講じる = to take action",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼の研究は学界に衝撃を与えた。従来の常識を覆す画期的な発見であり、今後の研究の方向性を大きく変える可能性を秘めている。",
    hint: {
      id: "Penelitiannya mengejutkan dunia akademis. Ini adalah penemuan revolusioner yang membalikkan akal sehat konvensional dan memiliki potensi mengubah arah penelitian ke depan.",
      en: "His research shocked the academic world. This is a revolutionary discovery that overturns conventional wisdom and has the potential to change the direction of future research.",
    },
    q: {
      id: "Apa dampak dari penelitian tersebut?",
      en: "What is the impact of that research?",
    },
    opts: [
      "学界に影響を与えなかった",
      "学界に衝撃を与え、研究の方向性を変える可能性がある",
      "従来の常識を確認した",
      "研究は無視された",
    ],
    ans: 1,
    exp: {
      id: "学界 = dunia akademis, 衝撃 = kejutan, 覆す = membalikkan, 画期的 = revolusioner, 秘める = menyimpan potensi",
      en: "学界 = academic world, 衝撃 = shock, 覆す = to overturn, 画期的 = revolutionary, 秘める = to hold potential",
    },
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼女はどのような状況でも冷静さを失わず、的確な判断を下すことで知られている。そのため、社内外からの信頼が厚い。",
    hint: {
      id: "Dia dikenal tidak pernah kehilangan ketenangan dalam situasi apapun dan selalu mengambil keputusan yang tepat. Karena itu, dia sangat dipercaya di dalam dan luar perusahaan.",
      en: "He is known for never losing his composure in any situation and always making the right decisions. Because of that, he is highly trusted inside and outside the company.",
    },
    q: {
      id: "Apa yang membuatnya dipercaya oleh banyak orang?",
      en: "What makes him trusted by many people?",
    },
    opts: [
      "感情的だから",
      "冷静で的確な判断ができるから",
      "権力があるから",
      "人気があるから",
    ],
    ans: 1,
    exp: {
      id: "冷静さ = ketenangan, 的確 = tepat, 判断 = keputusan, 信頼が厚い = sangat dipercaya",
      en: "冷静さ = composure, 的確 = accurate, 判断 = judgment, 信頼が厚い = highly trusted",
    },
  },
  // ============================================
  // KATEGORI: PERKENALAN (10 soal tambahan)
  // ============================================
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "初対面の挨拶では、相手の肩書きや地位に応じた言葉遣いが求められる。特にビジネスシーンでは、適切な敬語の使用が信頼関係の構築に不可欠である。",
    hint: {
      id: "Dalam salam pertama, diperlukan pilihan kata yang sesuai dengan jabatan dan posisi lawan bicara. Terutama dalam situasi bisnis, penggunaan keigo yang tepat sangat penting untuk membangun hubungan kepercayaan.",
      en: "In a first greeting, word choice appropriate to the other person's title and position is required. Especially in business settings, proper use of honorific language is essential for building trust.",
    },
    q: {
      id: "Apa yang penting dalam salam pertama di situasi bisnis?",
      en: "What is important in a first greeting in a business setting?",
    },
    opts: [
      "カジュアルな言葉遣いが良い",
      "相手の肩書きに応じた敬語の使用が不可欠だ",
      "敬語は不要だ",
      "タメ口で良い",
    ],
    ans: 1,
    exp: {
      id: "初対面 = pertama bertemu, 肩書き = jabatan, 敬語 = bahasa hormat, 信頼関係 = hubungan kepercayaan",
      en: "初対面 = first meeting, 肩書き = title/position, 敬語 = honorific language, 信頼関係 = trust relationship",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "国際交流の場では、自己紹介の際に自分の文化や価値観を簡潔に伝えることが重要だ。相手の文化を尊重する姿勢も同時に示す必要がある。",
    hint: {
      id: "Di acara pertukaran internasional, penting untuk menyampaikan budaya dan nilai diri secara ringkas saat memperkenalkan diri. Sikap menghormati budaya lawan juga perlu ditunjukkan.",
      en: "At international exchange events, it's important to briefly convey your own culture and values when introducing yourself. Showing respect for the other person's culture should also be demonstrated.",
    },
    q: {
      id: "Apa yang perlu diperhatikan dalam perkenalan di acara internasional?",
      en: "What should be considered when introducing yourself at an international event?",
    },
    opts: [
      "自分のことだけを話せば良い",
      "自分の文化を伝えつつ相手の文化を尊重する姿勢を示す",
      "相手の文化を無視する",
      "長く話すことが重要だ",
    ],
    ans: 1,
    exp: {
      id: "国際交流 = pertukaran internasional, 自己紹介 = perkenalan diri, 文化 = budaya, 尊重 = menghormati",
      en: "国際交流 = international exchange, 自己紹介 = self-introduction, 文化 = culture, 尊重 = respect",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "名刺交換はビジネスにおける重要なマナーの一つである。名刺の受け渡し方や保管方法にも細心の注意を払う必要がある。",
    hint: {
      id: "Pertukaran kartu nama adalah salah satu etika penting dalam bisnis. Perhatian detail diperlukan dalam cara memberikan dan menyimpan kartu nama.",
      en: "Exchanging business cards is one of the important etiquettes in business. Attention to detail is needed in how cards are given and stored.",
    },
    q: {
      id: "Apa yang perlu diperhatikan dalam pertukaran kartu nama?",
      en: "What should be considered when exchanging business cards?",
    },
    opts: [
      "特に気にしなくて良い",
      "受け渡し方や保管方法に細心の注意が必要だ",
      "名刺は不要だ",
      "片手で渡せば良い",
    ],
    ans: 1,
    exp: {
      id: "名刺交換 = pertukaran kartu nama, マナー = etika, 受け渡し = memberikan, 保管 = menyimpan",
      en: "名刺交換 = business card exchange, マナー = manners, 受け渡し = handing over, 保管 = storing",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "オンライン会議が普及した現在でも、初対面の印象は対面時と同様に重要である。カメラ越しでも、笑顔や態度で相手に好印象を与えることができる。",
    hint: {
      id: "Bahkan di era rapat online yang meluas, kesan pertama sama pentingnya dengan saat bertemu langsung. Bahkan melalui kamera, senyuman dan sikap dapat memberikan kesan baik.",
      en: "Even in the age of widespread online meetings, first impressions matter just as much as in person. Even through a camera, a smile and good manner can leave a positive impression.",
    },
    q: {
      id: "Apa yang penting dalam perkenalan di rapat online?",
      en: "What is important in online meeting introductions?",
    },
    opts: [
      "カメラをオフにすれば良い",
      "笑顔や態度で好印象を与えることが重要だ",
      "声だけ聞こえれば良い",
      "特に気にしなくて良い",
    ],
    ans: 1,
    exp: {
      id: "オンライン会議 = rapat online, 初対面 = pertama bertemu, 印象 = kesan, 態度 = sikap",
      en: "オンライン会議 = online meeting, 初対面 = first meeting, 印象 = impression, 態度 = attitude",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "国際会議では、参加者の多様性を考慮し、ジェンダーニュートラルな表現を用いることが推奨されている。誤った表現は誤解を招く可能性があるため、注意が必要だ。",
    hint: {
      id: "Di konferensi internasional, penggunaan ekspresi netral gender direkomendasikan dengan mempertimbangkan keragaman peserta. Ekspresi yang salah dapat menyebabkan kesalahpahaman, jadi perlu perhatian.",
      en: "At international conferences, using gender-neutral expressions is recommended considering the diversity of participants. Incorrect expressions can cause misunderstandings, so care is needed.",
    },
    q: {
      id: "Apa yang direkomendasikan dalam komunikasi di konferensi internasional?",
      en: "What is recommended in communication at international conferences?",
    },
    opts: [
      "従来の表現を使えば良い",
      "ジェンダーニュートラルな表現を用いることが推奨されている",
      "性別を区別する表現が良い",
      "特に気にしなくて良い",
    ],
    ans: 1,
    exp: {
      id: "国際会議 = konferensi internasional, 多様性 = keragaman, ジェンダーニュートラル = netral gender, 誤解 = kesalahpahaman",
      en: "国際会議 = international conference, 多様性 = diversity, ジェンダーニュートラル = gender-neutral, 誤解 = misunderstanding",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "日本のビジネスシーンでは、最初の挨拶で名刺を差し出す際に、両手で渡すのが一般的である。また、相手の名刺は両手で受け取り、すぐにしまわずにしばらく見るのがマナーとされている。",
    hint: {
      id: "Di situasi bisnis Jepang, saat memberikan kartu nama pada salam pertama, umumnya diberikan dengan kedua tangan. Juga, menerima kartu nama lawan dengan kedua tangan dan tidak langsung menyimpannya tetapi melihatnya sebentar adalah etika.",
      en: "In Japanese business settings, business cards are usually given with both hands at the first greeting. It's also proper etiquette to receive the other person's card with both hands and look at it for a moment rather than putting it away immediately.",
    },
    q: {
      id: "Apa etika dalam pertukaran kartu nama di Jepang?",
      en: "What is the etiquette for exchanging business cards in Japan?",
    },
    opts: [
      "片手で渡せば良い",
      "両手で渡し、相手の名刺は両手で受け取る",
      "名刺はすぐにしまって良い",
      "特にルールはない",
    ],
    ans: 1,
    exp: {
      id: "ビジネスシーン = situasi bisnis, 差し出す = memberikan, 一般的 = umum, マナー = etika",
      en: "ビジネスシーン = business setting, 差し出す = to hand over, 一般的 = common, マナー = manners",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "海外でのビジネスにおいては、現地の挨拶習慣を事前に調べておくことが重要である。国によって握手やお辞儀、キスなどの習慣が異なるため、失礼のないようにしたい。",
    hint: {
      id: "Dalam bisnis di luar negeri, penting untuk mempelajari kebiasaan salam setempat sebelumnya. Karena kebiasaan seperti berjabat tangan, membungkuk, dan ciuman berbeda di setiap negara, kita ingin menghindari sikap tidak sopan.",
      en: "In overseas business, it's important to learn local greeting customs beforehand. Since customs like handshakes, bowing, and kissing differ by country, we want to avoid being impolite.",
    },
    q: {
      id: "Apa yang perlu dilakukan sebelum melakukan bisnis di luar negeri?",
      en: "What needs to be done before doing business abroad?",
    },
    opts: [
      "特に準備は不要だ",
      "現地の挨拶習慣を事前に調べておく",
      "日本の習慣を押し通す",
      "何も調べなくて良い",
    ],
    ans: 1,
    exp: {
      id: "海外でのビジネス = bisnis di luar negeri, 挨拶習慣 = kebiasaan salam, 事前 = sebelumnya, 失礼 = tidak sopan",
      en: "海外でのビジネス = business abroad, 挨拶習慣 = greeting customs, 事前 = beforehand, 失礼 = impolite",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "自己紹介の際には、自分の役割や専門分野を簡潔に述べるとともに、相手に対する関心や敬意を示すことが好印象につながる。",
    hint: {
      id: "Saat memperkenalkan diri, menyampaikan peran dan bidang keahlian secara ringkas serta menunjukkan minat dan rasa hormat kepada lawan bicara akan memberikan kesan baik.",
      en: "When introducing yourself, briefly stating your role and area of expertise while showing interest in and respect for the other person creates a good impression.",
    },
    q: {
      id: "Apa yang penting dalam perkenalan diri?",
      en: "What is important in self-introduction?",
    },
    opts: [
      "自分のことだけを話せば良い",
      "自分の役割を伝えつつ相手への関心や敬意を示す",
      "長く話すことが重要だ",
      "相手の話は聞かなくて良い",
    ],
    ans: 1,
    exp: {
      id: "自己紹介 = perkenalan diri, 役割 = peran, 専門分野 = bidang keahlian, 敬意 = rasa hormat",
      en: "自己紹介 = self-introduction, 役割 = role, 専門分野 = area of expertise, 敬意 = respect",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "SNSでの自己紹介では、プロフィール写真や自己紹介文が第一印象を決める重要な要素となる。特にビジネスSNSでは、専門性や信頼性を伝えることが求められる。",
    hint: {
      id: "Dalam perkenalan di SNS, foto profil dan teks perkenalan menjadi elemen penting yang menentukan kesan pertama. Terutama di SNS bisnis, diperlukan untuk menyampaikan profesionalisme dan keandalan.",
      en: "In social media introductions, the profile photo and bio text are key elements that determine first impressions. Especially on business social media, conveying professionalism and reliability is essential.",
    },
    q: {
      id: "Apa yang penting dalam perkenalan di SNS bisnis?",
      en: "What is important in business social media introductions?",
    },
    opts: [
      "写真は気にしなくて良い",
      "プロフィール写真と自己紹介文で専門性や信頼性を伝える",
      "自己紹介文は不要だ",
      "プライベートな写真が良い",
    ],
    ans: 1,
    exp: {
      id: "SNS = media sosial, プロフィール写真 = foto profil, 第一印象 = kesan pertama, 専門性 = profesionalisme",
      en: "SNS = social media, プロフィール写真 = profile photo, 第一印象 = first impression, 専門性 = professionalism",
    },
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "異文化間でのコミュニケーションにおいては、自分の前提や固定観念をいったん脇に置き、相手の立場や背景を理解しようとする姿勢が不可欠である。",
    hint: {
      id: "Dalam komunikasi lintas budaya, sikap untuk mengesampingkan asumsi dan prasangka sendiri serta berusaha memahami posisi dan latar belakang lawan bicara sangat penting.",
      en: "In cross-cultural communication, setting aside one's own assumptions and biases while trying to understand the other person's position and background is very important.",
    },
    q: {
      id: "Apa yang penting dalam komunikasi lintas budaya?",
      en: "What is important in cross-cultural communication?",
    },
    opts: [
      "自分の考えを押し通す",
      "自分の前提を脇に置き相手の立場を理解する",
      "相手の意見は聞かなくて良い",
      "固定観念を大事にする",
    ],
    ans: 1,
    exp: {
      id: "異文化間 = lintas budaya, 前提 = asumsi, 固定観念 = prasangka, 立場 = posisi",
      en: "異文化間 = cross-cultural, 前提 = assumption, 固定観念 = stereotype, 立場 = position",
    },
  },
];
const JLPT_DATA = {
  N5: {
    desc: "Soal listening JLPT N5 — tingkat dasar, kosakata dan kalimat sederhana dengan situasi sehari-hari",
    cats: ["もんだい1", "もんだい2", "もんだい3", "もんだい4", "もんだい5"],
    items: [
      // ============================================
      // もんだい1 — Pemahaman Informasi (5 soal)
      // ============================================
      {
        id: "n5_1",
        title: "もんだい1 — Soal 1",
        jp: "あしたは えいがを みに いきます。ともだちと いっしょに いきます。",
        hint: { id: "Besok pergi menonton film. Pergi bersama teman.", en: "Tomorrow, going to watch a movie. Going together with a friend.", ja: "明日は映画を見に行きます。友達と一緒に行きます。", zh: "明天去看电影。和朋友一起去。", ko: "내일 영화를 보러 갑니다. 친구와 함께 갑니다.", vi: "Ngày mai đi xem phim. Đi cùng với bạn.", my: "မနက်ဖြန် ရုပ်ရှင်ကြည့်ဖို့ သွားမယ်။ သူငယ်ချင်းနဲ့ အတူသွားမယ်။", ne: "भोलि चलचित्र हेर्न जान्छु। साथीसँग सँगै जान्छु।", ru: "Завтра иду смотреть фильм. Иду вместе с другом.", si: "හෙට චිත්‍රපටයක් බලන්න යනවා. යාළුවෙක් එක්ක එකට යනවා." },
        choices: [
          "あした ひとりで えいがを みる",
          "あした ともだちと えいがを みる",
          "あした えいがを みない",
          "あした うちで えいがを みる",
        ],
        answer: 1,
        explanation: { id: "ともだちと = dengan teman, いっしょに = bersama-sama", en: "ともだちと = with a friend, いっしょに = together", ja: "ともだちと＝友達と、いっしょに＝一緒に", zh: "ともだちと＝和朋友，いっしょに＝一起", ko: "ともだちと＝친구와, いっしょに＝함께", vi: "ともだちと = với bạn, いっしょに = cùng nhau", my: "ともだちと = သူငယ်ချင်းနဲ့, いっしょに = အတူတူ", ne: "ともだちと = साथीसँग, いっしょに = सँगै", ru: "ともだちと = с другом, いっしょに = вместе", si: "ともだちと = යාළුවා සමඟ, いっしょに = එකට" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_2",
        title: "もんだい1 — Soal 2",
        jp: "まいあさ 6じに おきます。そして、7じに あさごはんを たべます。",
        hint: { id: "Setiap pagi bangun jam 6. Lalu, jam 7 makan sarapan.", en: "Wakes up at 6 every morning. Then eats breakfast at 7.", ja: "毎朝6時に起きます。そして、7時に朝ごはんを食べます。", zh: "每天早上6点起床。然后7点吃早饭。", ko: "매일 아침 6시에 일어납니다. 그리고 7시에 아침을 먹습니다.", vi: "Mỗi sáng thức dậy lúc 6 giờ. Sau đó ăn sáng lúc 7 giờ.", my: "နံနက်တိုင်း ၆ နာရီမှာ နိုးတယ်။ ပြီးတော့ ၇ နာရီမှာ မနက်စာစားတယ်။", ne: "हरेक बिहान ६ बजे उठ्छु। त्यसपछि ७ बजे बिहानको खाजा खान्छु।", ru: "Каждое утро встаю в 6. Затем в 7 завтракаю.", si: "හැම උදෙයම 6ට නැගිටිනවා. ඊට පස්සේ 7ට උදේ කෑම කනවා." },
        choices: [
          "6じに おきて、7じに あさごはんを たべる",
          "7じに おきて、6じに あさごはんを たべる",
          "あさごはんを たべない",
          "6じに あさごはんを たべる",
        ],
        answer: 0,
        explanation:
          { id: "まいあさ = setiap pagi, おきます = bangun, あさごはん = sarapan", en: "まいあさ = every morning, おきます = wake up, あさごはん = breakfast", ja: "まいあさ＝毎朝、おきます＝起きます、あさごはん＝朝ごはん", zh: "まいあさ＝每天早上，おきます＝起床，あさごはん＝早饭", ko: "まいあさ＝매일 아침, おきます＝일어나다, あさごはん＝아침밥", vi: "まいあさ = mỗi sáng, おきます = thức dậy, あさごはん = bữa sáng", my: "まいあさ = နံနက်တိုင်း, おきます = နိုးသည်, あさごはん = မနက်စာ", ne: "まいあさ = हरेक बिहान, おきます = उठ्नु, あさごはん = बिहानको खाना", ru: "まいあさ = каждое утро, おきます = вставать, あさごはん = завтрак", si: "まいあさ = හැම උදෙයම, おきます = නැගිටිනවා, あさごはん = උදේ කෑම" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_3",
        title: "もんだい1 — Soal 3",
        jp: "きょうは とても あついです。だから、プールに いきます。",
        hint: { id: "Hari ini sangat panas. Karena itu, pergi ke kolam renang.", en: "Today is very hot. So, going to the swimming pool.", ja: "今日はとても暑いです。だから、プールに行きます。", zh: "今天非常热。所以去游泳池。", ko: "오늘은 매우 덥습니다. 그래서 수영장에 갑니다.", vi: "Hôm nay rất nóng. Vì vậy đi bơi.", my: "ဒီနေ့ အရမ်းပူတယ်။ ဒါကြောင့် ရေကူးကန်ကို သွားမယ်။", ne: "आज धेरै गर्मी छ। त्यसैले, पौडी पोखरीमा जान्छु।", ru: "Сегодня очень жарко. Поэтому иду в бассейн.", si: "අද ගොඩක් රස්නෙයි. ඒ නිසා පිහිනුම් තටාකයට යනවා." },
        choices: [
          "きょうは さむい",
          "きょうは あついので プールに いく",
          "プールに いかない",
          "あした プールに いく",
        ],
        answer: 1,
        explanation:
          { id: "あつい = panas, だから = karena itu, プール = kolam renang", en: "あつい = hot, だから = so/therefore, プール = swimming pool", ja: "あつい＝暑い、だから＝だから、プール＝プール", zh: "あつい＝热，だから＝所以，プール＝游泳池", ko: "あつい＝덥다, だから＝그래서, プール＝수영장", vi: "あつい = nóng, だから = vì vậy, プール = hồ bơi", my: "あつい = ပူသည်, だから = ဒါကြောင့်, プール = ရေကူးကန်", ne: "あつい = गर्मी, だから = त्यसैले, プール = पौडी पोखरी", ru: "あつい = жарко, だから = поэтому, プール = бассейн", si: "あつい = රස්නෙයි, だから = ඒ නිසා, プール = පිහිනුම් තටාකය" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_4",
        title: "もんだい1 — Soal 4",
        jp: "わたしの いえは えきの ちかくに あります。あるいて 5ふん です。",
        hint: { id: "Rumah saya dekat stasiun. 5 menit berjalan kaki.", en: "My house is near the station. A 5-minute walk.", ja: "私の家は駅の近くです。歩いて5分です。", zh: "我家离车站很近。步行5分钟。", ko: "우리 집은 역 근처입니다. 걸어서 5분입니다.", vi: "Nhà tôi gần ga. Đi bộ 5 phút.", my: "ကျွန်တော့်အိမ်က ဘူတာနားမှာပါ။ လမ်းလျှောက် ၅ မိနစ်ပါ။", ne: "मेरो घर स्टेसनको नजिक छ। हिँडेर ५ मिनेट लाग्छ।", ru: "Мой дом рядом со станцией. 5 минут пешком.", si: "මගේ ගෙදර දුම්රිය ස්ථානයට ළඟයි. පයින් විනාඩි 5යි." },
        choices: [
          "いえは えきから とおい",
          "いえは えきの ちかくに ある",
          "いえは あるいて 10ふん かかる",
          "えきは いえの ちかくに ない",
        ],
        answer: 1,
        explanation:
          { id: "ちかく = dekat, あるいて = berjalan kaki, 5ふん = 5 menit", en: "ちかく = near, あるいて = on foot/walking, 5ふん = 5 minutes", ja: "ちかく＝近く、あるいて＝歩いて、5ふん＝5分", zh: "ちかく＝附近，あるいて＝步行，5ふん＝5分钟", ko: "ちかく＝근처, あるいて＝걸어서, 5ふん＝5분", vi: "ちかく = gần, あるいて = đi bộ, 5ふん = 5 phút", my: "ちかく = အနီး, あるいて = လမ်းလျှောက်၍, 5ふん = ၅ မိနစ်", ne: "ちかく = नजिक, あるいて = हिँडेर, 5ふん = ५ मिनेट", ru: "ちかく = рядом, あるいて = пешком, 5ふん = 5 минут", si: "ちかく = ළඟ, あるいて = පයින්, 5ふん = විනාඩි 5" },
        category: "transportasi",
        difficulty: 2,
      },
      {
        id: "n5_5",
        title: "もんだい1 — Soal 5",
        jp: "この レストランは とても にぎやかです。でも、たべものは おいしいです。",
        hint: { id: "Restoran ini sangat ramai. Tapi makanannya enak.", en: "This restaurant is very crowded. But the food is delicious.", ja: "このレストランはとてもにぎやかです。でも、食べ物はおいしいです。", zh: "这家餐厅非常热闹。但是食物很好吃。", ko: "이 레스토랑은 매우 붐빕니다. 하지만 음식은 맛있습니다.", vi: "Nhà hàng này rất đông đúc. Nhưng đồ ăn ngon.", my: "ဒီစားသောက်ဆိုင် အလွန်စည်ကားတယ်။ ဒါပေမယ့် အစားအစာ အရသာရှိတယ်။", ne: "यो रेस्टुरेन्ट धेरै भीडभाड छ। तर खाना मीठो छ।", ru: "В этом ресторане очень оживлённо. Но еда вкусная.", si: "මේ රෙස්ටොරන්ට ගොඩක් සෙනඟයි. ඒත් කෑම රසයි." },
        choices: [
          "レストランは しずかで たべものは まずい",
          "レストランは にぎやかで たべものは おいしい",
          "レストランは にぎやかで たべものは まずい",
          "レストランは しずかで たべものは おいしい",
        ],
        answer: 1,
        explanation: { id: "にぎやか = ramai, たべもの = makanan, おいしい = enak", en: "にぎやか = lively/crowded, たべもの = food, おいしい = delicious", ja: "にぎやか＝賑やか、たべもの＝食べ物、おいしい＝おいしい", zh: "にぎやか＝热闹，たべもの＝食物，おいしい＝好吃", ko: "にぎやか＝북적임, たべもの＝음식, おいしい＝맛있다", vi: "にぎやか = nhộn nhịp, たべもの = đồ ăn, おいしい = ngon", my: "にぎやか = စည်ကားသည်, たべもの = အစားအစာ, おいしい = အရသာရှိသည်", ne: "にぎやか = भीडभाड, たべもの = खाना, おいしい = मीठो", ru: "にぎやか = оживлённо, たべもの = еда, おいしい = вкусно", si: "にぎやか = සෙනඟ, たべもの = කෑම, おいしい = රසයි" },
        category: "makanan",
        difficulty: 2,
      },

      // ============================================
      // もんだい2 — Pemahaman Poin Penting (5 soal)
      // ============================================
      {
        id: "n5_6",
        title: "もんだい2 — Soal 1",
        jp: "A: すみません、いま なんじですか。B: 3じ 15ふんです。A: ありがとうございます。",
        hint: { id: "A: Permisi, sekarang jam berapa? B: Jam 3 lewat 15 menit. A: Terima kasih.", en: "A: Excuse me, what time is it now? B: It's 3:15. A: Thank you.", ja: "A：すみません、今何時ですか。B：3時15分です。A：ありがとうございます。", zh: "A：请问现在几点？B：3点15分。A：谢谢。", ko: "A: 실례합니다, 지금 몇 시입니까? B: 3시 15분입니다. A: 감사합니다.", vi: "A: Xin lỗi, bây giờ mấy giờ rồi? B: 3 giờ 15 phút. A: Cảm ơn.", my: "A: ဆောရီးလေ၊ အခု ဘယ်နှစ်နာရီလဲ။ B: ၃နာရီ ၁၅မိနစ်ပါ။ A: ကျေးဇူးတင်ပါတယ်။", ne: "A: माफ गर्नुहोस्, अहिले कति बज्यो? B: ३ बजेर १५ मिनेट भयो। A: धन्यवाद।", ru: "А: Извините, который сейчас час? Б: 3:15. А: Спасибо.", si: "A: සමාවෙන්න, දැන් වෙලාව කීයද? B: 3.15යි. A: ස්තූතියි." },
        choices: [
          "いま 2じ 15ふん だ",
          "いま 3じ 15ふん だ",
          "いま 4じ 15ふん だ",
          "いま 3じ だ",
        ],
        answer: 1,
        explanation: { id: "なんじ = jam berapa, 3じ15ふん = jam 3 lewat 15 menit", en: "なんじ = what time, 3じ15ふん = 3:15", ja: "なんじ＝何時、3じ15ふん＝3時15分", zh: "なんじ＝几点，3じ15ふん＝3点15分", ko: "なんじ＝몇 시, 3じ15ふん＝3시 15분", vi: "なんじ = mấy giờ, 3じ15ふん = 3 giờ 15 phút", my: "なんじ = ဘယ်နှစ်နာရီ, 3じ15ふん = ၃နာရီ ၁၅မိနစ်", ne: "なんじ = कति बजे, 3じ15ふん = ३ बजेर १५ मिनेट", ru: "なんじ = который час, 3じ15ふん = 3:15", si: "なんじ = කීයද, 3じ15ふん = 3.15" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_7",
        title: "もんだい2 — Soal 2",
        jp: "A: この ほんは たかいですか。B: いいえ、やすいです。500えんです。",
        hint: { id: "A: Apakah buku ini mahal? B: Tidak, murah. 500 yen.", en: "A: Is this book expensive? B: No, it's cheap. 500 yen.", ja: "A：この本は高いですか。B：いいえ、安いです。500円です。", zh: "A：这本书贵吗？B：不，便宜。500日元。", ko: "A: 이 책은 비쌉니까? B: 아니요, 쌉니다. 500엔입니다.", vi: "A: Quyển sách này đắt không? B: Không, rẻ. 500 yên.", my: "A: ဒီစာအုပ် စျေးကြီးလား။ B: မကြီးဘူး၊ ဈေးပါပဲ။ ယန်း ၅၀၀ ပါ။", ne: "A: यो किताब महँगो हो? B: होइन, सस्तो छ। ५०० येन।", ru: "А: Эта книга дорогая? Б: Нет, дешёвая. 500 иен.", si: "A: මේ පොත මිල අධිකයිද? B: නෑ, ලාභයි. යෙන් 500යි." },
        choices: [
          "ほんは たかい",
          "ほんは やすい",
          "ほんは 1000えん だ",
          "ほんは たかくないけど やすい",
        ],
        answer: 1,
        explanation: { id: "たかい = mahal, やすい = murah, 500えん = 500 yen", en: "たかい = expensive, やすい = cheap, 500えん = 500 yen", ja: "たかい＝高い、やすい＝安い、500えん＝500円", zh: "たかい＝贵，やすい＝便宜，500えん＝500日元", ko: "たかい＝비싸다, やすい＝싸다, 500えん＝500엔", vi: "たかい = đắt, やすい = rẻ, 500えん = 500 yên", my: "たかい = စျေးကြီးသည်, やすい = စျေးသက်သာသည်, 500えん = ယန်း ၅၀၀", ne: "たかい = महँगो, やすい = सस्तो, 500えん = ५०० येन", ru: "たかい = дорого, やすい = дёшево, 500えん = 500 иен", si: "たかい = මිල අධිකයි, やすい = ලාභයි, 500えん = යෙන් 500" },
        category: "belanja",
        difficulty: 2,
      },
      {
        id: "n5_8",
        title: "もんだい2 — Soal 3",
        jp: "A: きょうは なにを しますか。B: うちで べんきょうします。A: そうですか。",
        hint: { id: "A: Hari ini mau apa? B: Belajar di rumah. A: Begitu ya.", en: "A: What are you doing today? B: Studying at home. A: I see.", ja: "A：今日は何をしますか。B：家で勉強します。A：そうですか。", zh: "A：今天做什么？B：在家学习。A：这样啊。", ko: "A: 오늘 뭐 해요? B: 집에서 공부해요. A: 그렇군요.", vi: "A: Hôm nay làm gì? B: Học ở nhà. A: Vậy à.", my: "A: ဒီနေ့ ဘာလုပ်မလဲ။ B: အိမ်မှာ စာလေ့လာမယ်။ A: ဟုတ်လား။", ne: "A: आज के गर्ने? B: घरमा पढ्ने। A: अच्छा।", ru: "А: Что делаешь сегодня? Б: Учусь дома. А: Понятно.", si: "A: අද මොකද කරන්නේ? B: ගෙදර පාඩම් කරනවා. A: එහෙමද." },
        choices: [
          "きょう がいしゃで はたらく",
          "きょう うちで べんきょうする",
          "きょう ともだちと あそぶ",
          "きょう かいものに いく",
        ],
        answer: 1,
        explanation: { id: "なに = apa, うちで = di rumah, べんきょう = belajar", en: "なに = what, うちで = at home, べんきょう = study", ja: "なに＝何、うちで＝家で、べんきょう＝勉強", zh: "なに＝什么，うちで＝在家，べんきょう＝学习", ko: "なに＝무엇, うちで＝집에서, べんきょう＝공부", vi: "なに = gì, うちで = ở nhà, べんきょう = học tập", my: "なに = ဘာ, うちで = အိမ်မှာ, べんきょう = စာလေ့လာခြင်း", ne: "なに = के, うちで = घरमा, べんきょう = पढाइ", ru: "なに = что, うちで = дома, べんきょう = учёба", si: "なに = මොකද, うちで = ගෙදර, べんきょう = පාඩම්" },
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_9",
        title: "もんだい2 — Soal 4",
        jp: "A: この くつは あかくて きれいですね。B: そうですか。でも、ちいさいです。",
        hint: { id: "A: Sepatu ini merah dan cantik ya. B: Begitu ya. Tapi kecil.", en: "A: These shoes are red and pretty. B: I see. But small.", ja: "A：この靴は赤くてきれいですね。B：そうですね。でも小さいです。", zh: "A：这双鞋是红色的，很漂亮呢。B：是啊。但是小了。", ko: "A: 이 신발은 빨갛고 예쁘네요. B: 그렇네요. 하지만 작아요.", vi: "A: Đôi giày này đỏ và đẹp nhỉ. B: Đúng vậy. Nhưng nhỏ.", my: "A: ဒီဖိနပ် အနီရောင်ဖြစ်ပြီး လှတယ်နော်။ B: ဟုတ်တယ်။ ဒါပေမယ့် ငယ်တယ်။", ne: "A: यो जुत्ता रातो र राम्रो छ नि। B: हो नि। तर सानो छ।", ru: "А: Эти туфли красные и красивые. Б: Да. Но маленькие.", si: "A: මේ සපත්තු රතුයි ලස්සනයි නේද. B: ඔව්. ඒත් පොඩියි." },
        choices: [
          "くつは あかくて おおきい",
          "くつは あおくて ちいさい",
          "くつは あかくて ちいさい",
          "くつは くろくて おおきい",
        ],
        answer: 2,
        explanation: { id: "あかい = merah, きれい = cantik, ちいさい = kecil", en: "あかい = red, きれい = pretty, ちいさい = small", ja: "あかい＝赤い、きれい＝きれい、ちいさい＝小さい", zh: "あかい＝红色，きれい＝漂亮，ちいさい＝小", ko: "あかい＝빨갛다, きれい＝예쁘다, ちいさい＝작다", vi: "あかい = đỏ, きれい = đẹp, ちいさい = nhỏ", my: "あかい = အနီရောင်, きれい = လှသည်, ちいさい = ငယ်သည်", ne: "あかい = रातो, きれい = राम्रो, ちいさい = सानो", ru: "あかい = красный, きれい = красивый, ちいさい = маленький", si: "あかい = රතු, きれい = ලස්සන, ちいさい = පොඩි" },
        category: "belanja",
        difficulty: 2,
      },
      {
        id: "n5_10",
        title: "もんだい2 — Soal 5",
        jp: "A: あした なにを しますか。B: ともだちと こうえんに いきます。",
        hint: { id: "A: Besok mau apa? B: Pergi ke taman bersama teman.", en: "A: What will you do tomorrow? B: Going to the park with a friend.", ja: "A：明日は何をしますか。B：友達と公園に行きます。", zh: "A：明天做什么？B：和朋友去公园。", ko: "A: 내일 뭐 해요? B: 친구와 공원에 가요.", vi: "A: Ngày mai làm gì? B: Đi công viên với bạn.", my: "A: မနက်ဖြန် ဘာလုပ်မလဲ။ B: သူငယ်ချင်းနဲ့ ပန်းခြံသွားမယ်။", ne: "A: भोलि के गर्ने? B: साथीसँग पार्कमा जाने।", ru: "А: Что будешь делать завтра? Б: Пойду в парк с другом.", si: "A: හෙට මොකද කරන්නේ? B: යාළුවෙක් එක්ක උද්‍යානයට යනවා." },
        choices: [
          "あした ひとりで こうえんに いく",
          "あした ともだちと こうえんに いく",
          "あした こうえんに いかない",
          "あした かいものに いく",
        ],
        answer: 1,
        explanation:
          { id: "あした = besok, ともだちと = dengan teman, こうえん = taman", en: "あした = tomorrow, ともだちと = with a friend, こうえん = park", ja: "あした＝明日、ともだちと＝友達と、こうえん＝公園", zh: "あした＝明天，ともだちと＝和朋友，こうえん＝公园", ko: "あした＝내일, ともだちと＝친구와, こうえん＝공원", vi: "あした = ngày mai, ともだちと = với bạn, こうえん = công viên", my: "あした = မနက်ဖြန်, ともだちと = သူငယ်ချင်းနဲ့, こうえん = ပန်းခြံ", ne: "あした = भोलि, ともだちと = साथीसँग, こうえん = पार्क", ru: "あした = завтра, ともだちと = с другом, こうえん = парк", si: "あした = හෙට, ともだちと = යාළුවා සමඟ, こうえん = උද්‍යානය" },
        category: "kehidupan",
        difficulty: 2,
      },

      // ============================================
      // もんだい3 — Pemahaman Situasi (5 soal)
      // ============================================
      {
        id: "n5_11",
        title: "もんだい3 — Soal 1",
        jp: "まいあさ、7じに おきます。あさごはんを たべて、8じに がっこうに いきます。",
        hint: { id: "Setiap pagi, bangun jam 7. Makan sarapan, lalu jam 8 pergi ke sekolah.", en: "Wakes up at 7 every morning. Eats breakfast, then goes to school at 8.", ja: "毎朝7時に起きます。朝ごはんを食べて、8時に学校に行きます。", zh: "每天早上7点起床。吃早饭后8点去学校。", ko: "매일 아침 7시에 일어납니다. 아침을 먹고 8시에 학교에 갑니다.", vi: "Mỗi sáng thức dậy lúc 7 giờ. Ăn sáng rồi 8 giờ đi học.", my: "နံနက်တိုင်း ၇နာရီမှာ နိုးတယ်။ မနက်စာစားပြီး ၈နာရီမှာ ကျောင်းသွားတယ်။", ne: "हरेक बिहान ७ बजे उठ्छु। बिहानको खाना खाएर ८ बजे स्कूल जान्छु।", ru: "Каждое утро встаю в 7. Завтракаю, затем в 8 иду в школу.", si: "හැම උදෙයම 7ට නැගිටිනවා. උදේ කෑම කාලා 8ට පාසලට යනවා." },
        choices: [
          "7じに おきて、あさごはんを たべて、8じに がっこうに いく",
          "8じに おきて、あさごはんを たべて、9じに がっこうに いく",
          "あさごはんを たべないで がっこうに いく",
          "7じに がっこうに いく",
        ],
        answer: 0,
        explanation:
          { id: "まいあさ = setiap pagi, あさごはん = sarapan, がっこう = sekolah", en: "まいあさ = every morning, あさごはん = breakfast, がっこう = school", ja: "まいあさ＝毎朝、あさごはん＝朝ごはん、がっこう＝学校", zh: "まいあさ＝每天早上，あさごはん＝早饭，がっこう＝学校", ko: "まいあさ＝매일 아침, あさごはん＝아침밥, がっこう＝학교", vi: "まいあさ = mỗi sáng, あさごはん = bữa sáng, がっこう = trường học", my: "まいあさ = နံနက်တိုင်း, あさごはん = မနက်စာ, がっこう = ကျောင်း", ne: "まいあさ = हरेक बिहान, あさごはん = बिहानको खाना, がっこう = स्कूल", ru: "まいあさ = каждое утро, あさごはん = завтрак, がっこう = школа", si: "まいあさ = හැම උදෙයම, あさごはん = උදේ කෑම, がっこう = පාසල" },
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_12",
        title: "もんだい3 — Soal 2",
        jp: "きょうは ともだちの たんじょうびです。だから、けーきを かいました。",
        hint: { id: "Hari ini ulang tahun teman. Karena itu, membeli kue.", en: "Today is a friend's birthday. So, buying a cake.", ja: "今日は友達の誕生日です。だから、ケーキを買います。", zh: "今天是朋友的生日。所以买蛋糕。", ko: "오늘은 친구 생일입니다. 그래서 케이크를 삽니다.", vi: "Hôm nay là sinh nhật bạn. Vì vậy mua bánh kem.", my: "ဒီနေ့ သူငယ်ချင်း မွေးနေ့ပါ။ ဒါကြောင့် ကိတ်မုန့်ဝယ်မယ်။", ne: "आज साथीको जन्मदिन हो। त्यसैले, केक किन्छु।", ru: "Сегодня день рождения друга. Поэтому покупаю торт.", si: "අද යාළුවෙකුගේ උපන් දිනයයි. ඒ නිසා කේක් එකක් ගන්නවා." },
        choices: [
          "きょうは ともだちの たんじょうびで、けーきを かった",
          "きょうは ともだちの たんじょうびじゃない",
          "けーきを つくった",
          "プレゼントを かった",
        ],
        answer: 0,
        explanation:
          { id: "たんじょうび = ulang tahun, だから = karena itu, けーき = kue", en: "たんじょうび = birthday, だから = so, けーき = cake", ja: "たんじょうび＝誕生日、だから＝だから、けーき＝ケーキ", zh: "たんじょうび＝生日，だから＝所以，けーき＝蛋糕", ko: "たんじょうび＝생일, だから＝그래서, けーき＝케이크", vi: "たんじょうび = sinh nhật, だから = vì vậy, けーき = bánh kem", my: "たんじょうび = မွေးနေ့, だから = ဒါကြောင့်, けーき = ကိတ်မုန့်", ne: "たんじょうび = जन्मदिन, だから = त्यसैले, けーき = केक", ru: "たんじょうび = день рождения, だから = поэтому, けーき = торт", si: "たんじょうび = උපන් දිනය, だから = ඒ නිසා, けーき = කේක්" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_13",
        title: "もんだい3 — Soal 3",
        jp: "あしたは にちようびです。だから、がっこうは やすみです。ともだちと あそびます。",
        hint: { id: "Besok hari Minggu. Karena itu, sekolah libur. Akan bermain dengan teman.", en: "Tomorrow is Sunday. So, school is off. Will play with friends.", ja: "明日は日曜日です。だから、学校は休みです。友達と遊びます。", zh: "明天是星期日。所以学校放假。和朋友一起玩。", ko: "내일은 일요일입니다. 그래서 학교는 쉽니다. 친구와 놉니다.", vi: "Ngày mai là Chủ nhật. Vì vậy nghỉ học. Sẽ chơi với bạn.", my: "မနက်ဖြန် တနင်္ဂနွေနေ့ပါ။ ဒါကြောင့် ကျောင်းပိတ်ပါတယ်။ သူငယ်ချင်းနဲ့ ကစားမယ်။", ne: "भोलि आइतबार हो। त्यसैले, स्कूल बिदा छ। साथीहरूसँग खेल्छु।", ru: "Завтра воскресенье. Поэтому в школе выходной. Буду играть с друзьями.", si: "හෙට ඉරිදායි. ඒ නිසා පාසල නෑ. යාළුවන් එක්ක සෙල්ලම් කරනවා." },
        choices: [
          "あした がっこうに いく",
          "あした がっこうが やすみで ともだちと あそぶ",
          "あした ともだちと べんきょうする",
          "あした うちで ねる",
        ],
        answer: 1,
        explanation: { id: "にちようび = Minggu, やすみ = libur, あそぶ = bermain", en: "にちようび = Sunday, やすみ = day off, あそぶ = to play", ja: "にちようび＝日曜日、やすみ＝休み、あそぶ＝遊ぶ", zh: "にちようび＝星期日，やすみ＝休息，あそぶ＝玩", ko: "にちようび＝일요일, やすみ＝휴일, あそぶ＝놀다", vi: "にちようび = Chủ nhật, やすみ = nghỉ, あそぶ = chơi", my: "にちようび = တနင်္ဂနွေနေ့, やすみ = ပိတ်ရက်, あそぶ = ကစားသည်", ne: "にちようび = आइतबार, やすみ = बिदा, あそぶ = खेल्नु", ru: "にちようび = воскресенье, やすみ = выходной, あそぶ = играть", si: "にちようび = ඉරිදා, やすみ = නිවාඩුව, あそぶ = සෙල්ලම් කරනවා" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_14",
        title: "もんだい3 — Soal 4",
        jp: "わたしは いま スーパーに います。くだものと やさいを かいます。",
        hint: { id: "Saya sekarang di supermarket. Membeli buah dan sayur.", en: "I'm at the supermarket now. Buying fruit and vegetables.", ja: "今、スーパーにいます。果物と野菜を買います。", zh: "我现在在超市。买水果和蔬菜。", ko: "지금 슈퍼마켓에 있습니다. 과일과 채소를 삽니다.", vi: "Bây giờ tôi đang ở siêu thị. Mua trái cây và rau.", my: "အခု စူပါမားကတ်မှာ ရှိတယ်။ သစ်သီးနဲ့ ဟင်းသီးဟင်းရွက် ဝယ်မယ်။", ne: "अहिले सुपरमार्केटमा छु। फलफूल र तरकारी किन्छु।", ru: "Сейчас я в супермаркете. Покупаю фрукты и овощи.", si: "දැන් සුපර්මාකට් එකේ ඉන්නවා. පළතුරු සහ එළවලු ගන්නවා." },
        choices: [
          "いま スーパーに いて、くだものと やさいを かう",
          "いま デパートに いて、くつを かう",
          "いま スーパーに いて、ほんを かう",
          "いま うちに いる",
        ],
        answer: 0,
        explanation: { id: "スーパー = supermarket, くだもの = buah, やさい = sayur", en: "スーパー = supermarket, くだもの = fruit, やさい = vegetables", ja: "スーパー＝スーパー、くだもの＝果物、やさい＝野菜", zh: "スーパー＝超市，くだもの＝水果，やさい＝蔬菜", ko: "スーパー＝슈퍼마켓, くだもの＝과일, やさい＝채소", vi: "スーパー = siêu thị, くだもの = trái cây, やさい = rau", my: "スーパー = စူပါမားကတ်, くだもの = သစ်သီး, やさい = ဟင်းသီးဟင်းရွက်", ne: "スーパー = सुपरमार्केट, くだもの = फलफूल, やさい = तरकारी", ru: "スーパー = супермаркет, くだもの = фрукты, やさい = овощи", si: "スーパー = සුපර්මාකට්, くだもの = පළතුරු, やさい = එළවලු" },
        category: "belanja",
        difficulty: 2,
      },
      {
        id: "n5_15",
        title: "もんだい3 — Soal 5",
        jp: "まいばん、9じに ねます。でも、きょうは しゅくだいが おおいので、10じに ねます。",
        hint: { id: "Setiap malam, tidur jam 9. Tapi hari ini PR banyak, jadi tidur jam 10.", en: "Sleeps at 9 every night. But today lots of homework, so sleeps at 10.", ja: "毎晩9時に寝ます。でも今日は宿題が多いので、10時に寝ます。", zh: "每晚9点睡觉。但今天作业多，所以10点睡。", ko: "매일 밤 9시에 잡니다. 하지만 오늘은 숙제가 많아서 10시에 잡니다.", vi: "Mỗi tối ngủ lúc 9 giờ. Nhưng hôm nay bài tập nhiều nên ngủ lúc 10 giờ.", my: "ညတိုင်း ၉နာရီမှာ အိပ်တယ်။ ဒါပေမယ့် ဒီနေ့ အိမ်စာများလို့ ၁၀နာရီမှာ အိပ်မယ်။", ne: "हरेक राति ९ बजे सुत्छु। तर आज गृहकार्य धेरै भएकोले १० बजे सुत्छु।", ru: "Каждый вечер ложусь спать в 9. Но сегодня много домашки, поэтому лягу в 10.", si: "හැම රාත්‍රියක්ම 9ට නිදාගන්නවා. ඒත් අද වැඩිය ගෙදර වැඩ නිසා 10ට නිදාගන්නවා." },
        choices: [
          "まいばん 10じに ねる",
          "きょう 10じに ねる",
          "きょう しゅくだいが すくない",
          "まいばん 9じに おきる",
        ],
        answer: 1,
        explanation: { id: "まいばん = setiap malam, ねます = tidur, しゅくだい = PR", en: "まいばん = every night, ねます = to sleep, しゅくだい = homework", ja: "まいばん＝毎晩、ねます＝寝ます、しゅくだい＝宿題", zh: "まいばん＝每晚，ねます＝睡觉，しゅくだい＝作业", ko: "まいばん＝매일 밤, ねます＝잡니다, しゅくだい＝숙제", vi: "まいばん = mỗi tối, ねます = đi ngủ, しゅくだい = bài tập về nhà", my: "まいばん = ညတိုင်း, ねます = အိပ်သည်, しゅくだい = အိမ်စာ", ne: "まいばん = हरेक राति, ねます = सुत्नु, しゅくだい = गृहकार्य", ru: "まいばん = каждый вечер, ねます = спать, しゅくだい = домашнее задание", si: "まいばん = හැම රාත්‍රියක්ම, ねます = නිදාගන්නවා, しゅくだい = ගෙදර වැඩ" },
        category: "sekolah",
        difficulty: 2,
      },

      // ============================================
      // もんだい4 — Pemahaman Ekspresi (5 soal)
      // ============================================
      {
        id: "n5_16",
        title: "もんだい4 — Soal 1",
        jp: "A: すみません、えきは どこですか。B: まっすぐ いって、みぎに まがってください。A: ありがとうございます。",
        hint: { id: "A: Permisi, stasiun di mana? B: Jalan lurus, lalu belok kanan. A: Terima kasih.", en: "A: Excuse me, where's the station? B: Go straight, then turn right. A: Thank you.", ja: "A：すみません、駅はどこですか。B：まっすぐ行って、右に曲がってください。A：ありがとうございます。", zh: "A：请问车站在哪里？B：直走然后右转。A：谢谢。", ko: "A: 실례합니다, 역이 어디예요? B: 곧장 가서 오른쪽으로 도세요. A: 감사합니다.", vi: "A: Xin lỗi, ga ở đâu? B: Đi thẳng rồi rẽ phải. A: Cảm ơn.", my: "A: ဆောရီးလေ၊ ဘူတာက ဘယ်နားလဲ။ B: တည့်တည့်သွားပြီး ညာဘက်ကွေ့ပါ။ A: ကျေးဇူးတင်ပါတယ်။", ne: "A: माफ गर्नुहोस्, स्टेसन कहाँ छ? B: सिधा गएर दायाँ मोड्नुहोस्। A: धन्यवाद।", ru: "А: Извините, где станция? Б: Идите прямо, потом направо. А: Спасибо.", si: "A: සමාවෙන්න, ස්ටේෂන් එක කොහෙද? B: කෙළින්ම ගිහින් දකුණට හැරෙන්න. A: ස්තූතියි." },
        choices: [
          "えきは ひだりに ある",
          "まっすぐ いって みぎに まがる",
          "えきは とおい",
          "みぎに まがってから まっすぐ",
        ],
        answer: 1,
        explanation: { id: "まっすぐ = lurus, みぎ = kanan, まがる = belok", en: "まっすぐ = straight, みぎ = right, まがる = to turn", ja: "まっすぐ＝まっすぐ、みぎ＝右、まがる＝曲がる", zh: "まっすぐ＝直走，みぎ＝右边，まがる＝转弯", ko: "まっすぐ＝곧장, みぎ＝오른쪽, まがる＝돌다", vi: "まっすぐ = thẳng, みぎ = bên phải, まがる = rẽ", my: "まっすぐ = တည့်တည့်, みぎ = ညာဘက်, まがる = ကွေ့သည်", ne: "まっすぐ = सिधा, みぎ = दायाँ, まがる = मोड्नु", ru: "まっすぐ = прямо, みぎ = направо, まがる = поворачивать", si: "まっすぐ = කෙළින්ම, みぎ = දකුණ, まがる = හැරෙනවා" },
        category: "transportasi",
        difficulty: 2,
      },
      {
        id: "n5_17",
        title: "もんだい4 — Soal 2",
        jp: "A: これは なんですか。B: それは にほんごの ほんです。A: そうですか。",
        hint: { id: "A: Ini apa? B: Itu buku bahasa Jepang. A: Begitu ya.", en: "A: What's this? B: That's a Japanese book. A: I see.", ja: "A：これは何ですか。B：それは日本語の本です。A：そうですか。", zh: "A：这是什么？B：那是日语书。A：这样啊。", ko: "A: 이것은 무엇입니까? B: 그것은 일본어 책입니다. A: 그렇군요.", vi: "A: Đây là gì? B: Đó là sách tiếng Nhật. A: Vậy à.", my: "A: ဒါ ဘာလဲ။ B: ဒါက ဂျပန်စာအုပ်ပါ။ A: ဟုတ်လား။", ne: "A: यो के हो? B: त्यो जापानी भाषाको किताब हो। A: अच्छा।", ru: "А: Что это? Б: Это учебник японского. А: Понятно.", si: "A: මේක මොකක්ද? B: ඒක ජපන් පොතක්. A: එහෙමද." },
        choices: [
          "これは えいごの ほん だ",
          "それは にほんごの ほん だ",
          "これは にほんごの ほん だ",
          "それは えいごの ほん だ",
        ],
        answer: 1,
        explanation: { id: "なん = apa, にほんご = bahasa Jepang, ほん = buku", en: "なん = what, にほんご = Japanese language, ほん = book", ja: "なん＝何、にほんご＝日本語、ほん＝本", zh: "なん＝什么，にほんご＝日语，ほん＝书", ko: "なん＝무엇, にほんご＝일본어, ほん＝책", vi: "なん = gì, にほんご = tiếng Nhật, ほん = sách", my: "なん = ဘာ, にほんご = ဂျပန်စာ, ほん = စာအုပ်", ne: "なん = के, にほんご = जापानी भाषा, ほん = किताब", ru: "なん = что, にほんご = японский язык, ほん = книга", si: "なん = මොකක්ද, にほんご = ජපන් භාෂාව, ほん = පොත" },
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_18",
        title: "もんだい4 — Soal 3",
        jp: "A: あの ひと は だれですか。B: わたしの せんせいです。A: ああ、そうですか。",
        hint: { id: "A: Orang itu siapa? B: Guru saya. A: Oh, begitu ya.", en: "A: Who is that person? B: My teacher. A: Oh, I see.", ja: "A：あの人は誰ですか。B：私の先生です。A：ああ、そうですか。", zh: "A：那个人是谁？B：是我的老师。A：哦，这样啊。", ko: "A: 저 사람은 누구예요? B: 제 선생님이에요. A: 아, 그렇군요.", vi: "A: Người đó là ai? B: Là giáo viên của tôi. A: À, vậy à.", my: "A: အဲဒီလူက ဘယ်သူလဲ။ B: ကျွန်တော့်ဆရာပါ။ A: အာ ဟုတ်လား။", ne: "A: त्यो मान्छे को हो? B: मेरो शिक्षक हो। A: ओहो, अच्छा।", ru: "А: Кто этот человек? Б: Это мой учитель. А: А, понятно.", si: "A: ඒ කවුද? B: මගේ ගුරුතුමා. A: ආ, එහෙමද." },
        choices: [
          "あの ひと は せんせい だ",
          "あの ひと は がくせい だ",
          "あの ひと は ともだち だ",
          "あの ひと は かぞく だ",
        ],
        answer: 0,
        explanation: { id: "だれ = siapa, せんせい = guru", en: "だれ = who, せんせい = teacher", ja: "だれ＝誰、せんせい＝先生", zh: "だれ＝谁，せんせい＝老师", ko: "だれ＝누구, せんせい＝선생님", vi: "だれ = ai, せんせい = giáo viên", my: "だれ = ဘယ်သူ, せんせい = ဆရာ", ne: "だれ = को, せんせい = शिक्षक", ru: "だれ = кто, せんせい = учитель", si: "だれ = කවුද, せんせい = ගුරුතුමා" },
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_19",
        title: "もんだい4 — Soal 4",
        jp: "A: きょうは いい てんきですね。B: そうですね。さんぽに いきませんか。A: いいですね。いきましょう。",
        hint: { id: "A: Cuaca bagus ya hari ini. B: Ya. Mau pergi jalan-jalan? A: Bagus. Ayo pergi.", en: "A: Nice weather today, isn't it? B: Yes. Want to go for a walk? A: Great. Let's go.", ja: "A：今日はいい天気ですね。B：はい。散歩に行きませんか。A：いいですね。行きましょう。", zh: "A：今天天气真好呢。B：是的。要去散步吗？A：好啊。走吧。", ko: "A: 오늘 날씨 좋네요. B: 네. 산책하러 갈까요? A: 좋아요. 갑시다.", vi: "A: Hôm nay thời tiết đẹp nhỉ. B: Vâng. Đi dạo không? A: Được đó. Đi thôi.", my: "A: ဒီနေ့ ရာသီဥတု ကောင်းတယ်နော်။ B: ဟုတ်ကဲ့။ ကျင်း တစ်ပတ်လှည့်ကြမလား။ A: ကောင်းတယ်။ သွားကြမယ်။", ne: "A: आज मौसम राम्रो छ नि। B: हो। घुम्न जाने? A: राम्रो। जाऔं।", ru: "А: Сегодня хорошая погода, правда? Б: Да. Пойдём гулять? А: Отлично. Пойдём.", si: "A: අද කාලගුණය හොඳයි නේද. B: ඔව්. ඇවිදින්න යමුද. A: හොඳයි. යමු." },
        choices: [
          "てんきが わるいので さんぽに いかない",
          "てんきが いいので さんぽに いく",
          "さんぽに いかない",
          "うちで ねる",
        ],
        answer: 1,
        explanation:
          { id: "てんき = cuaca, さんぽ = jalan-jalan, いきましょう = ayo pergi", en: "てんき = weather, さんぽ = walk, いきましょう = let's go", ja: "てんき＝天気、さんぽ＝散歩、いきましょう＝行きましょう", zh: "てんき＝天气，さんぽ＝散步，いきましょう＝走吧", ko: "てんき＝날씨, さんぽ＝산책, いきましょう＝갑시다", vi: "てんき = thời tiết, さんぽ = đi dạo, いきましょう = đi thôi", my: "てんき = ရာသီဥတု, さんぽ = ကျင်းလှည့်ခြင်း, いきましょう = သွားကြမယ်", ne: "てんき = मौसम, さんぽ = हिँडडुल, いきましょう = जाऔं", ru: "てんき = погода, さんぽ = прогулка, いきましょう = пойдём", si: "てんき = කාලගුණය, さんぽ = ඇවිදීම, いきましょう = යමු" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_20",
        title: "もんだい4 — Soal 5",
        jp: "A: あした、ひまですか。B: いいえ、あしたは いそがしいです。A: そうですか。じゃあ、こんど また。",
        hint: { id: "A: Besok senggang? B: Tidak, besok sibuk. A: Begitu ya. Kalau begitu lain kali.", en: "A: Free tomorrow? B: No, busy tomorrow. A: I see. Maybe next time.", ja: "A：明日は暇ですか。B：いいえ、明日は忙しいです。A：そうですか。じゃあ、今度。", zh: "A：明天有空吗？B：不，明天很忙。A：这样啊。那下次吧。", ko: "A: 내일 한가해요? B: 아니요, 내일 바빠요. A: 그렇군요. 그럼 다음에.", vi: "A: Ngày mai rảnh không? B: Không, mai bận. A: Vậy à. Vậy lần sau nhé.", my: "A: မနက်ဖြန် အားလား။ B: မအားဘူး၊ မနက်ဖြန် အလုပ်များတယ်။ A: ဟုတ်လား။ ဒါဆို နောက်တစ်ကြိမ်။", ne: "A: भोलि फुर्सद छ? B: छैन, भोलि व्यस्त छु। A: अच्छा। त्यसो भए फेरि कहिल्यै।", ru: "А: Завтра свободен? Б: Нет, завтра занят. А: Понятно. Тогда в другой раз.", si: "A: හෙට ෆ්‍රී ද? B: නෑ, හෙට කාර්යබහුලයි. A: එහෙමද. එහෙනම් ලඟදිම." },
        choices: [
          "あした ひまだ",
          "あした いそがしい",
          "あした あそぶ",
          "あした べんきょうする",
        ],
        answer: 1,
        explanation: { id: "ひま = senggang, いそがしい = sibuk, こんど = lain kali", en: "ひま = free time, いそがしい = busy, こんど = next time", ja: "ひま＝暇、いそがしい＝忙しい、こんど＝今度", zh: "ひま＝空闲，いそがしい＝忙碌，こんど＝下次", ko: "ひま＝한가함, いそがしい＝바쁨, こんど＝다음번", vi: "ひま = rảnh rỗi, いそがしい = bận rộn, こんど = lần sau", my: "ひま = အားချိန်, いそがしい = အလုပ်များသည်, こんど = နောက်တစ်ကြိမ်", ne: "ひま = फुर्सद, いそがしい = व्यस्त, こんど = अर्को पटक", ru: "ひま = свободное время, いそがしい = занятой, こんど = в следующий раз", si: "ひま = නිදහස් වේලාව, いそがしい = කාර්යබහුල, こんど = ලඟදිම" },
        category: "kehidupan",
        difficulty: 2,
      },

      // ============================================
      // もんだい5 — Pemahaman Instruksi (5 soal)
      // ============================================
      {
        id: "n5_21",
        title: "もんだい5 — Soal 1",
        jp: "この くすりは いちにち 2かい、あさと ばんに のんで ください。",
        hint: { id: "Minum obat ini 2 kali sehari, pagi dan malam.", en: "Take this medicine twice a day, morning and night.", ja: "この薬は1日2回、朝と晩に飲んでください。", zh: "这个药一天2次，早晚服用。", ko: "이 약은 하루 2번, 아침과 밤에 드세요.", vi: "Uống thuốc này 2 lần một ngày, sáng và tối.", my: "ဒီဆေးကို တစ်ရက် ၂ကြိမ်၊ မနက်နဲ့ ညမှာ သောက်ပါ။", ne: "यो औषधि दिनको २ पटक, बिहान र बेलुका खानुहोस्।", ru: "Принимайте это лекарство 2 раза в день, утром и вечером.", si: "මේ බෙහෙත දිනකට 2 වතාවක් උදේ සහ රාත්‍රියේ බොන්න." },
        choices: [
          "あさだけ のむ",
          "あさと ばんに のむ",
          "ばんだけ のむ",
          "いちにち 3かい のむ",
        ],
        answer: 1,
        explanation:
          { id: "くすり = obat, いちにち2かい = 2 kali sehari, あさとばん = pagi dan malam", en: "くすり = medicine, いちにち2かい = twice a day, あさとばん = morning and night", ja: "くすり＝薬、いちにち2かい＝1日2回、あさとばん＝朝と晩", zh: "くすり＝药，いちにち2かい＝一天2次，あさとばん＝早晚", ko: "くすり＝약, いちにち2かい＝하루 2번, あさとばん＝아침과 밤", vi: "くすり = thuốc, いちにち2かい = 2 lần một ngày, あさとばん = sáng và tối", my: "くすり = ဆေး, いちにち2かい = တစ်ရက် ၂ကြိမ်, あさとばん = မနက်နဲ့ည", ne: "くすり = औषधि, いちにち2かい = दिनको २ पटक, あさとばん = बिहान र बेलुका", ru: "くすり = лекарство, いちにち2かい = 2 раза в день, あさとばん = утром и вечером", si: "くすり = බෙහෙත, いちにち2かい = දිනකට 2 වතාවක්, あさとばん = උදේ සහ රාත්‍රියේ" },
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_22",
        title: "もんだい5 — Soal 2",
        jp: "この ほんは としょかんで かりることが できます。でも、2しゅうかん いないに かえしてください。",
        hint: { id: "Buku ini bisa dipinjam di perpustakaan. Tapi kembalikan dalam 2 minggu.", en: "This book can be borrowed from the library. But return it within 2 weeks.", ja: "この本は図書館で借りられます。でも、2週間以内に返してください。", zh: "这本书可以在图书馆借。但请在2周内归还。", ko: "이 책은 도서관에서 빌릴 수 있습니다. 하지만 2주 이내에 반납하세요.", vi: "Sách này có thể mượn ở thư viện. Nhưng phải trả trong 2 tuần.", my: "ဒီစာအုပ်ကို စာကြည့်တိုက်မှာ ငှားလို့ရပါတယ်။ ဒါပေမယ့် ၂ပတ်အတွင်း ပြန်ပေးပါ။", ne: "यो किताब पुस्तकालयबाट लिन सकिन्छ। तर २ हप्ताभित्र फिर्ता गर्नुहोस्।", ru: "Эту книгу можно взять в библиотеке. Но верните её в течение 2 недель.", si: "මේ පොත පුස්තකාලයෙන් ණයට ගන්න පුළුවන්. ඒත් සති 2ක් ඇතුළත ආපහු දෙන්න." },
        choices: [
          "としょかんで ほんを かう",
          "ほんを 2しゅうかん かりられる",
          "ほんを 1しゅうかんで かえす",
          "ほんを かえさない",
        ],
        answer: 1,
        explanation:
          { id: "としょかん = perpustakaan, かりる = meminjam, 2しゅうかん = 2 minggu, かえす = mengembalikan", en: "としょかん = library, かりる = to borrow, 2しゅうかん = 2 weeks, かえす = to return", ja: "としょかん＝図書館、かりる＝借りる、2しゅうかん＝2週間、かえす＝返す", zh: "としょかん＝图书馆，かりる＝借，2しゅうかん＝2周，かえす＝归还", ko: "としょかん＝도서관, かりる＝빌리다, 2しゅうかん＝2주, かえす＝반납하다", vi: "としょかん = thư viện, かりる = mượn, 2しゅうかん = 2 tuần, かえす = trả lại", my: "としょかん = စာကြည့်တိုက်, かりる = ငှားသည်, 2しゅうかん = ၂ပတ်, かえす = ပြန်ပေးသည်", ne: "としょかん = पुस्तकालय, かりる = लिनु, 2しゅうかん = २ हप्ता, かえす = फिर्ता गर्नु", ru: "としょかん = библиотека, かりる = брать, 2しゅうかん = 2 недели, かえす = вернуть", si: "としょかん = පුස්තකාලය, かりる = ණයට ගැනීම, 2しゅうかん = සති 2, かえす = ආපහු දීම" },
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_23",
        title: "もんだい5 — Soal 3",
        jp: "えきの まえで まって います。あかい くるまに のって います。",
        hint: { id: "Menunggu di depan stasiun. Saya naik mobil merah.", en: "Waiting in front of the station. I'm riding in a red car.", ja: "駅の前で待っています。赤い車に乗っています。", zh: "在车站前等。乘坐红色的车。", ko: "역 앞에서 기다리고 있습니다. 빨간 차를 타고 있습니다.", vi: "Đang đợi trước ga. Tôi đang đi xe màu đỏ.", my: "ဘူတာရှေ့မှာ စောင့်နေတယ်။ အနီရောင်ကားနဲ့ လာနေတယ်။", ne: "स्टेसनको अगाडि पर्खिरहेको छु। रातो कारमा छु।", ru: "Жду перед станцией. Я в красной машине.", si: "ස්ටේෂන් ඉස්සරහ ඉන්නවා. රතු කාරයේ ඉන්නවා." },
        choices: [
          "あおい くるまに のっている",
          "あかい くるまに のっている",
          "えきの うしろで まっている",
          "でんしゃに のっている",
        ],
        answer: 1,
        explanation:
          { id: "えきのまえ = depan stasiun, あかい = merah, くるま = mobil", en: "えきのまえ = in front of the station, あかい = red, くるま = car", ja: "えきのまえ＝駅の前、あかい＝赤い、くるま＝車", zh: "えきのまえ＝车站前，あかい＝红色，くるま＝车", ko: "えきのまえ＝역 앞, あかい＝빨간, くるま＝자동차", vi: "えきのまえ = trước ga, あかい = màu đỏ, くるま = xe hơi", my: "えきのまえ = ဘူတာရှေ့, あかい = အနီရောင်, くるま = ကား", ne: "えきのまえ = स्टेसनको अगाडि, あかい = रातो, くるま = कार", ru: "えきのまえ = перед станцией, あかい = красный, くるま = машина", si: "えきのまえ = ස්ටේෂන් ඉස්සරහ, あかい = රතු, くるま = කාරය" },
        category: "transportasi",
        difficulty: 2,
      },
      {
        id: "n5_24",
        title: "もんだい5 — Soal 4",
        jp: "この しょくどうは 11じから 2じまで です。ひるごはんを たべられます。",
        hint: { id: "Kantin ini buka dari jam 11 sampai jam 2. Bisa makan siang.", en: "This cafeteria is open from 11 to 2. You can have lunch.", ja: "この食堂は11時から2時まで開いています。昼ごはんが食べられます。", zh: "这家食堂从11点开到2点。可以吃午饭。", ko: "이 식당은 11시부터 2시까지 열려 있습니다. 점심을 먹을 수 있습니다.", vi: "Căn tin này mở từ 11 giờ đến 2 giờ. Có thể ăn trưa.", my: "ဒီစားသောက်ဆိုင် ၁၁နာရီကနေ ၂နာရီအထိ ဖွင့်ပါတယ်။ နေ့လယ်စာ စားလို့ရပါတယ်။", ne: "यो क्यान्टिन ११ बजेदेखि २ बजेसम्म खुला हुन्छ। दिउँसोको खाना खान सकिन्छ।", ru: "Эта столовая открыта с 11 до 2. Можно пообедать.", si: "මේ කැන්ටිම 11ට 2ට අතර විවෘතයි. දවල් කෑම කන්න පුළුවන්." },
        choices: [
          "あさごはんを たべられる",
          "ひるごはんを たべられる",
          "ばんごはんを たべられる",
          "しょくどうは あいていない",
        ],
        answer: 1,
        explanation:
          { id: "しょくどう = kantin, 11じから2じまで = dari jam 11 sampai 2, ひるごはん = makan siang", en: "しょくどう = cafeteria, 11じから2じまで = from 11 to 2, ひるごはん = lunch", ja: "しょくどう＝食堂、11じから2じまで＝11時から2時まで、ひるごはん＝昼ごはん", zh: "しょくどう＝食堂，11じから2じまで＝从11点到2点，ひるごはん＝午饭", ko: "しょくどう＝식당, 11じから2じまで＝11시부터 2시까지, ひるごはん＝점심", vi: "しょくどう = căn tin, 11じから2じまで = từ 11 đến 2 giờ, ひるごはん = bữa trưa", my: "しょくどう = စားသောက်ဆိုင်, 11じから2じまで = ၁၁နာရီကနေ ၂နာရီအထိ, ひるごはん = နေ့လယ်စာ", ne: "しょくどう = क्यान्टिन, 11じから2じまで = ११ बजेदेखि २ बजेसम्म, ひるごはん = दिउँसोको खाना", ru: "しょくどう = столовая, 11じから2じまで = с 11 до 2, ひるごはん = обед", si: "しょくどう = කැන්ටිම, 11じから2じまで = 11සිට 2දක්වා, ひるごはん = දවල් කෑම" },
        category: "makanan",
        difficulty: 2,
      },
      {
        id: "n5_25",
        title: "もんだい5 — Soal 5",
        jp: "あしたの あさ 8じに がっこうの まえで あいましょう。おくれないで きて ください。",
        hint: { id: "Besok pagi jam 8 bertemu di depan sekolah. Tolong jangan terlambat.", en: "Meet in front of the school tomorrow at 8am. Please don't be late.", ja: "明日の朝8時に学校の前で会いましょう。遅れないでください。", zh: "明天早上8点在学校前见面。请不要迟到。", ko: "내일 아침 8시에 학교 앞에서 만납시다. 늦지 마세요.", vi: "Ngày mai sáng 8 giờ gặp trước trường. Đừng đến muộn nhé.", my: "မနက်ဖြန်နေ့ ၈နာရီမှာ ကျောင်းရှေ့ ချိန်းရအောင်။ နောက်မကျပါစေနဲ့။", ne: "भोलि बिहान ८ बजे स्कूलको अगाडि भेटौं। ढिलो नगर्नुहोस्।", ru: "Завтра в 8 утра встретимся перед школой. Пожалуйста, не опаздывай.", si: "හෙට උදේ 8ට පාසල ඉස්සරහ මුණගැහෙමු. පරක්කු වෙන්න එපා." },
        choices: [
          "あさ 8じに がっこうの まえで あう",
          "あさ 9じに がっこうの まえで あう",
          "がっこうの うしろで あう",
          "おくれても いい",
        ],
        answer: 0,
        explanation:
          { id: "あさ = pagi, がっこうのまえ = depan sekolah, あいましょう = ayo bertemu, おくれないで = jangan terlambat", en: "あさ = morning, がっこうのまえ = in front of the school, あいましょう = let's meet, おくれないで = don't be late", ja: "あさ＝朝、がっこうのまえ＝学校の前、あいましょう＝会いましょう、おくれないで＝遅れないで", zh: "あさ＝早上，がっこうのまえ＝学校前，あいましょう＝见面吧，おくれないで＝不要迟到", ko: "あさ＝아침, がっこうのまえ＝학교 앞, あいましょう＝만납시다, おくれないで＝늦지 마세요", vi: "あさ = buổi sáng, がっこうのまえ = trước trường, あいましょう = gặp nhau nhé, おくれないで = đừng đến muộn", my: "あさ = မနက်, がっこうのまえ = ကျောင်းရှေ့, あいましょう = ချိန်းရအောင်, おくれないで = နောက်မကျပါစေနဲ့", ne: "あさ = बिहान, がっこうのまえ = स्कूलको अगाडि, あいましょう = भेटौं, おくれないで = ढिलो नगर्नु", ru: "あさ = утро, がっこうのまえ = перед школой, あいましょう = встретимся, おくれないで = не опаздывай", si: "あさ = උදේ, がっこうのまえ = පාසල ඉස්සරහ, あいましょう = මුණගැහෙමු, おくれないで = පරක්කු වෙන්න එපා" },
        category: "sekolah",
        difficulty: 2,
      },
    ],
  },
  N4: {
    desc: "Soal listening JLPT N4 — tingkat menengah, topik kehidupan sehari-hari, sosial, dan budaya Jepang",
    cats: ["もんだい1", "もんだい2", "もんだい3", "もんだい4", "もんだい5"],
    items: [
      // ============================================
      // もんだい1 — Pemahaman Informasi (5 soal)
      // ============================================
      {
        id: "n4_1",
        title: "もんだい1 — Soal 1",
        jp: "明日の午後から雨が降るそうです。だから、傘を持って行った方がいいですよ。",
        hint: { id: "Kabarnya besok siang akan turun hujan. Makanya lebih baik bawa payung.", en: "It's said it will rain tomorrow afternoon. So it's better to bring an umbrella.", ja: "明日の午後は雨が降るそうです。だから、傘を持って行った方がいいです。", zh: "据说明天下午会下雨。所以最好带伞。", ko: "내일 오후에 비가 온다고 합니다. 그러니 우산을 가져가는 것이 좋습니다.", vi: "Nghe nói chiều mai sẽ mưa. Vì vậy nên mang theo ô.", my: "မနက်ဖြန် နေ့လယ်ပိုင်း မိုးရွာမယ်လို့ ကြားတယ်။ ဒါကြောင့် ထီးယူသွားတာ ကောင်းတယ်။", ne: "भोलि दिउँसो पानी पर्छ भन्छन्। त्यसैले छाता लिएर जानु राम्रो हुन्छ।", ru: "Говорят, завтра днём будет дождь. Поэтому лучше взять зонт.", si: "හෙට දවල් වැස්ස වගේ. ඒ නිසා කුඩයක් අරගෙන යනවා නම් හොඳයි." },
        choices: [
          "明日は晴れる",
          "明日は雨が降る",
          "傘は必要ない",
          "午前中に雨が降る",
        ],
        answer: 1,
        explanation: { id: "午後 = siang, 雨が降る = turun hujan, 傘 = payung", en: "午後 = afternoon, 雨が降る = to rain, 傘 = umbrella", ja: "午後＝午後、雨が降る＝雨が降る、傘＝傘", zh: "午後＝下午，雨が降る＝下雨，傘＝雨伞", ko: "午後＝오후, 雨が降る＝비가 오다, 傘＝우산", vi: "午後 = buổi chiều, 雨が降る = trời mưa, 傘 = ô/dù", my: "午後 = နေ့လယ်ပိုင်း, 雨が降る = မိုးရွာသည်, 傘 = ထီး", ne: "午後 = दिउँसो, 雨が降る = पानी पर्नु, 傘 = छाता", ru: "午後 = после полудня, 雨が降る = идёт дождь, 傘 = зонт", si: "午後 = දවල්, 雨が降る = වහිනවා, 傘 = කුඩය" },
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_2",
        title: "もんだい1 — Soal 2",
        jp: "田中さんは来月の10日から一週間、会社を休んで海外旅行に行くそうです。",
        hint: { id: "Kabarnya Tanaka-san akan libur kerja selama seminggu mulai tanggal 10 bulan depan untuk pergi liburan ke luar negeri.", en: "It's said Tanaka-san will take a week off work from the 10th of next month for an overseas trip.", ja: "田中さんは来月10日から一週間、海外旅行のために仕事を休むそうです。", zh: "据说田中先生下个月10号开始休假一周去海外旅行。", ko: "다나카 씨는 다음 달 10일부터 일주일간 해외여행을 위해 일을 쉰다고 합니다.", vi: "Nghe nói anh Tanaka sẽ nghỉ làm một tuần từ ngày 10 tháng sau để đi du lịch nước ngoài.", my: "တနာကစံက နောက်လ ၁၀ရက်နေ့ကနေ တစ်ပတ်လုံး နိုင်ငံခြားခရီးအတွက် အလုပ်ပိတ်မယ်လို့ ကြားတယ်။", ne: "तानाकाजी अर्को महिनाको १० तारेखदेखि एक हप्ता विदेश यात्राको लागि काम बिदा लिने रे।", ru: "Говорят, Танака возьмёт отпуск на неделю с 10 числа следующего месяца для поездки за границу.", si: "තනකා සාන් ලබන මාසේ 10 වෙනිදා ඉඳන් සතියක් විදේශ සංචාරයක් සඳහා නිවාඩු ගන්නවා කියලා ඇහුණා." },
        choices: [
          "田中さんは来月旅行に行く",
          "田中さんは来月仕事が忙しい",
          "田中さんは来月引っ越す",
          "田中さんは旅行に行かない",
        ],
        answer: 0,
        explanation:
          { id: "来月 = bulan depan, 一週間 = satu minggu, 海外旅行 = liburan ke luar negeri", en: "来月 = next month, 一週間 = one week, 海外旅行 = overseas trip", ja: "来月＝来月、一週間＝一週間、海外旅行＝海外旅行", zh: "来月＝下个月，一週間＝一周，海外旅行＝海外旅行", ko: "来月＝다음 달, 一週間＝일주일, 海外旅行＝해외여행", vi: "来月 = tháng sau, 一週間 = một tuần, 海外旅行 = du lịch nước ngoài", my: "来月 = နောက်လ, 一週間 = တစ်ပတ်, 海外旅行 = နိုင်ငံခြားခရီး", ne: "来月 = अर्को महिना, 一週間 = एक हप्ता, 海外旅行 = विदेश यात्रा", ru: "来月 = следующий месяц, 一週間 = одна неделя, 海外旅行 = поездка за границу", si: "来月 = ලබන මාසේ, 一週間 = සතියක්, 海外旅行 = විදේශ සංචාරය" },
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_3",
        title: "もんだい1 — Soal 3",
        jp: "このレストランは、日曜日は休みです。でも、土曜日は午後10時まで営業しています。",
        hint: { id: "Restoran ini tutup pada hari Minggu. Tapi pada hari Sabtu buka sampai jam 10 malam.", en: "This restaurant is closed on Sundays. But on Saturdays it's open until 10pm.", ja: "このレストランは日曜日は休みです。でも、土曜日は夜10時まで営業しています。", zh: "这家餐厅星期天休息。但星期六营业到晚上10点。", ko: "이 레스토랑은 일요일에는 쉽니다. 하지만 토요일에는 밤 10시까지 영업합니다.", vi: "Nhà hàng này nghỉ Chủ nhật. Nhưng thứ Bảy mở đến 10 giờ tối.", my: "ဒီစားသောက်ဆိုင် တနင်္ဂနွေနေ့ ပိတ်ပါတယ်။ ဒါပေမယ့် စနေနေ့ ည ၁၀နာရီအထိ ဖွင့်ပါတယ်။", ne: "यो रेस्टुरेन्ट आइतबार बन्द हुन्छ। तर शनिबार राति १० बजेसम्म खुला हुन्छ।", ru: "Этот ресторан закрыт по воскресеньям. Но по субботам он открыт до 22:00.", si: "මේ රෙස්ටොරන්ට ඉරිදා වහලා. ඒත් සෙනසුරාදා රාත්‍රී 10 වෙනකම් විවෘතයි." },
        choices: [
          "日曜日も営業している",
          "土曜日は午後10時まで営業している",
          "毎日営業している",
          "土曜日は休みだ",
        ],
        answer: 1,
        explanation:
          { id: "日曜日 = Minggu, 休み = tutup, 土曜日 = Sabtu, 営業 = buka", en: "日曜日 = Sunday, 休み = closed, 土曜日 = Saturday, 営業 = open for business", ja: "日曜日＝日曜日、休み＝休み、土曜日＝土曜日、営業＝営業", zh: "日曜日＝星期日，休み＝休息，土曜日＝星期六，営業＝营业", ko: "日曜日＝일요일, 休み＝휴무, 土曜日＝토요일, 営業＝영업", vi: "日曜日 = Chủ nhật, 休み = nghỉ, 土曜日 = thứ Bảy, 営業 = mở cửa", my: "日曜日 = တနင်္ဂနွေနေ့, 休み = ပိတ်ရက်, 土曜日 = စနေနေ့, 営業 = လုပ်ငန်းလည်ပတ်ခြင်း", ne: "日曜日 = आइतबार, 休み = बन्द, 土曜日 = शनिबार, 営業 = खुला", ru: "日曜日 = воскресенье, 休み = закрыто, 土曜日 = суббота, 営業 = работает", si: "日曜日 = ඉරිදා, 休み = වහලා, 土曜日 = සෙනසුරාදා, 営業 = විවෘත" },
        category: "makanan",
        difficulty: 3,
      },
      {
        id: "n4_4",
        title: "もんだい1 — Soal 4",
        jp: "図書館で本を借りるときは、学生証が必要です。忘れないで持ってきてください。",
        hint: { id: "Saat meminjam buku di perpustakaan, kartu pelajar diperlukan. Tolong jangan lupa bawa.", en: "When borrowing a book at the library, a student ID is needed. Please don't forget to bring it.", ja: "図書館で本を借りるとき、学生証が必要です。忘れずに持って来てください。", zh: "在图书馆借书时需要学生证。请别忘了带来。", ko: "도서관에서 책을 빌릴 때 학생증이 필요합니다. 잊지 말고 가져오세요.", vi: "Khi mượn sách ở thư viện, cần có thẻ sinh viên. Đừng quên mang theo.", my: "စာကြည့်တိုက်မှာ စာအုပ်ငှားတဲ့အခါ ကျောင်းသားကတ် လိုအပ်ပါတယ်။ မမေ့ဘဲ ယူလာပါ။", ne: "पुस्तकालयबाट किताब लिँदा विद्यार्थी परिचयपत्र चाहिन्छ। बिर्सनु नहोस्।", ru: "При получении книги в библиотеке нужен студенческий билет. Не забудьте взять его с собой.", si: "පුස්තකාලයෙන් පොතක් ණයට ගන්නකොට ශිෂ්‍ය හැඳුනුම්පත අවශ්‍යයි. අමතක නොකර ගෙනාවෙන්." },
        choices: [
          "本を借りるのに学生証が必要だ",
          "本を借りるのに学生証は必要ない",
          "図書館は休みだ",
          "本は買わなければならない",
        ],
        answer: 0,
        explanation:
          { id: "図書館 = perpustakaan, 借りる = meminjam, 学生証 = kartu pelajar, 必要 = diperlukan", en: "図書館 = library, 借りる = to borrow, 学生証 = student ID, 必要 = necessary", ja: "図書館＝図書館、借りる＝借りる、学生証＝学生証、必要＝必要", zh: "図書館＝图书馆，借りる＝借，学生証＝学生证，必要＝需要", ko: "図書館＝도서관, 借りる＝빌리다, 学生証＝학생증, 必要＝필요", vi: "図書館 = thư viện, 借りる = mượn, 学生証 = thẻ sinh viên, 必要 = cần thiết", my: "図書館 = စာကြည့်တိုက်, 借りる = ငှားသည်, 学生証 = ကျောင်းသားကတ်, 必要 = လိုအပ်သည်", ne: "図書館 = पुस्तकालय, 借りる = लिनु, 学生証 = विद्यार्थी परिचयपत्र, 必要 = आवश्यक", ru: "図書館 = библиотека, 借りる = брать, 学生証 = студенческий билет, 必要 = необходимо", si: "図書館 = පුස්තකාලය, 借りる = ණයට ගැනීම, 学生証 = ශිෂ්‍ය හැඳුනුම්පත, 必要 = අවශ්‍යයි" },
        category: "sekolah",
        difficulty: 3,
      },
      {
        id: "n4_5",
        title: "もんだい1 — Soal 5",
        jp: "来週の火曜日、先生は出張でいません。だから、授業は休みになります。",
        hint: { id: "Selasa depan, guru tidak ada karena perjalanan dinas. Jadi, kelas diliburkan.", en: "Next Tuesday, the teacher is away on a business trip. So class is cancelled.", ja: "来週の火曜日、先生は出張でいません。だから、授業は休みです。", zh: "下周二，老师因出差不在。所以停课。", ko: "다음 주 화요일, 선생님은 출장으로 안 계십니다. 그래서 수업은 휴강입니다.", vi: "Thứ Ba tuần sau, giáo viên đi công tác vắng mặt. Vì vậy lớp nghỉ.", my: "လာမည့် အင်္ဂါနေ့ ဆရာက အလုပ်ကိစ္စနဲ့ မရှိဘူး။ ဒါကြောင့် သင်တန်း ပိတ်ပါတယ်။", ne: "आउने मंगलबार, शिक्षक व्यापारिक भ्रमणमा हुनुहुन्न। त्यसैले कक्षा बिदा हुन्छ।", ru: "В следующий вторник учителя не будет из-за командировки. Поэтому урок отменён.", si: "ලබන අඟහරුවාදා, ගුරුතුමා රැකියා චාරිකාවක යනවා. ඒ නිසා පන්තිය නෑ." },
        choices: [
          "火曜日も授業がある",
          "火曜日は授業が休みになる",
          "先生は授業を担当する",
          "出張は来月だ",
        ],
        answer: 1,
        explanation:
          { id: "火曜日 = Selasa, 出張 = perjalanan dinas, 授業 = kelas, 休み = libur", en: "火曜日 = Tuesday, 出張 = business trip, 授業 = class, 休み = cancelled/off", ja: "火曜日＝火曜日、出張＝出張、授業＝授業、休み＝休み", zh: "火曜日＝星期二，出張＝出差，授業＝上课，休み＝停课", ko: "火曜日＝화요일, 出張＝출장, 授業＝수업, 休み＝휴강", vi: "火曜日 = thứ Ba, 出張 = công tác, 授業 = tiết học, 休み = nghỉ", my: "火曜日 = အင်္ဂါနေ့, 出張 = အလုပ်ကိစ္စခရီး, 授業 = သင်တန်း, 休み = ပိတ်ရက်", ne: "火曜日 = मंगलबार, 出張 = व्यापारिक भ्रमण, 授業 = कक्षा, 休み = बिदा", ru: "火曜日 = вторник, 出張 = командировка, 授業 = урок, 休み = отменён", si: "火曜日 = අඟහරුවාදා, 出張 = රැකියා චාරිකාව, 授業 = පන්තිය, 休み = නෑ" },
        category: "sekolah",
        difficulty: 3,
      },

      // ============================================
      // もんだい2 — Pemahaman Poin Penting (5 soal)
      // ============================================
      {
        id: "n4_6",
        title: "もんだい2 — Soal 1",
        jp: "A: すみません、この電車は新宿駅に止まりますか。B: いいえ、この電車は止まりません。次の電車に乗ってください。",
        hint: { id: "A: Permisi, apakah kereta ini berhenti di Stasiun Shinjuku? B: Tidak, kereta ini tidak berhenti. Silakan naik kereta berikutnya.", en: "A: Excuse me, does this train stop at Shinjuku Station? B: No, this train doesn't stop. Please take the next train.", ja: "A：すみません、この電車は新宿駅に止まりますか。B：いいえ、この電車は止まりません。次の電車に乗ってください。", zh: "A：请问这趟电车停新宿站吗？B：不，这趟不停。请搭下一班。", ko: "A: 실례합니다, 이 전철은 신주쿠역에 서나요? B: 아니요, 이 전철은 안 섭니다. 다음 전철을 타세요.", vi: "A: Xin lỗi, tàu này có dừng ở ga Shinjuku không? B: Không, tàu này không dừng. Hãy đi chuyến sau.", my: "A: ဆောရီးလေ၊ ဒီရထားက ရှင်ဂျူကူဘူတာမှာ ရပ်လား။ B: မရပ်ပါဘူး။ နောက်ရထားစီးပါ။", ne: "A: माफ गर्नुहोस्, यो रेल शिन्जुकु स्टेसनमा रोकिन्छ? B: होइन, यो रेल रोकिँदैन। अर्को रेल लिनुहोस्।", ru: "А: Извините, этот поезд останавливается на станции Синдзюку? Б: Нет, не останавливается. Садитесь на следующий.", si: "A: සමාවෙන්න, මේ දුම්රිය ෂින්ජුකු ස්ටේෂන් එකේ නවතිනවද? B: නෑ, මේක නොනවතී. ඊළඟ දුම්රියේ යන්න." },
        choices: [
          "この電車は新宿駅に止まる",
          "この電車は新宿駅に止まらない",
          "次の電車は新宿駅に止まらない",
          "新宿駅には行けない",
        ],
        answer: 1,
        explanation: { id: "電車 = kereta, 止まります = berhenti, 次の = berikutnya", en: "電車 = train, 止まります = to stop, 次の = next", ja: "電車＝電車、止まります＝止まります、次の＝次の", zh: "電車＝电车，止まります＝停，次の＝下一个", ko: "電車＝전철, 止まります＝서다, 次の＝다음", vi: "電車 = tàu điện, 止まります = dừng lại, 次の = tiếp theo", my: "電車 = ရထား, 止まります = ရပ်သည်, 次の = နောက်တစ်စီး", ne: "電車 = रेल, 止まります = रोकिनु, 次の = अर्को", ru: "電車 = поезд, 止まります = останавливается, 次の = следующий", si: "電車 = දුම්රිය, 止まります = නවතිනවා, 次の = ඊළඟ" },
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_7",
        title: "もんだい2 — Soal 2",
        jp: "A: この薬は、食後に飲んでください。B: 1日に何回飲めばいいですか。A: 1日3回です。",
        hint: { id: "A: Minum obat ini setelah makan. B: Berapa kali sehari harus diminum? A: 3 kali sehari.", en: "A: Take this medicine after eating. B: How many times a day? A: 3 times a day.", ja: "A：この薬は食後に飲んでください。B：1日何回飲みますか。A：1日3回です。", zh: "A：这个药请饭后服用。B：一天吃几次？A：一天3次。", ko: "A: 이 약은 식후에 드세요. B: 하루 몇 번 먹어요? A: 하루 3번입니다.", vi: "A: Uống thuốc này sau khi ăn. B: Uống mấy lần một ngày? A: 3 lần một ngày.", my: "A: ဒီဆေးကို ထမင်းစားပြီးနောက် သောက်ပါ။ B: တစ်ရက်ကို ဘယ်နှစ်ကြိမ် သောက်ရမလဲ။ A: တစ်ရက် ၃ကြိမ်ပါ။", ne: "A: यो औषधि खाना खाएपछि खानुहोस्। B: दिनको कति पटक खाने? A: दिनको ३ पटक।", ru: "А: Принимайте это лекарство после еды. Б: Сколько раз в день? А: 3 раза в день.", si: "A: මේ බෙහෙත කෑමෙන් පස්සේ බොන්න. B: දවසකට කීවතාවක්ද? A: දවසකට 3 වතාවක්." },
        choices: [
          "薬は食前に飲む",
          "薬は食後に飲む",
          "1日2回飲む",
          "薬は飲まなくていい",
        ],
        answer: 1,
        explanation: { id: "薬 = obat, 食後 = setelah makan, 1日3回 = 3 kali sehari", en: "薬 = medicine, 食後 = after eating, 1日3回 = 3 times a day", ja: "薬＝薬、食後＝食後、1日3回＝1日3回", zh: "薬＝药，食後＝饭后，1日3回＝一天3次", ko: "薬＝약, 食後＝식후, 1日3回＝하루 3번", vi: "薬 = thuốc, 食後 = sau khi ăn, 1日3回 = 3 lần một ngày", my: "薬 = ဆေး, 食後 = ထမင်းစားပြီးနောက်, 1日3回 = တစ်ရက် ၃ကြိမ်", ne: "薬 = औषधि, 食後 = खाना खाएपछि, 1日3回 = दिनको ३ पटक", ru: "薬 = лекарство, 食後 = после еды, 1日3回 = 3 раза в день", si: "薬 = බෙහෙත, 食後 = කෑමෙන් පස්සේ, 1日3回 = දවසකට 3 වතාවක්" },
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_8",
        title: "もんだい2 — Soal 3",
        jp: "A: このシャツ、サイズが大きすぎますね。B: じゃあ、小さいサイズはありますか。A: はい、こちらがMサイズです。",
        hint: { id: "A: Kemeja ini terlalu besar ya. B: Kalau begitu, ada ukuran lebih kecil? A: Ya, ini ukuran M.", en: "A: This shirt is too big. B: In that case, is there a smaller size? A: Yes, this is size M.", ja: "A：このシャツは大きすぎますね。B：それでは、小さいサイズはありますか。A：はい、これはMサイズです。", zh: "A：这件衬衫太大了。B：那有更小的尺码吗？A：有，这是M码。", ko: "A: 이 셔츠는 너무 커요. B: 그럼 더 작은 사이즈 있어요? A: 네, 이게 M사이즈예요.", vi: "A: Cái áo này quá to. B: Vậy có size nhỏ hơn không? A: Có, đây là size M.", my: "A: ဒီရှပ်ရှပ်က ကြီးလွန်းတယ်။ B: ဒါဆို ငယ်တဲ့ဆိုက်ရှိလား။ A: ရှိပါတယ်၊ ဒါ M ဆိုက်ပါ။", ne: "A: यो शर्ट धेरै ठूलो छ। B: त्यसो भए साना साइज छ? A: छ, यो M साइज हो।", ru: "А: Эта рубашка слишком большая. Б: Тогда есть размер поменьше? А: Да, вот размер M.", si: "A: මේ ෂර්ට් එක වැඩිය ලොකුයි. B: එහෙනම් පොඩි සයිස් එකක් තියෙනවද? A: ඔව්, මේක M සයිස්." },
        choices: [
          "Lサイズを探している",
          "Mサイズを試着している",
          "大きいサイズが欲しい",
          "サイズを交換している",
        ],
        answer: 3,
        explanation:
          { id: "シャツ = kemeja, サイズ = ukuran, 大きすぎる = terlalu besar, 小さい = lebih kecil", en: "シャツ = shirt, サイズ = size, 大きすぎる = too big, 小さい = smaller", ja: "シャツ＝シャツ、サイズ＝サイズ、大きすぎる＝大きすぎる、小さい＝小さい", zh: "シャツ＝衬衫，サイズ＝尺码，大きすぎる＝太大，小さい＝更小", ko: "シャツ＝셔츠, サイズ＝사이즈, 大きすぎる＝너무 크다, 小さい＝작다", vi: "シャツ = áo sơ mi, サイズ = kích cỡ, 大きすぎる = quá to, 小さい = nhỏ hơn", my: "シャツ = ရှပ်အင်္ကျီ, サイズ = ဆိုက်, 大きすぎる = ကြီးလွန်းသည်, 小さい = ငယ်သည်", ne: "シャツ = शर्ट, サイズ = साइज, 大きすぎる = धेरै ठूलो, 小さい = सानो", ru: "シャツ = рубашка, サイズ = размер, 大きすぎる = слишком большой, 小さい = меньше", si: "シャツ = ෂර්ට් එක, サイズ = සයිස්, 大きすぎる = වැඩිය ලොකුයි, 小さい = පොඩි" },
        category: "belanja",
        difficulty: 3,
      },
      {
        id: "n4_9",
        title: "もんだい2 — Soal 4",
        jp: "A: 明日のパーティー、何時に始まりますか。B: 午後7時からです。A: じゃあ、6時半に家を出ます。",
        hint: { id: "A: Pesta besok mulai jam berapa? B: Mulai jam 7 malam. A: Kalau begitu, saya berangkat dari rumah jam 6.30.", en: "A: What time does tomorrow's party start? B: Starts at 7pm. A: Then I'll leave home at 6:30.", ja: "A：明日のパーティーは何時から始まりますか。B：午後7時からです。A：それでは、6時半に家を出ます。", zh: "A：明天的派对几点开始？B：晚上7点开始。A：那我6点半从家出发。", ko: "A: 내일 파티는 몇 시에 시작해요? B: 오후 7시부터예요. A: 그럼 6시 반에 집에서 출발할게요.", vi: "A: Tiệc ngày mai bắt đầu mấy giờ? B: Bắt đầu lúc 7 giờ tối. A: Vậy tôi sẽ rời nhà lúc 6 rưỡi.", my: "A: မနက်ဖြန် ပါတီက ဘယ်အချိန်စလဲ။ B: ညနေ ၇နာရီကစတယ်။ A: ဒါဆို ၆နာရီခွဲမှာ အိမ်ကထွက်မယ်။", ne: "A: भोलिको पार्टी कति बजे सुरु हुन्छ? B: बेलुका ७ बजेदेखि। A: त्यसो भए म ६.३० मा घरबाट निस्किन्छु।", ru: "А: Во сколько начинается завтрашняя вечеринка? Б: С 7 вечера. А: Тогда выйду из дома в 6:30.", si: "A: හෙට පාටියේ පටන් ගන්නේ කීයටද? B: රෑ 7ට ඉඳන්. A: එහෙනම් මම 6.30ට ගෙදරින් පිටත් වෙනවා." },
        choices: [
          "パーティーは午後6時からだ",
          "パーティーは午後7時からだ",
          "6時半に家に着く",
          "パーティーは午前中だ",
        ],
        answer: 1,
        explanation:
          { id: "パーティー = pesta, 何時 = jam berapa, 午後7時 = jam 7 malam", en: "パーティー = party, 何時 = what time, 午後7時 = 7pm", ja: "パーティー＝パーティー、何時＝何時、午後7時＝午後7時", zh: "パーティー＝派对，何時＝几点，午後7時＝晚上7点", ko: "パーティー＝파티, 何時＝몇 시, 午後7時＝오후 7시", vi: "パーティー = bữa tiệc, 何時 = mấy giờ, 午後7時 = 7 giờ tối", my: "パーティー = ပါတီ, 何時 = ဘယ်အချိန်, 午後7時 = ညနေ ၇နာရီ", ne: "パーティー = पार्टी, 何時 = कति बजे, 午後7時 = बेलुका ७ बजे", ru: "パーティー = вечеринка, 何時 = который час, 午後7時 = 7 вечера", si: "パーティー = පාටිය, 何時 = කීයටද, 午後7時 = රෑ 7ට" },
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_10",
        title: "もんだい2 — Soal 5",
        jp: "A: この本、もう読み終わりましたか。B: いいえ、まだ半分しか読んでいません。A: じゃあ、来週までに終わらせてください。",
        hint: { id: "A: Apakah buku ini sudah selesai dibaca? B: Belum, baru setengah. A: Kalau begitu, selesaikan minggu depan.", en: "A: Have you finished reading this book? B: Not yet, only halfway. A: Then finish it by next week.", ja: "A：この本はもう読み終わりましたか。B：まだです、半分だけです。A：それでは、来週までに終わらせてください。", zh: "A：这本书读完了吗？B：还没，只读了一半。A：那请下周之前读完。", ko: "A: 이 책 다 읽었어요? B: 아직요, 절반만요. A: 그럼 다음 주까지 끝내세요.", vi: "A: Đã đọc xong sách này chưa? B: Chưa, mới được nửa. A: Vậy hãy đọc xong trước tuần sau.", my: "A: ဒီစာအုပ် ဖတ်ပြီးပြီလား။ B: မပြီးသေးပါဘူး၊ တစ်ဝက်ပဲ။ A: ဒါဆို လာမည့်အပတ်အထိ ပြီးအောင်လုပ်ပါ။", ne: "A: यो किताब पढी सक्नुभयो? B: अझै छैन, आधा मात्र। A: त्यसो भए अर्को हप्तासम्म सक्नुहोस्।", ru: "А: Ты дочитал эту книгу? Б: Ещё нет, только половину. А: Тогда закончи к следующей неделе.", si: "A: මේ පොත කියවලා ඉවරද? B: තාම නෑ, බාගයයි. A: එහෙනම් ලබන සතිය වෙනකොට ඉවර කරන්න." },
        choices: [
          "本を全部読んだ",
          "本を半分だけ読んだ",
          "本を読んでいない",
          "本を買った",
        ],
        answer: 1,
        explanation:
          { id: "読み終わりました = selesai membaca, 半分 = setengah, 終わらせる = menyelesaikan", en: "読み終わりました = finished reading, 半分 = half, 終わらせる = to finish", ja: "読み終わりました＝読み終わりました、半分＝半分、終わらせる＝終わらせる", zh: "読み終わりました＝读完了，半分＝一半，終わらせる＝完成", ko: "読み終わりました＝다 읽었다, 半分＝절반, 終わらせる＝끝내다", vi: "読み終わりました = đã đọc xong, 半分 = một nửa, 終わらせる = hoàn thành", my: "読み終わりました = ဖတ်ပြီးပါပြီ, 半分 = တစ်ဝက်, 終わらせる = ပြီးအောင်လုပ်သည်", ne: "読み終わりました = पढी सकियो, 半分 = आधा, 終わらせる = सक्नु", ru: "読み終わりました = дочитал, 半分 = половина, 終わらせる = закончить", si: "読み終わりました = කියවලා ඉවරයි, 半分 = බාගය, 終わらせる = ඉවර කරනවා" },
        category: "sekolah",
        difficulty: 3,
      },

      // ============================================
      // もんだい3 — Pemahaman Keseluruhan (5 soal)
      // ============================================
      {
        id: "n4_11",
        title: "もんだい3 — Soal 1",
        jp: "日本では、電車の中で電話をかけてはいけません。また、優先席の近くでは、携帯電話の電源を切るか、マナーモードにすることが推奨されています。",
        hint: { id: "Di Jepang, tidak boleh menelepon di dalam kereta. Juga, di dekat kursi prioritas, disarankan untuk mematikan ponsel atau mengaktifkan mode senyap.", en: "In Japan, you can't make phone calls inside trains. Also, near priority seats, it's recommended to turn off phones or switch to silent mode.", ja: "日本では、電車の中で電話をかけてはいけません。また、優先席の近くでは、携帯電話の電源を切るかマナーモードにすることが勧められています。", zh: "在日本，不能在电车内打电话。另外，在优先座位附近，建议关闭手机电源或调成静音模式。", ko: "일본에서는 전철 안에서 전화를 걸면 안 됩니다. 또한 우선석 근처에서는 휴대폰 전원을 끄거나 매너모드로 하는 것이 권장됩니다.", vi: "Ở Nhật, không được gọi điện thoại trong tàu điện. Ngoài ra, gần ghế ưu tiên, nên tắt nguồn điện thoại hoặc để chế độ im lặng.", my: "ဂျပန်မှာ ရထားထဲမှာ ဖုန်းမခေါ်ရပါဘူး။ ပြီးတော့ ဦးစားပေးထိုင်ခုံနားမှာ ဖုန်းပိတ်ထားခြင်း (သို့) အသံတိတ်စနစ်ထားခြင်း အကြံပြုထားပါတယ်။", ne: "जापानमा, रेल भित्र फोन गर्न पाइँदैन। साथै, प्राथमिकता सिटको नजिक फोन बन्द गर्न वा साइलेन्ट मोडमा राख्न सिफारिस गरिन्छ।", ru: "В Японии нельзя разговаривать по телефону в поезде. Также рядом с приоритетными местами рекомендуется выключать телефон или ставить его на беззвучный режим.", si: "ජපානයේ, දුම්රියේ ඇතුළත දුරකථනයෙන් කතා කරන්න බෑ. ඒවගේම, ප්‍රමුඛතා ආසන ළඟ දුරකථනය නිවා දැමීම හෝ නිහඬ ප්‍රකාරයට දැමීම නිර්දේශ කරයි." },
        choices: [
          "電車の中で電話をかけてもいい",
          "優先席の近くで電話を使ってはいけない",
          "電車の中で音楽を聞いてはいけない",
          "携帯電話はいつでも使っていい",
        ],
        answer: 1,
        explanation:
          { id: "電車 = kereta, 電話をかける = menelepon, 優先席 = kursi prioritas, マナーモード = mode senyap", en: "電車 = train, 電話をかける = to make a phone call, 優先席 = priority seat, マナーモード = silent mode", ja: "電車＝電車、電話をかける＝電話をかける、優先席＝優先席、マナーモード＝マナーモード", zh: "電車＝电车，電話をかける＝打电话，優先席＝优先座位，マナーモード＝静音模式", ko: "電車＝전철, 電話をかける＝전화를 걸다, 優先席＝우선석, マナーモード＝매너모드", vi: "電車 = tàu điện, 電話をかける = gọi điện thoại, 優先席 = ghế ưu tiên, マナーモード = chế độ im lặng", my: "電車 = ရထား, 電話をかける = ဖုန်းခေါ်သည်, 優先席 = ဦးစားပေးထိုင်ခုံ, マナーモード = အသံတိတ်စနစ်", ne: "電車 = रेल, 電話をかける = फोन गर्नु, 優先席 = प्राथमिकता सिट, マナーモード = साइलेन्ट मोड", ru: "電車 = поезд, 電話をかける = звонить по телефону, 優先席 = приоритетное место, マナーモード = беззвучный режим", si: "電車 = දුම්රිය, 電話をかける = දුරකථනයෙන් කතා කිරීම, 優先席 = ප්‍රමුඛතා ආසනය, マナーモード = නිහඬ ප්‍රකාරය" },
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_12",
        title: "もんだい3 — Soal 2",
        jp: "最近、コンビニでお弁当を買う人が増えています。忙しい人や一人暮らしの人が多く利用しています。値段も手頃で、種類も豊富なので人気があります。",
        hint: { id: "Akhir-akhir ini, orang yang membeli bento di convenience store meningkat. Banyak orang sibuk atau yang tinggal sendiri menggunakannya. Harganya terjangkau dan variasi juga banyak, jadi populer.", en: "Recently, more people are buying bento at convenience stores. Many busy or single people use it. It's affordable and has lots of variety, so it's popular.", ja: "最近、コンビニでお弁当を買う人が増えています。忙しい人や一人暮らしの人が多く利用しています。値段が手頃で種類も豊富なので、人気があります。", zh: "最近，在便利店买盒饭的人增多了。很多忙碌或独居的人在使用。价格实惠种类也丰富，所以很受欢迎。", ko: "최근 편의점에서 도시락을 사는 사람이 늘고 있습니다. 바쁜 사람이나 혼자 사는 사람이 많이 이용합니다. 가격이 저렴하고 종류도 다양해서 인기가 있습니다.", vi: "Gần đây, số người mua cơm hộp ở cửa hàng tiện lợi tăng lên. Nhiều người bận rộn hoặc sống một mình sử dụng. Giá cả phải chăng và đa dạng nên được ưa chuộng.", my: "မကြာသေးမီက စတိုးဆိုင်တွေမှာ ထမင်းဘူးဝယ်တဲ့သူများလာတယ်။ အလုပ်များသူများ (သို့) တစ်ယောက်တည်းနေသူများ အသုံးများတယ်။ ဈေးနှုန်းသင့်တင့်ပြီး အမျိုးအစားများလို့ လူကြိုက်များတယ်။", ne: "आजकल, कन्भिनिएन्स स्टोरमा बेन्तो किन्ने मान्छे बढेको छ। धेरै व्यस्त वा एक्लै बस्ने मानिसहरूले प्रयोग गर्छन्। मूल्य सस्तो र विविधता पनि धेरै भएकोले लोकप्रिय छ।", ru: "В последнее время всё больше людей покупают бэнто в комбини. Многие занятые или одинокие люди пользуются этим. Это доступно по цене и разнообразно, поэтому популярно.", si: "මෑතකදී, කන්වීනියන්ස් ස්ටෝරයෙන් බෙන්ටෝ ගන්නා අය වැඩි වෙනවා. කාර්යබහුල හෝ තනියම ජීවත් වන අය බොහෝ දෙනෙක් භාවිත කරනවා. මිල අඩුයි වර්ග ගොඩක් තියෙනවා, ඒ නිසා ජනප්‍රියයි." },
        choices: [
          "コンビニのお弁当は高くて人気がない",
          "コンビニのお弁当は安くて種類が豊富だ",
          "お弁当は一人暮らしの人しか買わない",
          "お弁当を買う人は減っている",
        ],
        answer: 1,
        explanation:
          { id: "コンビニ = convenience store, お弁当 = bento, 手頃 = terjangkau, 豊富 = banyak/variasi", en: "コンビニ = convenience store, お弁当 = bento, 手頃 = affordable, 豊富 = abundant/varied", ja: "コンビニ＝コンビニ、お弁当＝お弁当、手頃＝手頃、豊富＝豊富", zh: "コンビニ＝便利店，お弁当＝盒饭，手頃＝实惠，豊富＝丰富", ko: "コンビニ＝편의점, お弁当＝도시락, 手頃＝저렴함, 豊富＝풍부함", vi: "コンビニ = cửa hàng tiện lợi, お弁当 = cơm hộp, 手頃 = phải chăng, 豊富 = phong phú", my: "コンビニ = အဆင်ပြေဆိုင်, お弁当 = ထမင်းဘူး, 手頃 = သင့်တင့်, 豊富 = ပေါများသည်", ne: "コンビニ = कन्भिनिएन्स स्टोर, お弁当 = बेन्तो, 手頃 = सस्तो, 豊富 = प्रशस्त", ru: "コンビニ = комбини, お弁当 = бэнто, 手頃 = доступный, 豊富 = разнообразный", si: "コンビニ = කන්වීනියන්ස් ස්ටෝරය, お弁当 = බෙන්ටෝ, 手頃 = මිල අඩුයි, 豊富 = විවිධාකාර" },
        category: "belanja",
        difficulty: 3,
      },
      {
        id: "n4_13",
        title: "もんだい3 — Soal 3",
        jp: "私の町には、古いお寺や神社がたくさんあります。毎年、春にはお祭りが開かれて、多くの観光客が来ます。秋には紅葉もきれいです。",
        hint: { id: "Di kotaku, ada banyak kuil Buddha dan Shinto tua. Setiap tahun, di musim semi diadakan festival dan banyak turis datang. Di musim gugur, pemandangan daun merah juga indah.", en: "In my town there are many old Buddhist and Shinto temples. Every spring a festival is held and many tourists come. The autumn leaves are also beautiful.", ja: "私の町には古いお寺や神社がたくさんあります。毎年春にお祭りが開かれ、多くの観光客が来ます。秋には紅葉の景色も美しいです。", zh: "我的城镇有很多古老的佛寺和神社。每年春天举办祭典，许多游客前来。秋天红叶的景色也很美。", ko: "제 마을에는 오래된 절과 신사가 많습니다. 매년 봄에 축제가 열리고 많은 관광객이 옵니다. 가을에는 단풍 경치도 아름답습니다.", vi: "Ở thị trấn tôi có nhiều đền chùa cổ. Mỗi năm vào mùa xuân có lễ hội và nhiều du khách đến. Mùa thu cảnh lá đỏ cũng đẹp.", my: "ကျွန်တော့်မြို့မှာ ဗုဒ္ဓဘာသာဘုရားကျောင်းနဲ့ ရှင်တိုးကျောင်း အများကြီးရှိတယ်။ နှစ်စဉ် နွေဦးမှာ ပွဲတော်ကျင်းပပြီး ခရီးသွားများစွာလာကြတယ်။ ဆောင်းဦးမှာ အရွက်နီများ မြင်ကွင်းလည်း လှတယ်။", ne: "मेरो सहरमा धेरै पुराना बौद्ध र शिन्तो मन्दिरहरू छन्। हरेक वर्ष वसन्तमा चाड मनाइन्छ र धेरै पर्यटकहरू आउँछन्। शरदमा रातो पातको दृश्य पनि सुन्दर छ।", ru: "В моём городе много старых буддийских и синтоистских храмов. Каждую весну проводится фестиваль, и приезжает много туристов. Осенью красивы и виды красных листьев.", si: "මගේ නගරයේ පැරණි බෞද්ධ සහ ෂින්තෝ පන්සල් ගොඩක් තියෙනවා. හැම වසන්තයකම උත්සවයක් පවත්වනවා, සංචාරකයන් ගොඩක් එනවා. සරත් සමයේ රතු කොළවල දර්ශනයත් ලස්සනයි." },
        choices: [
          "町には新しい建物が多い",
          "町には古いお寺や神社が多い",
          "観光客はほとんど来ない",
          "秋には雪が降る",
        ],
        answer: 1,
        explanation:
          { id: "お寺 = kuil Buddha, 神社 = kuil Shinto, お祭り = festival, 紅葉 = daun merah musim gugur", en: "お寺 = Buddhist temple, 神社 = Shinto shrine, お祭り = festival, 紅葉 = autumn leaves", ja: "お寺＝お寺、神社＝神社、お祭り＝お祭り、紅葉＝紅葉", zh: "お寺＝佛寺，神社＝神社，お祭り＝祭典，紅葉＝红叶", ko: "お寺＝절, 神社＝신사, お祭り＝축제, 紅葉＝단풍", vi: "お寺 = chùa, 神社 = đền thần đạo, お祭り = lễ hội, 紅葉 = lá đỏ mùa thu", my: "お寺 = ဗုဒ္ဓဘာသာဘုရားကျောင်း, 神社 = ရှင်တိုးကျောင်း, お祭り = ပွဲတော်, 紅葉 = ဆောင်းဦးအရွက်နီ", ne: "お寺 = बौद्ध मन्दिर, 神社 = शिन्तो मन्दिर, お祭り = चाड, 紅葉 = शरदको रातो पात", ru: "お寺 = буддийский храм, 神社 = синтоистское святилище, お祭り = фестиваль, 紅葉 = осенние листья", si: "お寺 = බෞද්ධ පන්සල, 神社 = ෂින්තෝ සිද්ධස්ථානය, お祭り = උත්සවය, 紅葉 = සරත් කොළ" },
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_14",
        title: "もんだい3 — Soal 4",
        jp: "先週、友達と一緒に富士山に登りました。朝4時に起きて、6時に出発しました。天気が良くて、頂上からの景色はとてもきれいでした。",
        hint: { id: "Minggu lalu, saya naik Gunung Fuji bersama teman. Bangun jam 4 pagi, berangkat jam 6. Cuaca bagus dan pemandangan dari puncak sangat indah.", en: "Last week I climbed Mt. Fuji with a friend. Woke up at 4am, left at 6. The weather was good and the view from the summit was beautiful.", ja: "先週、友達と富士山に登りました。朝4時に起きて、6時に出発しました。天気が良くて、頂上からの景色がとても美しかったです。", zh: "上周和朋友一起爬了富士山。早上4点起床，6点出发。天气很好，山顶的景色非常美丽。", ko: "지난주 친구와 후지산에 올랐습니다. 아침 4시에 일어나서 6시에 출발했습니다. 날씨가 좋아서 정상에서의 경치가 매우 아름다웠습니다.", vi: "Tuần trước tôi leo núi Phú Sĩ cùng bạn. Dậy lúc 4 giờ sáng, xuất phát lúc 6 giờ. Thời tiết đẹp và cảnh từ đỉnh núi rất đẹp.", my: "ပြီးခဲ့တဲ့အပတ်က သူငယ်ချင်းနဲ့ ဖူဂျီတောင်တက်ခဲ့တယ်။ မနက် ၄နာရီမှာနိုးပြီး ၆နာရီမှာ ထွက်ခဲ့တယ်။ ရာသီဥတု ကောင်းပြီး ထိပ်ကနေ မြင်ကွင်းက အလွန်လှတယ်။", ne: "गएको हप्ता साथीसँग फुजी पहाड चढें। बिहान ४ बजे उठेर ६ बजे निस्किएँ। मौसम राम्रो थियो र टुप्पोबाट देखिने दृश्य धेरै सुन्दर थियो।", ru: "На прошлой неделе я поднялся на гору Фудзи с другом. Встали в 4 утра, вышли в 6. Погода была хорошая, вид с вершины был прекрасен.", si: "ගිය සතියේ යාළුවෙක් එක්ක ෆුජි කන්දට නැගලා ගියා. උදේ 4ට නැගිට්ටා, 6ට පිටත් වුණා. කාලගුණය හොඳයි, මුදුනෙන් පේන දර්ශනය ගොඩක් ලස්සනයි." },
        choices: [
          "富士山に登らなかった",
          "天気が悪くて景色が見えなかった",
          "朝早く起きて富士山に登った",
          "友達と一緒に行かなかった",
        ],
        answer: 2,
        explanation:
          { id: "先週 = minggu lalu, 富士山 = Gunung Fuji, 頂上 = puncak, 景色 = pemandangan", en: "先週 = last week, 富士山 = Mt. Fuji, 頂上 = summit, 景色 = scenery", ja: "先週＝先週、富士山＝富士山、頂上＝頂上、景色＝景色", zh: "先週＝上周，富士山＝富士山，頂上＝山顶，景色＝景色", ko: "先週＝지난주, 富士山＝후지산, 頂上＝정상, 景色＝경치", vi: "先週 = tuần trước, 富士山 = núi Phú Sĩ, 頂上 = đỉnh núi, 景色 = phong cảnh", my: "先週 = ပြီးခဲ့တဲ့အပတ်, 富士山 = ဖူဂျီတောင်, 頂上 = ထိပ်, 景色 = မြင်ကွင်း", ne: "先週 = गएको हप्ता, 富士山 = फुजी पहाड, 頂上 = टुप्पो, 景色 = दृश्य", ru: "先週 = на прошлой неделе, 富士山 = гора Фудзи, 頂上 = вершина, 景色 = пейзаж", si: "先週 = ගිය සතියේ, 富士山 = ෆුජි කන්ද, 頂上 = මුදුන, 景色 = දර්ශනය" },
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_15",
        title: "もんだい3 — Soal 5",
        jp: "私の趣味は料理です。特に、イタリア料理が好きで、毎週末に新しいレシピを試しています。今月は、自分で作ったパスタに挑戦しました。",
        hint: { id: "Hobi saya memasak. Saya terutama suka masakan Italia, dan setiap akhir pekan mencoba resep baru. Bulan ini, saya mencoba membuat pasta sendiri.", en: "My hobby is cooking. I especially like Italian food, and try new recipes every weekend. This month I tried making pasta myself.", ja: "私の趣味は料理です。特にイタリア料理が好きで、毎週末新しいレシピに挑戦しています。今月は自分でパスタを作ってみました。", zh: "我的爱好是做饭。我特别喜欢意大利菜，每个周末都尝试新食谱。这个月我试着自己做了意面。", ko: "제 취미는 요리입니다. 특히 이탈리아 요리를 좋아해서 매주 주말마다 새로운 레시피에 도전합니다. 이번 달은 직접 파스타를 만들어 봤습니다.", vi: "Sở thích của tôi là nấu ăn. Tôi đặc biệt thích món Ý, và mỗi cuối tuần đều thử công thức mới. Tháng này tôi đã thử tự làm mì Ý.", my: "ကျွန်တော့်ဝါသနာက ချက်ပြုတ်ခြင်းပါ။ အထူးသဖြင့် အီတလီအစားအစာ ကြိုက်ပြီး အပတ်စဉ် စနေတနင်္ဂနွေတိုင်း ချက်ပြုတ်နည်းအသစ်တွေ စမ်းလုပ်ပါတယ်။ ဒီလ ကိုယ်တိုင် ပါစတာလုပ်ကြည့်ခဲ့ပါတယ်။", ne: "मेरो शौक खाना पकाउनु हो। मलाई विशेष गरी इटालियन खाना मन पर्छ, र हरेक हप्ताको अन्त्यमा नयाँ रेसिपी प्रयास गर्छु। यस महिना मैले आफैं पास्ता बनाउने प्रयास गरें।", ru: "Моё хобби — готовка. Мне особенно нравится итальянская кухня, каждые выходные я пробую новые рецепты. В этом месяце я сам приготовил пасту.", si: "මගේ විනෝදාංශය කෑම හදනවා. විශේෂයෙන් ඉතාලි කෑම මට ආසයි, හැම සති අන්තයකම නව රෙසිපි උත්සාහ කරනවා. මේ මාසේ මම ම පැස්ටා හදන්න උත්සාහ කළා." },
        choices: [
          "料理が趣味だ",
          "イタリア料理が嫌いだ",
          "毎日料理をしている",
          "パスタを作ったことがない",
        ],
        answer: 0,
        explanation:
          { id: "趣味 = hobi, 料理 = memasak, イタリア料理 = masakan Italia, レシピ = resep", en: "趣味 = hobby, 料理 = cooking, イタリア料理 = Italian food, レシピ = recipe", ja: "趣味＝趣味、料理＝料理、イタリア料理＝イタリア料理、レシピ＝レシピ", zh: "趣味＝爱好，料理＝做饭，イタリア料理＝意大利菜，レシピ＝食谱", ko: "趣味＝취미, 料理＝요리, イタリア料理＝이탈리아 요리, レシピ＝레시피", vi: "趣味 = sở thích, 料理 = nấu ăn, イタリア料理 = món Ý, レシピ = công thức", my: "趣味 = ဝါသနာ, 料理 = ချက်ပြုတ်ခြင်း, イタリア料理 = အီတလီအစားအစာ, レシピ = ချက်ပြုတ်နည်း", ne: "趣味 = शौक, 料理 = खाना पकाउनु, イタリア料理 = इटालियन खाना, レシピ = रेसिपी", ru: "趣味 = хобби, 料理 = готовка, イタリア料理 = итальянская кухня, レシピ = рецепт", si: "趣味 = විනෝදාංශය, 料理 = කෑම හැදීම, イタリア料理 = ඉතාලි කෑම, レシピ = රෙසිපිය" },
        category: "kehidupan",
        difficulty: 3,
      },
      // ============================================
      // もんだい4 — Pemahaman Ekspresi (5 soal)
      // ============================================
      {
        id: "n4_16",
        title: "もんだい4 — Soal 1",
        jp: "A: すみません、この電車は京都駅に止まりますか。B: いいえ、この電車は止まりません。次の特急にお乗りください。",
        hint: { id: "A: Permisi, apakah kereta ini berhenti di Stasiun Kyoto? B: Tidak, kereta ini tidak berhenti. Silakan naik kereta ekspres berikutnya.", en: "A: Excuse me, does this train stop at Kyoto Station? B: No, this train doesn't stop. Please take the next express train.", ja: "A：すみません、この電車は京都駅に止まりますか。B：いいえ、この電車は止まりません。次の特急に乗ってください。", zh: "A：请问这趟电车停京都站吗？B：不，这趟不停。请搭下一班特快。", ko: "A: 실례합니다, 이 전철은 교토역에 서나요? B: 아니요, 안 섭니다. 다음 특급을 타세요.", vi: "A: Xin lỗi, tàu này có dừng ở ga Kyoto không? B: Không, tàu này không dừng. Hãy đi chuyến tốc hành tiếp theo.", my: "A: ဆောရီးလေ၊ ဒီရထားက ကျိုတိုဘူတာမှာ ရပ်လား။ B: မရပ်ပါဘူး။ နောက် အမြန်ရထားစီးပါ။", ne: "A: माफ गर्नुहोस्, यो रेल क्योतो स्टेसनमा रोकिन्छ? B: होइन, रोकिँदैन। अर्को एक्सप्रेस रेल लिनुहोस्।", ru: "А: Извините, этот поезд останавливается на станции Киото? Б: Нет. Садитесь на следующий экспресс.", si: "A: සමාවෙන්න, මේ දුම්රිය කියෝතෝ ස්ටේෂන් එකේ නවතිනවද? B: නෑ. ඊළඟ එක්ස්ප්‍රස් දුම්රියේ යන්න." },
        choices: [
          "この電車は京都駅に止まる",
          "この電車は京都駅に止まらない",
          "次の電車は京都駅に止まらない",
          "特急に乗ってはいけない",
        ],
        answer: 1,
        explanation:
          { id: "電車 = kereta, 止まります = berhenti, 特急 = kereta ekspres", en: "電車 = train, 止まります = to stop, 特急 = express train", ja: "電車＝電車、止まります＝止まります、特急＝特急", zh: "電車＝电车，止まります＝停，特急＝特快", ko: "電車＝전철, 止まります＝서다, 特急＝특급", vi: "電車 = tàu điện, 止まります = dừng lại, 特急 = tàu tốc hành", my: "電車 = ရထား, 止まります = ရပ်သည်, 特急 = အမြန်ရထား", ne: "電車 = रेल, 止まります = रोकिनु, 特急 = एक्सप्रेस रेल", ru: "電車 = поезд, 止まります = останавливается, 特急 = экспресс", si: "電車 = දුම්රිය, 止まります = නවතිනවා, 特急 = එක්ස්ප්‍රස්" },
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_17",
        title: "もんだい4 — Soal 2",
        jp: "A: あのう、この近くに郵便局はありますか。B: はい、駅の前の交差点を左に曲がって、すぐ右側にありますよ。",
        hint: { id: "A: Permisi, apakah ada kantor pos di dekat sini? B: Ya, di persimpangan depan stasiun belok kiri, segera di sisi kanan.", en: "A: Excuse me, is there a post office nearby? B: Yes, turn left at the intersection in front of the station, it's right on the right side.", ja: "A：すみません、この近くに郵便局はありますか。B：はい、駅前の交差点を左に曲がって、すぐ右側にあります。", zh: "A：请问这附近有邮局吗？B：有，在车站前的十字路口左转，马上右边就是。", ko: "A: 실례합니다, 이 근처에 우체국이 있나요? B: 네, 역 앞 교차로에서 왼쪽으로 돌면 바로 오른쪽에 있어요.", vi: "A: Xin lỗi, gần đây có bưu điện không? B: Có, rẽ trái ở ngã tư trước ga, ngay bên phải.", my: "A: ဆောရီးလေ၊ ဒီအနီးမှာ စာတိုက်ရှိလား။ B: ရှိပါတယ်၊ ဘူတာရှေ့ လမ်းဆုံမှာ ဘယ်ဘက်ကွေ့ပြီး ချက်ချင်း ညာဘက်မှာပါ။", ne: "A: माफ गर्नुहोस्, यहाँ नजिकै हुलाक छ? B: छ, स्टेसनको अगाडिको चोकबाट देब्रे मोडेर तुरुन्तै दायाँपट्टि छ।", ru: "А: Извините, здесь поблизости есть почта? Б: Да, поверните налево на перекрёстке перед станцией, сразу справа.", si: "A: සමාවෙන්න, මේ ළඟ තැපැල් කාර්යාලයක් තියෙනවද? B: ඔව්, ස්ටේෂන් ඉස්සරහ හංදියෙන් වමට හැරිලා දකුණට ම තියෙනවා." },
        choices: [
          "郵便局の場所を尋ねている",
          "銀行の場所を尋ねている",
          "スーパーの場所を尋ねている",
          "図書館の場所を尋ねている",
        ],
        answer: 0,
        explanation:
          { id: "郵便局 = kantor pos, 交差点 = persimpangan, 右側 = sisi kanan", en: "郵便局 = post office, 交差点 = intersection, 右側 = right side", ja: "郵便局＝郵便局、交差点＝交差点、右側＝右側", zh: "郵便局＝邮局，交差点＝十字路口，右側＝右边", ko: "郵便局＝우체국, 交差点＝교차로, 右側＝오른쪽", vi: "郵便局 = bưu điện, 交差点 = ngã tư, 右側 = bên phải", my: "郵便局 = စာတိုက်, 交差点 = လမ်းဆုံ, 右側 = ညာဘက်", ne: "郵便局 = हुलाक, 交差点 = चोक, 右側 = दायाँपट्टि", ru: "郵便局 = почта, 交差点 = перекрёсток, 右側 = правая сторона", si: "郵便局 = තැපැල් කාර්යාලය, 交差点 = හංදිය, 右側 = දකුණු පැත්ත" },
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_18",
        title: "もんだい4 — Soal 3",
        jp: "A: この本は、図書館で借りることができますか。B: はい、できますよ。ただし、人気の本なので、予約が必要です。",
        hint: { id: "A: Bisakah buku ini dipinjam di perpustakaan? B: Ya, bisa. Tapi karena buku populer, perlu reservasi.", en: "A: Can this book be borrowed at the library? B: Yes, it can. But since it's popular, a reservation is needed.", ja: "A：この本は図書館で借りられますか。B：はい、借りられます。でも、人気の本なので予約が必要です。", zh: "A：这本书能在图书馆借吗？B：能。但因为是热门书，需要预约。", ko: "A: 이 책은 도서관에서 빌릴 수 있어요? B: 네, 빌릴 수 있어요. 하지만 인기 있는 책이라 예약이 필요해요.", vi: "A: Sách này có thể mượn ở thư viện không? B: Có, được. Nhưng vì là sách phổ biến nên cần đặt trước.", my: "A: ဒီစာအုပ်ကို စာကြည့်တိုက်မှာ ငှားလို့ရလား။ B: ရပါတယ်။ ဒါပေမယ့် လူကြိုက်များတဲ့ စာအုပ်ဖြစ်လို့ ကြိုတင်မှာယူဖို့ လိုပါတယ်။", ne: "A: यो किताब पुस्तकालयबाट लिन सकिन्छ? B: सकिन्छ। तर लोकप्रिय किताब भएकोले बुकिङ चाहिन्छ।", ru: "А: Эту книгу можно взять в библиотеке? Б: Да, можно. Но так как она популярна, нужна бронь.", si: "A: මේ පොත පුස්තකාලයෙන් ණයට ගන්න පුළුවන්ද? B: පුළුවන්. ඒත් ජනප්‍රිය පොතක් නිසා වෙන් කරගන්න ඕන." },
        choices: [
          "本は予約なしで借りられる",
          "本を借りるには予約が必要だ",
          "本は図書館にない",
          "本は購入しなければならない",
        ],
        answer: 1,
        explanation: { id: "借りる = meminjam, 予約 = reservasi, 人気 = populer", en: "借りる = to borrow, 予約 = reservation, 人気 = popular", ja: "借りる＝借りる、予約＝予約、人気＝人気", zh: "借りる＝借，予約＝预约，人気＝热门", ko: "借りる＝빌리다, 予約＝예약, 人気＝인기", vi: "借りる = mượn, 予約 = đặt trước, 人気 = phổ biến", my: "借りる = ငှားသည်, 予約 = ကြိုတင်မှာယူသည်, 人気 = လူကြိုက်များသည်", ne: "借りる = लिनु, 予約 = बुकिङ, 人気 = लोकप्रिय", ru: "借りる = брать, 予約 = бронирование, 人気 = популярный", si: "借りる = ණයට ගැනීම, 予約 = වෙන් කරගැනීම, 人気 = ජනප්‍රිය" },
        category: "sekolah",
        difficulty: 3,
      },
      {
        id: "n4_19",
        title: "もんだい4 — Soal 4",
        jp: "A: 来週の月曜日、都合はいかがですか。B: すみません、その日は別の予定が入っています。火曜日なら大丈夫です。",
        hint: { id: "A: Bagaimana jadwal Senin depan? B: Maaf, hari itu sudah ada rencana lain. Kalau Selasa tidak apa-apa.", en: "A: How's your schedule next Monday? B: Sorry, I already have plans that day. Tuesday would be fine.", ja: "A：来週の月曜日のご都合はいかがですか。B：すみません、その日はもう予定があります。火曜日なら大丈夫です。", zh: "A：下周一您方便吗？B：抱歉，那天已经有安排了。周二的话可以。", ko: "A: 다음 주 월요일 시간 괜찮으세요? B: 죄송해요, 그날은 이미 일정이 있어요. 화요일이면 괜찮아요.", vi: "A: Thứ Hai tuần sau anh/chị có rảnh không? B: Xin lỗi, hôm đó tôi đã có kế hoạch rồi. Thứ Ba thì được.", my: "A: လာမည့်တနင်္လာနေ့ အဆင်ပြေလား။ B: ဆောရီးလေ၊ အဲဒီနေ့ အစီအစဉ်ရှိပြီးသားပါ။ အင်္ဂါနေ့ဆို ရပါတယ်။", ne: "A: आउने सोमबार तपाईंको समय मिल्छ? B: माफ गर्नुहोस्, त्यो दिन पहिले नै योजना छ। मंगलबार भए ठीक हुन्छ।", ru: "А: Как насчёт следующего понедельника? Б: Извините, в тот день у меня уже есть планы. Вторник подойдёт.", si: "A: ලබන සඳුදා ඔබට හරියටද? B: සමාවෙන්න, ඒ දවසේ දැනටමත් වැඩසටහනක් තියෙනවා. අඟහරුවාදා නම් හොඳයි." },
        choices: [
          "月曜日は都合が良い",
          "月曜日は予定がある",
          "火曜日は都合が悪い",
          "どちらも都合が悪い",
        ],
        answer: 1,
        explanation: { id: "都合 = jadwal, 予定 = rencana, 大丈夫 = tidak apa-apa", en: "都合 = schedule/convenience, 予定 = plans, 大丈夫 = fine/okay", ja: "都合＝都合、予定＝予定、大丈夫＝大丈夫", zh: "都合＝方便，予定＝安排，大丈夫＝没问题", ko: "都合＝사정, 予定＝일정, 大丈夫＝괜찮음", vi: "都合 = lịch trình, 予定 = kế hoạch, 大丈夫 = ổn", my: "都合 = အဆင်ပြေမှု, 予定 = အစီအစဉ်, 大丈夫 = ရပါတယ်", ne: "都合 = सुविधा, 予定 = योजना, 大丈夫 = ठीक छ", ru: "都合 = удобство, 予定 = планы, 大丈夫 = нормально", si: "都合 = පහසුව, 予定 = සැලසුම, 大丈夫 = හරි" },
        category: "kerja",
        difficulty: 3,
      },
      {
        id: "n4_20",
        title: "もんだい4 — Soal 5",
        jp: "A: このレストランは、予約が必須ですか。B: いいえ、予約なしでも大丈夫ですが、週末は混むので、予約した方が確実ですよ。",
        hint: { id: "A: Apakah reservasi wajib di restoran ini? B: Tidak, tanpa reservasi juga tidak apa-apa, tapi akhir pekan ramai, jadi lebih aman reservasi.", en: "A: Is a reservation required at this restaurant? B: No, it's fine without one, but weekends are crowded, so a reservation is safer.", ja: "A：このレストランは予約が必須ですか。B：いいえ、予約なしでも大丈夫ですが、週末は混むので予約した方が確実です。", zh: "A：这家餐厅一定要预约吗？B：不，不预约也可以，但周末很挤，预约更保险。", ko: "A: 이 레스토랑은 예약이 필수인가요? B: 아니요, 예약 없이도 괜찮지만 주말은 붐비니까 예약하는 게 확실해요.", vi: "A: Nhà hàng này có bắt buộc đặt chỗ không? B: Không, không đặt cũng được, nhưng cuối tuần đông nên đặt trước sẽ chắc chắn hơn.", my: "A: ဒီစားသောက်ဆိုင် ကြိုတင်မှာယူဖို့ မဖြစ်မနေလိုလား။ B: မလိုပါဘူး၊ မမှာဘဲလည်း ရပါတယ်၊ ဒါပေမယ့် စနေတနင်္ဂနွေ လူများတယ်၊ မှာထားရင် ပိုသေချာတယ်။", ne: "A: यो रेस्टुरेन्टमा बुकिङ अनिवार्य हो? B: होइन, बिना बुकिङ पनि ठीक छ, तर सप्ताहान्तमा भीड हुन्छ, त्यसैले बुकिङ गर्दा सुरक्षित हुन्छ।", ru: "А: В этом ресторане обязательно бронирование? Б: Нет, можно и без брони, но в выходные многолюдно, поэтому бронь надёжнее.", si: "A: මේ රෙස්ටොරන්ට් එකේ වෙන් කරගැනීම අනිවාර්යද? B: නෑ, වෙන් නොකළත් හරි, ඒත් සති අන්තයේ ගොඩක් සෙනඟ, ඒ නිසා වෙන් කරගත්තොත් තහවුරුයි." },
        choices: [
          "予約が必須だ",
          "予約なしでも大丈夫だ",
          "週末は空いている",
          "予約はできない",
        ],
        answer: 1,
        explanation:
          { id: "予約 = reservasi, 必須 = wajib, 混む = ramai, 確実 = pasti/aman", en: "予約 = reservation, 必須 = mandatory, 混む = crowded, 確実 = certain/safe", ja: "予約＝予約、必須＝必須、混む＝混む、確実＝確実", zh: "予約＝预约，必須＝必须，混む＝拥挤，確実＝确定", ko: "予約＝예약, 必須＝필수, 混む＝붐비다, 確実＝확실함", vi: "予約 = đặt chỗ, 必須 = bắt buộc, 混む = đông đúc, 確実 = chắc chắn", my: "予約 = ကြိုတင်မှာယူသည်, 必須 = မဖြစ်မနေလို, 混む = ကျပ်တည်းသည်, 確実 = သေချာသည်", ne: "予約 = बुकिङ, 必須 = अनिवार्य, 混む = भीडभाड, 確実 = पक्का", ru: "予約 = бронирование, 必須 = обязательно, 混む = многолюдно, 確実 = наверняка", si: "予約 = වෙන් කරගැනීම, 必須 = අනිවාර්ය, 混む = සෙනඟ, 確実 = තහවුරු" },
        category: "makanan",
        difficulty: 3,
      },

      // ============================================
      // もんだい5 — Pemahaman Instruksi (5 soal)
      // ============================================
      {
        id: "n4_21",
        title: "もんだい5 — Soal 1",
        jp: "この薬は、食後に1日3回、コップ1杯の水でお飲みください。飲み忘れた場合は、気づいた時にすぐにお飲みください。ただし、次の服用時間が近い場合は、飲まないでください。",
        hint: { id: "Minum obat ini 3 kali sehari setelah makan dengan segelas air. Jika lupa, segera minum saat ingat. Tapi jika sudah dekat dengan jadwal berikutnya, jangan diminum.", en: "Take this medicine 3 times a day after meals with a glass of water. If you forget, take it as soon as you remember. But if it's close to the next dose, don't take it.", ja: "この薬は1日3回、食後にコップ1杯の水で飲んでください。飲み忘れた場合は、気づいたときにすぐ飲んでください。でも、次の時間が近い場合は飲まないでください。", zh: "这个药一天3次，饭后用一杯水服用。如果忘记吃，想起来就立刻吃。但如果接近下次时间，就不要吃了。", ko: "이 약은 하루 3번, 식후에 물 한 컵과 함께 드세요. 잊고 못 드셨으면 생각날 때 바로 드세요. 하지만 다음 시간이 가까우면 드시지 마세요.", vi: "Uống thuốc này 3 lần một ngày, sau bữa ăn với một cốc nước. Nếu quên, hãy uống ngay khi nhớ ra. Nhưng nếu gần đến giờ tiếp theo thì đừng uống.", my: "ဒီဆေးကို တစ်ရက် ၃ကြိမ်၊ ထမင်းစားပြီးနောက် ရေတစ်ခွက်နဲ့ သောက်ပါ။ မေ့သွားရင် သတိရတာနဲ့ ချက်ချင်းသောက်ပါ။ ဒါပေမယ့် နောက်အချိန်နီးနေရင် မသောက်ပါနဲ့။", ne: "यो औषधि दिनको ३ पटक, खाना खाएपछि एक गिलास पानीसँग खानुहोस्। बिर्सनुभयो भने सम्झेको बेला तुरुन्तै खानुहोस्। तर अर्को समय नजिक भएमा नखानुहोस्।", ru: "Принимайте это лекарство 3 раза в день после еды, запивая стаканом воды. Если забыли — примите, как только вспомните. Но если время следующего приёма близко — не принимайте.", si: "මේ බෙහෙත දවසකට 3 වතාවක්, කෑමෙන් පස්සේ වතුර වීදුරුවක් සමඟ බොන්න. අමතක වුණොත් මතක් වූ ගමන් බොන්න. ඒත් ඊළඟ වේලාව ළඟයි නම් නොබොන්න." },
        choices: [
          "食前に飲む",
          "食後に1日3回飲む",
          "飲み忘れたら飲まない",
          "コップ2杯の水で飲む",
        ],
        answer: 1,
        explanation:
          { id: "食後 = setelah makan, 1日3回 = 3 kali sehari, 飲み忘れた = lupa minum", en: "食後 = after eating, 1日3回 = 3 times a day, 飲み忘れた = forgot to take it", ja: "食後＝食後、1日3回＝1日3回、飲み忘れた＝飲み忘れた", zh: "食後＝饭后，1日3回＝一天3次，飲み忘れた＝忘记吃", ko: "食後＝식후, 1日3回＝하루 3번, 飲み忘れた＝잊고 못 먹음", vi: "食後 = sau khi ăn, 1日3回 = 3 lần một ngày, 飲み忘れた = quên uống", my: "食後 = ထမင်းစားပြီးနောက်, 1日3回 = တစ်ရက် ၃ကြိမ်, 飲み忘れた = မေ့သွားသည်", ne: "食後 = खाना खाएपछि, 1日3回 = दिनको ३ पटक, 飲み忘れた = खान बिर्सनु", ru: "食後 = после еды, 1日3回 = 3 раза в день, 飲み忘れた = забыл принять", si: "食後 = කෑමෙන් පස්සේ, 1日3回 = දවසකට 3 වතාවක්, 飲み忘れた = බොන්න අමතක වුණා" },
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_22",
        title: "もんだい5 — Soal 2",
        jp: "このバスは、午前7時から午後10時まで運行しています。最終バスは午後10時に出発しますので、お気をつけください。",
        hint: { id: "Bus ini beroperasi dari jam 7 pagi sampai jam 10 malam. Bus terakhir berangkat jam 10 malam, harap diperhatikan.", en: "This bus runs from 7am to 10pm. The last bus departs at 10pm, please take note.", ja: "このバスは朝7時から夜10時まで運行しています。最終バスは夜10時に出発しますので、ご注意ください。", zh: "这辆巴士从早上7点运行到晚上10点。末班车晚上10点发车，请注意。", ko: "이 버스는 아침 7시부터 밤 10시까지 운행합니다. 막차는 밤 10시에 출발하니 주의하세요.", vi: "Xe buýt này chạy từ 7 giờ sáng đến 10 giờ tối. Chuyến cuối khởi hành lúc 10 giờ tối, xin lưu ý.", my: "ဒီဘတ်စ်ကား နံနက် ၇နာရီကနေ ည ၁၀နာရီအထိ ပြေးဆွဲပါတယ်။ နောက်ဆုံးဘတ်စ်ကား ည ၁၀နာရီမှာ ထွက်ပါတယ်၊ သတိပြုပါ။", ne: "यो बस बिहान ७ बजेदेखि राति १० बजेसम्म चल्छ। अन्तिम बस राति १० बजे प्रस्थान गर्छ, ध्यान दिनुहोस्।", ru: "Этот автобус ходит с 7 утра до 22:00. Последний автобус отправляется в 22:00, обратите внимание.", si: "මේ බස් එක උදේ 7ට ඉඳන් රාත්‍රී 10ට දක්වා ධාවනය වෙනවා. අන්තිම බස් එක රාත්‍රී 10ට පිටත් වෙනවා, කරුණාකර සලකන්න." },
        choices: [
          "バスは午前7時から午後10時まで運行している",
          "最終バスは午後11時に出発する",
          "バスは午前中だけ運行している",
          "バスは運行していない",
        ],
        answer: 0,
        explanation:
          { id: "運行 = beroperasi, 最終バス = bus terakhir, 出発 = berangkat", en: "運行 = operate/run, 最終バス = last bus, 出発 = depart", ja: "運行＝運行、最終バス＝最終バス、出発＝出発", zh: "運行＝运行，最終バス＝末班车，出発＝出发", ko: "運行＝운행, 最終バス＝막차, 出発＝출발", vi: "運行 = vận hành, 最終バス = chuyến cuối, 出発 = khởi hành", my: "運行 = ပြေးဆွဲသည်, 最終バス = နောက်ဆုံးဘတ်စ်, 出発 = ထွက်ခွာသည်", ne: "運行 = सञ्चालन, 最終バス = अन्तिम बस, 出発 = प्रस्थान", ru: "運行 = движение, 最終バス = последний автобус, 出発 = отправление", si: "運行 = ධාවනය, 最終バス = අන්තිම බස් එක, 出発 = පිටත්වීම" },
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_23",
        title: "もんだい5 — Soal 3",
        jp: "この書類は、必ずご本人様がご記入の上、印鑑またはサインをお願いいたします。代理の方は、委任状をご持参ください。",
        hint: { id: "Dokumen ini harus diisi oleh orang yang bersangkutan, dengan stempel atau tanda tangan. Jika diwakilkan, harap bawa surat kuasa.", en: "This document must be filled out by the person concerned, with a seal or signature. If delegated, please bring a power of attorney.", ja: "この書類は本人が記入し、印鑑またはサインをしてください。代理の場合は委任状を持って来てください。", zh: "这份文件需要本人填写并盖章或签名。如果委托他人，请携带委托书。", ko: "이 서류는 본인이 작성하고 도장이나 서명을 해주세요. 대리인일 경우 위임장을 가져오세요.", vi: "Tài liệu này phải do chính người đó điền, có đóng dấu hoặc ký tên. Nếu ủy quyền, vui lòng mang theo giấy ủy quyền.", my: "ဒီစာရွက်ကို ကိုယ်တိုင်ဖြည့်ပြီး တံဆိပ်ခတ် (သို့) လက်မှတ်ရေးပါ။ ကိုယ်စားပြုရင် အစားထိုးလွှဲအပ်ချက်စာ ယူလာပါ။", ne: "यो कागजात सम्बन्धित व्यक्ति स्वयंले भर्नुपर्छ, छाप वा हस्ताक्षरसहित। प्रतिनिधि भएमा अख्तियारनामा ल्याउनुहोस्।", ru: "Этот документ должен заполнить сам заинтересованный человек, с печатью или подписью. При представительстве принесите доверенность.", si: "මේ ලේඛනය අදාළ පුද්ගලයා විසින්ම පුරවා මුද්‍රාව හෝ අත්සන තැබිය යුතුයි. නියෝජිතයෙකු නම් බලපත්‍රය ගෙනඑන්න." },
        choices: [
          "誰でも記入できる",
          "本人が記入して印鑑かサインが必要だ",
          "代理人は記入できない",
          "委任状は必要ない",
        ],
        answer: 1,
        explanation:
          { id: "本人 = orang yang bersangkutan, 印鑑 = stempel, サイン = tanda tangan, 委任状 = surat kuasa", en: "本人 = the person concerned, 印鑑 = seal, サイン = signature, 委任状 = power of attorney", ja: "本人＝本人、印鑑＝印鑑、サイン＝サイン、委任状＝委任状", zh: "本人＝本人，印鑑＝印章，サイン＝签名，委任状＝委托书", ko: "本人＝본인, 印鑑＝도장, サイン＝서명, 委任状＝위임장", vi: "本人 = chính người đó, 印鑑 = con dấu, サイン = chữ ký, 委任状 = giấy ủy quyền", my: "本人 = ကိုယ်တိုင်, 印鑑 = တံဆိပ်, サイン = လက်မှတ်, 委任状 = အစားထိုးလွှဲအပ်ချက်စာ", ne: "本人 = सम्बन्धित व्यक्ति स्वयं, 印鑑 = छाप, サイン = हस्ताक्षर, 委任状 = अख्तियारनामा", ru: "本人 = сам заинтересованный, 印鑑 = печать, サイン = подпись, 委任状 = доверенность", si: "本人 = අදාළ පුද්ගලයා, 印鑑 = මුද්‍රාව, サイン = අත්සන, 委任状 = බලපත්‍රය" },
        category: "kerja",
        difficulty: 3,
      },
      {
        id: "n4_24",
        title: "もんだい5 — Soal 4",
        jp: "このエレベーターは、毎月第1日曜日に点検を行います。点検日は終日利用できませんので、ご了承ください。",
        hint: { id: "Elevator ini diperiksa setiap hari Minggu pertama setiap bulan. Pada hari pemeriksaan tidak dapat digunakan sepanjang hari, mohon pengertian.", en: "This elevator is inspected on the first Sunday of every month. On the inspection day it can't be used all day, please understand.", ja: "このエレベーターは毎月第1日曜日に点検されます。点検日は終日使用できませんので、ご了承ください。", zh: "这台电梯每月第一个星期日进行检查。检查当天全天不能使用，敬请谅解。", ko: "이 엘리베이터는 매달 첫째 주 일요일에 점검됩니다. 점검일에는 하루 종일 사용할 수 없으니 양해 바랍니다.", vi: "Thang máy này được kiểm tra vào Chủ nhật đầu tiên mỗi tháng. Ngày kiểm tra không thể sử dụng cả ngày, mong quý khách thông cảm.", my: "ဒီဓာတ်လှေကားကို လစဉ် ပထမတနင်္ဂနွေနေ့တိုင်း စစ်ဆေးပါတယ်။ စစ်ဆေးတဲ့နေ့မှာ တစ်နေ့လုံး သုံးလို့မရပါ၊ နားလည်ပေးပါ။", ne: "यो लिफ्ट हरेक महिनाको पहिलो आइतबार जाँच गरिन्छ। जाँच गर्ने दिन दिनभर प्रयोग गर्न सकिँदैन, बुझ्नुहोस्।", ru: "Этот лифт проверяется в первое воскресенье каждого месяца. В день проверки им нельзя пользоваться весь день, просим понять.", si: "මේ එලවේටරය හැම මාසෙකම පළමු ඉරිදා පරීක්ෂා කරනවා. පරීක්ෂණ දිනයේ මුළු දවසම භාවිත කරන්න බෑ, කරුණාකර තේරුම් ගන්න." },
        choices: [
          "エレベーターは毎日使える",
          "第1日曜日はエレベーターが使えない",
          "点検は午前中だけだ",
          "階段は使わなくていい",
        ],
        answer: 1,
        explanation:
          { id: "点検 = pemeriksaan, 第1日曜日 = Minggu pertama, 終日 = sepanjang hari", en: "点検 = inspection, 第1日曜日 = first Sunday, 終日 = all day", ja: "点検＝点検、第1日曜日＝第1日曜日、終日＝終日", zh: "点検＝检查，第1日曜日＝第一个星期日，終日＝全天", ko: "点検＝점검, 第1日曜日＝첫째 주 일요일, 終日＝하루 종일", vi: "点検 = kiểm tra, 第1日曜日 = Chủ nhật đầu tiên, 終日 = cả ngày", my: "点検 = စစ်ဆေးခြင်း, 第1日曜日 = ပထမတနင်္ဂနွေနေ့, 終日 = တစ်နေ့လုံး", ne: "点検 = जाँच, 第1日曜日 = पहिलो आइतबार, 終日 = दिनभर", ru: "点検 = проверка, 第1日曜日 = первое воскресенье, 終日 = весь день", si: "点検 = පරීක්ෂණය, 第1日曜日 = පළමු ඉරිදා, 終日 = මුළු දවසම" },
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_25",
        title: "もんだい5 — Soal 5",
        jp: "この公園では、ゴミを捨てる場合は、必ず決められた場所のゴミ箱に捨ててください。ペットボトルと缶は別のゴミ箱です。",
        hint: { id: "Di taman ini, jika membuang sampah, harus dibuang di tempat sampah yang telah ditentukan. Botol plastik dan kaleng di tempat sampah terpisah.", en: "In this park, if you throw away trash, it must be thrown in designated bins. Plastic bottles and cans go in separate bins.", ja: "この公園では、ゴミを捨てるときは決められた場所に捨ててください。ペットボトルと缶は別のゴミ箱にお願いします。", zh: "在这个公园，扔垃圾时必须扔在指定的地方。塑料瓶和罐子请放在不同的垃圾桶。", ko: "이 공원에서는 쓰레기를 버릴 때 정해진 곳에 버려주세요. 페트병과 캔은 다른 쓰레기통에 부탁드립니다.", vi: "Ở công viên này, khi vứt rác phải vứt vào nơi quy định. Chai nhựa và lon xin để vào thùng rác riêng.", my: "ဒီပန်းခြံမှာ အမှိုက်ပစ်တဲ့အခါ သတ်မှတ်ထားတဲ့နေရာမှာ ပစ်ပါ။ ပလတ်စတစ်ပုလင်းနဲ့ ဗူးတွေကို အမှိုက်ပုံးအခြားမှာ ထည့်ပါ။", ne: "यो पार्कमा, फोहोर फाल्दा तोकिएको ठाउँमा फाल्नुहोस्। प्लास्टिक बोतल र क्यान अलग फोहोर बाकसमा राख्नुहोस्।", ru: "В этом парке мусор нужно выбрасывать в специально отведённых местах. Пластиковые бутылки и банки — в отдельные урны.", si: "මේ උද්‍යානයේ, කුණු දමන කොට නියමිත ස්ථානවල දාන්න. ප්ලාස්ටික් බෝතල් සහ ටින් වෙනම කුණු බඳුනකට දාන්න." },
        choices: [
          "ゴミはどこに捨ててもいい",
          "決められた場所のゴミ箱に捨てる",
          "ペットボトルと缶は同じゴミ箱だ",
          "ゴミを捨ててはいけない",
        ],
        answer: 1,
        explanation:
          { id: "ゴミ = sampah, 決められた場所 = tempat yang ditentukan, ゴミ箱 = tempat sampah", en: "ゴミ = trash, 決められた場所 = designated place, ゴミ箱 = trash bin", ja: "ゴミ＝ゴミ、決められた場所＝決められた場所、ゴミ箱＝ゴミ箱", zh: "ゴミ＝垃圾，決められた場所＝指定地点，ゴミ箱＝垃圾桶", ko: "ゴミ＝쓰레기, 決められた場所＝정해진 곳, ゴミ箱＝쓰레기통", vi: "ゴミ = rác, 決められた場所 = nơi quy định, ゴミ箱 = thùng rác", my: "ゴミ = အမှိုက်, 決められた場所 = သတ်မှတ်ထားတဲ့နေရာ, ゴミ箱 = အမှိုက်ပုံး", ne: "ゴミ = फोहोर, 決められた場所 = तोकिएको ठाउँ, ゴミ箱 = फोहोर बाकस", ru: "ゴミ = мусор, 決められた場所 = отведённое место, ゴミ箱 = урна", si: "ゴミ = කුණු, 決められた場所 = නියමිත ස්ථානය, ゴミ箱 = කුණු බඳුන" },
        category: "kehidupan",
        difficulty: 3,
      },
    ],
  },
  N3: {
    desc: "Soal listening JLPT N3 — tingkat menengah atas, topik sosial, budaya, dan kehidupan sehari-hari yang kompleks",
    cats: ["もんだい1", "もんだい2", "もんだい3", "もんだい4", "もんだい5"],
    items: [
      // ============================================
      // もんだい1 — Pemahaman Informasi (5 soal)
      // ============================================
      {
        id: "n3_1",
        title: "もんだい1 — Soal 1",
        jp: "今週末のコンサートは、予想以上の反響があり、前売り券が完売したそうです。当日券も若干枚数が用意されているとのことですが、早めに会場に来た方が良さそうです。",
        hint: { id: "Konser akhir pekan ini mendapat respons yang melebihi perkiraan dan tiket pra-penjualan habis. Dikatakan tiket hari juga disediakan dalam jumlah terbatas, tapi sebaiknya datang lebih awal ke tempat.", en: "This weekend's concert got a response exceeding expectations and advance tickets sold out. Same-day tickets are said to be available in limited numbers, so it's best to arrive early.", ja: "今週末のコンサートは予想を上回る反響があり、前売り券は完売しました。当日券も限定数で用意されているそうですが、早めに会場に来た方がいいです。", zh: "本周末的音乐会反响超出预期，预售票已售罄。据说当日票也有限量供应，最好提早到场。", ko: "이번 주말 콘서트는 예상을 뛰어넘는 반응이 있어 예매권이 매진되었습니다. 당일권도 한정 수량으로 준비되어 있다고 하니 일찍 오시는 것이 좋습니다.", vi: "Buổi hòa nhạc cuối tuần này nhận được phản hồi vượt dự kiến và vé bán trước đã hết. Nghe nói vé trong ngày cũng có số lượng giới hạn, nên đến sớm thì tốt hơn.", my: "ဒီအပတ်စွန်း ဂီတပွဲက မျှော်လင့်ထားတာထက် ပိုကောင်းတဲ့ တုန့်ပြန်မှုရရှိပြီး ကြိုတင်လက်မှတ်တွေ ကုန်သွားပါပြီ။ အဲ့နေ့လက်မှတ်တွေလည်း အရေအတွက်ကန့်သတ်ထားတယ်လို့ ကြားရတယ်၊ စောစောလာတာ ပိုကောင်းတယ်။", ne: "यस सप्ताहान्तको कन्सर्टले अपेक्षाभन्दा बढी प्रतिक्रिया पायो र अग्रिम टिकट सकिए। सोही दिनको टिकट पनि सीमित मात्रामा उपलब्ध हुने भनिएको छ, त्यसैले चाँडै आउनु राम्रो हुन्छ।", ru: "На концерт в эти выходные отклик превзошёл ожидания, и предпродажные билеты закончились. Билеты в день концерта тоже, говорят, в ограниченном количестве, поэтому лучше приехать пораньше.", si: "මේ සති අන්තයේ පවත්වන ප්‍රසංගයට අපේක්ෂාවට වඩා ප්‍රතිචාරයක් ලැබී කලින් අලෙවි කරන ටිකට් ඉවරයි. දිනයේ ටිකට් සීමිත ප්‍රමාණයක් තියෙනවා කියලා කියනවා, ඉක්මනින් එනවා නම් හොඳයි." },
        choices: [
          "前売り券はまだ残っている",
          "当日券は確実に買える",
          "前売り券が完売した",
          "コンサートは中止になった",
        ],
        answer: 2,
        explanation:
          { id: "前売り券 = tiket pra-penjualan, 完売 = habis terjual, 当日券 = tiket hari H", en: "前売り券 = advance ticket, 完売 = sold out, 当日券 = same-day ticket", ja: "前売り券＝前売り券、完売＝完売、当日券＝当日券", zh: "前売り券＝预售票，完売＝售罄，当日券＝当日票", ko: "前売り券＝예매권, 完売＝매진, 当日券＝당일권", vi: "前売り券 = vé bán trước, 完売 = bán hết, 当日券 = vé trong ngày", my: "前売り券 = ကြိုတင်လက်မှတ်, 完売 = ကုန်သွားသည်, 当日券 = အဲ့နေ့လက်မှတ်", ne: "前売り券 = अग्रिम टिकट, 完売 = सकिनु, 当日券 = सोही दिनको टिकट", ru: "前売り券 = предпродажный билет, 完売 = распродано, 当日券 = билет в день события", si: "前売り券 = කලින් ටිකට්, 完売 = ඉවරයි, 当日券 = දින ටිකට්" },
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_2",
        title: "もんだい1 — Soal 2",
        jp: "田中さんは来月から海外勤務が決まったそうです。彼の送別会を今週の金曜日に行う予定ですが、皆さんの都合はいかがでしょうか。",
        hint: { id: "Kabarnya Tanaka-san sudah ditugaskan ke luar negeri mulai bulan depan. Kami berencana mengadakan acara perpisahan untuknya Jumat minggu ini, bagaimana dengan jadwal kalian?", en: "It's said Tanaka-san has been assigned overseas starting next month. We're planning a farewell party for him this Friday, how's your schedule?", ja: "田中さんは来月から海外勤務になるそうです。今週の金曜日に送別会を開く予定ですが、皆さんのご都合はいかがですか。", zh: "据说田中先生下个月开始海外工作。我们计划这周五为他举办欢送会，大家方便吗？", ko: "다나카 씨는 다음 달부터 해외 근무를 하게 된다고 합니다. 이번 주 금요일에 송별회를 열 예정인데 여러분 시간 괜찮으세요?", vi: "Nghe nói anh Tanaka sẽ đi công tác nước ngoài từ tháng sau. Chúng tôi dự định tổ chức tiệc chia tay vào thứ Sáu tuần này, mọi người có rảnh không?", my: "တနာကစံက နောက်လကနေ နိုင်ငံခြားတာဝန်ထမ်းဆောင်ရမယ်လို့ ကြားတယ်။ ဒီအပတ် သောကြာနေ့မှာ နှုတ်ဆက်ပွဲ ကျင်းပဖို့ စီစဉ်ထားတယ်၊ ရဲ့ အားပါလား။", ne: "तानाकाजी अर्को महिनादेखि विदेशमा काम गर्ने भएका छन् रे। हामी यस शुक्रबार बिदाइ पार्टी गर्ने योजना बनाएका छौं, तपाईंहरूको समय मिल्छ?", ru: "Говорят, Танака переводят на работу за границу со следующего месяца. Мы планируем прощальную вечеринку в эту пятницу, как у вас со временем?", si: "තනකා සාන් ලබන මාසේ ඉඳන් විදේශ රැකියාවක් කරනවා කියලා ඇහුණා. මේ සිකුරාදා ඔහුට සමුගැනීමේ පාටියක් තියන්න හදනවා, ඔබලාට වේලාව හරියද?" },
        choices: [
          "田中さんは来月から海外勤務だ",
          "送別会は来月行う",
          "田中さんは辞職した",
          "海外勤務は決まっていない",
        ],
        answer: 0,
        explanation:
          { id: "海外勤務 = penugasan luar negeri, 送別会 = acara perpisahan, 都合 = jadwal/kondisi", en: "海外勤務 = overseas assignment, 送別会 = farewell party, 都合 = schedule/convenience", ja: "海外勤務＝海外勤務、送別会＝送別会、都合＝都合", zh: "海外勤務＝海外工作，送別会＝欢送会，都合＝方便", ko: "海外勤務＝해외 근무, 送別会＝송별회, 都合＝사정", vi: "海外勤務 = công tác nước ngoài, 送別会 = tiệc chia tay, 都合 = lịch trình", my: "海外勤務 = နိုင်ငံခြားတာဝန်ထမ်းဆောင်ခြင်း, 送別会 = နှုတ်ဆက်ပွဲ, 都合 = အဆင်ပြေမှု", ne: "海外勤務 = विदेश काम, 送別会 = बिदाइ पार्टी, 都合 = सुविधा", ru: "海外勤務 = работа за границей, 送別会 = прощальная вечеринка, 都合 = удобство", si: "海外勤務 = විදේශ රැකියාව, 送別会 = සමුගැනීමේ පාටිය, 都合 = පහසුව" },
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_3",
        title: "もんだい1 — Soal 3",
        jp: "この地域では、来月から新しいゴミ分別ルールが導入されます。今までとは分別方法が変わりますので、市のホームページで確認するようにしてください。",
        hint: { id: "Di wilayah ini, aturan pemilahan sampah baru akan diberlakukan mulai bulan depan. Cara pemilahan berbeda dari sebelumnya, jadi harap cek di situs web kota.", en: "New trash sorting rules will be enforced in this area starting next month. The sorting method differs from before, so please check the city website.", ja: "この地域では、来月からゴミ分別の新しいルールが導入されます。分別方法がこれまでと違うので、市のウェブサイトで確認してください。", zh: "本地区将从下月起实施新的垃圾分类规定。分类方法与以往不同，请在市政网站上确认。", ko: "이 지역에서는 다음 달부터 새로운 쓰레기 분리배출 규칙이 도입됩니다. 분리 방법이 이전과 다르니 시 웹사이트에서 확인해 주세요.", vi: "Khu vực này sẽ áp dụng quy định phân loại rác mới từ tháng sau. Cách phân loại khác trước, vui lòng kiểm tra trên trang web thành phố.", my: "ဒီဒေသမှာ နောက်လကနေ အမှိုက်ခွဲခြားစည်းမျဉ်းအသစ် စတင်အသုံးပြုပါမယ်။ ခွဲခြားနည်းက ယခင်ကနဲ့ မတူတော့ပါဘူး၊ မြို့တော် ဝက်ဘ်ဆိုက်မှာ စစ်ဆေးပါ။", ne: "यस क्षेत्रमा अर्को महिनादेखि नयाँ फोहोर छुट्याउने नियम लागू हुनेछ। छुट्याउने तरिका पहिलेभन्दा फरक भएकोले सहरको वेबसाइटमा जाँच गर्नुहोस्।", ru: "В этом районе с следующего месяца вводятся новые правила сортировки мусора. Способ сортировки отличается от прежнего, проверьте на сайте города.", si: "මේ ප්‍රදේශයේ ලබන මාසේ ඉඳන් අලුත් කුණු වර්ග කිරීමේ නීති ක්‍රියාත්මක වෙනවා. වර්ග කරන ක්‍රමය කලින් වගේ නෙවෙයි, නගර වෙබ් අඩවියෙන් පරීක්ෂා කරන්න." },
        choices: [
          "ゴミ分別ルールは変わらない",
          "新しいゴミ分別ルールが導入される",
          "ゴミ分別は不要になる",
          "市のホームページは関係ない",
        ],
        answer: 1,
        explanation:
          { id: "ゴミ分別 = pemilahan sampah, ルール = aturan, 導入 = diberlakukan, 確認 = cek", en: "ゴミ分別 = trash sorting, ルール = rule, 導入 = enforced/introduced, 確認 = check", ja: "ゴミ分別＝ゴミ分別、ルール＝ルール、導入＝導入、確認＝確認", zh: "ゴミ分別＝垃圾分类，ルール＝规定，導入＝实施，確認＝确认", ko: "ゴミ分別＝쓰레기 분리, ルール＝규칙, 導入＝도입, 確認＝확인", vi: "ゴミ分別 = phân loại rác, ルール = quy định, 導入 = áp dụng, 確認 = kiểm tra", my: "ゴミ分別 = အမှိုက်ခွဲခြားခြင်း, ルール = စည်းမျဉ်း, 導入 = စတင်အသုံးပြုခြင်း, 確認 = စစ်ဆေးခြင်း", ne: "ゴミ分別 = फोहोर छुट्याउने, ルール = नियम, 導入 = लागू, 確認 = जाँच", ru: "ゴミ分別 = сортировка мусора, ルール = правило, 導入 = введение, 確認 = проверка", si: "ゴミ分別 = කුණු වර්ග කිරීම, ルール = නීතිය, 導入 = ක්‍රියාත්මක කිරීම, 確認 = පරීක්ෂාව" },
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_4",
        title: "もんだい1 — Soal 4",
        jp: "昨日のニュースで、来年度から消費税がさらに引き上げられる可能性があると報じられていました。家計に与える影響が心配ですね。",
        hint: { id: "Di berita kemarin, diberitakan bahwa ada kemungkinan pajak konsumsi akan dinaikkan lagi mulai tahun depan. Saya khawatir tentang dampaknya pada anggaran rumah tangga.", en: "Yesterday's news reported the consumption tax may be raised again starting next year. I'm worried about the effect on the household budget.", ja: "昨日のニュースで、来年から消費税がまた引き上げられる可能性があると報道されました。家計への影響が心配です。", zh: "昨天的新闻报道说，明年起消费税可能再次上调。我担心对家庭开支的影响。", ko: "어제 뉴스에서 내년부터 소비세가 또 인상될 가능성이 있다고 보도되었습니다. 가계에 미칠 영향이 걱정됩니다.", vi: "Bản tin hôm qua đưa tin thuế tiêu dùng có thể tăng lại từ năm sau. Tôi lo lắng về ảnh hưởng đến chi tiêu gia đình.", my: "မနေ့က သတင်းမှာ လာမည့်နှစ်ကနေ စားသုံးခွန်ကို ထပ်တိုးနိုင်ခြေရှိတယ်လို့ ဖော်ပြခဲ့ပါတယ်။ အိမ်ထောင်စု ကုန်ကျစရိတ်ကို ထိခိုက်မှာ စိုးရိမ်တယ်။", ne: "हिजोको समाचारमा अर्को वर्षदेखि उपभोग कर फेरि बढ्न सक्ने सम्भावना रहेको बताइयो। घरायसी बजेटमा पर्ने असरबारे चिन्तित छु।", ru: "Вчера в новостях сообщили, что налог на потребление может снова вырасти со следующего года. Я беспокоюсь о влиянии на семейный бюджет.", si: "ඊයේ ප්‍රවෘත්තියේ ලබන අවුරුද්දේ ඉඳන් පරිභෝජන බද්ද නැවත වැඩි කරන ඉඩක් තියෙනවා කියලා වාර්තා වුණා. ගෘහස්ථ වියදමට වන බලපෑම ගැන කනගාටුයි." },
        choices: [
          "消費税が引き下げられる",
          "消費税が引き上げられる可能性がある",
          "消費税は変わらない",
          "家計に影響はない",
        ],
        answer: 1,
        explanation:
          { id: "消費税 = pajak konsumsi, 引き上げられる = dinaikkan, 可能性 = kemungkinan, 家計 = anggaran rumah tangga", en: "消費税 = consumption tax, 引き上げられる = to be raised, 可能性 = possibility, 家計 = household budget", ja: "消費税＝消費税、引き上げられる＝引き上げられる、可能性＝可能性、家計＝家計", zh: "消費税＝消费税，引き上げられる＝被上调，可能性＝可能性，家計＝家庭开支", ko: "消費税＝소비세, 引き上げられる＝인상되다, 可能性＝가능성, 家計＝가계", vi: "消費税 = thuế tiêu dùng, 引き上げられる = bị tăng, 可能性 = khả năng, 家計 = ngân sách gia đình", my: "消費税 = စားသုံးခွန်, 引き上げられる = တိုးမြှင့်ခြင်းခံရသည်, 可能性 = ဖြစ်နိုင်ခြေ, 家計 = အိမ်ထောင်စုကုန်ကျစရိတ်", ne: "消費税 = उपभोग कर, 引き上げられる = बढाइनु, 可能性 = सम्भावना, 家計 = घरायसी बजेट", ru: "消費税 = налог на потребление, 引き上げられる = быть повышенным, 可能性 = вероятность, 家計 = семейный бюджет", si: "消費税 = පරිභෝජන බද්ද, 引き上げられる = වැඩි කිරීම, 可能性 = හැකියාව, 家計 = ගෘහස්ථ වියදම" },
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_5",
        title: "もんだい1 — Soal 5",
        jp: "この図書館では、利用者の要望に応えて、土曜日の開館時間を延長することになりました。ただし、日曜日と祝日は今まで通り休館です。",
        hint: { id: "Perpustakaan ini akan memperpanjang jam buka pada hari Sabtu untuk menanggapi permintaan pengguna. Namun, hari Minggu dan hari libur tetap tutup seperti sebelumnya.", en: "This library will extend its Saturday hours to respond to user requests. However, Sundays and holidays remain closed as before.", ja: "この図書館は利用者の要望に応えて、土曜日の開館時間を延長します。でも、日曜日と祝日はこれまで通り休館です。", zh: "这家图书馆将根据用户需求延长周六开放时间。但周日和节假日仍照常闭馆。", ko: "이 도서관은 이용자 요청에 응해 토요일 개관 시간을 연장합니다. 하지만 일요일과 공휴일은 기존대로 휴관입니다.", vi: "Thư viện này sẽ kéo dài giờ mở cửa thứ Bảy để đáp ứng yêu cầu người dùng. Tuy nhiên, Chủ nhật và ngày lễ vẫn đóng cửa như trước.", my: "ဒီစာကြည့်တိုက်က အသုံးပြုသူတွေရဲ့ တောင်းဆိုချက်နဲ့အညီ စနေနေ့ ဖွင့်ချိန်ကို တိုးမယ်။ ဒါပေမယ့် တနင်္ဂနွေနဲ့ အားလပ်ရက်တွေမှာတော့ ယခင်အတိုင်း ပိတ်ပါတယ်။", ne: "यो पुस्तकालयले प्रयोगकर्ताको अनुरोधअनुसार शनिबारको खुल्ने समय बढाउनेछ। तर आइतबार र बिदाका दिनहरूमा पहिलेजस्तै बन्द रहनेछ।", ru: "Эта библиотека продлит часы работы по субботам в ответ на просьбы пользователей. Однако по воскресеньям и праздникам она, как и раньше, закрыта.", si: "මේ පුස්තකාලය පරිශීලකයන්ගේ ඉල්ලීම්වලට ප්‍රතිචාර වශයෙන් සෙනසුරාදා විවෘත වේලාව දික් කරනවා. ඒත් ඉරිදා සහ නිවාඩු දින කලින් වගේම වැහිලා තියෙනවා." },
        choices: [
          "土曜日の開館時間が延長される",
          "日曜日も開館する",
          "開館時間は変わらない",
          "図書館は閉館する",
        ],
        answer: 0,
        explanation:
          { id: "利用者 = pengguna, 要望 = permintaan, 延長 = perpanjangan, 休館 = tutup", en: "利用者 = user, 要望 = request, 延長 = extension, 休館 = closed (library)", ja: "利用者＝利用者、要望＝要望、延長＝延長、休館＝休館", zh: "利用者＝使用者，要望＝要求，延長＝延长，休館＝闭馆", ko: "利用者＝이용자, 要望＝요청, 延長＝연장, 休館＝휴관", vi: "利用者 = người dùng, 要望 = yêu cầu, 延長 = kéo dài, 休館 = đóng cửa", my: "利用者 = အသုံးပြုသူ, 要望 = တောင်းဆိုချက်, 延長 = တိုးချဲ့ခြင်း, 休館 = ပိတ်ခြင်း", ne: "利用者 = प्रयोगकर्ता, 要望 = अनुरोध, 延長 = विस्तार, 休館 = बन्द", ru: "利用者 = пользователь, 要望 = просьба, 延長 = продление, 休館 = закрытие", si: "利用者 = පරිශීලකයා, 要望 = ඉල්ලීම, 延長 = දික් කිරීම, 休館 = වැසීම" },
        category: "sekolah",
        difficulty: 4,
      },

      // ============================================
      // もんだい2 — Pemahaman Poin Penting (5 soal)
      // ============================================
      {
        id: "n3_6",
        title: "もんだい2 — Soal 1",
        jp: "A: 新しいパソコンを買おうと思っているんだけど、何かおすすめはある？ B: 用途によるね。ゲームがメインなら、グラフィックボードが強いモデルがいいよ。A: 主に仕事で使うから、軽くてバッテリーが長持ちするのがいいな。B: それなら、このモデルがぴったりだと思うよ。",
        hint: { id: "A: Aku mau beli komputer baru, ada rekomendasi? B: Tergantung kebutuhan. Kalau buat main game, model dengan kartu grafis kuat bagus. A: Aku pakai untuk kerja, yang ringan dan baterai tahan lama. B: Kalau begitu, model ini cocok.", en: "A: I want to buy a new computer, any recommendations? B: Depends on the purpose. For gaming, one with a strong graphics card is good. A: I use it for work, something light with long battery life. B: Then this model suits you.", ja: "A：新しいパソコンを買いたいんですが、おすすめはありますか。B：用途によりますね。ゲームなら、グラフィックボードが強いモデルがいいです。A：私は仕事用で、軽くてバッテリーが長持ちするのがいいです。B：それなら、このモデルが合いますよ。", zh: "A：我想买台新电脑，有推荐吗？B：看用途。玩游戏的话，显卡强的机型比较好。A：我是工作用，想要轻便、续航长的。B：那这款适合你。", ko: "A: 새 컴퓨터를 사고 싶은데 추천 있어요? B: 용도에 따라 달라요. 게임용이면 그래픽카드 강한 모델이 좋아요. A: 저는 업무용이라 가볍고 배터리 오래가는 게 좋아요. B: 그럼 이 모델이 맞겠네요.", vi: "A: Tôi muốn mua máy tính mới, có gợi ý không? B: Tùy mục đích. Nếu chơi game thì loại card đồ họa mạnh tốt hơn. A: Tôi dùng để làm việc, muốn loại nhẹ và pin bền. B: Vậy thì mẫu này phù hợp.", my: "A: ကွန်ပျူတာအသစ် ဝယ်ချင်တယ်၊ အကြံပြုစရာရှိလား။ B: သုံးမယ့်ရည်ရွယ်ချက်ပေါ်မူတည်တယ်။ ဂိမ်းဆော့မယ်ဆို ဂရပ်ဖစ်ကတ် ကောင်းတဲ့မော်ဒယ်ကောင်းတယ်။ A: ကျွန်တော် အလုပ်သုံးအတွက်၊ ပေါ့ပြီး ဘက်ထရီရေရှည်ခံတာလိုတယ်။ B: ဒါဆို ဒီမော်ဒယ် ကိုက်ညီပါတယ်။", ne: "A: नयाँ कम्प्युटर किन्न चाहन्छु, कुनै सुझाव छ? B: प्रयोजनमा भर पर्छ। गेमिङका लागि, राम्रो ग्राफिक कार्ड भएको मोडेल राम्रो हुन्छ। A: मैले कामको लागि प्रयोग गर्छु, हल्का र ब्याट्री लामो चल्ने चाहिन्छ। B: त्यसो भए यो मोडेल उपयुक्त छ।", ru: "А: Хочу купить новый компьютер, есть рекомендации? Б: Зависит от цели. Для игр хороша модель с мощной видеокартой. А: Я использую для работы, нужен лёгкий с долгим временем автономной работы. Б: Тогда эта модель подойдёт.", si: "A: අලුත් පරිගණකයක් ගන්න ඕන, යෝජනාවක් තියෙනවද? B: භාවිතය අනුවයි. ගේම් සෙල්ලම් කරනවා නම් ග්‍රැෆික්ස් කාඩ් ශක්තිමත් මොඩලයක් හොඳයි. A: මම වැඩ සඳහා පාවිච්චි කරන්නේ, සැහැල්ලු, බැටරි වැඩි කාලයක් යන එකක් ඕන. B: එහෙනම් මේ මොඩලය ගැලපෙනවා." },
        choices: [
          "ゲーム用のパソコンをおすすめしている",
          "仕事用の軽いパソコンをおすすめしている",
          "どちらの用途にも使えない",
          "パソコンを買わない方がいい",
        ],
        answer: 1,
        explanation:
          { id: "用途 = kegunaan, グラフィックボード = kartu grafis, バッテリー = baterai", en: "用途 = purpose, グラフィックボード = graphics card, バッテリー = battery", ja: "用途＝用途、グラフィックボード＝グラフィックボード、バッテリー＝バッテリー", zh: "用途＝用途，グラフィックボード＝显卡，バッテリー＝电池", ko: "用途＝용도, グラフィックボード＝그래픽카드, バッテリー＝배터리", vi: "用途 = mục đích sử dụng, グラフィックボード = card đồ họa, バッテリー = pin", my: "用途 = အသုံးပြုရည်ရွယ်ချက်, グラフィックボード = ဂရပ်ဖစ်ကတ်, バッテリー = ဘက်ထရီ", ne: "用途 = प्रयोजन, グラフィックボード = ग्राफिक कार्ड, バッテリー = ब्याट्री", ru: "用途 = назначение, グラフィックボード = видеокарта, バッテリー = аккумулятор", si: "用途 = භාවිතය, グラフィックボード = ග්‍රැෆික්ස් කාඩ්, バッテリー = බැටරිය" },
        category: "belanja",
        difficulty: 4,
      },
      {
        id: "n3_7",
        title: "もんだい2 — Soal 2",
        jp: "A: 来月の旅行、どこに行くか決まった？ B: まだ迷ってるんだ。北海道か沖縄かで悩んでて。A: どちらもいいところだね。でも、今の季節なら北海道の方が涼しくて過ごしやすいかもしれないよ。",
        hint: { id: "A: Sudah putuskan ke mana liburan bulan depan? B: Masih bingung. Bingung antara Hokkaido atau Okinawa. A: Keduanya bagus. Tapi musim ini Hokkaido lebih sejuk dan nyaman mungkin.", en: "A: Decided where to go on vacation next month? B: Still unsure. Torn between Hokkaido or Okinawa. A: Both are great. But this season Hokkaido might be cooler and more comfortable.", ja: "A：来月の休みはどこに行くか決めましたか。B：まだ迷っています。北海道か沖縄か迷っています。A：どちらもいいですね。でも、この時期は北海道の方が涼しくて過ごしやすいかもしれません。", zh: "A：下个月的假期决定去哪里了吗？B：还在犹豫。在北海道和冲绳之间犹豫。A：两个都不错呢。不过这个季节北海道可能更凉快舒适。", ko: "A: 다음 달 휴가 어디로 갈지 정했어요? B: 아직 고민 중이에요. 홋카이도랑 오키나와 사이에서 고민이에요. A: 둘 다 좋죠. 근데 이 시기엔 홋카이도가 더 시원하고 지내기 좋을지도요.", vi: "A: Đã quyết định kỳ nghỉ tháng sau đi đâu chưa? B: Vẫn còn phân vân. Phân vân giữa Hokkaido hay Okinawa. A: Cả hai đều tốt. Nhưng mùa này Hokkaido có thể mát mẻ và dễ chịu hơn.", my: "A: နောက်လအားလပ်ရက် ဘယ်သွားမလဲ ဆုံးဖြတ်ပြီးပြီလား။ B: တွေးနေဆဲပါ။ ဟိုကိုက်ဒိုလား အိုကီနာဝါလား တွေးနေတယ်။ A: နှစ်ခုစလုံး ကောင်းတယ်။ ဒါပေမယ့် ဒီရာသီမှာ ဟိုကိုက်ဒို ပိုအေးပြီး နေရတာ ပိုကောင်းနိုင်တယ်။", ne: "A: अर्को महिनाको बिदा कहाँ जाने निर्णय गर्नुभयो? B: अझै अन्यौलमा छु। होक्काइडो कि ओकिनावा भनेर अन्यौलमा छु। A: दुवै राम्रो छन्। तर यस सिजनमा होक्काइडो चिसो र आरामदायी हुन सक्छ।", ru: "А: Решили, куда поедете в отпуск в следующем месяце? Б: Всё ещё сомневаюсь. Между Хоккайдо и Окинавой. А: Оба хороши. Но в это время года на Хоккайдо, наверное, прохладнее и комфортнее.", si: "A: ලබන මාසේ නිවාඩුවට කොහෙද යන්නේ කියලා තීරණය කළාද? B: තාම හිතාගන්න බෑ. හොකායිඩෝද ඔකිනාවාද කියලා හිතාගන්න බෑ. A: දෙකම හොඳයි. ඒත් මේ කාලේ හොකායිඩෝ ටිකක් සිසිල් සහ සුවපහසු වෙන්න පුළුවන්." },
        choices: [
          "北海道と沖縄のどちらにするか迷っている",
          "旅行に行かないことに決めた",
          "海外旅行に行くことに決めた",
          "沖縄に決めた",
        ],
        answer: 0,
        explanation:
          { id: "迷っている = sedang bingung, 北海道 = Hokkaido, 沖縄 = Okinawa, 過ごしやすい = nyaman", en: "迷っている = undecided, 北海道 = Hokkaido, 沖縄 = Okinawa, 過ごしやすい = comfortable to spend time in", ja: "迷っている＝迷っている、北海道＝北海道、沖縄＝沖縄、過ごしやすい＝過ごしやすい", zh: "迷っている＝犹豫，北海道＝北海道，沖縄＝冲绳，過ごしやすい＝舒适宜人", ko: "迷っている＝고민 중, 北海道＝홋카이도, 沖縄＝오키나와, 過ごしやすい＝지내기 좋음", vi: "迷っている = đang phân vân, 北海道 = Hokkaido, 沖縄 = Okinawa, 過ごしやすい = dễ chịu", my: "迷っている = ဆုံးဖြတ်ရခက်နေသည်, 北海道 = ဟိုကိုက်ဒို, 沖縄 = အိုကီနာဝါ, 過ごしやすい = နေထိုင်ရလွယ်ကူသည်", ne: "迷っている = अन्यौलमा, 北海道 = होक्काइडो, 沖縄 = ओकिनावा, 過ごしやすい = आरामदायी", ru: "迷っている = не могу решить, 北海道 = Хоккайдо, 沖縄 = Окинава, 過ごしやすい = комфортно находиться", si: "迷っている = හිතාගන්න බෑ, 北海道 = හොකායිඩෝ, 沖縄 = ඔකිනාවා, 過ごしやすい = සුවපහසුයි" },
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_8",
        title: "もんだい2 — Soal 3",
        jp: "A: 最近、夜遅くまで仕事が続いて疲れたよ。B: それは大変だね。たまには早く帰って休んだ方がいいよ。A: そうだね。今日は早く帰ろうかな。",
        hint: { id: "A: Akhir-akhir ini kerja sampai larut malam, lelah. B: Itu berat ya. Sekali-kali pulang lebih awal istirahat lebih baik. A: Ya. Hari ini pulang lebih awal deh.", en: "A: I've been working late recently, tired. B: That's tough. Going home early for rest once in a while is better. A: Yeah. I'll go home early today.", ja: "A：最近夜遅くまで働いていて、疲れました。B：それは大変ですね。たまには早く帰って休んだ方がいいですよ。A：そうですね。今日は早く帰ります。", zh: "A：最近工作到很晚，累了。B：那真辛苦啊。偶尔早点回家休息比较好。A：是啊。今天早点回家吧。", ko: "A: 요즘 밤늦게까지 일해서 피곤해요. B: 힘드시겠어요. 가끔은 일찍 퇴근해서 쉬는 게 좋아요. A: 그러네요. 오늘은 일찍 갈게요.", vi: "A: Gần đây làm việc đến khuya, mệt quá. B: Vất vả nhỉ. Thỉnh thoảng về sớm nghỉ ngơi thì tốt hơn. A: Đúng vậy. Hôm nay về sớm vậy.", my: "A: မကြာသေးမီက ညနက်အထိ အလုပ်လုပ်နေရလို့ ပင်ပန်းတယ်။ B: အဲဒါ ခက်ခဲတာပဲနော်။ တစ်ခါတစ်လေ စောစောပြန်ပြီး နားရတာ ပိုကောင်းတယ်။ A: ဟုတ်တယ်။ ဒီနေ့ စောစောပြန်တော့မယ်။", ne: "A: हिजोआज राति ढिलोसम्म काम गरेर थाकें। B: त्यो त गाह्रो हुन्छ नि। कहिलेकाहीं चाँडै घर गएर आराम गर्नु राम्रो हुन्छ। A: हो नि। आज चाँडै घर जान्छु।", ru: "А: В последнее время работаю допоздна, устал. Б: Это тяжело. Иногда лучше уходить пораньше и отдыхать. А: Да. Сегодня пойду домой пораньше.", si: "A: මෑතක ඉඳන් රාත්‍රී ප්‍රමාද වෙනකම් වැඩ කරලා මහන්සියි. B: ඒක අමාරු වැඩක් නේද. ඉඳහිට ඉක්මනට ගෙදර ගිහින් විවේක ගන්න එක හොඳයි. A: ඔව්. අද ඉක්මනට ගෙදර යනවා." },
        choices: [
          "仕事が忙しくて疲れている",
          "仕事が暇で疲れている",
          "毎日早く帰っている",
          "休む必要はない",
        ],
        answer: 0,
        explanation:
          { id: "夜遅く = larut malam, 疲れた = lelah, 休んだ方がいい = sebaiknya istirahat", en: "夜遅く = late at night, 疲れた = tired, 休んだ方がいい = should rest", ja: "夜遅く＝夜遅く、疲れた＝疲れた、休んだ方がいい＝休んだ方がいい", zh: "夜遅く＝深夜，疲れた＝累了，休んだ方がいい＝最好休息", ko: "夜遅く＝밤늦게, 疲れた＝피곤하다, 休んだ方がいい＝쉬는 게 좋다", vi: "夜遅く = khuya, 疲れた = mệt, 休んだ方がいい = nên nghỉ ngơi", my: "夜遅く = ညနက်, 疲れた = ပင်ပန်းသည်, 休んだ方がいい = နားသင့်သည်", ne: "夜遅く = राति ढिलो, 疲れた = थाकेको, 休んだ方がいい = आराम गर्नु राम्रो", ru: "夜遅く = поздно ночью, 疲れた = устал, 休んだ方がいい = лучше отдохнуть", si: "夜遅く = රාත්‍රී ප්‍රමාද වී, 疲れた = මහන්සියි, 休んだ方がいい = විවේක ගැනීම හොඳයි" },
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_9",
        title: "もんだい2 — Soal 4",
        jp: "A: このレストラン、人気みたいだね。B: うん、予約しないと入れないらしいよ。A: じゃあ、来週の土曜日に予約しておこうか。B: そうしよう！",
        hint: { id: "A: Restoran ini sepertinya populer ya. B: Ya, katanya kalau tidak reservasi tidak bisa masuk. A: Kalau begitu, kita reservasi untuk Sabtu minggu depan yuk. B: Ayo!", en: "A: This restaurant seems popular. B: Yeah, they say you can't get in without a reservation. A: Then let's reserve for next Saturday. B: Let's do it!", ja: "A：このレストラン人気があるみたいですね。B：はい、予約しないと入れないそうですよ。A：それなら、来週の土曜日に予約しましょう。B：そうしましょう！", zh: "A：这家餐厅好像很受欢迎呢。B：是啊，听说不预约就进不去。A：那我们预约下周六吧。B：好的！", ko: "A: 이 레스토랑 인기 있는 것 같아요. B: 네, 예약 안 하면 못 들어간대요. A: 그럼 다음 주 토요일로 예약합시다. B: 그래요!", vi: "A: Nhà hàng này có vẻ nổi tiếng nhỉ. B: Ừ, nghe nói không đặt trước thì không vào được. A: Vậy đặt trước cho thứ Bảy tuần sau nhé. B: Đi thôi!", my: "A: ဒီစားသောက်ဆိုင် လူကြိုက်များတယ်ထင်တယ်နော်။ B: ဟုတ်တယ်၊ ကြိုမမှာရင် မဝင်ရဘူးလို့ ကြားတယ်။ A: ဒါဆို လာမည့်စနေနေ့ မှာလိုက်ကြရအောင်။ B: အဲဒါလုပ်ကြရအောင်!", ne: "A: यो रेस्टुरेन्ट लोकप्रिय जस्तो देखिन्छ नि। B: हो, बुकिङ नगरी छिर्न नपाइने रे। A: त्यसो भए अर्को शनिबारको लागि बुकिङ गरौं। B: गरौं!", ru: "А: Этот ресторан, кажется, популярен. Б: Да, говорят, без брони не попасть. А: Тогда забронируем на следующую субботу. Б: Давай!", si: "A: මේ රෙස්ටොරන්ට් එක ජනප්‍රියයි වගේ නේද. B: ඔව්, වෙන් නොකළොත් ඇතුල් වෙන්න බෑ කියලා ඇහුණා. A: එහෙනම් ලබන සෙනසුරාදාට වෙන් කරගමු. B: යමු!" },
        choices: [
          "予約なしでも入れる",
          "予約が必要だ",
          "来週の日曜日に予約する",
          "レストランは閉店した",
        ],
        answer: 1,
        explanation:
          { id: "人気 = populer, 予約 = reservasi, 入れない = tidak bisa masuk", en: "人気 = popular, 予約 = reservation, 入れない = can't enter", ja: "人気＝人気、予約＝予約、入れない＝入れない", zh: "人気＝受欢迎，予約＝预约，入れない＝进不去", ko: "人気＝인기, 予約＝예약, 入れない＝못 들어감", vi: "人気 = phổ biến, 予約 = đặt trước, 入れない = không vào được", my: "人気 = လူကြိုက်များသည်, 予約 = ကြိုတင်မှာယူသည်, 入れない = ဝင်လို့မရ", ne: "人気 = लोकप्रिय, 予約 = बुकिङ, 入れない = छिर्न नपाइने", ru: "人気 = популярность, 予約 = бронирование, 入れない = нельзя войти", si: "人気 = ජනප්‍රියත්වය, 予約 = වෙන් කිරීම, 入れない = ඇතුල් වෙන්න බෑ" },
        category: "makanan",
        difficulty: 4,
      },
      {
        id: "n3_10",
        title: "もんだい2 — Soal 5",
        jp: "A: 来週の会議、資料はもう準備できた？ B: まだ半分くらいしかできてないんだ。A: じゃあ、明日までに終わらせよう。手伝うよ。B: 本当？助かるよ！",
        hint: { id: "A: Untuk rapat minggu depan, dokumen sudah siap? B: Baru setengah selesai. A: Kalau begitu, selesaikan besok. Aku bantu. B: Benarkah? Sangat membantu!", en: "A: For next week's meeting, are the documents ready? B: Only half done. A: Then finish it tomorrow. I'll help. B: Really? That's a big help!", ja: "A：来週の会議の資料、準備できていますか。B：まだ半分しかできていません。A：それなら、明日までに終わらせましょう。手伝いますよ。B：本当ですか？とても助かります！", zh: "A：下周会议的资料准备好了吗？B：还只完成了一半。A：那明天前完成吧，我来帮忙。B：真的吗？太感谢了！", ko: "A: 다음 주 회의 자료 준비됐어요? B: 아직 절반밖에 못했어요. A: 그럼 내일까지 끝냅시다. 도와드릴게요. B: 정말요? 정말 큰 도움이 돼요!", vi: "A: Tài liệu cho cuộc họp tuần sau chuẩn bị xong chưa? B: Mới được nửa thôi. A: Vậy hãy hoàn thành vào ngày mai. Tôi sẽ giúp. B: Thật à? Giúp ích lắm!", my: "A: နောက်အပတ်အစည်းအဝေးအတွက် စာရွက်စာတမ်းတွေ အသင့်ဖြစ်ပြီလား။ B: တစ်ဝက်ပဲ ပြီးသေးတယ်။ A: ဒါဆို မနက်ဖြန်အထိ ပြီးအောင်လုပ်ကြရအောင်။ ကူညီပေးမယ်။ B: တကယ်လား။ အများကြီးအကူအညီရတယ်!", ne: "A: अर्को हप्ताको बैठकको लागि कागजातहरू तयार भयो? B: अझै आधा मात्र भयो। A: त्यसो भए भोलिसम्म सक्नुहोस्। म मद्दत गर्छु। B: साँच्चै? धेरै मद्दत हुन्छ!", ru: "А: Документы к совещанию на следующей неделе готовы? Б: Только наполовину. А: Тогда завтра закончим. Я помогу. Б: Правда? Это очень выручит!", si: "A: ලබන සතියේ රැස්වීම සඳහා ලේඛන සූදානම්ද? B: තාම බාගයයි ඉවර වුණේ. A: එහෙනම් හෙට වෙනකොට ඉවර කරමු. මම උදව් කරන්නම්. B: ඇත්තටම? ගොඩක් උදව් වෙනවා!" },
        choices: [
          "資料はすでに完成している",
          "資料は半分しかできていない",
          "資料は必要ない",
          "会議は中止になった",
        ],
        answer: 1,
        explanation:
          { id: "資料 = dokumen, 準備 = persiapan, 半分 = setengah, 手伝う = membantu", en: "資料 = documents, 準備 = preparation, 半分 = half, 手伝う = to help", ja: "資料＝資料、準備＝準備、半分＝半分、手伝う＝手伝う", zh: "資料＝资料，準備＝准备，半分＝一半，手伝う＝帮忙", ko: "資料＝자료, 準備＝준비, 半分＝절반, 手伝う＝돕다", vi: "資料 = tài liệu, 準備 = chuẩn bị, 半分 = một nửa, 手伝う = giúp đỡ", my: "資料 = စာရွက်စာတမ်း, 準備 = ပြင်ဆင်ခြင်း, 半分 = တစ်ဝက်, 手伝う = ကူညီသည်", ne: "資料 = कागजात, 準備 = तयारी, 半分 = आधा, 手伝う = मद्दत गर्नु", ru: "資料 = документы, 準備 = подготовка, 半分 = половина, 手伝う = помогать", si: "資料 = ලේඛන, 準備 = සූදානම, 半分 = බාගය, 手伝う = උදව් කිරීම" },
        category: "kerja",
        difficulty: 4,
      },

      // ============================================
      // もんだい3 — Pemahaman Keseluruhan (5 soal)
      // ============================================
      {
        id: "n3_11",
        title: "もんだい3 — Soal 1",
        jp: "最近、SNSの普及により、情報の伝わり方が大きく変わった。誰でも簡単に情報を発信できるようになった一方で、誤った情報が広まるリスクも増えている。情報を受け取る側も、正しい情報を見極める力が求められている。",
        hint: { id: "Akhir-akhir ini, dengan penyebaran SNS, cara informasi menyebar berubah secara drastis. Di satu sisi, siapa pun bisa dengan mudah menyebarkan informasi, tetapi di sisi lain, risiko penyebaran informasi yang salah juga meningkat. Penerima informasi juga dituntut kemampuan untuk membedakan informasi yang benar.", en: "Recently, with the spread of social media, how information spreads has changed drastically. On one hand, anyone can easily spread information, but on the other hand, the risk of spreading false information has also increased. Recipients of information are also required to have the ability to distinguish true information.", ja: "最近、SNSの普及により、情報の広がり方が大きく変わりました。一方で、誰でも簡単に情報を発信できますが、他方で、誤った情報が広まるリスクも高まっています。情報を受け取る側にも、正しい情報を見極める力が求められています。", zh: "最近，随着社交媒体的普及，信息传播方式发生了巨大变化。一方面，任何人都能轻松发布信息，但另一方面，错误信息传播的风险也在增加。信息接收者也需要具备辨别正确信息的能力。", ko: "최근 SNS 보급으로 정보가 퍼지는 방식이 크게 바뀌었습니다. 한편으로는 누구나 쉽게 정보를 발신할 수 있지만, 다른 한편으로는 잘못된 정보가 퍼질 위험도 높아지고 있습니다. 정보를 받는 쪽에도 올바른 정보를 가려내는 능력이 요구됩니다.", vi: "Gần đây, với sự phổ biến của mạng xã hội, cách thông tin lan truyền đã thay đổi lớn. Một mặt, ai cũng có thể dễ dàng phát tán thông tin, nhưng mặt khác, rủi ro lan truyền thông tin sai lệch cũng tăng lên. Người nhận thông tin cũng cần có khả năng phân biệt thông tin đúng.", my: "မကြာသေးမီက SNS ကျယ်ပြန့်လာမှုနဲ့အတူ သတင်းအချက်အလက် ပျံ့နှံ့ပုံ အလွန်ပြောင်းလဲသွားတယ်။ တစ်ဖက်မှာ လူတိုင်း အလွယ်တကူ သတင်းလွှင့်နိုင်ပေမယ့် နောက်တစ်ဖက်မှာ မမှန်ကန်တဲ့ သတင်းတွေ ပျံ့နှံ့နိုင်ခြေလည်း တိုးလာတယ်။ သတင်းလက်ခံသူတွေဘက်ကလည်း မှန်ကန်တဲ့ သတင်းကို ခွဲခြားနိုင်စွမ်း လိုအပ်တယ်။", ne: "आजकल, सामाजिक सञ्जालको फैलावटसँगै जानकारी फैलिने तरिका ठूलो परिवर्तन भएको छ। एकातिर, जो कोहीले पनि सजिलै जानकारी प्रसारण गर्न सक्छ, तर अर्कोतिर, गलत जानकारी फैलिने जोखिम पनि बढेको छ। जानकारी प्राप्त गर्नेहरूमा पनि सही जानकारी छुट्याउने क्षमता आवश्यक छ।", ru: "В последнее время с распространением соцсетей способ распространения информации сильно изменился. С одной стороны, каждый может легко распространять информацию, но с другой стороны, вырос и риск распространения ложной информации. От получателей информации также требуется умение отличать достоверную информацию.", si: "මෑතකදී, සමාජ මාධ්‍ය ව්‍යාප්ත වීමත් සමඟ තොරතුරු පැතිරෙන ආකාරය විශාල ලෙස වෙනස් වුණා. එක් අතකින්, ඕනෑම කෙනෙකුට පහසුවෙන් තොරතුරු බෙදාහැරිය හැකි වුවත්, අනෙක් අතින්, වැරදි තොරතුරු පැතිරීමේ අවදානමත් වැඩි වුණා. තොරතුරු ලබන අයටත් නිවැරදි තොරතුරු වෙන් කර හඳුනාගැනීමේ හැකියාව අවශ්‍යයි." },
        choices: [
          "SNSの普及で正しい情報だけが広がる",
          "SNSの普及で誤った情報が広まるリスクもある",
          "情報発信は専門家だけに限られている",
          "情報を見極める力は必要ない",
        ],
        answer: 1,
        explanation:
          { id: "SNS = media sosial, 普及 = penyebaran, 誤った情報 = informasi yang salah, 見極める = membedakan", en: "SNS = social media, 普及 = spread/proliferation, 誤った情報 = false information, 見極める = to discern", ja: "SNS＝SNS、普及＝普及、誤った情報＝誤った情報、見極める＝見極める", zh: "SNS＝社交媒体，普及＝普及，誤った情報＝错误信息，見極める＝辨别", ko: "SNS＝SNS, 普及＝보급, 誤った情報＝잘못된 정보, 見極める＝가려내다", vi: "SNS = mạng xã hội, 普及 = phổ biến, 誤った情報 = thông tin sai lệch, 見極める = phân biệt", my: "SNS = လူမှုကွန်ရက်, 普及 = ကျယ်ပြန့်ခြင်း, 誤った情報 = မမှန်ကန်သောသတင်း, 見極める = ခွဲခြားနိုင်စွမ်း", ne: "SNS = सामाजिक सञ्जाल, 普及 = फैलावट, 誤った情報 = गलत जानकारी, 見極める = छुट्याउनु", ru: "SNS = соцсети, 普及 = распространение, 誤った情報 = ложная информация, 見極める = различать", si: "SNS = සමාජ මාධ්‍ය, 普及 = ව්‍යාප්තිය, 誤った情報 = වැරදි තොරතුරු, 見極める = හඳුනාගැනීම" },
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_12",
        title: "もんだい3 — Soal 2",
        jp: "最近の調査によると、若者の読書離れが進んでいるという結果が出た。スマートフォンの普及により、活字に触れる機会が減ったことが原因の一つと考えられている。しかし、電子書籍の利用者は増加しており、読書の形が変わっているとも言える。",
        hint: { id: "Menurut survei terbaru, hasil menunjukkan bahwa generasi muda semakin menjauhi membaca. Salah satu penyebabnya dianggap karena berkurangnya kesempatan bersentuhan dengan teks cetak akibat penyebaran smartphone. Namun, pengguna e-book meningkat, sehingga bisa dikatakan bentuk membaca berubah.", en: "According to a recent survey, results show younger generations are reading less. One cause is thought to be fewer opportunities to engage with printed text due to smartphone spread. However, e-book users are increasing, so it could be said the form of reading is changing.", ja: "最近の調査によると、若い世代の読書離れが進んでいるという結果が出ています。原因の一つとして、スマートフォンの普及により活字に触れる機会が減っていることが考えられます。でも、電子書籍の利用者は増えているので、読書の形が変わっていると言えます。", zh: "根据最近的调查，结果显示年轻一代越来越远离阅读。原因之一被认为是智能手机的普及减少了接触印刷文字的机会。不过电子书用户在增加，可以说阅读的形式正在改变。", ko: "최근 조사에 따르면 젊은 세대의 독서 이탈이 진행되고 있다는 결과가 나왔습니다. 원인 중 하나로 스마트폰 보급으로 활자를 접할 기회가 줄어든 것을 들 수 있습니다. 하지만 전자책 이용자는 늘고 있어 독서의 형태가 변하고 있다고 할 수 있습니다.", vi: "Theo khảo sát gần đây, kết quả cho thấy thế hệ trẻ ngày càng xa rời việc đọc sách. Một nguyên nhân được cho là do sự phổ biến của điện thoại thông minh làm giảm cơ hội tiếp xúc với chữ in. Tuy nhiên, người dùng sách điện tử đang tăng lên, nên có thể nói hình thức đọc sách đang thay đổi.", my: "မကြာသေးမီက စစ်တမ်းအရ လူငယ်မျိုးဆက်များ စာဖတ်ခြင်းနဲ့ ဝေးလာနေတယ်လို့ ရလဒ်ထွက်ပါတယ်။ အကြောင်းရင်းတစ်ခုအနေနဲ့ စမတ်ဖုန်း ကျယ်ပြန့်လာမှုကြောင့် ပုံနှိပ်စာများနဲ့ ထိတွေ့ရသည့်အခွင့်အလမ်း လျော့နည်းလာတာ ဖြစ်နိုင်ပါတယ်။ ဒါပေမယ့် အီလက်ထရွန်နစ်စာအုပ် သုံးစွဲသူများ တိုးလာနေလို့ စာဖတ်ခြင်းပုံစံ ပြောင်းလဲနေတယ်လို့ ပြောလို့ရပါတယ်။", ne: "हालैको सर्वेक्षणअनुसार, युवा पुस्ता पठनबाट टाढा हुँदै गएको नतिजा देखिएको छ। एक कारणको रूपमा स्मार्टफोनको फैलावटले छापिएको लेखसँग सम्पर्क हुने अवसर घटेको मानिन्छ। तर, इ-पुस्तक प्रयोगकर्ता बढिरहेको छ, त्यसैले पठनको स्वरूप परिवर्तन भइरहेको भन्न सकिन्छ।", ru: "Согласно недавнему опросу, молодое поколение всё меньше читает. Одной из причин считается сокращение возможности соприкасаться с печатным текстом из-за распространения смартфонов. Однако число пользователей электронных книг растёт, поэтому можно сказать, что форма чтения меняется.", si: "මෑත සමීක්ෂණයකට අනුව, තරුණ පරම්පරාව කියවීමෙන් ඈත් වෙමින් යනවා කියලා ප්‍රතිඵල පෙන්වනවා. එකක් හේතුවක් ලෙස ස්මාර්ට් ෆෝන් ව්‍යාප්තිය නිසා මුද්‍රිත අකුරු සමඟ ගැටෙන අවස්ථා අඩු වීම සලකනවා. ඒත් විද්‍යුත් පොත් භාවිතා කරන අය වැඩි වෙනවා, ඒ නිසා කියවීමේ ස්වරූපය වෙනස් වෙනවා කිව හැකියි." },
        choices: [
          "若者の読書量が増えている",
          "スマートフォンの普及が読書離れの原因の一つだ",
          "電子書籍の利用者は減少している",
          "読書の形は変わっていない",
        ],
        answer: 1,
        explanation:
          { id: "読書離れ = menjauhi membaca, スマートフォン = smartphone, 電子書籍 = e-book, 増加 = meningkat", en: "読書離れ = drifting away from reading, スマートフォン = smartphone, 電子書籍 = e-book, 増加 = increase", ja: "読書離れ＝読書離れ、スマートフォン＝スマートフォン、電子書籍＝電子書籍、増加＝増加", zh: "読書離れ＝远离阅读，スマートフォン＝智能手机，電子書籍＝电子书，増加＝增加", ko: "読書離れ＝독서 이탈, スマートフォン＝스마트폰, 電子書籍＝전자책, 増加＝증가", vi: "読書離れ = xa rời việc đọc, スマートフォン = điện thoại thông minh, 電子書籍 = sách điện tử, 増加 = tăng lên", my: "読書離れ = စာဖတ်ခြင်းနဲ့ဝေးခြင်း, スマートフォン = စမတ်ဖုန်း, 電子書籍 = အီလက်ထရွန်နစ်စာအုပ်, 増加 = တိုးလာခြင်း", ne: "読書離れ = पठनबाट टाढा, スマートフォン = स्मार्टफोन, 電子書籍 = इ-पुस्तक, 増加 = बढ्नु", ru: "読書離れ = отход от чтения, スマートフォン = смартфон, 電子書籍 = электронная книга, 増加 = увеличение", si: "読書離れ = කියවීමෙන් ඈත් වීම, スマートフォン = ස්මාර්ට් ෆෝන්, 電子書籍 = විද්‍යුත් පොත, 増加 = වැඩි වීම" },
        category: "sekolah",
        difficulty: 4,
      },
      {
        id: "n3_13",
        title: "もんだい3 — Soal 3",
        jp: "日本では、少子化の影響で、学校の統廃合が進んでいる。子どもが減っているため、小規模な学校は近隣の学校と統合されることが多い。これにより、通学距離が長くなるという問題も発生している。",
        hint: { id: "Di Jepang, akibat penurunan jumlah anak, penggabungan dan penutupan sekolah sedang berlangsung. Sekolah kecil sering digabung dengan sekolah tetangga karena jumlah anak berkurang. Ini juga menimbulkan masalah jarak bersekolah menjadi lebih jauh.", en: "In Japan, due to the declining birth rate, school mergers and closures are ongoing. Small schools are often merged with neighboring ones as the number of children decreases. This also causes the problem of longer commuting distances to school.", ja: "日本では、少子化により、学校の統廃合が進んでいます。子どもの数が減っているため、小さな学校は隣の学校と合併されることが多いです。これにより、通学距離が長くなるという問題も生じています。", zh: "在日本，由于少子化，学校的合并与关闭正在推进。因为孩子数量减少，小学校常常与邻近学校合并。这也带来了上学距离变远的问题。", ko: "일본에서는 저출산으로 학교 통폐합이 진행되고 있습니다. 아이 수가 줄어들어 작은 학교는 인근 학교와 합병되는 경우가 많습니다. 이로 인해 통학 거리가 길어지는 문제도 생기고 있습니다.", vi: "Ở Nhật, do tỷ lệ sinh giảm, việc sáp nhập và đóng cửa trường học đang diễn ra. Vì số trẻ em giảm, trường nhỏ thường bị sáp nhập với trường lân cận. Điều này cũng gây ra vấn đề khoảng cách đi học xa hơn.", my: "ဂျပန်မှာ ကလေးမွေးဖွားနှုန်းကျဆင်းမှုကြောင့် ကျောင်းများ ပေါင်းစည်းခြင်းနဲ့ ပိတ်သိမ်းခြင်းတွေ ဖြစ်ပေါ်နေတယ်။ ကလေးအရေအတွက် လျော့နည်းသွားလို့ ကျောင်းငယ်များကို အနီးအနားကျောင်းနဲ့ ပေါင်းစည်းလေ့ရှိတယ်။ ဒါက ကျောင်းသွားရမည့်အကွာအဝေး ပိုဝေးသွားတဲ့ ပြဿနာလည်း ဖြစ်စေတယ်။", ne: "जापानमा, कम जन्मदरका कारण विद्यालयहरूको एकीकरण र बन्द हुने क्रम जारी छ। बालबालिकाको संख्या घटेकोले साना विद्यालयहरू प्रायः छिमेकी विद्यालयसँग गाभिन्छन्। यसले विद्यालय जाने दूरी लामो हुने समस्या पनि निम्त्याउँछ।", ru: "В Японии из-за снижения рождаемости продолжается слияние и закрытие школ. Из-за уменьшения числа детей маленькие школы часто объединяют с соседними. Это также создаёт проблему увеличения расстояния до школы.", si: "ජපානයේ, දරු ප්‍රසූතිය අඩුවීම හේතුවෙන් පාසල් ඒකාබද්ධ කිරීම සහ වැසීම සිදුවෙනවා. ළමයින් සංඛ්‍යාව අඩුවීම නිසා කුඩා පාසල් බොහෝවිට යාබද පාසල් සමඟ ඒකාබද්ධ වෙනවා. මෙය පාසල් යාමේ දුර වැඩි වීමේ ගැටලුවක්ද ඇති කරනවා." },
        choices: [
          "少子化で学校が増えている",
          "少子化で学校の統廃合が進んでいる",
          "通学距離が短くなっている",
          "学校の統廃合は問題になっていない",
        ],
        answer: 1,
        explanation:
          { id: "少子化 = penurunan kelahiran, 統廃合 = penggabungan dan penutupan, 通学距離 = jarak bersekolah", en: "少子化 = declining birth rate, 統廃合 = merger and closure, 通学距離 = commuting distance to school", ja: "少子化＝少子化、統廃合＝統廃合、通学距離＝通学距離", zh: "少子化＝少子化，統廃合＝合并与关闭，通学距離＝上学距离", ko: "少子化＝저출산, 統廃合＝통폐합, 通学距離＝통학 거리", vi: "少子化 = tỷ lệ sinh giảm, 統廃合 = sáp nhập và đóng cửa, 通学距離 = khoảng cách đi học", my: "少子化 = ကလေးမွေးဖွားနှုန်းကျဆင်းခြင်း, 統廃合 = ပေါင်းစည်းခြင်းနှင့်ပိတ်သိမ်းခြင်း, 通学距離 = ကျောင်းသွားအကွာအဝေး", ne: "少子化 = कम जन्मदर, 統廃合 = एकीकरण र बन्द, 通学距離 = विद्यालय जाने दूरी", ru: "少子化 = снижение рождаемости, 統廃合 = слияние и закрытие, 通学距離 = расстояние до школы", si: "少子化 = දරු ප්‍රසූතිය අඩුවීම, 統廃合 = ඒකාබද්ධ කිරීම සහ වැසීම, 通学距離 = පාසල් යාමේ දුර" },
        category: "sekolah",
        difficulty: 4,
      },
      {
        id: "n3_14",
        title: "もんだい3 — Soal 4",
        jp: "最近、コンビニエンスストアでは、キャッシュレス決済の導入が進んでいる。現金を持ち歩く必要がなくなり、支払いがスムーズになるというメリットがある。しかし、高齢者の中には、使い方がわからないという声もあり、対応が課題となっている。",
        hint: { id: "Akhir-akhir ini, di convenience store, penerapan pembayaran nontunai semakin maju. Ada keuntungan seperti tidak perlu membawa uang tunai dan pembayaran lebih lancar. Namun, ada juga suara dari lansia yang tidak tahu cara menggunakannya, sehingga penanganannya menjadi tantangan.", en: "Recently, the adoption of cashless payments is advancing in convenience stores. There are benefits like not needing to carry cash and smoother payments. However, there are also voices from elderly people who don't know how to use it, making handling this a challenge.", ja: "最近、コンビニでキャッシュレス決済の導入が進んでいます。現金を持ち歩かなくていい、支払いがスムーズになるなどの利点があります。でも、使い方がわからない高齢者からの声もあり、その対応が課題になっています。", zh: "最近，便利店的无现金支付普及正在推进。有不用带现金、支付更顺畅等优点。但也有不懂使用方法的老年人的声音，如何应对成为课题。", ko: "최근 편의점에서 캐시리스 결제 도입이 진행되고 있습니다. 현금을 들고 다니지 않아도 되고 결제가 원활해지는 등의 장점이 있습니다. 하지만 사용법을 모르는 고령자의 목소리도 있어 그 대응이 과제가 되고 있습니다.", vi: "Gần đây, việc áp dụng thanh toán không tiền mặt ở cửa hàng tiện lợi đang tiến triển. Có lợi ích như không cần mang tiền mặt, thanh toán trôi chảy hơn. Tuy nhiên, cũng có ý kiến từ người cao tuổi không biết cách sử dụng, khiến việc xử lý trở thành thách thức.", my: "မကြာသေးမီက စတိုးဆိုင်များမှာ ငွေသားမလိုအပ်တဲ့ငွေပေးချေမှု စတင်အသုံးပြုမှု တိုးလာနေတယ်။ ငွေသားမသယ်ဆောင်ရဘဲ ပေးချေမှုချောမွေ့တဲ့ အားသာချက်တွေ ရှိတယ်။ ဒါပေမယ့် အသုံးပြုနည်းမသိတဲ့ သက်ကြီးရွယ်အိုများရဲ့ အသံလည်းရှိလို့ အဲဒါကို ဘယ်လိုကိုင်တွယ်မလဲဆိုတာ စိန်ခေါ်မှုဖြစ်နေတယ်။", ne: "आजकल, कन्भिनिएन्स स्टोरहरूमा नगदरहित भुक्तानी प्रणालीको अपनाइ बढ्दै गएको छ। नगद बोक्नु नपर्ने, भुक्तानी सहज हुने जस्ता फाइदाहरू छन्। तर, प्रयोग गर्ने तरिका थाहा नभएका वृद्धहरूको आवाज पनि छ, त्यसको सम्बोधन चुनौती बनेको छ।", ru: "В последнее время в комбини всё активнее внедряют безналичные платежи. Есть преимущества — не нужно носить наличные, платежи проходят быстрее. Но есть и мнения пожилых людей, которые не знают, как этим пользоваться, и это создаёт проблему.", si: "මෑතකදී, කන්වීනියන්ස් ස්ටෝරවල මුදල් රහිත ගෙවීම් ක්‍රියාත්මක කිරීම ඉදිරියට යනවා. මුදල් රැගෙන යාමට අවශ්‍ය නොවීම, ගෙවීම් සුමට වීම වගේ වාසි තියෙනවා. ඒත් භාවිත කරන ආකාරය නොදන්නා වයෝවෘද්ධ පුද්ගලයන්ගේ අදහස්ද තියෙනවා, ඒක කළමනාකරණය කිරීම අභියෝගයක් වෙලා." },
        choices: [
          "キャッシュレス決済の導入が進んでいる",
          "高齢者はキャッシュレス決済を上手く使える",
          "現金を持ち歩く必要がある",
          "キャッシュレス決済に問題はない",
        ],
        answer: 0,
        explanation:
          { id: "キャッシュレス決済 = pembayaran nontunai, 導入 = penerapan, 高齢者 = lansia, 課題 = tantangan", en: "キャッシュレス決済 = cashless payment, 導入 = introduction, 高齢者 = elderly people, 課題 = challenge", ja: "キャッシュレス決済＝キャッシュレス決済、導入＝導入、高齢者＝高齢者、課題＝課題", zh: "キャッシュレス決済＝无现金支付，導入＝引进，高齢者＝老年人，課題＝课题", ko: "キャッシュレス決済＝캐시리스 결제, 導入＝도입, 高齢者＝고령자, 課題＝과제", vi: "キャッシュレス決済 = thanh toán không tiền mặt, 導入 = áp dụng, 高齢者 = người cao tuổi, 課題 = thách thức", my: "キャッシュレス決済 = ငွေသားမလိုအပ်တဲ့ငွေပေးချေမှု, 導入 = စတင်အသုံးပြုခြင်း, 高齢者 = သက်ကြီးရွယ်အို, 課題 = စိန်ခေါ်မှု", ne: "キャッシュレス決済 = नगदरहित भुक्तानी, 導入 = अपनाइ, 高齢者 = वृद्ध, 課題 = चुनौती", ru: "キャッシュレス決済 = безналичный расчёт, 導入 = внедрение, 高齢者 = пожилые люди, 課題 = проблема", si: "キャッシュレス決済 = මුදල් රහිත ගෙවීම, 導入 = ක්‍රියාත්මක කිරීම, 高齢者 = වයෝවෘද්ධයන්, 課題 = අභියෝගය" },
        category: "belanja",
        difficulty: 4,
      },
      {
        id: "n3_15",
        title: "もんだい3 — Soal 5",
        jp: "外国人観光客が増加していることに伴い、観光地では多言語対応の必要性が高まっている。英語だけでなく、中国語や韓国語など、様々な言語に対応できるスタッフの育成が急務である。",
        hint: { id: "Seiring dengan meningkatnya wisatawan asing, kebutuhan akan dukungan multibahasa di tempat wisata semakin tinggi. Pelatihan staf yang dapat menangani berbagai bahasa seperti Cina, Korea, dan lainnya menjadi mendesak.", en: "With the increase in foreign tourists, the need for multilingual support at tourist spots is rising. Training staff who can handle various languages like Chinese, Korean, and others has become urgent.", ja: "外国人観光客の増加に伴い、観光地での多言語対応のニーズが高まっています。中国語や韓国語など様々な言語に対応できるスタッフの育成が急務となっています。", zh: "随着外国游客的增加，旅游景点对多语言服务的需求日益提高。培养能够应对中文、韩语等多种语言的工作人员成为当务之急。", ko: "외국인 관광객 증가에 따라 관광지에서의 다국어 대응 필요성이 높아지고 있습니다. 중국어나 한국어 등 다양한 언어에 대응할 수 있는 직원 양성이 시급한 과제가 되고 있습니다.", vi: "Cùng với sự gia tăng du khách nước ngoài, nhu cầu hỗ trợ đa ngôn ngữ tại các điểm du lịch ngày càng tăng. Việc đào tạo nhân viên có thể xử lý nhiều ngôn ngữ như tiếng Trung, tiếng Hàn trở nên cấp bách.", my: "နိုင်ငံခြားခရီးသွားများ တိုးလာသည်နှင့်အမျှ ခရီးသွားနေရာများမှာ ဘာသာစကားများစွာဖြင့် ဝန်ဆောင်ပေးရန် လိုအပ်ချက် တိုးလာနေတယ်။ တရုတ်၊ ကိုရီးယားစတဲ့ ဘာသာစကားအမျိုးမျိုးကို ကိုင်တွယ်နိုင်တဲ့ ဝန်ထမ်းများ လေ့ကျင့်ပေးခြင်းက အရေးပေါ်ကိစ္စဖြစ်နေတယ်။", ne: "विदेशी पर्यटकको वृद्धिसँगै पर्यटन क्षेत्रमा बहुभाषिक सहयोगको आवश्यकता बढिरहेको छ। चिनियाँ, कोरियाली जस्ता विभिन्न भाषा प्रयोग गर्न सक्ने कर्मचारी तयार गर्नु जरुरी बनेको छ।", ru: "С ростом числа иностранных туристов растёт потребность в многоязычной поддержке в туристических местах. Подготовка персонала, способного работать с разными языками, такими как китайский и корейский, стала неотложной задачей.", si: "විදේශීය සංචාරකයන් වැඩිවීමත් සමඟ සංචාරක ස්ථානවල බහුභාෂා සහාය අවශ්‍යතාව වැඩි වෙනවා. චීන, කොරියානු වගේ විවිධ භාෂා හැසිරවිය හැකි කාර්ය මණ්ඩලය පුහුණු කිරීම හදිසි කාරණයක් වී තියෙනවා." },
        choices: [
          "外国人観光客が減少している",
          "多言語対応の必要性が高まっている",
          "英語だけで十分だ",
          "スタッフの育成は不要だ",
        ],
        answer: 1,
        explanation:
          { id: "外国人観光客 = wisatawan asing, 多言語対応 = dukungan multibahasa, 育成 = pelatihan/pengembangan", en: "外国人観光客 = foreign tourist, 多言語対応 = multilingual support, 育成 = training/development", ja: "外国人観光客＝外国人観光客、多言語対応＝多言語対応、育成＝育成", zh: "外国人観光客＝外国游客，多言語対応＝多语言应对，育成＝培养", ko: "外国人観光客＝외국인 관광객, 多言語対応＝다국어 대응, 育成＝양성", vi: "外国人観光客 = du khách nước ngoài, 多言語対応 = hỗ trợ đa ngôn ngữ, 育成 = đào tạo", my: "外国人観光客 = နိုင်ငံခြားခရီးသွား, 多言語対応 = ဘာသာစကားများစွာဖြင့်ဝန်ဆောင်မှု, 育成 = လေ့ကျင့်မွေးထုတ်ခြင်း", ne: "外国人観光客 = विदेशी पर्यटक, 多言語対応 = बहुभाषिक सहयोग, 育成 = तयारी/विकास", ru: "外国人観光客 = иностранный турист, 多言語対応 = многоязычная поддержка, 育成 = подготовка кадров", si: "外国人観光客 = විදේශීය සංචාරකයා, 多言語対応 = බහුභාෂා සහාය, 育成 = පුහුණු කිරීම" },
        category: "kerja",
        difficulty: 4,
      },

      // ============================================
      // もんだい4 — Pemahaman Ekspresi (5 soal)
      // ============================================
      {
        id: "n3_16",
        title: "もんだい4 — Soal 1",
        jp: "すみません、この電車は東京駅に止まりますか。いいえ、この電車は東京駅には止まりません。次の快速にお乗りください。",
        hint: { id: "Permisi, apakah kereta ini berhenti di Stasiun Tokyo? Tidak, kereta ini tidak berhenti di Stasiun Tokyo. Silakan naik kereta cepat berikutnya.", en: "Excuse me, does this train stop at Tokyo Station? No, this train doesn't stop at Tokyo Station. Please take the next rapid train.", ja: "すみません、この電車は東京駅に止まりますか。いいえ、この電車は東京駅に止まりません。次の快速にお乗りください。", zh: "请问这趟电车停东京站吗？不，这趟电车不停东京站。请搭乘下一班快速。", ko: "실례합니다, 이 전철은 도쿄역에 서나요? 아니요, 이 전철은 도쿄역에 서지 않습니다. 다음 쾌속 열차를 타주세요.", vi: "Xin lỗi, tàu này có dừng ở ga Tokyo không? Không, tàu này không dừng ở ga Tokyo. Xin hãy đi chuyến tốc hành tiếp theo.", my: "ဆောရီးလေ၊ ဒီရထားက တိုကျိုဘူတာမှာ ရပ်လား။ မရပ်ပါဘူး၊ ဒီရထားက တိုကျိုဘူတာမှာ မရပ်ပါဘူး။ နောက် အမြန်ရထားစီးပါ။", ne: "माफ गर्नुहोस्, यो रेल टोकियो स्टेसनमा रोकिन्छ? होइन, यो रेल टोकियो स्टेसनमा रोकिँदैन। अर्को द्रुत रेल लिनुहोस्।", ru: "Извините, этот поезд останавливается на станции Токио? Нет, этот поезд не останавливается на станции Токио. Пожалуйста, садитесь на следующий скоростной поезд.", si: "සමාවෙන්න, මේ දුම්රිය ටෝකියෝ ස්ටේෂන් එකේ නවතිනවද? නෑ, මේ දුම්රිය ටෝකියෝ ස්ටේෂන් එකේ නොනවතී. කරුණාකර ඊළඟ වේගවත් දුම්රියේ යන්න." },
        choices: [
          "この電車は東京駅に止まる",
          "この電車は東京駅に止まらない",
          "次の電車に乗る必要はない",
          "快速に乗ってはいけない",
        ],
        answer: 1,
        explanation:
          { id: "止まります = berhenti, 快速 = kereta cepat, お乗りください = silakan naik", en: "止まります = to stop, 快速 = rapid train, お乗りください = please board", ja: "止まります＝止まります、快速＝快速、お乗りください＝お乗りください", zh: "止まります＝停，快速＝快速列车，お乗りください＝请搭乘", ko: "止まります＝서다, 快速＝쾌속, お乗りください＝타주세요", vi: "止まります = dừng lại, 快速 = tàu tốc hành, お乗りください = xin hãy lên tàu", my: "止まります = ရပ်သည်, 快速 = အမြန်ရထား, お乗りください = ကျေးဇူးပြု၍ တက်ပါ", ne: "止まります = रोकिनु, 快速 = द्रुत रेल, お乗りください = चढ्नुहोस्", ru: "止まります = останавливается, 快速 = скоростной поезд, お乗りください = садитесь, пожалуйста", si: "止まります = නවතිනවා, 快速 = වේගවත් දුම්රිය, お乗りください = කරුණාකර නගින්න" },
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_17",
        title: "もんだい4 — Soal 2",
        jp: "あのう、この近くに郵便局はありますか。はい、駅の前の交差点を左に曲がって、すぐ右側にありますよ。",
        hint: { id: "Permisi, apakah ada kantor pos di dekat sini? Ya, di persimpangan depan stasiun belok kiri, segera di sisi kanan.", en: "Excuse me, is there a post office nearby? Yes, turn left at the intersection in front of the station, it's right on the right side.", ja: "すみません、この近くに郵便局はありますか。はい、駅前の交差点を左に曲がって、すぐ右側にあります。", zh: "请问这附近有邮局吗？有，在车站前的十字路口左转，马上右边就是。", ko: "실례합니다, 이 근처에 우체국이 있나요? 네, 역 앞 교차로에서 왼쪽으로 돌면 바로 오른쪽에 있어요.", vi: "Xin lỗi, gần đây có bưu điện không? Có, rẽ trái ở ngã tư trước ga, ngay bên phải.", my: "ဆောရီးလေ၊ ဒီအနီးမှာ စာတိုက်ရှိလား။ ရှိပါတယ်၊ ဘူတာရှေ့ လမ်းဆုံမှာ ဘယ်ဘက်ကွေ့ပြီး ချက်ချင်း ညာဘက်မှာပါ။", ne: "माफ गर्नुहोस्, यहाँ नजिकै हुलाक छ? छ, स्टेसनको अगाडिको चोकबाट देब्रे मोडेर तुरुन्तै दायाँपट्टि छ।", ru: "Извините, здесь поблизости есть почта? Да, поверните налево на перекрёстке перед станцией, сразу справа.", si: "සමාවෙන්න, මේ ළඟ තැපැල් කාර්යාලයක් තියෙනවද? ඔව්, ස්ටේෂන් ඉස්සරහ හංදියෙන් වමට හැරිලා දකුණට ම තියෙනවා." },
        choices: [
          "郵便局の場所を尋ねている",
          "銀行の場所を尋ねている",
          "スーパーの場所を尋ねている",
          "図書館の場所を尋ねている",
        ],
        answer: 0,
        explanation:
          { id: "郵便局 = kantor pos, 交差点 = persimpangan, 右側 = sisi kanan", en: "郵便局 = post office, 交差点 = intersection, 右側 = right side", ja: "郵便局＝郵便局、交差点＝交差点、右側＝右側", zh: "郵便局＝邮局，交差点＝十字路口，右側＝右边", ko: "郵便局＝우체국, 交差点＝교차로, 右側＝오른쪽", vi: "郵便局 = bưu điện, 交差点 = ngã tư, 右側 = bên phải", my: "郵便局 = စာတိုက်, 交差点 = လမ်းဆုံ, 右側 = ညာဘက်", ne: "郵便局 = हुलाक, 交差点 = चोक, 右側 = दायाँपट्टि", ru: "郵便局 = почта, 交差点 = перекрёсток, 右側 = правая сторона", si: "郵便局 = තැපැල් කාර්යාලය, 交差点 = හංදිය, 右側 = දකුණු පැත්ත" },
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_18",
        title: "もんだい4 — Soal 3",
        jp: "この本は、図書館で借りることができますか。はい、できますよ。ただし、人気の本なので、予約が必要です。",
        hint: { id: "Bisakah buku ini dipinjam di perpustakaan? Ya, bisa. Tapi karena buku populer, perlu reservasi.", en: "Can this book be borrowed at the library? Yes, it can. But since it's popular, a reservation is needed.", ja: "この本は図書館で借りられますか。はい、借りられます。でも、人気の本なので予約が必要です。", zh: "这本书能在图书馆借吗？能。但因为是热门书，需要预约。", ko: "이 책은 도서관에서 빌릴 수 있어요? 네, 빌릴 수 있어요. 하지만 인기 있는 책이라 예약이 필요해요.", vi: "Sách này có thể mượn ở thư viện không? Có, được. Nhưng vì là sách phổ biến nên cần đặt trước.", my: "ဒီစာအုပ်ကို စာကြည့်တိုက်မှာ ငှားလို့ရလား။ ရပါတယ်။ ဒါပေမယ့် လူကြိုက်များတဲ့ စာအုပ်ဖြစ်လို့ ကြိုတင်မှာယူဖို့ လိုပါတယ်။", ne: "यो किताब पुस्तकालयबाट लिन सकिन्छ? सकिन्छ। तर लोकप्रिय किताब भएकोले बुकिङ चाहिन्छ।", ru: "Эту книгу можно взять в библиотеке? Да, можно. Но так как она популярна, нужна бронь.", si: "මේ පොත පුස්තකාලයෙන් ණයට ගන්න පුළුවන්ද? පුළුවන්. ඒත් ජනප්‍රිය පොතක් නිසා වෙන් කරගන්න ඕන." },
        choices: [
          "本は予約なしで借りられる",
          "本を借りるには予約が必要だ",
          "本は図書館にない",
          "本は購入しなければならない",
        ],
        answer: 1,
        explanation: { id: "借りる = meminjam, 予約 = reservasi, 人気 = populer", en: "借りる = to borrow, 予約 = reservation, 人気 = popular", ja: "借りる＝借りる、予約＝予約、人気＝人気", zh: "借りる＝借，予約＝预约，人気＝热门", ko: "借りる＝빌리다, 予約＝예약, 人気＝인기", vi: "借りる = mượn, 予約 = đặt trước, 人気 = phổ biến", my: "借りる = ငှားသည်, 予約 = ကြိုတင်မှာယူသည်, 人気 = လူကြိုက်များသည်", ne: "借りる = लिनु, 予約 = बुकिङ, 人気 = लोकप्रिय", ru: "借りる = брать, 予約 = бронирование, 人気 = популярный", si: "借りる = ණයට ගැනීම, 予約 = වෙන් කරගැනීම, 人気 = ජනප්‍රිය" },
        category: "sekolah",
        difficulty: 4,
      },
      {
        id: "n3_19",
        title: "もんだい4 — Soal 4",
        jp: "来週の月曜日、都合はいかがですか。すみません、その日は別の予定が入っています。火曜日なら大丈夫です。",
        hint: { id: "Bagaimana jadwal Senin depan? Maaf, hari itu sudah ada rencana lain. Kalau Selasa tidak apa-apa.", en: "How's your schedule next Monday? Sorry, I already have plans that day. Tuesday would be fine.", ja: "来週の月曜日のご都合はいかがですか。すみません、その日はもう予定があります。火曜日なら大丈夫です。", zh: "下周一您方便吗？抱歉，那天已经有安排了。周二的话可以。", ko: "다음 주 월요일 시간 괜찮으세요? 죄송해요, 그날은 이미 일정이 있어요. 화요일이면 괜찮아요.", vi: "Thứ Hai tuần sau anh/chị có rảnh không? Xin lỗi, hôm đó tôi đã có kế hoạch rồi. Thứ Ba thì được.", my: "လာမည့်တနင်္လာနေ့ အဆင်ပြေလား။ ဆောရီးလေ၊ အဲဒီနေ့ အစီအစဉ်ရှိပြီးသားပါ။ အင်္ဂါနေ့ဆို ရပါတယ်။", ne: "आउने सोमबार तपाईंको समय मिल्छ? माफ गर्नुहोस्, त्यो दिन पहिले नै योजना छ। मंगलबार भए ठीक हुन्छ।", ru: "Как насчёт следующего понедельника? Извините, в тот день у меня уже есть планы. Вторник подойдёт.", si: "ලබන සඳුදා ඔබට හරියටද? සමාවෙන්න, ඒ දවසේ දැනටමත් වැඩසටහනක් තියෙනවා. අඟහරුවාදා නම් හොඳයි." },
        choices: [
          "月曜日は都合が良い",
          "月曜日は予定がある",
          "火曜日は都合が悪い",
          "どちらも都合が悪い",
        ],
        answer: 1,
        explanation: { id: "都合 = jadwal, 予定 = rencana, 大丈夫 = tidak apa-apa", en: "都合 = schedule/convenience, 予定 = plans, 大丈夫 = fine/okay", ja: "都合＝都合、予定＝予定、大丈夫＝大丈夫", zh: "都合＝方便，予定＝安排，大丈夫＝没问题", ko: "都合＝사정, 予定＝일정, 大丈夫＝괜찮음", vi: "都合 = lịch trình, 予定 = kế hoạch, 大丈夫 = ổn", my: "都合 = အဆင်ပြေမှု, 予定 = အစီအစဉ်, 大丈夫 = ရပါတယ်", ne: "都合 = सुविधा, 予定 = योजना, 大丈夫 = ठीक छ", ru: "都合 = удобство, 予定 = планы, 大丈夫 = нормально", si: "都合 = පහසුව, 予定 = සැලසුම, 大丈夫 = හරි" },
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_20",
        title: "もんだい4 — Soal 5",
        jp: "このレストランは、予約が必須ですか。いいえ、予約なしでも大丈夫ですが、週末は混むので、予約した方が確実ですよ。",
        hint: { id: "Apakah reservasi wajib di restoran ini? Tidak, tanpa reservasi juga tidak apa-apa, tapi akhir pekan ramai, jadi lebih aman reservasi.", en: "Is a reservation required at this restaurant? No, it's fine without one, but weekends are crowded, so a reservation is safer.", ja: "このレストランは予約が必須ですか。いいえ、予約なしでも大丈夫ですが、週末は混むので予約した方が確実です。", zh: "这家餐厅一定要预约吗？不，不预约也可以，但周末很挤，预约更保险。", ko: "이 레스토랑은 예약이 필수인가요? 아니요, 예약 없이도 괜찮지만 주말은 붐비니까 예약하는 게 확실해요.", vi: "Nhà hàng này có bắt buộc đặt chỗ không? Không, không đặt cũng được, nhưng cuối tuần đông nên đặt trước sẽ chắc chắn hơn.", my: "ဒီစားသောက်ဆိုင် ကြိုတင်မှာယူဖို့ မဖြစ်မနေလိုလား။ မလိုပါဘူး၊ မမှာဘဲလည်း ရပါတယ်၊ ဒါပေမယ့် စနေတနင်္ဂနွေ လူများတယ်၊ မှာထားရင် ပိုသေချာတယ်။", ne: "यो रेस्टुरेन्टमा बुकिङ अनिवार्य हो? होइन, बिना बुकिङ पनि ठीक छ, तर सप्ताहान्तमा भीड हुन्छ, त्यसैले बुकिङ गर्दा सुरक्षित हुन्छ।", ru: "В этом ресторане обязательно бронирование? Нет, можно и без брони, но в выходные многолюдно, поэтому бронь надёжнее.", si: "මේ රෙස්ටොරන්ට් එකේ වෙන් කරගැනීම අනිවාර්යද? නෑ, වෙන් නොකළත් හරි, ඒත් සති අන්තයේ ගොඩක් සෙනඟ, ඒ නිසා වෙන් කරගත්තොත් තහවුරුයි." },
        choices: [
          "予約が必須だ",
          "予約なしでも大丈夫だ",
          "週末は空いている",
          "予約はできない",
        ],
        answer: 1,
        explanation:
          { id: "予約 = reservasi, 必須 = wajib, 混む = ramai, 確実 = pasti/aman", en: "予約 = reservation, 必須 = mandatory, 混む = crowded, 確実 = certain/safe", ja: "予約＝予約、必須＝必須、混む＝混む、確実＝確実", zh: "予約＝预约，必須＝必须，混む＝拥挤，確実＝确定", ko: "予約＝예약, 必須＝필수, 混む＝붐비다, 確実＝확실함", vi: "予約 = đặt chỗ, 必須 = bắt buộc, 混む = đông đúc, 確実 = chắc chắn", my: "予約 = ကြိုတင်မှာယူသည်, 必須 = မဖြစ်မနေလို, 混む = ကျပ်တည်းသည်, 確実 = သေချာသည်", ne: "予約 = बुकिङ, 必須 = अनिवार्य, 混む = भीडभाड, 確実 = पक्का", ru: "予約 = бронирование, 必須 = обязательно, 混む = многолюдно, 確実 = наверняка", si: "予約 = වෙන් කරගැනීම, 必須 = අනිවාර්ය, 混む = සෙනඟ, 確実 = තහවුරු" },
        category: "makanan",
        difficulty: 4,
      },
      // ============================================
      // もんだい5 — Pemahaman Instruksi (5 soal)
      // ============================================
      {
        id: "n3_21",
        title: "もんだい5 — Soal 1",
        jp: "この書類は、必ず黒のボールペンで記入してください。鉛筆や消せるペンは使用できません。また、訂正する場合は、修正テープを使わずに、二重線で消してください。",
        hint: { id: "Dokumen ini harus diisi dengan pulpen hitam. Pensil atau pulpen yang bisa dihapus tidak boleh digunakan. Juga, saat mengoreksi, jangan gunakan pita koreksi, tapi coret dengan dua garis.", en: "This document must be filled in black ballpoint pen. Pencils or erasable pens must not be used. Also, when correcting, don't use correction tape, but cross out with two lines.", ja: "この書類は黒のボールペンで記入してください。鉛筆や消せるボールペンは使用できません。また、修正する際は修正テープを使わず、二重線で消してください。", zh: "这份文件请用黑色圆珠笔填写。不能使用铅笔或可擦笔。另外，修正时请不要用修正带，用双线划掉。", ko: "이 서류는 검은색 볼펜으로 작성해 주세요. 연필이나 지워지는 볼펜은 사용할 수 없습니다. 또한 수정할 때는 수정테이프를 쓰지 말고 두 줄로 그어주세요.", vi: "Tài liệu này phải điền bằng bút bi đen. Không được dùng bút chì hay bút bi tẩy được. Ngoài ra, khi sửa, không dùng băng sửa lỗi mà gạch hai đường.", my: "ဒီစာရွက်ကို ခဲအနက်ဘောပင်နဲ့ ဖြည့်ပါ။ခဲဆံ့ (သို့) ဖျက်နိုင်တဲ့ဘောပင် အသုံးပြု၍မရပါ။ ပြင်ဆင်ချင်ရင် ပြင်ဆင်ခြင်းတိပ်မသုံးဘဲ လိုင်းနှစ်ကြောင်းနဲ့ ဖျက်ပါ။", ne: "यो कागजात कालो बल पेनले भर्नुहोस्। सिसाकलम वा मेटिने बल पेन प्रयोग गर्न पाइँदैन। साथै, सच्याउँदा सुधार टेप प्रयोग नगरी दुई रेखाले काट्नुहोस्।", ru: "Этот документ нужно заполнять чёрной шариковой ручкой. Карандаш или стираемую ручку использовать нельзя. Также при исправлении не используйте корректирующую ленту, зачёркивайте двумя линиями.", si: "මේ ලේඛනය කළු බෝල පෑනකින් පුරවන්න. පැන්සල හෝ මකන්න පුළුවන් පෑන් භාවිත කරන්න බෑ. ඒවගේම, නිවැරදි කරන විට නිවැරදි කිරීමේ ටේප් භාවිත නොකර, රේඛා දෙකකින් කපා දමන්න." },
        choices: [
          "鉛筆で記入してもよい",
          "黒のボールペンで記入する必要がある",
          "修正テープを使用してもよい",
          "訂正は不要だ",
        ],
        answer: 1,
        explanation:
          { id: "書類 = dokumen, 黒のボールペン = pulpen hitam, 記入 = mengisi, 修正 = koreksi", en: "書類 = document, 黒のボールペン = black ballpoint pen, 記入 = to fill in, 修正 = correction", ja: "書類＝書類、黒のボールペン＝黒のボールペン、記入＝記入、修正＝修正", zh: "書類＝文件，黒のボールペン＝黑色圆珠笔，記入＝填写，修正＝修正", ko: "書類＝서류, 黒のボールペン＝검은색 볼펜, 記入＝기입, 修正＝수정", vi: "書類 = tài liệu, 黒のボールペン = bút bi đen, 記入 = điền, 修正 = sửa chữa", my: "書類 = စာရွက်, 黒のボールペン = ခဲအနက်ဘောပင်, 記入 = ဖြည့်စွက်ခြင်း, 修正 = ပြင်ဆင်ခြင်း", ne: "書類 = कागजात, 黒のボールペン = कालो बल पेन, 記入 = भर्नु, 修正 = सुधार", ru: "書類 = документ, 黒のボールペン = чёрная шариковая ручка, 記入 = заполнение, 修正 = исправление", si: "書類 = ලේඛනය, 黒のボールペン = කළු බෝල පෑන, 記入 = පිරවීම, 修正 = නිවැරදි කිරීම" },
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_22",
        title: "もんだい5 — Soal 2",
        jp: "この商品をご使用になる前に、必ず取扱説明書をよくお読みください。特に、安全上の注意事項を守っていただくことが重要です。万一、異常が発生した場合は、すぐにご使用を中止し、お買い求めの店舗またはメーカーにご連絡ください。",
        hint: { id: "Sebelum menggunakan produk ini, pastikan baca buku petunjuk dengan seksama. Terutama penting untuk mematuhi peringatan keselamatan. Jika terjadi gangguan, segera hentikan penggunaan dan hubungi toko tempat membeli atau pabrikan.", en: "Before using this product, make sure to read the manual carefully. It's especially important to follow the safety warnings. If something goes wrong, stop using it immediately and contact the store where you bought it or the manufacturer.", ja: "この製品を使用する前に、必ず取扱説明書をよく読んでください。特に安全上の注意事項を守ることが重要です。異常があった場合は、すぐに使用を中止し、購入した店舗またはメーカーに連絡してください。", zh: "使用本产品前，请务必仔细阅读说明书。尤其重要的是遵守安全注意事项。如有异常，请立即停止使用，并联系购买店铺或厂商。", ko: "이 제품을 사용하기 전에 반드시 취급설명서를 잘 읽어주세요. 특히 안전상의 주의사항을 지키는 것이 중요합니다. 이상이 있을 경우 즉시 사용을 중지하고 구입한 매장 또는 제조사에 연락해 주세요.", vi: "Trước khi sử dụng sản phẩm này, nhất định phải đọc kỹ hướng dẫn sử dụng. Đặc biệt quan trọng là tuân thủ các lưu ý an toàn. Nếu có bất thường, hãy ngừng sử dụng ngay và liên hệ cửa hàng đã mua hoặc nhà sản xuất.", my: "ဒီထုတ်ကုန်ကို မသုံးမီ လမ်းညွှန်စာအုပ်ကို သေချာဖတ်ပါ။ အထူးသဖြင့် ဘေးကင်းရေးသတိပေးချက်များကို လိုက်နာဖို့ အရေးကြီးပါတယ်။ ပုံမှန်မဟုတ်တာ တွေ့ရင် ချက်ချင်းအသုံးပြုမှု ရပ်ပြီး ဝယ်ယူတဲ့ဆိုင် (သို့) ကုန်ထုတ်လုပ်သူကို ဆက်သွယ်ပါ။", ne: "यो उत्पादन प्रयोग गर्नुअघि, अवश्य नियमावली राम्ररी पढ्नुहोस्। विशेष गरी सुरक्षा सावधानीहरू पालना गर्नु महत्त्वपूर्ण छ। असामान्यता भएमा, तुरुन्तै प्रयोग बन्द गरी किनेको पसल वा उत्पादकलाई सम्पर्क गर्नुहोस्।", ru: "Перед использованием этого продукта обязательно внимательно прочитайте инструкцию. Особенно важно соблюдать меры безопасности. При обнаружении неисправности немедленно прекратите использование и обратитесь в магазин покупки или к производителю.", si: "මේ නිෂ්පාදනය භාවිත කිරීමට පෙර, අනිවාර්යයෙන් උපදෙස් පොත හොඳින් කියවන්න. විශේෂයෙන් ආරක්ෂක අවවාද පිළිපැදීම වැදගත්. අසාමාන්‍යතාවක් තිබේ නම්, වහාම භාවිතය නවත්වා ගත් වෙළඳසැල හෝ නිෂ්පාදකයා අමතන්න." },
        choices: [
          "取扱説明書を読まなくてもよい",
          "安全上の注意事項を守る必要がある",
          "異常が発生しても使い続ける",
          "メーカーに連絡する必要はない",
        ],
        answer: 1,
        explanation:
          { id: "取扱説明書 = buku petunjuk, 安全上の注意事項 = peringatan keselamatan, 異常 = gangguan", en: "取扱説明書 = instruction manual, 安全上の注意事項 = safety precautions, 異常 = malfunction", ja: "取扱説明書＝取扱説明書、安全上の注意事項＝安全上の注意事項、異常＝異常", zh: "取扱説明書＝说明书，安全上の注意事項＝安全注意事项，異常＝异常", ko: "取扱説明書＝취급설명서, 安全上の注意事項＝안전상의 주의사항, 異常＝이상", vi: "取扱説明書 = sách hướng dẫn, 安全上の注意事項 = lưu ý an toàn, 異常 = bất thường", my: "取扱説明書 = လမ်းညွှန်စာအုပ်, 安全上の注意事項 = ဘေးကင်းရေးသတိပေးချက်, 異常 = ပုံမှန်မဟုတ်ခြင်း", ne: "取扱説明書 = नियमावली, 安全上の注意事項 = सुरक्षा सावधानी, 異常 = असामान्यता", ru: "取扱説明書 = инструкция, 安全上の注意事項 = меры безопасности, 異常 = неисправность", si: "取扱説明書 = උපදෙස් පොත, 安全上の注意事項 = ආරක්ෂක අවවාද, 異常 = අසාමාන්‍යතාව" },
        category: "belanja",
        difficulty: 4,
      },
      {
        id: "n3_23",
        title: "もんだい5 — Soal 3",
        jp: "このエレベーターは、毎月第3日曜日に点検を行います。点検日は午前9時から午後5時まで運休となります。ご不便をおかけしますが、隣の階段をご利用ください。",
        hint: { id: "Elevator ini diperiksa setiap hari Minggu ke-3 setiap bulan. Pada hari pemeriksaan, tidak beroperasi dari jam 9 pagi sampai jam 5 sore. Mohon maaf atas ketidaknyamanannya, gunakan tangga di sebelah.", en: "This elevator is inspected on the 3rd Sunday of every month. On inspection days it's out of service from 9am to 5pm. We apologize for the inconvenience, please use the stairs next door.", ja: "このエレベーターは毎月第3日曜日に点検されます。点検日は朝9時から夕方5時まで運休します。ご不便をおかけしますが、隣の階段をご利用ください。", zh: "这台电梯每月第三个星期日进行检查。检查当天从早上9点到下午5点停止运行。给您带来不便，请使用旁边的楼梯。", ko: "이 엘리베이터는 매달 셋째 주 일요일에 점검됩니다. 점검일에는 아침 9시부터 저녁 5시까지 운행이 중단됩니다. 불편을 드려 죄송하지만 옆 계단을 이용해 주세요.", vi: "Thang máy này được kiểm tra vào Chủ nhật thứ 3 mỗi tháng. Ngày kiểm tra sẽ ngừng hoạt động từ 9 giờ sáng đến 5 giờ chiều. Xin lỗi vì sự bất tiện, vui lòng sử dụng cầu thang bên cạnh.", my: "ဒီဓာတ်လှေကားကို လစဉ် တတိယမြောက်တနင်္ဂနွေနေ့တိုင်း စစ်ဆေးပါတယ်။ စစ်ဆေးတဲ့နေ့မှာ မနက် ၉နာရီကနေ ညနေ ၅နာရီအထိ ရပ်ထားပါတယ်။ အနှောင့်အယှက် ဖြစ်စေမှာ တောင်းပန်ပါတယ်၊ ဘေးက လှေကားကို သုံးပါ။", ne: "यो लिफ्ट हरेक महिनाको तेस्रो आइतबार जाँच गरिन्छ। जाँच गर्ने दिन बिहान ९ बजेदेखि साँझ ५ बजेसम्म बन्द रहन्छ। असुविधाको लागि माफी चाहन्छौं, छेउको सिँढी प्रयोग गर्नुहोस्।", ru: "Этот лифт проверяется в третье воскресенье каждого месяца. В день проверки он не работает с 9 утра до 5 вечера. Приносим извинения за неудобства, пожалуйста, воспользуйтесь соседней лестницей.", si: "මේ එලවේටරය හැම මාසෙකම තෙවන ඉරිදා පරීක්ෂා කරනවා. පරීක්ෂණ දිනයේ උදේ 9 සිට සවස 5 දක්වා ක්‍රියා විරහිතයි. අපහසුතාවයට කණගාටුයි, ළඟ පඩිපෙළ භාවිත කරන්න." },
        choices: [
          "エレベーターは毎日使える",
          "第3日曜日はエレベーターが使えない",
          "点検は午後5時から始まる",
          "階段は使わなくていい",
        ],
        answer: 1,
        explanation:
          { id: "点検 = pemeriksaan, 第3日曜日 = Minggu ke-3, 運休 = tidak beroperasi, 階段 = tangga", en: "点検 = inspection, 第3日曜日 = 3rd Sunday, 運休 = out of service, 階段 = stairs", ja: "点検＝点検、第3日曜日＝第3日曜日、運休＝運休、階段＝階段", zh: "点検＝检查，第3日曜日＝第三个星期日，運休＝停止运行，階段＝楼梯", ko: "点検＝점검, 第3日曜日＝셋째 주 일요일, 運休＝운행 중단, 階段＝계단", vi: "点検 = kiểm tra, 第3日曜日 = Chủ nhật thứ 3, 運休 = ngừng hoạt động, 階段 = cầu thang", my: "点検 = စစ်ဆေးခြင်း, 第3日曜日 = တတိယမြောက်တနင်္ဂနွေနေ့, 運休 = ရပ်ထားခြင်း, 階段 = လှေကား", ne: "点検 = जाँच, 第3日曜日 = तेस्रो आइतबार, 運休 = बन्द, 階段 = सिँढी", ru: "点検 = проверка, 第3日曜日 = третье воскресенье, 運休 = не работает, 階段 = лестница", si: "点検 = පරීක්ෂණය, 第3日曜日 = තෙවන ඉරිදා, 運休 = ක්‍රියා විරහිත, 階段 = පඩිපෙළ" },
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_24",
        title: "もんだい5 — Soal 4",
        jp: "この市民プールのご利用にあたっては、以下のルールを必ずお守りください。①水着とキャップの着用は必須です。②プールサイドでは走らないでください。③タトゥーがある方は、入場をお断りする場合があります。",
        hint: { id: "Saat menggunakan kolam renang umum ini, harap patuhi aturan berikut: ① Wajib memakai baju renang dan topi renang. ② Jangan berlari di tepi kolam. ③ Pengunjung dengan tato mungkin ditolak masuk.", en: "When using this public swimming pool, please follow these rules: 1. Swimwear and swim caps are mandatory. 2. Don't run around the poolside. 3. Visitors with tattoos may be refused entry.", ja: "この市民プールを利用する際は、以下のルールを守ってください。①水着と水泳帽は必須です。②プールサイドを走らないでください。③タトゥーのある方は入場をお断りする場合があります。", zh: "使用本市民游泳池时，请遵守以下规则：①必须穿泳衣戴泳帽。②请勿在池边奔跑。③有纹身的客人可能会被拒绝入场。", ko: "이 시민 수영장을 이용할 때는 다음 규칙을 지켜주세요. ①수영복과 수영모는 필수입니다. ②풀사이드에서 뛰지 마세요. ③문신이 있는 분은 입장이 거절될 수 있습니다.", vi: "Khi sử dụng hồ bơi công cộng này, vui lòng tuân thủ các quy tắc sau: ① Bắt buộc mặc đồ bơi và đội mũ bơi. ② Không chạy quanh bờ hồ. ③ Khách có hình xăm có thể bị từ chối vào.", my: "ဒီမြို့ပိုင်ရေကူးကန်ကို သုံးတဲ့အခါ အောက်ပါစည်းမျဉ်းများကို လိုက်နာပါ။ ①ရေကူးဝတ်စုံနဲ့ ရေကူးဦးထုပ် မဖြစ်မနေရပါမယ်။ ②ရေကန်နားမှာ မပြေးပါနဲ့။ ③ဂွမ်းရုပ်ရှိသူများ ဝင်ခွင့်ငြင်းပယ်ခံရနိုင်ပါတယ်။", ne: "यो सार्वजनिक पौडी पोखरी प्रयोग गर्दा, कृपया निम्न नियमहरू पालना गर्नुहोस्: ① पौडी पोशाक र पौडी टोपी अनिवार्य छ। ② पोखरीको छेउमा नदौडनुहोस्। ③ ट्याटु भएका पाहुनाहरूलाई प्रवेश अस्वीकार गर्न सकिन्छ।", ru: "При использовании этого общественного бассейна соблюдайте следующие правила: ① Купальник и шапочка обязательны. ② Не бегайте у бортика бассейна. ③ Посетителям с татуировками может быть отказано во входе.", si: "මේ මහජන පිහිනුම් තටාකය භාවිත කරන විට, කරුණාකර පහත නීති පිළිපදින්න: ① පිහිනුම් ඇඳුම සහ තොප්පිය අනිවාර්යයි. ② තටාක අද්දර දුවන්න එපා. ③ පච්ච සලකුණු ඇති අයට ඇතුල් වීම ප්‍රතික්ෂේප විය හැක." },
        choices: [
          "水着は着用しなくてもよい",
          "プールサイドを走ってもよい",
          "タトゥーがあると入場できない場合がある",
          "ルールを守らなくてもいい",
        ],
        answer: 2,
        explanation:
          { id: "市民プール = kolam renang umum, 水着 = baju renang, タトゥー = tato, 入場 = masuk", en: "市民プール = public pool, 水着 = swimwear, タトゥー = tattoo, 入場 = entry", ja: "市民プール＝市民プール、水着＝水着、タトゥー＝タトゥー、入場＝入場", zh: "市民プール＝市民游泳池，水着＝泳衣，タトゥー＝纹身，入場＝入场", ko: "市民プール＝시민 수영장, 水着＝수영복, タトゥー＝문신, 入場＝입장", vi: "市民プール = hồ bơi công cộng, 水着 = đồ bơi, タトゥー = hình xăm, 入場 = vào cửa", my: "市民プール = မြို့ပိုင်ရေကူးကန်, 水着 = ရေကူးဝတ်စုံ, タトゥー = ဂွမ်းရုပ်, 入場 = ဝင်ခွင့်", ne: "市民プール = सार्वजनिक पौडी पोखरी, 水着 = पौडी पोशाक, タトゥー = ट्याटु, 入場 = प्रवेश", ru: "市民プール = общественный бассейн, 水着 = купальник, タトゥー = татуировка, 入場 = вход", si: "市民プール = මහජන පිහිනුම් තටාකය, 水着 = පිහිනුම් ඇඳුම, タトゥー = පච්ච සලකුණ, 入場 = ඇතුල්වීම" },
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_25",
        title: "もんだい5 — Soal 5",
        jp: "このイベントに参加される方は、事前に公式ウェブサイトから参加登録をお願いいたします。登録期限は今月の末日までです。当日は、受付で登録完了メールの提示が必要となります。",
        hint: { id: "Peserta acara ini, harap mendaftar melalui situs web resmi sebelumnya. Batas pendaftaran sampai akhir bulan ini. Pada hari acara, perlu menunjukkan email konfirmasi pendaftaran di meja penerimaan.", en: "Participants of this event must register through the official website beforehand. Registration deadline is the end of this month. On the event day, you need to show the registration confirmation email at the reception.", ja: "このイベントの参加者は、事前に公式ウェブサイトで登録してください。登録期限は今月末までです。当日は、受付で登録確認メールを提示する必要があります。", zh: "本活动的参与者请事先在官方网站上注册。注册截止日期为本月底。当天需要在接待处出示注册确认邮件。", ko: "이 이벤트 참가자는 사전에 공식 웹사이트에서 등록해 주세요. 등록 기한은 이번 달 말까지입니다. 당일에는 접수처에서 등록 확인 메일을 제시해야 합니다.", vi: "Người tham gia sự kiện này phải đăng ký trước trên trang web chính thức. Hạn đăng ký là cuối tháng này. Vào ngày sự kiện, cần xuất trình email xác nhận đăng ký tại quầy tiếp tân.", my: "ဒီအခမ်းအနားကို ပါဝင်မယ့်သူများ တရားဝင်ဝက်ဘ်ဆိုက်မှာ ကြိုတင်စာရင်းပေးသွင်းပါ။ စာရင်းပေးသွင်းရမည့်ရက်က ဒီလကုန်အထိပါ။ အဲ့နေ့မှာ ကြိုဆိုရေးတွင် စာရင်းသွင်းအတည်ပြုအီးမေးလ် ပြသရပါမယ်။", ne: "यो कार्यक्रमका सहभागीहरूले पहिले नै आधिकारिक वेबसाइटमा दर्ता गर्नुहोस्। दर्ताको अन्तिम समय यस महिनाको अन्त्यसम्म हो। कार्यक्रमको दिन, स्वागत कक्षमा दर्ता पुष्टि इमेल देखाउनुपर्छ।", ru: "Участники этого мероприятия должны зарегистрироваться заранее на официальном сайте. Срок регистрации — до конца этого месяца. В день мероприятия нужно предъявить письмо с подтверждением регистрации на стойке регистрации.", si: "මේ උත්සවයේ සහභාගිවන්නන් කලින් නිල වෙබ් අඩවියෙන් ලියාපදිංචි වන්න. ලියාපදිංචි කිරීමේ අවසන් දිනය මේ මාසේ අග දක්වායි. දිනයේ, පිළිගැනීමේ මේසයේදී ලියාපදිංචි තහවුරු කිරීමේ විද්‍යුත් තැපෑල පෙන්විය යුතුයි." },
        choices: [
          "参加登録は不要だ",
          "登録期限は来月までだ",
          "登録完了メールの提示が必要だ",
          "当日登録ができる",
        ],
        answer: 2,
        explanation:
          { id: "イベント = acara, 参加登録 = pendaftaran peserta, 期限 = batas waktu, 提示 = menunjukkan", en: "イベント = event, 参加登録 = participant registration, 期限 = deadline, 提示 = to show/present", ja: "イベント＝イベント、参加登録＝参加登録、期限＝期限、提示＝提示", zh: "イベント＝活动，参加登録＝参加登记，期限＝期限，提示＝出示", ko: "イベント＝이벤트, 参加登録＝참가 등록, 期限＝기한, 提示＝제시", vi: "イベント = sự kiện, 参加登録 = đăng ký tham gia, 期限 = hạn chót, 提示 = xuất trình", my: "イベント = အခမ်းအနား, 参加登録 = ပါဝင်စာရင်းသွင်းခြင်း, 期限 = သတ်မှတ်ရက်, 提示 = ပြသခြင်း", ne: "イベント = कार्यक्रम, 参加登録 = सहभागी दर्ता, 期限 = अन्तिम समय, 提示 = देखाउनु", ru: "イベント = мероприятие, 参加登録 = регистрация участника, 期限 = срок, 提示 = предъявить", si: "イベント = උත්සවය, 参加登録 = සහභාගී ලියාපදිංචිය, 期限 = අවසන් දිනය, 提示 = පෙන්වීම" },
        category: "kehidupan",
        difficulty: 4,
      },
    ],
  },
  N2: {
    desc: "Soal listening JLPT N2 — tingkat lanjut, topik akademik, bisnis, dan sosial yang kompleks",
    cats: ["もんだい1", "もんだい2", "もんだい3", "もんだい4", "もんだい5"],
    items: [
      // ============================================
      // もんだい1 — Pemahaman Informasi (5 soal)
      // ============================================
      {
        id: "n2_1",
        title: "もんだい1 — Soal 1",
        jp: "昨年度の業績と比較して、今年度の売上高は約20％の増加を記録した。これは、主力製品の海外市場における需要が予想を上回ったこと、および為替変動が輸出に好影響をもたらしたことが主な要因として挙げられる。",
        hint: { id: "Dibandingkan kinerja tahun lalu, penjualan tahun ini mencatat peningkatan sekitar 20%. Hal ini disebabkan oleh permintaan produk utama di pasar luar negeri yang melebihi perkiraan dan fluktuasi nilai tukar yang berdampak positif pada ekspor.", en: "Compared to last year's performance, this year's sales recorded an increase of about 20%. This is due to demand for key products in overseas markets exceeding expectations and exchange rate fluctuations having a positive impact on exports.", ja: "昨年度の実績と比べ、今年度の売上高は約20%の増加を記録しました。これは、海外市場における主力製品の需要が予想を上回ったことと、為替変動が輸出にプラスの影響を与えたことによるものです。", zh: "与去年业绩相比，今年销售额录得约20%的增长。这是由于海外市场主力产品需求超出预期，以及汇率波动对出口产生了积极影响。", ko: "작년 실적과 비교해 올해 매출은 약 20% 증가를 기록했습니다. 이는 해외 시장에서 주력 제품 수요가 예상을 웃돌았고, 환율 변동이 수출에 긍정적 영향을 준 것에 기인합니다.", vi: "So với thành tích năm ngoái, doanh thu năm nay ghi nhận mức tăng khoảng 20%. Điều này do nhu cầu sản phẩm chủ lực tại thị trường nước ngoài vượt dự kiến và biến động tỷ giá tác động tích cực đến xuất khẩu.", my: "ပြီးခဲ့တဲ့နှစ်ရဲ့ရလဒ်နဲ့ယှဉ်ရင် ဒီနှစ်ရောင်းအား ၂၀%ခန့် တိုးလာတာကို မှတ်တမ်းတင်ခဲ့ပါတယ်။ ဒါက နိုင်ငံခြားစျေးကွက်မှာ အဓိကထုတ်ကုန်တောင်းဆိုမှု မျှော်လင့်ထားတာထက်ပိုပြီး၊ ငွေလဲနှုန်းအပြောင်းအလဲက ပို့ကုန်ကို အပြုသဘောသက်ရောက်မှုပေးခဲ့လို့ ဖြစ်ပါတယ်။", ne: "गत वर्षको प्रदर्शनसँग तुलना गर्दा, यस वर्षको बिक्रीले लगभग २०% वृद्धि दर्ता गरेको छ। यो विदेशी बजारमा मुख्य उत्पादनको माग अपेक्षाभन्दा बढी भएको र विनिमय दरको उतारचढावले निर्यातमा सकारात्मक प्रभाव पारेकोले भएको हो।", ru: "По сравнению с прошлогодними показателями, продажи в этом году выросли примерно на 20%. Это связано с тем, что спрос на основную продукцию на зарубежных рынках превысил ожидания, а колебания валютного курса положительно повлияли на экспорт.", si: "පසුගිය අවුරුද්දේ කාර්ය සාධනයට සාපේක්ෂව, මේ අවුරුද්දේ විකුණුම් ආසන්න වශයෙන් 20%කින් වැඩි වීමක් වාර්තා විය. මෙයට හේතුව විදේශ වෙළඳපොළේ ප්‍රධාන නිෂ්පාදනවල ඉල්ලුම අපේක්ෂාවට වඩා වැඩි වීම සහ විනිමය අනුපාත උච්චාවචනයන් අපනයනයට ධනාත්මක බලපෑමක් කිරීමයි." },
        choices: [
          "売上高は前年比で約20%減少した",
          "売上高は前年比で約20%増加した",
          "為替変動は輸出に悪影響を与えた",
          "海外市場の需要は予想を下回った",
        ],
        answer: 1,
        explanation:
          { id: "売上高 = penjualan, 増加 = peningkatan, 為替変動 = fluktuasi nilai tukar, 需要 = permintaan", en: "売上高 = sales revenue, 増加 = increase, 為替変動 = exchange rate fluctuation, 需要 = demand", ja: "売上高＝売上高、増加＝増加、為替変動＝為替変動、需要＝需要", zh: "売上高＝销售额，増加＝增加，為替変動＝汇率波动，需要＝需求", ko: "売上高＝매출액, 増加＝증가, 為替変動＝환율 변동, 需要＝수요", vi: "売上高 = doanh thu, 増加 = tăng, 為替変動 = biến động tỷ giá, 需要 = nhu cầu", my: "売上高 = ရောင်းအား, 増加 = တိုးလာခြင်း, 為替変動 = ငွေလဲနှုန်းအပြောင်းအလဲ, 需要 = တောင်းဆိုမှု", ne: "売上高 = बिक्री, 増加 = वृद्धि, 為替変動 = विनिमय दर उतारचढाव, 需要 = माग", ru: "売上高 = выручка, 増加 = увеличение, 為替変動 = колебания курса, 需要 = спрос", si: "売上高 = විකුණුම්, 増加 = වැඩිවීම, 為替変動 = විනිමය අනුපාත උච්චාවචනය, 需要 = ඉල්ලුම" },
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n2_2",
        title: "もんだい1 — Soal 2",
        jp: "政府は、少子高齢化の進行に対応するため、労働力不足を補う施策として、外国人労働者の受け入れ拡大を推進している。しかしながら、これに伴う社会的コストや文化摩擦への懸念も根強い。",
        hint: { id: "Pemerintah mendorong perluasan penerimaan pekerja asing sebagai kebijakan untuk mengatasi kekurangan tenaga kerja akibat penuaan populasi dan penurunan kelahiran. Namun, kekhawatiran tentang biaya sosial dan gesekan budaya juga masih kuat.", en: "The government is promoting the expansion of accepting foreign workers as a policy to address labor shortages due to the aging and declining birthrate. However, concerns about social costs and cultural friction remain strong.", ja: "政府は少子高齢化による労働力不足に対応する政策として、外国人労働者の受け入れ拡大を推進しています。でも、社会的コストや文化的摩擦への懸念も根強くあります。", zh: "政府正在推动扩大接受外国劳动者，作为应对少子老龄化导致劳动力短缺的政策。但是，对社会成本和文化摩擦的担忧依然强烈。", ko: "정부는 저출산고령화로 인한 노동력 부족에 대응하는 정책으로 외국인 노동자 수용 확대를 추진하고 있습니다. 하지만 사회적 비용과 문화적 마찰에 대한 우려도 뿌리 깊습니다.", vi: "Chính phủ đang thúc đẩy mở rộng tiếp nhận lao động nước ngoài như một chính sách đối phó với tình trạng thiếu lao động do già hóa dân số và tỷ lệ sinh giảm. Tuy nhiên, lo ngại về chi phí xã hội và va chạm văn hóa vẫn còn sâu sắc.", my: "အစိုးရက ကလေးမွေးဖွားနှုန်းကျဆင်းပြီး သက်ကြီးရွယ်အိုများများပြားလာမှုကြောင့် လုပ်သားလိုအပ်ချက်ကို ဖြေရှင်းဖို့ မူဝါဒတစ်ခုအနေနဲ့ နိုင်ငံခြားလုပ်သားလက်ခံမှု တိုးချဲ့ဖို့ တွန်းအားပေးနေပါတယ်။ ဒါပေမယ့် လူမှုကုန်ကျစရိတ်နဲ့ ယဉ်ကျေးမှုပဋိပက္ခ စိုးရိမ်မှုများ ခိုင်မာစွာ ကျန်ရှိနေဆဲပါ။", ne: "सरकारले जनसंख्या वृद्धावस्था र कम जन्मदरका कारण श्रमशक्ति अभाव सम्बोधन गर्ने नीतिको रूपमा विदेशी कामदार स्वीकृति विस्तारलाई प्रवर्द्धन गरिरहेको छ। तर, सामाजिक लागत र सांस्कृतिक द्वन्द्वको चिन्ता पनि गहिरो छ।", ru: "Правительство продвигает расширение приёма иностранных рабочих как политику для решения нехватки рабочей силы из-за старения населения и снижения рождаемости. Однако опасения по поводу социальных издержек и культурных трений по-прежнему сильны.", si: "රජය දරු ප්‍රසූතිය අඩුවීම සහ වයෝවෘද්ධ ජනගහනය හේතුවෙන් ඇතිවන කම්කරු හිඟය විසඳීමේ ප්‍රතිපත්තියක් ලෙස විදේශීය කම්කරුවන් පිළිගැනීම පුළුල් කිරීම ප්‍රවර්ධනය කරයි. ඒත් සමාජ පිරිවැය සහ සංස්කෘතික ගැටුම් පිළිබඳ කනස්සල්ලද තදින්ම පවතී." },
        choices: [
          "外国人労働者の受け入れを制限している",
          "労働力不足を補うため外国人労働者を受け入れている",
          "社会的コストへの懸念はない",
          "少子高齢化は問題になっていない",
        ],
        answer: 1,
        explanation:
          { id: "少子高齢化 = penuaan populasi dan penurunan kelahiran, 労働力不足 = kekurangan tenaga kerja, 受け入れ拡大 = perluasan penerimaan, 社会的コスト = biaya sosial", en: "少子高齢化 = declining birthrate and aging population, 労働力不足 = labor shortage, 受け入れ拡大 = expansion of acceptance, 社会的コスト = social cost", ja: "少子高齢化＝少子高齢化、労働力不足＝労働力不足、受け入れ拡大＝受け入れ拡大、社会的コスト＝社会的コスト", zh: "少子高齢化＝少子老龄化，労働力不足＝劳动力短缺，受け入れ拡大＝扩大接受，社会的コスト＝社会成本", ko: "少子高齢化＝저출산고령화, 労働力不足＝노동력 부족, 受け入れ拡大＝수용 확대, 社会的コスト＝사회적 비용", vi: "少子高齢化 = già hóa dân số và tỷ lệ sinh giảm, 労働力不足 = thiếu lao động, 受け入れ拡大 = mở rộng tiếp nhận, 社会的コスト = chi phí xã hội", my: "少子高齢化 = ကလေးမွေးဖွားနှုန်းကျဆင်းမှုနှင့်သက်ကြီးရွယ်အိုများပြားလာမှု, 労働力不足 = လုပ်သားလိုအပ်ချက်, 受け入れ拡大 = လက်ခံမှုတိုးချဲ့ခြင်း, 社会的コスト = လူမှုကုန်ကျစရိတ်", ne: "少子高齢化 = कम जन्मदर र वृद्धावस्था, 労働力不足 = श्रमशक्ति अभाव, 受け入れ拡大 = स्वीकृति विस्तार, 社会的コスト = सामाजिक लागत", ru: "少子高齢化 = старение и снижение рождаемости, 労働力不足 = нехватка рабочей силы, 受け入れ拡大 = расширение приёма, 社会的コスト = социальные издержки", si: "少子高齢化 = දරු ප්‍රසූතිය අඩුවීම හා වයෝවෘද්ධ වීම, 労働力不足 = කම්කරු හිඟය, 受け入れ拡大 = පිළිගැනීම පුළුල් කිරීම, 社会的コスト = සමාජ පිරිවැය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_3",
        title: "もんだい1 — Soal 3",
        jp: "世界的なインフレーションの加速に伴い、国内の消費者物価指数は、前年同月比で3.5%上昇した。特にエネルギー価格と食料品価格の高騰が顕著であり、家計への負担が増大している状況である。",
        hint: { id: "Seiring dengan percepatan inflasi global, indeks harga konsumen domestik naik 3,5% dibandingkan bulan yang sama tahun lalu. Kenaikan harga energi dan makanan sangat terlihat, dan beban rumah tangga meningkat.", en: "With accelerating global inflation, the domestic consumer price index rose 3.5% compared to the same month last year. The rise in energy and food prices is especially notable, increasing the burden on households.", ja: "世界的なインフレの加速に伴い、国内の消費者物価指数は前年同月比3.5%上昇しました。エネルギーと食品の価格高騰が特に顕著で、家計への負担が増加しています。", zh: "随着全球通胀加速，国内消费者物价指数比去年同月上涨3.5%。能源和食品价格上涨尤为明显，家庭负担增加。", ko: "세계적인 인플레이션 가속화에 따라 국내 소비자물가지수는 전년 동월 대비 3.5% 상승했습니다. 에너지와 식품 가격 급등이 특히 두드러져 가계 부담이 증가하고 있습니다.", vi: "Cùng với lạm phát toàn cầu tăng tốc, chỉ số giá tiêu dùng trong nước tăng 3,5% so với cùng kỳ năm ngoái. Giá năng lượng và thực phẩm tăng vọt đặc biệt rõ rệt, làm tăng gánh nặng cho hộ gia đình.", my: "ကမ္ဘာလုံးဆိုင်ရာ ငွေကြေးဖောင်းပွမှု အရှိန်မြင့်လာမှုနဲ့အတူ ပြည်တွင်းသုံးစွဲသူဈေးနှုန်းညွှန်းကိန်းက မနှစ်ကတစ်လအတွင်းနဲ့ယှဉ်ရင် ၃.၅% မြင့်တက်လာခဲ့ပါတယ်။ စွမ်းအင်နဲ့ အစားအစာဈေးနှုန်း မြင့်တက်မှု အထူးသိသာပြီး၊ အိမ်ထောင်စု ကုန်ကျစရိတ်ဝန်ထုပ်ဝန်ပိုး တိုးလာနေပါတယ်။", ne: "विश्वव्यापी मुद्रास्फीति तीव्र हुँदै जाँदा, आन्तरिक उपभोक्ता मूल्य सूचकांक गत वर्षको सोही महिनाको तुलनामा ३.५% बढ्यो। ऊर्जा र खाद्य मूल्यमा भएको तीव्र वृद्धि विशेष रूपमा देखिन्छ, र घरायसी बोझ बढिरहेको छ।", ru: "На фоне ускорения глобальной инфляции внутренний индекс потребительских цен вырос на 3,5% по сравнению с тем же месяцем прошлого года. Особенно заметен рост цен на энергоносители и продукты питания, что увеличивает нагрузку на семейный бюджет.", si: "ගෝලීය උද්ධමනය වේගවත් වීමත් සමඟ දේශීය පාරිභෝගික මිල දර්ශකය පසුගිය වසරේ එම මාසයට සාපේක්ෂව 3.5%කින් ඉහළ ගියේය. බලශක්ති සහ ආහාර මිල ඉහළ යාම විශේෂයෙන් කැපී පෙනේ, ගෘහස්ථ බර වැඩි වෙමින් පවතී." },
        choices: [
          "消費者物価指数が低下した",
          "エネルギー価格と食料品価格が上昇した",
          "家計への負担が軽減された",
          "インフレーションは国内のみで発生している",
        ],
        answer: 1,
        explanation:
          { id: "インフレーション = inflasi, 消費者物価指数 = indeks harga konsumen, 高騰 = kenaikan tajam, 家計への負担 = beban rumah tangga", en: "インフレーション = inflation, 消費者物価指数 = consumer price index, 高騰 = sharp rise, 家計への負担 = burden on households", ja: "インフレーション＝インフレーション、消費者物価指数＝消費者物価指数、高騰＝高騰、家計への負担＝家計への負担", zh: "インフレーション＝通货膨胀，消費者物価指数＝消费者物价指数，高騰＝暴涨，家計への負担＝家庭负担", ko: "インフレーション＝인플레이션, 消費者物価指数＝소비자물가지수, 高騰＝급등, 家計への負担＝가계 부담", vi: "インフレーション = lạm phát, 消費者物価指数 = chỉ số giá tiêu dùng, 高騰 = tăng vọt, 家計への負担 = gánh nặng gia đình", my: "インフレーション = ငွေကြေးဖောင်းပွမှု, 消費者物価指数 = သုံးစွဲသူဈေးနှုန်းညွှန်းကိန်း, 高騰 = ဈေးနှုန်းမြင့်တက်ခြင်း, 家計への負担 = အိမ်ထောင်စုဝန်ထုပ်ဝန်ပိုး", ne: "インフレーション = मुद्रास्फीति, 消費者物価指数 = उपभोक्ता मूल्य सूचकांक, 高騰 = तीव्र वृद्धि, 家計への負担 = घरायसी बोझ", ru: "インフレーション = инфляция, 消費者物価指数 = индекс потребительских цен, 高騰 = резкий рост, 家計への負担 = нагрузка на бюджет семьи", si: "インフレーション = උද්ධමනය, 消費者物価指数 = පාරිභෝගික මිල දර්ශකය, 高騰 = තියුණු ලෙස ඉහළ යාම, 家計への負担 = ගෘහස්ථ බර" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_4",
        title: "もんだい1 — Soal 4",
        jp: "当社は、来年度の経営戦略として、デジタルトランスフォーメーションを軸に掲げ、業務プロセスの効率化と新たな収益源の開拓を目指す。具体的には、AI技術の活用とクラウドサービスの全面導入を計画している。",
        hint: { id: "Perusahaan kami menetapkan transformasi digital sebagai inti strategi manajemen tahun depan, bertujuan untuk efisiensi proses bisnis dan pengembangan sumber pendapatan baru. Secara spesifik, merencanakan pemanfaatan teknologi AI dan implementasi penuh layanan cloud.", en: "Our company has set digital transformation as the core of next year's management strategy, aiming for business process efficiency and development of new revenue sources. Specifically, we plan to utilize AI technology and fully implement cloud services.", ja: "当社は来年度の経営戦略の柱としてデジタルトランスフォーメーションを掲げ、業務プロセスの効率化と新たな収益源の開拓を目指します。具体的には、AI技術の活用とクラウドサービスの全面導入を計画しています。", zh: "本公司将数字化转型作为明年经营战略的支柱，致力于业务流程效率化和开拓新的收益来源。具体而言，计划利用AI技术并全面引入云服务。", ko: "당사는 내년도 경영 전략의 핵심으로 디지털 트랜스포메이션을 내세우며, 업무 프로세스 효율화와 새로운 수익원 개척을 목표로 합니다. 구체적으로는 AI 기술 활용과 클라우드 서비스 전면 도입을 계획하고 있습니다.", vi: "Công ty chúng tôi đặt chuyển đổi số làm trụ cột chiến lược quản lý năm tới, hướng tới hiệu quả hóa quy trình kinh doanh và khai thác nguồn doanh thu mới. Cụ thể, chúng tôi dự định ứng dụng công nghệ AI và triển khai toàn diện dịch vụ đám mây.", my: "ကျွန်ုပ်တို့ကုမ္ပဏီက နောက်နှစ် စီမံခန့်ခွဲမှုဗျူဟာရဲ့ ဗဟိုအနေနဲ့ ဒစ်ဂျစ်တယ်အသွင်ပြောင်းမှုကို ချမှတ်ပြီး၊ လုပ်ငန်းစဉ်ထိရောက်မှုနဲ့ ဝင်ငွေရင်းမြစ်အသစ်ဖော်ထုတ်ခြင်းကို ရည်မှန်းပါတယ်။ တိကျစွာဆိုရင် AI နည်းပညာအသုံးပြုမှုနဲ့ cloud ဝန်ဆောင်မှု အပြည့်အဝထည့်သွင်းမှုကို စီစဉ်ထားပါတယ်။", ne: "हाम्रो कम्पनीले अर्को वर्षको व्यवस्थापन रणनीतिको आधारको रूपमा डिजिटल रूपान्तरणलाई राखेको छ, व्यापार प्रक्रिया दक्षता र नयाँ आम्दानी स्रोत विकासको लक्ष्य राखेको छ। विशेष गरी, AI प्रविधिको प्रयोग र क्लाउड सेवाको पूर्ण कार्यान्वयन योजना बनाइएको छ।", ru: "Наша компания ставит цифровую трансформацию в основу стратегии управления на следующий год, стремясь к оптимизации бизнес-процессов и развитию новых источников дохода. В частности, планируется использование технологий ИИ и полное внедрение облачных сервисов.", si: "අපගේ සමාගම ලබන වසරේ කළමනාකරණ උපාය මාර්ගයේ මූලික අංගය ලෙස ඩිජිටල් පරිවර්තනය ස්ථාපිත කර, ව්‍යාපාර ක්‍රියාවලි කාර්යක්ෂමතාව සහ නව ආදායම් මාර්ග සංවර්ධනය ඉලක්ක කරයි. විශේෂයෙන් AI තාක්ෂණය භාවිතය සහ cloud සේවා පූර්ණ ලෙස ක්‍රියාත්මක කිරීම සැලසුම් කර තිබේ." },
        choices: [
          "デジタルトランスフォーメーションを推進する",
          "業務プロセスの効率化は目指さない",
          "AI技術の活用を計画していない",
          "新たな収益源の開拓をしない",
        ],
        answer: 0,
        explanation:
          { id: "経営戦略 = strategi manajemen, デジタルトランスフォーメーション = transformasi digital, 効率化 = efisiensi, 収益源 = sumber pendapatan", en: "経営戦略 = management strategy, デジタルトランスフォーメーション = digital transformation, 効率化 = efficiency improvement, 収益源 = revenue source", ja: "経営戦略＝経営戦略、デジタルトランスフォーメーション＝デジタルトランスフォーメーション、効率化＝効率化、収益源＝収益源", zh: "経営戦略＝经营战略，デジタルトランスフォーメーション＝数字化转型，効率化＝效率化，収益源＝收益来源", ko: "経営戦略＝경영 전략, デジタルトランスフォーメーション＝디지털 트랜스포메이션, 効率化＝효율화, 収益源＝수익원", vi: "経営戦略 = chiến lược quản lý, デジタルトランスフォーメーション = chuyển đổi số, 効率化 = hiệu quả hóa, 収益源 = nguồn doanh thu", my: "経営戦略 = စီမံခန့်ခွဲမှုဗျူဟာ, デジタルトランスフォーメーション = ဒစ်ဂျစ်တယ်အသွင်ပြောင်းမှု, 効率化 = ထိရောက်မှု, 収益源 = ဝင်ငွေရင်းမြစ်", ne: "経営戦略 = व्यवस्थापन रणनीति, デジタルトランスフォーメーション = डिजिटल रूपान्तरण, 効率化 = दक्षता, 収益源 = आम्दानी स्रोत", ru: "経営戦略 = стратегия управления, デジタルトランスフォーメーション = цифровая трансформация, 効率化 = повышение эффективности, 収益源 = источник дохода", si: "経営戦略 = කළමනාකරණ උපාය මාර්ගය, デジタルトランスフォーメーション = ඩිජිටල් පරිවර්තනය, 効率化 = කාර්යක්ෂමතාව, 収益源 = ආදායම් මාර්ගය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_5",
        title: "もんだい1 — Soal 5",
        jp: "気候変動の影響により、全国各地で異常気象が頻発している。特に、集中豪雨による河川の氾濫や土砂災害が深刻化しており、自治体は防災対策の見直しを迫られている。",
        hint: { id: "Akibat perubahan iklim, cuaca ekstrem sering terjadi di seluruh negeri. Khususnya, banjir sungai akibat hujan deras dan bencana tanah longsor semakin parah, memaksa pemerintah daerah untuk meninjau ulang langkah-langkah penanggulangan bencana.", en: "Due to climate change, extreme weather is occurring frequently across the country. In particular, river flooding from heavy rain and landslide disasters are worsening, forcing local governments to review their disaster prevention measures.", ja: "気候変動により、全国各地で異常気象が頻発しています。特に、集中豪雨による河川の氾濫や土砂災害が深刻化し、自治体は防災対策の見直しを迫られています。", zh: "由于气候变化，全国各地极端天气频发。尤其是集中暴雨引发的河流泛滥和土砂灾害日益严重，地方政府被迫重新审视防灾措施。", ko: "기후 변화로 전국 각지에서 이상기후가 빈발하고 있습니다. 특히 집중호우로 인한 하천 범람과 토사재해가 심각해져 지자체는 방재 대책 재검토를 강요받고 있습니다.", vi: "Do biến đổi khí hậu, thời tiết cực đoan xảy ra thường xuyên trên khắp cả nước. Đặc biệt, lũ sông do mưa lớn và thiên tai sạt lở đất ngày càng nghiêm trọng, buộc chính quyền địa phương phải xem xét lại các biện pháp phòng chống thiên tai.", my: "ရာသီဥတုပြောင်းလဲမှုကြောင့် တနိုင်ငံလုံးမှာ ရာသီဥတုပုံမမှန်ဖြစ်မှုများ မကြာခဏဖြစ်ပေါ်နေပါတယ်။ အထူးသဖြင့် မိုးသည်းထန်စွာရွာခြင်းကြောင့် မြစ်ရေလျှံခြင်းနဲ့ မြေပြိုမှုဘေးအန္တရာယ်များ ပိုဆိုးလာပြီး၊ ဒေသအစိုးရများ ဘေးအန္တရာယ်ကာကွယ်ရေးအစီအမံများကို ပြန်လည်သုံးသပ်ရန် တွန်းအားပေးခံနေရပါတယ်။", ne: "जलवायु परिवर्तनका कारण देशभर असामान्य मौसम बारम्बार भइरहेको छ। विशेष गरी, अत्यधिक वर्षाका कारण नदीको बाढी र पहिरो प्रकोप गम्भीर बन्दै गएको छ, स्थानीय सरकारहरू विपद् व्यवस्थापन उपायहरू पुनरावलोकन गर्न बाध्य भएका छन्।", ru: "Из-за изменения климата по всей стране участились экстремальные погодные явления. В частности, наводнения рек из-за ливней и оползневые бедствия усугубляются, вынуждая местные власти пересматривать меры по предотвращению стихийных бедствий.", si: "දේශගුණික විපර්යාස හේතුවෙන් රට පුරා අන්ත කාලගුණික තත්ත්ව නිතර සිදුවෙයි. විශේෂයෙන්, තදබල වර්ෂාව හේතුවෙන් ගංගා ගං වතුර සහ නාය යාම් උග්‍ර වෙමින් පවතී, දේශීය ආණ්ඩු ආපදා වැළැක්වීමේ පියවර නැවත සලකා බැලීමට බල කෙරී තිබේ." },
        choices: [
          "異常気象の発生が減少している",
          "集中豪雨による災害が深刻化している",
          "防災対策の見直しは不要だ",
          "自治体は対策を強化していない",
        ],
        answer: 1,
        explanation:
          { id: "気候変動 = perubahan iklim, 異常気象 = cuaca ekstrem, 集中豪雨 = hujan deras, 氾濫 = banjir, 防災対策 = langkah penanggulangan bencana", en: "気候変動 = climate change, 異常気象 = extreme weather, 集中豪雨 = heavy localized rain, 氾濫 = flooding, 防災対策 = disaster prevention measures", ja: "気候変動＝気候変動、異常気象＝異常気象、集中豪雨＝集中豪雨、氾濫＝氾濫、防災対策＝防災対策", zh: "気候変動＝气候变化，異常気象＝极端天气，集中豪雨＝集中暴雨，氾濫＝泛滥，防災対策＝防灾措施", ko: "気候変動＝기후 변화, 異常気象＝이상기후, 集中豪雨＝집중호우, 氾濫＝범람, 防災対策＝방재 대책", vi: "気候変動 = biến đổi khí hậu, 異常気象 = thời tiết cực đoan, 集中豪雨 = mưa lớn cục bộ, 氾濫 = lũ lụt, 防災対策 = biện pháp phòng chống thiên tai", my: "気候変動 = ရာသီဥတုပြောင်းလဲမှု, 異常気象 = ရာသီဥတုပုံမမှန်ဖြစ်မှု, 集中豪雨 = မိုးသည်းထန်စွာရွာခြင်း, 氾濫 = ရေလျှံခြင်း, 防災対策 = ဘေးအန္တရာယ်ကာကွယ်ရေးအစီအမံ", ne: "気候変動 = जलवायु परिवर्तन, 異常気象 = असामान्य मौसम, 集中豪雨 = अत्यधिक वर्षा, 氾濫 = बाढी, 防災対策 = विपद् व्यवस्थापन उपाय", ru: "気候変動 = изменение климата, 異常気象 = экстремальная погода, 集中豪雨 = сильный ливень, 氾濫 = наводнение, 防災対策 = меры по предотвращению бедствий", si: "気候変動 = දේශගුණික විපර්යාසය, 異常気象 = අන්ත කාලගුණික තත්ත්ව, 集中豪雨 = තදබල වර්ෂාව, 氾濫 = ගංවතුර, 防災対策 = ආපදා වැළැක්වීමේ පියවර" },
        category: "transportasi",
        difficulty: 5,
      },

      // ============================================
      // もんだい2 — Pemahaman Poin Penting (5 soal)
      // ============================================
      {
        id: "n2_6",
        title: "もんだい2 — Soal 1",
        jp: "A: 先日ご提案いただいた企画書ですが、社内で検討した結果、いくつかの修正点がございます。B: はい、どのような点でしょうか。A: まず、予算の内訳についてもう少し詳細な説明が必要です。また、スケジュールの現実性についても再考いただきたい。B: 承知しました。早急に修正いたします。",
        hint: { id: "A: Mengenai proposal yang Anda berikan, setelah dibahas di internal ada beberapa poin revisi. B: Ya, poin apa saja? A: Pertama, perlu penjelasan lebih rinci tentang rincian anggaran. Juga, mohon pertimbangkan ulang realitas jadwal. B: Baik, saya akan segera perbaiki.", en: "A: Regarding the proposal you gave us, after internal discussion there are a few revision points. B: Yes, what points? A: First, we need more detail on the budget breakdown. Also, please reconsider the schedule's feasibility. B: Understood, I'll fix it right away.", ja: "A：ご提出いただいた企画書について、社内で検討した結果、いくつか修正点があります。B：はい、どのような点でしょうか。A：まず、予算の内訳についてより詳細な説明が必要です。また、スケジュールの実現性を再検討してください。B：わかりました、早急に修正いたします。", zh: "A：关于您提交的企划书，经内部讨论后有几点需要修改。B：是的，是哪些方面？A：首先，预算明细需要更详细的说明。另外，请重新考虑日程的可行性。B：明白了，我马上修改。", ko: "A: 제출해 주신 기획서에 대해 사내에서 검토한 결과 몇 가지 수정할 점이 있습니다. B: 네, 어떤 점인가요? A: 먼저 예산 내역에 대해 더 자세한 설명이 필요합니다. 또한 일정의 실현 가능성을 재검토해 주세요. B: 알겠습니다, 서둘러 수정하겠습니다.", vi: "A: Về đề xuất anh/chị đã nộp, sau khi thảo luận nội bộ có vài điểm cần sửa. B: Vâng, điểm nào ạ? A: Trước tiên, cần giải thích chi tiết hơn về hạng mục ngân sách. Ngoài ra, hãy xem xét lại tính khả thi của lịch trình. B: Vâng, tôi sẽ sửa ngay.", my: "A: တင်ပြထားတဲ့ အစီအစဉ်စာတမ်းနဲ့ပတ်သက်ပြီး ကုမ္ပဏီအတွင်း ဆွေးနွေးခဲ့တဲ့ရလဒ်အနေနဲ့ ပြင်ဆင်ရမယ့်အချက်တွေရှိပါတယ်။ B: ဟုတ်ကဲ့၊ ဘယ်လိုအချက်တွေလဲ။ A: ပထမဆုံး ဘတ်ဂျက်အသေးစိတ်ကို ပိုပြီးရှင်းလင်းဖော်ပြဖို့ လိုပါတယ်။ ပြီးတော့ အချိန်ဇယားရဲ့ လက်တွေ့ဖြစ်နိုင်ခြေကို ပြန်စဉ်းစားပေးပါ။ B: ရပါတယ်၊ အမြန်ဆုံး ပြင်ဆင်ပါ့မယ်။", ne: "A: तपाईंले पेश गर्नुभएको प्रस्तावको बारेमा, आन्तरिक छलफलपछि केही सुधार बिन्दुहरू छन्। B: हो, कस्ता बिन्दुहरू? A: पहिलो, बजेट विवरणको बारेमा थप विस्तृत व्याख्या चाहिन्छ। साथै, समय तालिकाको व्यावहारिकता पुनरावलोकन गर्नुहोस्। B: बुझें, म तुरुन्तै सुधार्छु।", ru: "А: По поводу предложенного вами плана, после внутреннего обсуждения есть несколько моментов для доработки. Б: Да, какие именно? А: Во-первых, нужны более подробные пояснения по бюджету. Также пересмотрите реалистичность графика. Б: Понял, срочно исправлю.", si: "A: ඔබ ඉදිරිපත් කළ යෝජනාව සම්බන්ධව, අභ්‍යන්තර සාකච්ඡාවෙන් පසු සංශෝධන කරුණු කිහිපයක් තිබෙනවා. B: ඔව්, මොනවගේ කරුණුද? A: මුලින්ම, අයවැය විස්තර ගැන වඩාත් සවිස්තර පැහැදිලි කිරීමක් අවශ්‍යයි. ඒවගේම, කාලසටහනේ ප්‍රායෝගිකත්වය නැවත සලකා බලන්න. B: තේරුණා, ඉක්මනින් නිවැරදි කරන්නම්." },
        choices: [
          "企画書が承認された",
          "企画書に修正点がある",
          "企画書は却下された",
          "修正は不要だと言われた",
        ],
        answer: 1,
        explanation:
          { id: "企画書 = proposal, 検討した結果 = setelah dibahas, 修正点 = poin revisi, 早急に = segera", en: "企画書 = proposal document, 検討した結果 = after discussion, 修正点 = points to revise, 早急に = promptly", ja: "企画書＝企画書、検討した結果＝検討した結果、修正点＝修正点、早急に＝早急に", zh: "企画書＝企划书，検討した結果＝讨论结果，修正点＝修改点，早急に＝立即", ko: "企画書＝기획서, 検討した結果＝검토 결과, 修正点＝수정할 점, 早急に＝서둘러", vi: "企画書 = tài liệu đề xuất, 検討した結果 = sau khi thảo luận, 修正点 = điểm cần sửa, 早急に = ngay lập tức", my: "企画書 = အစီအစဉ်စာတမ်း, 検討した結果 = ဆွေးနွေးခဲ့သည့်ရလဒ်, 修正点 = ပြင်ဆင်ရမည့်အချက်, 早急に = အမြန်ဆုံး", ne: "企画書 = प्रस्ताव कागजात, 検討した結果 = छलफलपछि, 修正点 = सुधार बिन्दु, 早急に = तुरुन्तै", ru: "企画書 = документ-предложение, 検討した結果 = после обсуждения, 修正点 = моменты для правки, 早急に = срочно", si: "企画書 = යෝජනා ලේඛනය, 検討した結果 = සාකච්ඡාවෙන් පසු, 修正点 = නිවැරදි කළ යුතු කරුණු, 早急に = ඉක්මනින්" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_7",
        title: "もんだい2 — Soal 2",
        jp: "A: 海外進出についてですが、市場調査の結果を踏まえると、現時点での参入はリスクが高いとの判断です。B: では、タイミングを再検討すべきでしょうか。A: ええ、少なくとも向こう2年は、国内市場の深耕に注力すべきだと考えます。",
        hint: { id: "A: Mengenai ekspansi ke luar negeri, berdasarkan hasil riset pasar, diputuskan bahwa masuk saat ini berisiko tinggi. B: Kalau begitu, sebaiknya kita pertimbangkan ulang waktunya? A: Ya, saya pikir setidaknya 2 tahun ke depan kita harus fokus memperdalam pasar domestik.", en: "A: Regarding overseas expansion, based on market research results, we decided entering now is too risky. B: Then should we reconsider the timing? A: Yes, I think we should focus on deepening the domestic market for at least the next 2 years.", ja: "A：海外進出について、市場調査の結果を踏まえると、今の参入はリスクが高いと判断しました。B：それでは、時期を再検討した方がいいですか。A：はい、少なくとも今後2年間は国内市場の深耕に注力すべきだと思います。", zh: "A：关于海外扩张，根据市场调查结果判断，现在进入风险较高。B：那要重新考虑时机吗？A：是的，我认为至少未来2年应专注深耕国内市场。", ko: "A: 해외 진출에 대해 시장조사 결과를 보면 지금 진입은 리스크가 높다고 판단했습니다. B: 그럼 시기를 재검토하는 게 좋을까요? A: 네, 적어도 앞으로 2년간은 국내 시장 심화에 집중해야 한다고 생각합니다.", vi: "A: Về việc mở rộng ra nước ngoài, dựa trên kết quả khảo sát thị trường, chúng tôi đánh giá việc gia nhập lúc này có rủi ro cao. B: Vậy nên xem xét lại thời điểm chứ? A: Vâng, tôi nghĩ ít nhất trong 2 năm tới nên tập trung đào sâu thị trường trong nước.", my: "A: နိုင်ငံခြားချဲ့ထွင်မှုနဲ့ပတ်သက်ပြီး၊ ဈေးကွက်စစ်တမ်းရလဒ်ကို ကြည့်ရင် အခုဝင်ရောက်တာက အန္တရာယ်များတယ်လို့ ဆုံးဖြတ်ခဲ့ပါတယ်။ B: ဒါဆို အချိန်ကို ပြန်စဉ်းစားသင့်လား။ A: ဟုတ်ကဲ့၊ အနည်းဆုံး နောက် ၂နှစ်တောင်တော့ ပြည်တွင်းဈေးကွက်ကို နက်ရှိုင်းအောင် အာရုံစိုက်သင့်ပါတယ်။", ne: "A: विदेशी विस्तारको बारेमा, बजार अनुसन्धानको नतिजाअनुसार, अहिले प्रवेश गर्दा जोखिम उच्च छ भन्ने निर्णय गरियो। B: त्यसो भए समय पुनर्विचार गर्नु राम्रो हुन्छ? A: हो, कम्तिमा अबको २ वर्ष आन्तरिक बजारमा गहिराइ बढाउनमा ध्यान दिनुपर्छ जस्तो लाग्छ।", ru: "А: По поводу выхода за рубеж, судя по результатам исследования рынка, мы решили, что сейчас входить рискованно. Б: Тогда стоит пересмотреть сроки? А: Да, думаю, минимум следующие 2 года нужно сосредоточиться на углублении внутреннего рынка.", si: "A: විදේශ ව්‍යාප්තිය සම්බන්ධව, වෙළඳපොළ පර්යේෂණ ප්‍රතිඵල අනුව, දැන් ඇතුල් වීම අවදානම් සහගතයි කියලා තීරණය කළා. B: එහෙනම් කාලය නැවත සලකා බලන්න ඕනද? A: ඔව්, අවම වශයෙන් ඉදිරි වසර 2ක් දේශීය වෙළඳපොළ ගැඹුරු කිරීම කෙරෙහි අවධානය යොමු කළ යුතුයි කියලා හිතනවා." },
        choices: [
          "海外進出をすぐに実行する",
          "国内市場に注力すべきだと判断した",
          "市場調査の結果は良好だった",
          "向こう2年は海外に進出する",
        ],
        answer: 1,
        explanation:
          { id: "海外進出 = ekspansi ke luar negeri, リスク = risiko, 再検討 = pertimbangan ulang, 注力 = fokus", en: "海外進出 = overseas expansion, リスク = risk, 再検討 = reconsideration, 注力 = focus effort", ja: "海外進出＝海外進出、リスク＝リスク、再検討＝再検討、注力＝注力", zh: "海外進出＝海外扩张，リスク＝风险，再検討＝重新考虑，注力＝专注", ko: "海外進出＝해외 진출, リスク＝리스크, 再検討＝재검토, 注力＝집중", vi: "海外進出 = mở rộng ra nước ngoài, リスク = rủi ro, 再検討 = xem xét lại, 注力 = tập trung nỗ lực", my: "海外進出 = နိုင်ငံခြားချဲ့ထွင်မှု, リスク = အန္တရာယ်, 再検討 = ပြန်လည်စဉ်းစားခြင်း, 注力 = အာရုံစိုက်ခြင်း", ne: "海外進出 = विदेशी विस्तार, リスク = जोखिम, 再検討 = पुनर्विचार, 注力 = ध्यान केन्द्रित", ru: "海外進出 = выход за рубеж, リスク = риск, 再検討 = пересмотр, 注力 = сосредоточение усилий", si: "海外進出 = විදේශ ව්‍යාප්තිය, リスク = අවදානම, 再検討 = නැවත සලකා බැලීම, 注力 = අවධානය යොමු කිරීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_8",
        title: "もんだい2 — Soal 3",
        jp: "A: 今回のプロジェクト、想定よりも工数がかかっているようですね。B: そうですね。要件定義の段階で、お客様の要望が曖昧だったことが影響していると思います。A: では、早急に仕様を確定させて、開発チームと共有しましょう。",
        hint: { id: "A: Proyek ini sepertinya memakan lebih banyak jam kerja dari yang diperkirakan. B: Ya. Saya pikir itu karena kebutuhan pelanggan tidak jelas pada tahap definisi persyaratan. A: Kalau begitu, mari kita tentukan spesifikasi segera dan bagikan dengan tim pengembangan.", en: "A: This project seems to be taking more man-hours than expected. B: Yes. I think it's because the client's needs were unclear at the requirements definition stage. A: Then let's finalize the specifications immediately and share with the development team.", ja: "A：このプロジェクト、予想より工数がかかっているようですね。B：はい。要件定義の段階で、お客様のニーズが曖昧だったのが原因だと思います。A：それでは、早急に仕様を確定させて、開発チームと共有しましょう。", zh: "A：这个项目好像比预想花费更多工时呢。B：是的。我认为是在需求定义阶段客户需求不明确所致。A：那我们赶紧确定规格并与开发团队共享吧。", ko: "A: 이 프로젝트, 예상보다 공수가 더 드는 것 같네요. B: 네. 요건 정의 단계에서 고객 니즈가 모호했던 게 원인인 것 같아요. A: 그럼 서둘러 사양을 확정하고 개발팀과 공유합시다.", vi: "A: Dự án này có vẻ tốn nhiều công sức hơn dự kiến nhỉ. B: Vâng. Tôi nghĩ nguyên nhân là do nhu cầu khách hàng không rõ ràng ở giai đoạn định nghĩa yêu cầu. A: Vậy hãy nhanh chóng xác định thông số kỹ thuật và chia sẻ với đội phát triển.", my: "A: ဒီပရောဂျက်က မျှော်လင့်ထားတာထက် အလုပ်ချိန်ပိုကုန်နေတယ်ထင်တယ်နော်။ B: ဟုတ်ကဲ့။ လိုအပ်ချက်သတ်မှတ်တဲ့အဆင့်မှာ ဖောက်သည်လိုအပ်ချက်တွေ မရှင်းလင်းလို့ဖြစ်နိုင်တယ်လို့ ထင်ပါတယ်။ A: ဒါဆို အမြန်ဆုံး သတ်မှတ်ချက်တွေချပြီး ဖွံ့ဖြိုးရေးအဖွဲ့နဲ့ မျှဝေကြရအောင်။", ne: "A: यो परियोजना अपेक्षाभन्दा बढी समय लिइरहेको जस्तो देखिन्छ। B: हो। आवश्यकता परिभाषा चरणमा ग्राहकको आवश्यकता अस्पष्ट भएकोले हो जस्तो लाग्छ। A: त्यसो भए तुरुन्तै विशेषताहरू निश्चित गरी विकास टोलीसँग साझा गरौं।", ru: "А: Похоже, этот проект отнимает больше человеко-часов, чем ожидалось. Б: Да. Думаю, причина в том, что на этапе определения требований потребности клиента были неясны. А: Тогда давайте срочно зафиксируем спецификации и поделимся с командой разработки.", si: "A: මේ ව්‍යාපෘතිය අපේක්ෂාවට වඩා වැඩි වේලාවක් ගන්නවා වගේ. B: ඔව්. අවශ්‍යතා නිර්වචන අවධියේදී ගනුදෙනුකරුගේ අවශ්‍යතා පැහැදිලි නොවීම හේතුවක් වෙන්න ඇති. A: එහෙනම් ඉක්මනින් පිරිවිතර තහවුරු කර සංවර්ධන කණ්ඩායම සමඟ බෙදාගමු." },
        choices: [
          "プロジェクトは予定通り進んでいる",
          "要件定義の段階で問題があった",
          "お客様の要望は明確だった",
          "仕様の確定は不要だ",
        ],
        answer: 1,
        explanation:
          { id: "工数 = jam kerja/man-hour, 要件定義 = definisi persyaratan, 曖昧 = tidak jelas, 仕様 = spesifikasi", en: "工数 = man-hours, 要件定義 = requirements definition, 曖昧 = ambiguous, 仕様 = specifications", ja: "工数＝工数、要件定義＝要件定義、曖昧＝曖昧、仕様＝仕様", zh: "工数＝工时，要件定義＝需求定义，曖昧＝模糊，仕様＝规格", ko: "工数＝공수, 要件定義＝요건 정의, 曖昧＝모호함, 仕様＝사양", vi: "工数 = số giờ công, 要件定義 = định nghĩa yêu cầu, 曖昧 = mơ hồ, 仕様 = thông số kỹ thuật", my: "工数 = အလုပ်ချိန်, 要件定義 = လိုအပ်ချက်သတ်မှတ်ခြင်း, 曖昧 = မရှင်းလင်းခြင်း, 仕様 = သတ်မှတ်ချက်", ne: "工数 = कार्य घण्टा, 要件定義 = आवश्यकता परिभाषा, 曖昧 = अस्पष्ट, 仕様 = विशेषता", ru: "工数 = трудозатраты, 要件定義 = определение требований, 曖昧 = неясность, 仕様 = спецификация", si: "工数 = වැඩ පැය, 要件定義 = අවශ්‍යතා නිර්වචනය, 曖昧 = අපැහැදිලි, 仕様 = පිරිවිතර" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_9",
        title: "もんだい2 — Soal 4",
        jp: "A: 新製品のマーケティング戦略についてですが、ターゲット層を若年層に絞るべきだと思います。B: しかし、当社の既存顧客は中高年層が中心ですよ。A: だからこそ、新たな市場を開拓する必要があるのです。B: なるほど、確かにその視点は重要ですね。",
        hint: { id: "A: Mengenai strategi pemasaran produk baru, saya pikir kita harus fokus pada kelompok usia muda. B: Tapi pelanggan utama kami adalah kelompok usia paruh baya dan lanjut usia. A: Justru karena itu kita perlu mengembangkan pasar baru. B: Saya mengerti, sudut pandang itu memang penting.", en: "A: Regarding the new product's marketing strategy, I think we should focus on the younger age group. B: But our main customers are middle-aged and elderly. A: That's exactly why we need to develop a new market. B: I understand, that perspective is indeed important.", ja: "A：新製品のマーケティング戦略について、若年層に焦点を当てるべきだと思います。B：でも、当社の主要顧客は中高年層です。A：だからこそ、新しい市場を開拓する必要があるんです。B：わかりました、その視点は確かに重要ですね。", zh: "A：关于新产品的营销策略，我认为应该聚焦年轻群体。B：但我们的主要客户是中老年群体。A：正因如此才需要开拓新市场。B：明白了，这个角度确实很重要。", ko: "A: 신제품 마케팅 전략에 대해 젊은층에 초점을 맞춰야 한다고 생각합니다. B: 하지만 저희 주요 고객은 중장년층입니다. A: 바로 그렇기 때문에 새로운 시장을 개척할 필요가 있는 거예요. B: 알겠습니다, 그 관점은 확실히 중요하네요.", vi: "A: Về chiến lược marketing sản phẩm mới, tôi nghĩ nên tập trung vào nhóm tuổi trẻ. B: Nhưng khách hàng chính của chúng ta là nhóm trung niên và cao tuổi. A: Chính vì vậy mới cần khai thác thị trường mới. B: Tôi hiểu, góc nhìn đó quả thực quan trọng.", my: "A: ထုတ်ကုန်အသစ်ရဲ့ ဈေးကွက်ဗျူဟာနဲ့ပတ်သက်ပြီး လူငယ်အုပ်စုကို အာရုံစိုက်သင့်တယ်လို့ ထင်ပါတယ်။ B: ဒါပေမယ့် ကျွန်တော်တို့ရဲ့ အဓိကဖောက်သည်တွေက အလယ်အလတ်နဲ့ သက်ကြီးရွယ်အိုအုပ်စုတွေပါ။ A: ဒါကြောင့်ပဲ ဈေးကွက်အသစ် ဖော်ထုတ်ဖို့ လိုအပ်တာပါ။ B: ရပါတယ်၊ အဲဒီရှုထောင့်က တကယ်အရေးကြီးပါတယ်။", ne: "A: नयाँ उत्पादनको मार्केटिङ रणनीतिको बारेमा, युवा वर्गमा केन्द्रित हुनुपर्छ जस्तो लाग्छ। B: तर हाम्रा मुख्य ग्राहकहरू मध्यवय र वृद्ध वर्ग हुन्। A: त्यसैले नयाँ बजार विकास गर्नु आवश्यक छ। B: बुझें, त्यो दृष्टिकोण वास्तवमै महत्त्वपूर्ण छ।", ru: "А: По поводу маркетинговой стратегии нового продукта, думаю, нужно сосредоточиться на молодой аудитории. Б: Но наши основные клиенты — люди среднего и старшего возраста. А: Именно поэтому нужно осваивать новый рынок. Б: Понятно, эта точка зрения действительно важна.", si: "A: නව නිෂ්පාදනයේ අලෙවිකරණ උපාය මාර්ගය සම්බන්ධව, තරුණ පිරිසට අවධානය යොමු කළ යුතුයි කියලා හිතනවා. B: ඒත් අපගේ ප්‍රධාන පාරිභෝගිකයන් මධ්‍යම වයස් සහ වයෝවෘද්ධ පිරිසයි. A: ඒ නිසාම අලුත් වෙළඳපොළක් සංවර්ධනය කිරීම අවශ්‍යයි. B: තේරුණා, ඒ දෘෂ්ටිකෝණය සැබවින්ම වැදගත්." },
        choices: [
          "若年層をターゲットにすべきだ",
          "既存顧客を重視すべきだ",
          "新市場の開拓は不要だ",
          "マーケティング戦略は変更しない",
        ],
        answer: 0,
        explanation:
          { id: "マーケティング戦略 = strategi pemasaran, ターゲット層 = kelompok target, 若年層 = kelompok usia muda, 開拓 = pengembangan", en: "マーケティング戦略 = marketing strategy, ターゲット層 = target demographic, 若年層 = younger age group, 開拓 = development/pioneering", ja: "マーケティング戦略＝マーケティング戦略、ターゲット層＝ターゲット層、若年層＝若年層、開拓＝開拓", zh: "マーケティング戦略＝营销战略，ターゲット層＝目标群体，若年層＝年轻群体，開拓＝开拓", ko: "マーケティング戦略＝마케팅 전략, ターゲット層＝타겟층, 若年層＝젊은층, 開拓＝개척", vi: "マーケティング戦略 = chiến lược marketing, ターゲット層 = nhóm khách hàng mục tiêu, 若年層 = nhóm tuổi trẻ, 開拓 = khai thác", my: "マーケティング戦略 = ဈေးကွက်ဗျူဟာ, ターゲット層 = ပစ်မှတ်အုပ်စု, 若年層 = လူငယ်အုပ်စု, 開拓 = ဖော်ထုတ်ခြင်း", ne: "マーケティング戦略 = मार्केटिङ रणनीति, ターゲット層 = लक्षित वर्ग, 若年層 = युवा वर्ग, 開拓 = विकास", ru: "マーケティング戦略 = маркетинговая стратегия, ターゲット層 = целевая аудитория, 若年層 = молодёжь, 開拓 = освоение", si: "マーケティング戦略 = අලෙවිකරණ උපාය මාර්ගය, ターゲット層 = ඉලක්ක කණ්ඩායම, 若年層 = තරුණ පිරිස, 開拓 = සංවර්ධනය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_10",
        title: "もんだい2 — Soal 5",
        jp: "A: 今期の営業成績ですが、目標達成率は85%にとどまりました。B: その要因は何だと考えますか。A: 競合他社の新製品投入が影響したことと、一部商品の在庫不足が納期に影響したことが挙げられます。B: では、来期に向けて対策を講じましょう。",
        hint: { id: "A: Mengenai kinerja penjualan periode ini, tingkat pencapaian target hanya 85%. B: Menurut Anda apa faktor penyebabnya? A: Peluncuran produk baru dari pesaing dan kekurangan stok beberapa produk yang mempengaruhi jadwal pengiriman. B: Kalau begitu, mari kita ambil langkah untuk periode depan.", en: "A: Regarding this period's sales performance, the target achievement rate is only 85%. B: What do you think caused it? A: New product launches from competitors and stock shortages of some products affected the delivery schedule. B: Then let's take steps for the next period.", ja: "A：今期の営業成績について、目標達成率が85%にとどまりました。B：原因は何だと思いますか。A：競合他社の新製品発売と、一部製品の在庫不足が納期に影響したことです。B：それでは、来期に向けて対策を取りましょう。", zh: "A：关于本期的营业业绩，目标达成率只有85%。B：您认为原因是什么？A：竞争对手推出新品，以及部分产品库存不足影响了交货期。B：那我们为下期采取对策吧。", ko: "A: 이번 분기 영업 실적에 대해 목표 달성률이 85%에 그쳤습니다. B: 원인이 뭐라고 생각하세요? A: 경쟁사의 신제품 출시와 일부 제품의 재고 부족이 납기에 영향을 준 것입니다. B: 그럼 다음 분기를 위해 대책을 마련합시다.", vi: "A: Về thành tích kinh doanh kỳ này, tỷ lệ đạt mục tiêu chỉ dừng ở 85%. B: Anh/chị nghĩ nguyên nhân là gì? A: Việc đối thủ ra mắt sản phẩm mới và thiếu hàng tồn kho một số sản phẩm đã ảnh hưởng đến thời gian giao hàng. B: Vậy hãy đưa ra đối sách cho kỳ sau.", my: "A: ဒီကာလရဲ့ ရောင်းအားရလဒ်နဲ့ပတ်သက်ပြီး ရည်မှန်းချက်ရရှိမှုနှုန်း ၈၅% ပဲရှိတယ်။ B: အကြောင်းရင်းက ဘာလဲထင်ပါသလဲ။ A: ပြိုင်ဘက်ကုမ္ပဏီရဲ့ ထုတ်ကုန်အသစ်ထွက်ခြင်းနဲ့ ထုတ်ကုန်အချို့ ကုန်ကျန်ငြေ ပြတ်တောက်မှုက ပို့ဆောင်ချိန်ကို ထိခိုက်စေတယ်။ B: ဒါဆို နောက်ကာလအတွက် ဖြေရှင်းချက်လုပ်ကြရအောင်။", ne: "A: यस अवधिको बिक्री प्रदर्शनको बारेमा, लक्ष्य प्राप्ति दर ८५% मात्र भयो। B: कारण के हो जस्तो लाग्छ? A: प्रतिस्पर्धी कम्पनीहरूको नयाँ उत्पादन सुरुवात र केही उत्पादनको स्टक अभावले डेलिभरी समयलाई असर गरेको हो। B: त्यसो भए अर्को अवधिको लागि उपायहरू लिऔं।", ru: "А: По поводу результатов продаж за этот период, показатель достижения цели составил всего 85%. Б: Как думаете, в чём причина? А: Выпуск новых продуктов конкурентами и нехватка запасов некоторых товаров повлияли на сроки поставки. Б: Тогда давайте примем меры на следующий период.", si: "A: මේ කාලසීමාවේ විකුණුම් කාර්ය සාධනය සම්බන්ධව, ඉලක්ක සාක්ෂාත් කිරීමේ අනුපාතය 85%කින් නතර වුණා. B: හේතුව මොකක්ද කියලා හිතනවද? A: තරඟකාරී සමාගම්වල නව නිෂ්පාදන එළිදැක්වීම සහ සමහර නිෂ්පාදනවල තොග හිඟය බෙදාහැරීමේ කාලසටහනට බලපෑවා. B: එහෙනම් ලබන කාලසීමාව සඳහා පියවර ගමු." },
        choices: [
          "目標達成率は100%だった",
          "競合の新製品が影響した",
          "在庫不足は問題にならなかった",
          "来期の対策は不要だ",
        ],
        answer: 1,
        explanation:
          { id: "営業成績 = kinerja penjualan, 目標達成率 = tingkat pencapaian target, 競合他社 = pesaing, 在庫不足 = kekurangan stok", en: "営業成績 = sales performance, 目標達成率 = target achievement rate, 競合他社 = competitors, 在庫不足 = stock shortage", ja: "営業成績＝営業成績、目標達成率＝目標達成率、競合他社＝競合他社、在庫不足＝在庫不足", zh: "営業成績＝营业业绩，目標達成率＝目标达成率，競合他社＝竞争对手，在庫不足＝库存不足", ko: "営業成績＝영업 실적, 目標達成率＝목표 달성률, 競合他社＝경쟁사, 在庫不足＝재고 부족", vi: "営業成績 = thành tích kinh doanh, 目標達成率 = tỷ lệ đạt mục tiêu, 競合他社 = đối thủ cạnh tranh, 在庫不足 = thiếu hàng tồn kho", my: "営業成績 = ရောင်းအားရလဒ်, 目標達成率 = ရည်မှန်းချက်ရရှိမှုနှုန်း, 競合他社 = ပြိုင်ဘက်ကုမ္ပဏီ, 在庫不足 = ကုန်ကျန်ပြတ်တောက်မှု", ne: "営業成績 = बिक्री प्रदर्शन, 目標達成率 = लक्ष्य प्राप्ति दर, 競合他社 = प्रतिस्पर्धी कम्पनी, 在庫不足 = स्टक अभाव", ru: "営業成績 = результаты продаж, 目標達成率 = процент достижения цели, 競合他社 = конкуренты, 在庫不足 = нехватка запасов", si: "営業成績 = විකුණුම් කාර්ය සාධනය, 目標達成率 = ඉලක්ක සාක්ෂාත් අනුපාතය, 競合他社 = තරඟකාරී සමාගම්, 在庫不足 = තොග හිඟය" },
        category: "kerja",
        difficulty: 5,
      },

      // ============================================
      // もんだい3 — Pemahaman Keseluruhan (5 soal)
      // ============================================
      {
        id: "n2_11",
        title: "もんだい3 — Soal 1",
        jp: "近年、働き方改革の一環として、テレワークの導入が急速に進んでいる。これにより、通勤時間の削減や柔軟な働き方が実現される一方で、コミュニケーションの希薄化やオンライン会議疲れといった新たな課題も浮上している。企業はこれらの課題に対処しながら、生産性の向上と従業員のウェルビーイングの両立を図る必要がある。",
        hint: { id: "Akhir-akhir ini, sebagai bagian dari reformasi cara kerja, penerapan telework berkembang pesat. Di satu sisi, ini mengurangi waktu perjalanan dan memungkinkan cara kerja fleksibel, namun di sisi lain muncul masalah baru seperti berkurangnya komunikasi dan kelelahan akibat rapat online. Perusahaan perlu mengatasi masalah ini sambil menyeimbangkan peningkatan produktivitas dan kesejahteraan karyawan.", en: "Recently, as part of work style reform, telework adoption has grown rapidly. On one hand, this reduces commute time and enables flexible work styles, but on the other hand, new problems have emerged, such as reduced communication and fatigue from online meetings. Companies need to address these issues while balancing productivity gains and employee wellbeing.", ja: "最近、働き方改革の一環として、テレワークの導入が急速に進んでいます。一方で、通勤時間の削減や柔軟な働き方が可能になりますが、他方で、コミュニケーションの希薄化やオンライン会議による疲労といった新たな問題も生じています。企業は生産性向上と従業員のウェルビーイングの両立を図りながら、この課題に対応する必要があります。", zh: "最近，作为工作方式改革的一环，远程办公的推行迅速发展。一方面，这减少了通勤时间，实现了灵活的工作方式，但另一方面，沟通淡化和线上会议导致的疲劳等新问题也随之出现。企业需要在提高生产力和员工福祉之间取得平衡，同时应对这一课题。", ko: "최근 근무 방식 개혁의 일환으로 재택근무 도입이 급속히 진행되고 있습니다. 한편으로는 통근 시간 절감과 유연한 근무 방식이 가능해지지만, 다른 한편으로는 소통 희박화와 온라인 회의로 인한 피로 같은 새로운 문제도 발생하고 있습니다. 기업은 생산성 향상과 직원 웰빙의 양립을 도모하면서 이 과제에 대응할 필요가 있습니다.", vi: "Gần đây, như một phần của cải cách phương thức làm việc, việc áp dụng làm việc từ xa đang phát triển nhanh chóng. Một mặt, điều này giảm thời gian đi lại và cho phép cách làm việc linh hoạt, nhưng mặt khác, các vấn đề mới như giảm giao tiếp và mệt mỏi do họp trực tuyến cũng xuất hiện. Các công ty cần giải quyết vấn đề này trong khi cân bằng giữa tăng năng suất và sức khỏe nhân viên.", my: "မကြာသေးမီက အလုပ်ပုံစံပြုပြင်ပြောင်းလဲရေးရဲ့ တစ်စိတ်တစ်ပိုင်းအနေနဲ့ အဝေးမှအလုပ်လုပ်ခြင်း စတင်အသုံးပြုမှု လျင်မြန်စွာတိုးလာနေပါတယ်။ တစ်ဖက်မှာ အလုပ်သွားချိန် လျှော့ချနိုင်ပြီး ပြောင်းလွယ်ပြင်လွယ်အလုပ်ပုံစံ ဖြစ်လာနိုင်ပေမယ့် နောက်တစ်ဖက်မှာ ဆက်သွယ်ရေးနည်းပါးလာခြင်းနဲ့ အွန်လိုင်းအစည်းအဝေးကြောင့် ပင်ပန်းမှုစတဲ့ ပြဿနာအသစ်တွေလည်း ဖြစ်ပေါ်လာနေပါတယ်။ ကုမ္ပဏီများသည် ထုတ်လုပ်နိုင်စွမ်းမြှင့်တင်ခြင်းနဲ့ ဝန်ထမ်းကောင်းစားရေးကို ချိန်ညှိပြီး ဒီစိန်ခေါ်မှုကို ကိုင်တွယ်ရန် လိုအပ်ပါတယ်။", ne: "आजकल, कार्य शैली सुधारको एक भागको रूपमा, टेलिवर्क अपनाइ द्रुत गतिमा बढिरहेको छ। एकातिर, यसले यातायात समय घटाउँछ र लचिलो कार्य शैली सम्भव बनाउँछ, तर अर्कोतिर, सञ्चार कमजोर हुनु र अनलाइन बैठकबाट हुने थकान जस्ता नयाँ समस्याहरू पनि देखा परेका छन्। कम्पनीहरूले उत्पादकत्व वृद्धि र कर्मचारी कल्याणलाई सन्तुलनमा राख्दै यो चुनौतीको सामना गर्नुपर्छ।", ru: "В последнее время в рамках реформы стиля работы быстро распространяется удалённая работа. С одной стороны, это сокращает время на дорогу и позволяет гибкий график, но с другой — возникают новые проблемы, такие как ослабление коммуникации и усталость от онлайн-встреч. Компаниям нужно решать эту задачу, балансируя между ростом производительности и благополучием сотрудников.", si: "මෑතකදී, කාර්ය රටාව ප්‍රතිසංස්කරණයේ කොටසක් ලෙස, දුරස්ථ වැඩ ක්‍රියාත්මක කිරීම වේගයෙන් වර්ධනය වී තිබේ. එක් අතකින්, මෙය ගමන් කාලය අඩු කර නම්‍යශීලී වැඩ රටාවක් ඉඩ දෙයි, නමුත් අනෙක් අතින්, සන්නිවේදනය දුර්වල වීම සහ මාර්ගගත රැස්වීම්වලින් වෙහෙස වැනි නව ගැටලුද ඇති වී තිබේ. සමාගම් නිෂ්පාදන ක්ෂමතාව වැඩි කිරීම සහ සේවක යහපැවැත්ම සමතුලිත කරමින් මෙම අභියෝගයට මුහුණ දිය යුතුය." },
        choices: [
          "テレワークの問題点はない",
          "テレワークにはメリットとデメリットがある",
          "テレワークは生産性を低下させるだけだ",
          "企業はテレワークを廃止すべきだ",
        ],
        answer: 1,
        explanation:
          { id: "働き方改革 = reformasi cara kerja, 希薄化 = berkurang, ウェルビーイング = kesejahteraan, 両立 = menyeimbangkan", en: "働き方改革 = work style reform, 希薄化 = weakening/dilution, ウェルビーイング = wellbeing, 両立 = balancing", ja: "働き方改革＝働き方改革、希薄化＝希薄化、ウェルビーイング＝ウェルビーイング、両立＝両立", zh: "働き方改革＝工作方式改革，希薄化＝淡化，ウェルビーイング＝福祉，両立＝兼顾", ko: "働き方改革＝근무 방식 개혁, 希薄化＝희박화, ウェルビーイング＝웰빙, 両立＝양립", vi: "働き方改革 = cải cách phương thức làm việc, 希薄化 = suy giảm, ウェルビーイング = sức khỏe/hạnh phúc, 両立 = cân bằng", my: "働き方改革 = အလုပ်ပုံစံပြုပြင်ပြောင်းလဲရေး, 希薄化 = နည်းပါးလာခြင်း, ウェルビーイング = ကောင်းစားရေး, 両立 = ညှိနှိုင်းခြင်း", ne: "働き方改革 = कार्य शैली सुधार, 希薄化 = कमजोर हुनु, ウェルビーイング = कल्याण, 両立 = सन्तुलन", ru: "働き方改革 = реформа стиля работы, 希薄化 = ослабление, ウェルビーイング = благополучие, 両立 = совмещение", si: "働き方改革 = කාර්ය රටාව ප්‍රතිසංස්කරණය, 希薄化 = දුර්වල වීම, ウェルビーイング = යහපැවැත්ම, 両立 = සමතුලනය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_12",
        title: "もんだい3 — Soal 2",
        jp: "持続可能な社会の実現に向けて、再生可能エネルギーへの転換が世界的に進められている。特に、太陽光発電と風力発電は、コスト競争力が向上したことから、導入が加速している。しかし、天候に左右されるという不安定性が課題であり、蓄電技術の開発と電力網の整備が急務となっている。",
        hint: { id: "Menuju terwujudnya masyarakat berkelanjutan, transisi ke energi terbarukan sedang berlangsung secara global. Terutama, pembangkit listrik tenaga surya dan angin, karena daya saing biaya meningkat, implementasinya semakin cepat. Namun, ketidakstabilan yang tergantung cuaca adalah tantangan, dan pengembangan teknologi penyimpanan listrik serta pembangunan jaringan listrik menjadi mendesak.", en: "Toward realizing a sustainable society, the transition to renewable energy is proceeding globally. In particular, solar and wind power generation are accelerating in implementation as their cost competitiveness improves. However, instability depending on weather is a challenge, and developing energy storage technology and power grid infrastructure has become urgent.", ja: "持続可能な社会の実現に向けて、再生可能エネルギーへの転換が世界的に進んでいます。特に、太陽光発電や風力発電は、コスト競争力が高まったことで導入が加速しています。でも、天候に左右される不安定性が課題であり、蓄電技術の開発や電力網の整備が急務となっています。", zh: "为实现可持续社会，全球正在推进向可再生能源的转型。尤其是太阳能和风能发电，因成本竞争力提高而加速普及。但受天气影响的不稳定性是个课题，电力储存技术开发和电网建设成为当务之急。", ko: "지속가능한 사회 실현을 위해 재생가능에너지로의 전환이 세계적으로 진행되고 있습니다. 특히 태양광과 풍력 발전은 비용 경쟁력이 높아지면서 도입이 가속화되고 있습니다. 하지만 날씨에 좌우되는 불안정성이 과제이며, 축전 기술 개발과 전력망 정비가 시급한 과제가 되고 있습니다.", vi: "Hướng tới hiện thực hóa xã hội bền vững, quá trình chuyển đổi sang năng lượng tái tạo đang tiến triển trên toàn cầu. Đặc biệt, điện mặt trời và điện gió đang được triển khai nhanh hơn do khả năng cạnh tranh chi phí tăng lên. Tuy nhiên, tính bất ổn phụ thuộc vào thời tiết là một thách thức, và việc phát triển công nghệ lưu trữ điện và xây dựng lưới điện trở nên cấp bách.", my: "ရေရှည်တည်တံ့ခိုင်မြဲသောလူ့အဖွဲ့အစည်း အကောင်အထည်ဖော်ရန် ပြန်လည်ပြည့်ဖြိုးနိုင်သော စွမ်းအင်သို့ ကူးပြောင်းခြင်းက ကမ္ဘာလုံးဆိုင်ရာ တိုးတက်နေပါတယ်။ အထူးသဖြင့် နေရောင်ခြည်စွမ်းအင်နဲ့ လေအားလျှပ်စစ် ကုန်ကျစရိတ်ယှဉ်ပြိုင်နိုင်စွမ်း မြင့်တက်လာလို့ စတင်အသုံးပြုမှု အရှိန်မြင့်လာနေပါတယ်။ ဒါပေမယ့် ရာသီဥတုပေါ်မူတည်တဲ့ မတည်ငြိမ်မှုက စိန်ခေါ်မှုတစ်ခုဖြစ်ပြီး၊ ဓာတ်အားသိုလှောင်ခြင်းနည်းပညာဖွံ့ဖြိုးမှုနဲ့ လျှပ်စစ်ကွန်ရက်တည်ဆောက်မှု အရေးပေါ်ကိစ္စ ဖြစ်နေပါတယ်။", ne: "दिगो समाज साकार पार्नका लागि, नवीकरणीय ऊर्जामा रूपान्तरण विश्वव्यापी रूपमा भइरहेको छ। विशेष गरी, सौर्य र वायु ऊर्जा उत्पादनको लागत प्रतिस्पर्धात्मकता बढेकोले अपनाइ द्रुत भइरहेको छ। तर, मौसममा निर्भर अस्थिरता चुनौती हो, र विद्युत भण्डारण प्रविधि विकास र विद्युत ग्रिड निर्माण जरुरी बनेको छ।", ru: "Для достижения устойчивого общества по всему миру идёт переход на возобновляемые источники энергии. В частности, солнечная и ветровая энергетика внедряются всё быстрее благодаря росту ценовой конкурентоспособности. Однако нестабильность, зависящая от погоды, остаётся проблемой, и развитие технологий хранения энергии и электросетей стало неотложной задачей.", si: "තිරසාර සමාජයක් සාක්ෂාත් කර ගැනීම සඳහා, පුනර්ජනනීය බලශක්තියට සංක්‍රමණය ගෝලීයව සිදුවෙමින් පවතී. විශේෂයෙන්, සූර්ය සහ සුළං බලශක්තිය, පිරිවැය තරඟකාරීත්වය වැඩි වීම නිසා ක්‍රියාත්මක කිරීම වේගවත් වෙමින් තිබේ. ඒත් කාලගුණයට යටත් අස්ථාවරත්වය අභියෝගයක් වන අතර, බලශක්ති ගබඩා තාක්ෂණ සංවර්ධනය සහ විදුලි ජාල ඉදිකිරීම හදිසි කාරණයක් වී තිබේ." },
        choices: [
          "再生可能エネルギーへの転換が進んでいる",
          "太陽光発電のコスト競争力は低い",
          "天候に左右される問題はない",
          "蓄電技術の開発は不要だ",
        ],
        answer: 0,
        explanation:
          { id: "持続可能な社会 = masyarakat berkelanjutan, 再生可能エネルギー = energi terbarukan, 導入 = implementasi, 不安定性 = ketidakstabilan", en: "持続可能な社会 = sustainable society, 再生可能エネルギー = renewable energy, 導入 = adoption/implementation, 不安定性 = instability", ja: "持続可能な社会＝持続可能な社会、再生可能エネルギー＝再生可能エネルギー、導入＝導入、不安定性＝不安定性", zh: "持続可能な社会＝可持续社会，再生可能エネルギー＝可再生能源，導入＝引进，不安定性＝不稳定性", ko: "持続可能な社会＝지속가능한 사회, 再生可能エネルギー＝재생가능에너지, 導入＝도입, 不安定性＝불안정성", vi: "持続可能な社会 = xã hội bền vững, 再生可能エネルギー = năng lượng tái tạo, 導入 = triển khai, 不安定性 = tính bất ổn", my: "持続可能な社会 = ရေရှည်တည်တံ့ခိုင်မြဲသောလူ့အဖွဲ့အစည်း, 再生可能エネルギー = ပြန်လည်ပြည့်ဖြိုးနိုင်သောစွမ်းအင်, 導入 = စတင်အသုံးပြုခြင်း, 不安定性 = မတည်ငြိမ်မှု", ne: "持続可能な社会 = दिगो समाज, 再生可能エネルギー = नवीकरणीय ऊर्जा, 導入 = अपनाइ, 不安定性 = अस्थिरता", ru: "持続可能な社会 = устойчивое общество, 再生可能エネルギー = возобновляемая энергия, 導入 = внедрение, 不安定性 = нестабильность", si: "持続可能な社会 = තිරසාර සමාජය, 再生可能エネルギー = පුනර්ජනනීය බලශක්තිය, 導入 = ක්‍රියාත්මක කිරීම, 不安定性 = අස්ථාවරත්වය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_13",
        title: "もんだい3 — Soal 3",
        jp: "日本の教育現場では、IT化の遅れが指摘されている。一方で、GIGAスクール構想により、児童生徒一人一台の端末配布が進められている。しかし、端末を活用した授業の質や教員のスキル向上が不十分であるとの声もあり、ハード面とソフト面の両方での対応が求められている。",
        hint: { id: "Di bidang pendidikan Jepang, keterlambatan IT ditunjukkan. Di sisi lain, melalui program GIGA School, distribusi perangkat satu untuk setiap siswa sedang berlangsung. Namun, ada juga suara bahwa kualitas pembelajaran menggunakan perangkat dan peningkatan keterampilan guru tidak mencukupi, sehingga diperlukan respons baik dari sisi perangkat keras maupun lunak.", en: "In Japanese education, IT delays are apparent. On the other hand, through the GIGA School program, distribution of one device per student is underway. However, there are also voices saying learning quality using devices and teacher skill improvement are insufficient, so a response is needed on both the hardware and software sides.", ja: "日本の教育現場では、IT化の遅れが指摘されています。一方で、GIGAスクール構想により、児童生徒1人1台端末の配布が進んでいます。でも、端末を使った学習の質や教員のスキル向上が不十分だという声もあり、ハード面とソフト面の両方からの対応が必要です。", zh: "在日本教育现场，IT化滞后被指出。另一方面，通过GIGA School构想，正在推进为每位学生配发一台设备。但也有声音认为，使用设备的学习质量和教师技能提升还不够，需要从硬件和软件两方面应对。", ko: "일본 교육 현장에서는 IT화 지연이 지적되고 있습니다. 한편, GIGA스쿨 구상에 따라 학생 1인 1대 단말기 배포가 진행되고 있습니다. 하지만 단말기를 활용한 학습의 질과 교사의 역량 향상이 불충분하다는 목소리도 있어, 하드웨어와 소프트웨어 양면에서의 대응이 필요합니다.", vi: "Trong lĩnh vực giáo dục Nhật Bản, sự chậm trễ trong ứng dụng CNTT được chỉ ra. Mặt khác, thông qua chương trình GIGA School, việc phân phối mỗi học sinh một thiết bị đang được tiến hành. Tuy nhiên, cũng có ý kiến cho rằng chất lượng học tập bằng thiết bị và nâng cao kỹ năng giáo viên chưa đủ, cần có phản ứng từ cả mặt phần cứng và phần mềm.", my: "ဂျပန်ပညာရေးနယ်ပယ်မှာ IT ဖြစ်စဉ်နှောင့်နှေးမှု ထောက်ပြခံနေရပါတယ်။ နောက်တစ်ဖက်မှာ GIGA ကျောင်းအစီအစဉ်ကြောင့် ကျောင်းသားတစ်ဦးလျှင် ကိရိယာတစ်ခု ဖြန့်ဝေခြင်း တိုးတက်နေပါတယ်။ ဒါပေမယ့် ကိရိယာသုံးသင်ယူမှုအရည်အသွေးနဲ့ ဆရာအရည်အချင်းမြှင့်တင်ခြင်း မလုံလောက်ဘူးလို့ အသံများလည်းရှိလို့ ဟာ့ဒ်ဝဲနဲ့ ဆော့ဖ်ဝဲ နှစ်ဖက်စလုံးက တုံ့ပြန်မှုလိုပါတယ်။", ne: "जापानी शिक्षा क्षेत्रमा, IT को ढिलाइ औंल्याइएको छ। अर्कोतिर, GIGA स्कूल योजनाद्वारा, विद्यार्थी एक जनालाई एउटा उपकरण वितरण भइरहेको छ। तर, उपकरण प्रयोग गरेर सिकाइको गुणस्तर र शिक्षकको सीप सुधार अपर्याप्त छ भन्ने आवाज पनि छ, हार्डवेयर र सफ्टवेयर दुवैतर्फबाट प्रतिक्रिया आवश्यक छ।", ru: "В сфере японского образования отмечается отставание в цифровизации. С другой стороны, благодаря программе GIGA School идёт распределение по одному устройству на каждого ученика. Однако есть мнения, что качество обучения с использованием устройств и повышение квалификации учителей недостаточны, поэтому нужны меры как в области оборудования, так и программного обеспечения.", si: "ජපාන අධ්‍යාපන ක්ෂේත්‍රයේ, IT ප්‍රමාදය පෙන්වා දී ඇත. අනෙක් අතට, GIGA පාසල් වැඩසටහන හරහා, සිසුවෙකුට උපකරණයක් බැගින් බෙදාහැරීම සිදුවෙමින් පවතී. ඒත් උපකරණ භාවිතයෙන් ඉගෙනීමේ ගුණාත්මකභාවය සහ ගුරු කුසලතා වර්ධනය ප්‍රමාණවත් නොවේ කියලා අදහස්ද තිබේ, දෘඩාංග සහ මෘදුකාංග යන දෙපැත්තෙන්ම ප්‍රතිචාරයක් අවශ්‍යයි." },
        choices: [
          "教育のIT化は十分に進んでいる",
          "GIGAスクール構想で端末配布が進められている",
          "教員のスキルは十分だ",
          "ハード面の対応だけで十分だ",
        ],
        answer: 1,
        explanation:
          { id: "GIGAスクール構想 = program GIGA School, 端末 = perangkat, 配布 = distribusi, ハード面 = sisi perangkat keras", en: "GIGAスクール構想 = GIGA School program, 端末 = device, 配布 = distribution, ハード面 = hardware side", ja: "GIGAスクール構想＝GIGAスクール構想、端末＝端末、配布＝配布、ハード面＝ハード面", zh: "GIGAスクール構想＝GIGA School构想，端末＝设备，配布＝分发，ハード面＝硬件方面", ko: "GIGAスクール構想＝GIGA스쿨 구상, 端末＝단말기, 配布＝배포, ハード面＝하드웨어 측면", vi: "GIGAスクール構想 = chương trình GIGA School, 端末 = thiết bị, 配布 = phân phối, ハード面 = mặt phần cứng", my: "GIGAスクール構想 = GIGA ကျောင်းအစီအစဉ်, 端末 = ကိရိယာ, 配布 = ဖြန့်ဝေခြင်း, ハード面 = ဟာ့ဒ်ဝဲဘက်", ne: "GIGAスクール構想 = GIGA स्कूल योजना, 端末 = उपकरण, 配布 = वितरण, ハード面 = हार्डवेयर पक्ष", ru: "GIGAスクール構想 = программа GIGA School, 端末 = устройство, 配布 = распределение, ハード面 = аппаратная сторона", si: "GIGAスクール構想 = GIGA පාසල් වැඩසටහන, 端末 = උපකරණය, 配布 = බෙදාහැරීම, ハード面 = දෘඩාංග පැත්ත" },
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n2_14",
        title: "もんだい3 — Soal 4",
        jp: "少子高齢化が進む日本では、医療費の増大が財政を圧迫している。この問題に対処するため、予防医療の推進や在宅医療の拡充が検討されている。特に、高齢者の生活の質を維持しながら、医療費の削減を両立させる仕組みづくりが重要な課題となっている。",
        hint: { id: "Di Jepang yang mengalami penuaan populasi dan penurunan kelahiran, peningkatan biaya medis menekan keuangan negara. Untuk mengatasi masalah ini, promosi pengobatan preventif dan perluasan perawatan di rumah sedang dipertimbangkan. Terutama, membangun mekanisme yang menyeimbangkan pengurangan biaya medis sambil mempertahankan kualitas hidup lansia menjadi isu penting.", en: "In Japan, experiencing an aging and declining birthrate population, rising medical costs are straining national finances. To address this, promotion of preventive medicine and expansion of home care are being considered. In particular, building a mechanism that balances reducing medical costs while maintaining elderly quality of life has become an important issue.", ja: "少子高齢化が進む日本では、医療費の増大が財政を圧迫しています。この問題に対応するため、予防医療の推進や在宅医療の拡充が検討されています。特に、医療費の抑制と高齢者の生活の質の維持を両立させる仕組みづくりが重要な課題となっています。", zh: "在少子老龄化不断加剧的日本，医疗费用增长正在压迫财政。为应对这一问题，正在探讨推进预防医疗和扩大居家医疗。尤其是构建既能抑制医疗费用又能维持老年人生活质量的机制成为重要课题。", ko: "저출산고령화가 진행되는 일본에서는 의료비 증가가 재정을 압박하고 있습니다. 이 문제에 대응하기 위해 예방의료 추진과 재택의료 확충이 검토되고 있습니다. 특히 의료비 억제와 고령자의 삶의 질 유지를 양립시키는 구조 만들기가 중요한 과제가 되고 있습니다.", vi: "Tại Nhật Bản, nơi tình trạng già hóa dân số và tỷ lệ sinh giảm đang gia tăng, chi phí y tế tăng cao đang gây áp lực lên tài chính. Để đối phó vấn đề này, việc thúc đẩy y học phòng ngừa và mở rộng chăm sóc tại nhà đang được xem xét. Đặc biệt, xây dựng cơ chế cân bằng giữa kiềm chế chi phí y tế và duy trì chất lượng cuộc sống người cao tuổi đã trở thành vấn đề quan trọng.", my: "ကလေးမွေးဖွားနှုန်းကျဆင်းပြီး သက်ကြီးရွယ်အိုများပြားလာနေတဲ့ ဂျပန်မှာ ဆေးကုသရေးကုန်ကျစရိတ်တိုးလာမှုက ငွေကြေးကို ဖိအားပေးနေပါတယ်။ ဒီပြဿနာကို ဖြေရှင်းဖို့ ကာကွယ်ဆေးကုသမှုတိုးမြှင့်ခြင်းနဲ့ အိမ်တွင်းဆေးကုသမှုချဲ့ထွင်ခြင်းကို စဉ်းစားနေကြပါတယ်။ အထူးသဖြင့် ဆေးကုသရေးကုန်ကျစရိတ်ချုပ်ချယ်ခြင်းနဲ့ သက်ကြီးရွယ်အိုတွေရဲ့ ဘဝအရည်အသွေးထိန်းသိမ်းခြင်း ညှိနှိုင်းနိုင်တဲ့ စနစ်တည်ဆောက်ခြင်းက အရေးကြီးတဲ့ ပြဿနာဖြစ်နေပါတယ်။", ne: "कम जन्मदर र वृद्धावस्था बढिरहेको जापानमा, चिकित्सा खर्च वृद्धिले वित्तमा दबाब पारिरहेको छ। यो समस्या समाधान गर्न, निवारक चिकित्सा प्रवर्द्धन र घरायसी उपचार विस्तार विचाराधीन छ। विशेष गरी, चिकित्सा खर्च नियन्त्रण र वृद्धहरूको जीवनस्तर कायम राख्ने संयन्त्र निर्माण महत्त्वपूर्ण मुद्दा बनेको छ।", ru: "В Японии, переживающей старение и снижение рождаемости, рост медицинских расходов давит на государственные финансы. Для решения этой проблемы рассматриваются продвижение профилактической медицины и расширение домашнего ухода. В частности, важной задачей стало создание механизма, сочетающего сдерживание медицинских расходов с сохранением качества жизни пожилых людей.", si: "දරු ප්‍රසූතිය අඩුවීම හා වයෝවෘද්ධ වීම ඉදිරියට යන ජපානයේ, වෛද්‍ය වියදම් වැඩිවීම රාජ්‍ය මුදල් තත්ත්වයට පීඩනයක් වේ. මෙම ගැටලුව විසඳීමට, වැළැක්වීමේ වෛද්‍ය ප්‍රවර්ධනය සහ ගෘහස්ථ සත්කාරක සේවා පුළුල් කිරීම සලකා බලමින් තිබේ. විශේෂයෙන්, වෛද්‍ය වියදම් අඩු කිරීම සහ වයෝවෘද්ධයන්ගේ ජීවන තත්ත්වය පවත්වා ගැනීම සමතුලිත කරන ක්‍රමවේදයක් ගොඩනැගීම වැදගත් කාරණයක් වී තිබේ." },
        choices: [
          "医療費の削減は課題ではない",
          "予防医療と在宅医療の拡充が検討されている",
          "高齢者の生活の質は考慮されていない",
          "医療費の増大は財政に影響しない",
        ],
        answer: 1,
        explanation:
          { id: "医療費 = biaya medis, 財政 = keuangan negara, 予防医療 = pengobatan preventif, 在宅医療 = perawatan di rumah", en: "医療費 = medical costs, 財政 = national finances, 予防医療 = preventive medicine, 在宅医療 = home care", ja: "医療費＝医療費、財政＝財政、予防医療＝予防医療、在宅医療＝在宅医療", zh: "医療費＝医疗费，財政＝财政，予防医療＝预防医疗，在宅医療＝居家医疗", ko: "医療費＝의료비, 財政＝재정, 予防医療＝예방의료, 在宅医療＝재택의료", vi: "医療費 = chi phí y tế, 財政 = tài chính quốc gia, 予防医療 = y học phòng ngừa, 在宅医療 = chăm sóc tại nhà", my: "医療費 = ဆေးကုသရေးကုန်ကျစရိတ်, 財政 = ငွေကြေးအခြေအနေ, 予防医療 = ကာကွယ်ဆေးကုသမှု, 在宅医療 = အိမ်တွင်းဆေးကုသမှု", ne: "医療費 = चिकित्सा खर्च, 財政 = वित्त, 予防医療 = निवारक चिकित्सा, 在宅医療 = घरायसी उपचार", ru: "医療費 = медицинские расходы, 財政 = государственные финансы, 予防医療 = профилактическая медицина, 在宅医療 = домашний уход", si: "医療費 = වෛද්‍ය වියදම්, 財政 = රාජ්‍ය මුදල්, 予防医療 = වැළැක්වීමේ වෛද්‍ය, 在宅医療 = ගෘහස්ථ සත්කාරක සේවා" },
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n2_15",
        title: "もんだい3 — Soal 5",
        jp: "近年、AI技術の発展が目覚ましく、様々な産業で活用が進んでいる。特に、製造業における生産ラインの自動化や、医療分野での診断支援システムの導入が進んでいる。しかし、AIの判断の透明性や倫理的問題への対応が不十分であり、法整備や倫理ガイドラインの策定が急務である。",
        hint: { id: "Akhir-akhir ini, perkembangan teknologi AI sangat pesat dan pemanfaatannya berkembang di berbagai industri. Terutama, otomatisasi jalur produksi di manufaktur dan pengenalan sistem pendukung diagnosis di bidang medis semakin maju. Namun, transparansi keputusan AI dan penanganan masalah etika tidak mencukupi, sehingga pengembangan hukum dan pedoman etika menjadi mendesak.", en: "Recently, AI technology development has been very rapid, and its use is expanding across various industries. In particular, automation of production lines in manufacturing and introduction of diagnostic support systems in medicine are advancing. However, transparency of AI decisions and handling of ethical issues are insufficient, making the development of laws and ethical guidelines urgent.", ja: "最近、AI技術の発展が著しく、その活用が様々な業界に広がっています。特に、製造業における生産ラインの自動化や、医療分野における診断支援システムの導入が進んでいます。でも、AIの判断の透明性や倫理的問題への対応が不十分であり、法整備や倫理指針の策定が急務となっています。", zh: "最近，AI技术发展显著，其应用正扩展到各行各业。尤其是制造业生产线自动化和医疗领域诊断辅助系统的引进正在推进。但AI决策透明度和伦理问题的应对还不够，法律建设和伦理指南制定成为当务之急。", ko: "최근 AI 기술 발전이 눈부시며, 그 활용이 다양한 업계로 확산되고 있습니다. 특히 제조업의 생산라인 자동화와 의료 분야의 진단 지원 시스템 도입이 진행되고 있습니다. 하지만 AI 판단의 투명성과 윤리적 문제 대응이 불충분해 법 정비와 윤리 지침 제정이 시급한 과제가 되고 있습니다.", vi: "Gần đây, sự phát triển công nghệ AI rất đáng kể, việc ứng dụng của nó đang lan rộng ra nhiều ngành. Đặc biệt, tự động hóa dây chuyền sản xuất trong ngành chế tạo và giới thiệu hệ thống hỗ trợ chẩn đoán trong y tế đang tiến triển. Tuy nhiên, tính minh bạch trong quyết định của AI và xử lý vấn đề đạo đức chưa đủ, khiến việc xây dựng pháp luật và hướng dẫn đạo đức trở nên cấp bách.", my: "မကြာသေးမီက AI နည်းပညာဖွံ့ဖြိုးမှု သိသိသာသာဖြစ်ပေါ်ပြီး၊ အသုံးချမှုက စက်မှုလုပ်ငန်းအမျိုးမျိုးသို့ ကျယ်ပြန့်လာနေပါတယ်။ အထူးသဖြင့် စက်မှုထုတ်လုပ်ရေးကဏ္ဍမှာ ထုတ်လုပ်မှုလိုင်း အလိုအလျောက်လုပ်ဆောင်ခြင်းနဲ့ ဆေးကုသရေးကဏ္ဍမှာ ရောဂါရှာဖွေရေးအထောက်အကူစနစ်ကို စတင်အသုံးပြုခြင်း တိုးတက်နေပါတယ်။ ဒါပေမယ့် AI ဆုံးဖြတ်ချက်ရဲ့ ပွင့်လင်းမြင်သာမှုနဲ့ ကျင့်ဝတ်ဆိုင်ရာပြဿနာများကို ကိုင်တွယ်ရေးက မလုံလောက်လို့၊ ဥပဒေတည်ဆောက်ခြင်းနဲ့ ကျင့်ဝတ်လမ်းညွှန်ချမှတ်ခြင်းက အရေးပေါ်ကိစ္စဖြစ်နေပါတယ်။", ne: "आजकल, AI प्रविधिको विकास उल्लेखनीय छ, र यसको प्रयोग विभिन्न उद्योगहरूमा फैलिँदै गएको छ। विशेष गरी, विनिर्माणमा उत्पादन लाइनको स्वचालन र स्वास्थ्य क्षेत्रमा निदान सहायता प्रणालीको परिचय भइरहेको छ। तर, AI को निर्णयको पारदर्शिता र नैतिक समस्याहरूको सम्बोधन अपर्याप्त छ, त्यसैले कानून निर्माण र नैतिक दिशानिर्देश तयार गर्नु जरुरी बनेको छ।", ru: "В последнее время развитие ИИ-технологий значительно, и их применение распространяется на различные отрасли. В частности, продвигаются автоматизация производственных линий в промышленности и внедрение систем поддержки диагностики в медицине. Однако прозрачность решений ИИ и решение этических вопросов недостаточны, поэтому развитие законодательства и этических принципов стало неотложным.", si: "මෑතකදී, AI තාක්ෂණ සංවර්ධනය කැපී පෙනෙන අතර, එහි භාවිතය විවිධ කර්මාන්ත වෙත ව්‍යාප්ත වෙමින් තිබේ. විශේෂයෙන්, නිෂ්පාදන ක්ෂේත්‍රයේ නිෂ්පාදන පෙළ ස්වයංක්‍රීයකරණය සහ වෛද්‍ය ක්ෂේත්‍රයේ රෝග විනිශ්චය සහාය පද්ධති හඳුන්වාදීම ඉදිරියට යමින් තිබේ. ඒත් AI තීරණවල විනිවිදභාවය සහ ආචාරධාර්මික ගැටලු කළමනාකරණය ප්‍රමාණවත් නොවේ, එබැවින් නීති සකස් කිරීම සහ ආචාරධාර්මික මාර්ගෝපදේශ සකස් කිරීම හදිසි කාරණයක් වී තිබේ." },
        choices: [
          "AI技術の活用は限られている",
          "AIの倫理的問題への対応が急務だ",
          "AIの判断は常に正しい",
          "法整備は既に完了している",
        ],
        answer: 1,
        explanation:
          { id: "AI技術 = teknologi AI, 透明性 = transparansi, 倫理的問題 = masalah etika, 法整備 = pengembangan hukum", en: "AI技術 = AI technology, 透明性 = transparency, 倫理的問題 = ethical issues, 法整備 = legal development", ja: "AI技術＝AI技術、透明性＝透明性、倫理的問題＝倫理的問題、法整備＝法整備", zh: "AI技術＝AI技术，透明性＝透明度，倫理的問題＝伦理问题，法整備＝法律建设", ko: "AI技術＝AI 기술, 透明性＝투명성, 倫理的問題＝윤리적 문제, 法整備＝법 정비", vi: "AI技術 = công nghệ AI, 透明性 = minh bạch, 倫理的問題 = vấn đề đạo đức, 法整備 = xây dựng pháp luật", my: "AI技術 = AI နည်းပညာ, 透明性 = ပွင့်လင်းမြင်သာမှု, 倫理的問題 = ကျင့်ဝတ်ဆိုင်ရာပြဿနာ, 法整備 = ဥပဒေတည်ဆောက်ခြင်း", ne: "AI技術 = AI प्रविधि, 透明性 = पारदर्शिता, 倫理的問題 = नैतिक समस्या, 法整備 = कानून निर्माण", ru: "AI技術 = технологии ИИ, 透明性 = прозрачность, 倫理的問題 = этические вопросы, 法整備 = развитие законодательства", si: "AI技術 = AI තාක්ෂණය, 透明性 = විනිවිදභාවය, 倫理的問題 = ආචාරධාර්මික ගැටලු, 法整備 = නීති සකස් කිරීම" },
        category: "kerja",
        difficulty: 5,
      },

      // ============================================
      // もんだい4 — Pemahaman Ekspresi (5 soal)
      // ============================================
      {
        id: "n2_16",
        title: "もんだい4 — Soal 1",
        jp: "恐れ入りますが、ご都合のよろしい日程を複数ご提示いただけますと幸いでございます。調整の上、改めてご連絡差し上げます。",
        hint: { id: "Mohon maaf, kami akan sangat terbantu jika Anda dapat memberikan beberapa tanggal yang cocok. Setelah penyesuaian, kami akan menghubungi Anda lagi.", en: "We apologize for the inconvenience, but it would be very helpful if you could provide a few convenient dates. We will contact you again after adjusting.", ja: "恐れ入りますが、ご都合のよい日程をいくつかご提示いただけますと幸いです。調整の上、改めてご連絡いたします。", zh: "不好意思，如能提供几个方便的日期将非常感谢。调整后我们会再次联系您。", ko: "죄송하지만 편하신 일정을 몇 개 제시해 주시면 감사하겠습니다. 조율 후 다시 연락드리겠습니다.", vi: "Xin lỗi vì sự bất tiện, nếu quý vị có thể cho biết vài ngày thuận tiện thì rất cảm ơn. Sau khi điều chỉnh, chúng tôi sẽ liên hệ lại.", my: "နှောင့်နှေးမှုအတွက် တောင်းပန်ပါတယ်၊ အဆင်ပြေတဲ့ရက်စွဲအနည်းငယ် ပြပေးနိုင်ရင် ကျေးဇူးအထူးတင်ပါတယ်။ ညှိနှိုင်းပြီးနောက် ပြန်လည်ဆက်သွယ်ပါမယ်။", ne: "माफ गर्नुहोस्, केही सुविधाजनक मितिहरू दिनुभयो भने धेरै मद्दत हुनेछ। समायोजनपछि हामी फेरि सम्पर्क गर्नेछौं।", ru: "Приносим извинения за беспокойство, но будем очень благодарны, если вы сможете предложить несколько удобных дат. Мы свяжемся с вами снова после согласования.", si: "කණගාටුයි, ඔබට පහසු දිනයන් කිහිපයක් ලබා දිය හැකි නම් ඉතා ප්‍රයෝජනවත් වේ. සකස් කිරීමෙන් පසු නැවත සම්බන්ධ වෙන්නම්." },
        choices: [
          "日程の調整を依頼している",
          "日程を決定している",
          "日程をキャンセルしている",
          "日程の確認は不要だと伝えている",
        ],
        answer: 0,
        explanation:
          { id: "恐れ入ります = mohon maaf, ご都合 = jadwal, ご提示 = memberikan, 調整 = penyesuaian", en: "恐れ入ります = apologies (formal), ご都合 = your schedule, ご提示 = to present, 調整 = adjustment", ja: "恐れ入ります＝恐れ入ります、ご都合＝ご都合、ご提示＝ご提示、調整＝調整", zh: "恐れ入ります＝不好意思，ご都合＝方便的时间，ご提示＝提出，調整＝调整", ko: "恐れ入ります＝죄송합니다, ご都合＝사정, ご提示＝제시, 調整＝조율", vi: "恐れ入ります = xin lỗi (trang trọng), ご都合 = lịch trình của quý vị, ご提示 = trình bày, 調整 = điều chỉnh", my: "恐れ入ります = တောင်းပန်ပါသည်, ご都合 = အဆင်ပြေချိန်, ご提示 = တင်ပြခြင်း, 調整 = ညှိနှိုင်းခြင်း", ne: "恐れ入ります = माफी (औपचारिक), ご都合 = सुविधा, ご提示 = प्रस्तुत गर्नु, 調整 = समायोजन", ru: "恐れ入ります = извините (формально), ご都合 = ваше расписание, ご提示 = предоставить, 調整 = согласование", si: "恐れ入ります = සමාවෙන්න (විධිමත්), ご都合 = ඔබේ පහසුව, ご提示 = ඉදිරිපත් කිරීම, 調整 = සකස් කිරීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_17",
        title: "もんだい4 — Soal 2",
        jp: "このたびのご注文に関して、一部商品に在庫切れが発生しております。大変申し訳ございませんが、代替品をご提案させていただくか、入荷までお待ちいただくかの選択をお願いいたします。",
        hint: { id: "Mengenai pesanan Anda kali ini, beberapa produk kehabisan stok. Maaf sekali, kami mohon Anda memilih antara kami menawarkan produk pengganti atau menunggu sampai stok tiba.", en: "Regarding your current order, some products are out of stock. We're very sorry, and would like you to choose between us offering substitute products or waiting until stock arrives.", ja: "今回のご注文について、一部の商品が在庫切れとなっております。申し訳ございませんが、代替品をご提案するか、入荷までお待ちいただくか、お選びください。", zh: "关于您此次的订单，部分商品缺货。非常抱歉，请您在我们提供替代品或等待到货之间做出选择。", ko: "이번 주문에 대해 일부 상품이 품절되었습니다. 죄송하지만 대체품을 제안해 드리거나 입고까지 기다려주시는 것 중 선택해 주세요.", vi: "Về đơn hàng lần này của quý vị, một số sản phẩm đã hết hàng. Chúng tôi rất xin lỗi, mong quý vị chọn giữa việc chúng tôi đề xuất sản phẩm thay thế hoặc chờ đến khi có hàng.", my: "ဒီအကြိမ် မှာယူမှုနဲ့ပတ်သက်ပြီး ကုန်ပစ္စည်းအချို့ ကုန်ကျန်ငြေပြတ်တောက်နေပါတယ်။ တောင်းပန်ပါတယ်၊ အစားထိုးကုန်ပစ္စည်း အကြံပြုမလား (သို့) ရောက်ရှိအထိ စောင့်မလား ရွေးချယ်ပေးပါ။", ne: "तपाईंको यस अर्डरको बारेमा, केही उत्पादनहरू स्टक सकिएको छ। हामी धेरै माफी चाहन्छौं, र हामीले विकल्प उत्पादन प्रस्ताव गर्ने वा स्टक आउनेसम्म पर्खने बीचमा छनोट गर्नुहोस्।", ru: "По поводу вашего текущего заказа, некоторые товары закончились. Приносим глубокие извинения и просим выбрать между предложением замены или ожиданием поступления товара.", si: "ඔබේ මෙම ඇණවුම සම්බන්ධව, සමහර භාණ්ඩ තොග ඉවරයි. අපි ඉතා කනගාටු වෙනවා, විකල්ප භාණ්ඩයක් ලබා දීම හෝ තොගය එනතුරු බලා සිටීම අතරින් තෝරාගන්න." },
        choices: [
          "在庫切れの商品はない",
          "代替品の提案か入荷待ちを選ぶよう依頼している",
          "注文をキャンセルするよう伝えている",
          "全商品が在庫切れだ",
        ],
        answer: 1,
        explanation:
          { id: "ご注文 = pesanan, 在庫切れ = kehabisan stok, 代替品 = produk pengganti, 入荷 = barang tiba", en: "ご注文 = order, 在庫切れ = out of stock, 代替品 = substitute product, 入荷 = arrival of stock", ja: "ご注文＝ご注文、在庫切れ＝在庫切れ、代替品＝代替品、入荷＝入荷", zh: "ご注文＝订单，在庫切れ＝缺货，代替品＝替代品，入荷＝到货", ko: "ご注文＝주문, 在庫切れ＝품절, 代替品＝대체품, 入荷＝입고", vi: "ご注文 = đơn hàng, 在庫切れ = hết hàng, 代替品 = sản phẩm thay thế, 入荷 = hàng về", my: "ご注文 = မှာယူမှု, 在庫切れ = ကုန်ကျန်ပြတ်တောက်ခြင်း, 代替品 = အစားထိုးကုန်ပစ္စည်း, 入荷 = ရောက်ရှိခြင်း", ne: "ご注文 = अर्डर, 在庫切れ = स्टक सकिनु, 代替品 = विकल्प उत्पादन, 入荷 = स्टक आउनु", ru: "ご注文 = заказ, 在庫切れ = нет в наличии, 代替品 = аналог, 入荷 = поступление товара", si: "ご注文 = ඇණවුම, 在庫切れ = තොග ඉවරයි, 代替品 = විකල්ප භාණ්ඩය, 入荷 = තොගය ලැබීම" },
        category: "belanja",
        difficulty: 5,
      },
      {
        id: "n2_18",
        title: "もんだい4 — Soal 3",
        jp: "誠に申し訳ございませんが、システム障害のため、本日の営業を一時中断させていただいております。復旧次第、改めてご連絡申し上げますので、何卒ご了承くださいますようお願い申し上げます。",
        hint: { id: "Maaf sekali, karena gangguan sistem, operasi hari ini kami tunda sementara. Kami akan menghubungi Anda lagi setelah pemulihan, mohon pengertian Anda.", en: "We're very sorry, but due to a system failure, today's operations are temporarily suspended. We'll contact you again after recovery, thank you for your understanding.", ja: "申し訳ございませんが、システム障害のため、本日の営業を一時中断させていただいております。復旧後、改めてご連絡いたします。ご理解のほどよろしくお願いいたします。", zh: "非常抱歉，由于系统故障，今天暂停营业。恢复后我们会再次联系您，敬请谅解。", ko: "죄송하지만 시스템 장애로 인해 오늘 영업을 일시 중단하고 있습니다. 복구 후 다시 연락드리겠습니다. 양해 부탁드립니다.", vi: "Chúng tôi rất xin lỗi, do sự cố hệ thống, hoạt động hôm nay tạm thời bị gián đoạn. Sau khi khôi phục, chúng tôi sẽ liên hệ lại. Mong quý vị thông cảm.", my: "တောင်းပန်ပါတယ်၊ စနစ်ချို့ယွင်းမှုကြောင့် ဒီနေ့လုပ်ငန်းလည်ပတ်မှုကို ယာယီရပ်ဆိုင်းထားပါတယ်။ ပြန်လည်ကောင်းမွန်ပြီးနောက် ပြန်လည်ဆက်သွယ်ပါမယ်။ နားလည်ပေးပါ။", ne: "धेरै माफी चाहन्छौं, प्रणाली समस्याका कारण आजको सञ्चालन अस्थायी रूपमा रोकिएको छ। पुनर्स्थापनापछि हामी फेरि सम्पर्क गर्नेछौं। बुझ्नुहोस्।", ru: "Приносим глубокие извинения, но из-за сбоя системы сегодняшняя работа временно приостановлена. Мы свяжемся с вами снова после восстановления. Просим понимания.", si: "අපි ඉතා කනගාටු වෙනවා, පද්ධති දෝෂයක් හේතුවෙන් අද ක්‍රියාකාරකම් තාවකාලිකව නවත්වා තිබෙනවා. යථා තත්ත්වයට පත් වූ පසු නැවත සම්බන්ධ වෙන්නම්. කරුණාකර තේරුම් ගන්න." },
        choices: [
          "システム障害で営業を中断している",
          "営業は通常通り行っている",
          "システム障害は発生していない",
          "復旧の見込みはない",
        ],
        answer: 0,
        explanation:
          { id: "システム障害 = gangguan sistem, 営業 = operasi, 中断 = penundaan, 復旧 = pemulihan", en: "システム障害 = system failure, 営業 = operations, 中断 = suspension, 復旧 = recovery", ja: "システム障害＝システム障害、営業＝営業、中断＝中断、復旧＝復旧", zh: "システム障害＝系统故障，営業＝营业，中断＝中断，復旧＝恢复", ko: "システム障害＝시스템 장애, 営業＝영업, 中断＝중단, 復旧＝복구", vi: "システム障害 = sự cố hệ thống, 営業 = hoạt động kinh doanh, 中断 = gián đoạn, 復旧 = khôi phục", my: "システム障害 = စနစ်ချို့ယွင်းမှု, 営業 = လုပ်ငန်းလည်ပတ်မှု, 中断 = ရပ်ဆိုင်းခြင်း, 復旧 = ပြန်လည်ကောင်းမွန်ခြင်း", ne: "システム障害 = प्रणाली समस्या, 営業 = सञ्चालन, 中断 = अवरोध, 復旧 = पुनर्स्थापना", ru: "システム障害 = сбой системы, 営業 = работа, 中断 = приостановка, 復旧 = восстановление", si: "システム障害 = පද්ධති දෝෂය, 営業 = ක්‍රියාකාරකම්, 中断 = නැවතුම, 復旧 = යථා තත්ත්වයට පත් කිරීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_19",
        title: "もんだい4 — Soal 4",
        jp: "本件につきましては、関係各所と協議の上、来週までに結論をまとめ、ご報告させていただく所存でございます。",
        hint: { id: "Mengenai hal ini, setelah berunding dengan berbagai pihak terkait, kami berencana menyimpulkan dan melaporkan hasilnya minggu depan.", en: "Regarding this matter, after consulting with various related parties, we plan to summarize and report the results next week.", ja: "本件につきまして、関係各所と協議した上で、来週結論をまとめてご報告する所存です。", zh: "关于此事，与相关各方协商后，我们计划下周汇总结论并向您报告。", ko: "본건에 대해 관계 각처와 협의한 후, 다음 주 결론을 정리해 보고드릴 예정입니다.", vi: "Về vấn đề này, sau khi thảo luận với các bên liên quan, chúng tôi dự định tổng hợp kết luận và báo cáo vào tuần sau.", my: "ဒီကိစ္စနဲ့ပတ်သက်ပြီး သက်ဆိုင်ရာနေရာများနဲ့ ညှိနှိုင်းပြီးနောက် လာမည့်အပတ်မှာ ကောက်ချက်ချပြီး အစီရင်ခံရန် ရည်ရွယ်ထားပါတယ်။", ne: "यस विषयमा, सम्बन्धित पक्षहरूसँग परामर्शपछि, अर्को हप्ता निष्कर्ष सारांशित गरी रिपोर्ट गर्ने योजना छ।", ru: "По данному вопросу, после консультаций с заинтересованными сторонами, мы планируем подвести итог и доложить результаты на следующей неделе.", si: "මෙම කාරණාව සම්බන්ධව, අදාළ පාර්ශව සමඟ සාකච්ඡා කිරීමෙන් පසු, ලබන සතියේ නිගමන සාරාංශ කර වාර්තා කිරීමට අපේක්ෂා කරමු." },
        choices: [
          "結論をすぐに報告する",
          "関係各所と協議してから結論を報告する",
          "結論を報告しない",
          "協議は不要だ",
        ],
        answer: 1,
        explanation:
          { id: "本件 = hal ini, 協議 = perundingan, 結論 = kesimpulan, 所存 = berniat", en: "本件 = this matter, 協議 = consultation, 結論 = conclusion, 所存 = intention (formal)", ja: "本件＝本件、協議＝協議、結論＝結論、所存＝所存", zh: "本件＝此事，協議＝协商，結論＝结论，所存＝打算", ko: "本件＝본건, 協議＝협의, 結論＝결론, 所存＝계획", vi: "本件 = việc này, 協議 = thảo luận, 結論 = kết luận, 所存 = dự định (trang trọng)", my: "本件 = ဒီကိစ္စ, 協議 = ညှိနှိုင်းခြင်း, 結論 = ကောက်ချက်, 所存 = ရည်ရွယ်ချက်", ne: "本件 = यो विषय, 協議 = परामर्श, 結論 = निष्कर्ष, 所存 = इरादा (औपचारिक)", ru: "本件 = данный вопрос, 協議 = консультация, 結論 = заключение, 所存 = намерение (формально)", si: "本件 = මෙම කාරණය, 協議 = සාකච්ඡාව, 結論 = නිගමනය, 所存 = අභිප්‍රාය (විධිමත්)" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_20",
        title: "もんだい4 — Soal 5",
        jp: "何卒、ご高覧の上、忌憚のないご意見を賜りますようお願い申し上げます。今後の改善に役立ててまいります。",
        hint: { id: "Kami mohon Anda meluangkan waktu untuk melihat dan memberikan pendapat yang jujur. Ini akan berguna untuk perbaikan ke depan.", en: "We would appreciate it if you could take time to review it and give your honest opinion. This will be useful for future improvements.", ja: "ご高覧の上、忌憚のないご意見を賜りますようお願い申し上げます。今後の改善に役立てさせていただきます。", zh: "敬请审阅并不吝赐教，您的宝贵意见将用于今后的改进。", ko: "검토하신 후 기탄없는 의견을 주시면 감사하겠습니다. 향후 개선에 활용하겠습니다.", vi: "Mong quý vị dành thời gian xem xét và cho ý kiến chân thành. Điều này sẽ hữu ích cho việc cải thiện trong tương lai.", my: "အချိန်ယူပြီး လေ့လာကြည့်ပြီးနောက် ရိုးရိုးသားသား အကြံပြုချက် ပေးပါလို့ တောင်းဆိုပါတယ်။ ဒါက အနာဂတ်တိုးတက်မှုအတွက် အသုံးဝင်ပါလိမ့်မယ်။", ne: "समय लगाएर हेरेर इमानदार राय दिनुभयो भने धन्यवाद। यसले भविष्यको सुधारमा उपयोगी हुनेछ।", ru: "Будем признательны, если вы уделите время ознакомлению и дадите откровенное мнение. Это будет полезно для будущих улучшений.", si: "කරුණාකර කාලය ගෙන පරීක්ෂා කර අවංක අදහසක් දෙන්න. මෙය අනාගත වැඩිදියුණු කිරීම් සඳහා ප්‍රයෝජනවත් වේ." },
        choices: [
          "意見を求めることを伝えている",
          "意見は不要だと伝えている",
          "改善の必要はないと伝えている",
          "高覧を断っている",
        ],
        answer: 0,
        explanation:
          { id: "ご高覧 = melihat/membaca (hormat), 忌憚のない = jujur, 賜ります = mohon diberikan, 改善 = perbaikan", en: "ご高覧 = to view/read (honorific), 忌憚のない = candid/honest, 賜ります = to receive (humble), 改善 = improvement", ja: "ご高覧＝ご高覧、忌憚のない＝忌憚のない、賜ります＝賜ります、改善＝改善", zh: "ご高覧＝审阅（敬语），忌憚のない＝坦率，賜ります＝承蒙赐予，改善＝改进", ko: "ご高覧＝검토（존경어）, 忌憚のない＝기탄없는, 賜ります＝받다（겸양어）, 改善＝개선", vi: "ご高覧 = xem xét (kính ngữ), 忌憚のない = thẳng thắn, 賜ります = nhận được (khiêm nhường), 改善 = cải thiện", my: "ご高覧 = လေ့လာခြင်း (ဂုဏ်ပြု), 忌憚のない = ရိုးသား, 賜ります = ခံယူခြင်း (နှိမ့်ချ), 改善 = တိုးတက်ခြင်း", ne: "ご高覧 = हेर्नु (सम्मानसूचक), 忌憚のない = खुला/इमानदार, 賜ります = प्राप्त गर्नु (नम्र), 改善 = सुधार", ru: "ご高覧 = ознакомиться (почтительно), 忌憚のない = откровенный, 賜ります = получить (скромно), 改善 = улучшение", si: "ご高覧 = නැරඹීම (ගෞරවනීය), 忌憚のない = අවංක, 賜ります = ලැබීම (නිහතමානී), 改善 = වැඩිදියුණු කිරීම" },
        category: "kerja",
        difficulty: 5,
      },

      // ============================================
      // もんだい5 — Pemahaman Instruksi (5 soal)
      // ============================================
      {
        id: "n2_21",
        title: "もんだい5 — Soal 1",
        jp: "当該書類は、各部署の責任者が自署の上、今月末までに総務部へご提出ください。なお、提出の際は、電子ファイルと紙媒体の両方をご用意いただく必要がございます。",
        hint: { id: "Dokumen ini harus ditandatangani sendiri oleh kepala setiap departemen dan diserahkan ke bagian umum akhir bulan ini. Saat menyerahkan, perlu menyiapkan file elektronik dan salinan kertas.", en: "This document must be personally signed by the head of each department and submitted to the general affairs department by the end of this month. When submitting, both an electronic file and paper copy need to be prepared.", ja: "この書類は各部署の責任者が自署の上、今月末までに総務部へ提出してください。提出の際は、電子ファイルと紙媒体の両方をご用意ください。", zh: "这份文件请各部门负责人亲自签名，并于本月底前提交至总务部。提交时请准备电子文件和纸质文件两种。", ko: "이 서류는 각 부서 책임자가 자필 서명한 후 이번 달 말까지 총무부에 제출해 주세요. 제출 시 전자 파일과 종이 문서 두 가지를 준비해 주세요.", vi: "Tài liệu này cần được trưởng mỗi bộ phận đích thân ký tên và nộp cho phòng tổng vụ trước cuối tháng này. Khi nộp, cần chuẩn bị cả file điện tử và bản giấy.", my: "ဒီစာရွက်ကို ဌာနတစ်ခုစီရဲ့ တာဝန်ခံက ကိုယ်တိုင်လက်မှတ်ရေးပြီး ဒီလကုန်အထိ အထွေထွေရေးရာဌာနကို တင်ပြပါ။ တင်ပြတဲ့အခါ အီလက်ထရွန်နစ်ဖိုင်နဲ့ စာရွက်ကူးပွား နှစ်ခုစလုံးပြင်ဆင်ပါ။", ne: "यो कागजात प्रत्येक विभागका प्रमुखले आफैं हस्ताक्षर गरी यस महिनाको अन्त्यसम्म सामान्य प्रशासन विभागमा पेश गर्नुहोस्। पेश गर्दा, इलेक्ट्रोनिक फाइल र कागज प्रतिलिपि दुवै तयार गर्नुहोस्।", ru: "Этот документ должен быть лично подписан руководителем каждого отдела и подан в общий отдел до конца этого месяца. При подаче необходимо подготовить как электронный файл, так и бумажную копию.", si: "මෙම ලේඛනය එක් එක් අංශයේ ප්‍රධානියා විසින්ම අත්සන් කර මේ මාසේ අග වන විට පොදු කටයුතු අංශයට භාර දිය යුතුයි. භාර දෙන විට, විද්‍යුත් ගොනුවක් සහ කඩදාසි පිටපතක් යන දෙකම සූදානම් කරන්න." },
        choices: [
          "責任者の署名が必要で、期限は今月末だ",
          "署名は不要だ",
          "電子ファイルのみ提出すれば良い",
          "提出期限は来月だ",
        ],
        answer: 0,
        explanation:
          { id: "自署 = tanda tangan sendiri, 総務部 = bagian umum, 提出期限 = batas waktu penyerahan, 紙媒体 = salinan kertas", en: "自署 = personal signature, 総務部 = general affairs department, 提出期限 = submission deadline, 紙媒体 = paper copy", ja: "自署＝自署、総務部＝総務部、提出期限＝提出期限、紙媒体＝紙媒体", zh: "自署＝亲笔签名，総務部＝总务部，提出期限＝提交截止日，紙媒体＝纸质文件", ko: "自署＝자필 서명, 総務部＝총무부, 提出期限＝제출 기한, 紙媒体＝종이 문서", vi: "自署 = tự ký tên, 総務部 = phòng tổng vụ, 提出期限 = hạn nộp, 紙媒体 = bản giấy", my: "自署 = ကိုယ်တိုင်လက်မှတ်ရေးခြင်း, 総務部 = အထွေထွေရေးရာဌာန, 提出期限 = တင်ပြရမည့်သတ်မှတ်ရက်, 紙媒体 = စာရွက်ကူးပွား", ne: "自署 = आफ्नै हस्ताक्षर, 総務部 = सामान्य प्रशासन विभाग, 提出期限 = पेश गर्ने अन्तिम समय, 紙媒体 = कागज प्रतिलिपि", ru: "自署 = личная подпись, 総務部 = отдел общих дел, 提出期限 = срок подачи, 紙媒体 = бумажная копия", si: "自署 = පුද්ගලික අත්සන, 総務部 = පොදු කටයුතු අංශය, 提出期限 = ඉදිරිපත් කිරීමේ අවසන් දිනය, 紙媒体 = කඩදාසි පිටපත" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_22",
        title: "もんだい5 — Soal 2",
        jp: "メンテナンス作業のため、明日の午前0時から午前6時までの間、システムがご利用いただけません。あらかじめご了承の上、必要なデータのバックアップをお取りいただきますようお願い申し上げます。",
        hint: { id: "Karena pekerjaan pemeliharaan, sistem tidak dapat digunakan dari jam 12 malam sampai jam 6 pagi besok. Mohon pengertian dan lakukan backup data yang diperlukan.", en: "Due to maintenance work, the system will be unavailable from midnight to 6am tomorrow. Please understand and back up necessary data.", ja: "メンテナンス作業のため、本日深夜0時から明日朝6時まで、システムをご利用いただけません。ご了承の上、必要なデータのバックアップをお願いいたします。", zh: "因维护作业，今晚0点至明晨6点系统将无法使用。请谅解并对必要数据进行备份。", ko: "유지보수 작업으로 인해 오늘 밤 0시부터 내일 아침 6시까지 시스템을 이용하실 수 없습니다. 양해 부탁드리며 필요한 데이터는 백업해 주세요.", vi: "Do công tác bảo trì, hệ thống sẽ không thể sử dụng từ 0 giờ đêm nay đến 6 giờ sáng mai. Mong quý vị thông cảm và sao lưu dữ liệu cần thiết.", my: "ပြုပြင်ထိန်းသိမ်းမှုအလုပ်ကြောင့် ဒီနေ့ညသန်း ၀ နာရီကနေ မနက်ဖြန် ၆နာရီအထိ စနစ်ကို အသုံးပြုလို့မရပါ။ နားလည်ပေးပါ၊ လိုအပ်တဲ့ဒေတာများ ကူးယူသိမ်းဆည်းပါ။", ne: "मर्मत कार्यका कारण, आज मध्यरातदेखि भोलि बिहान ६ बजेसम्म प्रणाली प्रयोग गर्न सकिँदैन। बुझ्नुहोस् र आवश्यक डेटाको ब्याकअप गर्नुहोस्।", ru: "Из-за технического обслуживания система будет недоступна с полуночи до 6 утра завтра. Просим понимания и сделайте резервную копию необходимых данных.", si: "නඩත්තු වැඩ හේතුවෙන්, අද මධ්‍යම රාත්‍රියේ සිට හෙට උදේ 6 දක්වා පද්ධතිය භාවිත කළ නොහැක. කරුණාකර තේරුම් ගෙන අවශ්‍ය දත්ත උපස්ථ කරන්න." },
        choices: [
          "午前0時から6時までシステムが利用できる",
          "午前0時から6時までシステムが利用できない",
          "メンテナンスは不要だ",
          "データのバックアップは不要だ",
        ],
        answer: 1,
        explanation:
          { id: "メンテナンス = pemeliharaan, ご利用いただけません = tidak dapat digunakan, バックアップ = backup", en: "メンテナンス = maintenance, ご利用いただけません = cannot be used, バックアップ = backup", ja: "メンテナンス＝メンテナンス、ご利用いただけません＝ご利用いただけません、バックアップ＝バックアップ", zh: "メンテナンス＝维护，ご利用いただけません＝无法使用，バックアップ＝备份", ko: "メンテナンス＝유지보수, ご利用いただけません＝이용하실 수 없음, バックアップ＝백업", vi: "メンテナンス = bảo trì, ご利用いただけません = không thể sử dụng, バックアップ = sao lưu", my: "メンテナンス = ပြုပြင်ထိန်းသိမ်းမှု, ご利用いただけません = အသုံးပြုလို့မရ, バックアップ = ကူးယူသိမ်းဆည်းခြင်း", ne: "メンテナンス = मर्मत, ご利用いただけません = प्रयोग गर्न नसकिने, バックアップ = ब्याकअप", ru: "メンテナンス = техобслуживание, ご利用いただけません = недоступно, バックアップ = резервная копия", si: "メンテナンス = නඩත්තුව, ご利用いただけません = භාවිත කළ නොහැක, バックアップ = උපස්ථය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_23",
        title: "もんだい5 — Soal 3",
        jp: "本製品をご使用の際は、添付の取扱説明書をよくお読みいただき、安全上の注意事項を必ず守ってご使用ください。万一、異常が発生した場合は、直ちにご使用を中止し、カスタマーサポートまでご連絡ください。",
        hint: { id: "Saat menggunakan produk ini, bacalah buku petunjuk terlampir dengan seksama dan patuhi peringatan keselamatan. Jika terjadi gangguan, segera hentikan penggunaan dan hubungi layanan pelanggan.", en: "When using this product, carefully read the attached manual and follow the safety precautions. If a malfunction occurs, immediately stop use and contact customer support.", ja: "この製品をご使用の際は、添付の取扱説明書をよくお読みいただき、安全上の注意事項をお守りください。万一異常が発生した場合は、すぐに使用を中止し、カスタマーサポートにご連絡ください。", zh: "使用本产品时，请仔细阅读附带的说明书，遵守安全注意事项。万一发生异常，请立即停止使用并联系客服支持。", ko: "이 제품을 사용하실 때는 첨부된 취급설명서를 잘 읽으시고 안전상의 주의사항을 지켜주세요. 만일 이상이 발생하면 즉시 사용을 중지하고 고객지원센터에 연락해 주세요.", vi: "Khi sử dụng sản phẩm này, hãy đọc kỹ hướng dẫn sử dụng đính kèm và tuân thủ các lưu ý an toàn. Nếu có bất thường xảy ra, hãy ngừng sử dụng ngay và liên hệ bộ phận hỗ trợ khách hàng.", my: "ဒီထုတ်ကုန်ကို အသုံးပြုတဲ့အခါ ပူးတွဲပါ လမ်းညွှန်စာအုပ်ကို သေချာဖတ်ပြီး ဘေးကင်းရေးသတိပေးချက်များကို လိုက်နာပါ။ တစ်စုံတစ်ရာ ပုံမှန်မဟုတ်တာတွေ့ရင် ချက်ချင်းအသုံးပြုမှုရပ်ပြီး customer support ကို ဆက်သွယ်ပါ။", ne: "यो उत्पादन प्रयोग गर्दा, संलग्न नियमावली राम्ररी पढ्नुहोस् र सुरक्षा सावधानीहरू पालना गर्नुहोस्। कुनै असामान्यता भएमा, तुरुन्तै प्रयोग बन्द गरी ग्राहक सहायतालाई सम्पर्क गर्नुहोस्।", ru: "При использовании этого продукта внимательно прочитайте прилагаемую инструкцию и соблюдайте меры безопасности. При возникновении неисправности немедленно прекратите использование и обратитесь в службу поддержки клиентов.", si: "මෙම නිෂ්පාදනය භාවිත කරන විට, අමුණා ඇති උපදෙස් පොත හොඳින් කියවා ආරක්ෂක අවවාද පිළිපදින්න. යම් අසාමාන්‍යතාවක් ඇති වුවහොත්, වහාම භාවිතය නවත්වා පාරිභෝගික සහාය අමතන්න." },
        choices: [
          "取扱説明書を読まずに使用しても良い",
          "安全上の注意事項を守る必要がある",
          "異常が発生しても使用を続ける",
          "カスタマーサポートに連絡する必要はない",
        ],
        answer: 1,
        explanation:
          { id: "取扱説明書 = buku petunjuk, 安全上の注意事項 = peringatan keselamatan, 万一 = jika terjadi, カスタマーサポート = layanan pelanggan", en: "取扱説明書 = instruction manual, 安全上の注意事項 = safety precautions, 万一 = in the unlikely event, カスタマーサポート = customer support", ja: "取扱説明書＝取扱説明書、安全上の注意事項＝安全上の注意事項、万一＝万一、カスタマーサポート＝カスタマーサポート", zh: "取扱説明書＝说明书，安全上の注意事項＝安全注意事项，万一＝万一，カスタマーサポート＝客服支持", ko: "取扱説明書＝취급설명서, 安全上の注意事項＝안전상의 주의사항, 万一＝만일, カスタマーサポート＝고객지원", vi: "取扱説明書 = hướng dẫn sử dụng, 安全上の注意事項 = lưu ý an toàn, 万一 = trong trường hợp bất trắc, カスタマーサポート = hỗ trợ khách hàng", my: "取扱説明書 = လမ်းညွှန်စာအုပ်, 安全上の注意事項 = ဘေးကင်းရေးသတိပေးချက်, 万一 = တစ်စုံတစ်ရာဖြစ်လျှင်, カスタマーサポート = customer support", ne: "取扱説明書 = नियमावली, 安全上の注意事項 = सुरक्षा सावधानी, 万一 = अकस्मात, カスタマーサポート = ग्राहक सहायता", ru: "取扱説明書 = инструкция, 安全上の注意事項 = меры безопасности, 万一 = в случае чего, カスタマーサポート = служба поддержки", si: "取扱説明書 = උපදෙස් පොත, 安全上の注意事項 = ආරක්ෂක අවවාද, 万一 = හදිසියේ, カスタマーサポート = පාරිභෝගික සහාය" },
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n2_24",
        title: "もんだい5 — Soal 4",
        jp: "この研修に参加される方は、事前にeラーニングシステムにて基礎知識の学習を完了しておいてください。研修当日は、学習内容を確認した上で、実践的な演習を行います。",
        hint: { id: "Peserta pelatihan ini, harap selesaikan pembelajaran pengetahuan dasar melalui sistem e-learning sebelumnya. Pada hari pelatihan, setelah memeriksa materi, akan dilakukan latihan praktis.", en: "Participants of this training should complete basic knowledge learning via the e-learning system in advance. On the training day, after checking the material, hands-on practice will be conducted.", ja: "この研修の参加者は、事前にeラーニングシステムで基礎知識の学習を終わらせてください。研修当日は、内容を確認した上で、実践演習を行います。", zh: "本次培训的参与者请事先通过e-learning系统完成基础知识学习。培训当天，在确认内容后将进行实践演习。", ko: "이번 연수 참가자는 사전에 e러닝 시스템으로 기초 지식 학습을 마쳐주세요. 연수 당일에는 내용을 확인한 후 실습을 진행합니다.", vi: "Người tham gia khóa đào tạo này hãy hoàn thành việc học kiến thức cơ bản qua hệ thống e-learning trước. Vào ngày đào tạo, sau khi kiểm tra nội dung, sẽ tiến hành thực hành.", my: "ဒီသင်တန်းသို့ ပါဝင်သူများ ကြိုတင်၍ e-learning စနစ်ဖြင့် အခြေခံအသိပညာသင်ယူမှု ပြီးစီးအောင်လုပ်ပါ။ သင်တန်းနေ့မှာ အကြောင်းအရာစစ်ဆေးပြီးနောက် လက်တွေ့လေ့ကျင့်မှုပြုလုပ်ပါမယ်။", ne: "यस तालिमका सहभागीहरूले पहिले नै ई-लर्निङ प्रणालीमा आधारभूत ज्ञान सिकाइ पूरा गर्नुहोस्। तालिमको दिन, सामग्री जाँचेपछि व्यावहारिक अभ्यास गरिनेछ।", ru: "Участники этого тренинга должны заранее завершить изучение базовых знаний через систему электронного обучения. В день тренинга после проверки материала будет проведена практическая тренировка.", si: "මෙම පුහුණුවේ සහභාගිවන්නන් කලින් e-learning පද්ධතිය හරහා මූලික දැනුම ඉගෙනීම අවසන් කරන්න. පුහුණු දිනයේ, අන්තර්ගතය පරීක්ෂා කිරීමෙන් පසු ප්‍රායෝගික අභ්‍යාස පවත්වනු ලැබේ." },
        choices: [
          "事前学習が必要だ",
          "事前学習は不要だ",
          "研修当日は講義のみ行う",
          "eラーニングシステムは使わない",
        ],
        answer: 0,
        explanation:
          { id: "事前に = sebelumnya, eラーニング = e-learning, 基礎知識 = pengetahuan dasar, 演習 = latihan praktis", en: "事前に = in advance, eラーニング = e-learning, 基礎知識 = basic knowledge, 演習 = practice exercise", ja: "事前に＝事前に、eラーニング＝eラーニング、基礎知識＝基礎知識、演習＝演習", zh: "事前に＝事先，eラーニング＝网络学习，基礎知識＝基础知识，演習＝演习", ko: "事前に＝사전에, eラーニング＝이러닝, 基礎知識＝기초 지식, 演習＝실습", vi: "事前に = trước, eラーニング = học trực tuyến, 基礎知識 = kiến thức cơ bản, 演習 = thực hành", my: "事前に = ကြိုတင်၍, eラーニング = e-learning, 基礎知識 = အခြေခံအသိပညာ, 演習 = လက်တွေ့လေ့ကျင့်မှု", ne: "事前に = अगावै, eラーニング = ई-लर्निङ, 基礎知識 = आधारभूत ज्ञान, 演習 = व्यावहारिक अभ्यास", ru: "事前に = заранее, eラーニング = электронное обучение, 基礎知識 = базовые знания, 演習 = практическое упражнение", si: "事前に = කලින්, eラーニング = e-learning, 基礎知識 = මූලික දැනුම, 演習 = ප්‍රායෝගික අභ්‍යාසය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_25",
        title: "もんだい5 — Soal 5",
        jp: "このエレベーターは、11時から15時まで運休です。なお、運休時間中は、隣のビルにある非常用階段をご利用ください。ご不便をおかけしますが、ご理解のほどよろしくお願いいたします。",
        hint: { id: "Elevator ini tidak beroperasi dari jam 11 sampai 15. Selama waktu itu, gunakan tangga darurat di gedung sebelah. Mohon maaf atas ketidaknyamanannya dan terima kasih atas pengertiannya.", en: "This elevator is out of service from 11 to 15. During that time, use the emergency stairs in the next building. We apologize for the inconvenience and thank you for your understanding.", ja: "このエレベーターは11時から15時まで運休します。その間は、隣の建物の非常用階段をご利用ください。ご不便をおかけしますが、ご理解のほどよろしくお願いいたします。", zh: "这台电梯从11点到15点停止运行。此期间请使用隔壁大楼的紧急楼梯。给您带来不便，敬请谅解。", ko: "이 엘리베이터는 11시부터 15시까지 운행이 중단됩니다. 그동안은 옆 건물의 비상계단을 이용해 주세요. 불편을 드려 죄송하지만 양해 부탁드립니다.", vi: "Thang máy này ngừng hoạt động từ 11 giờ đến 15 giờ. Trong thời gian đó, vui lòng sử dụng cầu thang khẩn cấp ở tòa nhà bên cạnh. Xin lỗi vì sự bất tiện, mong quý vị thông cảm.", my: "ဒီဓာတ်လှေကားက ၁၁နာရီကနေ ၁၅နာရီအထိ ရပ်ထားပါတယ်။ အဲဒီအချိန်အတွင်း ဘေးအဆောက်အအုံရဲ့ အရေးပေါ်လှေကားကို သုံးပါ။ အနှောင့်အယှက်ဖြစ်စေမှာ တောင်းပန်ပါတယ်၊ နားလည်ပေးပါ။", ne: "यो लिफ्ट ११ बजेदेखि १५ बजेसम्म बन्द रहन्छ। त्यस बेला, छेउको भवनको आपत्कालीन सिँढी प्रयोग गर्नुहोस्। असुविधाको लागि माफी चाहन्छौं, बुझ्नुहोस्।", ru: "Этот лифт не работает с 11 до 15 часов. В это время пользуйтесь аварийной лестницей соседнего здания. Приносим извинения за неудобства и благодарим за понимание.", si: "මේ එලවේටරය 11 සිට 15 දක්වා ක්‍රියා විරහිතයි. ඒ කාලය තුළ, යාබද ගොඩනැගිල්ලේ හදිසි පඩිපෙළ භාවිත කරන්න. අපහසුතාවයට කණගාටුයි, තේරුම් ගැනීමට ස්තූතියි." },
        choices: [
          "11時から15時までエレベーターが使える",
          "11時から15時までエレベーターが使えない",
          "運休時間中は階段を使う必要がない",
          "隣のビルに行く必要はない",
        ],
        answer: 1,
        explanation:
          { id: "運休 = tidak beroperasi, 非常用階段 = tangga darurat, ご不便をおかけします = maaf atas ketidaknyamanan", en: "運休 = out of service, 非常用階段 = emergency stairs, ご不便をおかけします = sorry for the inconvenience", ja: "運休＝運休、非常用階段＝非常用階段、ご不便をおかけします＝ご不便をおかけします", zh: "運休＝停止运行，非常用階段＝紧急楼梯，ご不便をおかけします＝给您带来不便", ko: "運休＝운행 중단, 非常用階段＝비상계단, ご不便をおかけします＝불편을 드려 죄송합니다", vi: "運休 = ngừng hoạt động, 非常用階段 = cầu thang khẩn cấp, ご不便をおかけします = xin lỗi vì bất tiện", my: "運休 = ရပ်ထားခြင်း, 非常用階段 = အရေးပေါ်လှေကား, ご不便をおかけします = အနှောင့်အယှက်အတွက်တောင်းပန်ပါသည်", ne: "運休 = बन्द, 非常用階段 = आपत्कालीन सिँढी, ご不便をおかけします = असुविधाको लागि माफी", ru: "運休 = не работает, 非常用階段 = аварийная лестница, ご不便をおかけします = извините за неудобства", si: "運休 = ක්‍රියා විරහිත, 非常用階段 = හදිසි පඩිපෙළ, ご不便をおかけします = අපහසුතාවයට කණගාටුයි" },
        category: "transportasi",
        difficulty: 5,
      },
    ],
  },
  N1: {
    desc: "Soal listening JLPT N1 — setara penutur asli, topik akademik dan profesional",
    cats: ["もんだい1", "もんだい2", "もんだい3", "もんだい4", "もんだい5"],
    items: [
      // ============================================
      // もんだい1 — Pemahaman Informasi (5 soal)
      // ============================================
      {
        id: "n1_1",
        title: "もんだい1 — Soal 1",
        jp: "政府は、少子化対策として、育児休業制度の拡充を検討している。",
        hint: { id: "Pemerintah sedang mempertimbangkan perluasan sistem cuti mengasuh anak sebagai kebijakan mengatasi penurunan kelahiran.", en: "The government is considering expanding the childcare leave system as a policy to address the declining birthrate.", ja: "政府は少子化対策として、育児休業制度の拡充を検討しています。", zh: "政府正在考虑扩大育儿假制度，作为应对少子化的政策。", ko: "정부는 저출산 대책으로 육아휴직 제도 확충을 검토하고 있습니다.", vi: "Chính phủ đang xem xét mở rộng chế độ nghỉ chăm sóc con như một chính sách đối phó với tỷ lệ sinh giảm.", my: "အစိုးရက ကလေးမွေးဖွားနှုန်းကျဆင်းမှုကို ဖြေရှင်းဖို့ မူဝါဒတစ်ခုအနေနဲ့ ကလေးထိန်းခွင့်စနစ်ကို တိုးချဲ့ဖို့ စဉ်းစားနေပါတယ်။", ne: "सरकारले कम जन्मदर सम्बोधन गर्ने नीतिको रूपमा बालबालिका हेरचाह बिदा प्रणाली विस्तार गर्ने विचार गरिरहेको छ।", ru: "Правительство рассматривает расширение системы отпуска по уходу за ребёнком как меру для решения проблемы снижения рождаемости.", si: "රජය දරු ප්‍රසූතිය අඩුවීමට විසඳුමක් ලෙස දරු රැකවරණ නිවාඩු ක්‍රමය පුළුල් කිරීම සලකා බලමින් සිටී." },
        choices: [
          "少子化対策として、育児休業制度が拡充された",
          "少子化対策について、育児休業制度の拡充が検討されている",
          "少子化が進んでいるため、育児休業制度が廃止された",
          "育児休業制度は、すでに十分に整っている",
        ],
        answer: 1,
        explanation:
          { id: "検討している = sedang mempertimbangkan, 拡充 = perluasan, 少子化 = penurunan kelahiran", en: "検討している = considering, 拡充 = expansion, 少子化 = declining birthrate", ja: "検討している＝検討している、拡充＝拡充、少子化＝少子化", zh: "検討している＝正在考虑，拡充＝扩大，少子化＝少子化", ko: "検討している＝검토 중, 拡充＝확충, 少子化＝저출산", vi: "検討している = đang xem xét, 拡充 = mở rộng, 少子化 = tỷ lệ sinh giảm", my: "検討している = စဉ်းစားနေခြင်း, 拡充 = တိုးချဲ့ခြင်း, 少子化 = ကလေးမွေးဖွားနှုန်းကျဆင်းခြင်း", ne: "検討している = विचार गर्दै, 拡充 = विस्तार, 少子化 = कम जन्मदर", ru: "検討している = рассматривает, 拡充 = расширение, 少子化 = снижение рождаемости", si: "検討している = සලකා බලමින්, 拡充 = පුළුල් කිරීම, 少子化 = දරු ප්‍රසූතිය අඩුවීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_2",
        title: "もんだい1 — Soal 2",
        jp: "当社は、来年度より、従業員の働き方改革を推進するために、フレックスタイム制度を導入する予定である。",
        hint: { id: "Perusahaan kami berencana memperkenalkan sistem jam kerja fleksibel mulai tahun depan untuk mendorong reformasi cara kerja karyawan.", en: "Our company plans to introduce a flexible working hours system starting next fiscal year to promote work style reform for employees.", ja: "当社は来年度より、社員の働き方改革を推進するため、フレックスタイム制度を導入する予定です。", zh: "本公司计划从下一财年起引入弹性工作时间制度，以推动员工工作方式改革。", ko: "당사는 내년도부터 직원의 근무 방식 개혁을 추진하기 위해 유연근무제를 도입할 예정입니다.", vi: "Công ty chúng tôi dự định giới thiệu chế độ giờ làm việc linh hoạt từ năm tài chính sau để thúc đẩy cải cách phương thức làm việc của nhân viên.", my: "ကျွန်ုပ်တို့ကုမ္ပဏီက နောက်ဘဏ္ဍာရေးနှစ်ကနေ ဝန်ထမ်းများရဲ့ အလုပ်ပုံစံပြုပြင်ပြောင်းလဲရေးကို မြှင့်တင်ဖို့ လိုက်လျောညီထွေအလုပ်ချိန်စနစ်ကို စတင်အသုံးပြုဖို့ စီစဉ်ထားပါတယ်။", ne: "हाम्रो कम्पनीले अर्को आर्थिक वर्षदेखि, कर्मचारीको कार्य शैली सुधार प्रवर्द्धन गर्न लचिलो कार्य समय प्रणाली सुरु गर्ने योजना बनाएको छ।", ru: "Наша компания планирует ввести гибкий график работы со следующего финансового года для продвижения реформы стиля работы сотрудников.", si: "අපගේ සමාගම ලබන මූල්‍ය වර්ෂයේ සිට, සේවකයන්ගේ කාර්ය රටාව ප්‍රතිසංස්කරණය ප්‍රවර්ධනය කිරීම සඳහා නම්‍යශීලී වැඩ වේලා ක්‍රමය හඳුන්වා දීමට සැලසුම් කර ඇත." },
        choices: [
          "来年度からフレックスタイム制度が導入される",
          "今年度から働き方改革が始まる",
          "従業員の働き方改革は中止になった",
          "フレックスタイム制度は既に導入されている",
        ],
        answer: 0,
        explanation:
          { id: "来年度より = mulai tahun depan, 導入する予定 = berencana memperkenalkan, 推進 = mendorong", en: "来年度より = starting next fiscal year, 導入する予定 = plan to introduce, 推進 = to promote", ja: "来年度より＝来年度より、導入する予定＝導入する予定、推進＝推進", zh: "来年度より＝从下一财年起，導入する予定＝计划引入，推進＝推动", ko: "来年度より＝내년도부터, 導入する予定＝도입할 예정, 推進＝추진", vi: "来年度より = từ năm tài chính sau, 導入する予定 = dự định giới thiệu, 推進 = thúc đẩy", my: "来年度より = နောက်ဘဏ္ဍာရေးနှစ်ကနေ, 導入する予定 = စတင်အသုံးပြုဖို့စီစဉ်ထားခြင်း, 推進 = မြှင့်တင်ခြင်း", ne: "来年度より = अर्को आर्थिक वर्षदेखि, 導入する予定 = सुरु गर्ने योजना, 推進 = प्रवर्द्धन", ru: "来年度より = со следующего финансового года, 導入する予定 = планируют ввести, 推進 = продвижение", si: "来年度より = ලබන මූල්‍ය වර්ෂයේ සිට, 導入する予定 = හඳුන්වා දීමට සැලසුම්, 推進 = ප්‍රවර්ධනය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_3",
        title: "もんだい1 — Soal 3",
        jp: "最近の調査によると、若者の投票率が前回の選挙と比較して、約5パーセントポイント上昇したことが明らかになった。",
        hint: { id: "Berdasarkan survei terbaru, tingkat partisipasi pemilih pemuda meningkat sekitar 5 poin persentase dibandingkan pemilu sebelumnya.", en: "According to a recent survey, youth voter turnout increased by about 5 percentage points compared to the previous election.", ja: "最近の調査によると、若者の投票率は前回の選挙に比べて約5ポイント上昇しました。", zh: "根据最近的调查，年轻人的投票率比上次选举提高了约5个百分点。", ko: "최근 조사에 따르면 젊은층 투표율이 지난 선거보다 약 5포인트 상승했습니다.", vi: "Theo khảo sát gần đây, tỷ lệ cử tri trẻ đi bỏ phiếu tăng khoảng 5 điểm phần trăm so với cuộc bầu cử trước.", my: "မကြာသေးမီက စစ်တမ်းအရ လူငယ်ရွေးကောက်ပွဲဆန္ဒမဲပေးနှုန်းက ပြီးခဲ့တဲ့ရွေးကောက်ပွဲနဲ့ယှဉ်ရင် ၅ရာခိုင်နှုန်းခန့် တိုးလာခဲ့ပါတယ်။", ne: "हालैको सर्वेक्षणअनुसार, युवा मतदाता उपस्थिति दर अघिल्लो निर्वाचनको तुलनामा लगभग ५ प्रतिशत बिन्दु बढेको छ।", ru: "Согласно недавнему опросу, явка молодых избирателей выросла примерно на 5 процентных пунктов по сравнению с предыдущими выборами.", si: "මෑත සමීක්ෂණයකට අනුව, තරුණ ඡන්දදායක සහභාගිත්වය පෙර මැතිවරණයට සාපේක්ෂව ආසන්න වශයෙන් ප්‍රතිශත ලකුණු 5කින් ඉහළ ගියේය." },
        choices: [
          "若者の投票率は前回より約5%減少した",
          "若者の投票率は前回より約5%上昇した",
          "若者の投票率は前回と変わらなかった",
          "若者の投票率については調査されていない",
        ],
        answer: 1,
        explanation:
          { id: "投票率 = tingkat partisipasi pemilih, 上昇 = meningkat, 約5% = sekitar 5%", en: "投票率 = voter turnout, 上昇 = rise, 約5% = about 5%", ja: "投票率＝投票率、上昇＝上昇、約5%＝約5%", zh: "投票率＝投票率，上昇＝上升，約5%＝约5%", ko: "投票率＝투표율, 上昇＝상승, 約5%＝약 5%", vi: "投票率 = tỷ lệ đi bầu, 上昇 = tăng, 約5% = khoảng 5%", my: "投票率 = ဆန္ဒမဲပေးနှုန်း, 上昇 = တက်လာခြင်း, 約5% = ၅%ခန့်", ne: "投票率 = मतदाता उपस्थिति दर, 上昇 = वृद्धि, 約5% = लगभग ५%", ru: "投票率 = явка избирателей, 上昇 = рост, 約5% = около 5%", si: "投票率 = ඡන්ද දායක අනුපාතය, 上昇 = ඉහළ යාම, 約5% = 5%ක් පමණ" },
        category: "transportasi",
        difficulty: 5,
      },
      {
        id: "n1_4",
        title: "もんだい1 — Soal 4",
        jp: "世界的なインフレーションの影響により、原材料費が高騰している。このままコストが上昇し続ければ、製品価格の見直しを余儀なくされるだろう。",
        hint: { id: "Akibat inflasi global, biaya bahan baku melonjak. Jika biaya terus meningkat, akan terpaksa meninjau ulang harga produk.", en: "Due to global inflation, raw material costs have soared. If costs keep rising, product prices will inevitably need to be reviewed.", ja: "世界的なインフレーションにより、原材料費が高騰しています。コストが上昇し続ければ、製品価格の見直しを余儀なくされるでしょう。", zh: "由于全球通胀，原材料成本飙升。如果成本持续上涨，将不得不重新审视产品价格。", ko: "세계적인 인플레이션으로 원자재 비용이 급등하고 있습니다. 비용이 계속 상승하면 제품 가격 재검토가 불가피할 것입니다.", vi: "Do lạm phát toàn cầu, chi phí nguyên vật liệu tăng vọt. Nếu chi phí tiếp tục tăng, sẽ phải xem xét lại giá sản phẩm.", my: "ကမ္ဘာလုံးဆိုင်ရာ ငွေကြေးဖောင်းပွမှုကြောင့် ကုန်ကြမ်းစျေးနှုန်း မြင့်တက်နေပါတယ်။ ကုန်ကျစရိတ် ဆက်တိုက်တက်လာရင် ထုတ်ကုန်စျေးနှုန်းကို ပြန်စဉ်းစားရန် မလွှဲမရှောင်သာဖြစ်လာပါလိမ့်မယ်။", ne: "विश्वव्यापी मुद्रास्फीतिका कारण, कच्चा पदार्थको लागत बढेको छ। लागत बढ्दै गयो भने, उत्पादन मूल्य पुनरावलोकन गर्न बाध्य हुनेछ।", ru: "Из-за глобальной инфляции стоимость сырья взлетела. Если расходы продолжат расти, придётся пересмотреть цены на продукцию.", si: "ගෝලීය උද්ධමනය හේතුවෙන්, අමුද්‍රව්‍ය පිරිවැය ඉහළ ගොස් ඇත. පිරිවැය ඉහළ යනවා නම්, නිෂ්පාදන මිල නැවත සලකා බැලීමට බල කෙරෙනු ඇත." },
        choices: [
          "原材料費の高騰により、製品価格を据え置く",
          "インフレーションの影響で、製品価格の見直しを検討する",
          "原材料費が下がったため、製品価格を引き下げる",
          "コスト上昇は製品価格に影響しない",
        ],
        answer: 1,
        explanation:
          { id: "インフレーション = inflasi, 高騰 = melonjak, 余儀なくされる = terpaksa", en: "インフレーション = inflation, 高騰 = soaring, 余儀なくされる = to be forced to", ja: "インフレーション＝インフレーション、高騰＝高騰、余儀なくされる＝余儀なくされる", zh: "インフレーション＝通货膨胀，高騰＝飙升，余儀なくされる＝被迫", ko: "インフレーション＝인플레이션, 高騰＝급등, 余儀なくされる＝불가피함", vi: "インフレーション = lạm phát, 高騰 = tăng vọt, 余儀なくされる = bị buộc phải", my: "インフレーション = ငွေကြေးဖောင်းပွမှု, 高騰 = မြင့်တက်ခြင်း, 余儀なくされる = မလွှဲမရှောင်သာဖြစ်ခြင်း", ne: "インフレーション = मुद्रास्फीति, 高騰 = तीव्र वृद्धि, 余儀なくされる = बाध्य हुनु", ru: "インフレーション = инфляция, 高騰 = резкий рост, 余儀なくされる = быть вынужденным", si: "インフレーション = උද්ධමනය, 高騰 = ඉහළ යාම, 余儀なくされる = බල කිරීමට ලක් වීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_5",
        title: "もんだい1 — Soal 5",
        jp: "今月から施行された新しい法律では、企業は従業員の残業時間を月45時間以内に制限することが義務付けられている。",
        hint: { id: "Dalam undang-undang baru yang mulai berlaku bulan ini, perusahaan diwajibkan membatasi jam lembur karyawan hingga 45 jam per bulan.", en: "Under the new law that took effect this month, companies are required to limit employees' overtime to 45 hours per month.", ja: "今月施行された新しい法律では、企業は社員の残業時間を月45時間までに制限することが義務付けられています。", zh: "根据本月生效的新法律，企业被要求将员工加班时间限制在每月45小时以内。", ko: "이번 달 시행된 새 법률에서는 기업이 직원의 초과근무 시간을 월 45시간까지 제한하도록 의무화되어 있습니다.", vi: "Theo luật mới có hiệu lực từ tháng này, các công ty được yêu cầu giới hạn giờ làm thêm của nhân viên ở mức 45 giờ mỗi tháng.", my: "ဒီလမှစတင်အာဏာတည်တဲ့ ဥပဒေအသစ်အရ ကုမ္ပဏီများသည် ဝန်ထမ်းများရဲ့ အချိန်ပိုအလုပ်ချိန်ကို လစဉ် ၄၅နာရီအထိ ကန့်သတ်ရန် တာဝန်ရှိပါတယ်။", ne: "यस महिनादेखि लागू भएको नयाँ कानूनमा, कम्पनीहरूले कर्मचारीको ओभरटाइम घण्टा महिनाको ४५ घण्टासम्म सीमित गर्न बाध्यकारी छ।", ru: "Согласно новому закону, вступившему в силу в этом месяце, компании обязаны ограничивать сверхурочные часы сотрудников до 45 часов в месяц.", si: "මේ මාසේ බලාත්මක වූ නව නීතියට අනුව, සමාගම් සේවකයන්ගේ අතිකාල පැය මසකට 45ක් දක්වා සීමා කිරීමට බැඳී සිටී." },
        choices: [
          "残業時間は月45時間までに制限されている",
          "残業時間に制限はない",
          "残業時間は月60時間まで可能だ",
          "新しい法律はまだ施行されていない",
        ],
        answer: 0,
        explanation:
          { id: "施行された = mulai berlaku, 義務付けられている = diwajibkan, 制限 = membatasi", en: "施行された = came into effect, 義務付けられている = is required, 制限 = to limit", ja: "施行された＝施行された、義務付けられている＝義務付けられている、制限＝制限", zh: "施行された＝已生效，義務付けられている＝被要求，制限＝限制", ko: "施行された＝시행되었다, 義務付けられている＝의무화되어 있다, 制限＝제한", vi: "施行された = có hiệu lực, 義務付けられている = được yêu cầu, 制限 = giới hạn", my: "施行された = အာဏာတည်ခြင်း, 義務付けられている = တာဝန်ရှိခြင်း, 制限 = ကန့်သတ်ခြင်း", ne: "施行された = लागू भएको, 義務付けられている = बाध्यकारी, 制限 = सीमित", ru: "施行された = вступил в силу, 義務付けられている = обязаны, 制限 = ограничение", si: "施行された = බලාත්මක වූ, 義務付けられている = බැඳී සිටී, 制限 = සීමා කිරීම" },
        category: "kerja",
        difficulty: 5,
      },

      // ============================================
      // もんだい2 — Pemahaman Poin Penting (5 soal)
      // ============================================
      {
        id: "n1_6",
        title: "もんだい2 — Soal 1",
        jp: "当該プロジェクトの進捗状況について、来週の月曜日に中間報告を行う予定です。ただし、現時点では、予算の執行状況にやや遅れが生じているため、報告書の作成には慎重を期す必要があります。",
        hint: { id: "Mengenai kemajuan proyek tersebut, kami berencana melakukan laporan tengah pada hari Senin depan. Namun, saat ini ada sedikit keterlambatan dalam pelaksanaan anggaran, sehingga diperlukan kehati-hatian dalam pembuatan laporan.", en: "Regarding the progress of the project, we plan to give an interim report next Monday. However, there is currently a slight delay in budget execution, so care is needed in preparing the report.", ja: "プロジェクトの進捗状況について、来週の月曜日に中間報告を行う予定です。でも、現在予算執行に若干の遅れが出ているため、報告書の作成には慎重を期す必要があります。", zh: "关于该项目的进展情况，我们计划下周一进行中期报告。但目前预算执行有些延迟，因此报告的编制需要谨慎。", ko: "프로젝트 진행 상황에 대해 다음 주 월요일에 중간 보고를 할 예정입니다. 하지만 현재 예산 집행에 다소 지연이 있어 보고서 작성에 신중을 기할 필요가 있습니다.", vi: "Về tiến độ dự án, chúng tôi dự định báo cáo giữa kỳ vào thứ Hai tuần sau. Tuy nhiên, hiện tại việc thực hiện ngân sách có chút chậm trễ, nên cần thận trọng khi lập báo cáo.", my: "ပရောဂျက်တိုးတက်မှုအခြေအနေနဲ့ပတ်သက်ပြီး လာမည့်တနင်္လာနေ့မှာ အလယ်ကာလအစီရင်ခံစာ ပြုလုပ်ဖို့ စီစဉ်ထားပါတယ်။ ဒါပေမယ့် အခုလက်ရှိ ဘတ်ဂျက်အကောင်အထည်ဖော်မှုမှာ အနည်းငယ် နှောင့်နှေးနေလို့ အစီရင်ခံစာရေးသားရာမှာ သတိထားရန် လိုပါတယ်။", ne: "परियोजनाको प्रगति स्थितिको बारेमा, अर्को सोमबार मध्यावधि रिपोर्ट गर्ने योजना छ। तर, हाल बजेट कार्यान्वयनमा केही ढिलाइ भएकोले रिपोर्ट तयार गर्दा सावधानी आवश्यक छ।", ru: "По поводу хода проекта, мы планируем сделать промежуточный отчёт в следующий понедельник. Однако сейчас наблюдается небольшая задержка в исполнении бюджета, поэтому при подготовке отчёта нужна осторожность.", si: "ව්‍යාපෘතියේ ප්‍රගතිය සම්බන්ධව, ලබන සඳුදා අතරමැදි වාර්තාවක් ලබා දීමට සැලසුම් කර ඇත. ඒත් දැනට අයවැය ක්‍රියාත්මක කිරීමේ සුළු ප්‍රමාදයක් ඇති නිසා, වාර්තාව සකස් කිරීමේදී ප්‍රවේශම් විය යුතුය." },
        choices: [
          "プロジェクトは予定通り進んでいる",
          "中間報告は来週の月曜日に行う",
          "予算の執行状況に問題はない",
          "報告書の作成は急ぐ必要がある",
        ],
        answer: 1,
        explanation:
          { id: "進捗状況 = kemajuan, 中間報告 = laporan tengah, 慎重を期す = hati-hati", en: "進捗状況 = progress status, 中間報告 = interim report, 慎重を期す = to exercise caution", ja: "進捗状況＝進捗状況、中間報告＝中間報告、慎重を期す＝慎重を期す", zh: "進捗状況＝进展情况，中間報告＝中期报告，慎重を期す＝谨慎行事", ko: "進捗状況＝진행 상황, 中間報告＝중간 보고, 慎重を期す＝신중을 기하다", vi: "進捗状況 = tình trạng tiến độ, 中間報告 = báo cáo giữa kỳ, 慎重を期す = thận trọng", my: "進捗状況 = တိုးတက်မှုအခြေအနေ, 中間報告 = အလယ်ကာလအစီရင်ခံစာ, 慎重を期す = သတိထားခြင်း", ne: "進捗状況 = प्रगति स्थिति, 中間報告 = मध्यावधि रिपोर्ट, 慎重を期す = सावधानी अपनाउनु", ru: "進捗状況 = ход выполнения, 中間報告 = промежуточный отчёт, 慎重を期す = проявлять осторожность", si: "進捗状況 = ප්‍රගති තත්ත්වය, 中間報告 = අතරමැදි වාර්තාව, 慎重を期す = ප්‍රවේශම් වීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_7",
        title: "もんだい2 — Soal 2",
        jp: "このたび、長年にわたり当社にご貢献いただいた山田部長が、来月末をもって退職されることになりました。つきましては、今月25日に送別会を開催いたしますので、ぜひご参加ください。",
        hint: { id: "Kali ini, Bapak Yamada yang telah berkontribusi lama di perusahaan kami akan pensiun akhir bulan depan. Oleh karena itu, akan diadakan acara perpisahan pada tanggal 25 bulan ini, mohon hadir.", en: "This time, Mr. Yamada, who has contributed to our company for a long time, will retire at the end of next month. Therefore, a farewell party will be held on the 25th of this month, please attend.", ja: "このたび、長年当社に貢献してくださった山田さんが来月末で退職されます。つきましては、今月25日に送別会を開催いたしますので、ご出席ください。", zh: "这次，长期为本公司做出贡献的山田先生将于下月底退休。为此，本月25日将举办欢送会，敬请出席。", ko: "이번에 오랫동안 당사에 공헌해 주신 야마다 씨가 다음 달 말로 퇴직하십니다. 이에 이번 달 25일에 송별회를 개최하니 참석 부탁드립니다.", vi: "Lần này, ông Yamada, người đã cống hiến lâu năm cho công ty chúng tôi, sẽ nghỉ hưu vào cuối tháng sau. Vì vậy, chúng tôi sẽ tổ chức tiệc chia tay vào ngày 25 tháng này, mong quý vị tham dự.", my: "ဒီတစ်ခါ ကျွန်ုပ်တို့ကုမ္ပဏီမှာ ကြာရှည်စွာ ပံ့ပိုးခဲ့တဲ့ ယမာဒစံ နောက်လကုန်မှာ အငြိမ်းစားယူတော့မှာပါ။ ဒါကြောင့် ဒီလ ၂၅ရက်နေ့မှာ နှုတ်ဆက်ပွဲ ကျင်းပမှာဖြစ်လို့ တက်ရောက်ပေးပါ။", ne: "यसपटक, हाम्रो कम्पनीमा लामो समयदेखि योगदान दिनुभएका यामादाजी अर्को महिनाको अन्त्यमा अवकाश लिनुहुनेछ। त्यसैले, यस महिनाको २५ तारेखमा बिदाइ पार्टी आयोजना गरिनेछ, उपस्थित हुनुहोस्।", ru: "На этот раз господин Ямада, который долгое время вносил вклад в нашу компанию, выйдет на пенсию в конце следующего месяца. В связи с этим 25 числа этого месяца состоится прощальная вечеринка, просим присутствовать.", si: "මෙවර, අපගේ සමාගමට වසර ගණනාවක් දායක වූ යමදා මහතා ලබන මාසේ අග විශ්‍රාම යනවා. එබැවින්, මේ මාසේ 25 වෙනිදා සමුගැනීමේ පාටියක් පවත්වන අතර, කරුණාකර සහභාගී වන්න." },
        choices: [
          "山田部長は来月から異動する",
          "山田部長の送別会は今月25日だ",
          "山田部長は今月末で退職する",
          "送別会は来月開催される",
        ],
        answer: 1,
        explanation:
          { id: "退職 = pensiun, 送別会 = acara perpisahan, 開催 = diadakan", en: "退職 = retirement, 送別会 = farewell party, 開催 = to hold/host", ja: "退職＝退職、送別会＝送別会、開催＝開催", zh: "退職＝退休，送別会＝欢送会，開催＝举办", ko: "退職＝퇴직, 送別会＝송별회, 開催＝개최", vi: "退職 = nghỉ hưu, 送別会 = tiệc chia tay, 開催 = tổ chức", my: "退職 = အငြိမ်းစားယူခြင်း, 送別会 = နှုတ်ဆက်ပွဲ, 開催 = ကျင်းပခြင်း", ne: "退職 = अवकाश, 送別会 = बिदाइ पार्टी, 開催 = आयोजना", ru: "退職 = выход на пенсию, 送別会 = прощальная вечеринка, 開催 = проведение", si: "退職 = විශ්‍රාම යාම, 送別会 = සමුගැනීමේ පාටිය, 開催 = පැවැත්වීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_8",
        title: "もんだい2 — Soal 3",
        jp: "気象庁の発表によると、明日から明後日にかけて、関東地方では非常に激しい雨が予想されており、河川の増水や土砂災害に警戒が必要です。",
        hint: { id: "Menurut pengumuman BMKG, dari besok sampai lusa, diperkirakan hujan sangat deras di wilayah Kanto, dan kewaspadaan diperlukan terhadap banjir sungai dan bencana tanah longsor.", en: "According to the Meteorological Agency's announcement, very heavy rain is expected in the Kanto region from tomorrow through the day after, and caution is needed against river flooding and landslide disasters.", ja: "気象庁の発表によると、明日から明後日にかけて関東地方で非常に激しい雨が予想されており、河川の氾濫や土砂災害への警戒が必要です。", zh: "根据气象厅的发布，从明天到后天，关东地区预计有非常强烈的降雨，需要警惕河流泛滥和土砂灾害。", ko: "기상청 발표에 따르면 내일부터 모레까지 간토 지방에 매우 격렬한 비가 예상되어 하천 범람과 토사재해에 대한 경계가 필요합니다.", vi: "Theo thông báo của Cơ quan Khí tượng, từ ngày mai đến ngày kia, vùng Kanto sẽ có mưa rất lớn, cần cảnh giác với lũ sông và thiên tai sạt lở đất.", my: "မိုးလေဝသကြီးကြပ်ရေးဌာနရဲ့ ကြေညာချက်အရ မနက်ဖြန်ကနေ တစ်ရက်ကြာအထိ Kanto ဒေသမှာ အလွန်ပြင်းထန်တဲ့ မိုးရွာမယ်လို့ ခန့်မှန်းထားပြီး၊ မြစ်ရေလျှံခြင်းနဲ့ မြေပြိုမှုဘေးအန္တရာယ်ကို သတိထားရန် လိုအပ်ပါတယ်။", ne: "मौसम विज्ञान विभागको घोषणाअनुसार, भोलिदेखि पर्सिसम्म कान्तो क्षेत्रमा धेरै तीव्र वर्षा हुने अनुमान गरिएको छ, नदीको बाढी र पहिरो प्रकोपप्रति सतर्कता आवश्यक छ।", ru: "По данным метеорологического агентства, с завтрашнего дня до послезавтра в регионе Канто ожидается очень сильный дождь, необходима осторожность в отношении наводнений рек и оползневых бедствий.", si: "කාලගුණ විද්‍යා දෙපාර්තමේන්තුවේ නිවේදනයට අනුව, හෙට සිට අනිද්දා දක්වා කන්තෝ කලාපයේ අතිශය තදබල වර්ෂාවක් අපේක්ෂා කෙරෙන අතර, ගංගා ගං වතුර සහ නාය යාම් ආපදාවලට ප්‍රවේශම් වීම අවශ්‍යයි." },
        choices: [
          "明日から明後日にかけて雨が予想される",
          "関東地方では雪が降る",
          "河川の増水の心配はない",
          "土砂災害の危険性は低い",
        ],
        answer: 0,
        explanation:
          { id: "気象庁 = BMKG, 激しい雨 = hujan deras, 警戒 = kewaspadaan", en: "気象庁 = Meteorological Agency, 激しい雨 = heavy rain, 警戒 = vigilance/caution", ja: "気象庁＝気象庁、激しい雨＝激しい雨、警戒＝警戒", zh: "気象庁＝气象厅，激しい雨＝暴雨，警戒＝警惕", ko: "気象庁＝기상청, 激しい雨＝격렬한 비, 警戒＝경계", vi: "気象庁 = Cơ quan Khí tượng, 激しい雨 = mưa lớn, 警戒 = cảnh giác", my: "気象庁 = မိုးလေဝသကြီးကြပ်ရေးဌာန, 激しい雨 = ပြင်းထန်တဲ့မိုး, 警戒 = သတိထားခြင်း", ne: "気象庁 = मौसम विज्ञान विभाग, 激しい雨 = तीव्र वर्षा, 警戒 = सतर्कता", ru: "気象庁 = метеослужба, 激しい雨 = сильный дождь, 警戒 = настороженность", si: "気象庁 = කාලගුණ විද්‍යා දෙපාර්තමේන්තුව, 激しい雨 = තදබල වර්ෂාව, 警戒 = ප්‍රවේශම්කම" },
        category: "transportasi",
        difficulty: 5,
      },
      {
        id: "n1_9",
        title: "もんだい2 — Soal 4",
        jp: "今期の売上高は、前期比で約3%増加いたしました。これは、主力商品の販売促進キャンペーンが功を奏したことによるものと考えられます。",
        hint: { id: "Pendapatan periode ini meningkat sekitar 3% dibandingkan periode sebelumnya. Ini dianggap karena kampanye promosi produk utama berhasil.", en: "Revenue this period increased about 3% compared to the previous period. This is considered due to the success of the main product's promotional campaign.", ja: "今期の売上高は前期比約3%増加しました。これは主力製品のプロモーションキャンペーンが功を奏したためと考えられます。", zh: "本期营收比上期增长约3%。这被认为是主力产品的促销活动奏效所致。", ko: "이번 분기 매출은 전기 대비 약 3% 증가했습니다. 이는 주력 제품의 프로모션 캠페인이 주효했기 때문으로 보입니다.", vi: "Doanh thu kỳ này tăng khoảng 3% so với kỳ trước. Điều này được cho là do chiến dịch khuyến mãi sản phẩm chủ lực đã phát huy hiệu quả.", my: "ဒီကာလ ဝင်ငွေက ပြီးခဲ့တဲ့ကာလနဲ့ယှဉ်ရင် ၃%ခန့် တိုးလာခဲ့ပါတယ်။ ဒါက အဓိကထုတ်ကုန်ရဲ့ ပရိုမိုးရှင်းလှုပ်ရှားမှု အောင်မြင်ခဲ့လို့ဖြစ်တယ်လို့ ယူဆပါတယ်။", ne: "यस अवधिको आम्दानी अघिल्लो अवधिको तुलनामा लगभग ३% बढेको छ। यो मुख्य उत्पादनको प्रवर्द्धन अभियान सफल भएकोले भएको मानिन्छ।", ru: "Выручка за этот период выросла примерно на 3% по сравнению с предыдущим периодом. Считается, что это связано с успехом промо-кампании основного продукта.", si: "මෙම කාලසීමාවේ ආදායම පෙර කාලයට සාපේක්ෂව 3%කින් වැඩි විය. මෙයට හේතුව ප්‍රධාන නිෂ්පාදනයේ ප්‍රවර්ධන ව්‍යාපාරය සාර්ථක වීම යැයි සැලකේ." },
        choices: [
          "売上高は前期より減少した",
          "売上高は前期より約3%増加した",
          "主力商品の販売は不振だった",
          "キャンペーンは失敗した",
        ],
        answer: 1,
        explanation:
          { id: "売上高 = pendapatan, 前期比 = dibandingkan periode sebelumnya, 功を奏した = berhasil", en: "売上高 = revenue, 前期比 = compared to previous period, 功を奏した = was successful", ja: "売上高＝売上高、前期比＝前期比、功を奏した＝功を奏した", zh: "売上高＝营收，前期比＝比上期，功を奏した＝奏效", ko: "売上高＝매출액, 前期比＝전기 대비, 功を奏した＝주효했다", vi: "売上高 = doanh thu, 前期比 = so với kỳ trước, 功を奏した = đã phát huy hiệu quả", my: "売上高 = ဝင်ငွေ, 前期比 = ယခင်ကာလနှင့်ယှဉ်, 功を奏した = အောင်မြင်ခြင်း", ne: "売上高 = आम्दानी, 前期比 = अघिल्लो अवधिको तुलनामा, 功を奏した = सफल भएको", ru: "売上高 = выручка, 前期比 = по сравнению с прошлым периодом, 功を奏した = сработало успешно", si: "売上高 = ආදායම, 前期比 = පෙර කාලයට සාපේක්ෂව, 功を奏した = සාර්ථක විය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_10",
        title: "もんだい2 — Soal 5",
        jp: "今回の学会では、AI技術の倫理的課題についてのパネルディスカッションが開催され、多くの研究者が参加して活発な議論が交わされた。",
        hint: { id: "Pada konferensi kali ini, diadakan diskusi panel tentang isu etika teknologi AI, dan banyak peneliti berpartisipasi dalam diskusi yang aktif.", en: "At this conference, a panel discussion on AI technology ethics issues was held, and many researchers actively participated in the discussion.", ja: "今回の会議では、AI技術の倫理的課題についてパネルディスカッションが行われ、多くの研究者が活発な議論に参加しました。", zh: "本次会议就AI技术伦理问题举行了小组讨论，许多研究人员参与了活跃的讨论。", ko: "이번 회의에서는 AI 기술의 윤리적 과제에 대해 패널 토론이 열려 많은 연구자가 활발한 논의에 참여했습니다.", vi: "Tại hội nghị lần này, một cuộc thảo luận nhóm về các vấn đề đạo đức của công nghệ AI đã được tổ chức, và nhiều nhà nghiên cứu đã tham gia thảo luận sôi nổi.", my: "ဒီအစည်းအဝေးမှာ AI နည်းပညာရဲ့ ကျင့်ဝတ်ဆိုင်ရာပြဿနာနဲ့ပတ်သက်ပြီး panel ဆွေးနွေးပွဲ ကျင်းပခဲ့ပြီး၊ သုတေသီများစွာ တက်ကြွစွာ ဆွေးနွေးမှုမှာ ပါဝင်ခဲ့ကြပါတယ်။", ne: "यस सम्मेलनमा, AI प्रविधिको नैतिक चुनौतीको बारेमा प्यानल छलफल आयोजना गरियो, र धेरै अनुसन्धानकर्ताहरूले सक्रिय छलफलमा भाग लिए।", ru: "На этой конференции состоялась панельная дискуссия по этическим вопросам ИИ-технологий, в которой активно участвовало множество исследователей.", si: "මෙම සම්මන්ත්‍රණයේදී, AI තාක්ෂණයේ ආචාරධාර්මික ගැටලු පිළිබඳ පැනල් සාකච්ඡාවක් පවත්වන ලද අතර, බොහෝ පර්යේෂකයන් සක්‍රිය සාකච්ඡාවකට සහභාගී වූහ." },
        choices: [
          "AI技術の応用について議論された",
          "AI技術の倫理的課題について議論された",
          "AI技術の開発が中止された",
          "研究者はほとんど参加しなかった",
        ],
        answer: 1,
        explanation:
          { id: "倫理的課題 = isu etika, パネルディスカッション = diskusi panel, 活発な議論 = diskusi aktif", en: "倫理的課題 = ethical issue, パネルディスカッション = panel discussion, 活発な議論 = active discussion", ja: "倫理的課題＝倫理的課題、パネルディスカッション＝パネルディスカッション、活発な議論＝活発な議論", zh: "倫理的課題＝伦理问题，パネルディスカッション＝小组讨论，活発な議論＝活跃讨论", ko: "倫理的課題＝윤리적 과제, パネルディスカッション＝패널 토론, 活発な議論＝활발한 논의", vi: "倫理的課題 = vấn đề đạo đức, パネルディスカッション = thảo luận nhóm, 活発な議論 = thảo luận sôi nổi", my: "倫理的課題 = ကျင့်ဝတ်ဆိုင်ရာပြဿနာ, パネルディスカッション = panel ဆွေးနွေးပွဲ, 活発な議論 = တက်ကြွသောဆွေးနွေးမှု", ne: "倫理的課題 = नैतिक चुनौती, パネルディスカッション = प्यानल छलफल, 活発な議論 = सक्रिय छलफल", ru: "倫理的課題 = этическая проблема, パネルディスカッション = панельная дискуссия, 活発な議論 = активная дискуссия", si: "倫理的課題 = ආචාරධාර්මික ගැටලුව, パネルディスカッション = පැනල් සාකච්ඡාව, 活発な議論 = සක්‍රිය සාකච්ඡාව" },
        category: "sekolah",
        difficulty: 5,
      },

      // ============================================
      // もんだい3 — Pemahaman Keseluruhan (5 soal)
      // ============================================
      {
        id: "n1_11",
        title: "もんだい3 — Soal 1",
        jp: "最近の研究では、十分な睡眠が記憶の定着に重要な役割を果たすことが明らかになっている。また、睡眠不足はストレスの原因にもなるため、生活の質を向上させるためには、質の良い睡眠を確保することが不可欠である。",
        hint: { id: "Penelitian terbaru menunjukkan bahwa tidur yang cukup memainkan peran penting dalam pembentukan memori. Selain itu, kurang tidur juga dapat menyebabkan stres, sehingga untuk meningkatkan kualitas hidup, memastikan tidur yang berkualitas sangat penting.", en: "Recent research shows that adequate sleep plays an important role in memory consolidation. Also, lack of sleep can cause stress, so ensuring quality sleep is essential for improving quality of life.", ja: "最近の研究により、十分な睡眠が記憶の定着に重要な役割を果たすことがわかっています。また、睡眠不足はストレスの原因にもなるため、生活の質を高めるには質の良い睡眠を確保することが不可欠です。", zh: "最近的研究表明，充足的睡眠对记忆巩固起着重要作用。此外，睡眠不足也会导致压力，因此为了提高生活质量，确保优质睡眠是必不可少的。", ko: "최근 연구에 따르면 충분한 수면이 기억 정착에 중요한 역할을 한다는 것이 밝혀졌습니다. 또한 수면 부족은 스트레스의 원인도 되기 때문에 삶의 질을 높이려면 양질의 수면을 확보하는 것이 필수적입니다.", vi: "Nghiên cứu gần đây cho thấy giấc ngủ đầy đủ đóng vai trò quan trọng trong việc củng cố trí nhớ. Ngoài ra, thiếu ngủ cũng có thể gây căng thẳng, nên để nâng cao chất lượng cuộc sống, đảm bảo giấc ngủ chất lượng là điều thiết yếu.", my: "မကြာသေးမီက သုတေသနအရ လုံလောက်တဲ့အိပ်စက်မှုက မှတ်ဉာဏ်ခိုင်မြဲမှုမှာ အရေးကြီးတဲ့အခန်းကဏ္ဍက ပါဝင်တယ်ဆိုတာ သိရှိခဲ့ပါတယ်။ ဒါ့အပြင် အိပ်စက်မှုမလုံလောက်ခြင်းက စိတ်ဖိစီးမှုကိုလည်း ဖြစ်စေနိုင်လို့ ဘဝအရည်အသွေးမြှင့်တင်ဖို့ အရည်အသွေးကောင်းတဲ့အိပ်စက်မှုကို သေချာစေဖို့ မရှိမဖြစ်လိုအပ်ပါတယ်။", ne: "हालैको अनुसन्धानले पर्याप्त निद्राले सम्झना स्थापनामा महत्त्वपूर्ण भूमिका खेल्ने देखाएको छ। साथै, निद्राको कमीले तनाव पनि निम्त्याउन सक्छ, त्यसैले जीवनस्तर बढाउन गुणस्तरीय निद्रा सुनिश्चित गर्नु आवश्यक छ।", ru: "Недавние исследования показывают, что достаточный сон играет важную роль в закреплении памяти. Кроме того, недостаток сна может вызывать стресс, поэтому для повышения качества жизни важно обеспечить качественный сон.", si: "මෑත පර්යේෂණවලින් පෙන්නුම් කරන්නේ ප්‍රමාණවත් නින්ද මතක ස්ථාපනයේ වැදගත් කාර්යභාරයක් ඉටු කරන බවයි. ඒවගේම, නින්ද ඌනතාවය ආතතියටද හේතු විය හැකි නිසා, ජීවන තත්ත්වය වැඩිදියුණු කිරීම සඳහා ගුණාත්මක නින්දක් සහතික කිරීම අත්‍යවශ්‍යයි." },
        choices: [
          "睡眠は記憶の定着に関係ない",
          "睡眠不足はストレスを軽減する",
          "質の良い睡眠は生活の質に影響する",
          "研究結果は信頼できない",
        ],
        answer: 2,
        explanation:
          { id: "記憶の定着 = pembentukan memori, 睡眠不足 = kurang tidur, 不可欠 = penting", en: "記憶の定着 = memory consolidation, 睡眠不足 = lack of sleep, 不可欠 = essential", ja: "記憶の定着＝記憶の定着、睡眠不足＝睡眠不足、不可欠＝不可欠", zh: "記憶の定着＝记忆巩固，睡眠不足＝睡眠不足，不可欠＝必不可少", ko: "記憶の定着＝기억 정착, 睡眠不足＝수면 부족, 不可欠＝필수적", vi: "記憶の定着 = củng cố trí nhớ, 睡眠不足 = thiếu ngủ, 不可欠 = thiết yếu", my: "記憶の定着 = မှတ်ဉာဏ်ခိုင်မြဲမှု, 睡眠不足 = အိပ်စက်မှုမလုံလောက်ခြင်း, 不可欠 = မရှိမဖြစ်", ne: "記憶の定着 = सम्झना स्थापना, 睡眠不足 = निद्राको कमी, 不可欠 = आवश्यक", ru: "記憶の定着 = закрепление памяти, 睡眠不足 = недостаток сна, 不可欠 = необходимо", si: "記憶の定着 = මතක ස්ථාපනය, 睡眠不足 = නින්ද ඌනතාවය, 不可欠 = අත්‍යවශ්‍ය" },
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n1_12",
        title: "もんだい3 — Soal 2",
        jp: "今後の経済見通しについて、専門家の間では意見が分かれている。一部の専門家は、景気の回復が予想される一方で、他の専門家は、インフレーションの進行が経済成長の足かせとなる可能性を指摘している。",
        hint: { id: "Mengenai prospek ekonomi ke depan, pendapat para ahli terbagi. Beberapa ahli memperkirakan pemulihan ekonomi, sementara ahli lain menunjukkan bahwa inflasi dapat menjadi penghambat pertumbuhan ekonomi.", en: "Regarding the future economic outlook, experts' opinions are divided. Some experts predict economic recovery, while others point out that inflation could become a hindrance to economic growth.", ja: "今後の景気見通しについて、専門家の意見が分かれています。景気の回復を予測する専門家がいる一方、インフレが経済成長の足かせになる可能性を指摘する専門家もいます。", zh: "关于未来的经济前景，专家意见分歧。一些专家预测经济复苏，而另一些专家指出通胀可能成为经济增长的障碍。", ko: "향후 경기 전망에 대해 전문가들의 의견이 갈립니다. 경기 회복을 예측하는 전문가가 있는 한편, 인플레이션이 경제 성장의 걸림돌이 될 가능성을 지적하는 전문가도 있습니다.", vi: "Về triển vọng kinh tế trong tương lai, ý kiến chuyên gia bị chia rẽ. Một số chuyên gia dự đoán phục hồi kinh tế, trong khi những người khác chỉ ra rằng lạm phát có thể trở thành trở ngại cho tăng trưởng kinh tế.", my: "အနာဂတ်စီးပွားရေးမျှော်မှန်းချက်နဲ့ပတ်သက်ပြီး ကျွမ်းကျင်သူတွေရဲ့ ထင်မြင်ချက်တွေ ကွဲပြားနေပါတယ်။ စီးပွားရေးပြန်လည်ကောင်းမွန်လာမယ်လို့ ခန့်မှန်းသူတွေရှိသလို ငွေကြေးဖောင်းပွမှုက စီးပွားရေးတိုးတက်မှုကို ဟန့်တားနိုင်တယ်လို့ ထောက်ပြသူတွေလည်းရှိပါတယ်။", ne: "भविष्यको आर्थिक दृष्टिकोणको बारेमा, विशेषज्ञहरूको राय विभाजित छ। केही विशेषज्ञले आर्थिक पुनरुत्थानको भविष्यवाणी गर्छन्, जबकि अरूले मुद्रास्फीति आर्थिक वृद्धिको बाधक बन्न सक्ने औंल्याउँछन्।", ru: "По поводу будущих экономических перспектив мнения экспертов разделились. Одни эксперты предсказывают восстановление экономики, другие указывают, что инфляция может стать препятствием для экономического роста.", si: "අනාගත ආර්ථික දැක්ම සම්බන්ධව, විශේෂඥයන්ගේ අදහස් බෙදී තිබේ. සමහර විශේෂඥයන් ආර්ථික ප්‍රතිසාධනය අනාවැකි කියන අතර, අනෙක් අය උද්ධමනය ආර්ථික වර්ධනයට බාධාවක් විය හැකි බව පෙන්වා දෙති." },
        choices: [
          "専門家の意見は一致している",
          "景気の回復は確実だ",
          "専門家の間で意見が分かれている",
          "インフレーションは経済成長にプラスだ",
        ],
        answer: 2,
        explanation:
          { id: "意見が分かれている = pendapat terbagi, 景気の回復 = pemulihan ekonomi, 足かせ = penghambat", en: "意見が分かれている = opinions are divided, 景気の回復 = economic recovery, 足かせ = hindrance", ja: "意見が分かれている＝意見が分かれている、景気の回復＝景気の回復、足かせ＝足かせ", zh: "意見が分かれている＝意见分歧，景気の回復＝经济复苏，足かせ＝障碍", ko: "意見が分かれている＝의견이 갈리다, 景気の回復＝경기 회복, 足かせ＝걸림돌", vi: "意見が分かれている = ý kiến bị chia rẽ, 景気の回復 = phục hồi kinh tế, 足かせ = trở ngại", my: "意見が分かれている = ထင်မြင်ချက်ကွဲပြားခြင်း, 景気の回復 = စီးပွားရေးပြန်လည်ကောင်းမွန်ခြင်း, 足かせ = အဟန့်အတား", ne: "意見が分かれている = राय विभाजित, 景気の回復 = आर्थिक पुनरुत्थान, 足かせ = बाधक", ru: "意見が分かれている = мнения разделились, 景気の回復 = восстановление экономики, 足かせ = препятствие", si: "意見が分かれている = අදහස් බෙදී ඇත, 景気の回復 = ආර්ථික ප්‍රතිසාධනය, 足かせ = බාධාව" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_13",
        title: "もんだい3 — Soal 3",
        jp: "この都市では、人口の高齢化に伴い、医療サービスの需要が増加している。しかしながら、医療従事者の不足が深刻化しており、地域全体での対策が急務となっている。",
        hint: { id: "Di kota ini, permintaan layanan kesehatan meningkat seiring dengan penuaan populasi. Namun, kekurangan tenaga medis semakin parah, dan tindakan di seluruh wilayah menjadi mendesak.", en: "In this city, demand for healthcare services is increasing along with the aging population. However, the shortage of medical staff is worsening, and city-wide measures have become urgent.", ja: "この街では、高齢化に伴い医療サービスへの需要が高まっています。でも、医療従事者の不足が深刻化しており、地域全体での対策が急務となっています。", zh: "在这个城市，随着人口老龄化，对医疗服务的需求正在增加。但医护人员短缺问题日益严重，全地区的应对措施成为当务之急。", ko: "이 도시에서는 고령화에 따라 의료 서비스에 대한 수요가 높아지고 있습니다. 하지만 의료종사자 부족이 심각해지고 있어 지역 전체의 대책이 시급한 과제가 되고 있습니다.", vi: "Ở thành phố này, nhu cầu dịch vụ y tế đang tăng lên cùng với già hóa dân số. Tuy nhiên, tình trạng thiếu nhân viên y tế đang trở nên nghiêm trọng, khiến các biện pháp trên toàn khu vực trở nên cấp bách.", my: "ဒီမြို့မှာ သက်ကြီးရွယ်အိုများပြားလာမှုနဲ့အတူ ဆေးကုသရေးဝန်ဆောင်မှုတောင်းဆိုမှု တိုးလာနေပါတယ်။ ဒါပေမယ့် ဆေးကုသရေးဝန်ထမ်း ပြတ်တောက်မှု ပိုဆိုးလာပြီး ဒေသတစ်ခုလုံးအတွက် အရေးပေါ်ကိစ္စဖြစ်နေပါတယ်။", ne: "यस सहरमा, वृद्धावस्थासँगै स्वास्थ्य सेवाको माग बढिरहेको छ। तर, स्वास्थ्यकर्मीको अभाव गम्भीर बन्दै गएकोले, सम्पूर्ण क्षेत्रका लागि उपायहरू जरुरी बनेका छन्।", ru: "В этом городе спрос на медицинские услуги растёт вместе со старением населения. Однако нехватка медицинского персонала обостряется, и меры в масштабах всего региона стали неотложными.", si: "මෙම නගරයේ, වයෝවෘද්ධ ජනගහනයත් සමඟ සෞඛ්‍ය සේවා ඉල්ලුම වැඩි වෙමින් පවතී. ඒත් වෛද්‍ය කාර්ය මණ්ඩල හිඟය උග්‍ර වෙමින් තිබෙන අතර, කලාපය පුරාම පියවර ගැනීම හදිසි කාරණයක් වී තිබේ." },
        choices: [
          "人口の高齢化で医療需要が減った",
          "医療従事者が十分にいる",
          "地域全体で対策が必要だ",
          "医療サービスの需要は安定している",
        ],
        answer: 2,
        explanation:
          { id: "高齢化 = penuaan, 医療従事者 = tenaga medis, 急務 = mendesak", en: "高齢化 = aging population, 医療従事者 = medical staff, 急務 = urgent matter", ja: "高齢化＝高齢化、医療従事者＝医療従事者、急務＝急務", zh: "高齢化＝老龄化，医療従事者＝医护人员，急務＝当务之急", ko: "高齢化＝고령화, 医療従事者＝의료종사자, 急務＝시급한 과제", vi: "高齢化 = già hóa dân số, 医療従事者 = nhân viên y tế, 急務 = việc cấp bách", my: "高齢化 = သက်ကြီးရွယ်အိုများပြားလာခြင်း, 医療従事者 = ဆေးကုသရေးဝန်ထမ်း, 急務 = အရေးပေါ်ကိစ္စ", ne: "高齢化 = वृद्धावस्था, 医療従事者 = स्वास्थ्यकर्मी, 急務 = जरुरी काम", ru: "高齢化 = старение населения, 医療従事者 = медработники, 急務 = неотложная задача", si: "高齢化 = වයෝවෘද්ධ ජනගහනය, 医療従事者 = වෛද්‍ය කාර්ය මණ්ඩලය, 急務 = හදිසි කාරණය" },
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n1_14",
        title: "もんだい3 — Soal 4",
        jp: "近年、企業の社会的責任（CSR）の重要性が高まっている。特に環境問題への取り組みや、地域社会への貢献が消費者からの評価に大きく影響するようになった。",
        hint: { id: "Akhir-akhir ini, pentingnya tanggung jawab sosial perusahaan (CSR) meningkat. Terutama upaya terhadap isu lingkungan dan kontribusi kepada masyarakat lokal sangat mempengaruhi penilaian dari konsumen.", en: "Recently, the importance of corporate social responsibility (CSR) has increased. In particular, efforts on environmental issues and contributions to local communities greatly influence consumer evaluations.", ja: "最近、企業の社会的責任（CSR）の重要性が高まっています。特に、環境問題への取り組みや地域社会への貢献が消費者の評価に大きく影響しています。", zh: "最近，企业社会责任（CSR）的重要性日益提高。尤其是对环境问题的应对和对当地社区的贡献，极大地影响着消费者的评价。", ko: "최근 기업의 사회적 책임(CSR)의 중요성이 높아지고 있습니다. 특히 환경 문제에 대한 대응과 지역사회에 대한 공헌이 소비자 평가에 큰 영향을 미치고 있습니다.", vi: "Gần đây, tầm quan trọng của trách nhiệm xã hội doanh nghiệp (CSR) đang tăng lên. Đặc biệt, nỗ lực với vấn đề môi trường và đóng góp cho cộng đồng địa phương ảnh hưởng lớn đến đánh giá của người tiêu dùng.", my: "မကြာသေးမီက ကုမ္ပဏီရဲ့ လူမှုတာဝန်ခံမှု (CSR) အရေးကြီးမှု တိုးလာနေပါတယ်။ အထူးသဖြင့် သဘာဝပတ်ဝန်းကျင်ပြဿနာဖြေရှင်းမှုနဲ့ ဒေသခံလူ့အဖွဲ့အစည်းကို ပံ့ပိုးမှုက သုံးစွဲသူများရဲ့ အကဲဖြတ်မှုကို အလွန်သက်ရောက်စေပါတယ်။", ne: "आजकल, कर्पोरेट सामाजिक उत्तरदायित्व (CSR) को महत्त्व बढिरहेको छ। विशेष गरी, वातावरणीय समस्याप्रतिको प्रयास र स्थानीय समुदायमा योगदानले उपभोक्ताको मूल्याङ्कनमा ठूलो प्रभाव पारेको छ।", ru: "В последнее время растёт значимость корпоративной социальной ответственности (КСО). Особенно усилия по экологическим вопросам и вклад в местные сообщества сильно влияют на оценку потребителей.", si: "මෑතකදී, ආයතන සමාජ වගකීම (CSR) හි වැදගත්කම වැඩි වෙමින් තිබේ. විශේෂයෙන්, පාරිසරික ගැටලු සඳහා උත්සාහයන් සහ ප්‍රාදේශීය ප්‍රජාවන්ට දායකත්වය පාරිභෝගික ඇගයීම් වලට විශාල ලෙස බලපායි." },
        choices: [
          "CSRの重要性が低下している",
          "環境問題への取り組みは評価されない",
          "CSR活動は消費者評価に影響する",
          "地域社会への貢献は不要だ",
        ],
        answer: 2,
        explanation:
          { id: "CSR = tanggung jawab sosial perusahaan, 評価 = penilaian, 消費者 = konsumen", en: "CSR = corporate social responsibility, 評価 = evaluation, 消費者 = consumer", ja: "CSR＝CSR、評価＝評価、消費者＝消費者", zh: "CSR＝企业社会责任，評価＝评价，消費者＝消费者", ko: "CSR＝CSR, 評価＝평가, 消費者＝소비자", vi: "CSR = trách nhiệm xã hội doanh nghiệp, 評価 = đánh giá, 消費者 = người tiêu dùng", my: "CSR = ကုမ္ပဏီလူမှုတာဝန်ခံမှု, 評価 = အကဲဖြတ်မှု, 消費者 = သုံးစွဲသူ", ne: "CSR = कर्पोरेट सामाजिक उत्तरदायित्व, 評価 = मूल्याङ्कन, 消費者 = उपभोक्ता", ru: "CSR = корпоративная соц. ответственность, 評価 = оценка, 消費者 = потребитель", si: "CSR = ආයතන සමාජ වගකීම, 評価 = ඇගයීම, 消費者 = පාරිභෝගිකයා" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_15",
        title: "もんだい3 — Soal 5",
        jp: "新たな技術革新が産業界に大きな変革をもたらしている。特にAIとIoTの融合は、製造業の生産性向上に貢献するだけでなく、新たなビジネスモデルの創出にもつながっている。",
        hint: { id: "Inovasi teknologi baru membawa perubahan besar di dunia industri. Khususnya, integrasi AI dan IoT tidak hanya berkontribusi pada peningkatan produktivitas manufaktur tetapi juga mengarah pada penciptaan model bisnis baru.", en: "New technological innovation is bringing major changes to the industrial world. In particular, the integration of AI and IoT is not only contributing to increased manufacturing productivity but also leading to the creation of new business models.", ja: "新しい技術革新が産業界に大きな変革をもたらしています。特に、AIとIoTの融合は、製造業の生産性向上に貢献するだけでなく、新しいビジネスモデルの創出にもつながっています。", zh: "新的技术创新给产业界带来了巨大变革。尤其是AI与IoT的融合，不仅有助于提高制造业生产力，还带来了新商业模式的创造。", ko: "새로운 기술 혁신이 산업계에 큰 변혁을 가져오고 있습니다. 특히 AI와 IoT의 융합은 제조업 생산성 향상에 기여할 뿐만 아니라 새로운 비즈니스 모델 창출로도 이어지고 있습니다.", vi: "Đổi mới công nghệ mới đang mang lại thay đổi lớn cho giới công nghiệp. Đặc biệt, sự kết hợp giữa AI và IoT không chỉ đóng góp vào việc tăng năng suất sản xuất mà còn dẫn đến việc tạo ra các mô hình kinh doanh mới.", my: "နည်းပညာတီထွင်ဆန်းသစ်မှုအသစ်များက စက်မှုလောကကို ကြီးမားတဲ့ ပြောင်းလဲမှုများ ဖြစ်ပေါ်စေပါတယ်။ အထူးသဖြင့် AI နဲ့ IoT ပေါင်းစည်းမှုက ထုတ်လုပ်မှုကဏ္ဍရဲ့ ထုတ်လုပ်နိုင်စွမ်းမြှင့်တင်မှုကိုသာမက စီးပွားရေးမော်ဒယ်အသစ်များ ဖန်တီးမှုကိုပါ ဆက်စပ်စေပါတယ်။", ne: "नयाँ प्रविधिक नवीनताले उद्योग जगतमा ठूलो परिवर्तन ल्याइरहेको छ। विशेष गरी, AI र IoT को एकीकरणले विनिर्माण उत्पादकत्व वृद्धिमा योगदान मात्र नभई नयाँ व्यापार मोडेल सिर्जनामा पनि नेतृत्व गरिरहेको छ।", ru: "Новые технологические инновации приносят значительные изменения в промышленность. В частности, интеграция ИИ и IoT не только способствует повышению производительности производства, но и ведёт к созданию новых бизнес-моделей.", si: "නව තාක්ෂණික නවෝත්පාදන කර්මාන්ත ලෝකයට විශාල වෙනස්කම් ගෙන එයි. විශේෂයෙන්, AI සහ IoT ඒකාබද්ධ වීම නිෂ්පාදන ක්ෂමතාව වැඩි කිරීමට දායක වීම පමණක් නොව නව ව්‍යාපාරික ආකෘති නිර්මාණය කිරීමටද මඟ පාදයි." },
        choices: [
          "技術革新は産業界に変化をもたらさない",
          "AIとIoTの融合は生産性向上に貢献する",
          "新たなビジネスモデルは生まれていない",
          "製造業の生産性は低下している",
        ],
        answer: 1,
        explanation:
          { id: "技術革新 = inovasi teknologi, 変革 = perubahan, 融合 = integrasi", en: "技術革新 = technological innovation, 変革 = transformation, 融合 = integration", ja: "技術革新＝技術革新、変革＝変革、融合＝融合", zh: "技術革新＝技术创新，変革＝变革，融合＝融合", ko: "技術革新＝기술 혁신, 変革＝변혁, 融合＝융합", vi: "技術革新 = đổi mới công nghệ, 変革 = biến đổi, 融合 = kết hợp", my: "技術革新 = နည်းပညာတီထွင်ဆန်းသစ်မှု, 変革 = ပြောင်းလဲမှု, 融合 = ပေါင်းစည်းမှု", ne: "技術革新 = प्रविधिक नवीनता, 変革 = परिवर्तन, 融合 = एकीकरण", ru: "技術革新 = технологические инновации, 変革 = трансформация, 融合 = интеграция", si: "技術革新 = තාක්ෂණික නවෝත්පාදනය, 変革 = පරිවර්තනය, 融合 = ඒකාබද්ධ වීම" },
        category: "kerja",
        difficulty: 5,
      },

      // ============================================
      // もんだい4 — Pemahaman Ekspresi (5 soal)
      // ============================================
      {
        id: "n1_16",
        title: "もんだい4 — Soal 1",
        jp: "恐れ入りますが、こちらの書類にご記入いただいた上で、受付までお持ちいただけますでしょうか。",
        hint: { id: "Mohon maaf, setelah mengisi dokumen ini, bisa dibawa ke resepsionis?", en: "Excuse me, after filling out this document, could you take it to the receptionist?", ja: "恐れ入りますが、こちらの書類にご記入の上、受付までお持ちいただけますでしょうか。", zh: "不好意思，请填写这份文件后送到接待处，可以吗？", ko: "죄송하지만 이 서류를 작성하신 후 접수처로 가져다주실 수 있을까요?", vi: "Xin lỗi, sau khi điền vào tài liệu này, quý vị có thể mang đến quầy lễ tân không?", my: "တောင်းပန်ပါတယ်၊ ဒီစာရွက်ကို ဖြည့်ပြီးနောက် ကြိုဆိုရေးဆီ ယူသွားပေးနိုင်မလား။", ne: "माफ गर्नुहोस्, यो कागजात भरेपछि, स्वागत कक्षमा लैजान सकिन्छ?", ru: "Извините, не могли бы вы, заполнив этот документ, отнести его на стойку регистрации?", si: "සමාවෙන්න, මෙම ලේඛනය පුරවා ගත් පසු, පිළිගැනීමේ මේසයට ගෙනයා හැකිද?" },
        choices: [
          "書類を記入して持って行くよう頼んでいる",
          "書類を捨てるよう指示している",
          "書類をコピーするよう頼んでいる",
          "書類を郵送するよう指示している",
        ],
        answer: 0,
        explanation:
          { id: "恐れ入ります = mohon maaf, ご記入 = mengisi, お持ちいただけます = bisa membawa", en: "恐れ入ります = excuse me (formal), ご記入 = to fill in, お持ちいただけます = you could bring", ja: "恐れ入ります＝恐れ入ります、ご記入＝ご記入、お持ちいただけます＝お持ちいただけます", zh: "恐れ入ります＝不好意思，ご記入＝填写，お持ちいただけます＝可以带去", ko: "恐れ入ります＝죄송합니다, ご記入＝기입, お持ちいただけます＝가져다주실 수 있음", vi: "恐れ入ります = xin lỗi (trang trọng), ご記入 = điền vào, お持ちいただけます = có thể mang", my: "恐れ入ります = တောင်းပန်ပါသည်, ご記入 = ဖြည့်စွက်ခြင်း, お持ちいただけます = ယူသွားနိုင်ခြင်း", ne: "恐れ入ります = माफी (औपचारिक), ご記入 = भर्नु, お持ちいただけます = लैजान सकिने", ru: "恐れ入ります = извините (формально), ご記入 = заполнение, お持ちいただけます = могли бы принести", si: "恐れ入ります = සමාවෙන්න (විධිමත්), ご記入 = පිරවීම, お持ちいただけます = ගෙනයා හැකි" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_17",
        title: "もんだい4 — Soal 2",
        jp: "誠に申し訳ございませんが、ご依頼いただいた商品は在庫切れとなっておりまして、入荷までに少々お時間をいただくことになりそうです。",
        hint: { id: "Maaf sekali, barang yang Anda pesan sedang kehabisan stok, dan sepertinya akan memakan waktu sedikit sampai barang tiba.", en: "We're very sorry, the item you ordered is currently out of stock, and it seems it will take a little while for it to arrive.", ja: "申し訳ございませんが、ご注文の商品が現在在庫切れとなっており、入荷まで少しお時間がかかりそうです。", zh: "非常抱歉，您订购的商品目前缺货，到货可能还需要一些时间。", ko: "죄송하지만 주문하신 상품이 현재 품절이라 입고까지 시간이 조금 걸릴 것 같습니다.", vi: "Rất xin lỗi, sản phẩm quý vị đặt hiện đang hết hàng, có vẻ sẽ mất chút thời gian để có hàng.", my: "တောင်းပန်ပါတယ်၊ မှာယူထားတဲ့ ကုန်ပစ္စည်းက အခု ကုန်ကျန်ငြေပြတ်တောက်နေပြီး ရောက်ရှိဖို့ အချိန်နည်းငယ် ကြာနိုင်ပါတယ်။", ne: "धेरै माफी चाहन्छौं, तपाईंले अर्डर गर्नुभएको सामान अहिले स्टक सकिएको छ, र आउनको लागि केही समय लाग्ने देखिन्छ।", ru: "Приносим извинения, заказанный вами товар сейчас отсутствует на складе, и, кажется, потребуется немного времени, чтобы его получить.", si: "අපි ඉතා කනගාටු වෙනවා, ඔබ ඇණවුම් කළ භාණ්ඩය දැනට තොග ඉවරයි, ලැබීමට ටිකක් කාලයක් ගතවනු ඇති." },
        choices: [
          "商品が在庫切れであることを伝えている",
          "商品がすぐに届くことを伝えている",
          "商品の価格が上がったことを伝えている",
          "商品が廃盤になったことを伝えている",
        ],
        answer: 0,
        explanation:
          { id: "申し訳ございません = maaf, 在庫切れ = kehabisan stok, 入荷 = barang tiba", en: "申し訳ございません = we're very sorry, 在庫切れ = out of stock, 入荷 = arrival of stock", ja: "申し訳ございません＝申し訳ございません、在庫切れ＝在庫切れ、入荷＝入荷", zh: "申し訳ございません＝非常抱歉，在庫切れ＝缺货，入荷＝到货", ko: "申し訳ございません＝죄송합니다, 在庫切れ＝품절, 入荷＝입고", vi: "申し訳ございません = rất xin lỗi, 在庫切れ = hết hàng, 入荷 = hàng về", my: "申し訳ございません = တောင်းပန်ပါသည်, 在庫切れ = ကုန်ကျန်ပြတ်တောက်ခြင်း, 入荷 = ရောက်ရှိခြင်း", ne: "申し訳ございません = धेरै माफी, 在庫切れ = स्टक सकिनु, 入荷 = स्टक आउनु", ru: "申し訳ございません = приносим извинения, 在庫切れ = нет в наличии, 入荷 = поступление товара", si: "申し訳ございません = ඉතා කනගාටුයි, 在庫切れ = තොග ඉවරයි, 入荷 = තොගය ලැබීම" },
        category: "belanja",
        difficulty: 5,
      },
      {
        id: "n1_18",
        title: "もんだい4 — Soal 3",
        jp: "差し支えなければ、ご都合のよろしい日程をお知らせいただけますと幸いです。",
        hint: { id: "Jika tidak keberatan, kami akan sangat terbantu jika Anda memberi tahu kami jadwal yang cocok.", en: "If it's not too much trouble, it would be very helpful if you could let us know a convenient schedule.", ja: "差し支えなければ、ご都合の良い日程をお知らせいただけますと幸いです。", zh: "如果不麻烦的话，如能告知您方便的日期将非常感谢。", ko: "괜찮으시다면 편하신 일정을 알려주시면 감사하겠습니다.", vi: "Nếu không phiền, nếu quý vị có thể cho biết lịch trình thuận tiện thì rất cảm ơn.", my: "အဆင်ပြေရင် အဆင်ပြေတဲ့အချိန်ကို ပြောပြပေးရင် ကျေးဇူးအထူးတင်ပါတယ်။", ne: "असुविधा नभए, तपाईंको सुविधाजनक समय जानकारी दिनुभयो भने धेरै मद्दत हुनेछ।", ru: "Если это не затруднит, будем очень признательны, если вы сообщите удобное для вас время.", si: "අපහසුවක් නැත්නම්, ඔබට පහසු කාලසටහනක් දැනුම් දුන්නොත් ඉතා ප්‍රයෝජනවත් වේ." },
        choices: [
          "都合の良い日程を尋ねている",
          "日程を変更するよう依頼している",
          "日程をキャンセルするよう伝えている",
          "日程を確認する必要はないと伝えている",
        ],
        answer: 0,
        explanation:
          { id: "差し支えなければ = jika tidak keberatan, ご都合 = jadwal, 幸いです = akan terbantu", en: "差し支えなければ = if it's not an inconvenience, ご都合 = your schedule, 幸いです = would be grateful", ja: "差し支えなければ＝差し支えなければ、ご都合＝ご都合、幸いです＝幸いです", zh: "差し支えなければ＝如果方便的话，ご都合＝方便的时间，幸いです＝将非常感谢", ko: "差し支えなければ＝괜찮으시다면, ご都合＝사정, 幸いです＝감사하겠습니다", vi: "差し支えなければ = nếu không phiền, ご都合 = lịch trình của quý vị, 幸いです = sẽ rất biết ơn", my: "差し支えなければ = အဆင်ပြေရင်, ご都合 = အဆင်ပြေချိန်, 幸いです = ကျေးဇူးတင်ပါသည်", ne: "差し支えなければ = असुविधा नभए, ご都合 = सुविधा, 幸いです = खुशी हुनेछ", ru: "差し支えなければ = если не затруднит, ご都合 = ваше расписание, 幸いです = были бы признательны", si: "差し支えなければ = අපහසුවක් නැත්නම්, ご都合 = ඔබේ පහසුව, 幸いです = ප්‍රසන්නයි" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_19",
        title: "もんだい4 — Soal 4",
        jp: "本件につきましては、慎重に検討を重ねた上で、最終的な結論を来週までにご報告いたします。",
        hint: { id: "Mengenai hal ini, setelah mempertimbangkan dengan hati-hati, kami akan melaporkan kesimpulan akhir minggu depan.", en: "Regarding this matter, after repeated consideration, we will report the final conclusion next week.", ja: "本件につきまして、検討を重ねた結果、来週最終的な結論をご報告いたします。", zh: "关于此事，经过反复讨论，我们将于下周报告最终结论。", ko: "본건에 대해 검토를 거듭한 결과, 다음 주 최종 결론을 보고드리겠습니다.", vi: "Về vấn đề này, sau khi xem xét nhiều lần, chúng tôi sẽ báo cáo kết luận cuối cùng vào tuần sau.", my: "ဒီကိစ္စနဲ့ပတ်သက်ပြီး ထပ်ခါထပ်ခါ စဉ်းစားခဲ့ရလဒ်အနေနဲ့ လာမည့်အပတ်မှာ နောက်ဆုံးကောက်ချက်ကို အစီရင်ခံပါမယ်။", ne: "यस विषयमा, बारम्बार विचार गरेको नतिजाको रूपमा, अर्को हप्ता अन्तिम निष्कर्ष रिपोर्ट गर्नेछौं।", ru: "По данному вопросу, после многократного рассмотрения, мы доложим окончательное заключение на следующей неделе.", si: "මෙම කාරණාව සම්බන්ධව, නැවත නැවත සලකා බැලීමෙන් පසු, ලබන සතියේ අවසාන නිගමනය වාර්තා කරන්නෙමු." },
        choices: [
          "結論をすぐに報告する",
          "慎重に検討してから結論を報告する",
          "結論を出さない",
          "結論を延期する",
        ],
        answer: 1,
        explanation:
          { id: "検討を重ねた = mempertimbangkan, 最終的な結論 = kesimpulan akhir, ご報告 = melaporkan", en: "検討を重ねた = after repeated deliberation, 最終的な結論 = final conclusion, ご報告 = to report", ja: "検討を重ねた＝検討を重ねた、最終的な結論＝最終的な結論、ご報告＝ご報告", zh: "検討を重ねた＝反复讨论，最終的な結論＝最终结论，ご報告＝报告", ko: "検討を重ねた＝검토를 거듭하다, 最終的な結論＝최종 결론, ご報告＝보고", vi: "検討を重ねた = xem xét nhiều lần, 最終的な結論 = kết luận cuối cùng, ご報告 = báo cáo", my: "検討を重ねた = ထပ်ခါထပ်ခါစဉ်းစားခြင်း, 最終的な結論 = နောက်ဆုံးကောက်ချက်, ご報告 = အစီရင်ခံခြင်း", ne: "検討を重ねた = बारम्बार विचार, 最終的な結論 = अन्तिम निष्कर्ष, ご報告 = रिपोर्ट", ru: "検討を重ねた = после многократного рассмотрения, 最終的な結論 = окончательное заключение, ご報告 = доклад", si: "検討を重ねた = නැවත නැවත සලකා බැලීම, 最終的な結論 = අවසාන නිගමනය, ご報告 = වාර්තා කිරීම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_20",
        title: "もんだい4 — Soal 5",
        jp: "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
        hint: { id: "Kami mohon dukungan Anda yang terus-menerus di masa depan.", en: "We kindly ask for your continued support in the future.", ja: "今後とも変わらぬご愛顧を賜りますようお願い申し上げます。", zh: "今后也请一如既往地惠顾，敬请关照。", ko: "앞으로도 변함없는 애정 어린 성원을 부탁드립니다.", vi: "Kính mong quý vị tiếp tục ủng hộ như trước.", my: "နောင်တွင်လည်း မပြောင်းလဲသော ထောက်ခံမှုကို ပေးဆက်ပါလို့ တောင်းဆိုပါတယ်။", ne: "भविष्यमा पनि निरन्तर सहयोगको लागि अनुरोध गर्दछौं।", ru: "Просим вас и в дальнейшем оказывать нам неизменную поддержку.", si: "අනාගතයේදීද ඔබේ නොවෙනස් වූ අනුග්‍රහය අපේක්ෂා කරමු." },
        choices: [
          "今後の支援を求めている",
          "商品の値上げを伝えている",
          "サービスを終了することを伝えている",
          "会社を閉鎖することを伝えている",
        ],
        answer: 0,
        explanation:
          { id: "変わらぬ = tidak berubah, ご愛顧 = dukungan pelanggan, 賜ります = mohon diberikan", en: "変わらぬ = unchanging, ご愛顧 = patronage/support, 賜ります = to receive (humble)", ja: "変わらぬ＝変わらぬ、ご愛顧＝ご愛顧、賜ります＝賜ります", zh: "変わらぬ＝一如既往，ご愛顧＝惠顾，賜ります＝承蒙赐予", ko: "変わらぬ＝변함없는, ご愛顧＝애정 어린 성원, 賜ります＝받다（겸양어）", vi: "変わらぬ = không đổi, ご愛顧 = sự ủng hộ, 賜ります = nhận được (khiêm nhường)", my: "変わらぬ = မပြောင်းလဲသော, ご愛顧 = ထောက်ခံမှု, 賜ります = ခံယူခြင်း (နှိမ့်ချ)", ne: "変わらぬ = अपरिवर्तित, ご愛顧 = सहयोग, 賜ります = प्राप्त गर्नु (नम्र)", ru: "変わらぬ = неизменный, ご愛顧 = покровительство, 賜ります = получить (скромно)", si: "変わらぬ = නොවෙනස්, ご愛顧 = අනුග්‍රහය, 賜ります = ලැබීම (නිහතමානී)" },
        category: "belanja",
        difficulty: 5,
      },

      // ============================================
      // もんだい5 — Pemahaman Instruksi (5 soal)
      // ============================================
      {
        id: "n1_21",
        title: "もんだい5 — Soal 1",
        jp: "この注意書きをよくお読みいただき、ご不明な点がございましたら、遠慮なく担当者までお問い合わせください。",
        hint: { id: "Mohon baca petunjuk ini dengan baik, dan jika ada yang kurang jelas, jangan ragu untuk menghubungi petugas yang bertanggung jawab.", en: "Please read this notice carefully, and if anything is unclear, don't hesitate to contact the person in charge.", ja: "こちらの注意書きをよくお読みいただき、ご不明な点がございましたら、遠慮なく担当者までお問い合わせください。", zh: "请仔细阅读此说明，如有不清楚的地方，请随时联系负责人。", ko: "이 안내문을 잘 읽어주시고, 궁금한 점이 있으시면 주저하지 마시고 담당자에게 문의해 주세요.", vi: "Xin hãy đọc kỹ lưu ý này, nếu có điểm nào chưa rõ, xin đừng ngần ngại liên hệ người phụ trách.", my: "ဒီသတိပေးချက်ကို သေချာဖတ်ပြီး ရှင်းလင်းချက်မရှိတာများရှိရင် တွန့်ဆုတ်ခြင်းမရှိဘဲ တာဝန်ခံကို ဆက်သွယ်ပါ။", ne: "यो सूचना राम्ररी पढ्नुहोस्, र केही अस्पष्ट भएमा, संकोच नमानी जिम्मेवार व्यक्तिलाई सम्पर्क गर्नुहोस्।", ru: "Пожалуйста, внимательно прочитайте это уведомление, и если что-то неясно, не стесняйтесь обращаться к ответственному лицу.", si: "කරුණාකර මෙම දැන්වීම හොඳින් කියවා, කිසියම් අපැහැදිලි කරුණක් තිබේ නම්, පසුබට නොවී වගකිව යුතු පුද්ගලයා අමතන්න." },
        choices: [
          "注意書きを読んでから問い合わせるよう指示している",
          "注意書きを読む必要はないと伝えている",
          "担当者に連絡する必要はないと伝えている",
          "問い合わせを禁止している",
        ],
        answer: 0,
        explanation:
          { id: "注意書き = petunjuk, ご不明な点 = hal yang kurang jelas, 遠慮なく = jangan ragu", en: "注意書き = notice, ご不明な点 = unclear points, 遠慮なく = without hesitation", ja: "注意書き＝注意書き、ご不明な点＝ご不明な点、遠慮なく＝遠慮なく", zh: "注意書き＝说明，ご不明な点＝不清楚的地方，遠慮なく＝不客气", ko: "注意書き＝안내문, ご不明な点＝궁금한 점, 遠慮なく＝주저 말고", vi: "注意書き = lưu ý, ご不明な点 = điểm chưa rõ, 遠慮なく = không ngần ngại", my: "注意書き = သတိပေးချက်, ご不明な点 = ရှင်းလင်းချက်မရှိမှု, 遠慮なく = တွန့်ဆုတ်ခြင်းမရှိဘဲ", ne: "注意書き = सूचना, ご不明な点 = अस्पष्ट बिन्दु, 遠慮なく = संकोच नगरी", ru: "注意書き = уведомление, ご不明な点 = неясные моменты, 遠慮なく = без колебаний", si: "注意書き = දැන්වීම, ご不明な点 = අපැහැදිලි කරුණු, 遠慮なく = පසුබට නොවී" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_22",
        title: "もんだい5 — Soal 2",
        jp: "送信前に、必ずファイルの内容をご確認の上、添付ファイルが正しく添付されているかもご確認ください。",
        hint: { id: "Sebelum mengirim, pastikan untuk memeriksa isi file dan juga memastikan file terlampir dengan benar.", en: "Before sending, be sure to check the file contents and also make sure the attached file is correct.", ja: "送信前に、ファイルの内容をご確認いただき、添付ファイルが正しいことも確かめてください。", zh: "发送前，请确认文件内容，同时确保附件正确无误。", ko: "전송 전에 파일 내용을 확인하시고 첨부파일이 올바른지도 확인해 주세요.", vi: "Trước khi gửi, hãy kiểm tra nội dung file và cũng xác nhận file đính kèm chính xác.", my: "ပို့ခြင်းမပြုမီ ဖိုင်အကြောင်းအရာကို စစ်ဆေးပြီး ပူးတွဲဖိုင်မှန်ကန်မှုကိုလည်း သေချာအောင်လုပ်ပါ။", ne: "पठाउनु अघि, फाइलको सामग्री जाँच गर्नुहोस् र संलग्न फाइल सही छ भनी पनि सुनिश्चित गर्नुहोस्।", ru: "Перед отправкой обязательно проверьте содержимое файла, а также убедитесь, что вложенный файл правильный.", si: "යැවීමට පෙර, ගොනු අන්තර්ගතය පරීක්ෂා කර, ඇමුණුම නිවැරදිද යන්නද තහවුරු කරන්න." },
        choices: [
          "ファイルの確認と添付の確認を指示している",
          "ファイルを確認せずに送信するよう指示している",
          "添付ファイルは確認不要と指示している",
          "送信前に何も確認する必要はない",
        ],
        answer: 0,
        explanation:
          { id: "送信前に = sebelum mengirim, ご確認 = periksa, 添付ファイル = file terlampir", en: "送信前に = before sending, ご確認 = to check, 添付ファイル = attached file", ja: "送信前に＝送信前に、ご確認＝ご確認、添付ファイル＝添付ファイル", zh: "送信前に＝发送前，ご確認＝确认，添付ファイル＝附件", ko: "送信前に＝전송 전에, ご確認＝확인, 添付ファイル＝첨부파일", vi: "送信前に = trước khi gửi, ご確認 = kiểm tra, 添付ファイル = file đính kèm", my: "送信前に = ပို့ခြင်းမပြုမီ, ご確認 = စစ်ဆေးခြင်း, 添付ファイル = ပူးတွဲဖိုင်", ne: "送信前に = पठाउनु अघि, ご確認 = जाँच, 添付ファイル = संलग्न फाइल", ru: "送信前に = перед отправкой, ご確認 = проверка, 添付ファイル = вложенный файл", si: "送信前に = යැවීමට පෙර, ご確認 = තහවුරු කිරීම, 添付ファイル = ඇමුණුම" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_23",
        title: "もんだい5 — Soal 3",
        jp: "この書類は、各部署の責任者が自署の上、総務部まで提出してください。なお、提出期限は今月の末日までとなっております。",
        hint: { id: "Dokumen ini harus ditandatangani oleh kepala masing-masing departemen dan diserahkan ke bagian umum. Batas waktu penyerahan adalah akhir bulan ini.", en: "This document must be signed by the head of each department and submitted to the general affairs department. The submission deadline is the end of this month.", ja: "この書類は各部署の責任者が署名し、総務部へ提出してください。提出期限は今月末です。", zh: "这份文件请各部门负责人签字后提交至总务部。提交截止日期为本月底。", ko: "이 서류는 각 부서 책임자가 서명하여 총무부에 제출해 주세요. 제출 기한은 이번 달 말입니다.", vi: "Tài liệu này cần được trưởng mỗi bộ phận ký tên và nộp cho phòng tổng vụ. Hạn nộp là cuối tháng này.", my: "ဒီစာရွက်ကို ဌာနတစ်ခုစီရဲ့ တာဝန်ခံက လက်မှတ်ရေးပြီး အထွေထွေရေးရာဌာနကို တင်ပြပါ။ တင်ပြရမည့်သတ်မှတ်ရက်က ဒီလကုန်ပါ။", ne: "यो कागजात प्रत्येक विभागका प्रमुखले हस्ताक्षर गरी सामान्य प्रशासन विभागमा पेश गर्नुहोस्। पेश गर्ने अन्तिम समय यस महिनाको अन्त्य हो।", ru: "Этот документ должен быть подписан руководителем каждого отдела и подан в общий отдел. Срок подачи — до конца этого месяца.", si: "මෙම ලේඛනය එක් එක් අංශයේ ප්‍රධානියා විසින් අත්සන් කර පොදු කටයුතු අංශයට භාර දිය යුතුයි. ඉදිරිපත් කිරීමේ අවසන් දිනය මේ මාසේ අගයි." },
        choices: [
          "責任者の署名が必要で、期限は今月末だ",
          "署名は不要で、期限は来月だ",
          "責任者以外の署名でも良い",
          "提出期限は特にない",
        ],
        answer: 0,
        explanation:
          { id: "自署 = tanda tangan sendiri, 総務部 = bagian umum, 提出期限 = batas waktu penyerahan", en: "自署 = personal signature, 総務部 = general affairs department, 提出期限 = submission deadline", ja: "自署＝自署、総務部＝総務部、提出期限＝提出期限", zh: "自署＝亲笔签名，総務部＝总务部，提出期限＝提交截止日", ko: "自署＝자필 서명, 総務部＝총무부, 提出期限＝제출 기한", vi: "自署 = tự ký tên, 総務部 = phòng tổng vụ, 提出期限 = hạn nộp", my: "自署 = ကိုယ်တိုင်လက်မှတ်ရေးခြင်း, 総務部 = အထွေထွေရေးရာဌာန, 提出期限 = တင်ပြရမည့်သတ်မှတ်ရက်", ne: "自署 = आफ्नै हस्ताक्षर, 総務部 = सामान्य प्रशासन विभाग, 提出期限 = पेश गर्ने अन्तिम समय", ru: "自署 = личная подпись, 総務部 = отдел общих дел, 提出期限 = срок подачи", si: "自署 = පුද්ගලික අත්සන, 総務部 = පොදු කටයුතු අංශය, 提出期限 = ඉදිරිපත් කිරීමේ අවසන් දිනය" },
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_24",
        title: "もんだい5 — Soal 4",
        jp: "本製品をご使用になる前に、必ず安全上の注意事項をよくお読みになり、正しい使用方法を守ってご使用ください。",
        hint: { id: "Sebelum menggunakan produk ini, pastikan untuk membaca petunjuk keselamatan dengan baik dan ikuti cara penggunaan yang benar.", en: "Before using this product, be sure to read the safety instructions carefully and follow the correct usage method.", ja: "この製品を使用する前に、安全上の注意事項をよくお読みになり、正しい使用方法に従ってください。", zh: "使用本产品前，请仔细阅读安全注意事项，并遵循正确的使用方法。", ko: "이 제품을 사용하기 전에 안전상의 주의사항을 잘 읽으시고 올바른 사용법을 따라주세요.", vi: "Trước khi sử dụng sản phẩm này, hãy đọc kỹ các lưu ý an toàn và tuân theo cách sử dụng đúng.", my: "ဒီထုတ်ကုန်ကို မသုံးမီ ဘေးကင်းရေးသတိပေးချက်များကို သေချာဖတ်ပြီး မှန်ကန်တဲ့အသုံးပြုနည်းကို လိုက်နာပါ။", ne: "यो उत्पादन प्रयोग गर्नुअघि, सुरक्षा सावधानीहरू राम्ररी पढ्नुहोस् र सही प्रयोग विधि पालना गर्नुहोस्।", ru: "Перед использованием этого продукта внимательно прочитайте меры безопасности и следуйте правильному способу использования.", si: "මෙම නිෂ්පාදනය භාවිත කිරීමට පෙර, ආරක්ෂක අවවාද හොඳින් කියවා නිවැරදි භාවිත ක්‍රමය අනුගමනය කරන්න." },
        choices: [
          "安全上の注意事項を読んでから使用するよう指示している",
          "注意事項を読まずに使用しても良い",
          "使用方法は自由で良い",
          "安全確認は不要だ",
        ],
        answer: 0,
        explanation:
          { id: "安全上の注意事項 = petunjuk keselamatan, お読みになり = baca, 正しい使用方法 = cara penggunaan yang benar", en: "安全上の注意事項 = safety precautions, お読みになり = to read (honorific), 正しい使用方法 = correct usage method", ja: "安全上の注意事項＝安全上の注意事項、お読みになり＝お読みになり、正しい使用方法＝正しい使用方法", zh: "安全上の注意事項＝安全注意事项，お読みになり＝阅读（敬语），正しい使用方法＝正确使用方法", ko: "安全上の注意事項＝안전상의 주의사항, お読みになり＝읽으시고（존경어）, 正しい使用方法＝올바른 사용법", vi: "安全上の注意事項 = lưu ý an toàn, お読みになり = đọc (kính ngữ), 正しい使用方法 = cách sử dụng đúng", my: "安全上の注意事項 = ဘေးကင်းရေးသတိပေးချက်, お読みになり = ဖတ်ခြင်း (ဂုဏ်ပြု), 正しい使用方法 = မှန်ကန်တဲ့အသုံးပြုနည်း", ne: "安全上の注意事項 = सुरक्षा सावधानी, お読みになり = पढ्नु (सम्मानसूचक), 正しい使用方法 = सही प्रयोग विधि", ru: "安全上の注意事項 = меры безопасности, お読みになり = прочитать (почтительно), 正しい使用方法 = правильный способ использования", si: "安全上の注意事項 = ආරක්ෂක අවවාද, お読みになり = කියවීම (ගෞරවනීය), 正しい使用方法 = නිවැරදි භාවිත ක්‍රමය" },
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n1_25",
        title: "もんだい5 — Soal 5",
        jp: "このたびのシステム更新に伴い、一時的にサービスがご利用いただけない時間帯がございます。ご迷惑をおかけいたしますが、何卒ご了承くださいますようお願い申し上げます。",
        hint: { id: "Sehubungan dengan pembaruan sistem kali ini, ada waktu dimana layanan tidak dapat digunakan. Kami mohon maaf atas ketidaknyamanannya dan memohon pengertian Anda.", en: "Regarding this system update, there will be times when the service is unavailable. We apologize for the inconvenience and ask for your understanding.", ja: "今回のシステム更新に伴い、サービスをご利用いただけない時間帯がございます。ご不便をおかけしますが、ご了承ください。", zh: "随着本次系统更新，将有一段时间无法使用服务。给您带来不便，敬请谅解。", ko: "이번 시스템 업데이트에 따라 서비스를 이용하실 수 없는 시간대가 있습니다. 불편을 드려 죄송하지만 양해 부탁드립니다.", vi: "Cùng với việc cập nhật hệ thống lần này, sẽ có khoảng thời gian không thể sử dụng dịch vụ. Xin lỗi vì sự bất tiện, mong quý vị thông cảm.", my: "ဒီစနစ်အသစ်ပြောင်းလဲမှုနဲ့အတူ ဝန်ဆောင်မှုကို အသုံးပြုလို့မရတဲ့ အချိန်ကာလများရှိပါလိမ့်မယ်။ အနှောင့်အယှက်ဖြစ်စေမှာ တောင်းပန်ပါတယ်၊ နားလည်ပေးပါ။", ne: "यस पटकको प्रणाली अद्यावधिकसँगै, सेवा प्रयोग गर्न नसकिने समय अवधि हुनेछ। असुविधाको लागि माफी चाहन्छौं, बुझ्नुहोस्।", ru: "В связи с этим обновлением системы будут периоды, когда сервис будет недоступен. Приносим извинения за неудобства и просим понимания.", si: "මෙම පද්ධති යාවත්කාලීන කිරීමත් සමඟ, සේවාව භාවිත කළ නොහැකි කාල පරාසයන් ඇති වේ. අපහසුතාවයට කණගාටුයි, කරුණාකර තේරුම් ගන්න." },
        choices: [
          "システム更新で一時的にサービス停止があることを伝えている",
          "システム更新は行われない",
          "サービスは停止しない",
          "システム更新は完了している",
        ],
        answer: 0,
        explanation:
          { id: "システム更新 = pembaruan sistem, 一時的に = sementara, ご了承ください = mohon pengertian", en: "システム更新 = system update, 一時的に = temporarily, ご了承ください = please understand", ja: "システム更新＝システム更新、一時的に＝一時的に、ご了承ください＝ご了承ください", zh: "システム更新＝系统更新，一時的に＝暂时，ご了承ください＝敬请谅解", ko: "システム更新＝시스템 업데이트, 一時的に＝일시적으로, ご了承ください＝양해 부탁드립니다", vi: "システム更新 = cập nhật hệ thống, 一時的に = tạm thời, ご了承ください = mong thông cảm", my: "システム更新 = စနစ်အသစ်ပြောင်းလဲမှု, 一時的に = ယာယီ, ご了承ください = နားလည်ပေးပါ", ne: "システム更新 = प्रणाली अद्यावधिक, 一時的に = अस्थायी रूपमा, ご了承ください = बुझ्नुहोस्", ru: "システム更新 = обновление системы, 一時的に = временно, ご了承ください = просим понимания", si: "システム更新 = පද්ධති යාවත්කාලීන කිරීම, 一時的に = තාවකාලිකව, ご了承ください = කරුණාකර තේරුම් ගන්න" },
        category: "kerja",
        difficulty: 5,
      },
    ],
  },
};

// ══════════════════════════════════════════════
// WEB SPEECH API — TTS ENGINE
// ══════════════════════════════════════════════

const TTS = (() => {
  const synth = window.speechSynthesis;
  let currentUtterance = null;

  // Deteksi apakah kita jalan sebagai app native (Capacitor Android/iOS).
  // Kalau iya, dan plugin @capacitor-community/text-to-speech sudah
  // terpasang (npm install + npx cap sync), pakai TTS native — jauh lebih
  // reliable daripada Web Speech API yang sering tidak didukung WebView.
  function getNativeTTS() {
    return (
      window.Capacitor &&
      window.Capacitor.isNativePlatform &&
      window.Capacitor.isNativePlatform() &&
      window.Capacitor.Plugins &&
      window.Capacitor.Plugins.TextToSpeech
    );
  }

  // Cari suara Jepang terbaik, dengan fallback bertahap (khusus jalur Web
  // Speech API / browser desktop)
  function getJapaneseVoice(preferFemale) {
    if (!synth) return null;
    const voices = synth.getVoices();
    const jaVoices = voices.filter((v) => v.lang.startsWith("ja"));
    if (jaVoices.length === 0) return null;

    if (preferFemale) {
      // Prioritas: nama mengandung kata wanita → Kyoko → Google 日本語 → index 0
      return (
        jaVoices.find((v) => /female|woman|kyoko/i.test(v.name)) ||
        jaVoices.find((v) => /google 日本語/i.test(v.name)) ||
        jaVoices[0]
      );
    } else {
      // Prioritas: nama mengandung kata pria → Otoya/Hattori → voice index 1 (kalau ada) → index 0
      return (
        jaVoices.find((v) => /male|man|otoya|hattori/i.test(v.name)) ||
        (jaVoices.length > 1 ? jaVoices[1] : jaVoices[0])
      );
    }
  }

  function stop() {
    const native = getNativeTTS();
    if (native) {
      native.stop().catch(() => {});
      currentUtterance = null;
      return;
    }
    // synth bisa undefined kalau WebView tidak mendukung Web Speech API —
    // jangan sampai ini bikin seluruh navigasi (showScreen) macet gara-gara
    // error di sini.
    if (!synth) return;
    synth.cancel();
    currentUtterance = null;
  }

  function speak(text, options = {}) {
    stop();

    const native = getNativeTTS();
    if (native) {
      options.onStart && options.onStart();
      native
        .speak({
          text,
          lang: "ja-JP",
          rate: options.rate ?? 0.9,
          // Pitch sebagai pembeda gender: Pria → rendah, Wanita → normal-tinggi
          pitch: options.female ? 1.2 : 0.7,
          volume: 1.0,
          category: "ambient",
        })
        .catch((err) => {
          console.warn("TTS native error:", err);
        })
        .finally(() => {
          currentUtterance = null;
          options.onEnd && options.onEnd();
        });
      return;
    }

    // ===== Fallback: Web Speech API (dipakai saat testing di browser desktop) =====
    if (!synth) {
      console.warn("Web Speech API tidak didukung di browser/WebView ini.");
      options.onEnd && options.onEnd();
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = options.rate ?? 0.9;
    utter.pitch = options.female ? 1.2 : 0.7;

    const setVoiceAndSpeak = () => {
      const voice = getJapaneseVoice(options.female);
      if (voice) utter.voice = voice;

      utter.onstart = () => options.onStart && options.onStart();
      utter.onend = () => {
        currentUtterance = null;
        options.onEnd && options.onEnd();
      };
      utter.onerror = (e) => {
        currentUtterance = null;
        if (e.error !== "interrupted") console.warn("TTS error:", e.error);
        options.onEnd && options.onEnd();
      };

      currentUtterance = utter;
      synth.speak(utter);
    };

    if (synth.getVoices().length > 0) {
      setVoiceAndSpeak();
    } else {
      synth.onvoiceschanged = () => {
        synth.onvoiceschanged = null;
        setVoiceAndSpeak();
      };
    }
  }

  return { speak, stop };
})();

// ══════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════
let state = {
  totalAnswered: 0,
  totalCorrect: 0,
  streak: 0,
  points: 0,
  // quiz
  quizMode: "ujian",
  quizLevel: "N5",
  quizCat: "Semua",
  quizQuestions: [],
  quizIndex: 0,
  quizCorrect: 0,
  quizWrong: 0,
  quizPts: 0,
  quizLog: [],
  selected: null,
  answered: false,
  plays: 0,
  audioSpeed: 1,
  audioVoice: "Wanita",
  // jlpt
  jlptLevel: "N5",
  jlptCat: "もんだい1",
  // vocab (mode belajar)
  vocabLevel: "N5",
  vocabCat: null, // null = akan di-set saat render
  // conversation
  convLevel: "N5",
  convCat: null, // null = akan di-set saat render
  timerInterval: null,
  timerLeft: 30,
};

// ══════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════
function showScreen(name) {
  TTS.stop();
  convAllPlaying = false;
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("screen-" + name).classList.add("active");
  window.scrollTo(0, 0);
}

function goHome(e) {
  if (e) e.preventDefault();
  showScreen("home");
}

/**
 * Tombol "← Kembali" di header atas dipakai di semua screen (home, jlpt,
 * conv, vocab, quiz, dll). Sebelumnya link ini selalu ke index.html, jadi
 * waktu user lagi di screen selain home (misal JLPT), klik tombol ini
 * langsung loncat ke index — skip halaman Listening (home).
 *
 * Sekarang: kalau screen aktif BUKAN home, arahkan ke home dulu (return
 * false supaya link <a href="index.html"> tidak dieksekusi). Kalau screen
 * aktif MEMANG home, biarkan link jalan normal ke index.html.
 */
function handleHeaderBack(e) {
  const activeScreen = document.querySelector(".screen.active");
  const isHome = !activeScreen || activeScreen.id === "screen-home";

  if (!isHome) {
    e.preventDefault();
    showScreen("home");
    return false;
  }

  return true; // biarkan navigasi ke index.html berjalan normal
}

// ══════════════════════════════════════════════
// VOCAB — MODE BELAJAR (dengan level + kategori)
// ══════════════════════════════════════════════

/** Kembalikan array nama kategori untuk level tertentu */
function getVocabCatsForLevel(level) {
  return Object.keys(VOCAB_CATS).filter(
    (key) => VOCAB_CATS[key].level === level,
  );
}

/** Nama tampilan kategori: hilangkan prefix level (N4_, N3_, dst.) */
function vocabCatLabel(cat, level) {
  const data = VOCAB_CATS[cat];
  if (data && data.catLabel) return tl(data.catLabel);
  return cat.replace(level + "_", "");
}

function goToVocab() {
  // Sync level tab UI
  document.querySelectorAll("#vocab-level-selector .lvl-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.level === state.vocabLevel);
  });

  _refreshVocabCats();
  showScreen("vocab");
}

function selectVocabLevel(level, el) {
  state.vocabLevel = level;
  state.vocabCat = null; // reset agar ambil default level baru

  document
    .querySelectorAll("#vocab-level-selector .lvl-tab")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");

  _refreshVocabCats();
}

function _refreshVocabCats() {
  const cats = getVocabCatsForLevel(state.vocabLevel);

  if (cats.length === 0) {
    document.getElementById(
      "vocab-tabs",
    ).innerHTML = `<div style="color:var(--muted);padding:1rem;">${t(
      "lst_emptyVocabLevel",
      { level: state.vocabLevel },
    )}</div>`;
    document.getElementById("vocab-cat-desc").textContent = "";
    document.getElementById("vocab-list").innerHTML = "";
    return;
  }

  // Pastikan vocabCat valid untuk level ini
  if (!cats.includes(state.vocabCat)) {
    state.vocabCat = cats[0];
  }

  // Render tab kategori (tampilkan label tanpa prefix level)
  document.getElementById("vocab-tabs").innerHTML = cats
    .map(
      (cat) =>
        `<button class="tab-btn ${cat === state.vocabCat ? "active" : ""}"
           onclick="selectVocabCat('${cat}',this)">${vocabCatLabel(
          cat,
          state.vocabLevel,
        )}</button>`,
    )
    .join("");

  renderVocabList(state.vocabCat);
}

function selectVocabCat(cat, el) {
  state.vocabCat = cat;
  document
    .querySelectorAll("#vocab-tabs .tab-btn")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  renderVocabList(cat);
}

function renderVocabList(cat) {
  const data = VOCAB_CATS[cat];
  if (!data) return;
  document.getElementById("vocab-cat-desc").textContent = tl(data.desc);
  document.getElementById("vocab-list").innerHTML = data.items
    .map(
      (item, i) => `
    <div class="vocab-card" id="vocab-card-${i}">
      <div class="vocab-jp">${item.jp}</div>
      <div class="vocab-info">
        <div class="vocab-meaning">${tl(item.meaning)}</div>
        <div class="vocab-romaji">${item.romaji}</div>
      </div>
      <button class="vocab-play-btn" id="vplay-${i}" onclick="playVocab(${i})" aria-label="${t(
        "lst_playAudioAria",
      )} ${item.jp}">
        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
      </button>
    </div>`,
    )
    .join("");
}

let vocabPlaying = -1;
function playVocab(i) {
  if (vocabPlaying === i) {
    TTS.stop();
    _resetVocabBtn(i);
    vocabPlaying = -1;
    return;
  }
  if (vocabPlaying >= 0) _resetVocabBtn(vocabPlaying);

  vocabPlaying = i;
  const btn = document.getElementById(`vplay-${i}`);
  const card = document.getElementById(`vocab-card-${i}`);
  btn.classList.add("playing");
  if (card) card.classList.add("playing");
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;

  const cat = VOCAB_CATS[state.vocabCat];
  const text = cat.items[i].jp;

  TTS.speak(text, {
    rate: state.audioSpeed,
    female: state.audioVoice === "Wanita",
    onEnd: () => {
      if (vocabPlaying === i) {
        _resetVocabBtn(i);
        vocabPlaying = -1;
      }
    },
  });
}

function _resetVocabBtn(i) {
  const btn = document.getElementById(`vplay-${i}`);
  const card = document.getElementById(`vocab-card-${i}`);
  if (btn) {
    btn.classList.remove("playing");
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>`;
  }
  if (card) card.classList.remove("playing");
}

// ══════════════════════════════════════════════
// CONVERSATION — MODE BELAJAR (dengan level + kategori)
// ══════════════════════════════════════════════

function goToConv() {
  // Sync level tab UI
  document.querySelectorAll("#conv-level-selector .lvl-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.level === state.convLevel);
  });

  _refreshConvTabs();
  showScreen("conv");
}

function selectConvLevel(level, el) {
  state.convLevel = level;
  document
    .querySelectorAll("#conv-level-selector .lvl-tab")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  _refreshConvTabs();
}

function _refreshConvTabs() {
  const byLevel = CONV_DATA.filter((c) => c.level === state.convLevel);

  if (byLevel.length === 0) {
    document.getElementById("conv-cat-selector").innerHTML = "";
    document.getElementById(
      "conv-tabs",
    ).innerHTML = `<div style="color:var(--muted);padding:1rem;">${t(
      "lst_emptyConvLevel",
      { level: state.convLevel },
    )}</div>`;
    document.getElementById("conv-player").innerHTML = `
      <div style="text-align:center;padding:2rem;color:var(--muted);">
        <div style="font-size:2rem;margin-bottom:0.5rem;">💬</div>
        <div>${t("lst_convNotAvailable", { level: state.convLevel })}<br>${t(
      "lst_tryOtherLevel",
    )}</div>
      </div>`;
    return;
  }

  // Kumpulkan kategori unik (pakai id sebagai key stabil, label ditampilkan via tl())
  const cats = [
    ...new Set(byLevel.map((c) => c.cat && c.cat.id).filter(Boolean)),
  ];

  // Pastikan convCat valid
  if (!cats.includes(state.convCat)) {
    state.convCat = cats[0];
  }

  // Render selector kategori
  const catSelector = document.getElementById("conv-cat-selector");
  if (catSelector) {
    catSelector.innerHTML = cats
      .map((catId) => {
        const sample = byLevel.find((c) => c.cat && c.cat.id === catId);
        return `<button class="cat-chip ${
          catId === state.convCat ? "active" : ""
        }"
             onclick="selectConvCat('${catId}',this)">${tl(
          sample.cat,
        )}</button>`;
      })
      .join("");
  }

  _refreshConvTitles();
}

function selectConvCat(cat, el) {
  state.convCat = cat;
  document
    .querySelectorAll("#conv-cat-selector .cat-chip")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  _refreshConvTitles();
}

function _refreshConvTitles() {
  const tabs = document.getElementById("conv-tabs");
  const filtered = CONV_DATA.filter(
    (c) => c.level === state.convLevel && c.cat && c.cat.id === state.convCat,
  );

  if (filtered.length === 0) {
    tabs.innerHTML = `<div style="color:var(--muted);padding:0.5rem;">${t(
      "lst_emptyConvCat",
    )}</div>`;
    document.getElementById("conv-player").innerHTML = "";
    return;
  }

  tabs.innerHTML = filtered
    .map(
      (c, i) =>
        `<button class="cat-chip ${
          i === 0 ? "active" : ""
        }" onclick="selectConv(${i},this)">${tl(c.title)}</button>`,
    )
    .join("");

  const firstIdx = CONV_DATA.indexOf(filtered[0]);
  renderConvPlayer(firstIdx);
}

function selectConv(i, el) {
  const filtered = CONV_DATA.filter(
    (c) => c.level === state.convLevel && c.cat && c.cat.id === state.convCat,
  );
  if (!filtered[i]) return;
  const originalIndex = CONV_DATA.indexOf(filtered[i]);

  document
    .querySelectorAll("#conv-tabs .cat-chip")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  renderConvPlayer(originalIndex);
}

function renderConvPlayer(i) {
  const conv = CONV_DATA[i];
  const player = document.getElementById("conv-player");

  if (!conv) {
    player.innerHTML = `<div style="color:var(--muted);padding:1rem;">${t(
      "lst_convNotFound",
    )}</div>`;
    return;
  }

  // Tangani baris kosong
  const lines = conv.lines || [];
  const dialogHTML =
    lines.length === 0
      ? `<div style="color:var(--muted);padding:1rem;text-align:center;">
           ${t("lst_dialogNotAvailable")}
         </div>`
      : lines
          .map(
            (l, li) => `
          <div class="dialog-line" id="dline-${i}-${li}" onclick="playDialogLine(${i},${li})">
            <span class="dialog-speaker ${
              l.speaker === "A" ? "speaker-a" : "speaker-b"
            }">${l.speaker}</span>
            <div class="dialog-content">
              <div class="dialog-jp">${l.jp}</div>
              <div class="dialog-reading">${l.reading || ""}</div>
            </div>
            <span class="dialog-play-icon">▶</span>
          </div>`,
          )
          .join("");

  const transHTML =
    lines.length === 0
      ? ""
      : lines
          .map(
            (l) =>
              `<div class="translation-line"><strong>${l.speaker}:</strong> ${
                tl(l.id) || ""
              }</div>`,
          )
          .join("");

  player.innerHTML = `
    <div class="conv-card">
      <div class="conv-header" onclick="toggleConvBody(this)">
        <div>
          <div class="conv-title">${tl(conv.title)}</div>
          <div class="conv-badge">${conv.badge || conv.level || ""}</div>
        </div>
        <span style="color:var(--muted);font-size:1.2rem" class="conv-toggle">▼</span>
      </div>
      <div class="conv-body">
        <div class="conv-play-all">
          <button class="play-all-btn" onclick="playAllConv(${i})" ${
    lines.length === 0 ? "disabled" : ""
  }>
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
            ${t("lst_playAllBtn")}
          </button>
          <span class="play-all-label">${t("lst_dialogLineCount", {
            n: lines.length,
          })}</span>
        </div>
        <div class="dialog-list">${dialogHTML}</div>
        ${
          lines.length > 0
            ? `
        <button class="show-translation-btn" onclick="toggleTranslation(this, ${i})">${t(
                "lst_showTranslationBtn",
              )}</button>
        <div class="translation-box" id="trans-box-${i}">${transHTML}</div>
        `
            : ""
        }
      </div>
    </div>
  `;
}

function toggleConvBody(header) {
  const body = header.nextElementSibling;
  const tog = header.querySelector(".conv-toggle");
  if (body.style.display === "none") {
    body.style.display = "block";
    tog.style.transform = "";
  } else {
    body.style.display = "none";
    tog.style.transform = "rotate(-90deg)";
  }
}

let convActiveLine = null;
let convAllPlaying = false;

function _setDialogLineActive(el, active) {
  if (active) {
    if (convActiveLine) convActiveLine.classList.remove("active-line");
    el.classList.add("active-line");
    convActiveLine = el;
  } else {
    el.classList.remove("active-line");
    if (convActiveLine === el) convActiveLine = null;
  }
}

function playDialogLine(ci, li) {
  TTS.stop();
  convAllPlaying = false;

  const lines = CONV_DATA[ci]?.lines || [];
  if (!lines[li]) return;
  const el = document.getElementById(`dline-${ci}-${li}`);
  if (el) _setDialogLineActive(el, true);

  TTS.speak(lines[li].jp, {
    rate: state.audioSpeed,
    female: li % 2 === 1,
    onEnd: () => el && _setDialogLineActive(el, false),
  });
}

function playAllConv(convIdx) {
  TTS.stop();
  convAllPlaying = true;
  const lines = CONV_DATA[convIdx]?.lines || [];

  function playLine(li) {
    if (!convAllPlaying || li >= lines.length) {
      convAllPlaying = false;
      return;
    }
    const el = document.getElementById(`dline-${convIdx}-${li}`);
    if (el) _setDialogLineActive(el, true);

    TTS.speak(lines[li].jp, {
      rate: state.audioSpeed,
      female: li % 2 === 1,
      onEnd: () => {
        if (el) _setDialogLineActive(el, false);
        setTimeout(() => playLine(li + 1), 400);
      },
    });
  }

  playLine(0);
}

function toggleTranslation(btn, i) {
  const box = document.getElementById(`trans-box-${i}`);
  if (!box) return;
  const open = box.classList.toggle("open");
  btn.textContent = open
    ? t("lst_hideTranslationBtn")
    : t("lst_showTranslationBtn");
}

// ══════════════════════════════════════════════
// JLPT
// ══════════════════════════════════════════════
function renderJLPTCats(cats) {
  document.getElementById("jlpt-cats").innerHTML = cats
    .map(
      (c) =>
        `<button class="cat-chip ${
          c === state.jlptCat ? "active" : ""
        }" onclick="selectJLPTCat('${c}',this)">${c}</button>`,
    )
    .join("");
}

function selectJLPTCat(cat, el) {
  state.jlptCat = cat;
  document
    .querySelectorAll("#jlpt-cats .cat-chip")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  renderJLPTList();
}

function renderJLPTList() {
  const data = JLPT_DATA[state.jlptLevel];
  if (!data) return;

  const items = data.items.filter(
    (it) =>
      state.jlptCat === data.cats[0] || it.title.startsWith(state.jlptCat),
  );

  document.getElementById("jlpt-list").innerHTML = items
    .map((item, cardIndex) => {
      const opts = item.choices
        .map(
          (opt, oi) =>
            `<button class="jlpt-choice jlpt-choice-${cardIndex}"
               onclick="answerJLPT(${cardIndex},${oi},${item.answer})">${opt}</button>`,
        )
        .join("");
      return `
      <div class="jlpt-card">
        <div class="jlpt-card-header">
          <span class="jlpt-num">No. ${cardIndex + 1}</span>
          <button class="jlpt-play-btn" id="jplay-${cardIndex}" onclick="playJLPT(${cardIndex})">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
          </button>
        </div>
        <div class="jlpt-q-text" id="jtext-${cardIndex}" style="display:none">${
        item.jp
      }</div>
        <div class="jlpt-hint" id="jhint-${cardIndex}" style="display:none">${
        tl(item.hint) || ""
      }</div>
        <div class="jlpt-question">${jlptTitle(item.title)}</div>
        <div class="jlpt-choices">${opts}</div>
        <div class="jlpt-feedback" id="jlpt-feedback-${cardIndex}" style="display:none"></div>
      </div>`;
    })
    .join("");
}

let jPlayActive = -1;
function playJLPT(i) {
  const data = JLPT_DATA[state.jlptLevel];
  if (!data) return;

  const items = data.items.filter(
    (it) =>
      state.jlptCat === data.cats[0] || it.title.startsWith(state.jlptCat),
  );
  const item = items[i];

  if (jPlayActive === i) {
    TTS.stop();
    _resetJBtn(i);
    jPlayActive = -1;
    return;
  }
  if (jPlayActive >= 0) _resetJBtn(jPlayActive);
  jPlayActive = i;

  const btn = document.getElementById(`jplay-${i}`);
  if (btn) {
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
    btn.classList.add("playing");
  }

  if (!item) {
    _resetJBtn(i);
    jPlayActive = -1;
    return;
  }

  TTS.speak(item.jp, {
    rate: state.audioSpeed,
    female: state.audioVoice === "Wanita",
    onEnd: () => {
      if (jPlayActive === i) {
        _resetJBtn(i);
        jPlayActive = -1;
      }
    },
  });
}

function _resetJBtn(i) {
  const btn = document.getElementById(`jplay-${i}`);
  if (btn) {
    btn.classList.remove("playing");
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>`;
  }
}

function answerJLPT(cardIndex, selectedIndex, correctIndex) {
  const choices = document.querySelectorAll(`.jlpt-choice-${cardIndex}`);
  if (choices.length === 0) return;

  if (choices[0].classList.contains("answered")) {
    const textEl = document.getElementById(`jtext-${cardIndex}`);
    const hintEl = document.getElementById(`jhint-${cardIndex}`);
    if (textEl) textEl.style.display = "block";
    if (hintEl) hintEl.style.display = "block";
    return;
  }

  // Tampilkan teks setelah menjawab
  ["jtext", "jhint"].forEach((id) => {
    const el = document.getElementById(`${id}-${cardIndex}`);
    if (el) {
      el.style.display = "block";
      el.style.opacity = "0";
      setTimeout(() => {
        el.style.transition = "opacity 0.5s ease";
        el.style.opacity = "1";
      }, 50);
    }
  });

  choices.forEach((c) => {
    c.classList.add("answered");
    c.onmouseover = null;
    c.onmouseout = null;
  });

  const isCorrect = selectedIndex === correctIndex;
  const feedbackDiv = document.getElementById(`jlpt-feedback-${cardIndex}`);

  // Highlight pilihan
  choices[selectedIndex].classList.add(isCorrect ? "correct" : "wrong");
  choices[selectedIndex].style.borderColor = isCorrect
    ? "var(--green)"
    : "var(--red)";
  choices[selectedIndex].style.background = isCorrect
    ? "rgba(6,214,160,0.15)"
    : "rgba(239,35,60,0.12)";
  choices[selectedIndex].innerHTML += isCorrect
    ? ` ✅ <span style="color:var(--green);font-weight:700;">(${t(
        "lst_correctLabel",
      )}!)</span>`
    : ` ❌ <span style="color:var(--red);font-weight:700;">(${t(
        "lst_wrongLabel",
      )})</span>`;

  if (!isCorrect) {
    choices[correctIndex].classList.add("correct");
    choices[correctIndex].style.borderColor = "var(--green)";
    choices[correctIndex].style.background = "rgba(6,214,160,0.15)";
    choices[
      correctIndex
    ].innerHTML += ` ✅ <span style="color:var(--green);font-weight:700;">${t(
      "lst_answerCorrectTag",
    )}</span>`;
  }

  if (feedbackDiv) {
    feedbackDiv.style.display = "block";
    if (isCorrect) {
      feedbackDiv.style.background = "rgba(6,214,160,0.1)";
      feedbackDiv.style.border = "1px solid var(--green)";
      feedbackDiv.style.color = "var(--green)";
      feedbackDiv.innerHTML = `✅ <strong>${t(
        "lst_answerCorrectBold",
      )}</strong>`;
    } else {
      feedbackDiv.style.background = "rgba(239,35,60,0.1)";
      feedbackDiv.style.border = "1px solid var(--red)";
      feedbackDiv.style.color = "var(--red)";
      feedbackDiv.innerHTML = `❌ <strong>${t(
        "lst_answerWrongBold",
      )}</strong><br>
        <span style="font-size:0.8rem;color:var(--text-light);">${t(
          "lst_correctAnswerPrefix",
        )}: ${choices[correctIndex].textContent.trim()}</span>`;
    }

    // Tampilkan penjelasan jika ada
    const data = JLPT_DATA[state.jlptLevel];
    const items = data.items.filter(
      (it) =>
        state.jlptCat === data.cats[0] || it.title.startsWith(state.jlptCat),
    );
    const item = items[cardIndex];
    if (item && tl(item.explanation)) {
      feedbackDiv.innerHTML += `
        <div style="margin-top:0.5rem;padding-top:0.5rem;border-top:1px solid var(--border);font-size:0.8rem;color:var(--accent3);">
          💡 ${tl(item.explanation)}
        </div>`;
    }
  }

  // Update stats
  state.totalAnswered++;
  if (isCorrect) {
    state.totalCorrect++;
    state.points += 10;
    state.streak++;
  } else {
    state.streak = 0;
  }
  updateHomeStats();
}

function goToJLPT(level) {
  state.jlptLevel = level;
  const data = JLPT_DATA[level];
  document.getElementById("jlpt-screen-title").textContent = `JLPT ${level}`;
  document.getElementById("jlpt-hero").textContent = level;
  document.getElementById("jlpt-desc").textContent = t("lst_jlptDescTemplate", {
    level,
  });
  state.jlptCat = data.cats[0];
  renderJLPTCats(data.cats);
  renderJLPTList();
  showScreen("jlpt");
}

// ══════════════════════════════════════════════
// QUIZ SETUP
// ══════════════════════════════════════════════
const LEVELS = ["N5", "N4", "N3", "N2", "N1"];
const CATS_ALL = [
  "Semua",
  "Sekolah",
  "Belanja",
  "Transportasi",
  "Kehidupan",
  "Percakapan",
  "Kosakata",
  "Perkenalan",
];

function renderLevelRow() {
  document.getElementById("level-row").innerHTML = LEVELS.map(
    (l) =>
      `<button class="lvl-btn ${
        l === state.quizLevel ? "active" : ""
      }" onclick="selectLevel('${l}',this)">${l}</button>`,
  ).join("");
}

function renderSetupCats() {
  document.getElementById("setup-cats").innerHTML = CATS_ALL.map(
    (c) =>
      `<button class="cat-chip ${
        c === state.quizCat ? "active" : ""
      }" onclick="selectSetupCat('${c}',this)">${c}</button>`,
  ).join("");
}

function selectLevel(l, el) {
  state.quizLevel = l;
  document
    .querySelectorAll("#level-row .lvl-btn")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  updateQuizInfo();
}

function selectSetupCat(c, el) {
  state.quizCat = c;
  document
    .querySelectorAll("#setup-cats .cat-chip")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  updateQuizInfo();
}

function updateQuizInfo() {
  document.getElementById("qi-mode").textContent = t("lst_qiModeValue");
  document.getElementById("qi-audio").textContent = t("lst_qiAudioValue");
  document.getElementById("qi-help").textContent = t("lst_qiHelpValue");
  const filtered = getFilteredQuestions();
  document.getElementById("qi-count").textContent = `${filtered.length} ${t(
    "lst_questionsUnit",
  )}`;
}

function getFilteredQuestions() {
  let qs = QUIZ_QUESTIONS.filter((q) => q.level === state.quizLevel);
  if (state.quizCat !== "Semua") qs = qs.filter((q) => q.cat === state.quizCat);
  if (qs.length === 0)
    qs = QUIZ_QUESTIONS.filter((q) => q.level === state.quizLevel);
  if (qs.length === 0) qs = QUIZ_QUESTIONS;
  return qs;
}

function startQuiz() {
  state.quizMode = "ujian";
  document.getElementById("setup-title").textContent = t("lst_examScreenTitle");
  renderLevelRow();
  renderSetupCats();
  updateQuizInfo();
  showScreen("quiz-setup");
}

function beginQuiz() {
  const qs = getFilteredQuestions();
  state.quizQuestions = [...qs].sort(() => Math.random() - 0.5);
  state.quizIndex = 0;
  state.quizCorrect = 0;
  state.quizWrong = 0;
  state.quizPts = 0;
  state.quizLog = [];
  showScreen("quiz");
  renderQuestion();
}

// ══════════════════════════════════════════════
// QUIZ SOAL
// ══════════════════════════════════════════════
function renderQuestion() {
  TTS.stop();
  if (audioTimer) clearTimeout(audioTimer);

  const q = state.quizQuestions[state.quizIndex];
  const total = state.quizQuestions.length;
  state.selected = null;
  state.answered = false;
  state.plays = 0;

  document.getElementById("q-cat-badge").textContent = tl(
    QUIZ_CAT_LABELS[q.cat] || q.cat,
  );
  document.getElementById("q-lvl-badge").textContent = q.level;
  document.getElementById("q-counter").textContent = `${
    state.quizIndex + 1
  }/${total}`;
  document.getElementById("q-progress").style.width = `${
    (state.quizIndex / total) * 100
  }%`;
  document.getElementById("q-text").textContent = tl(q.q);

  document.getElementById("q-audio-hint").textContent = t("lst_audioHintPlay");
  document.getElementById("q-audio-status").textContent = "";
  document.getElementById("q-wave").classList.remove("active");
  document.getElementById("q-play-btn").classList.remove("playing");
  document.getElementById(
    "q-play-btn",
  ).innerHTML = `<svg id="q-play-icon" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>`;

  // Choices
  const grid = document.getElementById("q-choices");
  const labels = ["A", "B", "C", "D"];
  grid.innerHTML = q.opts
    .map(
      (opt, i) =>
        `<button class="choice-btn" data-idx="${i}">
      <span class="choice-prefix">${labels[i]}</span>${tl(opt)}
    </button>`,
    )
    .join("");

  grid.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.answered) return;
      grid
        .querySelectorAll(".choice-btn")
        .forEach((b) => (b.style.borderColor = ""));
      btn.style.borderColor = "var(--accent2)";
      state.selected = parseInt(btn.dataset.idx);
      if (state.quizMode === "ujian") {
        submitAnswer();
      }
    });
  });

  document.getElementById("q-feedback").className = "feedback-box";

  if (state.quizMode === "ujian") {
    startTimer();
    document.getElementById("timer-row").style.display = "flex";
  } else {
    stopTimer();
    document.getElementById("timer-row").style.display = "none";
  }

  document.getElementById("q-next-btn").textContent = t("lst_nextBtn");
}

let audioTimer = null;
function playAudio() {
  const maxPlays = 3;
  if (state.plays >= maxPlays) return;

  TTS.stop();
  if (audioTimer) clearTimeout(audioTimer);

  state.plays++;
  const remaining = maxPlays - state.plays;
  document.getElementById("q-audio-hint").textContent =
    remaining > 0
      ? t("lst_audioHintRemaining", { n: remaining })
      : t("lst_audioHintDone", { n: maxPlays });
  document.getElementById("q-audio-status").textContent = t("lst_audioPlaying");
  document.getElementById("q-wave").classList.add("active");
  document.getElementById("q-play-btn").classList.add("playing");
  document.getElementById(
    "q-play-btn",
  ).innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;

  const q = state.quizQuestions[state.quizIndex];

  TTS.speak(q.jp, {
    rate: state.audioSpeed,
    female: state.audioVoice === "Wanita",
    onEnd: () => {
      document.getElementById("q-wave").classList.remove("active");
      document.getElementById("q-play-btn").classList.remove("playing");
      document.getElementById(
        "q-play-btn",
      ).innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>`;
      document.getElementById("q-audio-status").textContent = "";
    },
  });
}

function replayAudio() {
  playAudio();
}

function setSpeed(s, el) {
  state.audioSpeed = parseFloat(s);
  document
    .querySelectorAll("#speed-btns .tab-btn")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
}

// Timer
function startTimer() {
  stopTimer();
  state.timerLeft = 30;
  updateTimerUI(30);
  state.timerInterval = setInterval(() => {
    state.timerLeft--;
    updateTimerUI(state.timerLeft);
    if (state.timerLeft <= 0) {
      stopTimer();
      autoSubmit();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerUI(t) {
  const bar = document.getElementById("timer-bar");
  const num = document.getElementById("timer-num");
  if (!bar || !num) return;
  const pct = (t / 30) * 100;
  bar.style.width = pct + "%";
  num.textContent = t;
  bar.className = "timer-bar" + (t <= 5 ? " danger" : t <= 10 ? " warn" : "");
  num.className = "timer-num" + (t <= 5 ? " danger" : t <= 10 ? " warn" : "");
}

function autoSubmit() {
  stopTimer();
  if (!state.answered && state.selected === null) {
    state.selected = -1;
  }
  if (!state.answered) submitAnswer();
}

function submitAnswer() {
  if (state.answered) {
    nextQuestion();
    return;
  }
  if (state.selected === null && state.quizMode !== "ujian") return;

  state.answered = true;
  const q = state.quizQuestions[state.quizIndex];
  const correct = state.selected === q.ans;

  document.querySelectorAll(".choice-btn").forEach((b, i) => {
    b.disabled = true;
    b.style.borderColor = "";
    if (i === q.ans) b.classList.add("correct");
    else if (i === state.selected) b.classList.add("wrong");
  });

  const fb = document.getElementById("q-feedback");
  const pts = correct ? 10 : 0;
  if (correct) {
    state.quizCorrect++;
    state.streak++;
    state.quizPts += pts;
    if (state.streak % 5 === 0) state.quizPts += 20;
    fb.className = "feedback-box show correct-fb";
    document.getElementById("q-fb-icon").className = "feedback-icon correct";
    document.getElementById("q-fb-icon").textContent = "✓";
    document.getElementById("q-fb-msg").textContent =
      state.streak % 5 === 0
        ? t("lst_correctStreakBonus")
        : t("lst_correctPts", { pts });
  } else {
    state.quizWrong++;
    state.streak = 0;
    fb.className = "feedback-box show wrong-fb";
    document.getElementById("q-fb-icon").className = "feedback-icon wrong";
    document.getElementById("q-fb-icon").textContent = "✗";
    document.getElementById("q-fb-msg").textContent =
      state.selected === -1 ? t("lst_timeUp") : t("lst_wrongMsg");
  }

  document.getElementById("q-fb-detail").textContent =
    state.quizMode !== "ujian" ? tl(q.exp) : "";

  document.getElementById("q-next-btn").textContent =
    state.quizIndex + 1 >= state.quizQuestions.length
      ? t("lst_seeResultBtn")
      : t("lst_nextBtn");

  state.quizLog.push({
    q: tl(q.q),
    jp: q.jp,
    correct,
    userAns: tl(q.opts[state.selected]) || "—",
    correctAns: tl(q.opts[q.ans]),
  });

  state.totalAnswered++;
  if (correct) state.totalCorrect++;
  state.points += pts;
  updateHomeStats();

  setTimeout(
    () =>
      document
        .getElementById("q-feedback")
        .scrollIntoView({ behavior: "smooth", block: "nearest" }),
    100,
  );
}

function nextQuestion() {
  if (!state.answered) {
    submitAnswer();
    return;
  }
  if (state.quizIndex + 1 >= state.quizQuestions.length) {
    showResult();
    return;
  }
  state.quizIndex++;
  renderQuestion();
  window.scrollTo(0, 0);
}

// ══════════════════════════════════════════════
// RESULT
// ══════════════════════════════════════════════
function showResult() {
  const total = state.quizQuestions.length;
  const pct = Math.round((state.quizCorrect / total) * 100);
  document.getElementById("res-correct").textContent = state.quizCorrect;
  document.getElementById("res-wrong").textContent = state.quizWrong;
  document.getElementById("res-pts").textContent = state.quizPts;

  // Auto-save progress ke localStorage
  try {
    const key = "listening_progress";
    const existing = JSON.parse(localStorage.getItem(key) || "{}");
    existing.quizDone = (existing.quizDone || 0) + 1;
    existing.lastScore = `${pct}%`;
    existing.totalPoints = (existing.totalPoints || 0) + state.quizPts;
    if (!existing.bestScore || pct > parseInt(existing.bestScore)) {
      existing.bestScore = `${pct}%`;
    }
    localStorage.setItem(key, JSON.stringify(existing));
  } catch (e) {
    console.warn("Gagal simpan progress listening:", e);
  }

  let badge = "😊",
    title = t("lst_resTitlePractice");
  if (pct >= 90) {
    badge = "🏆";
    title = t("lst_resTitleAmazing");
  } else if (pct >= 70) {
    badge = "⭐";
    title = t("lst_resTitleGreat");
  } else if (pct >= 50) {
    badge = "👍";
    title = t("lst_resTitleGood");
  }

  document.getElementById("result-badge").textContent = badge;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-sub").textContent = t(
    "lst_resultSubTemplate",
    {
      pct,
      correct: state.quizCorrect,
      total,
      points: state.quizPts,
    },
  );

  document.getElementById("review-list").innerHTML = state.quizLog
    .map(
      (log, i) => `
    <div class="review-item ${log.correct ? "correct" : "wrong"}">
      <div class="review-dot">${log.correct ? "✓" : "✗"}</div>
      <div>
        <div class="review-q">${i + 1}. ${log.jp}</div>
        <div class="review-ans">
          ${t("lst_yourAnswer")}: ${log.userAns} •
          ${t("lst_correctLabel")}: <span>${log.correctAns}</span>
        </div>
      </div>
    </div>`,
    )
    .join("");

  showScreen("result");
}

function restartQuiz() {
  beginQuiz();
}

// ══════════════════════════════════════════════
// HOME STATS
// ══════════════════════════════════════════════
function updateHomeStats() {
  document.getElementById("ps-total").textContent = state.totalAnswered;
  document.getElementById("ps-correct").textContent = state.totalCorrect;
  document.getElementById("ps-streak").textContent = state.streak;
  document.getElementById("ps-pts").textContent = state.points;
}

// Next button — satu listener saja
document.getElementById("q-next-btn").addEventListener("click", () => {
  if (!state.answered) {
    submitAnswer();
  } else {
    nextQuestion();
  }
});
