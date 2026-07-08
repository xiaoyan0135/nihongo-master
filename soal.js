/* ========================================
   JLPT QUIZ - Sistem Ujian Lengkap N5-N1
   (Data Soal + Logic dalam 1 File)
   ======================================== */

// ==================== DATA SOAL N5 (50 Soal) ====================
const N5_QUESTIONS = [
  // KOSAKATA (15 soal)
  {
    id: 1,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "毎日（　）を飲みます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["りんご", "みず", "ほん", "いす"],
    answer: 1,
    detail: "みず = air",
  },
  {
    id: 2,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "これは（　）ですか？",
    text: "（　）に入る言葉を選んでください。",
    choices: ["どこ", "なん", "どちら", "いつ"],
    answer: 1,
    detail: "なん = apa",
  },
  {
    id: 3,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "これは（　）の本です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["わたし", "あなた", "かれ", "かのじょ"],
    answer: 0,
    detail: "わたし = saya",
  },
  {
    id: 4,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "私は毎朝（　）を食べます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["ごはん", "みず", "くるま", "いえ"],
    answer: 0,
    detail: "ごはん = nasi",
  },
  {
    id: 5,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "日曜日に（　）へ行きます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["びょういん", "えいがかん", "がっこう", "こうえん"],
    answer: 3,
    detail: "こうえん = taman",
  },
  {
    id: 6,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この（　）はいくらですか？",
    text: "（　）に入る言葉を選んでください。",
    choices: ["くるま", "いぬ", "とけい", "ねこ"],
    answer: 2,
    detail: "とけい = jam",
  },
  {
    id: 7,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "（　）はいい天気ですね。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["今日", "昨日", "明日", "毎日"],
    answer: 0,
    detail: "今日 = hari ini",
  },
  {
    id: 8,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "私は（　）がすきです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["さかな", "にく", "やさい", "くだもの"],
    answer: 0,
    detail: "さかな = ikan",
  },
  {
    id: 9,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "（　）は友達です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["このひと", "そのひと", "あのひと", "どのひと"],
    answer: 2,
    detail: "あのひと = orang itu",
  },
  {
    id: 10,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "コーヒーに（　）を入れます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["さとう", "しお", "こしょう", "みそ"],
    answer: 0,
    detail: "さとう = gula",
  },
  {
    id: 11,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "雨が（　）います。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["ふって", "やんで", "おちて", "きえて"],
    answer: 0,
    detail: "ふる = turun (hujan)",
  },
  {
    id: 12,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "私は（　）をはきます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["ぼうし", "くつ", "めがね", "ネクタイ"],
    answer: 1,
    detail: "くつ = sepatu",
  },
  {
    id: 13,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "（　）はしずかですか？",
    text: "（　）に入る言葉を選んでください。",
    choices: ["このまち", "そのまち", "あのまち", "どのまち"],
    answer: 3,
    detail: "どのまち = kota yang mana",
  },
  {
    id: 14,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "私は（　）をききます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["おんがく", "えいが", "しんぶん", "ざっし"],
    answer: 0,
    detail: "おんがく = musik",
  },
  {
    id: 15,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "（　）のあいだ、やすみます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["ひる", "あさ", "ばん", "よる"],
    answer: 0,
    detail: "ひる = siang",
  },

  // KANJI (10 soal)
  {
    id: 16,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "学校",
    text: "上の漢字の読み方を選んでください。",
    choices: ["がくこう", "がっこ", "がくこ", "がっこう"],
    answer: 3,
    detail: "学校 = がっこう",
  },
  {
    id: 17,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "先生",
    text: "上の漢字の読み方を選んでください。",
    choices: ["せんせ", "せんせい", "さきせい", "せんせえ"],
    answer: 1,
    detail: "先生 = せんせい",
  },
  {
    id: 18,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "日本語",
    text: "上の漢字の読み方を選んでください。",
    choices: ["にほんこ", "にほご", "にほんご", "にっぽんご"],
    answer: 2,
    detail: "日本語 = にほんご",
  },
  {
    id: 19,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "車",
    text: "上の漢字の読み方を選んでください。",
    choices: ["くるま", "しゃ", "くるまや", "くるめ"],
    answer: 0,
    detail: "車 = くるま",
  },
  {
    id: 20,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "飲む",
    text: "上の漢字の読み方を選んでください。",
    choices: ["いむ", "のる", "のぶ", "のむ"],
    answer: 3,
    detail: "飲む = のむ",
  },
  {
    id: 21,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "食べる",
    text: "上の漢字の読み方を選んでください。",
    choices: ["くべる", "はべる", "たべる", "しょくべる"],
    answer: 2,
    detail: "食べる = たべる",
  },
  {
    id: 22,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "大きい",
    text: "上の漢字の読み方を選んでください。",
    choices: ["おきい", "だいきい", "だいおおきい", "おおきい"],
    answer: 3,
    detail: "大きい = おおきい",
  },
  {
    id: 23,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "小さい",
    text: "上の漢字の読み方を選んでください。",
    choices: ["しょうさい", "ちいさい", "こさい", "ちさい"],
    answer: 1,
    detail: "小さい = ちいさい",
  },
  {
    id: 24,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "山",
    text: "上の漢字の読み方を選んでください。",
    choices: ["さん", "やまや", "やめ", "やま"],
    answer: 3,
    detail: "山 = やま",
  },
  {
    id: 25,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "川",
    text: "上の漢字の読み方を選んでください。",
    choices: ["せん", "かわな", "かわ", "かわら"],
    answer: 2,
    detail: "川 = かわ",
  },

  // TATA BAHASA (10 soal)
  {
    id: 26,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "私は学校（　）行きます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["が", "に", "を", "で"],
    answer: 1,
    detail: "に = partikel tujuan",
  },
  {
    id: 27,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "本（　）読みます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["は", "が", "を", "に"],
    answer: 2,
    detail: "を = partikel objek",
  },
  {
    id: 28,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "これは（　）ですか？",
    text: "（　）に入る言葉を選んでください。",
    choices: ["なに", "どこ", "いつ", "だれ"],
    answer: 0,
    detail: "なに = apa",
  },
  {
    id: 29,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "これは私（　）本です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["は", "が", "の", "を"],
    answer: 2,
    detail: "の = partikel kepemilikan",
  },
  {
    id: 30,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "猫（　）います。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["が", "は", "を", "に"],
    answer: 0,
    detail: "が = partikel subjek untuk いる/ある",
  },
  {
    id: 31,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "ご飯（　）食べます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["を", "が", "は", "に"],
    answer: 0,
    detail: "を = partikel objek",
  },
  {
    id: 32,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "友達（　）会います。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["に", "を", "が", "は"],
    answer: 0,
    detail: "に = partikel untuk bertemu",
  },
  {
    id: 33,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "公園（　）遊びます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["で", "に", "を", "が"],
    answer: 0,
    detail: "で = partikel tempat aktivitas",
  },
  {
    id: 34,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "明日（　）テストがあります。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["に", "で", "を", "が"],
    answer: 0,
    detail: "に = partikel waktu",
  },
  {
    id: 35,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "雨（　）降っています。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["が", "は", "を", "に"],
    answer: 0,
    detail: "が = partikel fenomena alam",
  },

  // 文の組み立て (5 soal)
  {
    id: 36,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    // 私は　★　★　★　★　が好きです。
    // 正解: 毎朝 / 温かい / お茶 / を飲む
    prefix: "私は",
    suffix: "が好きです。",
    words: ["毎朝", "温かい", "お茶を", "飲む"],
    choices: [
      ["毎朝", "温かい", "お茶を", "飲む"],
      ["温かい", "毎朝", "飲む", "お茶を"],
      ["お茶を", "飲む", "毎朝", "温かい"],
      ["毎朝", "飲む", "お茶を", "温かい"],
    ],
    answer: 0,
    starPos: 2, // ★ の位置（1始まり）で採点に使う位置
    detail: "正しい語順: 私は毎朝温かいお茶を飲むのが好きです。",
  },
  {
    id: 37,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    // 駅の　★　★　★　★　います。
    prefix: "駅の",
    suffix: "います。",
    words: ["前に", "友達が", "私を", "待って"],
    choices: [
      ["前に", "友達が", "私を", "待って"],
      ["友達が", "前に", "待って", "私を"],
      ["私を", "待って", "前に", "友達が"],
      ["前に", "私を", "友達が", "待って"],
    ],
    answer: 0,
    detail: "正しい語順: 駅の前に友達が私を待っています。",
  },
  {
    id: 38,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    // 昨日　★　★　★　★　ました。
    prefix: "昨日",
    suffix: "ました。",
    words: ["図書館で", "友達と", "一緒に", "勉強し"],
    choices: [
      ["友達と", "図書館で", "一緒に", "勉強し"],
      ["図書館で", "友達と", "一緒に", "勉強し"],
      ["一緒に", "勉強し", "図書館で", "友達と"],
      ["図書館で", "一緒に", "友達と", "勉強し"],
    ],
    answer: 1,
    detail: "正しい語順: 昨日図書館で友達と一緒に勉強しました。",
  },
  {
    id: 39,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    // 私の　★　★　★　★　です。
    prefix: "私の",
    suffix: "です。",
    words: ["趣味は", "週末に", "公園で", "散歩すること"],
    choices: [
      ["趣味は", "公園で", "週末に", "散歩すること"],
      ["週末に", "趣味は", "散歩すること", "公園で"],
      ["趣味は", "週末に", "公園で", "散歩すること"],
      ["公園で", "散歩すること", "趣味は", "週末に"],
    ],
    answer: 2,
    detail: "正しい語順: 私の趣味は週末に公園で散歩することです。",
  },
  {
    id: 40,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    // 母が　★　★　★　★　います。
    prefix: "母が",
    suffix: "います。",
    words: ["台所で", "夕食を", "今", "作って"],
    choices: [
      ["今", "台所で", "夕食を", "作って"],
      ["台所で", "今", "夕食を", "作って"],
      ["夕食を", "作って", "台所で", "今"],
      ["今", "夕食を", "台所で", "作って"],
    ],
    answer: 0,
    detail: "正しい語順: 母が今台所で夕食を作っています。",
  },

  // MEMBACA (5 soal)
  {
    id: 41,
    type: "reading",
    typeName: "📚 Membaca",
    passage: "私は毎朝7時に起きます。そして学校へ行きます。",
    text: "私は何時に起きますか？",
    choices: ["6時", "7時", "8時", "9時"],
    answer: 1,
    detail: "毎朝7時に起きます",
  },
  {
    id: 42,
    type: "reading",
    typeName: "📚 Membaca",
    passage: "今日は天気がいいです。私は公園で友達と遊びます。",
    text: "今日、私はどこで遊びますか？",
    choices: ["学校", "家", "公園", "図書館"],
    answer: 2,
    detail: "公園で遊びます",
  },
  {
    id: 43,
    type: "reading",
    typeName: "📚 Membaca",
    passage: "私は昨日、友達と映画を見ました。とても面白かったです。",
    text: "私は昨日何をしましたか？",
    choices: ["本を読んだ", "映画を見た", "買い物をした", "勉強した"],
    answer: 1,
    detail: "映画を見ました",
  },
  {
    id: 44,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "私の趣味は写真を撮ることです。週末はよくカメラを持って出かけます。",
    text: "私の趣味は何ですか？",
    choices: ["旅行", "写真", "料理", "スポーツ"],
    answer: 1,
    detail: "趣味は写真",
  },
  {
    id: 45,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "日本には四季があります。春、夏、秋、冬です。私は秋が一番好きです。",
    text: "私が一番好きな季節は何ですか？",
    choices: ["春", "夏", "秋", "冬"],
    answer: 2,
    detail: "秋が一番好き",
  },

  // LISTENING (5 soal)
  {
    id: 46,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "明日、図書館へ行きます。",
    choices: ["学校", "図書館", "駅", "病院"],
    answer: 1,
    detail: "図書館へ行きます",
  },
  {
    id: 47,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "私は毎朝コーヒーを飲みます。",
    choices: ["お茶", "牛乳", "コーヒー", "ジュース"],
    answer: 2,
    detail: "コーヒーを飲みます",
  },
  {
    id: 48,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "昨日、友達と買い物に行きました。",
    choices: ["レストラン", "買い物", "公園", "学校"],
    answer: 1,
    detail: "買い物に行きました",
  },
  {
    id: 49,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "来週、京都へ旅行に行きます。",
    choices: ["大阪", "東京", "京都", "名古屋"],
    answer: 2,
    detail: "京都へ旅行",
  },
  {
    id: 50,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "今、何時ですか。３時です。",
    choices: ["1時", "2時", "3時", "4時"],
    answer: 2,
    detail: "３時です",
  },
];

