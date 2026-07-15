/* ========================================
   JLPT N2 - Data Lengkap untuk Lulus Ujian
   ======================================== */

// ==================== KOSAKATA N2 ====================
const VOCAB_DATA = [
  // Kata Kerja N2
  {
    jp: "扱う",
    reading: "あつかう",
    meaning: "Menangani, memperlakukan",
    type: "verb",
    example: "機械を扱う。",
    trans: "Menangani mesin.",
  },
  {
    jp: "営む",
    reading: "いとなむ",
    meaning: "Menjalankan (bisnis)",
    type: "verb",
    example: "商店を営む。",
    trans: "Menjalankan toko.",
  },
  {
    jp: "祝う",
    reading: "いわう",
    meaning: "Merayakan",
    type: "verb",
    example: "誕生日を祝う。",
    trans: "Merayakan ulang tahun.",
  },
  {
    jp: "受け入れる",
    reading: "うけいれる",
    meaning: "Menerima",
    type: "verb",
    example: "事実を受け入れる。",
    trans: "Menerima kenyataan.",
  },
  {
    jp: "失う",
    reading: "うしなう",
    meaning: "Kehilangan",
    type: "verb",
    example: "チャンスを失う。",
    trans: "Kehilangan kesempatan.",
  },
  {
    jp: "疑う",
    reading: "うたがう",
    meaning: "Meragukan",
    type: "verb",
    example: "彼の言葉を疑う。",
    trans: "Meragukan ucapannya.",
  },
  {
    jp: "奪う",
    reading: "うばう",
    meaning: "Merampas",
    type: "verb",
    example: "自由を奪う。",
    trans: "Merampas kebebasan.",
  },
  {
    jp: "得る",
    reading: "える",
    meaning: "Memperoleh",
    type: "verb",
    example: "信頼を得る。",
    trans: "Memperoleh kepercayaan.",
  },
  {
    jp: "追う",
    reading: "おう",
    meaning: "Mengejar",
    type: "verb",
    example: "夢を追う。",
    trans: "Mengejar mimpi.",
  },
  {
    jp: "納める",
    reading: "おさめる",
    meaning: "Membayar",
    type: "verb",
    example: "税金を納める。",
    trans: "Membayar pajak.",
  },
  {
    jp: "恐れる",
    reading: "おそれる",
    meaning: "Takut",
    type: "verb",
    example: "失敗を恐れる。",
    trans: "Takut gagal.",
  },
  {
    jp: "抱える",
    reading: "かかえる",
    meaning: "Menanggung",
    type: "verb",
    example: "問題を抱える。",
    trans: "Menanggung masalah.",
  },
  {
    jp: "重ねる",
    reading: "かさねる",
    meaning: "Menumpuk",
    type: "verb",
    example: "努力を重ねる。",
    trans: "Terus berusaha.",
  },
  {
    jp: "傾く",
    reading: "かたむく",
    meaning: "Condong",
    type: "verb",
    example: "意見が傾く。",
    trans: "Pendapat condong.",
  },
  {
    jp: "試みる",
    reading: "こころみる",
    meaning: "Mencoba",
    type: "verb",
    example: "新しい方法を試みる。",
    trans: "Mencoba cara baru.",
  },
  {
    jp: "断る",
    reading: "ことわる",
    meaning: "Menolak",
    type: "verb",
    example: "誘いを断る。",
    trans: "Menolak ajakan.",
  },
  {
    jp: "避ける",
    reading: "さける",
    meaning: "Menghindari",
    type: "verb",
    example: "事故を避ける。",
    trans: "Menghindari kecelakaan.",
  },
  {
    jp: "支える",
    reading: "ささえる",
    meaning: "Mendukung",
    type: "verb",
    example: "家族を支える。",
    trans: "Mendukung keluarga.",
  },
  {
    jp: "沈む",
    reading: "しずむ",
    meaning: "Tenggelam",
    type: "verb",
    example: "気分が沈む。",
    trans: "Perasaan muram.",
  },
  {
    jp: "励ます",
    reading: "はげます",
    meaning: "Memotivasi",
    type: "verb",
    example: "友達を励ます。",
    trans: "Memotivasi teman.",
  },
  {
    jp: "報いる",
    reading: "むくいる",
    meaning: "Membalas",
    type: "verb",
    example: "努力が報われる。",
    trans: "Usaha terbayar.",
  },
  {
    jp: "悩む",
    reading: "なやむ",
    meaning: "Bersedih",
    type: "verb",
    example: "将来について悩む。",
    trans: "Khawatir masa depan.",
  },
  {
    jp: "逃げる",
    reading: "にげる",
    meaning: "Melarikan diri",
    type: "verb",
    example: "現実から逃げる。",
    trans: "Lari dari kenyataan.",
  },
  {
    jp: "果たす",
    reading: "はたす",
    meaning: "Melaksanakan",
    type: "verb",
    example: "約束を果たす。",
    trans: "Memenuhi janji.",
  },
  {
    jp: "貢献する",
    reading: "こうけんする",
    meaning: "Berkontribusi",
    type: "verb",
    example: "社会に貢献する。",
    trans: "Berkontribusi masyarakat.",
  },
  {
    jp: "達成する",
    reading: "たっせいする",
    meaning: "Mencapai",
    type: "verb",
    example: "目標を達成する。",
    trans: "Mencapai target.",
  },
  {
    jp: "確認する",
    reading: "かくにんする",
    meaning: "Mengkonfirmasi",
    type: "verb",
    example: "予定を確認する。",
    trans: "Konfirmasi jadwal.",
  },
  {
    jp: "感謝する",
    reading: "かんしゃする",
    meaning: "Berterima kasih",
    type: "verb",
    example: "親に感謝する。",
    trans: "Terima kasih orang tua.",
  },
  {
    jp: "主張する",
    reading: "しゅちょうする",
    meaning: "Mengklaim",
    type: "verb",
    example: "意見を主張する。",
    trans: "Mempertahankan pendapat.",
  },
  {
    jp: "批判する",
    reading: "ひはんする",
    meaning: "Mengkritik",
    type: "verb",
    example: "政府を批判する。",
    trans: "Mengkritik pemerintah.",
  },
  {
    jp: "参加する",
    reading: "さんかする",
    meaning: "Berpartisipasi",
    type: "verb",
    example: "会議に参加する。",
    trans: "Partisipasi rapat.",
  },

  // Kata Sifat い (i-keiyoushi) N2
  {
    jp: "著しい",
    reading: "いちじるしい",
    meaning: "Sangat mencolok",
    type: "adj-i",
    example: "著しい進歩。",
    trans: "Kemajuan mencolok.",
  },
  {
    jp: "激しい",
    reading: "はげしい",
    meaning: "Sengit, hebat",
    type: "adj-i",
    example: "激しい雨。",
    trans: "Hujan deras.",
  },
  {
    jp: "惜しい",
    reading: "おしい",
    meaning: "Sayang sekali",
    type: "adj-i",
    example: "惜しい結果だった。",
    trans: "Hasilnya sayang sekali.",
  },
  {
    jp: "厳しい",
    reading: "きびしい",
    meaning: "Keras, ketat",
    type: "adj-i",
    example: "厳しい訓練。",
    trans: "Latihan keras.",
  },
  {
    jp: "鋭い",
    reading: "するどい",
    meaning: "Tajam, cerdas",
    type: "adj-i",
    example: "鋭い質問。",
    trans: "Pertanyaan tajam.",
  },
  {
    jp: "乏しい",
    reading: "とぼしい",
    meaning: "Kurang, miskin",
    type: "adj-i",
    example: "経験が乏しい。",
    trans: "Kurang pengalaman.",
  },
  {
    jp: "悔しい",
    reading: "くやしい",
    meaning: "Menyesal, kesal",
    type: "adj-i",
    example: "負けて悔しい。",
    trans: "Kesal karena kalah.",
  },
  {
    jp: "恥ずかしい",
    reading: "はずかしい",
    meaning: "Malu",
    type: "adj-i",
    example: "失敗して恥ずかしい。",
    trans: "Malu karena gagal.",
  },
  {
    jp: "羨ましい",
    reading: "うらやましい",
    meaning: "Iri, cemburu",
    type: "adj-i",
    example: "あの生活が羨ましい。",
    trans: "Iri dengan kehidupan itu.",
  },
  {
    jp: "たくましい",
    reading: "たくましい",
    meaning: "Tangguh, kuat",
    type: "adj-i",
    example: "たくましい体。",
    trans: "Tubuh yang tangguh.",
  },
  {
    jp: "騒がしい",
    reading: "さわがしい",
    meaning: "Ramai, berisik",
    type: "adj-i",
    example: "騒がしい教室。",
    trans: "Kelas yang berisik.",
  },
  {
    jp: "甚だしい",
    reading: "はなはだしい",
    meaning: "Luar biasa, sangat parah",
    type: "adj-i",
    example: "甚だしい誤解。",
    trans: "Salah paham yang parah.",
  },
  {
    jp: "等しい",
    reading: "ひとしい",
    meaning: "Sama, setara",
    type: "adj-i",
    example: "権利は等しい。",
    trans: "Hak setara.",
  },
  {
    jp: "細かい",
    reading: "こまかい",
    meaning: "Detail, halus",
    type: "adj-i",
    example: "細かい作業。",
    trans: "Pekerjaan detail.",
  },
  {
    jp: "険しい",
    reading: "けわしい",
    meaning: "Curam, terjal",
    type: "adj-i",
    example: "険しい山道。",
    trans: "Jalan gunung yang terjal.",
  },

  // Kata Sifat な (na-keiyoushi) N2
  {
    jp: "貴重な",
    reading: "きちょうな",
    meaning: "Berharga",
    type: "adj-na",
    example: "貴重な経験。",
    trans: "Pengalaman berharga.",
  },
  {
    jp: "厳重な",
    reading: "げんじゅうな",
    meaning: "Ketat, sangat dijaga",
    type: "adj-na",
    example: "厳重な警備。",
    trans: "Keamanan ketat.",
  },
  {
    jp: "公正な",
    reading: "こうせいな",
    meaning: "Adil",
    type: "adj-na",
    example: "公正な判断。",
    trans: "Keputusan adil.",
  },
  {
    jp: "贅沢な",
    reading: "ぜいたくな",
    meaning: "Mewah",
    type: "adj-na",
    example: "贅沢な生活。",
    trans: "Hidup mewah.",
  },
  {
    jp: "率直な",
    reading: "そっちょくな",
    meaning: "Blak-blakan, jujur",
    type: "adj-na",
    example: "率直な意見。",
    trans: "Pendapat jujur.",
  },
  {
    jp: "適切な",
    reading: "てきせつな",
    meaning: "Tepat, sesuai",
    type: "adj-na",
    example: "適切な対応。",
    trans: "Tanggapan tepat.",
  },
  {
    jp: "独特な",
    reading: "どくとくな",
    meaning: "Unik, khas",
    type: "adj-na",
    example: "独特なスタイル。",
    trans: "Gaya unik.",
  },
  {
    jp: "膨大な",
    reading: "ぼうだいな",
    meaning: "Sangat besar/banyak",
    type: "adj-na",
    example: "膨大なデータ。",
    trans: "Data sangat besar.",
  },
  {
    jp: "曖昧な",
    reading: "あいまいな",
    meaning: "Ambigu, tidak jelas",
    type: "adj-na",
    example: "曖昧な返事。",
    trans: "Jawaban yang tidak jelas.",
  },
  {
    jp: "柔軟な",
    reading: "じゅうなんな",
    meaning: "Fleksibel",
    type: "adj-na",
    example: "柔軟な考え方。",
    trans: "Cara berpikir fleksibel.",
  },
  {
    jp: "慎重な",
    reading: "しんちょうな",
    meaning: "Berhati-hati",
    type: "adj-na",
    example: "慎重な判断。",
    trans: "Keputusan yang hati-hati.",
  },
  {
    jp: "急激な",
    reading: "きゅうげきな",
    meaning: "Mendadak, tiba-tiba drastis",
    type: "adj-na",
    example: "急激な変化。",
    trans: "Perubahan yang drastis.",
  },
  {
    jp: "微妙な",
    reading: "びみょうな",
    meaning: "Halus, rumit, sensitif",
    type: "adj-na",
    example: "微妙な問題。",
    trans: "Masalah yang sensitif.",
  },
  {
    jp: "確実な",
    reading: "かくじつな",
    meaning: "Pasti, dapat diandalkan",
    type: "adj-na",
    example: "確実な方法。",
    trans: "Metode yang pasti.",
  },
  {
    jp: "複雑な",
    reading: "ふくざつな",
    meaning: "Rumit, kompleks",
    type: "adj-na",
    example: "複雑な問題。",
    trans: "Masalah yang rumit.",
  },
  {
    jp: "深刻な",
    reading: "しんこくな",
    meaning: "Serius, gawat",
    type: "adj-na",
    example: "深刻な問題。",
    trans: "Masalah yang serius.",
  },
  {
    jp: "丁寧な",
    reading: "ていねいな",
    meaning: "Sopan, teliti",
    type: "adj-na",
    example: "丁寧な説明。",
    trans: "Penjelasan yang sopan.",
  },
  {
    jp: "具体的な",
    reading: "ぐたいてきな",
    meaning: "Konkret, spesifik",
    type: "adj-na",
    example: "具体的な例。",
    trans: "Contoh yang konkret.",
  },
  {
    jp: "積極的な",
    reading: "せっきょくてきな",
    meaning: "Aktif, proaktif",
    type: "adj-na",
    example: "積極的な態度。",
    trans: "Sikap yang proaktif.",
  },
  {
    jp: "消極的な",
    reading: "しょうきょくてきな",
    meaning: "Pasif, tidak aktif",
    type: "adj-na",
    example: "消極的な性格。",
    trans: "Kepribadian yang pasif.",
  },

  // Kata Benda N2
  {
    jp: "影響",
    reading: "えいきょう",
    meaning: "Pengaruh",
    type: "noun",
    example: "悪影響。",
    trans: "Pengaruh buruk.",
  },
  {
    jp: "機会",
    reading: "きかい",
    meaning: "Kesempatan",
    type: "noun",
    example: "良い機会。",
    trans: "Kesempatan baik.",
  },
  {
    jp: "技術",
    reading: "ぎじゅつ",
    meaning: "Teknologi",
    type: "noun",
    example: "最新技術。",
    trans: "Teknologi terbaru.",
  },
  {
    jp: "性格",
    reading: "せいかく",
    meaning: "Kepribadian",
    type: "noun",
    example: "明るい性格。",
    trans: "Kepribadian cerah.",
  },
  {
    jp: "態度",
    reading: "たいど",
    meaning: "Sikap",
    type: "noun",
    example: "真剣な態度。",
    trans: "Sikap serius.",
  },
  {
    jp: "価値",
    reading: "かち",
    meaning: "Nilai",
    type: "noun",
    example: "高い価値。",
    trans: "Nilai tinggi.",
  },
  {
    jp: "能力",
    reading: "のうりょく",
    meaning: "Kemampuan",
    type: "noun",
    example: "能力を伸ばす。",
    trans: "Kembangkan kemampuan.",
  },
  {
    jp: "責任",
    reading: "せきにん",
    meaning: "Tanggung jawab",
    type: "noun",
    example: "責任を取る。",
    trans: "Ambil tanggung jawab.",
  },
  {
    jp: "結果",
    reading: "けっか",
    meaning: "Hasil",
    type: "noun",
    example: "良い結果。",
    trans: "Hasil baik.",
  },
  {
    jp: "理由",
    reading: "りゆう",
    meaning: "Alasan",
    type: "noun",
    example: "理由を説明する。",
    trans: "Jelaskan alasan.",
  },
  {
    jp: "目的",
    reading: "もくてき",
    meaning: "Tujuan",
    type: "noun",
    example: "目的を達成する。",
    trans: "Mencapai tujuan.",
  },
  {
    jp: "方法",
    reading: "ほうほう",
    meaning: "Metode",
    type: "noun",
    example: "効果的な方法。",
    trans: "Metode efektif.",
  },
  {
    jp: "問題",
    reading: "もんだい",
    meaning: "Masalah",
    type: "noun",
    example: "環境問題。",
    trans: "Masalah lingkungan.",
  },
  {
    jp: "解決",
    reading: "かいけつ",
    meaning: "Solusi",
    type: "noun",
    example: "問題を解決する。",
    trans: "Memecahkan masalah.",
  },
  {
    jp: "経験",
    reading: "けいけん",
    meaning: "Pengalaman",
    type: "noun",
    example: "貴重な経験。",
    trans: "Pengalaman berharga.",
  },
  {
    jp: "研究",
    reading: "けんきゅう",
    meaning: "Penelitian",
    type: "noun",
    example: "研究を続ける。",
    trans: "Lanjutkan penelitian.",
  },
  {
    jp: "発展",
    reading: "はってん",
    meaning: "Perkembangan",
    type: "noun",
    example: "経済発展。",
    trans: "Perkembangan ekonomi.",
  },
  {
    jp: "関係",
    reading: "かんけい",
    meaning: "Hubungan",
    type: "noun",
    example: "人間関係。",
    trans: "Hubungan manusia.",
  },
  {
    jp: "社会",
    reading: "しゃかい",
    meaning: "Masyarakat",
    type: "noun",
    example: "現代社会。",
    trans: "Masyarakat modern.",
  },
  {
    jp: "経済",
    reading: "けいざい",
    meaning: "Ekonomi",
    type: "noun",
    example: "日本経済。",
    trans: "Ekonomi Jepang.",
  },
  {
    jp: "政治",
    reading: "せいじ",
    meaning: "Politik",
    type: "noun",
    example: "国際政治。",
    trans: "Politik internasional.",
  },
  {
    jp: "文化",
    reading: "ぶんか",
    meaning: "Budaya",
    type: "noun",
    example: "伝統文化。",
    trans: "Budaya tradisional.",
  },
  {
    jp: "伝統",
    reading: "でんとう",
    meaning: "Tradisi",
    type: "noun",
    example: "古い伝統。",
    trans: "Tradisi lama.",
  },
  {
    jp: "習慣",
    reading: "しゅうかん",
    meaning: "Kebiasaan",
    type: "noun",
    example: "日本の習慣。",
    trans: "Kebiasaan Jepang.",
  },
  {
    jp: "規則",
    reading: "きそく",
    meaning: "Peraturan",
    type: "noun",
    example: "学校の規則。",
    trans: "Peraturan sekolah.",
  },
  {
    jp: "法律",
    reading: "ほうりつ",
    meaning: "Hukum",
    type: "noun",
    example: "新しい法律。",
    trans: "Hukum baru.",
  },
  {
    jp: "意識",
    reading: "いしき",
    meaning: "Kesadaran",
    type: "noun",
    example: "健康意識。",
    trans: "Kesadaran kesehatan.",
  },
  {
    jp: "意見",
    reading: "いけん",
    meaning: "Pendapat",
    type: "noun",
    example: "意見を述べる。",
    trans: "Menyampaikan pendapat.",
  },
  // Kata Benda Tambahan N2
  {
    jp: "原因",
    reading: "げんいん",
    meaning: "Penyebab",
    type: "noun",
    example: "事故の原因。",
    trans: "Penyebab kecelakaan.",
  },
  {
    jp: "目標",
    reading: "もくひょう",
    meaning: "Target, tujuan",
    type: "noun",
    example: "目標を決める。",
    trans: "Menentukan target.",
  },
  {
    jp: "課題",
    reading: "かだい",
    meaning: "Tugas, isu",
    type: "noun",
    example: "重要な課題。",
    trans: "Isu penting.",
  },
  {
    jp: "状況",
    reading: "じょうきょう",
    meaning: "Situasi, kondisi",
    type: "noun",
    example: "現在の状況。",
    trans: "Situasi saat ini.",
  },
  {
    jp: "効果",
    reading: "こうか",
    meaning: "Efek, pengaruh",
    type: "noun",
    example: "薬の効果。",
    trans: "Efek obat.",
  },
  {
    jp: "費用",
    reading: "ひよう",
    meaning: "Biaya",
    type: "noun",
    example: "費用を抑える。",
    trans: "Menekan biaya.",
  },
  {
    jp: "手段",
    reading: "しゅだん",
    meaning: "Cara, sarana",
    type: "noun",
    example: "交通手段。",
    trans: "Sarana transportasi.",
  },
  {
    jp: "印象",
    reading: "いんしょう",
    meaning: "Kesan",
    type: "noun",
    example: "良い印象を与える。",
    trans: "Memberikan kesan baik.",
  },
  {
    jp: "期待",
    reading: "きたい",
    meaning: "Harapan, ekspektasi",
    type: "noun",
    example: "期待に応える。",
    trans: "Memenuhi ekspektasi.",
  },
  {
    jp: "判断",
    reading: "はんだん",
    meaning: "Penilaian, keputusan",
    type: "noun",
    example: "正しい判断。",
    trans: "Keputusan yang benar.",
  },
  {
    jp: "現象",
    reading: "げんしょう",
    meaning: "Fenomena",
    type: "noun",
    example: "自然現象。",
    trans: "Fenomena alam.",
  },
  {
    jp: "環境",
    reading: "かんきょう",
    meaning: "Lingkungan",
    type: "noun",
    example: "自然環境。",
    trans: "Lingkungan alam.",
  },
  {
    jp: "変化",
    reading: "へんか",
    meaning: "Perubahan",
    type: "noun",
    example: "社会の変化。",
    trans: "Perubahan sosial.",
  },
  {
    jp: "過程",
    reading: "かてい",
    meaning: "Proses",
    type: "noun",
    example: "学習の過程。",
    trans: "Proses belajar.",
  },
  {
    jp: "反応",
    reading: "はんのう",
    meaning: "Reaksi, respons",
    type: "noun",
    example: "良い反応。",
    trans: "Reaksi yang baik.",
  },

  // Kata Keterangan N2
  {
    jp: "次第に",
    reading: "しだいに",
    meaning: "Berangsur-angsur",
    type: "adv",
    example: "次第に上手くなった。",
    trans: "Berangsur-angsur menjadi mahir.",
  },
  {
    jp: "徐々に",
    reading: "じょじょに",
    meaning: "Perlahan-lahan",
    type: "adv",
    example: "徐々に回復した。",
    trans: "Perlahan-lahan pulih.",
  },
  {
    jp: "相変わらず",
    reading: "あいかわらず",
    meaning: "Seperti biasa",
    type: "adv",
    example: "相変わらず元気だ。",
    trans: "Seperti biasa tetap sehat.",
  },
  {
    jp: "あらかじめ",
    reading: "あらかじめ",
    meaning: "Sebelumnya, terlebih dahulu",
    type: "adv",
    example: "あらかじめ準備する。",
    trans: "Persiapkan terlebih dahulu.",
  },
  {
    jp: "いずれ",
    reading: "いずれ",
    meaning: "Suatu saat, bagaimanapun",
    type: "adv",
    example: "いずれわかる。",
    trans: "Suatu saat akan paham.",
  },
  {
    jp: "かえって",
    reading: "かえって",
    meaning: "Justru, malah",
    type: "adv",
    example: "かえって悪化した。",
    trans: "Justru semakin parah.",
  },
  {
    jp: "たちまち",
    reading: "たちまち",
    meaning: "Seketika, tiba-tiba",
    type: "adv",
    example: "たちまち広まった。",
    trans: "Seketika menyebar.",
  },
  {
    jp: "なるべく",
    reading: "なるべく",
    meaning: "Sebisa mungkin",
    type: "adv",
    example: "なるべく早く来て。",
    trans: "Datanglah secepat mungkin.",
  },
  {
    jp: "むしろ",
    reading: "むしろ",
    meaning: "Lebih baik, justru",
    type: "adv",
    example: "むしろ賛成だ。",
    trans: "Justru saya setuju.",
  },
  {
    jp: "ますます",
    reading: "ますます",
    meaning: "Semakin, makin",
    type: "adv",
    example: "ますます上手になった。",
    trans: "Semakin mahir.",
  },
  {
    jp: "あいにく",
    reading: "あいにく",
    meaning: "Sayangnya, sialnya",
    type: "adv",
    example: "あいにく雨が降った。",
    trans: "Sayangnya hujan turun.",
  },
  {
    jp: "せめて",
    reading: "せめて",
    meaning: "Setidaknya, minimal",
    type: "adv",
    example: "せめて一度会いたい。",
    trans: "Setidaknya ingin bertemu sekali.",
  },
  {
    jp: "わざわざ",
    reading: "わざわざ",
    meaning: "Sengaja, repot-repot",
    type: "adv",
    example: "わざわざ来てくれた。",
    trans: "Repot-repot datang.",
  },
  {
    jp: "どうせ",
    reading: "どうせ",
    meaning: "Toh, bagaimanapun juga",
    type: "adv",
    example: "どうせ無理だ。",
    trans: "Toh tidak mungkin.",
  },
  {
    jp: "たとえ",
    reading: "たとえ",
    meaning: "Sekalipun, meskipun",
    type: "adv",
    example: "たとえ難しくても諦めない。",
    trans: "Sekalipun sulit, tidak menyerah.",
  },

  // Kata Kerja Tambahan N2
  {
    jp: "諦める",
    reading: "あきらめる",
    meaning: "Menyerah, berhenti",
    type: "verb",
    example: "夢を諦める。",
    trans: "Menyerah pada mimpi.",
  },
  {
    jp: "褒める",
    reading: "ほめる",
    meaning: "Memuji",
    type: "verb",
    example: "子供を褒める。",
    trans: "Memuji anak.",
  },
  {
    jp: "叱る",
    reading: "しかる",
    meaning: "Memarahi",
    type: "verb",
    example: "先生に叱られた。",
    trans: "Dimarahi guru.",
  },
  {
    jp: "認める",
    reading: "みとめる",
    meaning: "Mengakui, menyetujui",
    type: "verb",
    example: "失敗を認める。",
    trans: "Mengakui kegagalan.",
  },
  {
    jp: "乗り越える",
    reading: "のりこえる",
    meaning: "Mengatasi, melewati",
    type: "verb",
    example: "困難を乗り越える。",
    trans: "Mengatasi kesulitan.",
  },
  {
    jp: "引き受ける",
    reading: "ひきうける",
    meaning: "Menerima (tugas)",
    type: "verb",
    example: "仕事を引き受ける。",
    trans: "Menerima pekerjaan.",
  },
  {
    jp: "見直す",
    reading: "みなおす",
    meaning: "Meninjau ulang",
    type: "verb",
    example: "計画を見直す。",
    trans: "Meninjau ulang rencana.",
  },
  {
    jp: "取り組む",
    reading: "とりくむ",
    meaning: "Berupaya, menangani",
    type: "verb",
    example: "問題に取り組む。",
    trans: "Menangani masalah.",
  },
  {
    jp: "思い込む",
    reading: "おもいこむ",
    meaning: "Berkeyakinan kuat",
    type: "verb",
    example: "正しいと思い込む。",
    trans: "Yakin benar.",
  },
  {
    jp: "見かける",
    reading: "みかける",
    meaning: "Kebetulan melihat",
    type: "verb",
    example: "駅で見かけた。",
    trans: "Kebetulan melihat di stasiun.",
  },
];

