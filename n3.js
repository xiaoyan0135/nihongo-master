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
    examples: ["営業 - Penjualan", "経営 - Manajemen"],
  },
  {
    char: "益",
    on: "エキ",
    kun: "",
    meaning: "Manfaat",
    examples: ["利益 - Keuntungan", "有益 - Bermanfaat"],
  },
  {
    char: "損",
    on: "ソン",
    kun: "そこ",
    meaning: "Rugi",
    examples: ["損失 - Kerugian", "損する - Rugi"],
  },
  {
    char: "得",
    on: "トク",
    kun: "え",
    meaning: "Untung",
    examples: ["得する - Untung", "獲得 - Memperoleh"],
  },
  {
    char: "費",
    on: "ヒ",
    kun: "つい",
    meaning: "Biaya",
    examples: ["費用 - Biaya", "消費 - Konsumsi"],
  },
  {
    char: "消",
    on: "ショウ",
    kun: "き",
    meaning: "Menghapus",
    examples: ["消費 - Konsumsi", "消す - Memadamkan"],
  },
  {
    char: "経",
    on: "ケイ",
    kun: "へ",
    meaning: "Melewati",
    examples: ["経済 - Ekonomi", "経験 - Pengalaman"],
  },
  {
    char: "験",
    on: "ケン",
    kun: "",
    meaning: "Ujian",
    examples: ["経験 - Pengalaman", "試験 - Ujian"],
  },
  {
    char: "試",
    on: "シ",
    kun: "こころ",
    meaning: "Mencoba",
    examples: ["試験 - Ujian", "試す - Mencoba"],
  },
  {
    char: "接",
    on: "セツ",
    kun: "つ",
    meaning: "Berhubungan",
    examples: ["接続 - Koneksi", "面接 - Wawancara"],
  },
  {
    char: "続",
    on: "ゾク",
    kun: "つづ",
    meaning: "Melanjutkan",
    examples: ["続く - Berlanjut", "接続 - Koneksi"],
  },
  {
    char: "連",
    on: "レン",
    kun: "つ",
    meaning: "Membawa",
    examples: ["連絡 - Kontak", "連れる - Membawa"],
  },
  {
    char: "構",
    on: "コウ",
    kun: "かま",
    meaning: "Membangun",
    examples: ["構造 - Struktur", "構う - Peduli"],
  },
  {
    char: "造",
    on: "ゾウ",
    kun: "つく",
    meaning: "Membangun",
    examples: ["構造 - Struktur", "製造 - Manufaktur"],
  },
  {
    char: "制",
    on: "セイ",
    kun: "",
    meaning: "Sistem",
    examples: ["制度 - Sistem", "制限 - Batasan"],
  },
  {
    char: "度",
    on: "ド",
    kun: "たび",
    meaning: "Derajat",
    examples: ["制度 - Sistem", "毎度 - Setiap kali"],
  },
  {
    char: "限",
    on: "ゲン",
    kun: "かぎ",
    meaning: "Batasan",
    examples: ["制限 - Batasan", "限る - Terbatas"],
  },
  {
    char: "際",
    on: "サイ",
    kun: "きわ",
    meaning: "Saat",
    examples: ["国際 - Internasional", "際に - Pada saat"],
  },
  {
    char: "域",
    on: "イキ",
    kun: "",
    meaning: "Wilayah",
    examples: ["地域 - Daerah", "水域 - Wilayah air"],
  },
  {
    char: "革",
    on: "カク",
    kun: "かわ",
    meaning: "Reformasi",
    examples: ["革命 - Revolusi", "改革 - Reformasi"],
  },
  {
    char: "命",
    on: "メイ",
    kun: "いのち",
    meaning: "Kehidupan",
    examples: ["命令 - Perintah", "生命 - Kehidupan"],
  },
  {
    char: "条",
    on: "ジョウ",
    kun: "",
    meaning: "Pasal",
    examples: ["条件 - Syarat", "条例 - Peraturan"],
  },
  {
    char: "件",
    on: "ケン",
    kun: "くだん",
    meaning: "Perkara",
    examples: ["条件 - Syarat", "事件 - Insiden"],
  },
  {
    char: "務",
    on: "ム",
    kun: "つと",
    meaning: "Tugas",
    examples: ["任務 - Tugas", "務める - Bekerja"],
  },
  {
    char: "労",
    on: "ロウ",
    kun: "いた",
    meaning: "Kerja keras",
    examples: ["労働 - Buruh", "苦労 - Kesulitan"],
  },
  {
    char: "働",
    on: "ドウ",
    kun: "はたら",
    meaning: "Bekerja",
    examples: ["労働 - Buruh", "働く - Bekerja"],
  },
  {
    char: "動",
    on: "ドウ",
    kun: "うご",
    meaning: "Bergerak",
    examples: ["自動 - Otomatis", "動く - Bergerak"],
  },
  {
    char: "変",
    on: "ヘン",
    kun: "か",
    meaning: "Berubah",
    examples: ["変化 - Perubahan", "変わる - Berubah"],
  },
  {
    char: "化",
    on: "カ",
    kun: "ば",
    meaning: "Berubah",
    examples: ["変化 - Perubahan", "文化 - Budaya"],
  },
  {
    char: "品",
    on: "ヒン",
    kun: "しな",
    meaning: "Barang",
    examples: ["商品 - Produk", "品質 - Kualitas"],
  },
  {
    char: "質",
    on: "シツ",
    kun: "",
    meaning: "Kualitas",
    examples: ["品質 - Kualitas", "質素 - Sederhana"],
  },
  {
    char: "素",
    on: "ソ",
    kun: "もと",
    meaning: "Unsur",
    examples: ["素晴らしい - Hebat", "要素 - Elemen"],
  },
  {
    char: "要",
    on: "ヨウ",
    kun: "い",
    meaning: "Penting",
    examples: ["必要 - Perlu", "要素 - Elemen"],
  },
  {
    char: "必",
    on: "ヒツ",
    kun: "かなら",
    meaning: "Pasti",
    examples: ["必要 - Perlu", "必ず - Pasti"],
  },
  {
    char: "貿",
    on: "ボウ",
    kun: "",
    meaning: "Perdagangan",
    examples: ["貿易 - Perdagangan"],
  },
  {
    char: "販",
    on: "ハン",
    kun: "",
    meaning: "Menjual",
    examples: ["販売 - Penjualan"],
  },
  {
    char: "売",
    on: "バイ",
    kun: "う",
    meaning: "Menjual",
    examples: ["販売 - Penjualan", "売る - Menjual"],
  },
  {
    char: "買",
    on: "バイ",
    kun: "か",
    meaning: "Membeli",
    examples: ["買う - Membeli", "購買 - Pembelian"],
  },
  {
    char: "店",
    on: "テン",
    kun: "みせ",
    meaning: "Toko",
    examples: ["店 - Toko", "店員 - Karyawan"],
  },
  {
    char: "員",
    on: "イン",
    kun: "",
    meaning: "Anggota",
    examples: ["店員 - Karyawan", "社員 - Karyawan"],
  },
  {
    char: "職",
    on: "ショク",
    kun: "",
    meaning: "Pekerjaan",
    examples: ["職業 - Profesi", "職場 - Tempat kerja"],
  },
  {
    char: "業",
    on: "ギョウ",
    kun: "わざ",
    meaning: "Industri",
    examples: ["職業 - Profesi", "産業 - Industri"],
  },
  {
    char: "産",
    on: "サン",
    kun: "う",
    meaning: "Produksi",
    examples: ["産業 - Industri", "生産 - Produksi"],
  },
  {
    char: "生",
    on: "セイ",
    kun: "い",
    meaning: "Hidup",
    examples: ["生産 - Produksi", "生活 - Kehidupan"],
  },
  {
    char: "活",
    on: "カツ",
    kun: "い",
    meaning: "Aktif",
    examples: ["生活 - Kehidupan", "活動 - Aktivitas"],
  },
  {
    char: "情",
    on: "ジョウ",
    kun: "なさ",
    meaning: "Informasi",
    examples: ["情報 - Informasi", "感情 - Perasaan"],
  },
  {
    char: "報",
    on: "ホウ",
    kun: "しら",
    meaning: "Laporan",
    examples: ["情報 - Informasi", "報告 - Laporan"],
  },
  {
    char: "広",
    on: "コウ",
    kun: "ひろ",
    meaning: "Luas",
    examples: ["広告 - Iklan", "広い - Luas"],
  },
  {
    char: "伝",
    on: "デン",
    kun: "つた",
    meaning: "Menyampaikan",
    examples: ["伝える - Menyampaikan", "伝統 - Tradisi"],
  },
  {
    char: "統",
    on: "トウ",
    kun: "す",
    meaning: "Memerintah",
    examples: ["伝統 - Tradisi", "統合 - Integrasi"],
  },
  {
    char: "合",
    on: "ゴウ",
    kun: "あ",
    meaning: "Bertemu",
    examples: ["統合 - Integrasi", "都合 - Kemudahan"],
  },
  {
    char: "都",
    on: "ト",
    kun: "みやこ",
    meaning: "Ibukota",
    examples: ["都合 - Kemudahan", "都市 - Kota"],
  },
  {
    char: "市",
    on: "シ",
    kun: "いち",
    meaning: "Kota",
    examples: ["都市 - Kota", "市場 - Pasar"],
  },
  {
    char: "場",
    on: "ジョウ",
    kun: "ば",
    meaning: "Tempat",
    examples: ["市場 - Pasar", "場所 - Tempat"],
  },
  {
    char: "民",
    on: "ミン",
    kun: "たみ",
    meaning: "Rakyat",
    examples: ["国民 - Warga", "民主 - Demokrasi"],
  },
  {
    char: "主",
    on: "シュ",
    kun: "ぬし",
    meaning: "Utama",
    examples: ["民主 - Demokrasi", "主人 - Tuan rumah"],
  },
  {
    char: "共",
    on: "キョウ",
    kun: "とも",
    meaning: "Bersama",
    examples: ["共通 - Umum", "共同 - Bersama"],
  },
  {
    char: "通",
    on: "ツウ",
    kun: "とお",
    meaning: "Melalui",
    examples: ["共通 - Umum", "通る - Melewati"],
  },
  {
    char: "同",
    on: "ドウ",
    kun: "おな",
    meaning: "Sama",
    examples: ["共通 - Umum", "同じ - Sama"],
  },
  {
    char: "異",
    on: "イ",
    kun: "こと",
    meaning: "Berbeda",
    examples: ["異なる - Berbeda", "異常 - Tidak normal"],
  },
  {
    char: "常",
    on: "ジョウ",
    kun: "つね",
    meaning: "Biasa",
    examples: ["異常 - Tidak normal", "日常 - Sehari-hari"],
  },
  {
    char: "環",
    on: "カン",
    kun: "",
    meaning: "Lingkaran",
    examples: ["環境 - Lingkungan", "循環 - Sirkulasi"],
  },
  {
    char: "境",
    on: "キョウ",
    kun: "さかい",
    meaning: "Batas",
    examples: ["環境 - Lingkungan", "境界 - Batas"],
  },
  {
    char: "害",
    on: "ガイ",
    kun: "",
    meaning: "Bahaya",
    examples: ["被害 - Kerusakan", "災害 - Bencana"],
  },
  {
    char: "優",
    on: "ユウ",
    kun: "やさ",
    meaning: "Baik hati",
    examples: ["優しい - Baik hati", "優秀 - Unggul"],
  },
  {
    char: "良",
    on: "リョウ",
    kun: "よ",
    meaning: "Baik",
    examples: ["良い - Baik", "良心 - Hati nurani"],
  },
  {
    char: "心",
    on: "シン",
    kun: "こころ",
    meaning: "Hati",
    examples: ["良心 - Hati nurani", "心配 - Khawatir"],
  },
  {
    char: "悪",
    on: "アク",
    kun: "わる",
    meaning: "Buruk",
    examples: ["悪い - Buruk", "悪魔 - Iblis"],
  },
  {
    char: "力",
    on: "リョク",
    kun: "ちから",
    meaning: "Kekuatan",
    examples: ["努力 - Usaha", "能力 - Kemampuan"],
  },
  {
    char: "努",
    on: "ド",
    kun: "つと",
    meaning: "Berusaha",
    examples: ["努力 - Usaha", "努める - Berusaha"],
  },
  {
    char: "病",
    on: "ビョウ",
    kun: "やまい",
    meaning: "Sakit",
    examples: ["病気 - Penyakit", "病院 - Rumah sakit"],
  },
  {
    char: "薬",
    on: "ヤク",
    kun: "くすり",
    meaning: "Obat",
    examples: ["薬 - Obat", "薬局 - Apotek"],
  },
  {
    char: "便",
    on: "ベン",
    kun: "たよ",
    meaning: "Kemudahan",
    examples: ["便利 - Praktis", "郵便 - Pos"],
  },
  {
    char: "利",
    on: "リ",
    kun: "き",
    meaning: "Keuntungan",
    examples: ["便利 - Praktis", "利用 - Penggunaan"],
  },
  {
    char: "用",
    on: "ヨウ",
    kun: "もち",
    meaning: "Menggunakan",
    examples: ["利用 - Penggunaan", "用事 - Urusan"],
  },
  {
    char: "別",
    on: "ベツ",
    kun: "わか",
    meaning: "Terpisah",
    examples: ["特別 - Istimewa", "別れる - Berpisah"],
  },
  {
    char: "特",
    on: "トク",
    kun: "",
    meaning: "Istimewa",
    examples: ["特別 - Istimewa", "特徴 - Karakteristik"],
  },
  {
    char: "表",
    on: "ヒョウ",
    kun: "あらわ",
    meaning: "Menunjukkan",
    examples: ["表現 - Ekspresi", "表 - Tabel"],
  },
  {
    char: "現",
    on: "ゲン",
    kun: "あらわ",
    meaning: "Muncul",
    examples: ["表現 - Ekspresi", "現在 - Sekarang"],
  },
  {
    char: "在",
    on: "ザイ",
    kun: "あ",
    meaning: "Ada",
    examples: ["現在 - Sekarang", "存在 - Eksistensi"],
  },
  {
    char: "存",
    on: "ソン",
    kun: "そん",
    meaning: "Ada",
    examples: ["存在 - Eksistensi", "保存 - Menyimpan"],
  },
  {
    char: "保",
    on: "ホ",
    kun: "たも",
    meaning: "Menjaga",
    examples: ["保存 - Menyimpan", "保証 - Jaminan"],
  },
  {
    char: "証",
    on: "ショウ",
    kun: "あかし",
    meaning: "Bukti",
    examples: ["保証 - Jaminan", "証明 - Bukti"],
  },
  {
    char: "明",
    on: "メイ",
    kun: "あ",
    meaning: "Terang",
    examples: ["証明 - Bukti", "明日 - Besok"],
  },
  {
    char: "確",
    on: "カク",
    kun: "たし",
    meaning: "Pasti",
    examples: ["確か - Pasti", "確認 - Konfirmasi"],
  },
  {
    char: "認",
    on: "ニン",
    kun: "みと",
    meaning: "Mengakui",
    examples: ["確認 - Konfirmasi", "認める - Mengakui"],
  },

  // Kanji Tambahan N3
  {
    char: "忘",
    on: "ボウ",
    kun: "わす",
    meaning: "Lupa",
    examples: ["忘れる - Lupa", "忘れ物 - Barang ketinggalan"],
  },
  {
    char: "貸",
    on: "タイ",
    kun: "か",
    meaning: "Meminjamkan",
    examples: ["貸す - Meminjamkan", "貸し出し - Peminjaman"],
  },
  {
    char: "借",
    on: "シャク",
    kun: "か",
    meaning: "Meminjam",
    examples: ["借りる - Meminjam", "借金 - Utang"],
  },
  {
    char: "払",
    on: "フツ",
    kun: "はら",
    meaning: "Membayar",
    examples: ["払う - Membayar", "支払い - Pembayaran"],
  },
  {
    char: "支",
    on: "シ",
    kun: "ささ",
    meaning: "Mendukung",
    examples: ["支払い - Pembayaran", "支持 - Dukungan"],
  },
  {
    char: "返",
    on: "ヘン",
    kun: "かえ",
    meaning: "Mengembalikan",
    examples: ["返す - Mengembalikan", "返事 - Balasan"],
  },
  {
    char: "送",
    on: "ソウ",
    kun: "おく",
    meaning: "Mengirim",
    examples: ["送る - Mengirim", "送別 - Perpisahan"],
  },
  {
    char: "受",
    on: "ジュ",
    kun: "う",
    meaning: "Menerima",
    examples: ["受ける - Menerima", "受付 - Resepsionis"],
  },
  {
    char: "集",
    on: "シュウ",
    kun: "あつ",
    meaning: "Berkumpul",
    examples: ["集める - Mengumpulkan", "集合 - Kumpul"],
  },
  {
    char: "配",
    on: "ハイ",
    kun: "くば",
    meaning: "Mendistribusikan",
    examples: ["配る - Membagi", "心配 - Khawatir"],
  },
  {
    char: "届",
    on: "トドク",
    kun: "とど",
    meaning: "Sampai / Menyampaikan",
    examples: ["届く - Sampai", "届ける - Mengantarkan"],
  },
  {
    char: "選",
    on: "セン",
    kun: "えら",
    meaning: "Memilih",
    examples: ["選ぶ - Memilih", "選択 - Pilihan"],
  },
  {
    char: "決",
    on: "ケツ",
    kun: "き",
    meaning: "Memutuskan",
    examples: ["決める - Memutuskan", "解決 - Penyelesaian"],
  },
  {
    char: "解",
    on: "カイ",
    kun: "と",
    meaning: "Memahami / Memecahkan",
    examples: ["解決 - Penyelesaian", "理解 - Pemahaman"],
  },
  {
    char: "理",
    on: "リ",
    kun: "",
    meaning: "Alasan / Prinsip",
    examples: ["理解 - Pemahaman", "理由 - Alasan"],
  },
  {
    char: "答",
    on: "トウ",
    kun: "こた",
    meaning: "Menjawab",
    examples: ["答える - Menjawab", "回答 - Jawaban"],
  },
  {
    char: "問",
    on: "モン",
    kun: "と",
    meaning: "Bertanya",
    examples: ["問題 - Masalah", "質問 - Pertanyaan"],
  },
  {
    char: "願",
    on: "ガン",
    kun: "ねが",
    meaning: "Berharap / Memohon",
    examples: ["願う - Berharap", "お願い - Permintaan"],
  },
  {
    char: "頑",
    on: "ガン",
    kun: "",
    meaning: "Keras kepala / Gigih",
    examples: ["頑張る - Berusaha keras", "頑固 - Keras kepala"],
  },
  {
    char: "張",
    on: "チョウ",
    kun: "は",
    meaning: "Merentangkan",
    examples: ["頑張る - Berusaha keras", "主張 - Pernyataan"],
  },
  {
    char: "負",
    on: "フ",
    kun: "ま",
    meaning: "Kalah / Menanggung",
    examples: ["負ける - Kalah", "負担 - Beban"],
  },
  {
    char: "勝",
    on: "ショウ",
    kun: "か",
    meaning: "Menang",
    examples: ["勝つ - Menang", "勝利 - Kemenangan"],
  },
  {
    char: "争",
    on: "ソウ",
    kun: "あらそ",
    meaning: "Bersaing / Bertengkar",
    examples: ["争う - Bersaing", "競争 - Kompetisi"],
  },
  {
    char: "競",
    on: "キョウ",
    kun: "きそ",
    meaning: "Bersaing",
    examples: ["競争 - Kompetisi", "競技 - Perlombaan"],
  },
  {
    char: "約",
    on: "ヤク",
    kun: "",
    meaning: "Janji / Kira-kira",
    examples: ["約束 - Janji", "約 - Kira-kira"],
  },
  {
    char: "束",
    on: "ソク",
    kun: "たば",
    meaning: "Ikatan / Janji",
    examples: ["約束 - Janji", "束ねる - Mengikat"],
  },
  {
    char: "念",
    on: "ネン",
    kun: "",
    meaning: "Pikiran / Perasaan",
    examples: ["記念 - Peringatan", "残念 - Sayang sekali"],
  },
  {
    char: "感",
    on: "カン",
    kun: "",
    meaning: "Perasaan",
    examples: ["感じる - Merasakan", "感謝 - Terima kasih"],
  },
  {
    char: "謝",
    on: "シャ",
    kun: "あやま",
    meaning: "Meminta maaf",
    examples: ["謝る - Meminta maaf", "感謝 - Terima kasih"],
  },
  {
    char: "笑",
    on: "ショウ",
    kun: "わら",
    meaning: "Tertawa",
    examples: ["笑う - Tertawa", "笑顔 - Wajah tersenyum"],
  },
  {
    char: "泣",
    on: "キュウ",
    kun: "な",
    meaning: "Menangis",
    examples: ["泣く - Menangis", "泣き声 - Suara tangisan"],
  },
  {
    char: "怒",
    on: "ド",
    kun: "おこ",
    meaning: "Marah",
    examples: ["怒る - Marah", "怒り - Kemarahan"],
  },
  {
    char: "喜",
    on: "キ",
    kun: "よろこ",
    meaning: "Gembira",
    examples: ["喜ぶ - Bergembira", "喜び - Kegembiraan"],
  },
  {
    char: "苦",
    on: "ク",
    kun: "くる",
    meaning: "Menderita / Pahit",
    examples: ["苦労 - Kesulitan", "苦しい - Menderita"],
  },
  {
    char: "楽",
    on: "ラク",
    kun: "たの",
    meaning: "Menyenangkan / Mudah",
    examples: ["楽しい - Menyenangkan", "楽 - Nyaman"],
  },
  {
    char: "静",
    on: "セイ",
    kun: "しず",
    meaning: "Sunyi / Tenang",
    examples: ["静か - Sunyi", "静止 - Diam"],
  },
  {
    char: "深",
    on: "シン",
    kun: "ふか",
    meaning: "Dalam / Mendalam",
    examples: ["深い - Dalam", "深夜 - Tengah malam"],
  },
  {
    char: "広",
    on: "コウ",
    kun: "ひろ",
    meaning: "Luas",
    examples: ["広い - Luas", "広がる - Meluas"],
  },
  {
    char: "細",
    on: "サイ",
    kun: "ほそ",
    meaning: "Tipis / Rinci",
    examples: ["細い - Tipis", "詳細 - Rincian"],
  },
  {
    char: "重",
    on: "ジュウ",
    kun: "おも",
    meaning: "Berat / Penting",
    examples: ["重い - Berat", "重要 - Penting"],
  },
  {
    char: "軽",
    on: "ケイ",
    kun: "かる",
    meaning: "Ringan",
    examples: ["軽い - Ringan", "軽減 - Pengurangan"],
  },
  {
    char: "速",
    on: "ソク",
    kun: "はや",
    meaning: "Cepat",
    examples: ["速い - Cepat", "速度 - Kecepatan"],
  },
  {
    char: "遅",
    on: "チ",
    kun: "おそ",
    meaning: "Lambat / Terlambat",
    examples: ["遅い - Lambat", "遅刻 - Terlambat"],
  },
];

