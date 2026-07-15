/* ========================================
   JLPT N3 - Data Lengkap untuk Lulus Ujian
   ======================================== */

// ==================== KOSAKATA N3 ====================
const VOCAB_DATA = [
  // Kata Kerja N3
  {
    jp: "上がる",
    reading: "あがる",
    meaning: "Naik / Meningkat",
    type: "verb",
    example: "物価が上がった。",
    trans: "Harga naik.",
  },
  {
    jp: "上げる",
    reading: "あげる",
    meaning: "Menaikkan",
    type: "verb",
    example: "値段を上げる。",
    trans: "Menaikkan harga.",
  },
  {
    jp: "預かる",
    reading: "あずかる",
    meaning: "Menitip / Menjaga",
    type: "verb",
    example: "荷物を預かる。",
    trans: "Menitipkan barang.",
  },
  {
    jp: "預ける",
    reading: "あずける",
    meaning: "Menitipkan",
    type: "verb",
    example: "荷物を預ける。",
    trans: "Menitipkan barang.",
  },
  {
    jp: "遊ぶ",
    reading: "あそぶ",
    meaning: "Bermain",
    type: "verb",
    example: "公園で遊ぶ。",
    trans: "Bermain di taman.",
  },
  {
    jp: "与える",
    reading: "あたえる",
    meaning: "Memberi",
    type: "verb",
    example: "影響を与える。",
    trans: "Memberi pengaruh.",
  },
  {
    jp: "暖まる",
    reading: "あたたまる",
    meaning: "Menjadi hangat",
    type: "verb",
    example: "部屋が暖まった。",
    trans: "Ruangan menjadi hangat.",
  },
  {
    jp: "温める",
    reading: "あたためる",
    meaning: "Menghangatkan",
    type: "verb",
    example: "スープを温める。",
    trans: "Menghangatkan sup.",
  },
  {
    jp: "当たる",
    reading: "あたる",
    meaning: "Mengenai / Kena",
    type: "verb",
    example: "宝くじに当たる。",
    trans: "Menang lotre.",
  },
  {
    jp: "当てる",
    reading: "あてる",
    meaning: "Mengenakan",
    type: "verb",
    example: "光を当てる。",
    trans: "Menyinari.",
  },
  {
    jp: "浴びる",
    reading: "あびる",
    meaning: "Menyiram",
    type: "verb",
    example: "シャワーを浴びる。",
    trans: "Mandi shower.",
  },
  {
    jp: "集まる",
    reading: "あつまる",
    meaning: "Berkumpul",
    type: "verb",
    example: "人が集まる。",
    trans: "Orang berkumpul.",
  },
  {
    jp: "集める",
    reading: "あつめる",
    meaning: "Mengumpulkan",
    type: "verb",
    example: "資料を集める。",
    trans: "Mengumpulkan materi.",
  },
  {
    jp: "歩く",
    reading: "あるく",
    meaning: "Berjalan",
    type: "verb",
    example: "駅まで歩く。",
    trans: "Berjalan ke stasiun.",
  },
  {
    jp: "合わせる",
    reading: "あわせる",
    meaning: "Menyatukan",
    type: "verb",
    example: "時計を合わせる。",
    trans: "Menyelaraskan jam.",
  },
  {
    jp: "祈る",
    reading: "いのる",
    meaning: "Berdoa",
    type: "verb",
    example: "成功を祈る。",
    trans: "Berdoa untuk sukses.",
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
    jp: "植える",
    reading: "うえる",
    meaning: "Menanam",
    type: "verb",
    example: "木を植える。",
    trans: "Menanam pohon.",
  },
  {
    jp: "浮かぶ",
    reading: "うかぶ",
    meaning: "Mengapung",
    type: "verb",
    example: "アイデアが浮かぶ。",
    trans: "Ide terlintas.",
  },
  {
    jp: "受け取る",
    reading: "うけとる",
    meaning: "Menerima",
    type: "verb",
    example: "手紙を受け取る。",
    trans: "Menerima surat.",
  },
  {
    jp: "失う",
    reading: "うしなう",
    meaning: "Kehilangan",
    type: "verb",
    example: "自信を失う。",
    trans: "Kehilangan percaya diri.",
  },
  {
    jp: "疑う",
    reading: "うたがう",
    meaning: "Meragukan",
    type: "verb",
    example: "彼の言うことを疑う。",
    trans: "Meragukan ucapannya.",
  },
  {
    jp: "打つ",
    reading: "うつ",
    meaning: "Memukul",
    type: "verb",
    example: "キーボードを打つ。",
    trans: "Mengetik keyboard.",
  },
  {
    jp: "移る",
    reading: "うつる",
    meaning: "Berpindah",
    type: "verb",
    example: "新しい家に移る。",
    trans: "Pindah ke rumah baru.",
  },
  {
    jp: "移す",
    reading: "うつす",
    meaning: "Memindahkan",
    type: "verb",
    example: "データを移す。",
    trans: "Memindahkan data.",
  },
  {
    jp: "奪う",
    reading: "うばう",
    meaning: "Merampas",
    type: "verb",
    example: "チャンスを奪う。",
    trans: "Merampas kesempatan.",
  },
  {
    jp: "生まれる",
    reading: "うまれる",
    meaning: "Lahir",
    type: "verb",
    example: "赤ちゃんが生まれる。",
    trans: "Bayi lahir.",
  },
  {
    jp: "生む",
    reading: "うむ",
    meaning: "Melahirkan",
    type: "verb",
    example: "アイデアを生む。",
    trans: "Menghasilkan ide.",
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
    jp: "負う",
    reading: "おう",
    meaning: "Menanggung",
    type: "verb",
    example: "責任を負う。",
    trans: "Menanggung tanggung jawab.",
  },
  {
    jp: "終える",
    reading: "おえる",
    meaning: "Menyelesaikan",
    type: "verb",
    example: "仕事を終える。",
    trans: "Menyelesaikan pekerjaan.",
  },
  {
    jp: "押す",
    reading: "おす",
    meaning: "Mendorong",
    type: "verb",
    example: "ボタンを押す。",
    trans: "Menekan tombol.",
  },
  {
    jp: "教える",
    reading: "おしえる",
    meaning: "Mengajar",
    type: "verb",
    example: "日本語を教える。",
    trans: "Mengajar bahasa Jepang.",
  },
  {
    jp: "落ち着く",
    reading: "おちつく",
    meaning: "Tenang",
    type: "verb",
    example: "気持ちが落ち着く。",
    trans: "Perasaan menjadi tenang.",
  },
  {
    jp: "驚く",
    reading: "おどろく",
    meaning: "Terkejut",
    type: "verb",
    example: "ニュースに驚く。",
    trans: "Terkejut dengan berita.",
  },
  {
    jp: "覚える",
    reading: "おぼえる",
    meaning: "Menghafal",
    type: "verb",
    example: "単語を覚える。",
    trans: "Menghafal kosakata.",
  },
  {
    jp: "泳ぐ",
    reading: "およぐ",
    meaning: "Berenang",
    type: "verb",
    example: "プールで泳ぐ。",
    trans: "Berenang di kolam.",
  },
  {
    jp: "降りる",
    reading: "おりる",
    meaning: "Turun",
    type: "verb",
    example: "電車を降りる。",
    trans: "Turun dari kereta.",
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
    jp: "終わる",
    reading: "おわる",
    meaning: "Selesai",
    type: "verb",
    example: "授業が終わる。",
    trans: "Pelajaran selesai.",
  },
  {
    jp: "変わる",
    reading: "かわる",
    meaning: "Berubah",
    type: "verb",
    example: "天気が変わる。",
    trans: "Cuaca berubah.",
  },
  {
    jp: "変える",
    reading: "かえる",
    meaning: "Mengubah",
    type: "verb",
    example: "予定を変える。",
    trans: "Mengubah jadwal.",
  },
  {
    jp: "決まる",
    reading: "きまる",
    meaning: "Ditentukan",
    type: "verb",
    example: "日時が決まる。",
    trans: "Tanggal ditentukan.",
  },
  {
    jp: "決める",
    reading: "きめる",
    meaning: "Menentukan",
    type: "verb",
    example: "ルールを決める。",
    trans: "Menentukan aturan.",
  },
  {
    jp: "続く",
    reading: "つづく",
    meaning: "Berlanjut",
    type: "verb",
    example: "雨が続く。",
    trans: "Hujan berlanjut.",
  },
  {
    jp: "続ける",
    reading: "つづける",
    meaning: "Melanjutkan",
    type: "verb",
    example: "話を続ける。",
    trans: "Melanjutkan cerita.",
  },
  {
    jp: "始まる",
    reading: "はじまる",
    meaning: "Dimulai",
    type: "verb",
    example: "会議が始まる。",
    trans: "Rapat dimulai.",
  },
  {
    jp: "始める",
    reading: "はじめる",
    meaning: "Memulai",
    type: "verb",
    example: "仕事を始める。",
    trans: "Memulai pekerjaan.",
  },
  {
    jp: "見つかる",
    reading: "みつかる",
    meaning: "Ditemukan",
    type: "verb",
    example: "鍵が見つかる。",
    trans: "Kunci ditemukan.",
  },
  {
    jp: "見つける",
    reading: "みつける",
    meaning: "Menemukan",
    type: "verb",
    example: "答えを見つける。",
    trans: "Menemukan jawaban.",
  },
  {
    jp: "壊れる",
    reading: "こわれる",
    meaning: "Rusak",
    type: "verb",
    example: "時計が壊れる。",
    trans: "Jam rusak.",
  },
  {
    jp: "壊す",
    reading: "こわす",
    meaning: "Merusak",
    type: "verb",
    example: "おもちゃを壊す。",
    trans: "Merusak mainan.",
  },
  {
    jp: "直る",
    reading: "なおる",
    meaning: "Memperbaiki",
    type: "verb",
    example: "パソコンが直る。",
    trans: "Komputer memperbaiki.",
  },
  {
    jp: "直す",
    reading: "なおす",
    meaning: "Memperbaiki",
    type: "verb",
    example: "間違いを直す。",
    trans: "Memperbaiki kesalahan.",
  },
  {
    jp: "開く",
    reading: "ひらく",
    meaning: "Terbuka",
    type: "verb",
    example: "ドアが開く。",
    trans: "Pintu terbuka.",
  },
  {
    jp: "開ける",
    reading: "あける",
    meaning: "Membuka",
    type: "verb",
    example: "窓を開ける。",
    trans: "Membuka jendela.",
  },
  {
    jp: "閉まる",
    reading: "しまる",
    meaning: "Tertutup",
    type: "verb",
    example: "ドアが閉まる。",
    trans: "Pintu tertutup.",
  },
  {
    jp: "閉める",
    reading: "しめる",
    meaning: "Menutup",
    type: "verb",
    example: "窓を閉める。",
    trans: "Menutup jendela.",
  },
  {
    jp: "止まる",
    reading: "とまる",
    meaning: "Berhenti",
    type: "verb",
    example: "バスが止まる。",
    trans: "Bus berhenti.",
  },
  {
    jp: "止める",
    reading: "とめる",
    meaning: "Menghentikan",
    type: "verb",
    example: "車を止める。",
    trans: "Menghentikan mobil.",
  },
  {
    jp: "並ぶ",
    reading: "ならぶ",
    meaning: "Berbaris",
    type: "verb",
    example: "人が並ぶ。",
    trans: "Orang berbaris.",
  },
  {
    jp: "並べる",
    reading: "ならべる",
    meaning: "Menyusun",
    type: "verb",
    example: "本を並べる。",
    trans: "Menyusun buku.",
  },
  {
    jp: "乾く",
    reading: "かわく",
    meaning: "Kering",
    type: "verb",
    example: "洗濯物が乾く。",
    trans: "Cucian kering.",
  },
  {
    jp: "焼く",
    reading: "やく",
    meaning: "Membakar",
    type: "verb",
    example: "魚を焼く。",
    trans: "Memanggang ikan.",
  },
  {
    jp: "割れる",
    reading: "われる",
    meaning: "Pecah",
    type: "verb",
    example: "ガラスが割れる。",
    trans: "Kaca pecah.",
  },
  {
    jp: "割る",
    reading: "わる",
    meaning: "Memecahkan",
    type: "verb",
    example: "卵を割る。",
    trans: "Memecahkan telur.",
  },
  {
    jp: "持ち帰る",
    reading: "もちかえる",
    meaning: "Membawa pulang",
    type: "verb",
    example: "仕事を持ち帰る。",
    trans: "Membawa pekerjaan ke rumah.",
  },
  {
    jp: "話し合う",
    reading: "はなしあう",
    meaning: "Berdiskusi",
    type: "verb",
    example: "問題を話し合う。",
    trans: "Mendiskusikan masalah.",
  },
  {
    jp: "取り組む",
    reading: "とりくむ",
    meaning: "Menghadapi",
    type: "verb",
    example: "課題に取り組む。",
    trans: "Menghadapi tugas.",
  },
  {
    jp: "思い出す",
    reading: "おもいだす",
    meaning: "Mengingat",
    type: "verb",
    example: "子供の頃を思い出す。",
    trans: "Mengingat masa kecil.",
  },
  {
    jp: "引き受ける",
    reading: "ひきうける",
    meaning: "Menerima tugas",
    type: "verb",
    example: "仕事を引き受ける。",
    trans: "Menerima pekerjaan.",
  },
  {
    jp: "引っ越す",
    reading: "ひっこす",
    meaning: "Pindah rumah",
    type: "verb",
    example: "来月引っ越す。",
    trans: "Pindah bulan depan.",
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
    jp: "見送る",
    reading: "みおくる",
    meaning: "Mengantarkan",
    type: "verb",
    example: "友達を見送る。",
    trans: "Mengantar teman.",
  },

  // Kata Sifat い N3
  {
    jp: "悔しい",
    reading: "くやしい",
    meaning: "Menyebalkan",
    type: "adj-i",
    example: "負けて悔しい。",
    trans: "Kecewa karena kalah.",
  },
  {
    jp: "短い",
    reading: "みじかい",
    meaning: "Pendek",
    type: "adj-i",
    example: "短い時間。",
    trans: "Waktu singkat.",
  },
  {
    jp: "懐かしい",
    reading: "なつかしい",
    meaning: "Rindu",
    type: "adj-i",
    example: "昔の写真が懐かしい。",
    trans: "Rindu foto lama.",
  },
  {
    jp: "激しい",
    reading: "はげしい",
    meaning: "Sengit",
    type: "adj-i",
    example: "激しい雨。",
    trans: "Hujan deras.",
  },
  {
    jp: "貧しい",
    reading: "まずしい",
    meaning: "Miskin",
    type: "adj-i",
    example: "貧しい生活。",
    trans: "Kehidupan miskin.",
  },
  {
    jp: "眩しい",
    reading: "まぶしい",
    meaning: "Menyilaukan",
    type: "adj-i",
    example: "太陽が眩しい。",
    trans: "Matahari menyilaukan.",
  },
  {
    jp: "賢い",
    reading: "かしこい",
    meaning: "Pintar",
    type: "adj-i",
    example: "賢い選択。",
    trans: "Pilihan bijak.",
  },
  {
    jp: "辛い",
    reading: "つらい",
    meaning: "Menyakitkan",
    type: "adj-i",
    example: "辛い経験。",
    trans: "Pengalaman menyakitkan.",
  },
  {
    jp: "楽しい",
    reading: "たのしい",
    meaning: "Menyenangkan",
    type: "adj-i",
    example: "楽しい旅行。",
    trans: "Perjalanan menyenangkan.",
  },
  {
    jp: "厳しい",
    reading: "きびしい",
    meaning: "Keras",
    type: "adj-i",
    example: "厳しいルール。",
    trans: "Aturan ketat.",
  },
  {
    jp: "優しい",
    reading: "やさしい",
    meaning: "Baik hati",
    type: "adj-i",
    example: "優しい人。",
    trans: "Orang yang baik hati.",
  },
  {
    jp: "珍しい",
    reading: "めずらしい",
    meaning: "Langka",
    type: "adj-i",
    example: "珍しい動物。",
    trans: "Hewan langka.",
  },
  {
    jp: "正しい",
    reading: "ただしい",
    meaning: "Benar",
    type: "adj-i",
    example: "正しい答え。",
    trans: "Jawaban benar.",
  },
  {
    jp: "暖かい",
    reading: "あたたかい",
    meaning: "Hangat",
    type: "adj-i",
    example: "暖かい部屋。",
    trans: "Ruangan hangat.",
  },
  {
    jp: "冷たい",
    reading: "つめたい",
    meaning: "Dingin",
    type: "adj-i",
    example: "冷たい水。",
    trans: "Air dingin.",
  },
  {
    jp: "新しい",
    reading: "あたらしい",
    meaning: "Baru",
    type: "adj-i",
    example: "新しい車。",
    trans: "Mobil baru.",
  },
  {
    jp: "古い",
    reading: "ふるい",
    meaning: "Tua",
    type: "adj-i",
    example: "古い家。",
    trans: "Rumah tua.",
  },
  {
    jp: "美味しい",
    reading: "おいしい",
    meaning: "Enak",
    type: "adj-i",
    example: "美味しい料理。",
    trans: "Masakan enak.",
  },
  {
    jp: "面白い",
    reading: "おもしろい",
    meaning: "Menarik",
    type: "adj-i",
    example: "面白い映画。",
    trans: "Film menarik.",
  },

  // Kata Sifat な N3
  {
    jp: "曖昧",
    reading: "あいまい",
    meaning: "Samar",
    type: "adj-na",
    example: "曖昧な返事。",
    trans: "Jawaban ambigu.",
  },
  {
    jp: "偉大",
    reading: "いだい",
    meaning: "Agung",
    type: "adj-na",
    example: "偉大な人物。",
    trans: "Tokoh agung.",
  },
  {
    jp: "快適",
    reading: "かいてき",
    meaning: "Nyaman",
    type: "adj-na",
    example: "快適な生活。",
    trans: "Hidup nyaman.",
  },
  {
    jp: "活発",
    reading: "かっぱつ",
    meaning: "Aktif",
    type: "adj-na",
    example: "活発な議論。",
    trans: "Diskusi aktif.",
  },
  {
    jp: "公正",
    reading: "こうせい",
    meaning: "Adil",
    type: "adj-na",
    example: "公正な判断。",
    trans: "Keputusan adil.",
  },
  {
    jp: "残念",
    reading: "ざんねん",
    meaning: "Sayang",
    type: "adj-na",
    example: "残念な結果。",
    trans: "Hasil mengecewakan.",
  },
  {
    jp: "自由",
    reading: "じゆう",
    meaning: "Bebas",
    type: "adj-na",
    example: "自由な時間。",
    trans: "Waktu bebas.",
  },
  {
    jp: "重大",
    reading: "じゅうだい",
    meaning: "Serius",
    type: "adj-na",
    example: "重大な問題。",
    trans: "Masalah serius.",
  },
  {
    jp: "贅沢",
    reading: "ぜいたく",
    meaning: "Mewah",
    type: "adj-na",
    example: "贅沢な生活。",
    trans: "Hidup mewah.",
  },
  {
    jp: "率直",
    reading: "そっちょく",
    meaning: "Jujur",
    type: "adj-na",
    example: "率直な意見。",
    trans: "Pendapat jujur.",
  },
  {
    jp: "適切",
    reading: "てきせつ",
    meaning: "Tepat",
    type: "adj-na",
    example: "適切な対応。",
    trans: "Tanggapan tepat.",
  },
  {
    jp: "独特",
    reading: "どくとく",
    meaning: "Unik",
    type: "adj-na",
    example: "独特なスタイル。",
    trans: "Gaya unik.",
  },
  {
    jp: "豊か",
    reading: "ゆたか",
    meaning: "Kaya",
    type: "adj-na",
    example: "豊かな自然。",
    trans: "Alam yang kaya.",
  },
  {
    jp: "真剣",
    reading: "しんけん",
    meaning: "Serius",
    type: "adj-na",
    example: "真剣に考える。",
    trans: "Berpikir serius.",
  },
  {
    jp: "不安",
    reading: "ふあん",
    meaning: "Cemas",
    type: "adj-na",
    example: "不安な気持ち。",
    trans: "Perasaan cemas.",
  },
  {
    jp: "便利",
    reading: "べんり",
    meaning: "Praktis",
    type: "adj-na",
    example: "便利な道具。",
    trans: "Alat praktis.",
  },
  {
    jp: "冷静",
    reading: "れいせい",
    meaning: "Tenang",
    type: "adj-na",
    example: "冷静な判断。",
    trans: "Keputusan tenang.",
  },
  {
    jp: "真面目",
    reading: "まじめ",
    meaning: "Serius / Rajin",
    type: "adj-na",
    example: "真面目な学生。",
    trans: "Siswa yang rajin.",
  },
  {
    jp: "丁寧",
    reading: "ていねい",
    meaning: "Sopan",
    type: "adj-na",
    example: "丁寧な言葉。",
    trans: "Kata-kata sopan.",
  },
  {
    jp: "綺麗",
    reading: "きれい",
    meaning: "Indah",
    type: "adj-na",
    example: "綺麗な花。",
    trans: "Bunga indah.",
  },
  {
    jp: "静か",
    reading: "しずか",
    meaning: "Sunyi",
    type: "adj-na",
    example: "静かな部屋。",
    trans: "Ruangan sunyi.",
  },
  {
    jp: "にぎやか",
    reading: "にぎやか",
    meaning: "Ramai",
    type: "adj-na",
    example: "にぎやかな街。",
    trans: "Kota ramai.",
  },

  // Kata Benda N3
  {
    jp: "意識",
    reading: "いしき",
    meaning: "Kesadaran",
    type: "noun",
    example: "健康意識が高い。",
    trans: "Kesadaran kesehatan tinggi.",
  },
  {
    jp: "意見",
    reading: "いけん",
    meaning: "Pendapat",
    type: "noun",
    example: "意見を述べる。",
    trans: "Menyampaikan pendapat.",
  },
  {
    jp: "影響",
    reading: "えいきょう",
    meaning: "Pengaruh",
    type: "noun",
    example: "悪影響を与える。",
    trans: "Memberi pengaruh buruk.",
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
    trans: "Mengembangkan kemampuan.",
  },
  {
    jp: "責任",
    reading: "せきにん",
    meaning: "Tanggung jawab",
    type: "noun",
    example: "責任を取る。",
    trans: "Mengambil tanggung jawab.",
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
    trans: "Menjelaskan alasan.",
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
    trans: "Melanjutkan penelitian.",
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
    jp: "天気",
    reading: "てんき",
    meaning: "Cuaca",
    type: "noun",
    example: "いい天気。",
    trans: "Cuaca bagus.",
  },
  {
    jp: "時間",
    reading: "じかん",
    meaning: "Waktu",
    type: "noun",
    example: "時間がない。",
    trans: "Tidak ada waktu.",
  },
  {
    jp: "仕事",
    reading: "しごと",
    meaning: "Pekerjaan",
    type: "noun",
    example: "仕事をする。",
    trans: "Bekerja.",
  },
  {
    jp: "家族",
    reading: "かぞく",
    meaning: "Keluarga",
    type: "noun",
    example: "私の家族。",
    trans: "Keluarga saya.",
  },
  {
    jp: "友達",
    reading: "ともだち",
    meaning: "Teman",
    type: "noun",
    example: "友達と遊ぶ。",
    trans: "Bermain dengan teman.",
  },
  {
    jp: "先生",
    reading: "せんせい",
    meaning: "Guru",
    type: "noun",
    example: "先生に聞く。",
    trans: "Bertanya guru.",
  },
  {
    jp: "学生",
    reading: "がくせい",
    meaning: "Siswa",
    type: "noun",
    example: "学生生活。",
    trans: "Kehidupan siswa.",
  },
  {
    jp: "学校",
    reading: "がっこう",
    meaning: "Sekolah",
    type: "noun",
    example: "学校に行く。",
    trans: "Pergi ke sekolah.",
  },
  {
    jp: "病院",
    reading: "びょういん",
    meaning: "Rumah sakit",
    type: "noun",
    example: "病院に行く。",
    trans: "Pergi ke RS.",
  },
  {
    jp: "銀行",
    reading: "ぎんこう",
    meaning: "Bank",
    type: "noun",
    example: "銀行でお金を下ろす。",
    trans: "Ambil uang di bank.",
  },

  // Kata Kerja Tambahan N3
  {
    jp: "諦める",
    reading: "あきらめる",
    meaning: "Menyerah / Berhenti berusaha",
    type: "verb",
    example: "夢を諦めない。",
    trans: "Tidak menyerah pada mimpi.",
  },
  {
    jp: "憧れる",
    reading: "あこがれる",
    meaning: "Mengagumi / Mendambakan",
    type: "verb",
    example: "有名人に憧れる。",
    trans: "Mengagumi orang terkenal.",
  },
  {
    jp: "慌てる",
    reading: "あわてる",
    meaning: "Tergesa-gesa / Panik",
    type: "verb",
    example: "慌てないでください。",
    trans: "Jangan panik.",
  },
  {
    jp: "生き残る",
    reading: "いきのこる",
    meaning: "Bertahan hidup",
    type: "verb",
    example: "災害を生き残る。",
    trans: "Bertahan dari bencana.",
  },
  {
    jp: "言い訳する",
    reading: "いいわけする",
    meaning: "Beralasan / Berdalih",
    type: "verb",
    example: "いつも言い訳する。",
    trans: "Selalu berdalih.",
  },
  {
    jp: "受け入れる",
    reading: "うけいれる",
    meaning: "Menerima / Menyetujui",
    type: "verb",
    example: "意見を受け入れる。",
    trans: "Menerima pendapat.",
  },
  {
    jp: "生かす",
    reading: "いかす",
    meaning: "Memanfaatkan / Menghidupkan",
    type: "verb",
    example: "経験を生かす。",
    trans: "Memanfaatkan pengalaman.",
  },
  {
    jp: "追い越す",
    reading: "おいこす",
    meaning: "Menyalip / Melampaui",
    type: "verb",
    example: "前の車を追い越す。",
    trans: "Menyalip mobil di depan.",
  },
  {
    jp: "落とす",
    reading: "おとす",
    meaning: "Menjatuhkan",
    type: "verb",
    example: "財布を落とす。",
    trans: "Menjatuhkan dompet.",
  },
  {
    jp: "思いつく",
    reading: "おもいつく",
    meaning: "Terpikirkan / Mendapat ide",
    type: "verb",
    example: "良いアイデアを思いつく。",
    trans: "Mendapat ide bagus.",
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
    jp: "片付ける",
    reading: "かたづける",
    meaning: "Membereskan",
    type: "verb",
    example: "部屋を片付ける。",
    trans: "Membereskan kamar.",
  },
  {
    jp: "感じる",
    reading: "かんじる",
    meaning: "Merasakan",
    type: "verb",
    example: "痛みを感じる。",
    trans: "Merasakan sakit.",
  },
  {
    jp: "気づく",
    reading: "きづく",
    meaning: "Menyadari",
    type: "verb",
    example: "間違いに気づく。",
    trans: "Menyadari kesalahan.",
  },
  {
    jp: "比べる",
    reading: "くらべる",
    meaning: "Membandingkan",
    type: "verb",
    example: "値段を比べる。",
    trans: "Membandingkan harga.",
  },
  {
    jp: "繰り返す",
    reading: "くりかえす",
    meaning: "Mengulangi",
    type: "verb",
    example: "同じ失敗を繰り返す。",
    trans: "Mengulangi kesalahan yang sama.",
  },
  {
    jp: "声をかける",
    reading: "こえをかける",
    meaning: "Menyapa / Mengajak bicara",
    type: "verb",
    example: "知人に声をかける。",
    trans: "Menyapa kenalan.",
  },
  {
    jp: "断ち切る",
    reading: "たちきる",
    meaning: "Memutuskan / Menghentikan",
    type: "verb",
    example: "悪い習慣を断ち切る。",
    trans: "Memutus kebiasaan buruk.",
  },
  {
    jp: "頼む",
    reading: "たのむ",
    meaning: "Meminta tolong",
    type: "verb",
    example: "友達に頼む。",
    trans: "Minta tolong teman.",
  },
  {
    jp: "確かめる",
    reading: "たしかめる",
    meaning: "Memastikan",
    type: "verb",
    example: "事実を確かめる。",
    trans: "Memastikan fakta.",
  },
  {
    jp: "助ける",
    reading: "たすける",
    meaning: "Menolong",
    type: "verb",
    example: "困っている人を助ける。",
    trans: "Menolong orang yang kesulitan.",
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
    jp: "示す",
    reading: "しめす",
    meaning: "Menunjukkan",
    type: "verb",
    example: "証拠を示す。",
    trans: "Menunjukkan bukti.",
  },
  {
    jp: "調べる",
    reading: "しらべる",
    meaning: "Menyelidiki",
    type: "verb",
    example: "原因を調べる。",
    trans: "Menyelidiki penyebab.",
  },
  {
    jp: "過ごす",
    reading: "すごす",
    meaning: "Menghabiskan waktu",
    type: "verb",
    example: "休日を楽しく過ごす。",
    trans: "Menghabiskan hari libur dengan menyenangkan.",
  },
  {
    jp: "揃える",
    reading: "そろえる",
    meaning: "Melengkapi / Menyiapkan",
    type: "verb",
    example: "書類を揃える。",
    trans: "Melengkapi dokumen.",
  },
  {
    jp: "育てる",
    reading: "そだてる",
    meaning: "Membesarkan / Mengembangkan",
    type: "verb",
    example: "子供を育てる。",
    trans: "Membesarkan anak.",
  },
  {
    jp: "逃げる",
    reading: "にげる",
    meaning: "Melarikan diri",
    type: "verb",
    example: "現実から逃げる。",
    trans: "Melarikan diri dari kenyataan.",
  },
  {
    jp: "望む",
    reading: "のぞむ",
    meaning: "Menginginkan / Mengharapkan",
    type: "verb",
    example: "平和を望む。",
    trans: "Mengharapkan perdamaian.",
  },
  {
    jp: "計画する",
    reading: "けいかくする",
    meaning: "Merencanakan",
    type: "verb",
    example: "旅行を計画する。",
    trans: "Merencanakan perjalanan.",
  },

  // Kata Sifat い Tambahan N3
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
    meaning: "Iri / Cemburu",
    type: "adj-i",
    example: "友達の成功が羨ましい。",
    trans: "Iri dengan kesuksesan teman.",
  },
  {
    jp: "頼もしい",
    reading: "たのもしい",
    meaning: "Dapat diandalkan",
    type: "adj-i",
    example: "頼もしい仲間。",
    trans: "Teman yang dapat diandalkan.",
  },
  {
    jp: "悲しい",
    reading: "かなしい",
    meaning: "Sedih",
    type: "adj-i",
    example: "悲しいニュース。",
    trans: "Berita yang menyedihkan.",
  },
  {
    jp: "危ない",
    reading: "あぶない",
    meaning: "Berbahaya",
    type: "adj-i",
    example: "危ない場所。",
    trans: "Tempat berbahaya.",
  },
  {
    jp: "惜しい",
    reading: "おしい",
    meaning: "Sayang sekali / Hampir",
    type: "adj-i",
    example: "惜しい結果だった。",
    trans: "Hasilnya sayang sekali.",
  },
  {
    jp: "鋭い",
    reading: "するどい",
    meaning: "Tajam / Cerdas",
    type: "adj-i",
    example: "鋭い質問。",
    trans: "Pertanyaan yang tajam.",
  },
  {
    jp: "眠い",
    reading: "ねむい",
    meaning: "Mengantuk",
    type: "adj-i",
    example: "とても眠い。",
    trans: "Sangat mengantuk.",
  },

  // Kata Sifat な Tambahan N3
  {
    jp: "素直",
    reading: "すなお",
    meaning: "Penurut / Jujur",
    type: "adj-na",
    example: "素直な子供。",
    trans: "Anak yang penurut.",
  },
  {
    jp: "柔軟",
    reading: "じゅうなん",
    meaning: "Fleksibel",
    type: "adj-na",
    example: "柔軟な対応。",
    trans: "Tanggapan yang fleksibel.",
  },
  {
    jp: "複雑",
    reading: "ふくざつ",
    meaning: "Rumit / Kompleks",
    type: "adj-na",
    example: "複雑な問題。",
    trans: "Masalah yang rumit.",
  },
  {
    jp: "明確",
    reading: "めいかく",
    meaning: "Jelas / Tegas",
    type: "adj-na",
    example: "明確な答え。",
    trans: "Jawaban yang jelas.",
  },
  {
    jp: "穏やか",
    reading: "おだやか",
    meaning: "Tenang / Lembut",
    type: "adj-na",
    example: "穏やかな性格。",
    trans: "Kepribadian yang tenang.",
  },
  {
    jp: "熱心",
    reading: "ねっしん",
    meaning: "Bersemangat / Tekun",
    type: "adj-na",
    example: "熱心な学生。",
    trans: "Siswa yang tekun.",
  },
  {
    jp: "急",
    reading: "きゅう",
    meaning: "Mendadak / Tiba-tiba",
    type: "adj-na",
    example: "急な変更。",
    trans: "Perubahan mendadak.",
  },

  // Kata Benda Tambahan N3
  {
    jp: "印象",
    reading: "いんしょう",
    meaning: "Kesan",
    type: "noun",
    example: "良い印象を与える。",
    trans: "Memberikan kesan baik.",
  },
  {
    jp: "原因",
    reading: "げんいん",
    meaning: "Penyebab",
    type: "noun",
    example: "事故の原因。",
    trans: "Penyebab kecelakaan.",
  },
  {
    jp: "結論",
    reading: "けつろん",
    meaning: "Kesimpulan",
    type: "noun",
    example: "結論を出す。",
    trans: "Mengambil kesimpulan.",
  },
  {
    jp: "状況",
    reading: "じょうきょう",
    meaning: "Situasi / Kondisi",
    type: "noun",
    example: "現在の状況。",
    trans: "Situasi saat ini.",
  },
  {
    jp: "場合",
    reading: "ばあい",
    meaning: "Dalam keadaan / Jika",
    type: "noun",
    example: "緊急の場合。",
    trans: "Dalam keadaan darurat.",
  },
  {
    jp: "手順",
    reading: "てじゅん",
    meaning: "Prosedur / Langkah-langkah",
    type: "noun",
    example: "手順を守る。",
    trans: "Mengikuti prosedur.",
  },
  {
    jp: "判断",
    reading: "はんだん",
    meaning: "Keputusan / Penilaian",
    type: "noun",
    example: "正しい判断。",
    trans: "Keputusan yang benar.",
  },
  {
    jp: "話題",
    reading: "わだい",
    meaning: "Topik pembicaraan",
    type: "noun",
    example: "話題になる。",
    trans: "Menjadi topik pembicaraan.",
  },
  {
    jp: "立場",
    reading: "たちば",
    meaning: "Posisi / Sudut pandang",
    type: "noun",
    example: "立場を考える。",
    trans: "Mempertimbangkan posisi.",
  },
  {
    jp: "記念",
    reading: "きねん",
    meaning: "Peringatan / Kenangan",
    type: "noun",
    example: "記念写真を撮る。",
    trans: "Mengambil foto kenangan.",
  },
  {
    jp: "予定",
    reading: "よてい",
    meaning: "Rencana / Jadwal",
    type: "noun",
    example: "来週の予定。",
    trans: "Rencana minggu depan.",
  },
  {
    jp: "連絡",
    reading: "れんらく",
    meaning: "Kontak / Kabar",
    type: "noun",
    example: "連絡をする。",
    trans: "Menghubungi.",
  },
  {
    jp: "申込",
    reading: "もうしこみ",
    meaning: "Pendaftaran / Permohonan",
    type: "noun",
    example: "申込書を書く。",
    trans: "Mengisi formulir pendaftaran.",
  },
  {
    jp: "条件",
    reading: "じょうけん",
    meaning: "Syarat / Kondisi",
    type: "noun",
    example: "条件を確認する。",
    trans: "Mengkonfirmasi syarat.",
  },
  {
    jp: "費用",
    reading: "ひよう",
    meaning: "Biaya",
    type: "noun",
    example: "費用を計算する。",
    trans: "Menghitung biaya.",
  },
];