// ==================== LEVEL N4 ====================
const N4_QUESTIONS = [
  {
    id: 1,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "旅行に（　）がとても重要です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["計画", "病気", "結婚", "経済"],
    answer: 0,
    detail: "計画 = perencanaan",
  },
  {
    id: 2,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この問題の（　）を考えてください。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["解決", "調査", "報告", "確認"],
    answer: 0,
    detail: "解決 = solusi",
  },
  {
    id: 3,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）がいいですね。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["性格", "態度", "能力", "責任"],
    answer: 0,
    detail: "性格 = kepribadian",
  },
  {
    id: 4,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "新しい（　）を学ぶのは楽しいです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["技術", "方法", "言語", "文化"],
    answer: 2,
    detail: "言語 = bahasa",
  },
  {
    id: 5,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "（　）を守るのは大切です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["規則", "法律", "約束", "伝統"],
    answer: 2,
    detail: "約束 = janji",
  },
  {
    id: 6,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼女は（　）な人です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["親切", "丁寧", "真面目", "優しい"],
    answer: 3,
    detail: "優しい = baik hati",
  },
  {
    id: 7,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "結果に（　）を感じています。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["満足", "不安", "感謝", "後悔"],
    answer: 0,
    detail: "満足 = kepuasan",
  },
  {
    id: 8,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "（　）を続けることが大切です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["努力", "勉強", "練習", "研究"],
    answer: 0,
    detail: "努力 = usaha",
  },
  {
    id: 9,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "日本の（　）に興味があります。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["歴史", "芸術", "文学", "音楽"],
    answer: 0,
    detail: "歴史 = sejarah",
  },
  {
    id: 10,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）はとても大きいです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["影響力", "能力", "可能性", "将来性"],
    answer: 0,
    detail: "影響力 = pengaruh",
  },
  {
    id: 11,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この（　）は難しいです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["問題", "課題", "試験", "クイズ"],
    answer: 2,
    detail: "試験 = ujian",
  },
  {
    id: 12,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）に熱心です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["仕事", "勉強", "スポーツ", "趣味"],
    answer: 3,
    detail: "趣味 = hobi",
  },
  {
    id: 13,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "（　）を取るのは難しいです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["決断", "選択", "判断", "決定"],
    answer: 2,
    detail: "判断 = keputusan",
  },
  {
    id: 14,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な人間です。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["正直", "誠実", "真剣", "率直"],
    answer: 0,
    detail: "正直 = jujur",
  },
  {
    id: 15,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この商品は（　）が高いです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["品質", "価格", "デザイン", "機能"],
    answer: 0,
    detail: "品質 = kualitas",
  },

  // KANJI (10 soal)
  {
    id: 16,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "便利",
    text: "上の漢字の読み方を選んでください。",
    choices: ["べり", "べんりょ", "べんり", "べんれ"],
    answer: 2,
    detail: "便利 = べんり",
  },
  {
    id: 17,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "旅行",
    text: "上の漢字の読み方を選んでください。",
    choices: ["りょこう", "りょこ", "りょうこう", "りょっこう"],
    answer: 0,
    detail: "旅行 = りょこう",
  },
  {
    id: 18,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "病気",
    text: "上の漢字の読み方を選んでください。",
    choices: ["びょき", "びようき", "びょうぎ", "びょうき"],
    answer: 3,
    detail: "病気 = びょうき",
  },
  {
    id: 19,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "経済",
    text: "上の漢字の読み方を選んでください。",
    choices: ["けいざ", "けいさい", "けいざい", "けざい"],
    answer: 2,
    detail: "経済 = けいざい",
  },
  {
    id: 20,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "文化",
    text: "上の漢字の読み方を選んでください。",
    choices: ["ぶんか", "ぶか", "ぶんな", "ぶんが"],
    answer: 0,
    detail: "文化 = ぶんか",
  },
  {
    id: 21,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "伝統",
    text: "上の漢字の読み方を選んでください。",
    choices: ["でんと", "でんとう", "でんどう", "でんのう"],
    answer: 1,
    detail: "伝統 = でんとう",
  },
  {
    id: 22,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "環境",
    text: "上の漢字の読み方を選んでください。",
    choices: ["かんきょう", "かんきょ", "かんぎょう", "かきょう"],
    answer: 0,
    detail: "環境 = かんきょう",
  },
  {
    id: 23,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "政治",
    text: "上の漢字の読み方を選んでください。",
    choices: ["せいぎ", "せじ", "せいし", "せいじ"],
    answer: 3,
    detail: "政治 = せいじ",
  },
  {
    id: 24,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "研究",
    text: "上の漢字の読み方を選んでください。",
    choices: ["けんきゅ", "けんきゅう", "けんぎゅう", "けんきう"],
    answer: 1,
    detail: "研究 = けんきゅう",
  },
  {
    id: 25,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "社会",
    text: "上の漢字の読み方を選んでください。",
    choices: ["しゃがい", "しやかい", "しゃかい", "しゃけい"],
    answer: 2,
    detail: "社会 = しゃかい",
  },

  // TATA BAHASA (10 soal)
  {
    id: 26,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "日本に（　）ことがあります。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["行った", "行く", "行って", "行き"],
    answer: 0,
    detail: "たことがあります = pernah melakukan",
  },
  {
    id: 27,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "明日、雨が（　）そうです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["降り", "降る", "降って", "降った"],
    answer: 0,
    detail: "〜そうです = tampaknya akan",
  },
  {
    id: 28,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "もっと勉強（　）といいですね。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["する", "した", "して", "すれば"],
    answer: 3,
    detail: "〜すればいい = sebaiknya",
  },
  {
    id: 29,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この部屋は（　）すぎます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["静か", "静かな", "静かに", "静かで"],
    answer: 0,
    detail: "静かすぎる = terlalu sepi",
  },
  {
    id: 30,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は毎日練習している（　）、上手になった。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["おかげで", "せいで", "ために", "ように"],
    answer: 0,
    detail: "おかげで = berkat",
  },
  {
    id: 31,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この薬を（　）はいけません。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["飲んでも", "飲みでも", "飲んでは", "飲みでは"],
    answer: 2,
    detail: "〜てはいけません = tidak boleh",
  },
  {
    id: 32,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）そうです。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["嬉しい", "嬉し", "嬉しく", "嬉しさ"],
    answer: 0,
    detail: "嬉しい = senang",
  },
  {
    id: 33,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "もう一度言って（　）。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["ください", "ます", "たい", "ながら"],
    answer: 0,
    detail: "〜てください = tolong",
  },
  {
    id: 34,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "時間が（　）ば、行きます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["あれ", "ある", "あれば", "あって"],
    answer: 2,
    detail: "〜ば = jika",
  },
  {
    id: 35,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）に違いない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["来る", "来た", "来ない", "来よう"],
    answer: 0,
    detail: "〜に違いない = pasti",
  },

  // 文の組み立て (5 soal)
  {
    id: 36,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼は",
    suffix: "います。",
    words: ["日本語を", "毎日", "熱心に", "勉強して"],
    choices: [
      ["毎日", "日本語を", "熱心に", "勉強して"],
      ["日本語を", "毎日", "勉強して", "熱心に"],
      ["熱心に", "毎日", "日本語を", "勉強して"],
      ["毎日", "熱心に", "日本語を", "勉強して"],
    ],
    answer: 3,
    detail: "正しい語順: 彼は毎日熱心に日本語を勉強しています。",
  },
  {
    id: 37,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "友達に",
    suffix: "もらいました。",
    words: ["誕生日に", "素敵な", "プレゼントを", "買って"],
    choices: [
      ["誕生日に", "素敵な", "プレゼントを", "買って"],
      ["素敵な", "誕生日に", "買って", "プレゼントを"],
      ["プレゼントを", "買って", "素敵な", "誕生日に"],
      ["素敵な", "プレゼントを", "誕生日に", "買って"],
    ],
    answer: 0,
    detail: "正しい語順: 友達に誕生日に素敵なプレゼントを買ってもらいました。",
  },
  {
    id: 38,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "日本に",
    suffix: "なりました。",
    words: ["来てから", "住んで", "もう", "3年に"],
    choices: [
      ["住んで", "来てから", "3年に", "もう"],
      ["来てから", "住んで", "もう", "3年に"],
      ["もう", "来てから", "3年に", "住んで"],
      ["来てから", "もう", "住んで", "3年に"],
    ],
    answer: 1,
    detail: "正しい語順: 日本に来てから住んでもう3年になりました。",
  },
  {
    id: 39,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "この映画は",
    suffix: "です。",
    words: ["何度", "見ても", "飽きない", "作品"],
    choices: [
      ["見ても", "何度", "作品", "飽きない"],
      ["何度", "見ても", "飽きない", "作品"],
      ["飽きない", "何度", "見ても", "作品"],
      ["何度", "飽きない", "見ても", "作品"],
    ],
    answer: 1,
    detail: "正しい語順: この映画は何度見ても飽きない作品です。",
  },
  {
    id: 40,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "先生に",
    suffix: "ありました。",
    words: ["よく", "褒めて", "もらった", "ことが"],
    choices: [
      ["よく", "褒めて", "もらった", "ことが"],
      ["褒めて", "よく", "ことが", "もらった"],
      ["もらった", "ことが", "よく", "褒めて"],
      ["よく", "もらった", "褒めて", "ことが"],
    ],
    answer: 0,
    detail: "正しい語順: 先生によく褒めてもらったことがありました。",
  },

  // MEMBACA (5 soal)
  {
    id: 41,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "私は去年、日本に行きました。富士山に登ったり、京都の寺を訪れたりしました。",
    text: "私は去年どこに行きましたか？",
    choices: ["韓国", "中国", "日本", "アメリカ"],
    answer: 2,
    detail: "日本に行きました",
  },
  {
    id: 42,
    type: "reading",
    typeName: "📚 Membaca",
    passage: "昨日は雨が降りました。だから、家で本を読んでいました。",
    text: "なぜ家で本を読んでいましたか？",
    choices: [
      "雨が降ったから",
      "疲れていたから",
      "本が好きだから",
      "用事があったから",
    ],
    answer: 0,
    detail: "雨が降ったから",
  },
  {
    id: 43,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "私の趣味は料理です。特に和食を作るのが好きで、毎週末何か新しいものに挑戦しています。",
    text: "私の趣味は何ですか？",
    choices: ["スポーツ", "読書", "料理", "音楽"],
    answer: 2,
    detail: "趣味は料理",
  },
  {
    id: 44,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "先週、友達とディズニーランドに行きました。とても楽しかったです。また行きたいです。",
    text: "どこに行きましたか？",
    choices: ["USJ", "ディズニーランド", "動物園", "水族館"],
    answer: 1,
    detail: "ディズニーランド",
  },
  {
    id: 45,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "今日の天気予報によると、明日は台風が来るそうです。気をつけてください。",
    text: "明日は何が来ますか？",
    choices: ["地震", "津波", "台風", "大雨"],
    answer: 2,
    detail: "台風が来る",
  },

  // LISTENING (5 soal)
  {
    id: 46,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "すみません、駅はどこですか。まっすぐ行って、2つ目の角を右に曲がってください。",
    choices: ["右に曲がる", "左に曲がる", "まっすぐ行くだけ", "後ろに戻る"],
    answer: 0,
    detail: "右に曲がってください",
  },
  {
    id: 47,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "田中さんは来週、転勤で大阪に行きます。",
    choices: ["東京", "名古屋", "大阪", "福岡"],
    answer: 2,
    detail: "大阪に行きます",
  },
  {
    id: 48,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "私は来年、結婚する予定です。",
    choices: ["引っ越す", "転職する", "結婚する", "留学する"],
    answer: 2,
    detail: "結婚する予定です",
  },
  {
    id: 49,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "このレストランはとても人気があるので、予約しないと入れませんよ。",
    choices: ["お金", "時間", "予約", "友達"],
    answer: 2,
    detail: "予約しないと入れません",
  },
  {
    id: 50,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "明日の会議は10時からです。遅れないでくださいね。",
    choices: ["9時", "10時", "11時", "12時"],
    answer: 1,
    detail: "10時からです",
  },
];
const N3_QUESTIONS = [
  // ==================== KOSAKATA N3 (15 soal) ====================
  {
    id: 1,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は仕事に（　）を持っている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["誇り", "恥ずかしさ", "悲しみ", "怒り"],
    answer: 0,
    detail: "誇り = kebanggaan",
  },
  {
    id: 2,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この問題の（　）を早く見つけなければならない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["解決策", "問題点", "原因", "結果"],
    answer: 0,
    detail: "解決策 = solusi",
  },
  {
    id: 3,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な態度にみんなが感動した。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["謙虚", "傲慢", "冷淡", "無関心"],
    answer: 0,
    detail: "謙虚 = rendah hati",
  },
  {
    id: 4,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この薬は（　）があるので、注意して使ってください。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["副作用", "効果", "効能", "効き目"],
    answer: 0,
    detail: "副作用 = efek samping",
  },
  {
    id: 5,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の説明は（　）でわかりやすい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["明確", "曖昧", "複雑", "抽象"],
    answer: 0,
    detail: "明確 = jelas",
  },
  {
    id: 6,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この地域では（　）な事件が続いている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["不気味", "楽しい", "嬉しい", "面白い"],
    answer: 0,
    detail: "不気味 = tidak menyenangkan/angker",
  },
  {
    id: 7,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）に努力を続けている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["黙々と", "わいわいと", "のんびりと", "ぐずぐずと"],
    answer: 0,
    detail: "黙々と = dengan tekun/diam-diam",
  },
  {
    id: 8,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この商品の（　）はとても高い。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["品質", "値段", "デザイン", "サイズ"],
    answer: 0,
    detail: "品質 = kualitas",
  },
  {
    id: 9,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な行動に驚いた。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["大胆", "慎重", "臆病", "消極"],
    answer: 0,
    detail: "大胆 = berani",
  },
  {
    id: 10,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この本は（　）な内容で難しい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["抽象的", "具体的", "簡単", "明瞭"],
    answer: 0,
    detail: "抽象的 = abstrak",
  },
  {
    id: 11,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な人物で、誰からも好かれている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["魅力的", "退屈", "つまらない", "嫌な"],
    answer: 0,
    detail: "魅力的 = menarik/menawan",
  },
  {
    id: 12,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この機械は（　）が悪いので、修理が必要だ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["調子", "具合", "状態", "様子"],
    answer: 0,
    detail: "調子 = kondisi",
  },
  {
    id: 13,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の話は（　）で、なかなか納得できない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["説得力がない", "面白い", "楽しい", "嬉しい"],
    answer: 0,
    detail: "説得力がない = tidak meyakinkan",
  },
  {
    id: 14,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "このプロジェクトは（　）な段階に入った。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["最終", "初期", "中間", "準備"],
    answer: 0,
    detail: "最終 = akhir",
  },
  {
    id: 15,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な人物で、信頼できる。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["誠実", "不誠実", "適当", "無責任"],
    answer: 0,
    detail: "誠実 = jujur/ikhlas",
  },

  // ==================== KANJI N3 (10 soal) ====================
  {
    id: 16,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "努力",
    text: "上の漢字の読み方を選んでください。",
    choices: ["どりょ", "どりき", "どりょく", "どりか"],
    answer: 2,
    detail: "努力 = どりょく",
  },
  {
    id: 17,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "環境",
    text: "上の漢字の読み方を選んでください。",
    choices: ["かんきょう", "かんぎょう", "かんきょ", "かきょう"],
    answer: 0,
    detail: "環境 = かんきょう",
  },
  {
    id: 18,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "影響",
    text: "上の漢字の読み方を選んでください。",
    choices: ["えいぎょう", "えいきょ", "えいきょう", "えいきょく"],
    answer: 2,
    detail: "影響 = えいきょう",
  },
  {
    id: 19,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "経済",
    text: "上の漢字の読み方を選んでください。",
    choices: ["けいさい", "けいざい", "けざい", "けいざ"],
    answer: 1,
    detail: "経済 = けいざい",
  },
  {
    id: 20,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "政治",
    text: "上の漢字の読み方を選んでください。",
    choices: ["せいじ", "せいぎ", "せじ", "せいし"],
    answer: 0,
    detail: "政治 = せいじ",
  },
  {
    id: 21,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "伝統",
    text: "上の漢字の読み方を選んでください。",
    choices: ["でんのう", "でんとう", "でんどう", "でんと"],
    answer: 1,
    detail: "伝統 = でんとう",
  },
  {
    id: 22,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "意識",
    text: "上の漢字の読み方を選んでください。",
    choices: ["いしく", "いちき", "いしか", "いしき"],
    answer: 3,
    detail: "意識 = いしき",
  },
  {
    id: 23,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "責任",
    text: "上の漢字の読み方を選んでください。",
    choices: ["せきにん", "せきにく", "せきじん", "せくにん"],
    answer: 0,
    detail: "責任 = せきにん",
  },
  {
    id: 24,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "解決",
    text: "上の漢字の読み方を選んでください。",
    choices: ["かいきつ", "かいけつ", "かいけく", "かいけち"],
    answer: 1,
    detail: "解決 = かいけつ",
  },
  {
    id: 25,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "深刻",
    text: "上の漢字の読み方を選んでください。",
    choices: ["しんこ", "しんごく", "しんこく", "しんかく"],
    answer: 2,
    detail: "深刻 = しんこく",
  },

  // ==================== TATA BAHASA N3 (10 soal) ====================
  {
    id: 26,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "雨が（　）そうだ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["降り", "降る", "降って", "降った"],
    answer: 0,
    detail: "〜そうだ = tampaknya akan",
  },
  {
    id: 27,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この本を（　）かまいませんか。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["読んでも", "読むと", "読めば", "読んだら"],
    answer: 0,
    detail: "〜てもかまいません = tidak apa-apa jika",
  },
  {
    id: 28,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は毎日練習している（　）、上手になった。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["おかげで", "せいで", "ために", "ように"],
    answer: 0,
    detail: "おかげで = berkat",
  },
  {
    id: 29,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "時間が（　）ば、行きます。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["あれ", "ある", "あれば", "あって"],
    answer: 2,
    detail: "〜ば = jika",
  },
  {
    id: 30,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）に違いない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["来る", "来た", "来ない", "来よう"],
    answer: 0,
    detail: "〜に違いない = pasti",
  },
  {
    id: 31,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この仕事は（　）かけている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["やり", "やる", "やって", "やった"],
    answer: 0,
    detail: "〜かけ = setengah/tengah jalan",
  },
  {
    id: 32,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）がちだ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["怒り", "怒る", "怒って", "怒った"],
    answer: 0,
    detail: "〜がち = cenderung",
  },
  {
    id: 33,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この問題は（　）にくい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["答え", "答える", "答えて", "答えた"],
    answer: 0,
    detail: "〜にくい = sulit untuk",
  },
  {
    id: 34,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は毎日（　）つつある。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["回復し", "回復する", "回復して", "回復した"],
    answer: 0,
    detail: "〜つつある = sedang dalam proses",
  },
  {
    id: 35,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "時間が（　）ばかりに遅れてしまった。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["ない", "なくて", "なかった", "ないで"],
    answer: 0,
    detail: "〜ないばかりに = karena tidak",
  },

  // ==================== 文の組み立て N3 (5 soal) ====================
  {
    id: 36,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼は",
    suffix: "続けている。",
    words: ["どんなに", "つらくても", "練習を", "毎日"],
    choices: [
      ["どんなに", "つらくても", "毎日", "練習を"],
      ["毎日", "どんなに", "練習を", "つらくても"],
      ["練習を", "毎日", "どんなに", "つらくても"],
      ["どんなに", "毎日", "つらくても", "練習を"],
    ],
    answer: 0,
    detail: "正しい語順: 彼はどんなにつらくても毎日練習を続けている。",
  },
  {
    id: 37,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "この問題は",
    suffix: "難しくなる。",
    words: ["考えれば", "考えるほど", "ますます", "難しく"],
    choices: [
      ["考えれば", "考えるほど", "ますます", "難しく"],
      ["ますます", "考えれば", "難しく", "考えるほど"],
      ["考えるほど", "考えれば", "難しく", "ますます"],
      ["考えれば", "ますます", "考えるほど", "難しく"],
    ],
    answer: 0,
    detail: "正しい語順: この問題は考えれば考えるほどますます難しくなる。",
  },
  {
    id: 38,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼女は",
    suffix: "ようだ。",
    words: ["最近", "元気が", "なさ", "そうな"],
    choices: [
      ["最近", "なさそうな", "元気が", "なさ"],
      ["元気が", "なさそうな", "最近", "ようだ"],
      ["最近", "元気が", "なさ", "そうな"],
      ["なさそうな", "最近", "元気が", "なさ"],
    ],
    answer: 2,
    detail: "正しい語順: 彼女は最近元気がなさそうなようだ。",
  },
  {
    id: 39,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "この仕事は",
    suffix: "難しい。",
    words: ["やれば", "やるほど", "奥が", "深くて"],
    choices: [
      ["やるほど", "やれば", "奥が", "深くて"],
      ["やれば", "やるほど", "奥が", "深くて"],
      ["奥が", "深くて", "やれば", "やるほど"],
      ["やれば", "奥が", "やるほど", "深くて"],
    ],
    answer: 1,
    detail: "正しい語順: この仕事はやればやるほど奥が深くて難しい。",
  },
  {
    id: 40,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼は",
    suffix: "合格した。",
    words: ["熱心に", "勉強した", "おかげで", "試験に"],
    choices: [
      ["勉強した", "熱心に", "おかげで", "試験に"],
      ["試験に", "熱心に", "勉強した", "おかげで"],
      ["熱心に", "勉強した", "おかげで", "試験に"],
      ["おかげで", "熱心に", "試験に", "勉強した"],
    ],
    answer: 2,
    detail: "正しい語順: 彼は熱心に勉強したおかげで試験に合格した。",
  },

  // ==================== MEMBACA N3 (5 soal) ====================
  {
    id: 41,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "現代社会では、情報技術の発展が私たちの生活を大きく変えている。インターネットの普及により、世界中の情報を瞬時に得ることができるようになった。しかし、その一方で、情報の真偽を見極める力が必要になっている。",
    text: "現代社会で必要とされている力は何か？",
    choices: [
      "情報を発信する力",
      "情報を瞬時に得る力",
      "情報の真偽を見極める力",
      "情報を保存する力",
    ],
    answer: 2,
    detail: "情報の真偽を見極める力が必要",
  },
  {
    id: 42,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "環境問題が深刻化する中、多くの企業が持続可能な開発に取り組んでいる。リサイクル技術の向上や再生可能エネルギーの利用拡大など、様々な努力がなされている。",
    text: "多くの企業が取り組んでいることは何か？",
    choices: ["利益の最大化", "持続可能な開発", "新製品の開発", "海外進出"],
    answer: 1,
    detail: "持続可能な開発に取り組んでいる",
  },
  {
    id: 43,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "グローバル化が進む現代、異なる文化を理解することの重要性が増している。国際ビジネスでは、相手の文化を尊重することが成功の鍵となる。",
    text: "国際ビジネスで成功する鍵は何か？",
    choices: ["英語力", "専門知識", "相手の文化を尊重すること", "交渉術"],
    answer: 2,
    detail: "相手の文化を尊重することが成功の鍵",
  },
  {
    id: 44,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "人工知能の発展は、私たちの仕事の在り方を大きく変えるだろう。単純作業はAIに取って代わられる一方で、創造的な仕事の価値はますます高まると考えられている。",
    text: "AIの発展によって価値が高まると考えられている仕事は何か？",
    choices: ["単純作業", "創造的な仕事", "管理業務", "事務作業"],
    answer: 1,
    detail: "創造的な仕事の価値はますます高まる",
  },
  {
    id: 45,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "ストレス社会と言われる現代、心の健康を保つことが重要になっている。適度な運動や十分な睡眠、バランスの良い食事など、基本的な生活習慣の見直しが効果的だ。",
    text: "心の健康を保つために効果的なことは何か？",
    choices: [
      "仕事を減らす",
      "趣味を持つ",
      "基本的な生活習慣の見直し",
      "人間関係を断つ",
    ],
    answer: 2,
    detail: "基本的な生活習慣の見直しが効果的",
  },

  // ==================== LISTENING N3 (5 soal) ====================
  {
    id: 46,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "すみません、この電車は新宿に行きますか。いいえ、この電車は新宿には行きません。次の電車に乗ってください。",
    choices: ["新宿", "渋谷", "新宿ではない", "品川"],
    answer: 2,
    detail: "この電車は新宿には行きません",
  },
  {
    id: 47,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "明日の会議ですが、10時からではなく、11時からに変更になりました。",
    choices: ["9時", "10時", "11時", "12時"],
    answer: 2,
    detail: "11時からに変更",
  },
  {
    id: 48,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "この商品は昨日で販売を終了しました。申し訳ありません。",
    choices: ["まだ売っている", "来週から売る", "販売終了した", "値下げした"],
    answer: 2,
    detail: "販売を終了しました",
  },
  {
    id: 49,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "台風の影響で、明日の飛行機は欠航になる可能性があります。",
    choices: ["遅れる", "欠航", "早まる", "通常通り"],
    answer: 1,
    detail: "欠航になる可能性",
  },
  {
    id: 50,
    type: "listening",
    typeName: "🎧 Listening",
    audioText: "このレストランは予約で満席です。予約なしでは入れません。",
    choices: ["お金", "時間", "予約", "友達"],
    answer: 2,
    detail: "予約で満席、予約なしでは入れません",
  },
];
const N2_QUESTIONS = [
  // ==================== KOSAKATA N2 (15 soal) ====================
  {
    id: 1,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な行動に周りは驚いた。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["奔放", "慎重", "臆病", "消極的"],
    answer: 0,
    detail: "奔放 = spontan/bebas",
  },
  {
    id: 2,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この問題は（　）を要する。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["検討", "考慮", "審議", "すべて"],
    answer: 0,
    detail: "検討 = pemeriksaan/pertimbangan",
  },
  {
    id: 3,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な態度に腹が立った。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["横柄", "謙虚", "丁寧", "真面目"],
    answer: 0,
    detail: "横柄 = sombong/angkuh",
  },
  {
    id: 4,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この商品は（　）が良いので人気がある。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["コストパフォーマンス", "デザイン", "カラー", "サイズ"],
    answer: 0,
    detail: "コストパフォーマンス = nilai/efisiensi biaya",
  },
  {
    id: 5,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な人物で、誰からも信頼されている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["誠実", "不誠実", "適当", "無責任"],
    answer: 0,
    detail: "誠実 = jujur/ikhlas",
  },
  {
    id: 6,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この地域では（　）な事件が頻発している。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["凶悪", "楽しい", "平和", "穏やか"],
    answer: 0,
    detail: "凶悪 = kejam/buanyak",
  },
  {
    id: 7,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）に仕事をこなす。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["てきぱきと", "のんびりと", "ぐずぐずと", "ぼんやりと"],
    answer: 0,
    detail: "てきぱきと = dengan cepat dan efisien",
  },
  {
    id: 8,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この計画には（　）がある。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["リスク", "チャンス", "チャレンジ", "チャンス"],
    answer: 0,
    detail: "リスク = risiko",
  },
  {
    id: 9,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な発言に感動した。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["心温まる", "冷たい", "無神経", "冷淡"],
    answer: 0,
    detail: "心温まる = menghangatkan hati",
  },
  {
    id: 10,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この問題は（　）が難しい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["解決", "判断", "決定", "選択"],
    answer: 0,
    detail: "解決 = solusi",
  },
  {
    id: 11,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な態度で接してくる。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["慇懃無礼", "親切", "丁寧", "優しい"],
    answer: 0,
    detail: "慇懃無礼 = sopan tapi tidak hormat",
  },
  {
    id: 12,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この会社の（　）は厳しい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["業績", "利益", "売上", "収入"],
    answer: 0,
    detail: "業績 = kinerja bisnis",
  },
  {
    id: 13,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の話は（　）でわかりにくい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["抽象的", "具体的", "明確", "明瞭"],
    answer: 0,
    detail: "抽象的 = abstrak",
  },
  {
    id: 14,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "このプロジェクトは（　）な段階にある。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["最終", "初期", "中間", "準備"],
    answer: 0,
    detail: "最終 = akhir",
  },
  {
    id: 15,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な考え方の持ち主だ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["柔軟", "硬直", "頑固", "固執"],
    answer: 0,
    detail: "柔軟 = fleksibel",
  },

  // ==================== KANJI N2 (10 soal) ====================
  {
    id: 16,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "経営",
    text: "上の漢字の読み方を選んでください。",
    choices: ["けいえい", "けいえ", "けいよう", "けいおう"],
    answer: 0,
    detail: "経営 = けいえい",
  },
  {
    id: 17,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "投資",
    text: "上の漢字の読み方を選んでください。",
    choices: ["とうざ", "とうし", "とうか", "とっし"],
    answer: 1,
    detail: "投資 = とうし",
  },
  {
    id: 18,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "競争",
    text: "上の漢字の読み方を選んでください。",
    choices: ["きょうそう", "けいそう", "きょうそ", "きょそう"],
    answer: 0,
    detail: "競争 = きょうそう",
  },
  {
    id: 19,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "貿易",
    text: "上の漢字の読み方を選んでください。",
    choices: ["ぼえき", "もうえき", "ぼうえ", "ぼうえき"],
    answer: 3,
    detail: "貿易 = ぼうえき",
  },
  {
    id: 20,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "消費",
    text: "上の漢字の読み方を選んでください。",
    choices: ["しょうひ", "しょひ", "しょうび", "しょうい"],
    answer: 0,
    detail: "消費 = しょうひ",
  },
  {
    id: 21,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "供給",
    text: "上の漢字の読み方を選んでください。",
    choices: ["きょうきゅ", "きょうきゅう", "きょきゅう", "きょうきゅく"],
    answer: 1,
    detail: "供給 = きょうきゅう",
  },
  {
    id: 22,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "需要",
    text: "上の漢字の読み方を選んでください。",
    choices: ["じゅよ", "にゅよう", "じゅよう", "じゅうよう"],
    answer: 2,
    detail: "需要 = じゅよう",
  },
  {
    id: 23,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "戦略",
    text: "上の漢字の読み方を選んでください。",
    choices: ["せんりゃく", "せんりく", "せんりゃ", "せんりかく"],
    answer: 0,
    detail: "戦略 = せんりゃく",
  },
  {
    id: 24,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "削減",
    text: "上の漢字の読み方を選んでください。",
    choices: ["さくけん", "さげん", "さくげん", "さくがん"],
    answer: 2,
    detail: "削減 = さくげん",
  },
  {
    id: 25,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "促進",
    text: "上の漢字の読み方を選んでください。",
    choices: ["そくしん", "そっしん", "そくじん", "そしん"],
    answer: 0,
    detail: "促進 = そくしん",
  },

  // ==================== TATA BAHASA N2 (10 soal) ====================
  {
    id: 26,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "留学する（　）、英語の勉強を続けている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["べく", "ために", "ように", "つもりで"],
    answer: 0,
    detail: "〜べく = untuk tujuan",
  },
  {
    id: 27,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼の意見は必ずしも正しい（　）。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["とは限らない", "に違いない", "かもしれない", "はずがない"],
    answer: 0,
    detail: "〜とは限らない = belum tentu",
  },
  {
    id: 28,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は毎日練習している（　）、上手になった。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["おかげで", "せいで", "ために", "ように"],
    answer: 0,
    detail: "おかげで = berkat",
  },
  {
    id: 29,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "雨が（　）ばかりに、試合は中止になった。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["降った", "降る", "降って", "降り"],
    answer: 0,
    detail: "〜たばかりに = baru saja... makanya",
  },
  {
    id: 30,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）に違いない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["来る", "来た", "来ない", "来よう"],
    answer: 0,
    detail: "〜に違いない = pasti",
  },
  {
    id: 31,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この本は（　）次第、貸します。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["読み", "読む", "読んで", "読んだ"],
    answer: 0,
    detail: "〜次第 = setelah",
  },
  {
    id: 32,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）がちだ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["怒り", "怒る", "怒って", "怒った"],
    answer: 0,
    detail: "〜がち = cenderung",
  },
  {
    id: 33,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この問題は（　）かねない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["失敗し", "失敗する", "失敗して", "失敗した"],
    answer: 0,
    detail: "〜かねない = mungkin terjadi",
  },
  {
    id: 34,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）に(　)顔をしている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["悲し", "げな", "悲しげな", "悲しい"],
    answer: 2,
    detail: "〜げ = tampak/sepertinya",
  },
  {
    id: 35,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "時間が（　）ばかりに、ゆっくりできなかった。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["ない", "なくて", "なかった", "ないで"],
    answer: 0,
    detail: "〜ないばかりに = karena tidak",
  },

  // ==================== 文の組み立て N2 (5 soal) ====================
  {
    id: 36,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼の意見が",
    suffix: "とは限らない。",
    words: ["必ずしも", "正しい", "みんなに", "受け入れられる"],
    choices: [
      ["必ずしも", "正しい", "みんなに", "受け入れられる"],
      ["みんなに", "必ずしも", "受け入れられる", "正しい"],
      ["正しい", "必ずしも", "みんなに", "受け入れられる"],
      ["必ずしも", "みんなに", "受け入れられる", "正しい"],
    ],
    answer: 3,
    detail:
      "正しい語順: 彼の意見が必ずしもみんなに受け入れられる正しいとは限らない。",
  },
  {
    id: 37,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "海外に",
    suffix: "勉強している。",
    words: ["留学する", "べく", "英語を", "必死に"],
    choices: [
      ["英語を", "留学する", "べく", "必死に"],
      ["留学する", "べく", "英語を", "必死に"],
      ["べく", "留学する", "必死に", "英語を"],
      ["必死に", "英語を", "留学する", "べく"],
    ],
    answer: 1,
    detail: "正しい語順: 海外に留学するべく英語を必死に勉強している。",
  },
  {
    id: 38,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "大雨が",
    suffix: "中止になった。",
    words: ["降った", "ばかりに", "試合が", "急遽"],
    choices: [
      ["降った", "ばかりに", "試合が", "急遽"],
      ["試合が", "降った", "急遽", "ばかりに"],
      ["急遽", "試合が", "降った", "ばかりに"],
      ["ばかりに", "降った", "急遽", "試合が"],
    ],
    answer: 0,
    detail: "正しい語順: 大雨が降ったばかりに試合が急遽中止になった。",
  },
  {
    id: 39,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "この本を",
    suffix: "貸します。",
    words: ["読み", "終わり", "次第", "すぐ"],
    choices: [
      ["読み", "終わり", "次第", "すぐ"],
      ["終わり", "読み", "すぐ", "次第"],
      ["次第", "すぐ", "読み", "終わり"],
      ["読み", "次第", "終わり", "すぐ"],
    ],
    answer: 0,
    detail: "正しい語順: この本を読み終わり次第すぐ貸します。",
  },
  {
    id: 40,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼女は",
    suffix: "泣き続けた。",
    words: ["悲しみの", "あまり", "何時間も", "声を"],
    choices: [
      ["悲しみの", "あまり", "何時間も", "声を"],
      ["あまり", "悲しみの", "声を", "何時間も"],
      ["何時間も", "声を", "悲しみの", "あまり"],
      ["悲しみの", "声を", "あまり", "何時間も"],
    ],
    answer: 0,
    detail: "正しい語順: 彼女は悲しみのあまり何時間も声を泣き続けた。",
  },

  // ==================== MEMBACA N2 (5 soal) ====================
  {
    id: 41,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "グローバル化の進展に伴い、企業の国際競争はますます激しくなっている。特に、新興国の台頭により、従来の先進国の優位性は揺らぎつつある。このような状況下で、企業はどのように生き残るべきか。",
    text: "何が企業の国際競争を激しくしているか？",
    choices: ["技術革新", "グローバル化", "人材不足", "資源の枯渇"],
    answer: 1,
    detail: "グローバル化の進展に伴い、競争は激しく",
  },
  {
    id: 42,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "少子高齢化が進む日本では、労働力不足が深刻な問題となっている。政府は、女性や高齢者の就労支援、外国人労働者の受け入れ拡大など、様々な対策を講じている。",
    text: "日本で深刻な問題となっていることは何か？",
    choices: ["経済成長の鈍化", "労働力不足", "財政赤字", "物価上昇"],
    answer: 1,
    detail: "労働力不足が深刻な問題",
  },
  {
    id: 43,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "情報技術の発展は、私たちの働き方を大きく変えた。テレワークの普及により、場所にとらわれない働き方が可能になった。しかし、コミュニケーション不足やセキュリティの問題も指摘されている。",
    text: "テレワークの問題点として挙げられていることは何か？",
    choices: [
      "生産性の低下",
      "コミュニケーション不足",
      "労働時間の増加",
      "給与の減少",
    ],
    answer: 1,
    detail: "コミュニケーション不足も指摘",
  },
  {
    id: 44,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "環境問題への関心が高まる中、多くの企業が環境経営を推進している。省エネルギー技術の開発やリサイクル活動の強化など、具体的な取り組みが進められている。",
    text: "多くの企業が推進していることは何か？",
    choices: ["利益追求", "環境経営", "海外進出", "規模拡大"],
    answer: 1,
    detail: "環境経営を推進",
  },
  {
    id: 45,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "人工知能の発展は、私たちの仕事の在り方を大きく変えるだろう。単純作業はAIに取って代わられる一方で、創造的な仕事の価値はますます高まると考えられている。そのため、創造性を育む教育の重要性が増している。",
    text: "創造性を育む教育の重要性が増している理由は何か？",
    choices: [
      "AIが単純作業を代替するから",
      "学校の数が減っているから",
      "教師の給料が高いから",
      "生徒の数が増えているから",
    ],
    answer: 0,
    detail: "創造的な仕事の価値が高まるため",
  },

  // ==================== LISTENING N2 (5 soal) ====================
  {
    id: 46,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "来週の会議ですが、資料の準備が間に合わないため、来週の木曜日から金曜日に延期します。",
    choices: ["月曜日", "火曜日", "木曜日", "金曜日"],
    answer: 2,
    detail: "木曜日に延期",
  },
  {
    id: 47,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "この製品の販売は、来月末で終了します。在庫がなくなり次第、終了となります。",
    choices: ["今月末", "来月末", "在庫がなくなり次第", "来週"],
    answer: 2,
    detail: "在庫がなくなり次第、終了",
  },
  {
    id: 48,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "申し訳ございません。ただいま担当者が席を外しております。戻りましたら、こちらからお電話いたします。",
    choices: ["会議中", "休憩中", "席を外している", "出張中"],
    answer: 2,
    detail: "席を外しております",
  },
  {
    id: 49,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "新しいプロジェクトについてですが、来週の月曜日にキックオフミーティングを行います。10時に会議室Aで予定しています。",
    choices: [
      "月曜日10時・会議室A",
      "火曜日10時・会議室B",
      "水曜日11時・会議室A",
      "木曜日9時・会議室C",
    ],
    answer: 0,
    detail: "月曜日10時・会議室A",
  },
  {
    id: 50,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "このレストランは、事前予約がないと入れないことで有名です。特に週末は数週間前から予約でいっぱいになります。",
    choices: ["お金", "時間", "事前予約", "紹介状"],
    answer: 2,
    detail: "事前予約がないと入れない",
  },
];
const N1_QUESTIONS = [
  // ==================== KOSAKATA N1 (15 soal) ====================
  {
    id: 1,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な態度に周りは困惑した。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["尊大", "謙虚", "丁重", "慇懃"],
    answer: 0,
    detail: "尊大 = sombong/angkuh",
  },
  {
    id: 2,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この問題は（　）を要する難しい課題だ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["熟慮", "考慮", "思案", "反省"],
    answer: 0,
    detail: "熟慮 = pertimbangan matang",
  },
  {
    id: 3,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な振る舞いに皆が感心した。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["颯爽", "優雅", "瀟洒", "すべて"],
    answer: 0,
    detail: "颯爽 = gagah/anggun",
  },
  {
    id: 4,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この会社の（　）は非常に高い。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["信用", "信頼", "信認", "信望"],
    answer: 0,
    detail: "信用 = kepercayaan",
  },
  {
    id: 5,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な人物で、周囲から尊敬されている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["高邁", "高貴", "高雅", "高尚"],
    answer: 0,
    detail: "高邁 = luhur/mulia",
  },
  {
    id: 6,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この地域では（　）な事件が多発している。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["獰猛", "凶悪", "残虐", "残酷"],
    answer: 1,
    detail: "凶悪 = kejam/buanyak",
  },
  {
    id: 7,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）に仕事を処理する。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["手際よく", "要領よく", "手早く", "すべて"],
    answer: 0,
    detail: "手際よく = dengan cekatan",
  },
  {
    id: 8,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この計画には（　）な点が多い。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["曖昧", "不明", "不透明", "模糊"],
    answer: 0,
    detail: "曖昧 = ambigu",
  },
  {
    id: 9,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な発言に心が動かされた。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["含蓄", "深遠", "奥深い", "意味深長"],
    answer: 0,
    detail: "含蓄 = penuh makna",
  },
  {
    id: 10,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この問題の（　）は複雑だ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["構造", "仕組み", "構成", "体系"],
    answer: 0,
    detail: "構造 = struktur",
  },
  {
    id: 11,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の（　）な態度に腹が立った。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["不遜", "傲慢", "横柄", "尊大"],
    answer: 0,
    detail: "不遜 = kurang ajar",
  },
  {
    id: 12,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "この会社の（　）は厳しい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["財務", "経理", "会計", "財政"],
    answer: 0,
    detail: "財務 = keuangan",
  },
  {
    id: 13,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼の話は（　）で理解しにくい。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["抽象的", "観念的", "概念的", "理論的"],
    answer: 0,
    detail: "抽象的 = abstrak",
  },
  {
    id: 14,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "このプロジェクトは（　）な段階にある。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["最終", "末期", "終盤", "瀬戸際"],
    answer: 0,
    detail: "最終 = akhir",
  },
  {
    id: 15,
    type: "vocab",
    typeName: "📖 Kosakata",
    jp: "彼は（　）な考え方の持ち主だ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["柔軟", "弾力", "順応", "適応"],
    answer: 0,
    detail: "柔軟 = fleksibel",
  },

  // ==================== KANJI N1 (10 soal) ====================
  {
    id: 16,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "顕著",
    text: "上の漢字の読み方を選んでください。",
    choices: ["けんちょ", "けんしょ", "けんちゅ", "げんちょ"],
    answer: 0,
    detail: "顕著 = けんちょ",
  },
  {
    id: 17,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "俯瞰",
    text: "上の漢字の読み方を選んでください。",
    choices: ["ふかん", "ふがん", "ふかく", "ふかな"],
    answer: 0,
    detail: "俯瞰 = ふかん",
  },
  {
    id: 18,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "逸脱",
    text: "上の漢字の読み方を選んでください。",
    choices: ["いちだつ", "いつたつ", "いつだつ", "いつだく"],
    answer: 2,
    detail: "逸脱 = いつだつ",
  },
  {
    id: 19,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "忖度",
    text: "上の漢字の読み方を選んでください。",
    choices: ["そんたく", "そんどく", "そんたか", "そんだく"],
    answer: 0,
    detail: "忖度 = そんたく",
  },
  {
    id: 20,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "綱領",
    text: "上の漢字の読み方を選んでください。",
    choices: ["こうりょ", "こうりょう", "こりょう", "こうりょく"],
    answer: 1,
    detail: "綱領 = こうりょう",
  },
  {
    id: 21,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "醸成",
    text: "上の漢字の読み方を選んでください。",
    choices: ["じょうせ", "じょうせい", "じょせい", "じょうそう"],
    answer: 1,
    detail: "醸成 = じょうせい",
  },
  {
    id: 22,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "淘汰",
    text: "上の漢字の読み方を選んでください。",
    choices: ["とうだ", "とった", "とうた", "とうか"],
    answer: 2,
    detail: "淘汰 = とうた",
  },
  {
    id: 23,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "猶豫",
    text: "上の漢字の読み方を選んでください。",
    choices: ["ゆうよ", "ゆよ", "ゆうゆ", "ゆうい"],
    answer: 0,
    detail: "猶豫 = ゆうよ",
  },
  {
    id: 24,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "蹂躙",
    text: "上の漢字の読み方を選んでください。",
    choices: ["じゅうりん", "しゅうりん", "じゅりん", "じゅうれん"],
    answer: 0,
    detail: "蹂躙 = じゅうりん (menginjak-injak)",
  },
  {
    id: 25,
    type: "kanji",
    typeName: "漢 Kanji",
    jp: "憧憬",
    text: "上の漢字の読み方を選んでください。",
    choices: ["しょうけ", "しょかい", "どうけい", "しょうけい"],
    answer: 3,
    detail: "憧憬 = しょうけい",
  },

  // ==================== TATA BAHASA N1 (10 soal) ====================
  {
    id: 26,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼の成功は努力（　）ものだ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["あっての", "なしの", "だけの", "ならではの"],
    answer: 0,
    detail: "〜あっての = berkat adanya",
  },
  {
    id: 27,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "そんなことをする（　）、彼に恨まれるぞ。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["が最後", "てから", "と同時に", "次第"],
    answer: 0,
    detail: "〜が最後 = begitu maka",
  },
  {
    id: 28,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼の意見は（　）を禁じ得ない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["賛成", "反対", "疑問", "驚き"],
    answer: 3,
    detail: "〜を禁じ得ない = tidak bisa menahan",
  },
  {
    id: 29,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "事態は（　）を極めている。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["混乱", "混沌", "混迷", "紛糾"],
    answer: 1,
    detail: "〜を極める = 非常に〜だ",
  },
  {
    id: 30,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）がましい態度を取った。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["偉", "偉そう", "偉い", "偉く"],
    answer: 0,
    detail: "〜がましい = 〜のように見える",
  },
  {
    id: 31,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "雨が（　）ばかりに、試合は中止になった。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["降った", "降る", "降って", "降り"],
    answer: 0,
    detail: "〜たばかりに = 〜したせいで",
  },
  {
    id: 32,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）ならではの技を見せた。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["熟練", "ベテラン", "専門家", "プロ"],
    answer: 1,
    detail: "〜ならでは = 〜に特有の",
  },
  {
    id: 33,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "この問題は（　）を抜きにしては語れない。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["環境", "経済", "政治", "文化"],
    answer: 0,
    detail: "〜を抜きにしては = 〜なしには",
  },
  {
    id: 34,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "彼は（　）が早いか、飛び出した。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["言う", "言った", "言って", "言え"],
    answer: 0,
    detail: "〜が早いか = 〜するとすぐに",
  },
  {
    id: 35,
    type: "grammar",
    typeName: "📝 Tata Bahasa",
    jp: "その話は（　）にもほどがある。",
    text: "（　）に入る言葉を選んでください。",
    choices: ["無理", "無茶", "無謀", "無暗"],
    answer: 1,
    detail: "〜にもほどがある = 限度がある",
  },

  // ==================== 文の組み立て N1 (5 soal) ====================
  {
    id: 36,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "今日の",
    suffix: "だ。",
    words: ["努力", "あっての", "明日の", "成功"],
    choices: [
      ["努力", "あっての", "明日の", "成功"],
      ["明日の", "成功", "努力", "あっての"],
      ["あっての", "努力", "成功", "明日の"],
      ["成功", "明日の", "あっての", "努力"],
    ],
    answer: 0,
    detail: "正しい語順: 今日の努力あっての明日の成功だ。",
  },
  {
    id: 37,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼は",
    suffix: "言い放題だ。",
    words: ["人の", "気持ちも", "考えずに", "好きなことを"],
    choices: [
      ["好きなことを", "人の", "気持ちも", "考えずに"],
      ["人の", "気持ちも", "考えずに", "好きなことを"],
      ["考えずに", "人の", "好きなことを", "気持ちも"],
      ["気持ちも", "考えずに", "人の", "好きなことを"],
    ],
    answer: 1,
    detail: "正しい語順: 彼は人の気持ちも考えずに好きなことを言い放題だ。",
  },
  {
    id: 38,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "彼の",
    suffix: "逃げ出した。",
    words: ["顔を", "見る", "が早いか", "彼女は"],
    choices: [
      ["顔を", "見る", "が早いか", "彼女は"],
      ["見る", "顔を", "彼女は", "が早いか"],
      ["が早いか", "顔を", "見る", "彼女は"],
      ["彼女は", "顔を", "が早いか", "見る"],
    ],
    answer: 0,
    detail: "正しい語順: 彼の顔を見るが早いか彼女は逃げ出した。",
  },
  {
    id: 39,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "あの人の",
    suffix: "ある。",
    words: ["冗談にも", "いい", "加減にも", "ほどが"],
    choices: [
      ["いい", "加減にも", "冗談にも", "ほどが"],
      ["冗談にも", "いい", "加減にも", "ほどが"],
      ["ほどが", "冗談にも", "いい", "加減にも"],
      ["加減にも", "ほどが", "冗談にも", "いい"],
    ],
    answer: 1,
    detail: "正しい語順: あの人の冗談にもいい加減にもほどがある。",
  },
  {
    id: 40,
    type: "reorder",
    typeName: "🔄 文の組み立て",
    prefix: "その知らせを",
    suffix: "なかった。",
    words: ["聞いて", "驚きを", "禁じ", "得"],
    choices: [
      ["聞いて", "驚きを", "禁じ", "得"],
      ["驚きを", "禁じ", "得", "聞いて"],
      ["禁じ", "得", "聞いて", "驚きを"],
      ["聞いて", "禁じ", "驚きを", "得"],
    ],
    answer: 0,
    detail: "正しい語順: その知らせを聞いて驚きを禁じ得なかった。",
  },

  // ==================== MEMBACA N1 (5 soal) ====================
  {
    id: 41,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "現代社会において、情報技術の急速な発展は、私たちの生活様式を根本から変えつつある。しかし、その一方で、情報の氾濫による弊害も無視できない。真偽の見極めが困難な情報が溢れる中、私たちには的確な判断力が求められている。",
    text: "情報技術の発展による弊害として挙げられていることは何か？",
    choices: [
      "生活様式の変化",
      "情報の氾濫",
      "判断力の低下",
      "コミュニケーション不足",
    ],
    answer: 1,
    detail: "情報の氾濫による弊害",
  },
  {
    id: 42,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "グローバル化の進展に伴い、異文化理解の重要性はますます高まっている。特にビジネスの場では、相手の文化的背景を尊重することが、良好な関係構築の鍵となる。単なる言語能力だけでなく、文化的な感受性が求められる時代なのである。",
    text: "ビジネスで良好な関係構築のために特に重要とされていることは何か？",
    choices: ["言語能力", "交渉術", "文化的背景の尊重", "専門知識"],
    answer: 2,
    detail: "相手の文化的背景を尊重することが鍵",
  },
  {
    id: 43,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "環境問題への関心が高まる中、持続可能な社会の実現に向けた取り組みが加速している。省エネルギー技術の開発や再生可能エネルギーの導入など、企業は積極的な環境経営を推進している。消費者も環境に配慮した製品を選択するなど、意識の変革が見られる。",
    text: "消費者に見られる意識の変革は何か？",
    choices: [
      "価格優先",
      "環境に配慮した製品の選択",
      "ブランド志向",
      "利便性追求",
    ],
    answer: 1,
    detail: "環境に配慮した製品を選択",
  },
  {
    id: 44,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "少子高齢化が進行する日本では、労働力不足が深刻な社会問題となっている。政府は女性や高齢者の就労支援、外国人労働者の受け入れ拡大など、様々な施策を講じている。しかし、これらの施策だけでは根本的な解決には至らず、労働生産性の向上が不可欠である。",
    text: "根本的な解決のために不可欠とされていることは何か？",
    choices: [
      "外国人労働者の受け入れ",
      "女性の就労支援",
      "労働生産性の向上",
      "高齢者の雇用促進",
    ],
    answer: 2,
    detail: "労働生産性の向上が不可欠",
  },
  {
    id: 45,
    type: "reading",
    typeName: "📚 Membaca",
    passage:
      "人工知能の発展は、私たちの仕事の在り方に大きな変革をもたらすだろう。単純作業はAIに代替される一方で、創造性を要する業務の価値はますます高まると予測されている。したがって、教育現場では子供たちの創造性を育むことの重要性が増している。",
    text: "教育現場で重要性が増していることは何か？",
    choices: ["IT教育", "語学教育", "創造性を育むこと", "暗記学習"],
    answer: 2,
    detail: "子供たちの創造性を育むことの重要性",
  },

  // ==================== LISTENING N1 (5 soal) ====================
  {
    id: 46,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "申し訳ございません。ただいま担当者が席を外しておりまして、戻り次第折り返しお電話させていただきます。",
    choices: ["会議中", "休憩中", "席を外している", "出張中"],
    answer: 2,
    detail: "席を外しております",
  },
  {
    id: 47,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "来週の幹部会議ですが、社長の都合により、月曜日の午前10時から木曜日の午後2時に変更になりました。",
    choices: ["月曜日10時", "火曜日14時", "水曜日13時", "木曜日14時"],
    answer: 3,
    detail: "木曜日の午後2時に変更",
  },
  {
    id: 48,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "この度、長年にわたりご愛顧いただいておりました当商品の製造を、来月末をもって終了させていただくことになりました。",
    choices: ["今月末", "来月末", "再来月", "来週"],
    answer: 1,
    detail: "来月末をもって終了",
  },
  {
    id: 49,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "新しいプロジェクトのキックオフミーティングですが、来週の金曜日の午後3時から、第一会議室で行います。資料は前日までにお送りします。",
    choices: [
      "木曜日15時・第一会議室",
      "金曜日15時・第一会議室",
      "金曜日14時・第二会議室",
      "月曜日10時・第一会議室",
    ],
    answer: 1,
    detail: "金曜日の午後3時から、第一会議室",
  },
  {
    id: 50,
    type: "listening",
    typeName: "🎧 Listening",
    audioText:
      "この度、弊社は来月をもちまして、現在の本社ビルから新しいオフィスに移転することになりました。新住所は後日改めてご案内申し上げます。",
    choices: ["今月", "来月", "再来月", "来週"],
    answer: 1,
    detail: "来月をもちまして移転",
  },
];