// ==================== KANJI N2 ====================
const KANJI_DATA = [
  {
    char: "扱",
    on: "ソウ",
    kun: "あつか",
    meaning: "Menangani",
    explanation:
      "Kanji yang berarti 'menangani', dibaca onyomi ソウ dan kunyomi あつか. Contoh: 扱う - menangani.",
    examples: ["扱う - menangani"],
  },
  {
    char: "営",
    on: "エイ",
    kun: "いとな",
    meaning: "Menjalankan bisnis",
    explanation:
      "Kanji yang berarti 'menjalankan bisnis', dibaca onyomi エイ dan kunyomi いとな. Contoh: 営業 - penjualan.",
    examples: ["営業 - penjualan"],
  },
  {
    char: "祝",
    on: "シュク",
    kun: "いわ",
    meaning: "Merayakan",
    explanation:
      "Kanji yang berarti 'merayakan', dibaca onyomi シュク dan kunyomi いわ. Contoh: 祝日 - hari libur.",
    examples: ["祝日 - hari libur"],
  },
  {
    char: "失",
    on: "シツ",
    kun: "うしな",
    meaning: "Kehilangan",
    explanation:
      "Kanji yang berarti 'kehilangan', dibaca onyomi シツ dan kunyomi うしな. Contoh: 失敗 - kegagalan.",
    examples: ["失敗 - kegagalan"],
  },
  {
    char: "疑",
    on: "ギ",
    kun: "うたが",
    meaning: "Meragukan",
    explanation:
      "Kanji yang berarti 'meragukan', dibaca onyomi ギ dan kunyomi うたが. Contoh: 疑問 - keraguan.",
    examples: ["疑問 - keraguan"],
  },
  {
    char: "奪",
    on: "ダツ",
    kun: "うば",
    meaning: "Merampas",
    explanation:
      "Kanji yang berarti 'merampas', dibaca onyomi ダツ dan kunyomi うば. Contoh: 奪取 - perebutan.",
    examples: ["奪取 - perebutan"],
  },
  {
    char: "得",
    on: "トク",
    kun: "え",
    meaning: "Memperoleh",
    explanation:
      "Kanji yang berarti 'memperoleh', dibaca onyomi トク dan kunyomi え. Contoh: 獲得 - perolehan.",
    examples: ["獲得 - perolehan"],
  },
  {
    char: "追",
    on: "ツイ",
    kun: "お",
    meaning: "Mengejar",
    explanation:
      "Kanji yang berarti 'mengejar', dibaca onyomi ツイ dan kunyomi お. Contoh: 追求 - pengejaran.",
    examples: ["追求 - pengejaran"],
  },
  {
    char: "納",
    on: "ノウ",
    kun: "おさ",
    meaning: "Membayar",
    explanation:
      "Kanji yang berarti 'membayar', dibaca onyomi ノウ dan kunyomi おさ. Contoh: 納税 - bayar pajak.",
    examples: ["納税 - bayar pajak"],
  },
  {
    char: "恐",
    on: "キョウ",
    kun: "おそ",
    meaning: "Takut",
    explanation:
      "Kanji yang berarti 'takut', dibaca onyomi キョウ dan kunyomi おそ. Contoh: 恐怖 - ketakutan.",
    examples: ["恐怖 - ketakutan"],
  },
  {
    char: "抱",
    on: "ホウ",
    kun: "かか",
    meaning: "Menanggung",
    explanation:
      "Kanji yang berarti 'menanggung', dibaca onyomi ホウ dan kunyomi かか. Contoh: 抱負 - cita-cita.",
    examples: ["抱負 - cita-cita"],
  },
  {
    char: "重",
    on: "ジュウ",
    kun: "かさ",
    meaning: "Menumpuk",
    explanation:
      "Kanji yang berarti 'menumpuk', dibaca onyomi ジュウ dan kunyomi かさ. Contoh: 重要 - penting.",
    examples: ["重要 - penting"],
  },
  {
    char: "傾",
    on: "ケイ",
    kun: "かたむ",
    meaning: "Condong",
    explanation:
      "Kanji yang berarti 'condong', dibaca onyomi ケイ dan kunyomi かたむ. Contoh: 傾向 - kecenderungan.",
    examples: ["傾向 - kecenderungan"],
  },
  {
    char: "試",
    on: "シ",
    kun: "こころ",
    meaning: "Mencoba",
    explanation:
      "Kanji yang berarti 'mencoba', dibaca onyomi シ dan kunyomi こころ. Contoh: 試験 - ujian.",
    examples: ["試験 - ujian"],
  },
  {
    char: "断",
    on: "ダン",
    kun: "ことわ",
    meaning: "Menolak",
    explanation:
      "Kanji yang berarti 'menolak', dibaca onyomi ダン dan kunyomi ことわ. Contoh: 断定 - kepastian.",
    examples: ["断定 - kepastian"],
  },
  {
    char: "避",
    on: "ヒ",
    kun: "さ",
    meaning: "Menghindari",
    explanation:
      "Kanji yang berarti 'menghindari', dibaca onyomi ヒ dan kunyomi さ. Contoh: 避難 - evakuasi.",
    examples: ["避難 - evakuasi"],
  },
  {
    char: "支",
    on: "シ",
    kun: "ささ",
    meaning: "Mendukung",
    explanation:
      "Kanji yang berarti 'mendukung', dibaca onyomi シ dan kunyomi ささ. Contoh: 支援 - dukungan.",
    examples: ["支援 - dukungan"],
  },
  {
    char: "沈",
    on: "チン",
    kun: "しず",
    meaning: "Tenggelam",
    explanation:
      "Kanji yang berarti 'tenggelam', dibaca onyomi チン dan kunyomi しず. Contoh: 沈没 - tenggelam.",
    examples: ["沈没 - tenggelam"],
  },
  {
    char: "励",
    on: "レイ",
    kun: "はげ",
    meaning: "Memotivasi",
    explanation:
      "Kanji yang berarti 'memotivasi', dibaca onyomi レイ dan kunyomi はげ. Contoh: 励ます - menyemangati.",
    examples: ["励ます - menyemangati"],
  },
  {
    char: "報",
    on: "ホウ",
    kun: "むく",
    meaning: "Membalas",
    explanation:
      "Kanji yang berarti 'membalas', dibaca onyomi ホウ dan kunyomi むく. Contoh: 報告 - laporan.",
    examples: ["報告 - laporan"],
  },
  {
    char: "悩",
    on: "ノウ",
    kun: "なや",
    meaning: "Bersedih",
    explanation:
      "Kanji yang berarti 'bersedih', dibaca onyomi ノウ dan kunyomi なや. Contoh: 悩み - kekhawatiran.",
    examples: ["悩み - kekhawatiran"],
  },
  {
    char: "逃",
    on: "トウ",
    kun: "に",
    meaning: "Melarikan",
    explanation:
      "Kanji yang berarti 'melarikan', dibaca onyomi トウ dan kunyomi に. Contoh: 逃走 - pelarian.",
    examples: ["逃走 - pelarian"],
  },
  {
    char: "果",
    on: "カ",
    kun: "は",
    meaning: "Buah/melaksanakan",
    explanation:
      "Kanji yang berarti 'buah/melaksanakan', dibaca onyomi カ dan kunyomi は. Contoh: 結果 - hasil.",
    examples: ["結果 - hasil"],
  },
  {
    char: "貢",
    on: "コウ",
    kun: "みつ",
    meaning: "Kontribusi",
    explanation:
      "Kanji yang berarti 'kontribusi', dibaca onyomi コウ dan kunyomi みつ. Contoh: 貢献 - kontribusi.",
    examples: ["貢献 - kontribusi"],
  },
  {
    char: "達",
    on: "タツ",
    kun: "",
    meaning: "Mencapai",
    explanation:
      "Kanji yang berarti 'mencapai', dibaca onyomi タツ. Contoh: 達成 - pencapaian.",
    examples: ["達成 - pencapaian"],
  },
  {
    char: "認",
    on: "ニン",
    kun: "みと",
    meaning: "Mengakui",
    explanation:
      "Kanji yang berarti 'mengakui', dibaca onyomi ニン dan kunyomi みと. Contoh: 認識 - kesadaran.",
    examples: ["認識 - kesadaran"],
  },
  {
    char: "感",
    on: "カン",
    kun: "",
    meaning: "Perasaan",
    explanation:
      "Kanji yang berarti 'perasaan', dibaca onyomi カン. Contoh: 感謝 - terima kasih.",
    examples: ["感謝 - terima kasih"],
  },
  {
    char: "主",
    on: "シュ",
    kun: "ぬし",
    meaning: "Utama",
    explanation:
      "Kanji yang berarti 'utama', dibaca onyomi シュ dan kunyomi ぬし. Contoh: 主張 - klaim.",
    examples: ["主張 - klaim"],
  },
  {
    char: "批",
    on: "ヒ",
    kun: "",
    meaning: "Kritik",
    explanation:
      "Kanji yang berarti 'kritik', dibaca onyomi ヒ. Contoh: 批判 - kritikan.",
    examples: ["批判 - kritikan"],
  },
  {
    char: "参",
    on: "サン",
    kun: "まい",
    meaning: "Partisipasi",
    explanation:
      "Kanji yang berarti 'partisipasi', dibaca onyomi サン dan kunyomi まい. Contoh: 参加 - partisipasi.",
    examples: ["参加 - partisipasi"],
  },
  {
    char: "著",
    on: "チョ",
    kun: "いちじる",
    meaning: "Mencolok",
    explanation:
      "Kanji yang berarti 'mencolok', dibaca onyomi チョ dan kunyomi いちじる. Contoh: 著しい - mencolok.",
    examples: ["著しい - mencolok"],
  },
  // ── Kanji JLPT N1 ──
  {
    char: "覇",
    on: "ハ",
    kun: "",
    meaning: "Dominasi, kekuasaan",
    explanation:
      "Kanji yang berarti 'dominasi, kekuasaan', dibaca onyomi ハ. Contoh: 覇権 - hegemoni.",
    examples: ["覇権 - hegemoni", "覇者 - penguasa"],
  },
  {
    char: "謙",
    on: "ケン",
    kun: "",
    meaning: "Merendah, rendah hati",
    explanation:
      "Kanji yang berarti 'merendah, rendah hati', dibaca onyomi ケン. Contoh: 謙虚 - rendah hati.",
    examples: ["謙虚 - rendah hati", "謙遜 - kesederhanaan"],
  },
  {
    char: "摂",
    on: "セツ",
    kun: "おさ",
    meaning: "Mengambil, memasukkan",
    explanation:
      "Kanji yang berarti 'mengambil, memasukkan', dibaca onyomi セツ dan kunyomi おさ. Contoh: 摂取 - konsumsi.",
    examples: ["摂取 - konsumsi", "摂政 - wali"],
  },
  {
    char: "凝",
    on: "ギョウ",
    kun: "こ",
    meaning: "Membeku, menggumpal",
    explanation:
      "Kanji yang berarti 'membeku, menggumpal', dibaca onyomi ギョウ dan kunyomi こ. Contoh: 凝固 - pembekuan.",
    examples: ["凝固 - pembekuan", "凝らす - memusatkan"],
  },
  {
    char: "騰",
    on: "トウ",
    kun: "",
    meaning: "Naik (harga)",
    explanation:
      "Kanji yang berarti 'naik (harga)', dibaca onyomi トウ. Contoh: 高騰 - kenaikan tajam.",
    examples: ["高騰 - kenaikan tajam", "騰貴 - kenaikan harga"],
  },
  {
    char: "衰",
    on: "スイ",
    kun: "おとろ",
    meaning: "Melemah, menurun",
    explanation:
      "Kanji yang berarti 'melemah, menurun', dibaca onyomi スイ dan kunyomi おとろ. Contoh: 衰退 - kemunduran.",
    examples: ["衰退 - kemunduran", "老衰 - pikun"],
  },
  {
    char: "繁",
    on: "ハン",
    kun: "しげ",
    meaning: "Ramai, banyak",
    explanation:
      "Kanji yang berarti 'ramai, banyak', dibaca onyomi ハン dan kunyomi しげ. Contoh: 繁栄 - kemakmuran.",
    examples: ["繁栄 - kemakmuran", "繁盛 - ramai"],
  },
  {
    char: "誇",
    on: "コ",
    kun: "ほこ",
    meaning: "Membanggakan",
    explanation:
      "Kanji yang berarti 'membanggakan', dibaca onyomi コ dan kunyomi ほこ. Contoh: 誇示 - pamer.",
    examples: ["誇示 - pamer", "誇り - kebanggaan"],
  },
  {
    char: "恩",
    on: "オン",
    kun: "",
    meaning: "Kebaikan, budi",
    explanation:
      "Kanji yang berarti 'kebaikan, budi', dibaca onyomi オン. Contoh: 恩恵 - berkat.",
    examples: ["恩恵 - berkat", "感恩 - rasa syukur"],
  },
  {
    char: "徹",
    on: "テツ",
    kun: "",
    meaning: "Menembus, menyeluruh",
    explanation:
      "Kanji yang berarti 'menembus, menyeluruh', dibaca onyomi テツ. Contoh: 徹底 - menyeluruh.",
    examples: ["徹底 - menyeluruh", "徹夜 - begadang"],
  },
  {
    char: "濁",
    on: "ダク",
    kun: "にご",
    meaning: "Keruh, kotor",
    explanation:
      "Kanji yang berarti 'keruh, kotor', dibaca onyomi ダク dan kunyomi にご. Contoh: 混濁 - kekeruhan.",
    examples: ["混濁 - kekeruhan", "濁る - menjadi keruh"],
  },
  {
    char: "粛",
    on: "シュク",
    kun: "",
    meaning: "Sunyi, khidmat",
    explanation:
      "Kanji yang berarti 'sunyi, khidmat', dibaca onyomi シュク. Contoh: 厳粛 - khidmat.",
    examples: ["厳粛 - khidmat", "粛正 - pembersihan"],
  },
  {
    char: "網",
    on: "モウ",
    kun: "あみ",
    meaning: "Jaring, jaringan",
    explanation:
      "Kanji yang berarti 'jaring, jaringan', dibaca onyomi モウ dan kunyomi あみ. Contoh: 通信網 - jaringan komunikasi.",
    examples: ["通信網 - jaringan komunikasi", "網羅 - mencakup semua"],
  },
  {
    char: "峰",
    on: "ホウ",
    kun: "みね",
    meaning: "Puncak gunung",
    explanation:
      "Kanji yang berarti 'puncak gunung', dibaca onyomi ホウ dan kunyomi みね. Contoh: 山峰 - puncak gunung.",
    examples: ["山峰 - puncak gunung", "最高峰 - puncak tertinggi"],
  },
  {
    char: "貫",
    on: "カン",
    kun: "つらぬ",
    meaning: "Menembus, konsisten",
    explanation:
      "Kanji yang berarti 'menembus, konsisten', dibaca onyomi カン dan kunyomi つらぬ. Contoh: 一貫 - konsisten.",
    examples: ["一貫 - konsisten", "貫通 - menembus"],
  },
  {
    char: "概",
    on: "ガイ",
    kun: "おおむ",
    meaning: "Gambaran umum",
    explanation:
      "Kanji yang berarti 'gambaran umum', dibaca onyomi ガイ dan kunyomi おおむ. Contoh: 概念 - konsep.",
    examples: ["概念 - konsep", "概要 - ringkasan"],
  },
  {
    char: "矛",
    on: "ム",
    kun: "ほこ",
    meaning: "Tombak, pertentangan",
    explanation:
      "Kanji yang berarti 'tombak, pertentangan', dibaca onyomi ム dan kunyomi ほこ. Contoh: 矛盾 - kontradiksi.",
    examples: ["矛盾 - kontradiksi", "矛先 - serangan"],
  },
  {
    char: "盾",
    on: "ジュン",
    kun: "たて",
    meaning: "Perisai",
    explanation:
      "Kanji yang berarti 'perisai', dibaca onyomi ジュン dan kunyomi たて. Contoh: 矛盾 - kontradiksi.",
    examples: ["矛盾 - kontradiksi", "盾突く - membantah"],
  },
  {
    char: "疎",
    on: "ソ",
    kun: "うと",
    meaning: "Jauh, renggang",
    explanation:
      "Kanji yang berarti 'jauh, renggang', dibaca onyomi ソ dan kunyomi うと. Contoh: 疎外 - pengasingan.",
    examples: ["疎外 - pengasingan", "疎遠 - jauh hubungan"],
  },
  {
    char: "窃",
    on: "セツ",
    kun: "ぬす",
    meaning: "Mencuri diam-diam",
    explanation:
      "Kanji yang berarti 'mencuri diam-diam', dibaca onyomi セツ dan kunyomi ぬす. Contoh: 窃盗 - pencurian.",
    examples: ["窃盗 - pencurian", "窃取 - mengutil"],
  },
  {
    char: "暦",
    on: "レキ",
    kun: "こよみ",
    meaning: "Kalender",
    explanation:
      "Kanji yang berarti 'kalender', dibaca onyomi レキ dan kunyomi こよみ. Contoh: 西暦 - tahun Masehi.",
    examples: ["西暦 - tahun Masehi", "暦年 - tahun kalender"],
  },
  {
    char: "奨",
    on: "ショウ",
    kun: "すす",
    meaning: "Mendorong, menganjurkan",
    explanation:
      "Kanji yang berarti 'mendorong, menganjurkan', dibaca onyomi ショウ dan kunyomi すす. Contoh: 奨励 - dorongan.",
    examples: ["奨励 - dorongan", "奨学金 - beasiswa"],
  },
  {
    char: "拠",
    on: "キョ",
    kun: "よ",
    meaning: "Bergantung, bersandar",
    explanation:
      "Kanji yang berarti 'bergantung, bersandar', dibaca onyomi キョ dan kunyomi よ. Contoh: 根拠 - dasar.",
    examples: ["根拠 - dasar", "拠点 - titik utama"],
  },
  {
    char: "妥",
    on: "ダ",
    kun: "",
    meaning: "Tepat, layak",
    explanation:
      "Kanji yang berarti 'tepat, layak', dibaca onyomi ダ. Contoh: 妥当 - layak.",
    examples: ["妥当 - layak", "妥協 - kompromi"],
  },
  {
    char: "遂",
    on: "スイ",
    kun: "と",
    meaning: "Melaksanakan, akhirnya",
    explanation:
      "Kanji yang berarti 'melaksanakan, akhirnya', dibaca onyomi スイ dan kunyomi と. Contoh: 遂行 - pelaksanaan.",
    examples: ["遂行 - pelaksanaan", "遂げる - menyelesaikan"],
  },
  {
    char: "促",
    on: "ソク",
    kun: "うなが",
    meaning: "Mendorong, mempercepat",
    explanation:
      "Kanji yang berarti 'mendorong, mempercepat', dibaca onyomi ソク dan kunyomi うなが. Contoh: 促進 - promosi.",
    examples: ["促進 - promosi", "促す - mendorong"],
  },
  {
    char: "廉",
    on: "レン",
    kun: "かど",
    meaning: "Murah, jujur",
    explanation:
      "Kanji yang berarti 'murah, jujur', dibaca onyomi レン dan kunyomi かど. Contoh: 廉価 - murah.",
    examples: ["廉価 - murah", "清廉 - bersih jujur"],
  },
  {
    char: "崇",
    on: "スウ",
    kun: "あが",
    meaning: "Memuja, menghormati",
    explanation:
      "Kanji yang berarti 'memuja, menghormati', dibaca onyomi スウ dan kunyomi あが. Contoh: 崇拝 - pemujaan.",
    examples: ["崇拝 - pemujaan", "崇高 - luhur"],
  },
  {
    char: "献",
    on: "ケン",
    kun: "たてまつ",
    meaning: "Mempersembahkan",
    explanation:
      "Kanji yang berarti 'mempersembahkan', dibaca onyomi ケン dan kunyomi たてまつ. Contoh: 貢献 - kontribusi.",
    examples: ["貢献 - kontribusi", "献身 - pengabdian"],
  },
  {
    char: "穏",
    on: "オン",
    kun: "おだ",
    meaning: "Tenang, damai",
    explanation:
      "Kanji yang berarti 'tenang, damai', dibaca onyomi オン dan kunyomi おだ. Contoh: 穏やか - tenang.",
    examples: ["穏やか - tenang", "平穏 - kedamaian"],
  },
  {
    char: "礎",
    on: "ソ",
    kun: "いしずえ",
    meaning: "Fondasi, pondasi",
    explanation:
      "Kanji yang berarti 'fondasi, pondasi', dibaca onyomi ソ dan kunyomi いしずえ. Contoh: 基礎 - dasar.",
    examples: ["基礎 - dasar", "礎石 - batu fondasi"],
  },
];