// ==================== KANJI N3 ====================
const KANJI_DATA = [
  {
    char: "営",
    on: "エイ",
    kun: "いとな",
    meaning: "Menjalankan bisnis",
    explanation:
      "Kanji yang berarti 'menjalankan bisnis', dibaca onyomi エイ dan kunyomi いとな. Contoh: 営業 - Penjualan.",
    examples: ["営業 - Penjualan", "経営 - Manajemen"],
  },
  {
    char: "益",
    on: "エキ",
    kun: "",
    meaning: "Manfaat",
    explanation:
      "Kanji yang berarti 'manfaat', dibaca onyomi エキ. Contoh: 利益 - Keuntungan.",
    examples: ["利益 - Keuntungan", "有益 - Bermanfaat"],
  },
  {
    char: "損",
    on: "ソン",
    kun: "そこ",
    meaning: "Rugi",
    explanation:
      "Kanji yang berarti 'rugi', dibaca onyomi ソン dan kunyomi そこ. Contoh: 損失 - Kerugian.",
    examples: ["損失 - Kerugian", "損する - Rugi"],
  },
  {
    char: "得",
    on: "トク",
    kun: "え",
    meaning: "Untung",
    explanation:
      "Kanji yang berarti 'untung', dibaca onyomi トク dan kunyomi え. Contoh: 得する - Untung.",
    examples: ["得する - Untung", "獲得 - Memperoleh"],
  },
  {
    char: "費",
    on: "ヒ",
    kun: "つい",
    meaning: "Biaya",
    explanation:
      "Kanji yang berarti 'biaya', dibaca onyomi ヒ dan kunyomi つい. Contoh: 費用 - Biaya.",
    examples: ["費用 - Biaya", "消費 - Konsumsi"],
  },
  {
    char: "消",
    on: "ショウ",
    kun: "き",
    meaning: "Menghapus",
    explanation:
      "Kanji yang berarti 'menghapus', dibaca onyomi ショウ dan kunyomi き. Contoh: 消費 - Konsumsi.",
    examples: ["消費 - Konsumsi", "消す - Memadamkan"],
  },
  {
    char: "経",
    on: "ケイ",
    kun: "へ",
    meaning: "Melewati",
    explanation:
      "Kanji yang berarti 'melewati', dibaca onyomi ケイ dan kunyomi へ. Contoh: 経済 - Ekonomi.",
    examples: ["経済 - Ekonomi", "経験 - Pengalaman"],
  },
  {
    char: "験",
    on: "ケン",
    kun: "",
    meaning: "Ujian",
    explanation:
      "Kanji yang berarti 'ujian', dibaca onyomi ケン. Contoh: 経験 - Pengalaman.",
    examples: ["経験 - Pengalaman", "試験 - Ujian"],
  },
  {
    char: "試",
    on: "シ",
    kun: "こころ",
    meaning: "Mencoba",
    explanation:
      "Kanji yang berarti 'mencoba', dibaca onyomi シ dan kunyomi こころ. Contoh: 試験 - Ujian.",
    examples: ["試験 - Ujian", "試す - Mencoba"],
  },
  {
    char: "接",
    on: "セツ",
    kun: "つ",
    meaning: "Berhubungan",
    explanation:
      "Kanji yang berarti 'berhubungan', dibaca onyomi セツ dan kunyomi つ. Contoh: 接続 - Koneksi.",
    examples: ["接続 - Koneksi", "面接 - Wawancara"],
  },
  {
    char: "続",
    on: "ゾク",
    kun: "つづ",
    meaning: "Melanjutkan",
    explanation:
      "Kanji yang berarti 'melanjutkan', dibaca onyomi ゾク dan kunyomi つづ. Contoh: 続く - Berlanjut.",
    examples: ["続く - Berlanjut", "接続 - Koneksi"],
  },
  {
    char: "連",
    on: "レン",
    kun: "つ",
    meaning: "Membawa",
    explanation:
      "Kanji yang berarti 'membawa', dibaca onyomi レン dan kunyomi つ. Contoh: 連絡 - Kontak.",
    examples: ["連絡 - Kontak", "連れる - Membawa"],
  },
  {
    char: "構",
    on: "コウ",
    kun: "かま",
    meaning: "Membangun",
    explanation:
      "Kanji yang berarti 'membangun', dibaca onyomi コウ dan kunyomi かま. Contoh: 構造 - Struktur.",
    examples: ["構造 - Struktur", "構う - Peduli"],
  },
  {
    char: "造",
    on: "ゾウ",
    kun: "つく",
    meaning: "Membangun",
    explanation:
      "Kanji yang berarti 'membangun', dibaca onyomi ゾウ dan kunyomi つく. Contoh: 構造 - Struktur.",
    examples: ["構造 - Struktur", "製造 - Manufaktur"],
  },
  {
    char: "制",
    on: "セイ",
    kun: "",
    meaning: "Sistem",
    explanation:
      "Kanji yang berarti 'sistem', dibaca onyomi セイ. Contoh: 制度 - Sistem.",
    examples: ["制度 - Sistem", "制限 - Batasan"],
  },
  {
    char: "度",
    on: "ド",
    kun: "たび",
    meaning: "Derajat",
    explanation:
      "Kanji yang berarti 'derajat', dibaca onyomi ド dan kunyomi たび. Contoh: 制度 - Sistem.",
    examples: ["制度 - Sistem", "毎度 - Setiap kali"],
  },
  {
    char: "限",
    on: "ゲン",
    kun: "かぎ",
    meaning: "Batasan",
    explanation:
      "Kanji yang berarti 'batasan', dibaca onyomi ゲン dan kunyomi かぎ. Contoh: 制限 - Batasan.",
    examples: ["制限 - Batasan", "限る - Terbatas"],
  },
  {
    char: "際",
    on: "サイ",
    kun: "きわ",
    meaning: "Saat",
    explanation:
      "Kanji yang berarti 'saat', dibaca onyomi サイ dan kunyomi きわ. Contoh: 国際 - Internasional.",
    examples: ["国際 - Internasional", "際に - Pada saat"],
  },
  {
    char: "域",
    on: "イキ",
    kun: "",
    meaning: "Wilayah",
    explanation:
      "Kanji yang berarti 'wilayah', dibaca onyomi イキ. Contoh: 地域 - Daerah.",
    examples: ["地域 - Daerah", "水域 - Wilayah air"],
  },
  {
    char: "革",
    on: "カク",
    kun: "かわ",
    meaning: "Reformasi",
    explanation:
      "Kanji yang berarti 'reformasi', dibaca onyomi カク dan kunyomi かわ. Contoh: 革命 - Revolusi.",
    examples: ["革命 - Revolusi", "改革 - Reformasi"],
  },
  {
    char: "命",
    on: "メイ",
    kun: "いのち",
    meaning: "Kehidupan",
    explanation:
      "Kanji yang berarti 'kehidupan', dibaca onyomi メイ dan kunyomi いのち. Contoh: 命令 - Perintah.",
    examples: ["命令 - Perintah", "生命 - Kehidupan"],
  },
  {
    char: "条",
    on: "ジョウ",
    kun: "",
    meaning: "Pasal",
    explanation:
      "Kanji yang berarti 'pasal', dibaca onyomi ジョウ. Contoh: 条件 - Syarat.",
    examples: ["条件 - Syarat", "条例 - Peraturan"],
  },
  {
    char: "件",
    on: "ケン",
    kun: "くだん",
    meaning: "Perkara",
    explanation:
      "Kanji yang berarti 'perkara', dibaca onyomi ケン dan kunyomi くだん. Contoh: 条件 - Syarat.",
    examples: ["条件 - Syarat", "事件 - Insiden"],
  },
  {
    char: "務",
    on: "ム",
    kun: "つと",
    meaning: "Tugas",
    explanation:
      "Kanji yang berarti 'tugas', dibaca onyomi ム dan kunyomi つと. Contoh: 任務 - Tugas.",
    examples: ["任務 - Tugas", "務める - Bekerja"],
  },
  {
    char: "労",
    on: "ロウ",
    kun: "いた",
    meaning: "Kerja keras",
    explanation:
      "Kanji yang berarti 'kerja keras', dibaca onyomi ロウ dan kunyomi いた. Contoh: 労働 - Buruh.",
    examples: ["労働 - Buruh", "苦労 - Kesulitan"],
  },
  {
    char: "働",
    on: "ドウ",
    kun: "はたら",
    meaning: "Bekerja",
    explanation:
      "Kanji yang berarti 'bekerja', dibaca onyomi ドウ dan kunyomi はたら. Contoh: 労働 - Buruh.",
    examples: ["労働 - Buruh", "働く - Bekerja"],
  },
  {
    char: "動",
    on: "ドウ",
    kun: "うご",
    meaning: "Bergerak",
    explanation:
      "Kanji yang berarti 'bergerak', dibaca onyomi ドウ dan kunyomi うご. Contoh: 自動 - Otomatis.",
    examples: ["自動 - Otomatis", "動く - Bergerak"],
  },
  {
    char: "変",
    on: "ヘン",
    kun: "か",
    meaning: "Berubah",
    explanation:
      "Kanji yang berarti 'berubah', dibaca onyomi ヘン dan kunyomi か. Contoh: 変化 - Perubahan.",
    examples: ["変化 - Perubahan", "変わる - Berubah"],
  },
  {
    char: "化",
    on: "カ",
    kun: "ば",
    meaning: "Berubah",
    explanation:
      "Kanji yang berarti 'berubah', dibaca onyomi カ dan kunyomi ば. Contoh: 変化 - Perubahan.",
    examples: ["変化 - Perubahan", "文化 - Budaya"],
  },
  {
    char: "品",
    on: "ヒン",
    kun: "しな",
    meaning: "Barang",
    explanation:
      "Kanji yang berarti 'barang', dibaca onyomi ヒン dan kunyomi しな. Contoh: 商品 - Produk.",
    examples: ["商品 - Produk", "品質 - Kualitas"],
  },
  {
    char: "質",
    on: "シツ",
    kun: "",
    meaning: "Kualitas",
    explanation:
      "Kanji yang berarti 'kualitas', dibaca onyomi シツ. Contoh: 品質 - Kualitas.",
    examples: ["品質 - Kualitas", "質素 - Sederhana"],
  },
  {
    char: "素",
    on: "ソ",
    kun: "もと",
    meaning: "Unsur",
    explanation:
      "Kanji yang berarti 'unsur', dibaca onyomi ソ dan kunyomi もと. Contoh: 素晴らしい - Hebat.",
    examples: ["素晴らしい - Hebat", "要素 - Elemen"],
  },
  {
    char: "要",
    on: "ヨウ",
    kun: "い",
    meaning: "Penting",
    explanation:
      "Kanji yang berarti 'penting', dibaca onyomi ヨウ dan kunyomi い. Contoh: 必要 - Perlu.",
    examples: ["必要 - Perlu", "要素 - Elemen"],
  },
  {
    char: "必",
    on: "ヒツ",
    kun: "かなら",
    meaning: "Pasti",
    explanation:
      "Kanji yang berarti 'pasti', dibaca onyomi ヒツ dan kunyomi かなら. Contoh: 必要 - Perlu.",
    examples: ["必要 - Perlu", "必ず - Pasti"],
  },
  {
    char: "貿",
    on: "ボウ",
    kun: "",
    meaning: "Perdagangan",
    explanation:
      "Kanji yang berarti 'perdagangan', dibaca onyomi ボウ. Contoh: 貿易 - Perdagangan.",
    examples: ["貿易 - Perdagangan"],
  },
  {
    char: "販",
    on: "ハン",
    kun: "",
    meaning: "Menjual",
    explanation:
      "Kanji yang berarti 'menjual', dibaca onyomi ハン. Contoh: 販売 - Penjualan.",
    examples: ["販売 - Penjualan"],
  },
  {
    char: "売",
    on: "バイ",
    kun: "う",
    meaning: "Menjual",
    explanation:
      "Kanji yang berarti 'menjual', dibaca onyomi バイ dan kunyomi う. Contoh: 販売 - Penjualan.",
    examples: ["販売 - Penjualan", "売る - Menjual"],
  },
  {
    char: "買",
    on: "バイ",
    kun: "か",
    meaning: "Membeli",
    explanation:
      "Kanji yang berarti 'membeli', dibaca onyomi バイ dan kunyomi か. Contoh: 買う - Membeli.",
    examples: ["買う - Membeli", "購買 - Pembelian"],
  },
  {
    char: "店",
    on: "テン",
    kun: "みせ",
    meaning: "Toko",
    explanation:
      "Kanji yang berarti 'toko', dibaca onyomi テン dan kunyomi みせ. Contoh: 店 - Toko.",
    examples: ["店 - Toko", "店員 - Karyawan"],
  },
  {
    char: "員",
    on: "イン",
    kun: "",
    meaning: "Anggota",
    explanation:
      "Kanji yang berarti 'anggota', dibaca onyomi イン. Contoh: 店員 - Karyawan.",
    examples: ["店員 - Karyawan", "社員 - Karyawan"],
  },
  {
    char: "職",
    on: "ショク",
    kun: "",
    meaning: "Pekerjaan",
    explanation:
      "Kanji yang berarti 'pekerjaan', dibaca onyomi ショク. Contoh: 職業 - Profesi.",
    examples: ["職業 - Profesi", "職場 - Tempat kerja"],
  },
  {
    char: "業",
    on: "ギョウ",
    kun: "わざ",
    meaning: "Industri",
    explanation:
      "Kanji yang berarti 'industri', dibaca onyomi ギョウ dan kunyomi わざ. Contoh: 職業 - Profesi.",
    examples: ["職業 - Profesi", "産業 - Industri"],
  },
  {
    char: "産",
    on: "サン",
    kun: "う",
    meaning: "Produksi",
    explanation:
      "Kanji yang berarti 'produksi', dibaca onyomi サン dan kunyomi う. Contoh: 産業 - Industri.",
    examples: ["産業 - Industri", "生産 - Produksi"],
  },
  {
    char: "生",
    on: "セイ",
    kun: "い",
    meaning: "Hidup",
    explanation:
      "Kanji yang berarti 'hidup', dibaca onyomi セイ dan kunyomi い. Contoh: 生産 - Produksi.",
    examples: ["生産 - Produksi", "生活 - Kehidupan"],
  },
  {
    char: "活",
    on: "カツ",
    kun: "い",
    meaning: "Aktif",
    explanation:
      "Kanji yang berarti 'aktif', dibaca onyomi カツ dan kunyomi い. Contoh: 生活 - Kehidupan.",
    examples: ["生活 - Kehidupan", "活動 - Aktivitas"],
  },
  {
    char: "情",
    on: "ジョウ",
    kun: "なさ",
    meaning: "Informasi",
    explanation:
      "Kanji yang berarti 'informasi', dibaca onyomi ジョウ dan kunyomi なさ. Contoh: 情報 - Informasi.",
    examples: ["情報 - Informasi", "感情 - Perasaan"],
  },
  {
    char: "報",
    on: "ホウ",
    kun: "しら",
    meaning: "Laporan",
    explanation:
      "Kanji yang berarti 'laporan', dibaca onyomi ホウ dan kunyomi しら. Contoh: 情報 - Informasi.",
    examples: ["情報 - Informasi", "報告 - Laporan"],
  },
  {
    char: "広",
    on: "コウ",
    kun: "ひろ",
    meaning: "Luas",
    explanation:
      "Kanji yang berarti 'luas', dibaca onyomi コウ dan kunyomi ひろ. Contoh: 広告 - Iklan.",
    examples: ["広告 - Iklan", "広い - Luas"],
  },
  {
    char: "伝",
    on: "デン",
    kun: "つた",
    meaning: "Menyampaikan",
    explanation:
      "Kanji yang berarti 'menyampaikan', dibaca onyomi デン dan kunyomi つた. Contoh: 伝える - Menyampaikan.",
    examples: ["伝える - Menyampaikan", "伝統 - Tradisi"],
  },
  {
    char: "統",
    on: "トウ",
    kun: "す",
    meaning: "Memerintah",
    explanation:
      "Kanji yang berarti 'memerintah', dibaca onyomi トウ dan kunyomi す. Contoh: 伝統 - Tradisi.",
    examples: ["伝統 - Tradisi", "統合 - Integrasi"],
  },
  {
    char: "合",
    on: "ゴウ",
    kun: "あ",
    meaning: "Bertemu",
    explanation:
      "Kanji yang berarti 'bertemu', dibaca onyomi ゴウ dan kunyomi あ. Contoh: 統合 - Integrasi.",
    examples: ["統合 - Integrasi", "都合 - Kemudahan"],
  },
  {
    char: "都",
    on: "ト",
    kun: "みやこ",
    meaning: "Ibukota",
    explanation:
      "Kanji yang berarti 'ibukota', dibaca onyomi ト dan kunyomi みやこ. Contoh: 都合 - Kemudahan.",
    examples: ["都合 - Kemudahan", "都市 - Kota"],
  },
  {
    char: "市",
    on: "シ",
    kun: "いち",
    meaning: "Kota",
    explanation:
      "Kanji yang berarti 'kota', dibaca onyomi シ dan kunyomi いち. Contoh: 都市 - Kota.",
    examples: ["都市 - Kota", "市場 - Pasar"],
  },
  {
    char: "場",
    on: "ジョウ",
    kun: "ば",
    meaning: "Tempat",
    explanation:
      "Kanji yang berarti 'tempat', dibaca onyomi ジョウ dan kunyomi ば. Contoh: 市場 - Pasar.",
    examples: ["市場 - Pasar", "場所 - Tempat"],
  },
  {
    char: "民",
    on: "ミン",
    kun: "たみ",
    meaning: "Rakyat",
    explanation:
      "Kanji yang berarti 'rakyat', dibaca onyomi ミン dan kunyomi たみ. Contoh: 国民 - Warga.",
    examples: ["国民 - Warga", "民主 - Demokrasi"],
  },
  {
    char: "主",
    on: "シュ",
    kun: "ぬし",
    meaning: "Utama",
    explanation:
      "Kanji yang berarti 'utama', dibaca onyomi シュ dan kunyomi ぬし. Contoh: 民主 - Demokrasi.",
    examples: ["民主 - Demokrasi", "主人 - Tuan rumah"],
  },
  {
    char: "共",
    on: "キョウ",
    kun: "とも",
    meaning: "Bersama",
    explanation:
      "Kanji yang berarti 'bersama', dibaca onyomi キョウ dan kunyomi とも. Contoh: 共通 - Umum.",
    examples: ["共通 - Umum", "共同 - Bersama"],
  },
  {
    char: "通",
    on: "ツウ",
    kun: "とお",
    meaning: "Melalui",
    explanation:
      "Kanji yang berarti 'melalui', dibaca onyomi ツウ dan kunyomi とお. Contoh: 共通 - Umum.",
    examples: ["共通 - Umum", "通る - Melewati"],
  },
  {
    char: "同",
    on: "ドウ",
    kun: "おな",
    meaning: "Sama",
    explanation:
      "Kanji yang berarti 'sama', dibaca onyomi ドウ dan kunyomi おな. Contoh: 共通 - Umum.",
    examples: ["共通 - Umum", "同じ - Sama"],
  },
  {
    char: "異",
    on: "イ",
    kun: "こと",
    meaning: "Berbeda",
    explanation:
      "Kanji yang berarti 'berbeda', dibaca onyomi イ dan kunyomi こと. Contoh: 異なる - Berbeda.",
    examples: ["異なる - Berbeda", "異常 - Tidak normal"],
  },
  {
    char: "常",
    on: "ジョウ",
    kun: "つね",
    meaning: "Biasa",
    explanation:
      "Kanji yang berarti 'biasa', dibaca onyomi ジョウ dan kunyomi つね. Contoh: 異常 - Tidak normal.",
    examples: ["異常 - Tidak normal", "日常 - Sehari-hari"],
  },
  {
    char: "環",
    on: "カン",
    kun: "",
    meaning: "Lingkaran",
    explanation:
      "Kanji yang berarti 'lingkaran', dibaca onyomi カン. Contoh: 環境 - Lingkungan.",
    examples: ["環境 - Lingkungan", "循環 - Sirkulasi"],
  },
  {
    char: "境",
    on: "キョウ",
    kun: "さかい",
    meaning: "Batas",
    explanation:
      "Kanji yang berarti 'batas', dibaca onyomi キョウ dan kunyomi さかい. Contoh: 環境 - Lingkungan.",
    examples: ["環境 - Lingkungan", "境界 - Batas"],
  },
  {
    char: "害",
    on: "ガイ",
    kun: "",
    meaning: "Bahaya",
    explanation:
      "Kanji yang berarti 'bahaya', dibaca onyomi ガイ. Contoh: 被害 - Kerusakan.",
    examples: ["被害 - Kerusakan", "災害 - Bencana"],
  },
  {
    char: "優",
    on: "ユウ",
    kun: "やさ",
    meaning: "Baik hati",
    explanation:
      "Kanji yang berarti 'baik hati', dibaca onyomi ユウ dan kunyomi やさ. Contoh: 優しい - Baik hati.",
    examples: ["優しい - Baik hati", "優秀 - Unggul"],
  },
  {
    char: "良",
    on: "リョウ",
    kun: "よ",
    meaning: "Baik",
    explanation:
      "Kanji yang berarti 'baik', dibaca onyomi リョウ dan kunyomi よ. Contoh: 良い - Baik.",
    examples: ["良い - Baik", "良心 - Hati nurani"],
  },
  {
    char: "心",
    on: "シン",
    kun: "こころ",
    meaning: "Hati",
    explanation:
      "Kanji yang berarti 'hati', dibaca onyomi シン dan kunyomi こころ. Contoh: 良心 - Hati nurani.",
    examples: ["良心 - Hati nurani", "心配 - Khawatir"],
  },
  {
    char: "悪",
    on: "アク",
    kun: "わる",
    meaning: "Buruk",
    explanation:
      "Kanji yang berarti 'buruk', dibaca onyomi アク dan kunyomi わる. Contoh: 悪い - Buruk.",
    examples: ["悪い - Buruk", "悪魔 - Iblis"],
  },
  {
    char: "力",
    on: "リョク",
    kun: "ちから",
    meaning: "Kekuatan",
    explanation:
      "Kanji yang berarti 'kekuatan', dibaca onyomi リョク dan kunyomi ちから. Contoh: 努力 - Usaha.",
    examples: ["努力 - Usaha", "能力 - Kemampuan"],
  },
  {
    char: "努",
    on: "ド",
    kun: "つと",
    meaning: "Berusaha",
    explanation:
      "Kanji yang berarti 'berusaha', dibaca onyomi ド dan kunyomi つと. Contoh: 努力 - Usaha.",
    examples: ["努力 - Usaha", "努める - Berusaha"],
  },
  {
    char: "病",
    on: "ビョウ",
    kun: "やまい",
    meaning: "Sakit",
    explanation:
      "Kanji yang berarti 'sakit', dibaca onyomi ビョウ dan kunyomi やまい. Contoh: 病気 - Penyakit.",
    examples: ["病気 - Penyakit", "病院 - Rumah sakit"],
  },
  {
    char: "薬",
    on: "ヤク",
    kun: "くすり",
    meaning: "Obat",
    explanation:
      "Kanji yang berarti 'obat', dibaca onyomi ヤク dan kunyomi くすり. Contoh: 薬 - Obat.",
    examples: ["薬 - Obat", "薬局 - Apotek"],
  },
  {
    char: "便",
    on: "ベン",
    kun: "たよ",
    meaning: "Kemudahan",
    explanation:
      "Kanji yang berarti 'kemudahan', dibaca onyomi ベン dan kunyomi たよ. Contoh: 便利 - Praktis.",
    examples: ["便利 - Praktis", "郵便 - Pos"],
  },
  {
    char: "利",
    on: "リ",
    kun: "き",
    meaning: "Keuntungan",
    explanation:
      "Kanji yang berarti 'keuntungan', dibaca onyomi リ dan kunyomi き. Contoh: 便利 - Praktis.",
    examples: ["便利 - Praktis", "利用 - Penggunaan"],
  },
  {
    char: "用",
    on: "ヨウ",
    kun: "もち",
    meaning: "Menggunakan",
    explanation:
      "Kanji yang berarti 'menggunakan', dibaca onyomi ヨウ dan kunyomi もち. Contoh: 利用 - Penggunaan.",
    examples: ["利用 - Penggunaan", "用事 - Urusan"],
  },
  {
    char: "別",
    on: "ベツ",
    kun: "わか",
    meaning: "Terpisah",
    explanation:
      "Kanji yang berarti 'terpisah', dibaca onyomi ベツ dan kunyomi わか. Contoh: 特別 - Istimewa.",
    examples: ["特別 - Istimewa", "別れる - Berpisah"],
  },
  {
    char: "特",
    on: "トク",
    kun: "",
    meaning: "Istimewa",
    explanation:
      "Kanji yang berarti 'istimewa', dibaca onyomi トク. Contoh: 特別 - Istimewa.",
    examples: ["特別 - Istimewa", "特徴 - Karakteristik"],
  },
  {
    char: "表",
    on: "ヒョウ",
    kun: "あらわ",
    meaning: "Menunjukkan",
    explanation:
      "Kanji yang berarti 'menunjukkan', dibaca onyomi ヒョウ dan kunyomi あらわ. Contoh: 表現 - Ekspresi.",
    examples: ["表現 - Ekspresi", "表 - Tabel"],
  },
  {
    char: "現",
    on: "ゲン",
    kun: "あらわ",
    meaning: "Muncul",
    explanation:
      "Kanji yang berarti 'muncul', dibaca onyomi ゲン dan kunyomi あらわ. Contoh: 表現 - Ekspresi.",
    examples: ["表現 - Ekspresi", "現在 - Sekarang"],
  },
  {
    char: "在",
    on: "ザイ",
    kun: "あ",
    meaning: "Ada",
    explanation:
      "Kanji yang berarti 'ada', dibaca onyomi ザイ dan kunyomi あ. Contoh: 現在 - Sekarang.",
    examples: ["現在 - Sekarang", "存在 - Eksistensi"],
  },
  {
    char: "存",
    on: "ソン",
    kun: "そん",
    meaning: "Ada",
    explanation:
      "Kanji yang berarti 'ada', dibaca onyomi ソン dan kunyomi そん. Contoh: 存在 - Eksistensi.",
    examples: ["存在 - Eksistensi", "保存 - Menyimpan"],
  },
  {
    char: "保",
    on: "ホ",
    kun: "たも",
    meaning: "Menjaga",
    explanation:
      "Kanji yang berarti 'menjaga', dibaca onyomi ホ dan kunyomi たも. Contoh: 保存 - Menyimpan.",
    examples: ["保存 - Menyimpan", "保証 - Jaminan"],
  },
  {
    char: "証",
    on: "ショウ",
    kun: "あかし",
    meaning: "Bukti",
    explanation:
      "Kanji yang berarti 'bukti', dibaca onyomi ショウ dan kunyomi あかし. Contoh: 保証 - Jaminan.",
    examples: ["保証 - Jaminan", "証明 - Bukti"],
  },
  {
    char: "明",
    on: "メイ",
    kun: "あ",
    meaning: "Terang",
    explanation:
      "Kanji yang berarti 'terang', dibaca onyomi メイ dan kunyomi あ. Contoh: 証明 - Bukti.",
    examples: ["証明 - Bukti", "明日 - Besok"],
  },
  {
    char: "確",
    on: "カク",
    kun: "たし",
    meaning: "Pasti",
    explanation:
      "Kanji yang berarti 'pasti', dibaca onyomi カク dan kunyomi たし. Contoh: 確か - Pasti.",
    examples: ["確か - Pasti", "確認 - Konfirmasi"],
  },
  {
    char: "認",
    on: "ニン",
    kun: "みと",
    meaning: "Mengakui",
    explanation:
      "Kanji yang berarti 'mengakui', dibaca onyomi ニン dan kunyomi みと. Contoh: 確認 - Konfirmasi.",
    examples: ["確認 - Konfirmasi", "認める - Mengakui"],
  },
  {
    char: "忘",
    on: "ボウ",
    kun: "わす",
    meaning: "Lupa",
    explanation:
      "Kanji yang berarti 'lupa', dibaca onyomi ボウ dan kunyomi わす. Contoh: 忘れる - Lupa.",
    examples: ["忘れる - Lupa", "忘れ物 - Barang ketinggalan"],
  },
  {
    char: "貸",
    on: "タイ",
    kun: "か",
    meaning: "Meminjamkan",
    explanation:
      "Kanji yang berarti 'meminjamkan', dibaca onyomi タイ dan kunyomi か. Contoh: 貸す - Meminjamkan.",
    examples: ["貸す - Meminjamkan", "貸し出し - Peminjaman"],
  },
  {
    char: "借",
    on: "シャク",
    kun: "か",
    meaning: "Meminjam",
    explanation:
      "Kanji yang berarti 'meminjam', dibaca onyomi シャク dan kunyomi か. Contoh: 借りる - Meminjam.",
    examples: ["借りる - Meminjam", "借金 - Utang"],
  },
  {
    char: "払",
    on: "フツ",
    kun: "はら",
    meaning: "Membayar",
    explanation:
      "Kanji yang berarti 'membayar', dibaca onyomi フツ dan kunyomi はら. Contoh: 払う - Membayar.",
    examples: ["払う - Membayar", "支払い - Pembayaran"],
  },
  {
    char: "支",
    on: "シ",
    kun: "ささ",
    meaning: "Mendukung",
    explanation:
      "Kanji yang berarti 'mendukung', dibaca onyomi シ dan kunyomi ささ. Contoh: 支払い - Pembayaran.",
    examples: ["支払い - Pembayaran", "支持 - Dukungan"],
  },
  {
    char: "返",
    on: "ヘン",
    kun: "かえ",
    meaning: "Mengembalikan",
    explanation:
      "Kanji yang berarti 'mengembalikan', dibaca onyomi ヘン dan kunyomi かえ. Contoh: 返す - Mengembalikan.",
    examples: ["返す - Mengembalikan", "返事 - Balasan"],
  },
  {
    char: "送",
    on: "ソウ",
    kun: "おく",
    meaning: "Mengirim",
    explanation:
      "Kanji yang berarti 'mengirim', dibaca onyomi ソウ dan kunyomi おく. Contoh: 送る - Mengirim.",
    examples: ["送る - Mengirim", "送別 - Perpisahan"],
  },
  {
    char: "受",
    on: "ジュ",
    kun: "う",
    meaning: "Menerima",
    explanation:
      "Kanji yang berarti 'menerima', dibaca onyomi ジュ dan kunyomi う. Contoh: 受ける - Menerima.",
    examples: ["受ける - Menerima", "受付 - Resepsionis"],
  },
  {
    char: "集",
    on: "シュウ",
    kun: "あつ",
    meaning: "Berkumpul",
    explanation:
      "Kanji yang berarti 'berkumpul', dibaca onyomi シュウ dan kunyomi あつ. Contoh: 集める - Mengumpulkan.",
    examples: ["集める - Mengumpulkan", "集合 - Kumpul"],
  },
  {
    char: "配",
    on: "ハイ",
    kun: "くば",
    meaning: "Mendistribusikan",
    explanation:
      "Kanji yang berarti 'mendistribusikan', dibaca onyomi ハイ dan kunyomi くば. Contoh: 配る - Membagi.",
    examples: ["配る - Membagi", "心配 - Khawatir"],
  },
  {
    char: "届",
    on: "トドク",
    kun: "とど",
    meaning: "Sampai / Menyampaikan",
    explanation:
      "Kanji yang berarti 'sampai / menyampaikan', dibaca onyomi トドク dan kunyomi とど. Contoh: 届く - Sampai.",
    examples: ["届く - Sampai", "届ける - Mengantarkan"],
  },
  {
    char: "選",
    on: "セン",
    kun: "えら",
    meaning: "Memilih",
    explanation:
      "Kanji yang berarti 'memilih', dibaca onyomi セン dan kunyomi えら. Contoh: 選ぶ - Memilih.",
    examples: ["選ぶ - Memilih", "選択 - Pilihan"],
  },
  {
    char: "決",
    on: "ケツ",
    kun: "き",
    meaning: "Memutuskan",
    explanation:
      "Kanji yang berarti 'memutuskan', dibaca onyomi ケツ dan kunyomi き. Contoh: 決める - Memutuskan.",
    examples: ["決める - Memutuskan", "解決 - Penyelesaian"],
  },
  {
    char: "解",
    on: "カイ",
    kun: "と",
    meaning: "Memahami / Memecahkan",
    explanation:
      "Kanji yang berarti 'memahami / memecahkan', dibaca onyomi カイ dan kunyomi と. Contoh: 解決 - Penyelesaian.",
    examples: ["解決 - Penyelesaian", "理解 - Pemahaman"],
  },
  {
    char: "理",
    on: "リ",
    kun: "",
    meaning: "Alasan / Prinsip",
    explanation:
      "Kanji yang berarti 'alasan / prinsip', dibaca onyomi リ. Contoh: 理解 - Pemahaman.",
    examples: ["理解 - Pemahaman", "理由 - Alasan"],
  },
  {
    char: "答",
    on: "トウ",
    kun: "こた",
    meaning: "Menjawab",
    explanation:
      "Kanji yang berarti 'menjawab', dibaca onyomi トウ dan kunyomi こた. Contoh: 答える - Menjawab.",
    examples: ["答える - Menjawab", "回答 - Jawaban"],
  },
  {
    char: "問",
    on: "モン",
    kun: "と",
    meaning: "Bertanya",
    explanation:
      "Kanji yang berarti 'bertanya', dibaca onyomi モン dan kunyomi と. Contoh: 問題 - Masalah.",
    examples: ["問題 - Masalah", "質問 - Pertanyaan"],
  },
  {
    char: "願",
    on: "ガン",
    kun: "ねが",
    meaning: "Berharap / Memohon",
    explanation:
      "Kanji yang berarti 'berharap / memohon', dibaca onyomi ガン dan kunyomi ねが. Contoh: 願う - Berharap.",
    examples: ["願う - Berharap", "お願い - Permintaan"],
  },
  {
    char: "頑",
    on: "ガン",
    kun: "",
    meaning: "Keras kepala / Gigih",
    explanation:
      "Kanji yang berarti 'keras kepala / gigih', dibaca onyomi ガン. Contoh: 頑張る - Berusaha keras.",
    examples: ["頑張る - Berusaha keras", "頑固 - Keras kepala"],
  },
  {
    char: "張",
    on: "チョウ",
    kun: "は",
    meaning: "Merentangkan",
    explanation:
      "Kanji yang berarti 'merentangkan', dibaca onyomi チョウ dan kunyomi は. Contoh: 頑張る - Berusaha keras.",
    examples: ["頑張る - Berusaha keras", "主張 - Pernyataan"],
  },
  {
    char: "負",
    on: "フ",
    kun: "ま",
    meaning: "Kalah / Menanggung",
    explanation:
      "Kanji yang berarti 'kalah / menanggung', dibaca onyomi フ dan kunyomi ま. Contoh: 負ける - Kalah.",
    examples: ["負ける - Kalah", "負担 - Beban"],
  },
  {
    char: "勝",
    on: "ショウ",
    kun: "か",
    meaning: "Menang",
    explanation:
      "Kanji yang berarti 'menang', dibaca onyomi ショウ dan kunyomi か. Contoh: 勝つ - Menang.",
    examples: ["勝つ - Menang", "勝利 - Kemenangan"],
  },
  {
    char: "争",
    on: "ソウ",
    kun: "あらそ",
    meaning: "Bersaing / Bertengkar",
    explanation:
      "Kanji yang berarti 'bersaing / bertengkar', dibaca onyomi ソウ dan kunyomi あらそ. Contoh: 争う - Bersaing.",
    examples: ["争う - Bersaing", "競争 - Kompetisi"],
  },
  {
    char: "競",
    on: "キョウ",
    kun: "きそ",
    meaning: "Bersaing",
    explanation:
      "Kanji yang berarti 'bersaing', dibaca onyomi キョウ dan kunyomi きそ. Contoh: 競争 - Kompetisi.",
    examples: ["競争 - Kompetisi", "競技 - Perlombaan"],
  },
  {
    char: "約",
    on: "ヤク",
    kun: "",
    meaning: "Janji / Kira-kira",
    explanation:
      "Kanji yang berarti 'janji / kira-kira', dibaca onyomi ヤク. Contoh: 約束 - Janji.",
    examples: ["約束 - Janji", "約 - Kira-kira"],
  },
  {
    char: "束",
    on: "ソク",
    kun: "たば",
    meaning: "Ikatan / Janji",
    explanation:
      "Kanji yang berarti 'ikatan / janji', dibaca onyomi ソク dan kunyomi たば. Contoh: 約束 - Janji.",
    examples: ["約束 - Janji", "束ねる - Mengikat"],
  },
  {
    char: "念",
    on: "ネン",
    kun: "",
    meaning: "Pikiran / Perasaan",
    explanation:
      "Kanji yang berarti 'pikiran / perasaan', dibaca onyomi ネン. Contoh: 記念 - Peringatan.",
    examples: ["記念 - Peringatan", "残念 - Sayang sekali"],
  },
  {
    char: "感",
    on: "カン",
    kun: "",
    meaning: "Perasaan",
    explanation:
      "Kanji yang berarti 'perasaan', dibaca onyomi カン. Contoh: 感じる - Merasakan.",
    examples: ["感じる - Merasakan", "感謝 - Terima kasih"],
  },
  {
    char: "謝",
    on: "シャ",
    kun: "あやま",
    meaning: "Meminta maaf",
    explanation:
      "Kanji yang berarti 'meminta maaf', dibaca onyomi シャ dan kunyomi あやま. Contoh: 謝る - Meminta maaf.",
    examples: ["謝る - Meminta maaf", "感謝 - Terima kasih"],
  },
  {
    char: "笑",
    on: "ショウ",
    kun: "わら",
    meaning: "Tertawa",
    explanation:
      "Kanji yang berarti 'tertawa', dibaca onyomi ショウ dan kunyomi わら. Contoh: 笑う - Tertawa.",
    examples: ["笑う - Tertawa", "笑顔 - Wajah tersenyum"],
  },
  {
    char: "泣",
    on: "キュウ",
    kun: "な",
    meaning: "Menangis",
    explanation:
      "Kanji yang berarti 'menangis', dibaca onyomi キュウ dan kunyomi な. Contoh: 泣く - Menangis.",
    examples: ["泣く - Menangis", "泣き声 - Suara tangisan"],
  },
  {
    char: "怒",
    on: "ド",
    kun: "おこ",
    meaning: "Marah",
    explanation:
      "Kanji yang berarti 'marah', dibaca onyomi ド dan kunyomi おこ. Contoh: 怒る - Marah.",
    examples: ["怒る - Marah", "怒り - Kemarahan"],
  },
  {
    char: "喜",
    on: "キ",
    kun: "よろこ",
    meaning: "Gembira",
    explanation:
      "Kanji yang berarti 'gembira', dibaca onyomi キ dan kunyomi よろこ. Contoh: 喜ぶ - Bergembira.",
    examples: ["喜ぶ - Bergembira", "喜び - Kegembiraan"],
  },
  {
    char: "苦",
    on: "ク",
    kun: "くる",
    meaning: "Menderita / Pahit",
    explanation:
      "Kanji yang berarti 'menderita / pahit', dibaca onyomi ク dan kunyomi くる. Contoh: 苦労 - Kesulitan.",
    examples: ["苦労 - Kesulitan", "苦しい - Menderita"],
  },
  {
    char: "楽",
    on: "ラク",
    kun: "たの",
    meaning: "Menyenangkan / Mudah",
    explanation:
      "Kanji yang berarti 'menyenangkan / mudah', dibaca onyomi ラク dan kunyomi たの. Contoh: 楽しい - Menyenangkan.",
    examples: ["楽しい - Menyenangkan", "楽 - Nyaman"],
  },
  {
    char: "静",
    on: "セイ",
    kun: "しず",
    meaning: "Sunyi / Tenang",
    explanation:
      "Kanji yang berarti 'sunyi / tenang', dibaca onyomi セイ dan kunyomi しず. Contoh: 静か - Sunyi.",
    examples: ["静か - Sunyi", "静止 - Diam"],
  },
  {
    char: "深",
    on: "シン",
    kun: "ふか",
    meaning: "Dalam / Mendalam",
    explanation:
      "Kanji yang berarti 'dalam / mendalam', dibaca onyomi シン dan kunyomi ふか. Contoh: 深い - Dalam.",
    examples: ["深い - Dalam", "深夜 - Tengah malam"],
  },
  {
    char: "広",
    on: "コウ",
    kun: "ひろ",
    meaning: "Luas",
    explanation:
      "Kanji yang berarti 'luas', dibaca onyomi コウ dan kunyomi ひろ. Contoh: 広い - Luas.",
    examples: ["広い - Luas", "広がる - Meluas"],
  },
  {
    char: "細",
    on: "サイ",
    kun: "ほそ",
    meaning: "Tipis / Rinci",
    explanation:
      "Kanji yang berarti 'tipis / rinci', dibaca onyomi サイ dan kunyomi ほそ. Contoh: 細い - Tipis.",
    examples: ["細い - Tipis", "詳細 - Rincian"],
  },
  {
    char: "重",
    on: "ジュウ",
    kun: "おも",
    meaning: "Berat / Penting",
    explanation:
      "Kanji yang berarti 'berat / penting', dibaca onyomi ジュウ dan kunyomi おも. Contoh: 重い - Berat.",
    examples: ["重い - Berat", "重要 - Penting"],
  },
  {
    char: "軽",
    on: "ケイ",
    kun: "かる",
    meaning: "Ringan",
    explanation:
      "Kanji yang berarti 'ringan', dibaca onyomi ケイ dan kunyomi かる. Contoh: 軽い - Ringan.",
    examples: ["軽い - Ringan", "軽減 - Pengurangan"],
  },
  {
    char: "速",
    on: "ソク",
    kun: "はや",
    meaning: "Cepat",
    explanation:
      "Kanji yang berarti 'cepat', dibaca onyomi ソク dan kunyomi はや. Contoh: 速い - Cepat.",
    examples: ["速い - Cepat", "速度 - Kecepatan"],
  },
  {
    char: "遅",
    on: "チ",
    kun: "おそ",
    meaning: "Lambat / Terlambat",
    explanation:
      "Kanji yang berarti 'lambat / terlambat', dibaca onyomi チ dan kunyomi おそ. Contoh: 遅い - Lambat.",
    examples: ["遅い - Lambat", "遅刻 - Terlambat"],
  },
];