// ==================== DATA SET ====================
const QUESTION_SETS = {
  n5: N5_QUESTIONS,
  n4: N4_QUESTIONS,
  n3: N3_QUESTIONS,
  n2: N2_QUESTIONS,
  n1: N1_QUESTIONS,
};
const TIME_LIMITS = { n5: 90, n4: 95, n3: 100, n2: 105, n1: 110 };

// ==================== STATE ====================
let currentLevel = null;
let currentQuestions = [];
let userAnswers = new Array(50).fill(null);
let currentIndex = 0;
let examTimer = null;
let timeLeft = 0;

// DOM Elements
const $ = (id) => document.getElementById(id);

// Show screen
function showScreen(screenId) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  $(screenId).classList.add("active");
}

// Format time (mm:ss)
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// Start exam
function startExam(level) {
  currentLevel = level;
  currentQuestions = QUESTION_SETS[level];
  if (!currentQuestions) {
    alert("Maaf, soal untuk level ini belum tersedia.");
    return;
  }

  userAnswers = new Array(50).fill(null);
  currentIndex = 0;
  timeLeft = TIME_LIMITS[level] * 60;
  $("examTimer").textContent = formatTime(timeLeft);

  if (examTimer) clearInterval(examTimer);
  examTimer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(examTimer);
      alert("Waktu habis! Ujian akan dinilai.");
      submitExam();
    } else {
      timeLeft--;
      $("examTimer").textContent = formatTime(timeLeft);
    }
  }, 1000);

  $("headerScore").textContent = "0 pt";
  showScreen("screenExam");
  loadQuestion();
}