// ==================== BUNPOU N3 ====================
const GRAMMAR_DATA = [
  {
    pattern: "〜ば",
    meaning: "Jika ~ (kondisi umum)",
    example: "時間があれば、行きます。",
    trans: "Jika ada waktu, saya akan pergi.",
  },
  {
    pattern: "〜たら",
    meaning: "Kalau ~ / Setelah ~",
    example: "雨が降ったら、中止します。",
    trans: "Kalau hujan, akan dibatalkan.",
  },
  {
    pattern: "〜と",
    meaning: "Kalau ~ (pasti)",
    example: "春になると、花が咲く。",
    trans: "Kalau musim semi tiba, bunga mekar.",
  },
  {
    pattern: "〜なら",
    meaning: "Kalau memang ~",
    example: "行くなら、早く行こう。",
    trans: "Kalau mau pergi, ayo cepat.",
  },
  {
    pattern: "〜によって",
    meaning: "Tergantung pada ~",
    example: "人によって考え方が違う。",
    trans: "Cara berpikir berbeda tergantung orang.",
  },
  {
    pattern: "〜に従って",
    meaning: "Seiring dengan ~",
    example: "指示に従って行動する。",
    trans: "Bertindak sesuai instruksi.",
  },
  {
    pattern: "〜につれて",
    meaning: "Seiring dengan ~",
    example: "暑くなるにつれて、アイスが売れる。",
    trans: "Seiring cuaca panas, es krim laku.",
  },
  {
    pattern: "〜かもしれない",
    meaning: "Mungkin ~",
    example: "明日は雨かもしれない。",
    trans: "Mungkin besok hujan.",
  },
  {
    pattern: "〜に違いない",
    meaning: "Pasti ~",
    example: "彼は犯人に違いない。",
    trans: "Dia pasti pelakunya.",
  },
  {
    pattern: "〜はずだ",
    meaning: "Seharusnya ~",
    example: "彼はもう着いているはずだ。",
    trans: "Seharusnya dia sudah sampai.",
  },
  {
    pattern: "〜はずがない",
    meaning: "Tidak mungkin ~",
    example: "そんなことがあるはずがない。",
    trans: "Tidak mungkin hal itu terjadi.",
  },
  {
    pattern: "〜わけだ",
    meaning: "Sudah pasti ~",
    example: "10時間も寝たから、眠いわけだ。",
    trans: "Karena tidur 10 jam, pasti mengantuk.",
  },
  {
    pattern: "〜わけではない",
    meaning: "Bukan berarti ~",
    example: "勉強すればいいというわけではない。",
    trans: "Bukan berarti belajar saja cukup.",
  },
  {
    pattern: "〜なければならない",
    meaning: "Harus ~",
    example: "明日までに終わらせなければならない。",
    trans: "Harus selesai sebelum besok.",
  },
  {
    pattern: "〜なくてもいい",
    meaning: "Tidak perlu ~",
    example: "来なくてもいいです。",
    trans: "Tidak perlu datang.",
  },
  {
    pattern: "〜てはいけない",
    meaning: "Tidak boleh ~",
    example: "ここでタバコを吸ってはいけない。",
    trans: "Tidak boleh merokok di sini.",
  },
  {
    pattern: "〜てもいい",
    meaning: "Boleh ~",
    example: "写真を撮ってもいいですか。",
    trans: "Bolehkah mengambil foto?",
  },
  {
    pattern: "〜べきだ",
    meaning: "Seharusnya ~",
    example: "約束は守るべきだ。",
    trans: "Seharusnya menepati janji.",
  },
  {
    pattern: "〜ために",
    meaning: "Untuk ~ (tujuan)",
    example: "健康のために運動する。",
    trans: "Olahraga untuk kesehatan.",
  },
  {
    pattern: "〜ように",
    meaning: "Agar / Supaya ~",
    example: "遅れないように早く行く。",
    trans: "Pergi cepat agar tidak terlambat.",
  },
  {
    pattern: "〜のに",
    meaning: "Meskipun ~",
    example: "練習したのに、負けた。",
    trans: "Padahal sudah latihan, tapi kalah.",
  },
  {
    pattern: "〜おかげで",
    meaning: "Berkat ~",
    example: "友達のおかげで合格した。",
    trans: "Berkat teman, saya lulus.",
  },
  {
    pattern: "〜せいで",
    meaning: "Akibat ~",
    example: "雨のせいで試合が中止になった。",
    trans: "Pertandingan dibatalkan karena hujan.",
  },
  {
    pattern: "〜からには",
    meaning: "Karena sudah ~",
    example: "やるからには、最後までやる。",
    trans: "Karena sudah melakukannya, lakukan sampai akhir.",
  },
  {
    pattern: "〜より",
    meaning: "Daripada ~",
    example: "電車はバスより速い。",
    trans: "Kereta lebih cepat dari bus.",
  },
  {
    pattern: "〜ほど〜ない",
    meaning: "Tidak se-~",
    example: "今日は昨日ほど寒くない。",
    trans: "Hari ini tidak sedingin kemarin.",
  },
  {
    pattern: "〜だけ",
    meaning: "Hanya ~",
    example: "一つだけください。",
    trans: "Berikan satu saja.",
  },
  {
    pattern: "〜しか〜ない",
    meaning: "Hanya ~ (sedikit)",
    example: "百円しか持っていない。",
    trans: "Hanya punya 100 yen.",
  },
  {
    pattern: "〜さえ",
    meaning: "Bahkan ~",
    example: "子供でさえできる。",
    trans: "Bahkan anak kecil bisa.",
  },
  {
    pattern: "〜ばかり",
    meaning: "Hanya / Terus-menerus",
    example: "ゲームばかりしている。",
    trans: "Terus-terusan main game.",
  },
  {
    pattern: "〜たばかり",
    meaning: "Baru saja ~",
    example: "食べたばかりです。",
    trans: "Baru saja makan.",
  },
  {
    pattern: "〜たびに",
    meaning: "Setiap kali ~",
    example: "旅行するたびに、お土産を買う。",
    trans: "Setiap kali bepergian, membeli oleh-oleh.",
  },
  {
    pattern: "〜うちに",
    meaning: "Sementara ~",
    example: "若いうちに勉強しなさい。",
    trans: "Belajarlah selagi muda.",
  },
  {
    pattern: "〜ということだ",
    meaning: "Konon ~",
    example: "彼は来年結婚するということだ。",
    trans: "Konon dia akan menikah tahun depan.",
  },
  {
    pattern: "〜とは限らない",
    meaning: "Belum tentu ~",
    example: "高いものが必ずしも良いとは限らない。",
    trans: "Barang mahal belum tentu bagus.",
  },
  {
    pattern: "〜がちだ",
    meaning: "Cenderung ~",
    example: "冬は風邪を引きがちだ。",
    trans: "Musim dingin cenderung mudah flu.",
  },
  {
    pattern: "〜やすい",
    meaning: "Mudah untuk ~",
    example: "このペンは書きやすい。",
    trans: "Pena ini mudah digunakan.",
  },
  {
    pattern: "〜にくい",
    meaning: "Sulit untuk ~",
    example: "この問題は答えにくい。",
    trans: "Soal ini sulit dijawab.",
  },
  {
    pattern: "〜っぽい",
    meaning: "Seperti ~",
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
      },
      {
        text: "田中さんは何で会社へ行きますか？",
        options: ["バス", "車", "電車", "歩き"],
        correct: 2,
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
      },
      {
        text: "誰と寿司屋に行きましたか？",
        options: ["家族", "同僚", "友達", "一人で"],
        correct: 2,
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
      },
      {
        text: "何を持って行ったほうがいいですか？",
        options: ["帽子", "傘", "カバン", "コート"],
        correct: 1,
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
      },
      {
        text: "何で行きますか？",
        options: ["飛行機", "バス", "新幹線", "車"],
        correct: 2,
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
      },
      {
        text: "どこで写真を撮りますか？",
        options: ["街中", "公園や山", "海", "家の周り"],
        correct: 1,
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
      },
      {
        text: "定休日はいつですか？",
        options: ["月曜日", "火曜日", "水曜日", "木曜日"],
        correct: 2,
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
      },
      {
        text: "何を使わないようにしていますか？",
        options: ["階段", "エレベーター", "エスカレーター", "自転車"],
        correct: 1,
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
      },
      {
        text: "1日どのくらい勉強すればいいですか？",
        options: ["10分", "30分", "1時間", "2時間"],
        correct: 1,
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
      },
      {
        text: "いつ登山ができますか？",
        options: ["春", "夏", "秋", "冬"],
        correct: 1,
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
      <div class="kanji-examples" style="font-size:0.7rem;color:#888;">${k.examples.join(", ")}</div>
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
      <div style="font-size:0.75rem;color:#888;margin-top:0.3rem;">例: ${g.example} — ${g.trans}</div>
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
  container.innerHTML = READING_DATA.map(
    (reading, i) => `
    <div class="reading-card">
      <div class="reading-text">${reading.text}</div>
      ${reading.questions
        .map(
          (q, j) => `
        <div class="reading-question">
          <p><strong>Soal ${j + 1}:</strong> ${q.text}</p>
          <div class="reading-options">
            ${q.options
              .map(
                (opt, k) =>
                  `<label><input type="radio" name="q${i}_${j}" value="${k}"> ${opt}</label>`,
              )
              .join("")}
          </div>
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
      const selected = document.querySelector(
        `input[name="q${i}_${j}"]:checked`,
      );
      if (selected && parseInt(selected.value) === q.correct) correct++;
    });
  });
  alert(
    `Skor Membaca: ${correct}/${total} (${Math.round((correct / total) * 100)}%)`,
  );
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