// ==================== BUNPOU N2 ====================
const GRAMMAR_DATA = [
  {
    pattern: "〜に際して",
    meaning: "Pada saat ~ (kesempatan penting)",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + に際して",
    explanation:
      "Menyatakan momen atau kesempatan penting saat sesuatu dilakukan, biasanya untuk acara resmi seperti pembukaan, kelulusan, atau pernikahan. Contoh: 開会に際して、挨拶する (pada saat pembukaan, memberi sambutan).",
    tips: "Lebih formal daripada 〜とき dan sering muncul dalam pidato atau tulisan resmi, jarang dipakai untuk kejadian sehari-hari yang kecil.",
    example: "開会に際して、挨拶する。",
    trans: "Pada saat pembukaan, memberi sambutan.",
  },
  {
    pattern: "〜に従って",
    meaning: "Seiring dengan ~",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + に従って",
    explanation:
      "Memiliki dua arti: mengikuti aturan/perintah, atau menyatakan perubahan yang terjadi seiring perubahan lain. Contoh: 年齢に従って体が弱くなる (seiring usia, tubuh melemah).",
    tips: "Saat berarti 'seiring perubahan', maknanya mirip 〜につれて, tetapi 〜に従って terkesan sedikit lebih formal.",
    example: "年齢に従って体が弱くなる。",
    trans: "Seiring usia, tubuh melemah.",
  },
  {
    pattern: "〜に伴って",
    meaning: "Bersamaan dengan ~",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + に伴って",
    explanation:
      "Menyatakan bahwa suatu hal terjadi bersamaan dengan perubahan atau peristiwa lain. Contoh: 経済発展に伴って問題も増えた (bersamaan dengan perkembangan ekonomi, masalah juga bertambah).",
    tips: "Sering dipakai di berita dan tulisan formal untuk menghubungkan dua perubahan besar yang terjadi bersamaan.",
    example: "経済発展に伴って問題も増えた。",
    trans: "Bersamaan ekonomi, masalah bertambah.",
  },
  {
    pattern: "〜に応じて",
    meaning: "Sesuai dengan ~",
    structure: "Kata Benda + に応じて",
    explanation:
      "Menyatakan bahwa suatu tindakan disesuaikan dengan situasi, kebutuhan, atau kondisi yang disebutkan. Contoh: 予算に応じて計画を立てる (membuat rencana sesuai anggaran).",
    tips: "Menekankan kesesuaian atau penyesuaian, berbeda dari 〜によって yang lebih menekankan sebab atau variasi.",
    example: "予算に応じて計画を立てる。",
    trans: "Buat rencana sesuai anggaran.",
  },
  {
    pattern: "〜に基づいて",
    meaning: "Berdasarkan ~",
    structure: "Kata Benda + に基づいて",
    explanation:
      "Menyatakan bahwa suatu tindakan atau penilaian didasarkan pada fakta, data, atau aturan tertentu. Contoh: 事実に基づいて判断する (menilai berdasarkan fakta).",
    tips: "Sering dipakai untuk hal formal seperti hukum, laporan, dan penelitian; kata benda sebelum pola ini biasanya berupa sumber informasi yang konkret.",
    example: "事実に基づいて判断する。",
    trans: "Menilai berdasarkan fakta.",
  },
  {
    pattern: "〜に対して",
    meaning: "Terhadap ~",
    structure: "Kata Benda + に対して",
    explanation:
      "Menyatakan arah suatu sikap, perasaan, atau tindakan ditujukan kepada seseorang atau sesuatu. Contoh: 先生に対して敬意を表す (menunjukkan hormat terhadap guru).",
    tips: "Berbeda dari 〜について (tentang), 〜に対して menekankan objek yang menerima sikap atau tindakan, bukan sekadar topik pembicaraan.",
    example: "先生に対して敬意を表す。",
    trans: "Hormat terhadap guru.",
  },
  {
    pattern: "〜によって",
    meaning: "Oleh ~ / Tergantung ~",
    structure: "Kata Benda + によって",
    explanation:
      "Menyatakan bahwa sesuatu berbeda atau ditentukan tergantung pada faktor yang disebutkan; dalam kalimat pasif formal juga bisa berarti 'oleh (pelaku)'. Contoh: 人によって考え方が違う (cara berpikir berbeda tergantung orang).",
    tips: "Pola terkait 〜による + kata benda dipakai untuk menerangkan kata benda berikutnya, misalnya 地震による被害 (kerusakan akibat gempa).",
    example: "人によって考え方が違う。",
    trans: "Pendapat berbeda tergantung orang.",
  },
  {
    pattern: "〜を通じて",
    meaning: "Melalui ~",
    structure: "Kata Benda + を通じて",
    explanation:
      "Menyatakan sarana atau perantara yang digunakan untuk mencapai sesuatu, atau rentang waktu yang berlangsung terus-menerus. Contoh: 新聞を通じて情報を得る (mendapat informasi melalui koran).",
    tips: "Mirip dengan 〜を通して, namun 〜を通じて terkesan sedikit lebih formal dan sering dipakai untuk media atau jalur komunikasi.",
    example: "新聞を通じて情報を得る。",
    trans: "Dapat info melalui koran.",
  },
  {
    pattern: "〜に代わって",
    meaning: "Sebagai pengganti ~",
    structure: "Kata Benda + に代わって",
    explanation:
      "Menyatakan bahwa seseorang atau sesuatu bertindak sebagai pengganti pihak yang disebutkan. Contoh: 社長に代わって挨拶する (memberi sambutan sebagai pengganti direktur).",
    tips: "Sering dipakai dalam situasi formal seperti pidato atau surat resmi ketika seseorang mewakili orang lain.",
    example: "社長に代わって挨拶する。",
    trans: "Salam atas nama direktur.",
  },
  {
    pattern: "〜に加えて",
    meaning: "Selain ~",
    structure: "Kata Benda + に加えて",
    explanation:
      "Menyatakan penambahan sesuatu di luar hal yang sudah disebutkan sebelumnya. Contoh: 経験に加えて知識も必要 (selain pengalaman, pengetahuan juga diperlukan).",
    tips: "Fungsinya mirip 〜のほかに, tetapi 〜に加えて lebih menekankan penambahan yang memperkuat, bukan sekadar hal lain di luar itu.",
    example: "経験に加えて知識も必要。",
    trans: "Selain pengalaman, pengetahuan perlu.",
  },
  {
    pattern: "〜に限って",
    meaning: "Khususnya ~",
    structure: "Kata Benda + に限って",
    explanation:
      "Menyatakan bahwa suatu hal terjadi khusus pada waktu atau kondisi tertentu, sering dengan nuansa kebetulan yang tidak diinginkan. Contoh: 今日に限って遅刻した (khusus hari ini terlambat).",
    tips: "Sering dipakai untuk mengungkapkan keluhan atau ketidakberuntungan, misalnya saat hal buruk terjadi justru di saat yang paling tidak diharapkan.",
    example: "今日に限って遅刻した。",
    trans: "Khusus hari ini terlambat.",
  },
  {
    pattern: "〜に限らず",
    meaning: "Tidak terbatas pada ~",
    structure: "Kata Benda + に限らず",
    explanation:
      "Menyatakan bahwa suatu hal tidak hanya berlaku untuk yang disebutkan, tetapi juga untuk hal lain yang lebih luas. Contoh: 子供に限らず大人も楽しめる (bukan hanya anak-anak, orang dewasa juga bisa menikmati).",
    tips: "Berkebalikan makna dengan 〜に限って; pola ini dipakai untuk memperluas cakupan, bukan mempersempitnya.",
    example: "子供に限らず大人も楽しめる。",
    trans: "Bukan hanya anak, dewasa juga.",
  },
  {
    pattern: "〜はもちろん",
    meaning: "Tidak hanya A, bahkan B",
    structure: "Kata Benda + はもちろん",
    explanation:
      "Menyatakan bahwa hal pertama sudah pasti/jelas, dan hal kedua juga berlaku sama atau bahkan lebih. Contoh: 彼は英語はもちろん日本語も話せる (dia bisa bahasa Inggris, apalagi bahasa Jepang).",
    tips: "Sering diikuti oleh 〜も untuk menekankan hal tambahan yang juga berlaku, mirip dengan 'apalagi' dalam bahasa Indonesia.",
    example: "彼は英語はもちろん日本語も話せる。",
    trans: "Dia bisa Inggris, apalagi Jepang.",
  },
  {
    pattern: "〜どころか",
    meaning: "Bukan hanya ~, malah sebaliknya",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk kamus) + どころか",
    explanation:
      "Menyatakan bahwa kenyataan justru bertolak belakang atau jauh melampaui dari yang diharapkan/dibayangkan. Contoh: 助けるどころか邪魔した (bukan membantu, malah mengganggu).",
    tips: "Menekankan kontras yang kuat, sering dipakai untuk menyampaikan kekecewaan atau keterkejutan atas hasil yang berlawanan dengan harapan.",
    example: "助けるどころか邪魔した。",
    trans: "Bukan membantu, malah mengganggu.",
  },
  {
    pattern: "〜ばかりでなく",
    meaning: "Tidak hanya ~ tetapi juga",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk kamus) + ばかりでなく",
    explanation:
      "Menyatakan bahwa suatu hal tidak hanya berlaku pada satu poin, tetapi juga pada poin lain yang disebutkan setelahnya. Contoh: 彼は親切なばかりでなく頭もいい (dia tidak hanya baik hati, tetapi juga pintar).",
    tips: "Mirip dengan 〜だけでなく, sering diikuti 〜も di klausa berikutnya untuk menegaskan hal tambahan.",
    example: "彼は親切なばかりでなく頭もいい。",
    trans: "Dia tidak hanya baik, tapi pintar.",
  },
  {
    pattern: "〜すら",
    meaning: "Bahkan ~",
    structure: "Kata Benda + すら",
    explanation:
      "Menekankan suatu hal ekstrem sebagai contoh untuk menunjukkan betapa parah atau mengejutkannya suatu kondisi. Contoh: 名前すら覚えていない (bahkan namanya pun tidak diingat).",
    tips: "Maknanya mirip dengan 〜さえ, keduanya berarti 'bahkan', dan bisa saling menggantikan dalam banyak konteks.",
    example: "名前すら覚えていない。",
    trans: "Bahkan nama tidak ingat.",
  },
  {
    pattern: "〜さえ〜ば",
    meaning: "Asalkan saja ~",
    structure: "Kata Benda/Kata Kerja (bentuk ~ba) + さえ〜ば",
    explanation:
      "Menyatakan syarat minimal: asalkan satu hal terpenuhi, maka hasil yang diinginkan akan tercapai. Contoh: お金さえあれば何でも買える (asal ada uang, apa pun bisa dibeli).",
    tips: "Menekankan bahwa hal yang disebutkan adalah syarat yang paling penting atau cukup, mengabaikan faktor lain.",
    example: "お金さえあれば何でも買える。",
    trans: "Asal ada uang, apapun bisa.",
  },
  {
    pattern: "〜からといって",
    meaning: "Meskipun ~ bukan berarti",
    structure: "Kalimat biasa + からといって",
    explanation:
      "Menyatakan bahwa suatu alasan tidak selalu menjadi pembenaran penuh atas suatu kesimpulan atau tindakan. Contoh: 若いからといって無理をするな (meski masih muda, jangan memaksakan diri).",
    tips: "Sering diikuti dengan bentuk larangan atau penyangkalan di klausa akhir untuk menegaskan bahwa alasan tersebut tidak cukup.",
    example: "若いからといって無理をするな。",
    trans: "Meski muda, jangan memaksakan.",
  },
  {
    pattern: "〜に違いない",
    meaning: "Pasti ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk kamus) + に違いない",
    explanation:
      "Menyatakan keyakinan kuat pembicara terhadap suatu dugaan berdasarkan bukti atau logika, meski belum tentu pasti. Contoh: 彼は犯人に違いない (dia pasti pelakunya).",
    tips: "Lebih kuat dari 〜だろう dan menunjukkan tingkat keyakinan tinggi, biasanya berdasarkan alasan atau bukti tertentu.",
    example: "彼は犯人に違いない。",
    trans: "Dia pasti pelaku.",
  },
  {
    pattern: "〜に決まっている",
    meaning: "Sudah pasti ~",
    structure:
      "Kata Kerja/Kata Sifat/Kata Benda (bentuk kamus) + に決まっている",
    explanation:
      "Menyatakan keyakinan yang sangat kuat, bahkan terkesan sudah menjadi hal yang sudah pasti secara alami. Contoh: そんなの無理に決まっている (itu sudah pasti tidak mungkin).",
    tips: "Sering dipakai dalam percakapan santai untuk menegaskan pendapat dengan nada yakin, kadang terdengar agak memaksakan pendapat.",
    example: "そんなの無理に決まっている。",
    trans: "Itu sudah pasti tidak mungkin.",
  },
  {
    pattern: "〜おかげで",
    meaning: "Berkat ~ (positif)",
    structure: "Kata Benda/Kata Kerja (bentuk biasa) + おかげで",
    explanation:
      "Menyatakan sebab yang membawa hasil positif, sering diterjemahkan 'berkat'. Contoh: 先生のおかげで合格した (berkat guru, saya lulus).",
    tips: "Berpasangan dengan 〜せいで yang dipakai untuk sebab bernuansa negatif; jangan tertukar penggunaannya.",
    example: "先生のおかげで合格した。",
    trans: "Berkat guru, lulus.",
  },
  {
    pattern: "〜せいで",
    meaning: "Akibat ~ (negatif)",
    structure: "Kata Benda/Kata Kerja (bentuk biasa) + せいで",
    explanation:
      "Menyatakan sebab yang membawa hasil negatif atau tidak diinginkan. Contoh: 雨のせいで遅れた (terlambat karena hujan).",
    tips: "Berkebalikan dengan 〜おかげで; gunakan 〜せいで hanya saat menyalahkan sesuatu atas hasil buruk.",
    example: "雨のせいで遅れた。",
    trans: "Terlambat karena hujan.",
  },
  {
    pattern: "〜ついでに",
    meaning: "Sambil ~",
    structure: "Kata Kerja (bentuk kamus/~ta)/Kata Benda + の + ついでに",
    explanation:
      "Menyatakan bahwa suatu tindakan dilakukan sekaligus/sambil melakukan tindakan utama lain, memanfaatkan kesempatan yang ada. Contoh: 買い物のついでに本を借りた (sambil belanja, meminjam buku).",
    tips: "Menekankan efisiensi—memanfaatkan momen yang sudah ada untuk melakukan hal tambahan tanpa usaha ekstra.",
    example: "買い物のついでに本を借りた。",
    trans: "Sambil belanja, pinjam buku.",
  },
  {
    pattern: "〜にかけては",
    meaning: "Dalam hal ~",
    structure: "Kata Benda + にかけては",
    explanation:
      "Menyatakan bidang atau hal tertentu di mana seseorang/sesuatu sangat unggul dibanding yang lain. Contoh: 料理にかけては彼の右に出る者はいない (dalam hal memasak, tak ada yang mengalahkan dia).",
    tips: "Selalu dipakai dalam konteks pujian atau pengakuan atas keahlian, jarang dipakai untuk hal negatif.",
    example: "料理にかけては彼の右に出る者はいない。",
    trans: "Dalam masak, tak ada yang mengalahkan.",
  },
];