// ==================== BUNPOU N3 ====================
const GRAMMAR_DATA = [
  {
    pattern: "〜ば",
    meaning: "Jika ~ (kondisi umum)",
    structure: "Kata Kerja/Kata Sifat (bentuk ~ba)",
    explanation:
      "Menyatakan syarat umum atau hipotetis: jika kondisi terpenuhi, maka hasil terjadi. Sering dipakai untuk hukum alam, kebiasaan, atau saran. Contoh: 時間があれば、行きます (kalau ada waktu, saya akan pergi).",
    tips: "Untuk klausa akhir berupa ajakan, perintah, atau keinginan, biasanya lebih natural memakai 〜たら daripada 〜ば.",
    example: "時間があれば、行きます。",
    trans: "Jika ada waktu, saya akan pergi.",
  },
  {
    pattern: "〜たら",
    meaning: "Kalau ~ / Setelah ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk ~ta) + ら",
    explanation:
      "Menyatakan kondisi atau urutan waktu: 'kalau/setelah X terjadi, maka Y'. Bisa dipakai untuk kondisi hipotetis maupun kejadian yang pasti terjadi di masa depan. Contoh: 雨が降ったら、中止します (kalau hujan, akan dibatalkan).",
    tips: "〜たら adalah bentuk kondisional paling fleksibel di antara ば/と/なら/たら dan bisa dipakai untuk hampir semua situasi sehari-hari.",
    example: "雨が降ったら、中止します。",
    trans: "Kalau hujan, akan dibatalkan.",
  },
  {
    pattern: "〜と",
    meaning: "Kalau ~ (pasti)",
    structure: "Kata Kerja/Kata Sifat (bentuk kamus) + と",
    explanation:
      "Menyatakan bahwa jika A terjadi, B pasti/otomatis mengikuti; sering dipakai untuk hukum alam, kebiasaan, atau petunjuk arah. Contoh: 春になると、花が咲く (kalau musim semi tiba, bunga mekar).",
    tips: "Klausa akhir tidak boleh berupa ajakan, perintah, atau permintaan tolong karena 〜と menyatakan hasil otomatis, bukan kehendak pembicara.",
    example: "春になると、花が咲く。",
    trans: "Kalau musim semi tiba, bunga mekar.",
  },
  {
    pattern: "〜なら",
    meaning: "Kalau memang ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk kamus) + なら",
    explanation:
      "Menyatakan syarat berdasarkan topik atau informasi yang baru didengar/diketahui, sering diterjemahkan 'kalau memang begitu...'. Contoh: 行くなら、早く行こう (kalau memang mau pergi, ayo cepat).",
    tips: "Berbeda dari ば/と/たら, なら bisa langsung merespons ucapan lawan bicara dan bahkan mendahului klausa yang sudah terjadi.",
    example: "行くなら、早く行こう。",
    trans: "Kalau mau pergi, ayo cepat.",
  },
  {
    pattern: "〜によって",
    meaning: "Tergantung pada ~",
    structure: "Kata Benda + によって",
    explanation:
      "Menyatakan bahwa sesuatu berbeda atau ditentukan tergantung pada faktor yang disebutkan; pada kalimat pasif formal juga bisa berarti 'oleh (pelaku)'. Contoh: 人によって考え方が違う (cara berpikir berbeda tergantung orang).",
    tips: "Pola terkait 〜による + kata benda dipakai untuk menerangkan kata benda berikutnya, misalnya 地震による被害 (kerusakan akibat gempa).",
    example: "人によって考え方が違う。",
    trans: "Cara berpikir berbeda tergantung orang.",
  },
  {
    pattern: "〜に従って",
    meaning: "Seiring dengan ~",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + に従って",
    explanation:
      "Memiliki dua arti: mengikuti aturan/instruksi, atau menyatakan perubahan yang terjadi seiring perubahan lain. Contoh: 指示に従って行動する (bertindak sesuai instruksi).",
    tips: "Saat menyatakan 'seiring perubahan', maknanya mirip 〜につれて namun 〜に従って terkesan sedikit lebih formal.",
    example: "指示に従って行動する。",
    trans: "Bertindak sesuai instruksi.",
  },
  {
    pattern: "〜につれて",
    meaning: "Seiring dengan ~",
    structure: "Kata Kerja (bentuk kamus)/Kata Benda + につれて",
    explanation:
      "Menyatakan bahwa suatu perubahan terjadi secara bertahap seiring dengan perubahan lain, umumnya untuk perubahan alami tanpa campur tangan kehendak seseorang. Contoh: 暑くなるにつれて、アイスが売れる (seiring cuaca panas, es krim laku).",
    tips: "Klausa akhir biasanya juga menyatakan perubahan bertahap (naik/turun, bertambah/berkurang), bukan tindakan sesaat.",
    example: "暑くなるにつれて、アイスが売れる。",
    trans: "Seiring cuaca panas, es krim laku.",
  },
  {
    pattern: "〜かもしれない",
    meaning: "Mungkin ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + かもしれない",
    explanation:
      "Menyatakan dugaan dengan tingkat kepastian rendah, setara 'mungkin/bisa jadi...'. Contoh: 明日は雨かもしれない (mungkin besok hujan).",
    tips: "Bentuk sopannya 「〜かもしれません」; tingkat kepastiannya lebih rendah dibanding 〜はずだ atau 〜に違いない.",
    example: "明日は雨かもしれない。",
    trans: "Mungkin besok hujan.",
  },
  {
    pattern: "〜に違いない",
    meaning: "Pasti ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + に違いない",
    explanation:
      "Menyatakan keyakinan kuat berdasarkan bukti atau alasan, setara 'pasti...'. Contoh: 彼は犯人に違いない (dia pasti pelakunya).",
    tips: "Tingkat kepastiannya lebih tinggi daripada 〜かもしれない dan mendekati 〜はずだ, tapi terkesan sebagai dugaan pribadi yang kuat.",
    example: "彼は犯人に違いない。",
    trans: "Dia pasti pelakunya.",
  },
  {
    pattern: "〜はずだ",
    meaning: "Seharusnya ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda(+の) (bentuk biasa) + はずだ",
    explanation:
      "Menyatakan keyakinan berdasarkan logika atau informasi yang sudah diketahui, setara 'seharusnya...'. Contoh: 彼はもう着いているはずだ (seharusnya dia sudah sampai).",
    tips: "Berbeda dari 〜べきだ yang menyatakan kewajiban/anjuran, 〜はずだ murni menyatakan dugaan logis.",
    example: "彼はもう着いているはずだ。",
    trans: "Seharusnya dia sudah sampai.",
  },
  {
    pattern: "〜はずがない",
    meaning: "Tidak mungkin ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + はずがない",
    explanation:
      "Menyatakan penyangkalan kuat terhadap suatu kemungkinan, setara 'tidak mungkin...'. Contoh: そんなことがあるはずがない (tidak mungkin hal itu terjadi).",
    tips: "Merupakan bentuk negatif dari 〜はずだ, dipakai saat pembicara sangat yakin sesuatu tidak masuk akal.",
    example: "そんなことがあるはずがない。",
    trans: "Tidak mungkin hal itu terjadi.",
  },
  {
    pattern: "〜わけだ",
    meaning: "Sudah pasti ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + わけだ",
    explanation:
      "Menyatakan kesimpulan logis dari suatu sebab yang sudah disebutkan sebelumnya, setara 'jadi wajar/pantas saja...'. Contoh: 10時間も寝たから、眠いわけだ (karena tidur 10 jam, pasti mengantuk).",
    tips: "Dipakai untuk menegaskan bahwa suatu hasil memang masuk akal berdasarkan fakta yang ada, bukan untuk menyatakan dugaan baru.",
    example: "10時間も寝たから、眠いわけだ。",
    trans: "Karena tidur 10 jam, pasti mengantuk.",
  },
  {
    pattern: "〜わけではない",
    meaning: "Bukan berarti ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + わけではない",
    explanation:
      "Menyatakan penyangkalan sebagian, bahwa sesuatu tidak selalu benar meski terkesan begitu, setara 'bukan berarti selalu...'. Contoh: 勉強すればいいというわけではない (bukan berarti belajar saja cukup).",
    tips: "Sering dipakai untuk mengoreksi kesalahpahaman lawan bicara secara halus.",
    example: "勉強すればいいというわけではない。",
    trans: "Bukan berarti belajar saja cukup.",
  },
  {
    pattern: "〜なければならない",
    meaning: "Harus ~",
    structure: "Kata Kerja (bentuk ~nai, ganti い→ければ) + ならない",
    explanation:
      "Menyatakan kewajiban atau keharusan melakukan sesuatu, setara 'harus...'. Contoh: 明日までに終わらせなければならない (harus selesai sebelum besok).",
    tips: "Versi percakapan santai sering disingkat menjadi 「〜なきゃ」.",
    example: "明日までに終わらせなければならない。",
    trans: "Harus selesai sebelum besok.",
  },
  {
    pattern: "〜なくてもいい",
    meaning: "Tidak perlu ~",
    structure: "Kata Kerja (bentuk ~nai, ganti ない→なくて) + もいい",
    explanation:
      "Menyatakan bahwa suatu tindakan tidak wajib dilakukan, setara 'tidak perlu...'. Contoh: 来なくてもいいです (tidak perlu datang).",
    tips: "Kebalikan maknanya dari 〜なければならない (harus).",
    example: "来なくてもいいです。",
    trans: "Tidak perlu datang.",
  },
  {
    pattern: "〜てはいけない",
    meaning: "Tidak boleh ~",
    structure: "Kata Kerja (bentuk ~te) + はいけない",
    explanation:
      "Menyatakan larangan tegas terhadap suatu tindakan, setara 'tidak boleh...'. Contoh: ここでタバコを吸ってはいけない (tidak boleh merokok di sini).",
    tips: "Dalam percakapan santai sering disingkat menjadi 「〜ちゃだめ」atau「〜ちゃいけない」.",
    example: "ここでタバコを吸ってはいけない。",
    trans: "Tidak boleh merokok di sini.",
  },
  {
    pattern: "〜てもいい",
    meaning: "Boleh ~",
    structure: "Kata Kerja (bentuk ~te) + もいい",
    explanation:
      "Menyatakan izin untuk melakukan sesuatu, setara 'boleh...'. Contoh: 写真を撮ってもいいですか (bolehkah mengambil foto?).",
    tips: "Untuk meminta izin dengan sopan, tambahkan か di akhir kalimat sehingga menjadi pertanyaan.",
    example: "写真を撮ってもいいですか。",
    trans: "Bolehkah mengambil foto?",
  },
  {
    pattern: "〜べきだ",
    meaning: "Seharusnya ~",
    structure: "Kata Kerja (bentuk kamus) + べきだ",
    explanation:
      "Menyatakan anjuran moral atau kewajiban berdasarkan norma umum, setara 'seharusnya/sepatutnya...'. Contoh: 約束は守るべきだ (seharusnya menepati janji).",
    tips: "Untuk kata kerja する, bentuknya bisa すべきだ atau するべきだ; hindari memakainya untuk hal yang sangat pribadi/santai.",
    example: "約束は守るべきだ。",
    trans: "Seharusnya menepati janji.",
  },
  {
    pattern: "〜ために",
    meaning: "Untuk ~ (tujuan)",
    structure: "Kata Kerja (bentuk kamus)/Kata Benda+の + ために",
    explanation:
      "Menyatakan tujuan dari suatu tindakan, setara 'demi/untuk...'. Contoh: 健康のために運動する (olahraga untuk kesehatan).",
    tips: "Juga bisa berarti 'karena/akibat' bila diikuti hal negatif, misalnya 台風のために電車が止まった (kereta berhenti akibat topan).",
    example: "健康のために運動する。",
    trans: "Olahraga untuk kesehatan.",
  },
  {
    pattern: "〜ように",
    meaning: "Agar / Supaya ~",
    structure: "Kata Kerja (bentuk kamus/~nai) + ように",
    explanation:
      "Menyatakan harapan atau tujuan agar suatu keadaan tercapai, biasanya dengan kata kerja yang tidak bisa dikendalikan langsung oleh kehendak (bentuk potensial/intransitif). Contoh: 遅れないように早く行く (pergi cepat agar tidak terlambat).",
    tips: "Berbeda dari 〜ために yang dipakai untuk kata kerja terkendali kehendak, 〜ように lebih cocok untuk harapan atau kondisi alami.",
    example: "遅れないように早く行く。",
    trans: "Pergi cepat agar tidak terlambat.",
  },
  {
    pattern: "〜のに",
    meaning: "Meskipun ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + のに",
    explanation:
      "Menyatakan pertentangan disertai nada kecewa, heran, atau tidak puas, setara 'padahal/meskipun...'. Contoh: 練習したのに、負けた (padahal sudah latihan, tapi kalah).",
    tips: "Berbeda dari 〜けど/〜が yang netral, 〜のに mengandung nuansa emosi seperti kecewa atau keheranan.",
    example: "練習したのに、負けた。",
    trans: "Padahal sudah latihan, tapi kalah.",
  },
  {
    pattern: "〜おかげで",
    meaning: "Berkat ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda(+の) + おかげで",
    explanation:
      "Menyatakan sebab yang berdampak positif, setara 'berkat...'. Contoh: 友達のおかげで合格した (berkat teman, saya lulus).",
    tips: "Bisa juga dipakai secara sarkastik untuk hal negatif, tapi umumnya bermakna positif; lawan maknanya adalah 〜せいで.",
    example: "友達のおかげで合格した。",
    trans: "Berkat teman, saya lulus.",
  },
  {
    pattern: "〜せいで",
    meaning: "Akibat ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda(+の) + せいで",
    explanation:
      "Menyatakan sebab yang berdampak negatif atau menyalahkan sesuatu, setara 'gara-gara/akibat...'. Contoh: 雨のせいで試合が中止になった (pertandingan dibatalkan karena hujan).",
    tips: "Kebalikan dari 〜おかげで yang bernuansa positif.",
    example: "雨のせいで試合が中止になった。",
    trans: "Pertandingan dibatalkan karena hujan.",
  },
  {
    pattern: "〜からには",
    meaning: "Karena sudah ~",
    structure: "Kata Kerja (bentuk biasa) + からには",
    explanation:
      "Menyatakan bahwa karena suatu keadaan/keputusan sudah terjadi, maka konsekuensi logisnya harus dijalankan sepenuhnya, setara 'karena sudah terlanjur...'. Contoh: やるからには、最後までやる (karena sudah melakukannya, lakukan sampai akhir).",
    tips: "Klausa akhir biasanya berisi tekad, kewajiban, atau anjuran kuat seperti 〜べきだ atau 〜なければならない.",
    example: "やるからには、最後までやる。",
    trans: "Karena sudah melakukannya, lakukan sampai akhir.",
  },
  {
    pattern: "〜より",
    meaning: "Daripada ~",
    structure: "Kata Benda/Klausa (bentuk kamus) + より",
    explanation:
      "Menyatakan perbandingan antara dua hal, setara 'daripada/lebih dari...'. Contoh: 電車はバスより速い (kereta lebih cepat dari bus).",
    tips: "Sering dipasangkan dengan 〜方が untuk memperjelas pilihan yang lebih diutamakan.",
    example: "電車はバスより速い。",
    trans: "Kereta lebih cepat dari bus.",
  },
  {
    pattern: "〜ほど〜ない",
    meaning: "Tidak se-~",
    structure:
      "Kata Benda/Klausa + ほど + Kata Sifat/Kata Kerja (bentuk negatif)",
    explanation:
      "Menyatakan perbandingan bahwa sesuatu tidak mencapai tingkat pembanding, setara 'tidak se-...'. Contoh: 今日は昨日ほど寒くない (hari ini tidak sedingin kemarin).",
    tips: "Semakin besar/tinggi standar kata yang mengikuti ほど, semakin tinggi pula standar pembandingnya.",
    example: "今日は昨日ほど寒くない。",
    trans: "Hari ini tidak sedingin kemarin.",
  },
  {
    pattern: "〜だけ",
    meaning: "Hanya ~",
    structure: "Kata Benda/Kata Kerja/Kata Sifat (bentuk kamus) + だけ",
    explanation:
      "Menyatakan batasan jumlah atau cakupan tanpa nuansa negatif, setara 'hanya/cuma...'. Contoh: 一つだけください (berikan satu saja).",
    tips: "Bersifat netral, berbeda dari 〜しか〜ない yang punya nuansa 'kurang' atau menyesalkan.",
    example: "一つだけください。",
    trans: "Berikan satu saja.",
  },
  {
    pattern: "〜しか〜ない",
    meaning: "Hanya ~ (sedikit)",
    structure: "Kata Benda + しか + Kata Kerja (bentuk negatif)",
    explanation:
      "Menyatakan batasan yang terkesan sedikit atau kurang, selalu diikuti bentuk negatif di akhir kalimat, setara 'hanya... (dan tidak lebih)'. Contoh: 百円しか持っていない (hanya punya 100 yen).",
    tips: "Berbeda dari だけ yang netral, 〜しか〜ない mengandung nuansa kekurangan atau kekecewaan.",
    example: "百円しか持っていない。",
    trans: "Hanya punya 100 yen.",
  },
  {
    pattern: "〜さえ",
    meaning: "Bahkan ~",
    structure: "Kata Benda + さえ",
    explanation:
      "Menyatakan contoh ekstrem untuk menekankan suatu situasi, setara 'bahkan...pun'. Contoh: 子供でさえできる (bahkan anak kecil bisa).",
    tips: "Sering dipakai bersama pola 〜さえ〜ば untuk arti 'asal saja/cukup dengan...'.",
    example: "子供でさえできる。",
    trans: "Bahkan anak kecil bisa.",
  },
  {
    pattern: "〜ばかり",
    meaning: "Hanya / Terus-menerus",
    structure: "Kata Benda/Kata Kerja (bentuk ~te) + ばかり",
    explanation:
      "Menyatakan bahwa suatu tindakan dilakukan terus-menerus secara berlebihan, sering bernuansa kritik, setara 'melulu/terus saja...'. Contoh: ゲームばかりしている (terus-terusan main game).",
    tips: "Jangan disamakan dengan 〜たばかり ('baru saja melakukan') — perbedaannya ada pada bentuk kata kerja yang mendahuluinya.",
    example: "ゲームばかりしている。",
    trans: "Terus-terusan main game.",
  },
  {
    pattern: "〜たばかり",
    meaning: "Baru saja ~",
    structure: "Kata Kerja (bentuk ~ta) + ばかり",
    explanation:
      "Menyatakan bahwa suatu tindakan baru saja selesai dilakukan, setara 'baru saja...'. Contoh: 食べたばかりです (baru saja makan).",
    tips: "Menunjukkan jarak waktu yang dirasakan pembicara masih sangat dekat, bukan durasi waktu objektif yang pasti.",
    example: "食べたばかりです。",
    trans: "Baru saja makan.",
  },
  {
    pattern: "〜たびに",
    meaning: "Setiap kali ~",
    structure: "Kata Kerja (bentuk kamus)/Kata Benda+の + たびに",
    explanation:
      "Menyatakan bahwa setiap kali suatu kejadian terjadi, hal lain juga selalu terjadi, setara 'setiap kali...'. Contoh: 旅行するたびに、お土産を買う (setiap kali bepergian, membeli oleh-oleh).",
    tips: "Mirip dengan 〜ときはいつも, tapi 〜たびに lebih menekankan keteraturan/kebiasaan yang berulang.",
    example: "旅行するたびに、お土産を買う。",
    trans: "Setiap kali bepergian, membeli oleh-oleh.",
  },
  {
    pattern: "〜うちに",
    meaning: "Sementara ~",
    structure: "Kata Kerja (bentuk kamus/~te iru)/Kata Sifat + うちに",
    explanation:
      "Menyatakan bahwa suatu tindakan perlu dilakukan sebelum suatu keadaan berubah, setara 'selagi/sementara masih...'. Contoh: 若いうちに勉強しなさい (belajarlah selagi muda).",
    tips: "Sering dipakai dengan 〜ないうちに untuk arti 'sebelum sesuatu terjadi', misalnya 雨が降らないうちに帰ろう (pulang sebelum hujan turun).",
    example: "若いうちに勉強しなさい。",
    trans: "Belajarlah selagi muda.",
  },
  {
    pattern: "〜ということだ",
    meaning: "Konon ~",
    structure: "Kalimat (bentuk biasa) + ということだ",
    explanation:
      "Menyatakan informasi yang didengar dari orang lain atau sumber lain, setara 'katanya/konon...'. Contoh: 彼は来年結婚するということだ (konon dia akan menikah tahun depan).",
    tips: "Mirip 〜そうだ (denbun/berita), tapi 〜ということだ terkesan lebih formal dan sering dipakai dalam berita atau laporan resmi.",
    example: "彼は来年結婚するということだ。",
    trans: "Konon dia akan menikah tahun depan.",
  },
  {
    pattern: "〜とは限らない",
    meaning: "Belum tentu ~",
    structure: "Kalimat (bentuk biasa) + とは限らない",
    explanation:
      "Menyatakan bahwa suatu hal umum tidak selalu berlaku pada semua kasus, setara 'belum tentu/tidak selalu...'. Contoh: 高いものが必ずしも良いとは限らない (barang mahal belum tentu bagus).",
    tips: "Sering berpasangan dengan kata keterangan 必ずしも (belum tentu semuanya) untuk memperkuat maknanya.",
    example: "高いものが必ずしも良いとは限らない。",
    trans: "Barang mahal belum tentu bagus.",
  },
  {
    pattern: "〜がちだ",
    meaning: "Cenderung ~",
    structure: "Kata Kerja (bentuk ~masu)/Kata Benda + がちだ",
    explanation:
      "Menyatakan kecenderungan suatu hal terjadi, biasanya bernuansa negatif atau tidak diinginkan, setara 'cenderung/sering...'. Contoh: 冬は風邪を引きがちだ (musim dingin cenderung mudah flu).",
    tips: "Umumnya dipakai untuk kebiasaan buruk atau kondisi kurang diinginkan, misalnya 病気がち (sering sakit-sakitan).",
    example: "冬は風邪を引きがちだ。",
    trans: "Musim dingin cenderung mudah flu.",
  },
  {
    pattern: "〜やすい",
    meaning: "Mudah untuk ~",
    structure: "Kata Kerja (bentuk ~masu) + やすい",
    explanation:
      "Menyatakan bahwa sesuatu mudah dilakukan atau mudah terjadi, setara 'mudah untuk...'. Contoh: このペンは書きやすい (pena ini mudah digunakan).",
    tips: "Berkonjugasi seperti kata sifat-i biasa, misalnya 書きやすかった (dulu mudah ditulis).",
    example: "このペンは書きやすい。",
    trans: "Pena ini mudah digunakan.",
  },
  {
    pattern: "〜にくい",
    meaning: "Sulit untuk ~",
    structure: "Kata Kerja (bentuk ~masu) + にくい",
    explanation:
      "Menyatakan bahwa sesuatu sulit dilakukan atau jarang terjadi, setara 'sulit untuk...'. Contoh: この問題は答えにくい (soal ini sulit dijawab).",
    tips: "Merupakan kebalikan dari 〜やすい; berkonjugasi seperti kata sifat-i biasa.",
    example: "この問題は答えにくい。",
    trans: "Soal ini sulit dijawab.",
  },
  {
    pattern: "〜っぽい",
    meaning: "Seperti ~",
    structure: "Kata Benda/Kata Kerja (bentuk ~masu)/Kata Sifat + っぽい",
    explanation:
      "Menyatakan kesan atau sifat yang menonjol pada sesuatu, sering bernuansa agak negatif, setara 'ke-...-an/cenderung terlihat...'. Contoh: 彼は怒りっぽい (dia cenderung mudah marah).",
    tips: "Berbeda dari 〜らしい yang lebih netral/objektif, 〜っぽい lebih bernuansa subjektif dan santai.",
    example: "彼は怒りっぽい。",
    trans: "Dia cenderung mudah marah.",
  },
];