// Load question
function loadQuestion() {
  const q = currentQuestions[currentIndex];
  if (!q) return;
  const isReorder = q.type === "reorder";

  $("examCounter").textContent = `Soal ${currentIndex + 1} / 50`;
  $("examProgressFill").style.width = `${((currentIndex + 1) / 50) * 100}%`;
  $("questionTypeBadge").textContent = getTypeName(q.type);

  $("reorderContainer").style.display = "none";
  $("optionsContainer").style.display = "grid";

  if (isReorder) renderReorderQuestion(q);
  else renderNormalQuestion(q);

  $("prevBtn").disabled = currentIndex === 0;
  $("nextBtn").style.display = currentIndex === 49 ? "none" : "flex";
  $("submitBtn").style.display = currentIndex === 49 ? "flex" : "none";
  updateHeaderScore();
}

function getTypeName(type) {
  const types = {
    vocab: "📖 言語知識（語彙）",
    kanji: "漢 言語知識（漢字）",
    grammar: "📝 言語知識（文法）",
    reorder: "🔄 文の組み立て",
    reading: "📚 読解",
    listening: "🎧 聴解",
  };
  return types[type] || "問題";
}

function renderNormalQuestion(q) {
  let html = "";
  if (q.passage) html += `<div class="passage-text">${q.passage}</div>`;
  if (q.audioText)
    html += `<div class="audio-sim">
      <span class="audio-label">🎧 Audio Listening</span>
      <div class="audio-controls">
        <button class="audio-play-btn" id="audioPlayBtn" onclick="playAudio(this)" data-text="${q.audioText.replace(/"/g, "&quot;")}">▶</button>
        <span class="audio-hint">▶ を押して音声を再生してください</span>
      </div>
    </div>`;
  if (q.jp) html += `<div class="question-jp">${q.jp}</div>`;
  if (q.text) html += `<p class="question-text">${q.text}</p>`;
  $("questionBox").innerHTML = html;

  const savedAnswer = userAnswers[currentIndex];
  let optionsHtml = "";
  q.choices.forEach((choice, idx) => {
    optionsHtml += `<label class="option-item ${savedAnswer === idx ? "selected" : ""}" data-value="${idx}">
      <input type="radio" name="question" value="${idx}" ${savedAnswer === idx ? "checked" : ""}>
      <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
      <span class="option-text">${choice}</span>
    </label>`;
  });
  $("optionsContainer").innerHTML = optionsHtml;

  document.querySelectorAll(".option-item").forEach((label) => {
    label.addEventListener("click", (e) => {
      document
        .querySelectorAll(".option-item")
        .forEach((l) => l.classList.remove("selected"));
      label.classList.add("selected");
      const radio = label.querySelector("input");
      if (radio) {
        radio.checked = true;
        userAnswers[currentIndex] = parseInt(radio.value);
        updateHeaderScore();
      }
    });
  });
}