// ==================== LATIHAN MEMBACA N2 ====================
const READING_DATA = [
  {
    title: "環境問題と私たちの役割",
    text: "地球温暖化は深刻な問題です。私たち一人ひとりができることから始めることが大切です。例えば、マイバッグを持ち歩く、電気をこまめに消す、車を使わずに公共交通機関を利用するなど、小さな努力の積み重ねが大きな結果につながります。また、食品ロスを減らすことも環境保護に直結しています。",
    questions: [
      {
        text: "この文章で提案されている行動はどれですか？",
        options: [
          "車をたくさん使う",
          "電気をつけっぱなしにする",
          "マイバッグを持ち歩く",
          "たくさんゴミを出す",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan 'マイバッグを持ち歩く' (membawa tas belanja sendiri) sebagai salah satu contoh tindakan kecil yang diusulkan.",
      },
      {
        text: "文章の内容と合っているものはどれですか？",
        options: [
          "個人の努力は無意味だ",
          "小さな努力も大切だ",
          "環境問題は解決できない",
          "車を使うべきだ",
        ],
        correct: 1,
        explanation:
          "Teks menyatakan '小さな努力の積み重ねが大きな結果につながります' (kumpulan usaha kecil membawa hasil besar), jadi usaha kecil itu penting.",
      },
      {
        text: "食品ロスを減らすことは何に直結していますか？",
        options: ["経済発展", "観光業の促進", "環境保護", "人口増加"],
        correct: 2,
        explanation:
          "Teks menyebutkan '食品ロスを減らすことも環境保護に直結しています' (mengurangi food loss juga berkaitan langsung dengan perlindungan lingkungan).",
      },
    ],
  },
  {
    title: "テクノロジーの進歩",
    text: "近年、人工知能（AI）の発展が目覚ましい。AIは医療、交通、教育など様々な分野で活用されています。特に医療分野では、AIが病気の早期発見に役立っています。しかし一方で、AIの発展によって人間の仕事が奪われるのではないかという心配もあります。このような課題に対して、社会全体で対策を考える必要があります。",
    questions: [
      {
        text: "AIが特に役立っている分野はどこですか？",
        options: ["農業", "医療", "建設", "漁業"],
        correct: 1,
        explanation:
          "Teks menyebutkan '特に医療分野では、AIが病気の早期発見に役立っています' (khususnya di bidang medis, AI membantu deteksi dini penyakit).",
      },
      {
        text: "AIの発展に対する心配として正しいものは？",
        options: [
          "AIが人間を支配する",
          "AIが壊れる",
          "人間の仕事が奪われる",
          "電気代が上がる",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan 'AIの発展によって人間の仕事が奪われるのではないかという心配' (kekhawatiran bahwa pekerjaan manusia akan direbut oleh AI).",
      },
      {
        text: "AIの課題に対してどうすべきだと述べていますか？",
        options: [
          "AIの開発を止める",
          "個人が解決する",
          "社会全体で対策を考える",
          "政府だけが対応する",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '社会全体で対策を考える必要があります' (perlu memikirkan langkah bersama sebagai masyarakat).",
      },
    ],
  },
  {
    title: "日本の少子化問題",
    text: "日本では、出生率の低下が続いており、少子化が深刻な社会問題となっています。少子化の原因としては、晩婚化や育児にかかる費用の増加、女性の社会進出などが挙げられます。政府はこの問題に対処するため、育児休業の拡充や保育所の整備など様々な政策を実施しています。しかし、根本的な解決にはまだ時間がかかるとみられています。",
    questions: [
      {
        text: "少子化の原因として挙げられていないものはどれですか？",
        options: ["晩婚化", "育児費用の増加", "女性の社会進出", "高齢化社会"],
        correct: 3,
        explanation:
          "Teks menyebutkan 晩婚化, 育児費用の増加, 女性の社会進出 sebagai penyebab, sedangkan '高齢化社会' (masyarakat menua) tidak disebutkan sebagai penyebab.",
      },
      {
        text: "政府が実施している対策として正しいものはどれですか？",
        options: [
          "移民受け入れの拡大",
          "育児休業の拡充",
          "結婚の義務化",
          "出産禁止",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '育児休業の拡充や保育所の整備など' (perluasan cuti melahirkan dan penambahan tempat penitipan anak) sebagai kebijakan pemerintah.",
      },
      {
        text: "少子化問題について文章が述べていることは？",
        options: [
          "すでに解決された",
          "根本解決にはまだ時間がかかる",
          "政府の対策は効果がない",
          "原因は一つだけだ",
        ],
        correct: 1,
        explanation:
          "Teks menyatakan '根本的な解決にはまだ時間がかかるとみられています' (penyelesaian mendasar diperkirakan masih butuh waktu).",
      },
    ],
  },
  {
    title: "読書の習慣について",
    text: "読書は知識を広げるだけでなく、想像力や集中力を高める効果があります。しかし、スマートフォンの普及により、特に若い世代の読書量が減少しているという調査結果があります。読書習慣を身につけるためには、毎日少しずつでも本を読む時間を作ることが大切です。図書館を活用することで、費用をかけずに多くの本に触れることができます。",
    questions: [
      {
        text: "読書の効果として述べられていないものはどれですか？",
        options: [
          "知識を広げる",
          "想像力を高める",
          "体力をつける",
          "集中力を高める",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '知識を広げる', '想像力', '集中力を高める' sebagai efek membaca, tetapi tidak menyebutkan 'menambah kekuatan fisik' (体力をつける).",
      },
      {
        text: "若い世代の読書量が減っている原因は何ですか？",
        options: [
          "テレビの普及",
          "スマートフォンの普及",
          "本の値段が高い",
          "学校が忙しい",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan 'スマートフォンの普及により...読書量が減少している' (jumlah bacaan menurun karena meluasnya penggunaan smartphone).",
      },
      {
        text: "費用をかけずに本を読む方法として述べられているものは？",
        options: [
          "電子書籍を使う",
          "友達から借りる",
          "図書館を活用する",
          "古本屋に行く",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '図書館を活用することで、費用をかけずに多くの本に触れることができます' (dengan memanfaatkan perpustakaan, bisa membaca banyak buku tanpa biaya).",
      },
    ],
  },
  {
    title: "日本の食文化",
    text: "日本の食文化は世界的に高い評価を受けており、2013年にはユネスコ無形文化遺産に登録されました。和食の特徴は、だしのうま味を活かした調理法や、季節の食材を大切にする点にあります。また、栄養バランスが良く健康的であることも注目されています。一方で、食生活の欧米化が進み、伝統的な和食を日常的に食べる機会が減っているという現状もあります。",
    questions: [
      {
        text: "和食がユネスコに登録されたのはいつですか？",
        options: ["2010年", "2011年", "2013年", "2015年"],
        correct: 2,
        explanation:
          "Teks menyebutkan '2013年にはユネスコ無形文化遺産に登録されました' (pada tahun 2013 didaftarkan sebagai warisan budaya tak benda UNESCO).",
      },
      {
        text: "和食の特徴として述べられていないものはどれですか？",
        options: [
          "だしのうま味",
          "季節の食材を大切にする",
          "高カロリーである",
          "栄養バランスが良い",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan だしのうま味, 季節の食材, 栄養バランス sebagai ciri khas washoku, tetapi tidak menyebutkan 'tinggi kalori' (高カロリーである).",
      },
      {
        text: "現在の問題として述べられていることは何ですか？",
        options: [
          "和食が世界で食べられなくなった",
          "日本人が料理をしなくなった",
          "食生活の欧米化で和食を食べる機会が減った",
          "和食の材料が手に入らなくなった",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '食生活の欧米化が進み、伝統的な和食を日常的に食べる機会が減っている' (pola makan bergaya Barat meningkat sehingga kesempatan makan washoku tradisional berkurang).",
      },
    ],
  },
  {
    title: "ストレス社会と健康",
    text: "現代社会では、仕事や人間関係などによるストレスが大きな健康問題となっています。過度なストレスは、不眠や食欲不振、さらには心の病気につながることもあります。ストレスを解消する方法として、適度な運動や趣味を持つこと、信頼できる人に話を聞いてもらうことが効果的とされています。また、ストレスの原因を根本から取り除くことも重要です。",
    questions: [
      {
        text: "過度なストレスの影響として述べられていないものはどれですか？",
        options: ["不眠", "食欲不振", "視力低下", "心の病気"],
        correct: 2,
        explanation:
          "Teks menyebutkan '不眠や食欲不振、さらには心の病気' sebagai dampak stres berlebihan, tetapi tidak menyebutkan 'penurunan penglihatan' (視力低下).",
      },
      {
        text: "ストレス解消法として挙げられているものはどれですか？",
        options: [
          "薬を飲む",
          "睡眠を取らない",
          "適度な運動をする",
          "仕事を増やす",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '適度な運動や趣味を持つこと' (olahraga secukupnya dan memiliki hobi) sebagai cara mengatasi stres.",
      },
      {
        text: "ストレス対策として最も根本的なものは何ですか？",
        options: [
          "趣味を持つ",
          "ストレスの原因を取り除く",
          "友達に話す",
          "運動する",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan 'ストレスの原因を根本から取り除くことも重要です' (menghilangkan sumber stres dari akarnya juga penting) sebagai langkah paling mendasar.",
      },
    ],
  },
  {
    title: "都市と地方の格差",
    text: "日本では、東京などの大都市に人口や経済が集中する一方、地方では人口減少が続いています。地方では、働く場所が少なく、若者が都市へ流出してしまうという悪循環が生じています。この問題を解決するために、テレワークの普及や地方への企業誘致、移住支援策などが進められています。地域の魅力を活かした観光業の発展も、地方活性化の一つの手段として注目されています。",
    questions: [
      {
        text: "地方で起きている悪循環とは何ですか？",
        options: [
          "企業が増えすぎる",
          "観光客が増えすぎる",
          "若者が都市へ流出する",
          "高齢者が増えすぎる",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '若者が都市へ流出してしまうという悪循環' (lingkaran buruk berupa arus keluar anak muda ke kota).",
      },
      {
        text: "地方活性化の手段として述べられていないものはどれですか？",
        options: ["テレワークの普及", "企業誘致", "農業の廃止", "観光業の発展"],
        correct: 2,
        explanation:
          "Teks menyebutkan テレワークの普及、企業誘致、観光業の発展 sebagai upaya, tetapi tidak menyebutkan 'penghapusan pertanian' (農業の廃止).",
      },
      {
        text: "大都市の問題として述べられていることは？",
        options: [
          "人口が減少している",
          "人口と経済が集中しすぎている",
          "企業が少ない",
          "観光業が衰退している",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '東京などの大都市に人口や経済が集中する' (populasi dan ekonomi terpusat di kota besar seperti Tokyo).",
      },
    ],
  },
  {
    title: "ボランティア活動の意義",
    text: "ボランティア活動とは、報酬を求めずに自発的に社会や他者のために行動することです。災害時の支援活動や、高齢者・障害者のサポート、環境保護活動など、その形は多岐にわたります。ボランティアに参加することで、社会とのつながりを感じられるだけでなく、自分自身の成長にもつながります。近年では、大学生や社会人がボランティアに参加する機会が増えています。",
    questions: [
      {
        text: "ボランティア活動の定義として正しいものはどれですか？",
        options: [
          "報酬をもらって行う活動",
          "強制的に参加する活動",
          "報酬を求めず自発的に行う活動",
          "政府が命じる活動",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '報酬を求めずに自発的に社会や他者のために行動すること' (bertindak secara sukarela demi masyarakat/orang lain tanpa mengharap imbalan).",
      },
      {
        text: "ボランティアに参加するメリットとして述べられていないものは？",
        options: [
          "社会とのつながりを感じる",
          "自分自身の成長につながる",
          "高い給料が得られる",
          "他者の役に立てる",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan 社会とのつながり, 自分自身の成長 sebagai manfaat, tetapi tidak menyebutkan 'mendapat gaji tinggi' (高い給料が得られる).",
      },
      {
        text: "最近のボランティアの傾向として正しいものは？",
        options: [
          "参加者が減っている",
          "高齢者だけが参加する",
          "大学生や社会人の参加が増えている",
          "政府が廃止しようとしている",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '大学生や社会人がボランティアに参加する機会が増えています' (kesempatan mahasiswa dan pekerja ikut kegiatan sukarela semakin meningkat).",
      },
    ],
  },
  {
    title: "睡眠と健康の関係",
    text: "質の良い睡眠は、心身の健康を維持するために欠かせません。睡眠中、体は細胞の修復を行い、記憶の整理や免疫機能の強化が進められます。成人に必要な睡眠時間は一般的に7〜8時間とされていますが、現代人の多くは慢性的な睡眠不足に悩んでいます。就寝前のスマートフォンの使用や不規則な生活習慣が、睡眠の質を低下させる主な原因として挙げられています。",
    questions: [
      {
        text: "睡眠中に行われることとして述べられていないものはどれですか？",
        options: ["細胞の修復", "記憶の整理", "免疫機能の強化", "筋肉の増加"],
        correct: 3,
        explanation:
          "Teks menyebutkan 細胞の修復, 記憶の整理, 免疫機能の強化 sebagai proses saat tidur, tetapi tidak menyebutkan 'penambahan massa otot' (筋肉の増加).",
      },
      {
        text: "成人に必要な睡眠時間はどれくらいですか？",
        options: ["5〜6時間", "6〜7時間", "7〜8時間", "9〜10時間"],
        correct: 2,
        explanation:
          "Teks menyebutkan '成人に必要な睡眠時間は一般的に7〜8時間とされています' (waktu tidur yang dibutuhkan orang dewasa umumnya 7-8 jam).",
      },
      {
        text: "睡眠の質を低下させる原因として述べられているものは？",
        options: [
          "毎日の運動",
          "就寝前のスマートフォン使用",
          "十分な水分補給",
          "早起きの習慣",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '就寝前のスマートフォンの使用や不規則な生活習慣' (penggunaan smartphone sebelum tidur dan pola hidup tidak teratur) sebagai penyebab turunnya kualitas tidur.",
      },
    ],
  },
  {
    title: "グローバル化と日本語",
    text: "グローバル化の進展により、英語をはじめとする外国語の重要性が高まっています。日本でも、小学校からの英語教育の導入や、大学での英語授業の拡大が進んでいます。しかし一方で、グローバル化が進む中でも日本語の独自性や豊かさを守ることの大切さを訴える声もあります。言語はその国の文化や思想を反映するものであり、母語を大切にすることも国際社会で生きる上で重要だという考え方です。",
    questions: [
      {
        text: "グローバル化によって何の重要性が高まっていますか？",
        options: ["数学", "外国語", "音楽", "体育"],
        correct: 1,
        explanation:
          "Teks menyebutkan '英語をはじめとする外国語の重要性が高まっています' (pentingnya bahasa asing, terutama bahasa Inggris, semakin meningkat).",
      },
      {
        text: "日本で進んでいる教育の変化として正しいものはどれですか？",
        options: [
          "中学校からの英語廃止",
          "小学校からの英語教育導入",
          "大学での日本語授業拡大",
          "高校での中国語必修化",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '小学校からの英語教育の導入' (pengenalan pendidikan bahasa Inggris sejak SD) sebagai perubahan yang terjadi.",
      },
      {
        text: "言語について文章が述べていることは何ですか？",
        options: [
          "英語だけ話せればよい",
          "日本語は時代遅れだ",
          "言語はその国の文化や思想を反映する",
          "外国語より母語のほうが重要だ",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '言語はその国の文化や思想を反映するものであり' (bahasa mencerminkan budaya dan pemikiran suatu negara).",
      },
    ],
  },
];

// ==================== STORAGE ====================
let progress = JSON.parse(localStorage.getItem("n2_progress")) || {
  learnedVocab: [],
  learnedKanji: [],
  learnedGrammar: [],
};

// Variabel filter untuk kosakata
let currentVocabFilter = "all";

// ==================== TAB ====================
function initTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document
        .querySelectorAll(".tab-section")
        .forEach((s) => s.classList.remove("active"));
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      if (btn.dataset.tab === "dokkai") renderReading();
    });
  });
}

// ==================== LEVEL BUTTONS ====================
function initLevelButtons() {
  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".level-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentVocabFilter = btn.dataset.level;
      renderVocab();
    });
  });
}

// ==================== RENDER FUNCTIONS ====================
function renderVocab() {
  let filtered = VOCAB_DATA;
  if (currentVocabFilter !== "all") {
    filtered = VOCAB_DATA.filter((v) => v.type === currentVocabFilter);
  }
  const searchTerm = document
    .getElementById("searchVocab")
    ?.value.toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(
      (v) =>
        v.jp.includes(searchTerm) ||
        v.reading.includes(searchTerm) ||
        v.meaning.toLowerCase().includes(searchTerm),
    );
  }

  const container = document.getElementById("vocabList");
  if (!container) return;
  const typeLabel = {
    verb: "動詞",
    "adj-i": "い形容詞",
    "adj-na": "な形容詞",
    noun: "名詞",
    adv: "副詞",
  };
  const typeColor = {
    verb: "#7209b7",
    "adj-i": "#f72585",
    "adj-na": "#4361ee",
    noun: "#06d6a0",
    adv: "#ffd166",
  };
  container.innerHTML = filtered
    .map(
      (v) => `
    <div class="vocab-card ${progress.learnedVocab.includes(v.jp) ? "learned" : ""}">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">
        <div>
          <div class="vocab-jp">${v.jp}</div>
          <div class="vocab-reading">${v.reading}</div>
        </div>
        <span style="font-size:0.65rem;padding:0.15rem 0.5rem;border-radius:6px;background:${typeColor[v.type] || "#333"}22;color:${typeColor[v.type] || "#aaa"};border:1px solid ${typeColor[v.type] || "#333"}44;white-space:nowrap;flex-shrink:0;">${typeLabel[v.type] || v.type}</span>
      </div>
      <div class="vocab-meaning">${v.meaning}</div>
      <div class="vocab-example" style="font-size:0.75rem;color:#888;margin-top:0.5rem;">例: ${v.example}</div>
      <button class="btn-learn" onclick="toggleLearn('vocab','${v.jp}')">
        ${progress.learnedVocab.includes(v.jp) ? "✓ Sudah" : "+ Tandai"}
      </button>
    </div>
  `,
    )
    .join("");
}

function renderKanji() {
  const search =
    document.getElementById("kanji-search")?.value.toLowerCase() || "";
  const filtered = KANJI_DATA.filter(
    (k) => k.char.includes(search) || k.meaning.toLowerCase().includes(search),
  );
  const container = document.getElementById("kanji-list");
  if (!container) return;
  container.innerHTML = filtered
    .map(
      (k) => `
    <div class="kanji-card ${progress.learnedKanji.includes(k.char) ? "learned" : ""}">
      <div class="kanji-char">${k.char}</div>
      <div class="kanji-reading"><span>On: ${k.on}</span> <span>Kun: ${k.kun}</span></div>
      <div class="kanji-meaning">${k.meaning}</div>
      ${
        k.explanation
          ? `<div class="kanji-explanation" style="font-size:0.8rem;line-height:1.5;margin-top:0.4rem;">${k.explanation}</div>`
          : ""
      }
      <div style="font-size:0.7rem;color:#888;margin-top:0.3rem;">${k.examples.join(", ")}</div>
      <button class="btn-learn" onclick="toggleLearn('kanji','${k.char}')">
        ${progress.learnedKanji.includes(k.char) ? "✓ Sudah" : "+ Tandai"}
      </button>
    </div>
  `,
    )
    .join("");
  document.getElementById("kanji-count").innerText = `${filtered.length} kanji`;
}

function renderGrammar() {
  const search =
    document.getElementById("bunpou-search")?.value.toLowerCase() || "";
  const filtered = GRAMMAR_DATA.filter(
    (g) =>
      g.pattern.includes(search) || g.meaning.toLowerCase().includes(search),
  );
  const container = document.getElementById("bunpou-list");
  if (!container) return;
  container.innerHTML = filtered
    .map(
      (g) => `
    <div class="grammar-card ${progress.learnedGrammar.includes(g.pattern) ? "learned" : ""}">
      <div class="grammar-pattern">${g.pattern}</div>
      <div class="grammar-desc">${g.meaning}</div>
      ${
        g.structure
          ? `<div class="grammar-structure" style="font-size:0.8rem;font-weight:600;margin-top:0.4rem;padding:0.3rem 0.5rem;background:rgba(255,255,255,0.06);border-radius:6px;">📐 Pola: ${g.structure}</div>`
          : ""
      }
      ${
        g.explanation
          ? `<div class="grammar-explanation" style="font-size:0.85rem;line-height:1.6;margin-top:0.5rem;">${g.explanation}</div>`
          : ""
      }
      <div style="font-size:0.75rem;color:#888;margin-top:0.5rem;">例: ${g.example} — ${g.trans}</div>
      ${
        g.tips
          ? `<div class="grammar-tips" style="font-size:0.78rem;line-height:1.5;margin-top:0.5rem;padding:0.4rem 0.5rem;border-left:3px solid currentColor;opacity:0.9;">💡 ${g.tips}</div>`
          : ""
      }
      <button class="btn-learn" onclick="toggleLearn('grammar','${g.pattern}')">
        ${progress.learnedGrammar.includes(g.pattern) ? "✓ Sudah" : "+ Tandai"}
      </button>
    </div>
  `,
    )
    .join("");
  document.getElementById("bunpou-count").innerText = `${filtered.length} pola`;
}

function toggleLearn(type, id) {
  let arr;
  if (type === "vocab") arr = progress.learnedVocab;
  else if (type === "kanji") arr = progress.learnedKanji;
  else arr = progress.learnedGrammar;

  const idx = arr.indexOf(id);
  if (idx === -1) arr.push(id);
  else arr.splice(idx, 1);

  localStorage.setItem("n2_progress", JSON.stringify(progress));
  renderVocab();
  renderKanji();
  renderGrammar();
}

// ==================== READING ====================
function renderReading() {
  const container = document.getElementById("dokkai-container");
  if (!container) return;

  const scoreBox = `<div id="dokkai-score" style="display:none;margin-bottom:1rem;padding:0.8rem 1rem;border-radius:10px;background:rgba(255,255,255,0.06);font-weight:600;"></div>`;

  container.innerHTML =
    scoreBox +
    READING_DATA.map(
      (reading, i) => `
    <div class="reading-card">
      <div class="reading-text">${reading.text}</div>
      ${reading.questions
        .map(
          (q, j) => `
        <div class="reading-question" id="rq-${i}-${j}">
          <p><strong>Soal ${j + 1}:</strong> ${q.text}</p>
          <div class="reading-options">
            ${q.options
              .map(
                (opt, k) =>
                  `<label id="opt-${i}-${j}-${k}" style="display:block;padding:0.25rem 0.4rem;border-radius:6px;"><input type="radio" name="q${i}_${j}" value="${k}"> ${opt}</label>`,
              )
              .join("")}
          </div>
          <div class="reading-feedback" id="feedback-${i}-${j}" style="display:none;"></div>
        </div>
      `,
        )
        .join("")}
    </div>
  `,
    ).join("");
}

function checkReading() {
  let correct = 0,
    total = 0;

  READING_DATA.forEach((reading, i) => {
    reading.questions.forEach((q, j) => {
      total++;
      const selectedEl = document.querySelector(
        `input[name="q${i}_${j}"]:checked`,
      );
      const selected = selectedEl ? parseInt(selectedEl.value) : null;
      const isCorrect = selected === q.correct;
      if (isCorrect) correct++;

      // Reset & tandai warna pilihan jawaban
      q.options.forEach((opt, k) => {
        const label = document.getElementById(`opt-${i}-${j}-${k}`);
        if (!label) return;
        label.style.background = "";
        if (k === q.correct) {
          label.style.background = "rgba(76,175,80,0.2)";
        } else if (k === selected) {
          label.style.background = "rgba(244,67,54,0.2)";
        }
      });

      // Tampilkan feedback + penjelasan per soal
      const feedbackEl = document.getElementById(`feedback-${i}-${j}`);
      if (feedbackEl) {
        feedbackEl.style.display = "block";
        let statusHtml;
        if (selected === null) {
          statusHtml = `<div style="margin-top:0.5rem;padding:0.5rem 0.7rem;border-radius:8px;background:rgba(255,193,7,0.15);border-left:3px solid #ffc107;">⚠️ Belum dijawab. Jawaban yang benar: <strong>${q.options[q.correct]}</strong></div>`;
        } else if (isCorrect) {
          statusHtml = `<div style="margin-top:0.5rem;padding:0.5rem 0.7rem;border-radius:8px;background:rgba(76,175,80,0.15);border-left:3px solid #4caf50;">✅ Benar!</div>`;
        } else {
          statusHtml = `<div style="margin-top:0.5rem;padding:0.5rem 0.7rem;border-radius:8px;background:rgba(244,67,54,0.15);border-left:3px solid #f44336;">❌ Kurang tepat. Jawaban yang benar: <strong>${q.options[q.correct]}</strong></div>`;
        }
        const explHtml = q.explanation
          ? `<div style="margin-top:0.4rem;font-size:0.85rem;line-height:1.5;padding:0.5rem 0.7rem;border-radius:8px;background:rgba(255,255,255,0.06);">💡 ${q.explanation}</div>`
          : "";
        feedbackEl.innerHTML = statusHtml + explHtml;
      }
    });
  });

  progress.quizDone = (progress.quizDone || 0) + 1;
  localStorage.setItem("n2_progress", JSON.stringify(progress));

  const scoreEl = document.getElementById("dokkai-score");
  if (scoreEl) {
    const percent = Math.round((correct / total) * 100);
    scoreEl.style.display = "block";
    scoreEl.innerHTML = `📊 Skor: ${correct}/${total} (${percent}%) — Quiz ke-${progress.quizDone} selesai! <button class="btn-check" style="margin-left:0.8rem;" onclick="renderReading()">🔄 Ulangi Latihan</button>`;
    scoreEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ==================== EVENT LISTENERS ====================
function initEventListeners() {
  document
    .getElementById("searchVocab")
    ?.addEventListener("input", renderVocab);
  document
    .getElementById("kanji-search")
    ?.addEventListener("input", renderKanji);
  document
    .getElementById("bunpou-search")
    ?.addEventListener("input", renderGrammar);
  document
    .getElementById("check-reading")
    ?.addEventListener("click", checkReading);
}

// Alias agar tombol dengan onclick="checkDokkaiAnswers()" (seperti di n5.html)
// tetap berfungsi walau nama fungsi aslinya checkReading().
window.checkDokkaiAnswers = checkReading;

// ==================== INIT ====================
function init() {
  initTabs();
  initLevelButtons();
  initEventListeners();
  renderVocab();
  renderKanji();
  renderGrammar();
  renderReading();
}

init();