// ==================== LATIHAN MEMBACA N3 ====================
const READING_DATA = [
  {
    text: "図書館からのお知らせです。明日は祝日のため、図書館は休館します。なお、返却ポストは24時間利用できます。",
    questions: [
      {
        text: "明日、図書館はどうなりますか？",
        options: ["開館する", "休館する", "午前中だけ開く", "午後から開く"],
        correct: 1,
        explanation:
          "Teks menyebutkan '明日は祝日のため、図書館は休館します' (besok karena hari libur, perpustakaan tutup).",
      },
      {
        text: "返却ポストはいつ利用できますか？",
        options: [
          "9時から17時",
          "10時から18時",
          "24時間",
          "休館日は利用できない",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '返却ポストは24時間利用できます' (kotak pengembalian bisa digunakan 24 jam).",
      },
    ],
  },
  {
    text: "田中さんは毎朝7時に起きます。朝ごはんを食べて、8時に家を出ます。電車で会社へ行き、9時から仕事を始めます。",
    questions: [
      {
        text: "田中さんは毎朝何時に起きますか？",
        options: ["6時", "7時", "8時", "9時"],
        correct: 1,
        explanation:
          "Teks menyebutkan '田中さんは毎朝7時に起きます' (Tanaka bangun jam 7 setiap pagi).",
      },
      {
        text: "田中さんは何で会社へ行きますか？",
        options: ["バス", "車", "電車", "歩き"],
        correct: 2,
        explanation:
          "Teks menyebutkan '電車で会社へ行き' (pergi ke kantor naik kereta).",
      },
    ],
  },
  {
    text: "私の好きな食べ物は寿司です。特にまぐろが大好きです。先週、友達と新しい寿司屋に行きました。とても美味しかったです。",
    questions: [
      {
        text: "この人の好きな食べ物は何ですか？",
        options: ["刺身", "天ぷら", "寿司", "ラーメン"],
        correct: 2,
        explanation:
          "Teks menyebutkan '私の好きな食べ物は寿司です' (makanan favorit saya adalah sushi).",
      },
      {
        text: "誰と寿司屋に行きましたか？",
        options: ["家族", "同僚", "友達", "一人で"],
        correct: 2,
        explanation:
          "Teks menyebutkan '友達と新しい寿司屋に行きました' (pergi ke kedai sushi baru bersama teman).",
      },
    ],
  },
  {
    text: "明日の天気は曇りでしょう。午後から雨が降る可能性があります。外出するときは傘を持って行ったほうがいいです。",
    questions: [
      {
        text: "明日の天気はどうなりますか？",
        options: ["晴れ", "雨", "曇り", "雪"],
        correct: 2,
        explanation:
          "Teks menyebutkan '明日の天気は曇りでしょう' (cuaca besok kemungkinan mendung).",
      },
      {
        text: "何を持って行ったほうがいいですか？",
        options: ["帽子", "傘", "カバン", "コート"],
        correct: 1,
        explanation:
          "Teks menyebutkan '傘を持って行ったほうがいいです' (sebaiknya membawa payung).",
      },
    ],
  },
  {
    text: "来週、大阪へ出張に行きます。新幹線で行きます。京都にも寄る予定です。お土産にたい焼きを買って帰ります。",
    questions: [
      {
        text: "この人はどこへ出張に行きますか？",
        options: ["東京", "京都", "大阪", "名古屋"],
        correct: 2,
        explanation:
          "Teks menyebutkan '来週、大阪へ出張に行きます' (minggu depan pergi dinas ke Osaka).",
      },
      {
        text: "何で行きますか？",
        options: ["飛行機", "バス", "新幹線", "車"],
        correct: 2,
        explanation:
          "Teks menyebutkan '新幹線で行きます' (pergi naik shinkansen).",
      },
    ],
  },
  {
    text: "私の趣味は写真を撮ることです。特に自然の風景が好きです。週末はよく公園や山に行って写真を撮ります。",
    questions: [
      {
        text: "この人の趣味は何ですか？",
        options: [
          "絵を描くこと",
          "写真を撮ること",
          "音楽を聞くこと",
          "本を読むこと",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '私の趣味は写真を撮ることです' (hobi saya adalah memotret).",
      },
      {
        text: "どこで写真を撮りますか？",
        options: ["街中", "公園や山", "海", "家の周り"],
        correct: 1,
        explanation:
          "Teks menyebutkan '週末はよく公園や山に行って写真を撮ります' (akhir pekan sering pergi ke taman atau gunung untuk memotret).",
      },
    ],
  },
  {
    text: "この店は毎日午前10時に開店します。ただし、日曜日は午前11時からです。定休日は水曜日です。",
    questions: [
      {
        text: "この店は平日何時に開きますか？",
        options: ["9時", "10時", "11時", "12時"],
        correct: 1,
        explanation:
          "Teks menyebutkan '毎日午前10時に開店します' (buka setiap hari jam 10 pagi).",
      },
      {
        text: "定休日はいつですか？",
        options: ["月曜日", "火曜日", "水曜日", "木曜日"],
        correct: 2,
        explanation:
          "Teks menyebutkan '定休日は水曜日です' (hari libur toko adalah hari Rabu).",
      },
    ],
  },
  {
    text: "健康のために、毎日30分歩くようにしています。エレベーターを使わずに、階段を使うようにしています。",
    questions: [
      {
        text: "この人は毎日どのくらい歩いていますか？",
        options: ["15分", "30分", "45分", "60分"],
        correct: 1,
        explanation:
          "Teks menyebutkan '毎日30分歩くようにしています' (berusaha berjalan 30 menit setiap hari).",
      },
      {
        text: "何を使わないようにしていますか？",
        options: ["階段", "エレベーター", "エスカレーター", "自転車"],
        correct: 1,
        explanation:
          "Teks menyebutkan 'エレベーターを使わずに、階段を使うようにしています' (berusaha memakai tangga, tidak memakai lift).",
      },
    ],
  },
  {
    text: "日本語の勉強は毎日続けることが大切です。1日30分でもいいので、毎日勉強する習慣をつけましょう。",
    questions: [
      {
        text: "何が大切だと言っていますか？",
        options: [
          "たくさん勉強すること",
          "毎日続けること",
          "難しい本を読むこと",
          "先生に聞くこと",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '日本語の勉強は毎日続けることが大切です' (belajar bahasa Jepang penting dilakukan terus setiap hari).",
      },
      {
        text: "1日どのくらい勉強すればいいですか？",
        options: ["10分", "30分", "1時間", "2時間"],
        correct: 1,
        explanation:
          "Teks menyebutkan '1日30分でもいいので' (cukup 30 menit sehari saja).",
      },
    ],
  },
  {
    text: "富士山は日本の象徴です。高さは3776メートルあります。夏の間だけ登山ができます。多くの観光客が訪れます。",
    questions: [
      {
        text: "富士山の高さはどのくらいですか？",
        options: [
          "2776メートル",
          "3776メートル",
          "4776メートル",
          "5776メートル",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '高さは3776メートルあります' (tingginya 3776 meter).",
      },
      {
        text: "いつ登山ができますか？",
        options: ["春", "夏", "秋", "冬"],
        correct: 1,
        explanation:
          "Teks menyebutkan '夏の間だけ登山ができます' (pendakian hanya bisa dilakukan selama musim panas).",
      },
    ],
  },
];

// ==================== STORAGE ====================
let progress = JSON.parse(localStorage.getItem("n3_progress")) || {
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
    .getElementById("vocab-search")
    ?.value.toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(
      (v) =>
        v.jp.includes(searchTerm) ||
        v.reading.includes(searchTerm) ||
        v.meaning.toLowerCase().includes(searchTerm),
    );
  }

  const container = document.getElementById("vocab-list");
  if (!container) return;
  container.innerHTML = filtered
    .map(
      (v) => `
    <div class="vocab-card ${progress.learnedVocab.includes(v.jp) ? "learned" : ""}">
      <div class="vocab-jp">${v.jp}</div>
      <div class="vocab-reading">${v.reading}</div>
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

  localStorage.setItem("n3_progress", JSON.stringify(progress));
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
  localStorage.setItem("n3_progress", JSON.stringify(progress));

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
    .getElementById("vocab-search")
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