function renderReorderQuestion(q) {
  // Format JLPT asli: prefix ★ ★ ★ ★ suffix, pilih urutan yang benar
  const stars = "★　★　★　★";
  $("questionBox").innerHTML = `
    <p class="question-text" style="font-size:0.95rem;color:var(--muted);margin-bottom:0.5rem;">文の★★★★に入る言葉の最もよい組み合わせを、1・2・3・4から一つ選んでください。</p>
    <div class="question-jp" style="font-size:1.4rem;line-height:2.2;letter-spacing:0.05em;">
      ${q.prefix}<span style="color:var(--yellow);font-weight:700;letter-spacing:0.15em;">　★　★　★　★　</span>${q.suffix}
    </div>`;

  // Render pilihan sebagai MC biasa dengan urutan kata
  const savedAnswer = userAnswers[currentIndex];
  let optionsHtml = "";
  q.choices.forEach((choice, idx) => {
    const choiceText = choice.join("　");
    optionsHtml += `<label class="option-item ${savedAnswer === idx ? "selected" : ""}" data-value="${idx}">
      <input type="radio" name="question" value="${idx}" ${savedAnswer === idx ? "checked" : ""}>
      <span class="option-letter">${idx + 1}</span>
      <span class="option-text" style="font-family:'Noto Sans JP',sans-serif;font-size:1.05rem;">${choiceText}</span>
    </label>`;
  });

  $("reorderContainer").style.display = "none";
  $("optionsContainer").style.display = "grid";
  $("optionsContainer").innerHTML = optionsHtml;

  document.querySelectorAll(".option-item").forEach((label) => {
    label.addEventListener("click", () => {
      document
        .querySelectorAll(".option-item")
        .forEach((l) => l.classList.remove("selected"));
      label.classList.add("selected");
      const radio = label.querySelector("input");
      if (radio) {
        radio.checked = true;
        userAnswers[currentIndex] = parseInt(radio.value);
        updateHeaderScore();
      }
    });
  });
}

function submitReorderAnswer() {
  // Not used anymore (reorder is now MC), but keep for safety
  nextQuestion();
}

function nextQuestion() {
  if (window.speechSynthesis && window.speechSynthesis.speaking)
    window.speechSynthesis.cancel();
  if (currentIndex < 49) {
    currentIndex++;
    loadQuestion();
  }
}
function prevQuestion() {
  if (window.speechSynthesis && window.speechSynthesis.speaking)
    window.speechSynthesis.cancel();
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion();
  }
}

function updateHeaderScore() {
  let score = 0;
  for (let i = 0; i < userAnswers.length; i++) {
    const ans = userAnswers[i];
    if (ans !== null && ans !== -1) {
      const q = currentQuestions[i];
      if (q.type === "reorder") {
        if (ans === q.answer) score += 2;
      } else {
        if (ans === q.answer) score += 2;
      }
    }
  }
  $("headerScore").textContent = `${score} pt`;
}

// Target kelulusan per level (sesuai standar JLPT)
const PASSING_RATE = { n5: 45, n4: 50, n3: 55, n2: 60, n1: 65 };

function submitExam() {
  if (examTimer) clearInterval(examTimer);
  let score = 0,
    correct = 0,
    wrong = 0;
  let categoryStats = {
    vocab: { correct: 0, total: 0 },
    kanji: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    reorder: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  };

  for (let i = 0; i < currentQuestions.length; i++) {
    const q = currentQuestions[i],
      userAns = userAnswers[i],
      type = q.type;
    categoryStats[type].total++;
    let isCorrect = userAns === q.answer;
    if (isCorrect && userAns !== null && userAns !== -1) {
      score += 2;
      correct++;
      categoryStats[type].correct++;
    } else if (userAns !== null && userAns !== -1) wrong++;
  }

  const percentage = Math.round((score / 100) * 100);
  const passingRate = PASSING_RATE[currentLevel] || 60;
  const isPassed = percentage >= passingRate;

  $("resultScore").textContent = score;
  $("resultPercentage").textContent = `${percentage}%`;
  $("resultCorrect").textContent = correct;
  $("resultWrong").textContent = wrong;

  // Tampilkan target message
  const targetEl = $("targetMessage");
  if (targetEl) {
    targetEl.textContent = `Target ${currentLevel?.toUpperCase()}: ${passingRate}% | Nilai Anda: ${percentage}%`;
    targetEl.style.background = isPassed
      ? "rgba(6,214,160,0.1)"
      : "rgba(239,35,60,0.1)";
    targetEl.style.borderColor = isPassed ? "var(--green)" : "var(--red)";
    targetEl.style.color = isPassed ? "var(--green)" : "var(--red)";
  }

  const verdictDiv = $("resultVerdict");
  if (isPassed) {
    verdictDiv.innerHTML = `<div class="verdict-icon">✅</div><div class="verdict-text pass">LULUS</div><div class="verdict-sub">${percentage}% ≥ target ${passingRate}%</div>`;
    $("resultEmoji").textContent = "🏆";
    $("resultTitle").textContent = "Selamat! Anda Lulus!";
    $("resultSubtitle").textContent =
      `Nilai ${percentage}% melebihi target ${currentLevel?.toUpperCase()} (${passingRate}%)`;
  } else {
    verdictDiv.innerHTML = `<div class="verdict-icon">📚</div><div class="verdict-text fail">BELUM LULUS</div><div class="verdict-sub">${percentage}% < target ${passingRate}%</div>`;
    $("resultEmoji").textContent = "💪";
    $("resultTitle").textContent = "Terus Berlatih!";
    $("resultSubtitle").textContent =
      `Nilai ${percentage}% belum mencapai target ${currentLevel?.toUpperCase()} (${passingRate}%)`;
  }

  const typeNames = {
    vocab: "📖 言語知識（語彙）",
    kanji: "漢 言語知識（漢字）",
    grammar: "📝 言語知識（文法）",
    reorder: "🔄 文の組み立て",
    reading: "📚 読解",
    listening: "🎧 聴解",
  };
  let breakdownHtml = "";
  for (const [type, stats] of Object.entries(categoryStats)) {
    const typePct =
      stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    breakdownHtml += `<div class="breakdown-item"><span class="breakdown-type">${typeNames[type]}</span><div class="breakdown-bar-container"><div class="breakdown-bar" style="width: ${typePct}%"></div></div><span class="breakdown-stats">${stats.correct}/${stats.total} (${typePct}%)</span></div>`;
  }
  $("breakdownList").innerHTML = breakdownHtml;

  // Simpan progress ke localStorage
  if (currentLevel) {
    const progressKey = `${currentLevel}_progress`;
    try {
      const existing = JSON.parse(localStorage.getItem(progressKey) || "{}");
      existing.quizDone = (existing.quizDone || 0) + 1;
      existing.lastScore = `${percentage}%`;
      if (!existing.bestScore || percentage > parseInt(existing.bestScore)) {
        existing.bestScore = `${percentage}%`;
      }
      localStorage.setItem(progressKey, JSON.stringify(existing));
    } catch (e) {
      console.warn("Gagal simpan progress:", e);
    }
  }

  showScreen("screenResult");
}

// Event Listeners
document.querySelectorAll(".level-card").forEach((card) => {
  card.addEventListener("click", () => {
    startExam(card.dataset.level);
  });
});
$("prevBtn")?.addEventListener("click", prevQuestion);
$("nextBtn")?.addEventListener("click", nextQuestion);
$("submitBtn")?.addEventListener("click", submitExam);
$("retryExamBtn")?.addEventListener("click", () => {
  if (currentLevel) startExam(currentLevel);
});
$("backLevelBtn")?.addEventListener("click", () => showScreen("screenLevel"));
$("reorderSubmitBtn")?.addEventListener("click", submitReorderAnswer);

// Text-to-Speech for Listening questions
let ttsUtterance = null;

function playAudio(btn) {
  const text = btn.dataset.text;
  if (!text || !window.speechSynthesis) {
    alert(
      "Browser Anda tidak mendukung Text-to-Speech. Coba gunakan Chrome atau Edge.",
    );
    return;
  }

  // If already playing, stop
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    btn.textContent = "▶";
    btn.classList.remove("playing");
    return;
  }

  ttsUtterance = new SpeechSynthesisUtterance(text);
  ttsUtterance.lang = "ja-JP";
  ttsUtterance.rate = 0.85;
  ttsUtterance.pitch = 1;

  // Try to pick a Japanese voice
  const voices = window.speechSynthesis.getVoices();
  const jaVoice = voices.find((v) => v.lang.startsWith("ja"));
  if (jaVoice) ttsUtterance.voice = jaVoice;

  ttsUtterance.onstart = () => {
    btn.textContent = "⏹";
    btn.classList.add("playing");
  };
  ttsUtterance.onend = ttsUtterance.onerror = () => {
    btn.textContent = "▶";
    btn.classList.remove("playing");
  };

  window.speechSynthesis.speak(ttsUtterance);
}

// Initialize
function init() {
  showScreen("screenLevel");
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();
