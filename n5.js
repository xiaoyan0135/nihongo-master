/* ========================================
   JLPT N5 - Data Lengkap untuk Lulus Ujian
   ======================================== */

// ==================== DATA ====================

// KOSAKATA N5 (hanya sample 10 kata dulu untuk test)
const VOCAB_DATA = [
  {
    jp: "食べる",
    reading: "たべる",
    meaning: "Makan",
    type: "verb",
    example: "ご飯を食べる。",
    trans: "Makan nasi.",
  },
  {
    jp: "飲む",
    reading: "のむ",
    meaning: "Minum",
    type: "verb",
    example: "水を飲む。",
    trans: "Minum air.",
  },
  {
    jp: "行く",
    reading: "いく",
    meaning: "Pergi",
    type: "verb",
    example: "学校へ行く。",
    trans: "Pergi ke sekolah.",
  },
  {
    jp: "来る",
    reading: "くる",
    meaning: "Datang",
    type: "verb",
    example: "友達が来る。",
    trans: "Teman datang.",
  },
  {
    jp: "帰る",
    reading: "かえる",
    meaning: "Pulang",
    type: "verb",
    example: "家へ帰る。",
    trans: "Pulang ke rumah.",
  },
  {
    jp: "見る",
    reading: "みる",
    meaning: "Melihat",
    type: "verb",
    example: "テレビを見る。",
    trans: "Menonton TV.",
  },
  {
    jp: "聞く",
    reading: "きく",
    meaning: "Mendengar",
    type: "verb",
    example: "音楽を聞く。",
    trans: "Mendengarkan musik.",
  },
  {
    jp: "話す",
    reading: "はなす",
    meaning: "Berbicara",
    type: "verb",
    example: "日本語を話す。",
    trans: "Berbicara Jepang.",
  },
  {
    jp: "読む",
    reading: "よむ",
    meaning: "Membaca",
    type: "verb",
    example: "本を読む。",
    trans: "Membaca buku.",
  },
  {
    jp: "書く",
    reading: "かく",
    meaning: "Menulis",
    type: "verb",
    example: "手紙を書く。",
    trans: "Menulis surat.",
  },
  {
    jp: "買う",
    reading: "かう",
    meaning: "Membeli",
    type: "verb",
    example: "りんごを買う。",
    trans: "Membeli apel.",
  },
  {
    jp: "売る",
    reading: "うる",
    meaning: "Menjual",
    type: "verb",
    example: "果物を売る。",
    trans: "Menjual buah.",
  },
  // Kata Sifat い
  {
    jp: "大きい",
    reading: "おおきい",
    meaning: "Besar",
    type: "adj-i",
    example: "大きい家。",
    trans: "Rumah besar.",
  },
  {
    jp: "小さい",
    reading: "ちいさい",
    meaning: "Kecil",
    type: "adj-i",
    example: "小さい車。",
    trans: "Mobil kecil.",
  },
  {
    jp: "高い",
    reading: "たかい",
    meaning: "Tinggi / Mahal",
    type: "adj-i",
    example: "高いビル。",
    trans: "Gedung tinggi.",
  },
  {
    jp: "安い",
    reading: "やすい",
    meaning: "Murah",
    type: "adj-i",
    example: "安い店。",
    trans: "Toko murah.",
  },
  {
    jp: "美味しい",
    reading: "おいしい",
    meaning: "Enak",
    type: "adj-i",
    example: "美味しいケーキ。",
    trans: "Kue enak.",
  },
  // Kata Sifat な
  {
    jp: "好き",
    reading: "すき",
    meaning: "Suka",
    type: "adj-na",
    example: "音楽が好き。",
    trans: "Suka musik.",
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
    jp: "元気",
    reading: "げんき",
    meaning: "Sehat",
    type: "adj-na",
    example: "元気な子供。",
    trans: "Anak sehat.",
  },
  // Kata Benda
  {
    jp: "私",
    reading: "わたし",
    meaning: "Saya",
    type: "noun",
    example: "私は学生です。",
    trans: "Saya pelajar.",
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
    jp: "日本語",
    reading: "にほんご",
    meaning: "Bahasa Jepang",
    type: "noun",
    example: "日本語を勉強する。",
    trans: "Belajar Jepang.",
  },
  {
    jp: "起きる",
    reading: "おきる",
    meaning: "Bangun tidur",
    type: "verb",
    example: "朝六時に起きる。",
    trans: "Bangun jam enam pagi.",
  },
  {
    jp: "寝る",
    reading: "ねる",
    meaning: "Tidur",
    type: "verb",
    example: "夜十時に寝る。",
    trans: "Tidur jam sepuluh malam.",
  },
  {
    jp: "働く",
    reading: "はたらく",
    meaning: "Bekerja",
    type: "verb",
    example: "会社で働く。",
    trans: "Bekerja di perusahaan.",
  },
  {
    jp: "教える",
    reading: "おしえる",
    meaning: "Mengajar",
    type: "verb",
    example: "学生に教える。",
    trans: "Mengajar siswa.",
  },
  {
    jp: "習う",
    reading: "ならう",
    meaning: "Belajar (dari orang)",
    type: "verb",
    example: "ピアノを習う。",
    trans: "Belajar piano.",
  },
  {
    jp: "待つ",
    reading: "まつ",
    meaning: "Menunggu",
    type: "verb",
    example: "バスを待つ。",
    trans: "Menunggu bus.",
  },
  {
    jp: "使う",
    reading: "つかう",
    meaning: "Memakai",
    type: "verb",
    example: "ペンを使う。",
    trans: "Memakai pulpen.",
  },
  {
    jp: "作る",
    reading: "つくる",
    meaning: "Membuat",
    type: "verb",
    example: "料理を作る。",
    trans: "Membuat masakan.",
  },
  {
    jp: "開ける",
    reading: "あける",
    meaning: "Membuka",
    type: "verb",
    example: "ドアを開ける。",
    trans: "Membuka pintu.",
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
    jp: "切る",
    reading: "きる",
    meaning: "Memotong",
    type: "verb",
    example: "紙を切る。",
    trans: "Memotong kertas.",
  },
  {
    jp: "走る",
    reading: "はしる",
    meaning: "Berlari",
    type: "verb",
    example: "公園を走る。",
    trans: "Berlari di taman.",
  },
  {
    jp: "歩く",
    reading: "あるく",
    meaning: "Berjalan kaki",
    type: "verb",
    example: "道を歩く。",
    trans: "Berjalan di jalan.",
  },
  {
    jp: "泳ぐ",
    reading: "およぐ",
    meaning: "Berenang",
    type: "verb",
    example: "海で泳ぐ。",
    trans: "Berenang di laut.",
  },
  {
    jp: "座る",
    reading: "すわる",
    meaning: "Duduk",
    type: "verb",
    example: "椅子に座る。",
    trans: "Duduk di kursi.",
  },
  {
    jp: "入れる",
    reading: "いれる",
    meaning: "Memasukkan",
    type: "verb",
    example: "砂糖を入れる。",
    trans: "Memasukkan gula.",
  },
  {
    jp: "洗う",
    reading: "あらう",
    meaning: "Mencuci",
    type: "verb",
    example: "手を洗う。",
    trans: "Mencuci tangan.",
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
    jp: "終わる",
    reading: "おわる",
    meaning: "Selesai",
    type: "verb",
    example: "仕事が終わる。",
    trans: "Pekerjaan selesai.",
  },
  {
    jp: "持つ",
    reading: "もつ",
    meaning: "Membawa",
    type: "verb",
    example: "傘を持つ。",
    trans: "Membawa payung.",
  },
  {
    jp: "借りる",
    reading: "かりる",
    meaning: "Meminjam",
    type: "verb",
    example: "本を借りる。",
    trans: "Meminjam buku.",
  },
  {
    jp: "会う",
    reading: "あう",
    meaning: "Bertemu",
    type: "verb",
    example: "友達に会う。",
    trans: "Bertemu teman.",
  },
  {
    jp: "分かる",
    reading: "わかる",
    meaning: "Mengerti",
    type: "verb",
    example: "日本語が分かる。",
    trans: "Mengerti bahasa Jepang.",
  },
  {
    jp: "忘れる",
    reading: "わすれる",
    meaning: "Lupa",
    type: "verb",
    example: "名前を忘れる。",
    trans: "Lupa nama.",
  },
  {
    jp: "手伝う",
    reading: "てつだう",
    meaning: "Membantu",
    type: "verb",
    example: "母を手伝う。",
    trans: "Membantu ibu.",
  },
  {
    jp: "暑い",
    reading: "あつい",
    meaning: "Panas (cuaca)",
    type: "adj-i",
    example: "今日は暑い。",
    trans: "Hari ini panas.",
  },
  {
    jp: "寒い",
    reading: "さむい",
    meaning: "Dingin (cuaca)",
    type: "adj-i",
    example: "冬は寒い。",
    trans: "Musim dingin dingin.",
  },
  {
    jp: "忙しい",
    reading: "いそがしい",
    meaning: "Sibuk",
    type: "adj-i",
    example: "仕事が忙しい。",
    trans: "Pekerjaan sibuk.",
  },
  {
    jp: "楽しい",
    reading: "たのしい",
    meaning: "Menyenangkan",
    type: "adj-i",
    example: "旅行は楽しい。",
    trans: "Liburan menyenangkan.",
  },
  {
    jp: "痛い",
    reading: "いたい",
    meaning: "Sakit",
    type: "adj-i",
    example: "頭が痛い。",
    trans: "Kepala sakit.",
  },
  {
    jp: "難しい",
    reading: "むずかしい",
    meaning: "Sulit",
    type: "adj-i",
    example: "試験が難しい。",
    trans: "Ujian sulit.",
  },
  {
    jp: "易しい",
    reading: "やさしい",
    meaning: "Mudah",
    type: "adj-i",
    example: "問題が易しい。",
    trans: "Soal mudah.",
  },
  {
    jp: "重い",
    reading: "おもい",
    meaning: "Berat",
    type: "adj-i",
    example: "鞄が重い。",
    trans: "Tas berat.",
  },
  {
    jp: "軽い",
    reading: "かるい",
    meaning: "Ringan",
    type: "adj-i",
    example: "荷物が軽い。",
    trans: "Barang ringan.",
  },
  {
    jp: "早い",
    reading: "はやい",
    meaning: "Pagi-pagi / Cepat",
    type: "adj-i",
    example: "朝が早い。",
    trans: "Pagi-pagi sekali.",
  },
  {
    jp: "遅い",
    reading: "おそい",
    meaning: "Terlambat / Lambat",
    type: "adj-i",
    example: "バスが遅い。",
    trans: "Bus terlambat.",
  },
  {
    jp: "近い",
    reading: "ちかい",
    meaning: "Dekat",
    type: "adj-i",
    example: "駅が近い。",
    trans: "Stasiun dekat.",
  },
  {
    jp: "遠い",
    reading: "とおい",
    meaning: "Jauh",
    type: "adj-i",
    example: "学校が遠い。",
    trans: "Sekolah jauh.",
  },
  {
    jp: "古い",
    reading: "ふるい",
    meaning: "Lama (barang)",
    type: "adj-i",
    example: "古い家。",
    trans: "Rumah lama.",
  },
  {
    jp: "暗い",
    reading: "くらい",
    meaning: "Gelap",
    type: "adj-i",
    example: "夜は暗い。",
    trans: "Malam gelap.",
  },
  {
    jp: "上手",
    reading: "じょうず",
    meaning: "Mahir",
    type: "adj-na",
    example: "料理が上手。",
    trans: "Mahir memasak.",
  },
  {
    jp: "下手",
    reading: "へた",
    meaning: "Tidak mahir",
    type: "adj-na",
    example: "歌が下手。",
    trans: "Tidak mahir menyanyi.",
  },
  {
    jp: "便利",
    reading: "べんり",
    meaning: "Praktis",
    type: "adj-na",
    example: "便利な道具。",
    trans: "Alat yang praktis.",
  },
  {
    jp: "簡単",
    reading: "かんたん",
    meaning: "Mudah / Sederhana",
    type: "adj-na",
    example: "簡単な問題。",
    trans: "Soal yang mudah.",
  },
  {
    jp: "大丈夫",
    reading: "だいじょうぶ",
    meaning: "Tidak apa-apa",
    type: "adj-na",
    example: "大丈夫です。",
    trans: "Tidak apa-apa.",
  },
  {
    jp: "大切",
    reading: "たいせつ",
    meaning: "Penting",
    type: "adj-na",
    example: "大切な人。",
    trans: "Orang yang penting.",
  },
  {
    jp: "親切",
    reading: "しんせつ",
    meaning: "Ramah",
    type: "adj-na",
    example: "親切な人。",
    trans: "Orang yang ramah.",
  },
  {
    jp: "有名",
    reading: "ゆうめい",
    meaning: "Terkenal",
    type: "adj-na",
    example: "有名な歌手。",
    trans: "Penyanyi terkenal.",
  },
  {
    jp: "暇",
    reading: "ひま",
    meaning: "Senggang",
    type: "adj-na",
    example: "今日は暇です。",
    trans: "Hari ini senggang.",
  },
  {
    jp: "心配",
    reading: "しんぱい",
    meaning: "Khawatir",
    type: "adj-na",
    example: "心配な顔。",
    trans: "Wajah khawatir.",
  },
  {
    jp: "今日",
    reading: "きょう",
    meaning: "Hari ini",
    type: "noun",
    example: "今日は晴れです。",
    trans: "Hari ini cerah.",
  },
  {
    jp: "明日",
    reading: "あした",
    meaning: "Besok",
    type: "noun",
    example: "明日学校へ行く。",
    trans: "Besok pergi ke sekolah.",
  },
  {
    jp: "昨日",
    reading: "きのう",
    meaning: "Kemarin",
    type: "noun",
    example: "昨日雨でした。",
    trans: "Kemarin hujan.",
  },
  {
    jp: "朝",
    reading: "あさ",
    meaning: "Pagi",
    type: "noun",
    example: "朝ご飯を食べる。",
    trans: "Makan sarapan.",
  },
  {
    jp: "昼",
    reading: "ひる",
    meaning: "Siang",
    type: "noun",
    example: "昼ご飯を食べる。",
    trans: "Makan siang.",
  },
  {
    jp: "夜",
    reading: "よる",
    meaning: "Malam",
    type: "noun",
    example: "夜勉強する。",
    trans: "Belajar malam hari.",
  },
  {
    jp: "兄",
    reading: "あに",
    meaning: "Kakak laki-laki",
    type: "noun",
    example: "兄は会社員です。",
    trans: "Kakak laki-laki saya pegawai.",
  },
  {
    jp: "姉",
    reading: "あね",
    meaning: "Kakak perempuan",
    type: "noun",
    example: "姉は先生です。",
    trans: "Kakak perempuan saya guru.",
  },
  {
    jp: "弟",
    reading: "おとうと",
    meaning: "Adik laki-laki",
    type: "noun",
    example: "弟は学生です。",
    trans: "Adik laki-laki saya siswa.",
  },
  {
    jp: "妹",
    reading: "いもうと",
    meaning: "Adik perempuan",
    type: "noun",
    example: "妹は小さい。",
    trans: "Adik perempuan saya kecil.",
  },
  {
    jp: "駅",
    reading: "えき",
    meaning: "Stasiun",
    type: "noun",
    example: "駅まで歩く。",
    trans: "Berjalan ke stasiun.",
  },
  {
    jp: "病院",
    reading: "びょういん",
    meaning: "Rumah sakit",
    type: "noun",
    example: "病院へ行く。",
    trans: "Pergi ke rumah sakit.",
  },
  {
    jp: "図書館",
    reading: "としょかん",
    meaning: "Perpustakaan",
    type: "noun",
    example: "図書館で本を読む。",
    trans: "Membaca buku di perpustakaan.",
  },
  {
    jp: "公園",
    reading: "こうえん",
    meaning: "Taman",
    type: "noun",
    example: "公園を散歩する。",
    trans: "Jalan-jalan di taman.",
  },
  {
    jp: "電車",
    reading: "でんしゃ",
    meaning: "Kereta listrik",
    type: "noun",
    example: "電車に乗る。",
    trans: "Naik kereta.",
  },
  {
    jp: "飛行機",
    reading: "ひこうき",
    meaning: "Pesawat",
    type: "noun",
    example: "飛行機で行く。",
    trans: "Pergi dengan pesawat.",
  },
  {
    jp: "天気",
    reading: "てんき",
    meaning: "Cuaca",
    type: "noun",
    example: "今日は天気がいい。",
    trans: "Cuaca hari ini bagus.",
  },
  {
    jp: "雨",
    reading: "あめ",
    meaning: "Hujan",
    type: "noun",
    example: "雨が降る。",
    trans: "Hujan turun.",
  },
  {
    jp: "お金",
    reading: "おかね",
    meaning: "Uang",
    type: "noun",
    example: "お金がない。",
    trans: "Tidak ada uang.",
  },
  {
    jp: "時間",
    reading: "じかん",
    meaning: "Waktu",
    type: "noun",
    example: "時間がない。",
    trans: "Tidak ada waktu.",
  },
  // Kata Kerja Tambahan
  {
    jp: "乗る",
    reading: "のる",
    meaning: "Naik (kendaraan)",
    type: "verb",
    example: "電車に乗る。",
    trans: "Naik kereta.",
  },
  {
    jp: "降りる",
    reading: "おりる",
    meaning: "Turun (kendaraan)",
    type: "verb",
    example: "バスを降りる。",
    trans: "Turun dari bus.",
  },
  {
    jp: "入る",
    reading: "はいる",
    meaning: "Masuk",
    type: "verb",
    example: "部屋に入る。",
    trans: "Masuk ke kamar.",
  },
  {
    jp: "出る",
    reading: "でる",
    meaning: "Keluar",
    type: "verb",
    example: "家を出る。",
    trans: "Keluar dari rumah.",
  },
  {
    jp: "立つ",
    reading: "たつ",
    meaning: "Berdiri",
    type: "verb",
    example: "席を立つ。",
    trans: "Berdiri dari kursi.",
  },
  {
    jp: "休む",
    reading: "やすむ",
    meaning: "Beristirahat",
    type: "verb",
    example: "今日は休む。",
    trans: "Hari ini istirahat.",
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
    jp: "飲む",
    reading: "のむ",
    meaning: "Minum",
    type: "verb",
    example: "お茶を飲む。",
    trans: "Minum teh.",
  },
  {
    jp: "あげる",
    reading: "あげる",
    meaning: "Memberikan",
    type: "verb",
    example: "プレゼントをあげる。",
    trans: "Memberikan hadiah.",
  },
  {
    jp: "もらう",
    reading: "もらう",
    meaning: "Menerima",
    type: "verb",
    example: "花をもらう。",
    trans: "Menerima bunga.",
  },
  {
    jp: "着る",
    reading: "きる",
    meaning: "Memakai (baju)",
    type: "verb",
    example: "服を着る。",
    trans: "Memakai baju.",
  },
  {
    jp: "脱ぐ",
    reading: "ぬぐ",
    meaning: "Melepas (baju)",
    type: "verb",
    example: "靴を脱ぐ。",
    trans: "Melepas sepatu.",
  },
  {
    jp: "止まる",
    reading: "とまる",
    meaning: "Berhenti",
    type: "verb",
    example: "車が止まる。",
    trans: "Mobil berhenti.",
  },
  {
    jp: "押す",
    reading: "おす",
    meaning: "Mendorong / Menekan",
    type: "verb",
    example: "ボタンを押す。",
    trans: "Menekan tombol.",
  },
  {
    jp: "引く",
    reading: "ひく",
    meaning: "Menarik",
    type: "verb",
    example: "ドアを引く。",
    trans: "Menarik pintu.",
  },
  {
    jp: "撮る",
    reading: "とる",
    meaning: "Memotret",
    type: "verb",
    example: "写真を撮る。",
    trans: "Memotret foto.",
  },
  {
    jp: "電話する",
    reading: "でんわする",
    meaning: "Menelepon",
    type: "verb",
    example: "友達に電話する。",
    trans: "Menelepon teman.",
  },
  {
    jp: "勉強する",
    reading: "べんきょうする",
    meaning: "Belajar",
    type: "verb",
    example: "日本語を勉強する。",
    trans: "Belajar bahasa Jepang.",
  },
  {
    jp: "散歩する",
    reading: "さんぽする",
    meaning: "Jalan-jalan",
    type: "verb",
    example: "公園を散歩する。",
    trans: "Jalan-jalan di taman.",
  },
  {
    jp: "掃除する",
    reading: "そうじする",
    meaning: "Membersihkan",
    type: "verb",
    example: "部屋を掃除する。",
    trans: "Membersihkan kamar.",
  },
  {
    jp: "料理する",
    reading: "りょうりする",
    meaning: "Memasak",
    type: "verb",
    example: "夕飯を料理する。",
    trans: "Memasak makan malam.",
  },
  // Kata Sifat い Tambahan
  {
    jp: "新しい",
    reading: "あたらしい",
    meaning: "Baru",
    type: "adj-i",
    example: "新しい車。",
    trans: "Mobil baru.",
  },
  {
    jp: "長い",
    reading: "ながい",
    meaning: "Panjang",
    type: "adj-i",
    example: "長い橋。",
    trans: "Jembatan panjang.",
  },
  {
    jp: "短い",
    reading: "みじかい",
    meaning: "Pendek",
    type: "adj-i",
    example: "短い髪。",
    trans: "Rambut pendek.",
  },
  {
    jp: "多い",
    reading: "おおい",
    meaning: "Banyak",
    type: "adj-i",
    example: "人が多い。",
    trans: "Banyak orang.",
  },
  {
    jp: "少ない",
    reading: "すくない",
    meaning: "Sedikit",
    type: "adj-i",
    example: "時間が少ない。",
    trans: "Waktunya sedikit.",
  },
  {
    jp: "白い",
    reading: "しろい",
    meaning: "Putih",
    type: "adj-i",
    example: "白い猫。",
    trans: "Kucing putih.",
  },
  {
    jp: "黒い",
    reading: "くろい",
    meaning: "Hitam",
    type: "adj-i",
    example: "黒い犬。",
    trans: "Anjing hitam.",
  },
  {
    jp: "赤い",
    reading: "あかい",
    meaning: "Merah",
    type: "adj-i",
    example: "赤い花。",
    trans: "Bunga merah.",
  },
  {
    jp: "青い",
    reading: "あおい",
    meaning: "Biru",
    type: "adj-i",
    example: "青い空。",
    trans: "Langit biru.",
  },
  {
    jp: "広い",
    reading: "ひろい",
    meaning: "Luas",
    type: "adj-i",
    example: "広い公園。",
    trans: "Taman luas.",
  },
  {
    jp: "狭い",
    reading: "せまい",
    meaning: "Sempit",
    type: "adj-i",
    example: "狭い部屋。",
    trans: "Kamar sempit.",
  },
  {
    jp: "丸い",
    reading: "まるい",
    meaning: "Bulat",
    type: "adj-i",
    example: "丸いボール。",
    trans: "Bola bulat.",
  },
  {
    jp: "眠い",
    reading: "ねむい",
    meaning: "Mengantuk",
    type: "adj-i",
    example: "眠いです。",
    trans: "Mengantuk.",
  },
  {
    jp: "嬉しい",
    reading: "うれしい",
    meaning: "Senang",
    type: "adj-i",
    example: "プレゼントが嬉しい。",
    trans: "Senang dengan hadiahnya.",
  },
  {
    jp: "悲しい",
    reading: "かなしい",
    meaning: "Sedih",
    type: "adj-i",
    example: "悲しい話。",
    trans: "Cerita sedih.",
  },
  {
    jp: "怖い",
    reading: "こわい",
    meaning: "Takut / Menakutkan",
    type: "adj-i",
    example: "怖い犬。",
    trans: "Anjing menakutkan.",
  },
  {
    jp: "面白い",
    reading: "おもしろい",
    meaning: "Menarik / Lucu",
    type: "adj-i",
    example: "面白い映画。",
    trans: "Film menarik.",
  },
  {
    jp: "かわいい",
    reading: "かわいい",
    meaning: "Lucu / Imut",
    type: "adj-i",
    example: "かわいい猫。",
    trans: "Kucing imut.",
  },
  // Kata Sifat な Tambahan
  {
    jp: "嫌い",
    reading: "きらい",
    meaning: "Tidak suka",
    type: "adj-na",
    example: "野菜が嫌い。",
    trans: "Tidak suka sayur.",
  },
  {
    jp: "得意",
    reading: "とくい",
    meaning: "Pandai / Kuat di bidang",
    type: "adj-na",
    example: "数学が得意。",
    trans: "Pandai matematika.",
  },
  {
    jp: "苦手",
    reading: "にがて",
    meaning: "Lemah di bidang",
    type: "adj-na",
    example: "英語が苦手。",
    trans: "Lemah di bahasa Inggris.",
  },
  {
    jp: "丁寧",
    reading: "ていねい",
    meaning: "Sopan / Teliti",
    type: "adj-na",
    example: "丁寧な人。",
    trans: "Orang yang sopan.",
  },
  {
    jp: "賑やか",
    reading: "にぎやか",
    meaning: "Ramai",
    type: "adj-na",
    example: "賑やかな街。",
    trans: "Kota yang ramai.",
  },
  // Kata Benda Tambahan
  {
    jp: "父",
    reading: "ちち",
    meaning: "Ayah (milik sendiri)",
    type: "noun",
    example: "父は会社員です。",
    trans: "Ayah saya pegawai.",
  },
  {
    jp: "母",
    reading: "はは",
    meaning: "Ibu (milik sendiri)",
    type: "noun",
    example: "母は料理が上手です。",
    trans: "Ibu saya pandai memasak.",
  },
  {
    jp: "子供",
    reading: "こども",
    meaning: "Anak-anak",
    type: "noun",
    example: "子供が遊ぶ。",
    trans: "Anak-anak bermain.",
  },
  {
    jp: "男の人",
    reading: "おとこのひと",
    meaning: "Laki-laki",
    type: "noun",
    example: "男の人が来た。",
    trans: "Laki-laki datang.",
  },
  {
    jp: "女の人",
    reading: "おんなのひと",
    meaning: "Perempuan",
    type: "noun",
    example: "女の人が歌う。",
    trans: "Perempuan bernyanyi.",
  },
  {
    jp: "会社",
    reading: "かいしゃ",
    meaning: "Perusahaan",
    type: "noun",
    example: "会社で働く。",
    trans: "Bekerja di perusahaan.",
  },
  {
    jp: "仕事",
    reading: "しごと",
    meaning: "Pekerjaan",
    type: "noun",
    example: "仕事が忙しい。",
    trans: "Pekerjaan sibuk.",
  },
  {
    jp: "部屋",
    reading: "へや",
    meaning: "Kamar",
    type: "noun",
    example: "部屋を掃除する。",
    trans: "Membersihkan kamar.",
  },
  {
    jp: "家",
    reading: "いえ",
    meaning: "Rumah",
    type: "noun",
    example: "家へ帰る。",
    trans: "Pulang ke rumah.",
  },
  {
    jp: "玄関",
    reading: "げんかん",
    meaning: "Pintu masuk",
    type: "noun",
    example: "玄関で靴を脱ぐ。",
    trans: "Melepas sepatu di pintu masuk.",
  },
  {
    jp: "食堂",
    reading: "しょくどう",
    meaning: "Kantin / Ruang makan",
    type: "noun",
    example: "食堂で食べる。",
    trans: "Makan di kantin.",
  },
  {
    jp: "台所",
    reading: "だいどころ",
    meaning: "Dapur",
    type: "noun",
    example: "台所で料理する。",
    trans: "Memasak di dapur.",
  },
  {
    jp: "トイレ",
    reading: "トイレ",
    meaning: "Toilet",
    type: "noun",
    example: "トイレに行く。",
    trans: "Pergi ke toilet.",
  },
  {
    jp: "お風呂",
    reading: "おふろ",
    meaning: "Kamar mandi",
    type: "noun",
    example: "お風呂に入る。",
    trans: "Masuk ke kamar mandi.",
  },
  {
    jp: "窓",
    reading: "まど",
    meaning: "Jendela",
    type: "noun",
    example: "窓を開ける。",
    trans: "Membuka jendela.",
  },
  {
    jp: "椅子",
    reading: "いす",
    meaning: "Kursi",
    type: "noun",
    example: "椅子に座る。",
    trans: "Duduk di kursi.",
  },
  {
    jp: "机",
    reading: "つくえ",
    meaning: "Meja",
    type: "noun",
    example: "机の上に本がある。",
    trans: "Ada buku di atas meja.",
  },
  {
    jp: "電話",
    reading: "でんわ",
    meaning: "Telepon",
    type: "noun",
    example: "電話をかける。",
    trans: "Menelepon.",
  },
  {
    jp: "新聞",
    reading: "しんぶん",
    meaning: "Koran",
    type: "noun",
    example: "新聞を読む。",
    trans: "Membaca koran.",
  },
  {
    jp: "写真",
    reading: "しゃしん",
    meaning: "Foto",
    type: "noun",
    example: "写真を撮る。",
    trans: "Mengambil foto.",
  },
  {
    jp: "映画",
    reading: "えいが",
    meaning: "Film",
    type: "noun",
    example: "映画を見る。",
    trans: "Menonton film.",
  },
  {
    jp: "音楽",
    reading: "おんがく",
    meaning: "Musik",
    type: "noun",
    example: "音楽を聞く。",
    trans: "Mendengarkan musik.",
  },
  {
    jp: "食べ物",
    reading: "たべもの",
    meaning: "Makanan",
    type: "noun",
    example: "食べ物が好きです。",
    trans: "Suka makanan.",
  },
  {
    jp: "飲み物",
    reading: "のみもの",
    meaning: "Minuman",
    type: "noun",
    example: "飲み物を買う。",
    trans: "Membeli minuman.",
  },
  {
    jp: "ご飯",
    reading: "ごはん",
    meaning: "Nasi / Makan",
    type: "noun",
    example: "ご飯を食べる。",
    trans: "Makan nasi.",
  },
  {
    jp: "パン",
    reading: "パン",
    meaning: "Roti",
    type: "noun",
    example: "朝パンを食べる。",
    trans: "Makan roti di pagi hari.",
  },
  {
    jp: "水",
    reading: "みず",
    meaning: "Air",
    type: "noun",
    example: "水を飲む。",
    trans: "Minum air.",
  },
  {
    jp: "お茶",
    reading: "おちゃ",
    meaning: "Teh",
    type: "noun",
    example: "お茶を飲む。",
    trans: "Minum teh.",
  },
  {
    jp: "服",
    reading: "ふく",
    meaning: "Pakaian",
    type: "noun",
    example: "新しい服を着る。",
    trans: "Memakai baju baru.",
  },
  {
    jp: "靴",
    reading: "くつ",
    meaning: "Sepatu",
    type: "noun",
    example: "靴を買う。",
    trans: "Membeli sepatu.",
  },
  {
    jp: "傘",
    reading: "かさ",
    meaning: "Payung",
    type: "noun",
    example: "傘を持つ。",
    trans: "Membawa payung.",
  },
  {
    jp: "眼鏡",
    reading: "めがね",
    meaning: "Kacamata",
    type: "noun",
    example: "眼鏡をかける。",
    trans: "Memakai kacamata.",
  },
  {
    jp: "自転車",
    reading: "じてんしゃ",
    meaning: "Sepeda",
    type: "noun",
    example: "自転車で行く。",
    trans: "Pergi dengan sepeda.",
  },
  {
    jp: "バス",
    reading: "バス",
    meaning: "Bus",
    type: "noun",
    example: "バスに乗る。",
    trans: "Naik bus.",
  },
  {
    jp: "地下鉄",
    reading: "ちかてつ",
    meaning: "Kereta bawah tanah",
    type: "noun",
    example: "地下鉄で行く。",
    trans: "Pergi dengan MRT.",
  },
  {
    jp: "名前",
    reading: "なまえ",
    meaning: "Nama",
    type: "noun",
    example: "名前を書く。",
    trans: "Menulis nama.",
  },
  {
    jp: "住所",
    reading: "じゅうしょ",
    meaning: "Alamat",
    type: "noun",
    example: "住所を教える。",
    trans: "Memberitahu alamat.",
  },
  {
    jp: "電話番号",
    reading: "でんわばんごう",
    meaning: "Nomor telepon",
    type: "noun",
    example: "電話番号を教える。",
    trans: "Memberitahu nomor telepon.",
  },
  {
    jp: "国",
    reading: "くに",
    meaning: "Negara",
    type: "noun",
    example: "どの国から来ましたか？",
    trans: "Dari negara mana?",
  },
  {
    jp: "外国人",
    reading: "がいこくじん",
    meaning: "Orang asing",
    type: "noun",
    example: "外国人の友達。",
    trans: "Teman orang asing.",
  },
  {
    jp: "言葉",
    reading: "ことば",
    meaning: "Kata / Bahasa",
    type: "noun",
    example: "言葉を覚える。",
    trans: "Menghafal kata.",
  },
  {
    jp: "問題",
    reading: "もんだい",
    meaning: "Soal / Masalah",
    type: "noun",
    example: "問題を解く。",
    trans: "Mengerjakan soal.",
  },
  {
    jp: "試験",
    reading: "しけん",
    meaning: "Ujian",
    type: "noun",
    example: "試験を受ける。",
    trans: "Mengikuti ujian.",
  },
  {
    jp: "授業",
    reading: "じゅぎょう",
    meaning: "Pelajaran / Kelas",
    type: "noun",
    example: "授業に出る。",
    trans: "Menghadiri pelajaran.",
  },
  {
    jp: "宿題",
    reading: "しゅくだい",
    meaning: "PR / Pekerjaan rumah",
    type: "noun",
    example: "宿題をする。",
    trans: "Mengerjakan PR.",
  },
  {
    jp: "春",
    reading: "はる",
    meaning: "Musim semi",
    type: "noun",
    example: "春になった。",
    trans: "Sudah musim semi.",
  },
  {
    jp: "夏",
    reading: "なつ",
    meaning: "Musim panas",
    type: "noun",
    example: "夏は暑い。",
    trans: "Musim panas panas.",
  },
  {
    jp: "秋",
    reading: "あき",
    meaning: "Musim gugur",
    type: "noun",
    example: "秋の紅葉。",
    trans: "Daun merah musim gugur.",
  },
  {
    jp: "冬",
    reading: "ふゆ",
    meaning: "Musim dingin",
    type: "noun",
    example: "冬は寒い。",
    trans: "Musim dingin dingin.",
  },
  {
    jp: "週末",
    reading: "しゅうまつ",
    meaning: "Akhir pekan",
    type: "noun",
    example: "週末に出かける。",
    trans: "Keluar di akhir pekan.",
  },
  {
    jp: "来週",
    reading: "らいしゅう",
    meaning: "Minggu depan",
    type: "noun",
    example: "来週また来る。",
    trans: "Datang lagi minggu depan.",
  },
  {
    jp: "先週",
    reading: "せんしゅう",
    meaning: "Minggu lalu",
    type: "noun",
    example: "先週映画を見た。",
    trans: "Minggu lalu menonton film.",
  },
  {
    jp: "来月",
    reading: "らいげつ",
    meaning: "Bulan depan",
    type: "noun",
    example: "来月旅行する。",
    trans: "Bulan depan berwisata.",
  },
  {
    jp: "去年",
    reading: "きょねん",
    meaning: "Tahun lalu",
    type: "noun",
    example: "去年日本に来た。",
    trans: "Tahun lalu datang ke Jepang.",
  },
  {
    jp: "来年",
    reading: "らいねん",
    meaning: "Tahun depan",
    type: "noun",
    example: "来年大学に行く。",
    trans: "Tahun depan masuk universitas.",
  },
  {
    jp: "今年",
    reading: "ことし",
    meaning: "Tahun ini",
    type: "noun",
    example: "今年N5を受ける。",
    trans: "Tahun ini ikut ujian N5.",
  },
  {
    jp: "誕生日",
    reading: "たんじょうび",
    meaning: "Hari ulang tahun",
    type: "noun",
    example: "誕生日おめでとう。",
    trans: "Selamat ulang tahun.",
  },
  {
    jp: "旅行",
    reading: "りょこう",
    meaning: "Perjalanan",
    type: "noun",
    example: "旅行が好き。",
    trans: "Suka perjalanan.",
  },
  {
    jp: "料理",
    reading: "りょうり",
    meaning: "Masakan",
    type: "noun",
    example: "料理を作る。",
    trans: "Membuat masakan.",
  },
  {
    jp: "花",
    reading: "はな",
    meaning: "Bunga",
    type: "noun",
    example: "花を買う。",
    trans: "Membeli bunga.",
  },
  {
    jp: "木",
    reading: "き",
    meaning: "Pohon",
    type: "noun",
    example: "木の下に座る。",
    trans: "Duduk di bawah pohon.",
  },
  {
    jp: "猫",
    reading: "ねこ",
    meaning: "Kucing",
    type: "noun",
    example: "猫を飼う。",
    trans: "Memelihara kucing.",
  },
  {
    jp: "犬",
    reading: "いぬ",
    meaning: "Anjing",
    type: "noun",
    example: "犬と散歩する。",
    trans: "Jalan-jalan dengan anjing.",
  },
  {
    jp: "魚",
    reading: "さかな",
    meaning: "Ikan",
    type: "noun",
    example: "魚を食べる。",
    trans: "Makan ikan.",
  },
  {
    jp: "肉",
    reading: "にく",
    meaning: "Daging",
    type: "noun",
    example: "肉を焼く。",
    trans: "Memanggang daging.",
  },
  {
    jp: "野菜",
    reading: "やさい",
    meaning: "Sayur",
    type: "noun",
    example: "野菜を食べる。",
    trans: "Makan sayur.",
  },
  {
    jp: "果物",
    reading: "くだもの",
    meaning: "Buah",
    type: "noun",
    example: "果物が好き。",
    trans: "Suka buah.",
  },
  {
    jp: "お店",
    reading: "おみせ",
    meaning: "Toko",
    type: "noun",
    example: "お店に入る。",
    trans: "Masuk ke toko.",
  },
  {
    jp: "スーパー",
    reading: "スーパー",
    meaning: "Supermarket",
    type: "noun",
    example: "スーパーで買い物する。",
    trans: "Belanja di supermarket.",
  },
  {
    jp: "レストラン",
    reading: "レストラン",
    meaning: "Restoran",
    type: "noun",
    example: "レストランで食べる。",
    trans: "Makan di restoran.",
  },
  {
    jp: "銀行",
    reading: "ぎんこう",
    meaning: "Bank",
    type: "noun",
    example: "銀行に行く。",
    trans: "Pergi ke bank.",
  },
  {
    jp: "郵便局",
    reading: "ゆうびんきょく",
    meaning: "Kantor pos",
    type: "noun",
    example: "郵便局で送る。",
    trans: "Mengirim di kantor pos.",
  },
  {
    jp: "右",
    reading: "みぎ",
    meaning: "Kanan",
    type: "noun",
    example: "右に曲がる。",
    trans: "Belok kanan.",
  },
  {
    jp: "左",
    reading: "ひだり",
    meaning: "Kiri",
    type: "noun",
    example: "左に曲がる。",
    trans: "Belok kiri.",
  },
  {
    jp: "前",
    reading: "まえ",
    meaning: "Depan",
    type: "noun",
    example: "駅の前に立つ。",
    trans: "Berdiri di depan stasiun.",
  },
  {
    jp: "後ろ",
    reading: "うしろ",
    meaning: "Belakang",
    type: "noun",
    example: "後ろを見る。",
    trans: "Melihat ke belakang.",
  },
  {
    jp: "隣",
    reading: "となり",
    meaning: "Sebelah",
    type: "noun",
    example: "隣の人。",
    trans: "Orang di sebelah.",
  },
  {
    jp: "あそこ",
    reading: "あそこ",
    meaning: "Di sana (jauh)",
    type: "noun",
    example: "あそこに行く。",
    trans: "Pergi ke sana.",
  },
  {
    jp: "ここ",
    reading: "ここ",
    meaning: "Di sini",
    type: "noun",
    example: "ここに座る。",
    trans: "Duduk di sini.",
  },
  {
    jp: "そこ",
    reading: "そこ",
    meaning: "Di situ",
    type: "noun",
    example: "そこに置く。",
    trans: "Menaruh di situ.",
  },
  {
    jp: "いくら",
    reading: "いくら",
    meaning: "Berapa (harga)",
    type: "noun",
    example: "これはいくらですか？",
    trans: "Ini berapa harganya?",
  },
  {
    jp: "いつ",
    reading: "いつ",
    meaning: "Kapan",
    type: "noun",
    example: "いつ来ますか？",
    trans: "Kapan datang?",
  },
  {
    jp: "どこ",
    reading: "どこ",
    meaning: "Di mana",
    type: "noun",
    example: "どこに行きますか？",
    trans: "Mau pergi ke mana?",
  },
  {
    jp: "だれ",
    reading: "だれ",
    meaning: "Siapa",
    type: "noun",
    example: "だれですか？",
    trans: "Siapa ini?",
  },
  {
    jp: "どんな",
    reading: "どんな",
    meaning: "Seperti apa",
    type: "noun",
    example: "どんな人ですか？",
    trans: "Orangnya seperti apa?",
  },
  // === KATA GANTI ===
  {
    jp: "あなた",
    reading: "あなた",
    meaning: "Kamu",
    type: "noun",
    example: "あなたは学生ですか？",
    trans: "Apakah kamu pelajar?",
  },
  {
    jp: "彼",
    reading: "かれ",
    meaning: "Dia (laki-laki)",
    type: "noun",
    example: "彼は日本人です。",
    trans: "Dia orang Jepang.",
  },
  {
    jp: "彼女",
    reading: "かのじょ",
    meaning: "Dia (perempuan) / Pacar",
    type: "noun",
    example: "彼女は学生です。",
    trans: "Dia perempuan pelajar.",
  },
  {
    jp: "みんな",
    reading: "みんな",
    meaning: "Semua orang",
    type: "noun",
    example: "みんなで食べる。",
    trans: "Makan bersama semua.",
  },
  {
    jp: "方",
    reading: "かた",
    meaning: "Orang (sopan)",
    type: "noun",
    example: "あの方は先生です。",
    trans: "Orang itu adalah guru.",
  },
  // === ANGGOTA KELUARGA ===
  {
    jp: "両親",
    reading: "りょうしん",
    meaning: "Kedua orang tua",
    type: "noun",
    example: "両親に電話する。",
    trans: "Menelepon kedua orang tua.",
  },
  {
    jp: "夫",
    reading: "おっと",
    meaning: "Suami",
    type: "noun",
    example: "夫と旅行する。",
    trans: "Berwisata dengan suami.",
  },
  {
    jp: "妻",
    reading: "つま",
    meaning: "Istri",
    type: "noun",
    example: "妻に買う。",
    trans: "Membeli untuk istri.",
  },
  {
    jp: "祖父",
    reading: "そふ",
    meaning: "Kakek",
    type: "noun",
    example: "祖父は八十歳です。",
    trans: "Kakek berusia delapan puluh tahun.",
  },
  {
    jp: "祖母",
    reading: "そぼ",
    meaning: "Nenek",
    type: "noun",
    example: "祖母は元気です。",
    trans: "Nenek sehat.",
  },
  {
    jp: "息子",
    reading: "むすこ",
    meaning: "Anak laki-laki",
    type: "noun",
    example: "息子は学生です。",
    trans: "Anak laki-laki saya pelajar.",
  },
  {
    jp: "娘",
    reading: "むすめ",
    meaning: "Anak perempuan",
    type: "noun",
    example: "娘は三歳です。",
    trans: "Anak perempuan saya tiga tahun.",
  },
  // === PEKERJAAN ===
  {
    jp: "会社員",
    reading: "かいしゃいん",
    meaning: "Karyawan",
    type: "noun",
    example: "父は会社員です。",
    trans: "Ayah karyawan.",
  },
  {
    jp: "医者",
    reading: "いしゃ",
    meaning: "Dokter",
    type: "noun",
    example: "医者になりたい。",
    trans: "Ingin jadi dokter.",
  },
  {
    jp: "看護師",
    reading: "かんごし",
    meaning: "Perawat",
    type: "noun",
    example: "母は看護師です。",
    trans: "Ibu perawat.",
  },
  {
    jp: "銀行員",
    reading: "ぎんこういん",
    meaning: "Karyawan bank",
    type: "noun",
    example: "兄は銀行員です。",
    trans: "Kakak karyawan bank.",
  },
  {
    jp: "料理人",
    reading: "りょうりにん",
    meaning: "Koki",
    type: "noun",
    example: "料理人になる。",
    trans: "Menjadi koki.",
  },
  {
    jp: "運転手",
    reading: "うんてんしゅ",
    meaning: "Pengemudi",
    type: "noun",
    example: "タクシーの運転手。",
    trans: "Pengemudi taksi.",
  },
  // === BENDA SEHARI-HARI ===
  {
    jp: "鉛筆",
    reading: "えんぴつ",
    meaning: "Pensil",
    type: "noun",
    example: "鉛筆で書く。",
    trans: "Menulis dengan pensil.",
  },
  {
    jp: "ボールペン",
    reading: "ボールペン",
    meaning: "Pulpen",
    type: "noun",
    example: "ボールペンを使う。",
    trans: "Menggunakan pulpen.",
  },
  {
    jp: "ノート",
    reading: "ノート",
    meaning: "Buku tulis",
    type: "noun",
    example: "ノートに書く。",
    trans: "Menulis di buku tulis.",
  },
  {
    jp: "教科書",
    reading: "きょうかしょ",
    meaning: "Buku pelajaran",
    type: "noun",
    example: "教科書を読む。",
    trans: "Membaca buku pelajaran.",
  },
  {
    jp: "辞書",
    reading: "じしょ",
    meaning: "Kamus",
    type: "noun",
    example: "辞書で調べる。",
    trans: "Mencari di kamus.",
  },
  {
    jp: "地図",
    reading: "ちず",
    meaning: "Peta",
    type: "noun",
    example: "地図を見る。",
    trans: "Melihat peta.",
  },
  {
    jp: "時計",
    reading: "とけい",
    meaning: "Jam / Arloji",
    type: "noun",
    example: "時計を見る。",
    trans: "Melihat jam.",
  },
  {
    jp: "カレンダー",
    reading: "カレンダー",
    meaning: "Kalender",
    type: "noun",
    example: "カレンダーを見る。",
    trans: "Melihat kalender.",
  },
  {
    jp: "鍵",
    reading: "かぎ",
    meaning: "Kunci",
    type: "noun",
    example: "鍵を忘れた。",
    trans: "Lupa kunci.",
  },
  {
    jp: "財布",
    reading: "さいふ",
    meaning: "Dompet",
    type: "noun",
    example: "財布を落とした。",
    trans: "Menjatuhkan dompet.",
  },
  {
    jp: "袋",
    reading: "ふくろ",
    meaning: "Kantong / Tas plastik",
    type: "noun",
    example: "袋に入れる。",
    trans: "Memasukkan ke kantong.",
  },
  {
    jp: "箱",
    reading: "はこ",
    meaning: "Kotak",
    type: "noun",
    example: "箱に入れる。",
    trans: "Memasukkan ke kotak.",
  },
  {
    jp: "瓶",
    reading: "びん",
    meaning: "Botol kaca",
    type: "noun",
    example: "瓶に入れる。",
    trans: "Memasukkan ke botol.",
  },
  {
    jp: "コップ",
    reading: "コップ",
    meaning: "Gelas",
    type: "noun",
    example: "コップに水を入れる。",
    trans: "Menuangkan air ke gelas.",
  },
  {
    jp: "皿",
    reading: "さら",
    meaning: "Piring",
    type: "noun",
    example: "皿を洗う。",
    trans: "Mencuci piring.",
  },
  {
    jp: "茶碗",
    reading: "ちゃわん",
    meaning: "Mangkok nasi",
    type: "noun",
    example: "茶碗でご飯を食べる。",
    trans: "Makan nasi dengan mangkok.",
  },
  {
    jp: "箸",
    reading: "はし",
    meaning: "Sumpit",
    type: "noun",
    example: "箸で食べる。",
    trans: "Makan dengan sumpit.",
  },
  {
    jp: "スプーン",
    reading: "スプーン",
    meaning: "Sendok",
    type: "noun",
    example: "スプーンで食べる。",
    trans: "Makan dengan sendok.",
  },
  {
    jp: "フォーク",
    reading: "フォーク",
    meaning: "Garpu",
    type: "noun",
    example: "フォークを使う。",
    trans: "Menggunakan garpu.",
  },
  {
    jp: "ナイフ",
    reading: "ナイフ",
    meaning: "Pisau makan",
    type: "noun",
    example: "ナイフで切る。",
    trans: "Memotong dengan pisau.",
  },
  {
    jp: "テーブル",
    reading: "テーブル",
    meaning: "Meja makan",
    type: "noun",
    example: "テーブルに置く。",
    trans: "Menaruh di meja.",
  },
  {
    jp: "ベッド",
    reading: "ベッド",
    meaning: "Tempat tidur",
    type: "noun",
    example: "ベッドで寝る。",
    trans: "Tidur di tempat tidur.",
  },
  {
    jp: "ソファ",
    reading: "ソファ",
    meaning: "Sofa",
    type: "noun",
    example: "ソファに座る。",
    trans: "Duduk di sofa.",
  },
  {
    jp: "冷蔵庫",
    reading: "れいぞうこ",
    meaning: "Kulkas",
    type: "noun",
    example: "冷蔵庫に入れる。",
    trans: "Memasukkan ke kulkas.",
  },
  {
    jp: "洗濯機",
    reading: "せんたくき",
    meaning: "Mesin cuci",
    type: "noun",
    example: "洗濯機で洗う。",
    trans: "Mencuci dengan mesin cuci.",
  },
  {
    jp: "エアコン",
    reading: "エアコン",
    meaning: "AC",
    type: "noun",
    example: "エアコンをつける。",
    trans: "Menyalakan AC.",
  },
  {
    jp: "テレビ",
    reading: "テレビ",
    meaning: "Televisi",
    type: "noun",
    example: "テレビを見る。",
    trans: "Menonton televisi.",
  },
  {
    jp: "ラジオ",
    reading: "ラジオ",
    meaning: "Radio",
    type: "noun",
    example: "ラジオを聞く。",
    trans: "Mendengarkan radio.",
  },
  {
    jp: "パソコン",
    reading: "パソコン",
    meaning: "Komputer",
    type: "noun",
    example: "パソコンで仕事する。",
    trans: "Bekerja dengan komputer.",
  },
  {
    jp: "携帯電話",
    reading: "けいたいでんわ",
    meaning: "Ponsel",
    type: "noun",
    example: "携帯電話で話す。",
    trans: "Berbicara lewat ponsel.",
  },
  {
    jp: "スマホ",
    reading: "スマホ",
    meaning: "Smartphone",
    type: "noun",
    example: "スマホを見る。",
    trans: "Melihat smartphone.",
  },
  {
    jp: "カメラ",
    reading: "カメラ",
    meaning: "Kamera",
    type: "noun",
    example: "カメラで撮る。",
    trans: "Memotret dengan kamera.",
  },
  // === PAKAIAN ===
  {
    jp: "シャツ",
    reading: "シャツ",
    meaning: "Kemeja / Kaos",
    type: "noun",
    example: "シャツを着る。",
    trans: "Memakai kemeja.",
  },
  {
    jp: "ズボン",
    reading: "ズボン",
    meaning: "Celana panjang",
    type: "noun",
    example: "ズボンをはく。",
    trans: "Memakai celana panjang.",
  },
  {
    jp: "スカート",
    reading: "スカート",
    meaning: "Rok",
    type: "noun",
    example: "スカートをはく。",
    trans: "Memakai rok.",
  },
  {
    jp: "コート",
    reading: "コート",
    meaning: "Mantel",
    type: "noun",
    example: "コートを着る。",
    trans: "Memakai mantel.",
  },
  {
    jp: "帽子",
    reading: "ぼうし",
    meaning: "Topi",
    type: "noun",
    example: "帽子をかぶる。",
    trans: "Memakai topi.",
  },
  {
    jp: "手袋",
    reading: "てぶくろ",
    meaning: "Sarung tangan",
    type: "noun",
    example: "手袋をはめる。",
    trans: "Memakai sarung tangan.",
  },
  {
    jp: "マフラー",
    reading: "マフラー",
    meaning: "Syal",
    type: "noun",
    example: "マフラーを巻く。",
    trans: "Memakai syal.",
  },
  {
    jp: "靴下",
    reading: "くつした",
    meaning: "Kaus kaki",
    type: "noun",
    example: "靴下をはく。",
    trans: "Memakai kaus kaki.",
  },
  // === MAKANAN & MINUMAN ===
  {
    jp: "朝ご飯",
    reading: "あさごはん",
    meaning: "Sarapan",
    type: "noun",
    example: "朝ご飯を食べる。",
    trans: "Makan sarapan.",
  },
  {
    jp: "昼ご飯",
    reading: "ひるごはん",
    meaning: "Makan siang",
    type: "noun",
    example: "昼ご飯を食べる。",
    trans: "Makan siang.",
  },
  {
    jp: "夕ご飯",
    reading: "ゆうごはん",
    meaning: "Makan malam",
    type: "noun",
    example: "夕ご飯を作る。",
    trans: "Membuat makan malam.",
  },
  {
    jp: "おかず",
    reading: "おかず",
    meaning: "Lauk pauk",
    type: "noun",
    example: "おかずを作る。",
    trans: "Membuat lauk.",
  },
  {
    jp: "味噌汁",
    reading: "みそしる",
    meaning: "Sup miso",
    type: "noun",
    example: "味噌汁を飲む。",
    trans: "Minum sup miso.",
  },
  {
    jp: "スープ",
    reading: "スープ",
    meaning: "Sup",
    type: "noun",
    example: "スープを飲む。",
    trans: "Minum sup.",
  },
  {
    jp: "卵",
    reading: "たまご",
    meaning: "Telur",
    type: "noun",
    example: "卵を焼く。",
    trans: "Menggoreng telur.",
  },
  {
    jp: "牛乳",
    reading: "ぎゅうにゅう",
    meaning: "Susu sapi",
    type: "noun",
    example: "牛乳を飲む。",
    trans: "Minum susu.",
  },
  {
    jp: "コーヒー",
    reading: "コーヒー",
    meaning: "Kopi",
    type: "noun",
    example: "コーヒーを飲む。",
    trans: "Minum kopi.",
  },
  {
    jp: "ジュース",
    reading: "ジュース",
    meaning: "Jus",
    type: "noun",
    example: "ジュースを飲む。",
    trans: "Minum jus.",
  },
  {
    jp: "ビール",
    reading: "ビール",
    meaning: "Bir",
    type: "noun",
    example: "ビールを飲む。",
    trans: "Minum bir.",
  },
  {
    jp: "ケーキ",
    reading: "ケーキ",
    meaning: "Kue",
    type: "noun",
    example: "ケーキを食べる。",
    trans: "Makan kue.",
  },
  {
    jp: "アイスクリーム",
    reading: "アイスクリーム",
    meaning: "Es krim",
    type: "noun",
    example: "アイスクリームを食べる。",
    trans: "Makan es krim.",
  },
  {
    jp: "塩",
    reading: "しお",
    meaning: "Garam",
    type: "noun",
    example: "塩を入れる。",
    trans: "Memasukkan garam.",
  },
  {
    jp: "砂糖",
    reading: "さとう",
    meaning: "Gula",
    type: "noun",
    example: "砂糖を入れる。",
    trans: "Memasukkan gula.",
  },
  {
    jp: "醤油",
    reading: "しょうゆ",
    meaning: "Kecap Jepang",
    type: "noun",
    example: "醤油をかける。",
    trans: "Menyiramkan kecap.",
  },
  // === TEMPAT ===
  {
    jp: "大学",
    reading: "だいがく",
    meaning: "Universitas",
    type: "noun",
    example: "大学で勉強する。",
    trans: "Belajar di universitas.",
  },
  {
    jp: "幼稚園",
    reading: "ようちえん",
    meaning: "Taman kanak-kanak",
    type: "noun",
    example: "幼稚園に行く。",
    trans: "Pergi ke TK.",
  },
  {
    jp: "小学校",
    reading: "しょうがっこう",
    meaning: "Sekolah dasar",
    type: "noun",
    example: "小学校に入る。",
    trans: "Masuk sekolah dasar.",
  },
  {
    jp: "中学校",
    reading: "ちゅうがっこう",
    meaning: "SMP",
    type: "noun",
    example: "中学校に通う。",
    trans: "Bersekolah di SMP.",
  },
  {
    jp: "高校",
    reading: "こうこう",
    meaning: "SMA",
    type: "noun",
    example: "高校を卒業する。",
    trans: "Lulus SMA.",
  },
  {
    jp: "教室",
    reading: "きょうしつ",
    meaning: "Ruang kelas",
    type: "noun",
    example: "教室に入る。",
    trans: "Masuk ke ruang kelas.",
  },
  {
    jp: "体育館",
    reading: "たいいくかん",
    meaning: "Gym / Aula olahraga",
    type: "noun",
    example: "体育館で運動する。",
    trans: "Berolahraga di gym.",
  },
  {
    jp: "プール",
    reading: "プール",
    meaning: "Kolam renang",
    type: "noun",
    example: "プールで泳ぐ。",
    trans: "Berenang di kolam renang.",
  },
  {
    jp: "お寺",
    reading: "おてら",
    meaning: "Kuil Budha",
    type: "noun",
    example: "お寺を参拝する。",
    trans: "Berziarah ke kuil.",
  },
  {
    jp: "神社",
    reading: "じんじゃ",
    meaning: "Kuil Shinto",
    type: "noun",
    example: "神社に行く。",
    trans: "Pergi ke kuil Shinto.",
  },
  {
    jp: "博物館",
    reading: "はくぶつかん",
    meaning: "Museum",
    type: "noun",
    example: "博物館を見学する。",
    trans: "Mengunjungi museum.",
  },
  {
    jp: "美術館",
    reading: "びじゅつかん",
    meaning: "Galeri seni",
    type: "noun",
    example: "美術館に行く。",
    trans: "Pergi ke galeri seni.",
  },
  {
    jp: "動物園",
    reading: "どうぶつえん",
    meaning: "Kebun binatang",
    type: "noun",
    example: "動物園に行く。",
    trans: "Pergi ke kebun binatang.",
  },
  {
    jp: "水族館",
    reading: "すいぞくかん",
    meaning: "Akuarium",
    type: "noun",
    example: "水族館で魚を見る。",
    trans: "Melihat ikan di akuarium.",
  },
  {
    jp: "映画館",
    reading: "えいがかん",
    meaning: "Bioskop",
    type: "noun",
    example: "映画館で映画を見る。",
    trans: "Menonton film di bioskop.",
  },
  {
    jp: "デパート",
    reading: "デパート",
    meaning: "Mal / Department store",
    type: "noun",
    example: "デパートで買い物する。",
    trans: "Belanja di mal.",
  },
  {
    jp: "コンビニ",
    reading: "コンビニ",
    meaning: "Minimarket",
    type: "noun",
    example: "コンビニで買う。",
    trans: "Membeli di minimarket.",
  },
  {
    jp: "薬局",
    reading: "やっきょく",
    meaning: "Apotek",
    type: "noun",
    example: "薬局で薬を買う。",
    trans: "Membeli obat di apotek.",
  },
  {
    jp: "警察署",
    reading: "けいさつしょ",
    meaning: "Kantor polisi",
    type: "noun",
    example: "警察署に行く。",
    trans: "Pergi ke kantor polisi.",
  },
  {
    jp: "空港",
    reading: "くうこう",
    meaning: "Bandara",
    type: "noun",
    example: "空港に着く。",
    trans: "Tiba di bandara.",
  },
  {
    jp: "港",
    reading: "みなと",
    meaning: "Pelabuhan",
    type: "noun",
    example: "港に着く。",
    trans: "Tiba di pelabuhan.",
  },
  {
    jp: "橋",
    reading: "はし",
    meaning: "Jembatan",
    type: "noun",
    example: "橋を渡る。",
    trans: "Menyeberangi jembatan.",
  },
  {
    jp: "信号",
    reading: "しんごう",
    meaning: "Lampu lalu lintas",
    type: "noun",
    example: "信号を渡る。",
    trans: "Menyeberang di lampu lalu lintas.",
  },
  {
    jp: "交差点",
    reading: "こうさてん",
    meaning: "Persimpangan",
    type: "noun",
    example: "交差点を曲がる。",
    trans: "Belok di persimpangan.",
  },
  // === TRANSPORTASI ===
  {
    jp: "タクシー",
    reading: "タクシー",
    meaning: "Taksi",
    type: "noun",
    example: "タクシーに乗る。",
    trans: "Naik taksi.",
  },
  {
    jp: "船",
    reading: "ふね",
    meaning: "Kapal",
    type: "noun",
    example: "船で行く。",
    trans: "Pergi dengan kapal.",
  },
  {
    jp: "新幹線",
    reading: "しんかんせん",
    meaning: "Kereta cepat Shinkansen",
    type: "noun",
    example: "新幹線に乗る。",
    trans: "Naik Shinkansen.",
  },
  {
    jp: "切符",
    reading: "きっぷ",
    meaning: "Tiket",
    type: "noun",
    example: "切符を買う。",
    trans: "Membeli tiket.",
  },
  {
    jp: "運賃",
    reading: "うんちん",
    meaning: "Ongkos",
    type: "noun",
    example: "運賃を払う。",
    trans: "Membayar ongkos.",
  },
  // === ALAM & LINGKUNGAN ===
  {
    jp: "山",
    reading: "やま",
    meaning: "Gunung",
    type: "noun",
    example: "山に登る。",
    trans: "Mendaki gunung.",
  },
  {
    jp: "川",
    reading: "かわ",
    meaning: "Sungai",
    type: "noun",
    example: "川で泳ぐ。",
    trans: "Berenang di sungai.",
  },
  {
    jp: "海",
    reading: "うみ",
    meaning: "Laut",
    type: "noun",
    example: "海で泳ぐ。",
    trans: "Berenang di laut.",
  },
  {
    jp: "島",
    reading: "しま",
    meaning: "Pulau",
    type: "noun",
    example: "島に行く。",
    trans: "Pergi ke pulau.",
  },
  {
    jp: "空",
    reading: "そら",
    meaning: "Langit",
    type: "noun",
    example: "空が青い。",
    trans: "Langit biru.",
  },
  {
    jp: "星",
    reading: "ほし",
    meaning: "Bintang",
    type: "noun",
    example: "星を見る。",
    trans: "Melihat bintang.",
  },
  {
    jp: "太陽",
    reading: "たいよう",
    meaning: "Matahari",
    type: "noun",
    example: "太陽が出る。",
    trans: "Matahari terbit.",
  },
  {
    jp: "月",
    reading: "つき",
    meaning: "Bulan (benda langit)",
    type: "noun",
    example: "月が明るい。",
    trans: "Bulan terang.",
  },
  {
    jp: "雲",
    reading: "くも",
    meaning: "Awan",
    type: "noun",
    example: "雲が多い。",
    trans: "Banyak awan.",
  },
  {
    jp: "雷",
    reading: "かみなり",
    meaning: "Guntur",
    type: "noun",
    example: "雷が鳴る。",
    trans: "Guntur berbunyi.",
  },
  {
    jp: "地震",
    reading: "じしん",
    meaning: "Gempa bumi",
    type: "noun",
    example: "地震が来た。",
    trans: "Gempa bumi datang.",
  },
  {
    jp: "土地",
    reading: "とち",
    meaning: "Tanah / Lahan",
    type: "noun",
    example: "土地を買う。",
    trans: "Membeli tanah.",
  },
  {
    jp: "池",
    reading: "いけ",
    meaning: "Kolam",
    type: "noun",
    example: "池に魚がいる。",
    trans: "Ada ikan di kolam.",
  },
  {
    jp: "森",
    reading: "もり",
    meaning: "Hutan",
    type: "noun",
    example: "森を散歩する。",
    trans: "Berjalan di hutan.",
  },
  // === TUBUH MANUSIA ===
  {
    jp: "頭",
    reading: "あたま",
    meaning: "Kepala",
    type: "noun",
    example: "頭が痛い。",
    trans: "Kepala sakit.",
  },
  {
    jp: "髪",
    reading: "かみ",
    meaning: "Rambut",
    type: "noun",
    example: "髪を切る。",
    trans: "Memotong rambut.",
  },
  {
    jp: "顔",
    reading: "かお",
    meaning: "Wajah",
    type: "noun",
    example: "顔を洗う。",
    trans: "Mencuci muka.",
  },
  {
    jp: "目",
    reading: "め",
    meaning: "Mata",
    type: "noun",
    example: "目が大きい。",
    trans: "Mata besar.",
  },
  {
    jp: "鼻",
    reading: "はな",
    meaning: "Hidung",
    type: "noun",
    example: "鼻が痛い。",
    trans: "Hidung sakit.",
  },
  {
    jp: "口",
    reading: "くち",
    meaning: "Mulut",
    type: "noun",
    example: "口を開ける。",
    trans: "Membuka mulut.",
  },
  {
    jp: "耳",
    reading: "みみ",
    meaning: "Telinga",
    type: "noun",
    example: "耳が聞こえない。",
    trans: "Telinga tidak bisa mendengar.",
  },
  {
    jp: "首",
    reading: "くび",
    meaning: "Leher",
    type: "noun",
    example: "首が痛い。",
    trans: "Leher sakit.",
  },
  {
    jp: "肩",
    reading: "かた",
    meaning: "Bahu",
    type: "noun",
    example: "肩が凝る。",
    trans: "Bahu pegal.",
  },
  {
    jp: "胸",
    reading: "むね",
    meaning: "Dada",
    type: "noun",
    example: "胸が痛い。",
    trans: "Dada sakit.",
  },
  {
    jp: "お腹",
    reading: "おなか",
    meaning: "Perut",
    type: "noun",
    example: "お腹が空いた。",
    trans: "Perut lapar.",
  },
  {
    jp: "背中",
    reading: "せなか",
    meaning: "Punggung",
    type: "noun",
    example: "背中が痛い。",
    trans: "Punggung sakit.",
  },
  {
    jp: "手",
    reading: "て",
    meaning: "Tangan",
    type: "noun",
    example: "手を洗う。",
    trans: "Mencuci tangan.",
  },
  {
    jp: "指",
    reading: "ゆび",
    meaning: "Jari",
    type: "noun",
    example: "指を切った。",
    trans: "Jari terpotong.",
  },
  {
    jp: "足",
    reading: "あし",
    meaning: "Kaki",
    type: "noun",
    example: "足が痛い。",
    trans: "Kaki sakit.",
  },
  // === KESEHATAN ===
  {
    jp: "風邪",
    reading: "かぜ",
    meaning: "Flu / Masuk angin",
    type: "noun",
    example: "風邪を引く。",
    trans: "Masuk angin.",
  },
  {
    jp: "熱",
    reading: "ねつ",
    meaning: "Demam",
    type: "noun",
    example: "熱が出る。",
    trans: "Demam.",
  },
  {
    jp: "薬",
    reading: "くすり",
    meaning: "Obat",
    type: "noun",
    example: "薬を飲む。",
    trans: "Minum obat.",
  },
  {
    jp: "病気",
    reading: "びょうき",
    meaning: "Penyakit / Sakit",
    type: "noun",
    example: "病気になった。",
    trans: "Jatuh sakit.",
  },
  {
    jp: "怪我",
    reading: "けが",
    meaning: "Luka",
    type: "noun",
    example: "怪我をした。",
    trans: "Terluka.",
  },
  // === OLAHRAGA & HOBI ===
  {
    jp: "スポーツ",
    reading: "スポーツ",
    meaning: "Olahraga",
    type: "noun",
    example: "スポーツが好き。",
    trans: "Suka olahraga.",
  },
  {
    jp: "サッカー",
    reading: "サッカー",
    meaning: "Sepak bola",
    type: "noun",
    example: "サッカーをする。",
    trans: "Bermain sepak bola.",
  },
  {
    jp: "野球",
    reading: "やきゅう",
    meaning: "Baseball",
    type: "noun",
    example: "野球を見る。",
    trans: "Menonton baseball.",
  },
  {
    jp: "テニス",
    reading: "テニス",
    meaning: "Tenis",
    type: "noun",
    example: "テニスをする。",
    trans: "Bermain tenis.",
  },
  {
    jp: "ゴルフ",
    reading: "ゴルフ",
    meaning: "Golf",
    type: "noun",
    example: "ゴルフをする。",
    trans: "Bermain golf.",
  },
  {
    jp: "音楽",
    reading: "おんがく",
    meaning: "Musik",
    type: "noun",
    example: "音楽を聞く。",
    trans: "Mendengarkan musik.",
  },
  {
    jp: "歌",
    reading: "うた",
    meaning: "Lagu / Nyanyian",
    type: "noun",
    example: "歌を歌う。",
    trans: "Menyanyikan lagu.",
  },
  {
    jp: "絵",
    reading: "え",
    meaning: "Gambar / Lukisan",
    type: "noun",
    example: "絵を描く。",
    trans: "Menggambar.",
  },
  {
    jp: "ダンス",
    reading: "ダンス",
    meaning: "Tari / Dansa",
    type: "noun",
    example: "ダンスをする。",
    trans: "Menari.",
  },
  {
    jp: "ゲーム",
    reading: "ゲーム",
    meaning: "Permainan",
    type: "noun",
    example: "ゲームをする。",
    trans: "Bermain game.",
  },
  {
    jp: "旅",
    reading: "たび",
    meaning: "Perjalanan",
    type: "noun",
    example: "旅に出る。",
    trans: "Berangkat berwisata.",
  },
  // === KATA KERJA TAMBAHAN ===
  {
    jp: "歌う",
    reading: "うたう",
    meaning: "Bernyanyi",
    type: "verb",
    example: "歌を歌う。",
    trans: "Menyanyikan lagu.",
  },
  {
    jp: "踊る",
    reading: "おどる",
    meaning: "Menari",
    type: "verb",
    example: "音楽に合わせて踊る。",
    trans: "Menari mengikuti musik.",
  },
  {
    jp: "弾く",
    reading: "ひく",
    meaning: "Memainkan (alat musik)",
    type: "verb",
    example: "ピアノを弾く。",
    trans: "Memainkan piano.",
  },
  {
    jp: "描く",
    reading: "かく",
    meaning: "Menggambar",
    type: "verb",
    example: "絵を描く。",
    trans: "Menggambar.",
  },
  {
    jp: "運転する",
    reading: "うんてんする",
    meaning: "Mengemudi",
    type: "verb",
    example: "車を運転する。",
    trans: "Mengemudi mobil.",
  },
  {
    jp: "渡る",
    reading: "わたる",
    meaning: "Menyeberang",
    type: "verb",
    example: "道を渡る。",
    trans: "Menyeberang jalan.",
  },
  {
    jp: "曲がる",
    reading: "まがる",
    meaning: "Belok",
    type: "verb",
    example: "右に曲がる。",
    trans: "Belok kanan.",
  },
  {
    jp: "渡す",
    reading: "わたす",
    meaning: "Menyerahkan",
    type: "verb",
    example: "書類を渡す。",
    trans: "Menyerahkan dokumen.",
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
    jp: "拾う",
    reading: "ひろう",
    meaning: "Memungut",
    type: "verb",
    example: "ゴミを拾う。",
    trans: "Memungut sampah.",
  },
  {
    jp: "探す",
    reading: "さがす",
    meaning: "Mencari",
    type: "verb",
    example: "鍵を探す。",
    trans: "Mencari kunci.",
  },
  {
    jp: "見つける",
    reading: "みつける",
    meaning: "Menemukan",
    type: "verb",
    example: "財布を見つける。",
    trans: "Menemukan dompet.",
  },
  {
    jp: "覚える",
    reading: "おぼえる",
    meaning: "Menghafal / Mengingat",
    type: "verb",
    example: "単語を覚える。",
    trans: "Menghafal kosakata.",
  },
  {
    jp: "考える",
    reading: "かんがえる",
    meaning: "Berpikir",
    type: "verb",
    example: "よく考える。",
    trans: "Berpikir dengan baik.",
  },
  {
    jp: "知る",
    reading: "しる",
    meaning: "Mengetahui",
    type: "verb",
    example: "その話を知る。",
    trans: "Mengetahui cerita itu.",
  },
  {
    jp: "決める",
    reading: "きめる",
    meaning: "Memutuskan",
    type: "verb",
    example: "場所を決める。",
    trans: "Memutuskan tempat.",
  },
  {
    jp: "頼む",
    reading: "たのむ",
    meaning: "Meminta tolong / Memesan",
    type: "verb",
    example: "料理を頼む。",
    trans: "Memesan makanan.",
  },
  {
    jp: "返す",
    reading: "かえす",
    meaning: "Mengembalikan",
    type: "verb",
    example: "本を返す。",
    trans: "Mengembalikan buku.",
  },
  {
    jp: "貸す",
    reading: "かす",
    meaning: "Meminjamkan",
    type: "verb",
    example: "傘を貸す。",
    trans: "Meminjamkan payung.",
  },
  {
    jp: "払う",
    reading: "はらう",
    meaning: "Membayar",
    type: "verb",
    example: "お金を払う。",
    trans: "Membayar uang.",
  },
  {
    jp: "もらう",
    reading: "もらう",
    meaning: "Mendapatkan / Menerima",
    type: "verb",
    example: "プレゼントをもらう。",
    trans: "Mendapatkan hadiah.",
  },
  {
    jp: "着く",
    reading: "つく",
    meaning: "Tiba / Sampai",
    type: "verb",
    example: "駅に着く。",
    trans: "Tiba di stasiun.",
  },
  {
    jp: "出かける",
    reading: "でかける",
    meaning: "Keluar rumah / Pergi",
    type: "verb",
    example: "買い物に出かける。",
    trans: "Pergi belanja.",
  },
  {
    jp: "登る",
    reading: "のぼる",
    meaning: "Mendaki / Naik",
    type: "verb",
    example: "山に登る。",
    trans: "Mendaki gunung.",
  },
  {
    jp: "降る",
    reading: "ふる",
    meaning: "Turun (hujan/salju)",
    type: "verb",
    example: "雨が降る。",
    trans: "Hujan turun.",
  },
  {
    jp: "吹く",
    reading: "ふく",
    meaning: "Berhembus / Meniup",
    type: "verb",
    example: "風が吹く。",
    trans: "Angin berhembus.",
  },
  {
    jp: "光る",
    reading: "ひかる",
    meaning: "Bersinar",
    type: "verb",
    example: "星が光る。",
    trans: "Bintang bersinar.",
  },
  {
    jp: "鳴る",
    reading: "なる",
    meaning: "Berbunyi",
    type: "verb",
    example: "電話が鳴る。",
    trans: "Telepon berbunyi.",
  },
  {
    jp: "消える",
    reading: "きえる",
    meaning: "Menghilang / Padam",
    type: "verb",
    example: "電気が消える。",
    trans: "Lampu padam.",
  },
  {
    jp: "つける",
    reading: "つける",
    meaning: "Menyalakan",
    type: "verb",
    example: "電気をつける。",
    trans: "Menyalakan lampu.",
  },
  {
    jp: "消す",
    reading: "けす",
    meaning: "Mematikan",
    type: "verb",
    example: "電気を消す。",
    trans: "Mematikan lampu.",
  },
  {
    jp: "直す",
    reading: "なおす",
    meaning: "Memperbaiki",
    type: "verb",
    example: "時計を直す。",
    trans: "Memperbaiki jam.",
  },
  {
    jp: "壊れる",
    reading: "こわれる",
    meaning: "Rusak",
    type: "verb",
    example: "テレビが壊れる。",
    trans: "Televisi rusak.",
  },
  {
    jp: "汚れる",
    reading: "よごれる",
    meaning: "Menjadi kotor",
    type: "verb",
    example: "服が汚れる。",
    trans: "Baju menjadi kotor.",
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
    jp: "痩せる",
    reading: "やせる",
    meaning: "Kurus / Menurunkan berat badan",
    type: "verb",
    example: "最近痩せた。",
    trans: "Belakangan ini kurus.",
  },
  {
    jp: "太る",
    reading: "ふとる",
    meaning: "Gemuk / Menambah berat badan",
    type: "verb",
    example: "太ってしまった。",
    trans: "Sudah gemuk.",
  },
  {
    jp: "生まれる",
    reading: "うまれる",
    meaning: "Lahir",
    type: "verb",
    example: "東京で生まれた。",
    trans: "Lahir di Tokyo.",
  },
  {
    jp: "死ぬ",
    reading: "しぬ",
    meaning: "Meninggal / Mati",
    type: "verb",
    example: "花が死ぬ。",
    trans: "Bunga mati.",
  },
  {
    jp: "結婚する",
    reading: "けっこんする",
    meaning: "Menikah",
    type: "verb",
    example: "来年結婚する。",
    trans: "Menikah tahun depan.",
  },
  {
    jp: "卒業する",
    reading: "そつぎょうする",
    meaning: "Lulus",
    type: "verb",
    example: "大学を卒業する。",
    trans: "Lulus universitas.",
  },
  {
    jp: "入学する",
    reading: "にゅうがくする",
    meaning: "Masuk sekolah/universitas",
    type: "verb",
    example: "大学に入学する。",
    trans: "Masuk universitas.",
  },
  {
    jp: "練習する",
    reading: "れんしゅうする",
    meaning: "Berlatih",
    type: "verb",
    example: "ピアノを練習する。",
    trans: "Berlatih piano.",
  },
  {
    jp: "説明する",
    reading: "せつめいする",
    meaning: "Menjelaskan",
    type: "verb",
    example: "先生が説明する。",
    trans: "Guru menjelaskan.",
  },
  {
    jp: "準備する",
    reading: "じゅんびする",
    meaning: "Mempersiapkan",
    type: "verb",
    example: "旅行の準備をする。",
    trans: "Mempersiapkan perjalanan.",
  },
  {
    jp: "心配する",
    reading: "しんぱいする",
    meaning: "Khawatir",
    type: "verb",
    example: "親が心配する。",
    trans: "Orang tua khawatir.",
  },
  {
    jp: "注意する",
    reading: "ちゅういする",
    meaning: "Berhati-hati / Memperingatkan",
    type: "verb",
    example: "車に注意する。",
    trans: "Berhati-hati dengan mobil.",
  },
  // === KATA KETERANGAN ===
  {
    jp: "また",
    reading: "また",
    meaning: "Lagi / Juga",
    type: "adv",
    example: "また来てください。",
    trans: "Tolong datang lagi.",
  },
  {
    jp: "もう",
    reading: "もう",
    meaning: "Sudah / Lagi",
    type: "adv",
    example: "もう食べました。",
    trans: "Sudah makan.",
  },
  {
    jp: "まだ",
    reading: "まだ",
    meaning: "Belum / Masih",
    type: "adv",
    example: "まだ食べていない。",
    trans: "Belum makan.",
  },
  {
    jp: "もっと",
    reading: "もっと",
    meaning: "Lebih",
    type: "adv",
    example: "もっと食べる。",
    trans: "Makan lebih banyak.",
  },
  {
    jp: "ちょっと",
    reading: "ちょっと",
    meaning: "Sebentar / Sedikit",
    type: "adv",
    example: "ちょっと待って。",
    trans: "Tunggu sebentar.",
  },
  {
    jp: "すぐ",
    reading: "すぐ",
    meaning: "Segera / Langsung",
    type: "adv",
    example: "すぐ来る。",
    trans: "Segera datang.",
  },
  {
    jp: "ゆっくり",
    reading: "ゆっくり",
    meaning: "Pelan-pelan",
    type: "adv",
    example: "ゆっくり話す。",
    trans: "Berbicara pelan-pelan.",
  },
  {
    jp: "はやく",
    reading: "はやく",
    meaning: "Dengan cepat",
    type: "adv",
    example: "はやく来て。",
    trans: "Cepat datang.",
  },
  {
    jp: "一緒に",
    reading: "いっしょに",
    meaning: "Bersama-sama",
    type: "adv",
    example: "一緒に行く。",
    trans: "Pergi bersama.",
  },
  {
    jp: "一人で",
    reading: "ひとりで",
    meaning: "Sendiri",
    type: "adv",
    example: "一人で行く。",
    trans: "Pergi sendiri.",
  },
  {
    jp: "たくさん",
    reading: "たくさん",
    meaning: "Banyak",
    type: "adv",
    example: "たくさん食べる。",
    trans: "Makan banyak.",
  },
  {
    jp: "少し",
    reading: "すこし",
    meaning: "Sedikit",
    type: "adv",
    example: "少し待つ。",
    trans: "Menunggu sedikit.",
  },
  {
    jp: "よく",
    reading: "よく",
    meaning: "Sering / Dengan baik",
    type: "adv",
    example: "よく勉強する。",
    trans: "Belajar dengan rajin.",
  },
  {
    jp: "時々",
    reading: "ときどき",
    meaning: "Kadang-kadang",
    type: "adv",
    example: "時々映画を見る。",
    trans: "Kadang-kadang menonton film.",
  },
  {
    jp: "いつも",
    reading: "いつも",
    meaning: "Selalu",
    type: "adv",
    example: "いつも早く起きる。",
    trans: "Selalu bangun pagi.",
  },
  {
    jp: "絶対",
    reading: "ぜったい",
    meaning: "Pasti / Mutlak",
    type: "adv",
    example: "絶対行く。",
    trans: "Pasti pergi.",
  },
  {
    jp: "多分",
    reading: "たぶん",
    meaning: "Mungkin",
    type: "adv",
    example: "多分来る。",
    trans: "Mungkin datang.",
  },
  {
    jp: "本当に",
    reading: "ほんとうに",
    meaning: "Sungguh / Benar-benar",
    type: "adv",
    example: "本当に美味しい。",
    trans: "Sungguh enak.",
  },
  {
    jp: "だいたい",
    reading: "だいたい",
    meaning: "Kira-kira / Umumnya",
    type: "adv",
    example: "だいたい分かった。",
    trans: "Kira-kira mengerti.",
  },
  {
    jp: "全然",
    reading: "ぜんぜん",
    meaning: "Sama sekali tidak",
    type: "adv",
    example: "全然分からない。",
    trans: "Sama sekali tidak mengerti.",
  },
  {
    jp: "もちろん",
    reading: "もちろん",
    meaning: "Tentu saja",
    type: "adv",
    example: "もちろん行く。",
    trans: "Tentu saja pergi.",
  },
  {
    jp: "はじめて",
    reading: "はじめて",
    meaning: "Pertama kali",
    type: "adv",
    example: "はじめて日本に来た。",
    trans: "Pertama kali datang ke Jepang.",
  },
  {
    jp: "だんだん",
    reading: "だんだん",
    meaning: "Lambat laun",
    type: "adv",
    example: "だんだん上手になる。",
    trans: "Lambat laun menjadi mahir.",
  },
  {
    jp: "もう一度",
    reading: "もういちど",
    meaning: "Sekali lagi",
    type: "adv",
    example: "もう一度言う。",
    trans: "Mengatakan sekali lagi.",
  },
  // === KATA SAMBUNG / EKSPRESI ===
  {
    jp: "そして",
    reading: "そして",
    meaning: "Dan kemudian",
    type: "adv",
    example: "食べて、そして寝た。",
    trans: "Makan, lalu tidur.",
  },
  {
    jp: "でも",
    reading: "でも",
    meaning: "Tapi",
    type: "adv",
    example: "行きたい。でも忙しい。",
    trans: "Ingin pergi. Tapi sibuk.",
  },
  {
    jp: "それから",
    reading: "それから",
    meaning: "Setelah itu",
    type: "adv",
    example: "買い物して、それから帰る。",
    trans: "Belanja, setelah itu pulang.",
  },
  {
    jp: "だから",
    reading: "だから",
    meaning: "Oleh karena itu",
    type: "adv",
    example: "病気だ。だから休む。",
    trans: "Sakit. Oleh karena itu istirahat.",
  },
  {
    jp: "でも",
    reading: "でも",
    meaning: "Tapi / Namun",
    type: "adv",
    example: "高い。でも買う。",
    trans: "Mahal. Tapi beli.",
  },
  {
    jp: "それに",
    reading: "それに",
    meaning: "Selain itu",
    type: "adv",
    example: "安い。それに美味しい。",
    trans: "Murah. Selain itu enak.",
  },
  // === HITUNGAN & BILANGAN ===
  {
    jp: "一つ",
    reading: "ひとつ",
    meaning: "Satu (benda)",
    type: "noun",
    example: "リンゴを一つ買う。",
    trans: "Membeli satu apel.",
  },
  {
    jp: "二つ",
    reading: "ふたつ",
    meaning: "Dua (benda)",
    type: "noun",
    example: "ケーキを二つ食べる。",
    trans: "Makan dua kue.",
  },
  {
    jp: "三つ",
    reading: "みっつ",
    meaning: "Tiga (benda)",
    type: "noun",
    example: "卵を三つ使う。",
    trans: "Menggunakan tiga telur.",
  },
  {
    jp: "四つ",
    reading: "よっつ",
    meaning: "Empat (benda)",
    type: "noun",
    example: "箱が四つある。",
    trans: "Ada empat kotak.",
  },
  {
    jp: "五つ",
    reading: "いつつ",
    meaning: "Lima (benda)",
    type: "noun",
    example: "五つください。",
    trans: "Tolong berikan lima.",
  },
  {
    jp: "一人",
    reading: "ひとり",
    meaning: "Satu orang",
    type: "noun",
    example: "一人で行く。",
    trans: "Pergi sendiri.",
  },
  {
    jp: "二人",
    reading: "ふたり",
    meaning: "Dua orang",
    type: "noun",
    example: "二人で食べる。",
    trans: "Makan berdua.",
  },
  {
    jp: "三人",
    reading: "さんにん",
    meaning: "Tiga orang",
    type: "noun",
    example: "三人で行く。",
    trans: "Pergi bertiga.",
  },
  {
    jp: "何人",
    reading: "なんにん",
    meaning: "Berapa orang",
    type: "noun",
    example: "何人いますか？",
    trans: "Ada berapa orang?",
  },
  // === WAKTU DETAIL ===
  {
    jp: "午前",
    reading: "ごぜん",
    meaning: "Pagi (AM)",
    type: "noun",
    example: "午前十時に起きる。",
    trans: "Bangun jam 10 pagi.",
  },
  {
    jp: "午後",
    reading: "ごご",
    meaning: "Sore / Siang (PM)",
    type: "noun",
    example: "午後三時に会う。",
    trans: "Bertemu jam 3 sore.",
  },
  {
    jp: "〜時",
    reading: "〜じ",
    meaning: "Jam ...",
    type: "noun",
    example: "三時に来る。",
    trans: "Datang jam tiga.",
  },
  {
    jp: "〜分",
    reading: "〜ふん/ぷん",
    meaning: "... menit",
    type: "noun",
    example: "五分後に来る。",
    trans: "Datang 5 menit lagi.",
  },
  {
    jp: "今",
    reading: "いま",
    meaning: "Sekarang",
    type: "noun",
    example: "今何時ですか？",
    trans: "Sekarang jam berapa?",
  },
  {
    jp: "後で",
    reading: "あとで",
    meaning: "Nanti",
    type: "adv",
    example: "後でやる。",
    trans: "Nanti dikerjakan.",
  },
  {
    jp: "前に",
    reading: "まえに",
    meaning: "Sebelum",
    type: "adv",
    example: "寝る前に歯を磨く。",
    trans: "Sikat gigi sebelum tidur.",
  },
  {
    jp: "〜間",
    reading: "〜あいだ/かん",
    meaning: "Selama ...",
    type: "noun",
    example: "三時間勉強した。",
    trans: "Belajar selama tiga jam.",
  },
  // === WARNA ===
  {
    jp: "色",
    reading: "いろ",
    meaning: "Warna",
    type: "noun",
    example: "何色が好きですか？",
    trans: "Suka warna apa?",
  },
  {
    jp: "黄色",
    reading: "きいろ",
    meaning: "Kuning",
    type: "noun",
    example: "黄色いバナナ。",
    trans: "Pisang kuning.",
  },
  {
    jp: "緑",
    reading: "みどり",
    meaning: "Hijau",
    type: "noun",
    example: "緑の木。",
    trans: "Pohon hijau.",
  },
  {
    jp: "茶色",
    reading: "ちゃいろ",
    meaning: "Coklat",
    type: "noun",
    example: "茶色の犬。",
    trans: "Anjing coklat.",
  },
  {
    jp: "紫",
    reading: "むらさき",
    meaning: "Ungu",
    type: "noun",
    example: "紫の花。",
    trans: "Bunga ungu.",
  },
  {
    jp: "オレンジ",
    reading: "オレンジ",
    meaning: "Oranye",
    type: "noun",
    example: "オレンジ色の空。",
    trans: "Langit berwarna oranye.",
  },
  {
    jp: "ピンク",
    reading: "ピンク",
    meaning: "Merah muda",
    type: "noun",
    example: "ピンクの花。",
    trans: "Bunga merah muda.",
  },
  {
    jp: "灰色",
    reading: "はいいろ",
    meaning: "Abu-abu",
    type: "noun",
    example: "灰色の空。",
    trans: "Langit abu-abu.",
  },
  // === KATA TANYA ===
  {
    jp: "いくつ",
    reading: "いくつ",
    meaning: "Berapa (benda) / Berapa usia",
    type: "noun",
    example: "いくつですか？",
    trans: "Berapa umurnya?",
  },
  {
    jp: "どちら",
    reading: "どちら",
    meaning: "Yang mana (dari dua)",
    type: "noun",
    example: "どちらが好きですか？",
    trans: "Yang mana yang disukai?",
  },
  {
    jp: "どれ",
    reading: "どれ",
    meaning: "Yang mana (dari banyak)",
    type: "noun",
    example: "どれを買いますか？",
    trans: "Mau beli yang mana?",
  },
  {
    jp: "どうして",
    reading: "どうして",
    meaning: "Kenapa",
    type: "adv",
    example: "どうして来ましたか？",
    trans: "Kenapa datang?",
  },
  {
    jp: "なぜ",
    reading: "なぜ",
    meaning: "Mengapa",
    type: "adv",
    example: "なぜですか？",
    trans: "Mengapa?",
  },
  {
    jp: "どう",
    reading: "どう",
    meaning: "Bagaimana",
    type: "adv",
    example: "どうですか？",
    trans: "Bagaimana?",
  },
  {
    jp: "どのくらい",
    reading: "どのくらい",
    meaning: "Berapa lama / Seberapa",
    type: "adv",
    example: "どのくらいかかりますか？",
    trans: "Butuh berapa lama?",
  },
  // === EKSPRESI UMUM ===
  {
    jp: "すみません",
    reading: "すみません",
    meaning: "Permisi / Maaf",
    type: "noun",
    example: "すみません、トイレはどこですか？",
    trans: "Permisi, di mana toiletnya?",
  },
  {
    jp: "ありがとう",
    reading: "ありがとう",
    meaning: "Terima kasih",
    type: "noun",
    example: "ありがとうございます。",
    trans: "Terima kasih banyak.",
  },
  {
    jp: "どういたしまして",
    reading: "どういたしまして",
    meaning: "Sama-sama",
    type: "noun",
    example: "どういたしまして。",
    trans: "Sama-sama.",
  },
  {
    jp: "おはよう",
    reading: "おはよう",
    meaning: "Selamat pagi",
    type: "noun",
    example: "おはようございます。",
    trans: "Selamat pagi.",
  },
  {
    jp: "こんにちは",
    reading: "こんにちは",
    meaning: "Selamat siang / Halo",
    type: "noun",
    example: "こんにちは！",
    trans: "Halo!",
  },
  {
    jp: "こんばんは",
    reading: "こんばんは",
    meaning: "Selamat malam",
    type: "noun",
    example: "こんばんは。",
    trans: "Selamat malam.",
  },
  {
    jp: "おやすみ",
    reading: "おやすみ",
    meaning: "Selamat tidur",
    type: "noun",
    example: "おやすみなさい。",
    trans: "Selamat tidur.",
  },
  {
    jp: "さようなら",
    reading: "さようなら",
    meaning: "Selamat tinggal",
    type: "noun",
    example: "さようなら！",
    trans: "Selamat tinggal!",
  },
  {
    jp: "じゃあ",
    reading: "じゃあ",
    meaning: "Kalau begitu / Dadah",
    type: "noun",
    example: "じゃあ、また！",
    trans: "Kalau begitu, sampai jumpa!",
  },
  {
    jp: "はい",
    reading: "はい",
    meaning: "Ya",
    type: "noun",
    example: "はい、わかりました。",
    trans: "Ya, mengerti.",
  },
  {
    jp: "いいえ",
    reading: "いいえ",
    meaning: "Tidak",
    type: "noun",
    example: "いいえ、違います。",
    trans: "Tidak, itu salah.",
  },
  {
    jp: "いただきます",
    reading: "いただきます",
    meaning: "Sebelum makan",
    type: "noun",
    example: "いただきます！",
    trans: "Selamat makan!",
  },
  {
    jp: "ごちそうさま",
    reading: "ごちそうさま",
    meaning: "Sesudah makan",
    type: "noun",
    example: "ごちそうさまでした。",
    trans: "Terima kasih atas makanannya.",
  },
  {
    jp: "よろしく",
    reading: "よろしく",
    meaning: "Mohon bantuannya",
    type: "noun",
    example: "よろしくお願いします。",
    trans: "Mohon bantuannya.",
  },
  {
    jp: "お名前は",
    reading: "おなまえは",
    meaning: "Siapa nama Anda",
    type: "noun",
    example: "お名前は何ですか？",
    trans: "Siapa nama Anda?",
  },
  {
    jp: "〜歳",
    reading: "〜さい",
    meaning: "... tahun (usia)",
    type: "noun",
    example: "二十歳です。",
    trans: "Berusia dua puluh tahun.",
  },
  {
    jp: "何歳",
    reading: "なんさい",
    meaning: "Berapa usia",
    type: "noun",
    example: "何歳ですか？",
    trans: "Berapa usiamu?",
  },
  // === KATA SIFAT TAMBAHAN ===
  {
    jp: "辛い",
    reading: "からい",
    meaning: "Pedas",
    type: "adj-i",
    example: "辛い料理。",
    trans: "Masakan pedas.",
  },
  {
    jp: "甘い",
    reading: "あまい",
    meaning: "Manis",
    type: "adj-i",
    example: "甘いケーキ。",
    trans: "Kue manis.",
  },
  {
    jp: "酸っぱい",
    reading: "すっぱい",
    meaning: "Asam",
    type: "adj-i",
    example: "酸っぱいレモン。",
    trans: "Lemon asam.",
  },
  {
    jp: "苦い",
    reading: "にがい",
    meaning: "Pahit",
    type: "adj-i",
    example: "苦いコーヒー。",
    trans: "Kopi pahit.",
  },
  {
    jp: "温かい",
    reading: "あたたかい",
    meaning: "Hangat",
    type: "adj-i",
    example: "温かいスープ。",
    trans: "Sup hangat.",
  },
  {
    jp: "冷たい",
    reading: "つめたい",
    meaning: "Dingin (benda)",
    type: "adj-i",
    example: "冷たい水。",
    trans: "Air dingin.",
  },
  {
    jp: "柔らかい",
    reading: "やわらかい",
    meaning: "Lembut",
    type: "adj-i",
    example: "柔らかいパン。",
    trans: "Roti yang lembut.",
  },
  {
    jp: "硬い",
    reading: "かたい",
    meaning: "Keras",
    type: "adj-i",
    example: "硬いパン。",
    trans: "Roti yang keras.",
  },
  {
    jp: "汚い",
    reading: "きたない",
    meaning: "Kotor",
    type: "adj-i",
    example: "汚い部屋。",
    trans: "Kamar kotor.",
  },
  {
    jp: "正しい",
    reading: "ただしい",
    meaning: "Benar",
    type: "adj-i",
    example: "正しい答え。",
    trans: "Jawaban yang benar.",
  },
  {
    jp: "細い",
    reading: "ほそい",
    meaning: "Tipis / Ramping",
    type: "adj-i",
    example: "細い道。",
    trans: "Jalan yang sempit.",
  },
  {
    jp: "太い",
    reading: "ふとい",
    meaning: "Tebal / Gemuk",
    type: "adj-i",
    example: "太い木。",
    trans: "Pohon yang tebal.",
  },
  {
    jp: "涼しい",
    reading: "すずしい",
    meaning: "Sejuk",
    type: "adj-i",
    example: "涼しい風。",
    trans: "Angin yang sejuk.",
  },
  {
    jp: "暖かい",
    reading: "あたたかい",
    meaning: "Hangat (cuaca)",
    type: "adj-i",
    example: "暖かい春。",
    trans: "Musim semi yang hangat.",
  },
  {
    jp: "眠い",
    reading: "ねむい",
    meaning: "Mengantuk",
    type: "adj-i",
    example: "眠い目をこする。",
    trans: "Mengucek mata yang mengantuk.",
  },
  {
    jp: "若い",
    reading: "わかい",
    meaning: "Muda",
    type: "adj-i",
    example: "若い先生。",
    trans: "Guru yang muda.",
  },
  {
    jp: "優しい",
    reading: "やさしい",
    meaning: "Baik hati / Lembut",
    type: "adj-i",
    example: "優しい人。",
    trans: "Orang yang baik hati.",
  },
  // === KATA SIFAT な TAMBAHAN ===
  {
    jp: "自由",
    reading: "じゆう",
    meaning: "Bebas / Merdeka",
    type: "adj-na",
    example: "自由な時間。",
    trans: "Waktu bebas.",
  },
  {
    jp: "必要",
    reading: "ひつよう",
    meaning: "Perlu / Diperlukan",
    type: "adj-na",
    example: "必要な物を買う。",
    trans: "Membeli barang yang diperlukan.",
  },
  {
    jp: "特別",
    reading: "とくべつ",
    meaning: "Istimewa / Khusus",
    type: "adj-na",
    example: "特別な日。",
    trans: "Hari istimewa.",
  },
  {
    jp: "安全",
    reading: "あんぜん",
    meaning: "Aman",
    type: "adj-na",
    example: "安全な道。",
    trans: "Jalan yang aman.",
  },
  {
    jp: "危険",
    reading: "きけん",
    meaning: "Berbahaya",
    type: "adj-na",
    example: "危険な場所。",
    trans: "Tempat yang berbahaya.",
  },
  {
    jp: "正直",
    reading: "しょうじき",
    meaning: "Jujur",
    type: "adj-na",
    example: "正直な人。",
    trans: "Orang yang jujur.",
  },
  {
    jp: "複雑",
    reading: "ふくざつ",
    meaning: "Rumit",
    type: "adj-na",
    example: "複雑な問題。",
    trans: "Masalah yang rumit.",
  },
  {
    jp: "真面目",
    reading: "まじめ",
    meaning: "Serius / Rajin",
    type: "adj-na",
    example: "真面目な学生。",
    trans: "Siswa yang rajin.",
  },
];

// KANJI N5
const KANJI_DATA = [
  {
    char: "一",
    on: "イチ",
    kun: "ひと",
    meaning: "Satu",
    explanation:
      "Angka 'satu', salah satu kanji paling sederhana berupa satu garis horizontal. Sering dipakai dalam hitungan, tanggal (satu日 = tanggal 1), dan kata seperti 一番 (nomor satu/paling).",
    examples: ["一つ - Satu"],
  },
  {
    char: "二",
    on: "ニ",
    kun: "ふた",
    meaning: "Dua",
    explanation:
      "Angka 'dua', digambarkan dua garis horizontal. Muncul di banyak kata bilangan seperti 二月 (bulan Februari) dan 二人 (dua orang).",
    examples: ["二つ - Dua"],
  },
  {
    char: "三",
    on: "サン",
    kun: "みっ",
    meaning: "Tiga",
    explanation:
      "Angka 'tiga', digambarkan tiga garis horizontal, melanjutkan pola dari 一 dan 二. Dipakai misalnya pada 三月 (Maret) dan 三つ (tiga buah).",
    examples: ["三つ - Tiga"],
  },
  {
    char: "四",
    on: "シ",
    kun: "よん",
    meaning: "Empat",
    explanation:
      "Angka 'empat'. Cara baca on'yomi-nya (シ) mirip dengan kata 死 (kematian), sehingga orang Jepang sering memakai baca kun'yomi (よん) untuk menghindari kesan buruk, misalnya pada nomor kamar atau lantai.",
    examples: ["四つ - Empat"],
  },
  {
    char: "五",
    on: "ゴ",
    kun: "いつ",
    meaning: "Lima",
    explanation:
      "Angka 'lima'. Sering muncul pada 五月 (Mei) dan hitungan benda seperti 五つ (lima buah).",
    examples: ["五つ - Lima"],
  },
  {
    char: "六",
    on: "ロク",
    kun: "むっ",
    meaning: "Enam",
    explanation:
      "Angka 'enam'. Digunakan misalnya pada 六月 (Juni) dan 六時 (jam enam).",
    examples: ["六つ - Enam"],
  },
  {
    char: "七",
    on: "シチ",
    kun: "なな",
    meaning: "Tujuh",
    explanation:
      "Angka 'tujuh', punya dua cara baca on'yomi yang umum yaitu シチ dan ナナ tergantung konteks (misalnya 七月 dibaca しちがつ, tapi 七つ dibaca ななつ).",
    examples: ["七つ - Tujuh"],
  },
  {
    char: "八",
    on: "ハチ",
    kun: "やっ",
    meaning: "Delapan",
    explanation:
      "Angka 'delapan'. Bentuk kanjinya melebar ke bawah seperti dua garis yang membuka, kadang diasosiasikan dengan keberuntungan karena bentuknya yang 'terus melebar/berkembang'.",
    examples: ["八つ - Delapan"],
  },
  {
    char: "九",
    on: "キュウ",
    kun: "ここの",
    meaning: "Sembilan",
    explanation:
      "Angka 'sembilan'. Baca on'yomi-nya (キュウ) mirip dengan kata 苦 (penderitaan), sehingga kadang dihindari dalam konteks tertentu, mirip dengan kasus kanji 四.",
    examples: ["九つ - Sembilan"],
  },
  {
    char: "十",
    on: "ジュウ",
    kun: "とお",
    meaning: "Sepuluh",
    explanation:
      "Angka 'sepuluh', digambarkan sebagai garis vertikal dan horizontal yang bersilangan (seperti tanda plus). Menjadi dasar untuk angka puluhan seperti 二十 (dua puluh).",
    examples: ["十 - Sepuluh"],
  },
  {
    char: "日",
    on: "ニチ",
    kun: "ひ",
    meaning: "Hari",
    explanation:
      "Berarti 'hari' atau 'matahari'. Kanji ini sangat sering dipakai: sebagai 'hari' pada tanggal (一日, 二日, dst.), sebagai bagian dari 日本 (Jepang, secara harfiah 'asal matahari'), dan sebagai 'matahari' itu sendiri.",
    examples: ["毎日 - Setiap hari"],
  },
  {
    char: "月",
    on: "ゲツ",
    kun: "つき",
    meaning: "Bulan",
    explanation:
      "Berarti 'bulan', baik dalam arti benda langit maupun satuan waktu (bulan dalam kalender). Digunakan pada nama-nama bulan (一月 = Januari) dan hari Senin (月曜日).",
    examples: ["月曜日 - Senin"],
  },
  {
    char: "火",
    on: "カ",
    kun: "ひ",
    meaning: "Api",
    explanation:
      "Berarti 'api'. Bentuk kanjinya menyerupai lidah api yang menyala. Dipakai pada hari Selasa (火曜日) karena dalam astrologi Tiongkok-Jepang, Selasa dikaitkan dengan unsur api.",
    examples: ["火曜日 - Selasa"],
  },
  {
    char: "水",
    on: "スイ",
    kun: "みず",
    meaning: "Air",
    explanation:
      "Berarti 'air'. Bentuknya menyerupai aliran air. Digunakan pada hari Rabu (水曜日) dan banyak kata terkait air seperti 水泳 (berenang).",
    examples: ["水曜日 - Rabu"],
  },
  {
    char: "木",
    on: "モク",
    kun: "き",
    meaning: "Pohon",
    explanation:
      "Berarti 'pohon' atau 'kayu'. Bentuknya menyerupai batang pohon dengan cabang. Dipakai pada hari Kamis (木曜日).",
    examples: ["木曜日 - Kamis"],
  },
  {
    char: "金",
    on: "キン",
    kun: "かね",
    meaning: "Emas",
    explanation:
      "Berarti 'emas' atau 'uang/logam' secara umum. Dipakai pada hari Jumat (金曜日) dan kata seperti お金 (uang).",
    examples: ["金曜日 - Jumat"],
  },
  {
    char: "土",
    on: "ド",
    kun: "つち",
    meaning: "Tanah",
    explanation:
      "Berarti 'tanah' atau 'bumi'. Dipakai pada hari Sabtu (土曜日, secara harfiah 'hari tanah').",
    examples: ["土曜日 - Sabtu"],
  },
  {
    char: "今",
    on: "コン",
    kun: "いま",
    meaning: "Sekarang",
    explanation:
      "Berarti 'sekarang'. Sering digabung dengan kata waktu lain, misalnya 今日 (hari ini), 今週 (minggu ini), dan 今年 (tahun ini).",
    examples: ["今日 - Hari ini"],
  },
  {
    char: "先",
    on: "セン",
    kun: "さき",
    meaning: "Depan",
    explanation:
      "Berarti 'sebelum/duluan/depan (waktu)'. Sering dipakai untuk menunjuk periode yang telah lewat seperti 先週 (minggu lalu) dan 先月 (bulan lalu), serta pada kata 先生 (guru, secara harfiah 'yang lahir/mengajar lebih dulu').",
    examples: ["先週 - Minggu lalu"],
  },
  {
    char: "上",
    on: "ジョウ",
    kun: "うえ",
    meaning: "Atas",
    explanation:
      "Berarti 'atas'. Bentuknya menyerupai simbol yang menunjuk ke atas dari sebuah garis dasar. Dipakai pada kata seperti 上手 (pandai/mahir) dan 屋上 (atap gedung).",
    examples: ["上 - Atas"],
  },
  {
    char: "下",
    on: "カ",
    kun: "した",
    meaning: "Bawah",
    explanation:
      "Berarti 'bawah', kebalikan dari 上. Bentuknya menunjuk ke bawah dari garis dasar. Dipakai pada kata seperti 下手 (kurang mahir) dan 地下 (bawah tanah).",
    examples: ["下 - Bawah"],
  },
  {
    char: "中",
    on: "チュウ",
    kun: "なか",
    meaning: "Tengah",
    explanation:
      "Berarti 'tengah' atau 'di dalam'. Bentuknya menggambarkan garis vertikal yang menembus tepat di tengah sebuah kotak. Dipakai pada kata seperti 中国 (Tiongkok) dan 一日中 (sepanjang hari).",
    examples: ["中 - Tengah"],
  },
  {
    char: "大",
    on: "ダイ",
    kun: "おお",
    meaning: "Besar",
    explanation:
      "Berarti 'besar'. Bentuknya menyerupai orang yang merentangkan kedua tangan selebar mungkin. Dipakai pada kata seperti 大学 (universitas) dan 大好き (sangat suka).",
    examples: ["大きい - Besar"],
  },
  {
    char: "小",
    on: "ショウ",
    kun: "ちい",
    meaning: "Kecil",
    explanation:
      "Berarti 'kecil', kebalikan dari 大. Dipakai pada kata seperti 小学校 (sekolah dasar) dan 小さい (kecil, sebagai kata sifat).",
    examples: ["小さい - Kecil"],
  },
  {
    char: "人",
    on: "ジン",
    kun: "ひと",
    meaning: "Orang",
    explanation:
      "Berarti 'orang/manusia'. Bentuknya menyerupai dua kaki seseorang yang sedang berjalan. Digunakan sebagai kata penghitung orang (misalnya 三人 = tiga orang) dan pada kata seperti 日本人 (orang Jepang).",
    examples: ["日本人 - Orang Jepang"],
  },
  {
    char: "子",
    on: "シ",
    kun: "こ",
    meaning: "Anak",
    explanation:
      "Berarti 'anak'. Bentuknya menyerupai bayi yang dibedong. Dipakai pada kata seperti 子供 (anak-anak) dan sebagai akhiran nama perempuan (misalnya 花子).",
    examples: ["子供 - Anak"],
  },
  {
    char: "女",
    on: "ジョ",
    kun: "おんな",
    meaning: "Perempuan",
    explanation:
      "Berarti 'perempuan/wanita'. Bentuk kanjinya berasal dari gambar sosok perempuan. Dipakai pada kata seperti 女性 (perempuan/wanita, formal) dan 彼女 (dia perempuan/pacar).",
    examples: ["女 - Perempuan"],
  },
  {
    char: "男",
    on: "ダン",
    kun: "おとこ",
    meaning: "Laki-laki",
    explanation:
      "Berarti 'laki-laki/pria'. Kanji ini gabungan dari 田 (sawah) dan 力 (tenaga), melambangkan orang yang bekerja di sawah menggunakan tenaga. Dipakai pada kata seperti 男性 (laki-laki, formal).",
    examples: ["男 - Laki"],
  },
  {
    char: "父",
    on: "フ",
    kun: "ちち",
    meaning: "Ayah",
    explanation:
      "Berarti 'ayah'. Dipakai sendiri sebagai お父さん (ayah, sebutan sopan) atau 父 (saat membicarakan ayah sendiri ke orang lain).",
    examples: ["父 - Ayah"],
  },
  {
    char: "母",
    on: "ボ",
    kun: "はは",
    meaning: "Ibu",
    explanation:
      "Berarti 'ibu'. Dipakai sebagai お母さん (ibu, sebutan sopan) atau 母 (saat membicarakan ibu sendiri ke orang lain).",
    examples: ["母 - Ibu"],
  },
  {
    char: "百",
    on: "ヒャク",
    kun: "",
    meaning: "Seratus",
    explanation:
      "Angka 'seratus'. Digabung dengan angka lain untuk membentuk ratusan, misalnya 三百 (tiga ratus).",
    examples: ["百円 - Seratus yen"],
  },
  {
    char: "千",
    on: "セン",
    kun: "",
    meaning: "Seribu",
    explanation:
      "Angka 'seribu'. Digabung dengan angka lain untuk membentuk ribuan, misalnya 三千 (tiga ribu). Perlu diperhatikan perubahan bunyi pada beberapa gabungan seperti 三千 (さんぜん).",
    examples: ["千円 - Seribu yen"],
  },
  {
    char: "万",
    on: "マン",
    kun: "",
    meaning: "Sepuluh ribu",
    explanation:
      "Angka 'sepuluh ribu'. Berbeda dari sistem bilangan Indonesia yang berbasis ribuan, bahasa Jepang menggunakan satuan 万 sebagai basis untuk angka besar, misalnya 一万 (10.000).",
    examples: ["一万円 - Sepuluh ribu yen"],
  },
  {
    char: "円",
    on: "エン",
    kun: "",
    meaning: "Yen / Lingkaran",
    explanation:
      "Berarti 'yen', mata uang Jepang, dan juga bisa berarti 'lingkaran' pada beberapa konteks. Selalu muncul setelah angka harga, misalnya 千円 (seribu yen).",
    examples: ["百円 - Seratus yen"],
  },
  {
    char: "年",
    on: "ネン",
    kun: "とし",
    meaning: "Tahun",
    explanation:
      "Berarti 'tahun'. Dipakai pada kata seperti 今年 (tahun ini), 去年 (tahun lalu), dan sebagai penunjuk umur seperti 二十年 (dua puluh tahun).",
    examples: ["今年 - Tahun ini"],
  },
  {
    char: "時",
    on: "ジ",
    kun: "とき",
    meaning: "Jam / Waktu",
    explanation:
      "Berarti 'jam/waktu'. Dipakai untuk menyatakan pukul, misalnya 三時 (jam tiga), dan pada kata seperti 時間 (waktu/durasi).",
    examples: ["三時 - Jam tiga"],
  },
  {
    char: "分",
    on: "フン",
    kun: "わかる",
    meaning: "Menit / Mengerti",
    explanation:
      "Berarti 'menit', tapi juga bisa berarti 'membagi/bagian' tergantung konteks. Dipakai pada penunjuk waktu seperti 三十分 (tiga puluh menit) dan kata seperti 自分 (diri sendiri).",
    examples: ["五分 - Lima menit"],
  },
  {
    char: "半",
    on: "ハン",
    kun: "",
    meaning: "Setengah",
    explanation:
      "Berarti 'setengah'. Sering dipakai setelah penunjuk jam untuk menyatakan 'setengah lewat', misalnya 三時半 (jam setengah empat / jam 3.30).",
    examples: ["三時半 - Jam setengah empat"],
  },
  {
    char: "週",
    on: "シュウ",
    kun: "",
    meaning: "Minggu",
    explanation:
      "Berarti 'minggu (satuan waktu)'. Dipakai pada kata seperti 今週 (minggu ini), 来週 (minggu depan), dan 週末 (akhir pekan).",
    examples: ["今週 - Minggu ini"],
  },
  {
    char: "間",
    on: "カン",
    kun: "あいだ",
    meaning: "Antara / Waktu",
    explanation:
      "Berarti 'antara/di antara' atau menunjukkan rentang/durasi. Dipakai pada kata seperti 時間 (waktu), 間に合う (sempat/tepat waktu), dan 人間 (manusia).",
    examples: ["時間 - Waktu"],
  },
  {
    char: "後",
    on: "ゴ",
    kun: "あと",
    meaning: "Belakang / Setelah",
    explanation:
      "Berarti 'setelah/belakang'. Dipakai pada kata seperti 午後 (siang/sore, secara harfiah 'setelah tengah hari') dan 後で (nanti).",
    examples: ["午後 - Sore"],
  },
  {
    char: "前",
    on: "ゼン",
    kun: "まえ",
    meaning: "Depan / Sebelum",
    explanation:
      "Berarti 'sebelum/depan', kebalikan dari 後. Dipakai pada kata seperti 午前 (pagi, 'sebelum tengah hari') dan 名前 (nama, secara harfiah 'yang ada di depan/awal').",
    examples: ["午前 - Pagi"],
  },
  {
    char: "何",
    on: "",
    kun: "なに",
    meaning: "Apa",
    explanation:
      "Berarti 'apa'. Kata tanya dasar yang sangat sering dipakai, misalnya 何ですか (apa ini?) dan 何時 (jam berapa).",
    examples: ["何時 - Jam berapa"],
  },
  {
    char: "毎",
    on: "マイ",
    kun: "",
    meaning: "Setiap",
    explanation:
      "Berarti 'setiap'. Selalu digabung dengan kata waktu lain, misalnya 毎日 (setiap hari), 毎週 (setiap minggu), dan 毎年 (setiap tahun).",
    examples: ["毎日 - Setiap hari"],
  },
  {
    char: "高",
    on: "コウ",
    kun: "たかい",
    meaning: "Tinggi / Mahal",
    explanation:
      "Berarti 'tinggi' (baik posisi maupun harga: mahal). Dipakai pada kata seperti 高い (tinggi/mahal) dan 高校 (SMA, sekolah 'tingkat tinggi').",
    examples: ["高い - Tinggi/mahal"],
  },
  {
    char: "安",
    on: "アン",
    kun: "やすい",
    meaning: "Murah / Aman",
    explanation:
      "Berarti 'murah' atau 'aman/tenang' tergantung konteks. Dipakai pada kata seperti 安い (murah) dan 安心 (tenang/lega).",
    examples: ["安い - Murah"],
  },
  {
    char: "多",
    on: "タ",
    kun: "おおい",
    meaning: "Banyak",
    explanation:
      "Berarti 'banyak'. Bentuknya menyerupai dua kali lipat simbol 'malam' (夕), melambangkan sesuatu yang berulang/banyak. Dipakai pada kata seperti 多い (banyak, kata sifat).",
    examples: ["多い - Banyak"],
  },
  {
    char: "少",
    on: "ショウ",
    kun: "すこし",
    meaning: "Sedikit",
    explanation:
      "Berarti 'sedikit', kebalikan dari 多. Dipakai pada kata seperti 少ない (sedikit) dan 少し (sedikit, sebagai kata keterangan).",
    examples: ["少し - Sedikit"],
  },
  {
    char: "長",
    on: "チョウ",
    kun: "ながい",
    meaning: "Panjang",
    explanation:
      "Berarti 'panjang' atau 'kepala/pemimpin' (misalnya 校長 = kepala sekolah). Dipakai pada kata seperti 長い (panjang, kata sifat).",
    examples: ["長い - Panjang"],
  },
  {
    char: "新",
    on: "シン",
    kun: "あたらしい",
    meaning: "Baru",
    explanation:
      "Berarti 'baru'. Dipakai pada kata seperti 新しい (baru, kata sifat) dan 新聞 (koran, secara harfiah 'kabar baru').",
    examples: ["新しい - Baru"],
  },
  {
    char: "古",
    on: "コ",
    kun: "ふるい",
    meaning: "Lama / Tua",
    explanation:
      "Berarti 'lama/tua (untuk benda)', kebalikan dari 新. Dipakai pada kata seperti 古い (lama/tua, kata sifat) dan 中古 (bekas/second-hand).",
    examples: ["古い - Lama"],
  },
  {
    char: "兄",
    on: "ケイ",
    kun: "あに",
    meaning: "Kakak laki-laki",
    explanation:
      "Berarti 'kakak laki-laki'. Dipakai sebagai お兄さん (kakak laki-laki, sebutan sopan) atau 兄 (saat membicarakan kakak sendiri ke orang lain).",
    examples: ["兄 - Kakak laki-laki"],
  },
  {
    char: "姉",
    on: "シ",
    kun: "あね",
    meaning: "Kakak perempuan",
    explanation:
      "Berarti 'kakak perempuan'. Dipakai sebagai お姉さん (kakak perempuan, sebutan sopan) atau 姉 (saat membicarakan kakak sendiri ke orang lain).",
    examples: ["姉 - Kakak perempuan"],
  },
  {
    char: "弟",
    on: "ダイ",
    kun: "おとうと",
    meaning: "Adik laki-laki",
    explanation:
      "Berarti 'adik laki-laki'. Selalu dipakai tanpa awalan お karena adik dianggap lebih rendah posisinya dalam keluarga secara linguistik, misalnya 弟さん (adik laki-laki orang lain).",
    examples: ["弟 - Adik laki-laki"],
  },
  {
    char: "妹",
    on: "マイ",
    kun: "いもうと",
    meaning: "Adik perempuan",
    explanation:
      "Berarti 'adik perempuan'. Sama seperti 弟, dipakai tanpa awalan お untuk diri sendiri, misalnya 妹さん (adik perempuan orang lain).",
    examples: ["妹 - Adik perempuan"],
  },
  {
    char: "友",
    on: "ユウ",
    kun: "とも",
    meaning: "Teman",
    explanation:
      "Berarti 'teman'. Hampir selalu muncul dalam kata 友達 (teman/sahabat).",
    examples: ["友達 - Teman"],
  },
  {
    char: "私",
    on: "シ",
    kun: "わたし",
    meaning: "Saya",
    explanation:
      "Berarti 'saya'. Kata ganti orang pertama yang paling umum dan netral dalam bahasa Jepang, cocok dipakai dalam situasi formal maupun santai.",
    examples: ["私 - Saya"],
  },
  {
    char: "校",
    on: "コウ",
    kun: "",
    meaning: "Sekolah",
    explanation:
      "Berarti 'sekolah'. Selalu digabung dengan kanji lain, misalnya 学校 (sekolah) dan 高校 (SMA).",
    examples: ["学校 - Sekolah"],
  },
  {
    char: "学",
    on: "ガク",
    kun: "まなぶ",
    meaning: "Belajar",
    explanation:
      "Berarti 'belajar/ilmu'. Dipakai pada kata seperti 学校 (sekolah), 学生 (siswa), dan 勉強する... namun paling sering muncul bersama 生 pada 学生.",
    examples: ["学生 - Siswa"],
  },
  {
    char: "生",
    on: "セイ",
    kun: "いきる",
    meaning: "Hidup / Lahir",
    explanation:
      "Berarti 'hidup/lahir' secara dasar, namun sering muncul sebagai bagian dari kata seperti 学生 (siswa/pelajar, 'orang yang hidup dengan belajar') dan 先生 (guru). Juga dipakai pada 誕生日 (hari ulang tahun).",
    examples: ["先生 - Guru"],
  },
  {
    char: "山",
    on: "サン",
    kun: "やま",
    meaning: "Gunung",
    explanation:
      "Berarti 'gunung'. Bentuk kanjinya menyerupai tiga puncak gunung. Sering muncul sebagai bagian dari nama tempat di Jepang.",
    examples: ["富士山 - Gunung Fuji"],
  },
  {
    char: "川",
    on: "セン",
    kun: "かわ",
    meaning: "Sungai",
    explanation:
      "Berarti 'sungai'. Bentuk kanjinya menyerupai aliran tiga garis air yang mengalir, mirip gambar sungai dari atas.",
    examples: ["川 - Sungai"],
  },
  {
    char: "天",
    on: "テン",
    kun: "",
    meaning: "Langit",
    explanation:
      "Berarti 'langit' secara dasar, sering muncul pada kata 天気 (cuaca, secara harfiah 'suasana langit').",
    examples: ["天気 - Cuaca"],
  },
  {
    char: "気",
    on: "キ",
    kun: "",
    meaning: "Udara / Perasaan",
    explanation:
      "Berarti 'udara/semangat/perasaan'. Kanji yang sangat sering dipakai dalam banyak kata seperti 天気 (cuaca), 元気 (sehat/semangat), dan 気持ち (perasaan).",
    examples: ["元気 - Sehat"],
  },
  {
    char: "空",
    on: "クウ",
    kun: "そら",
    meaning: "Langit / Kosong",
    explanation:
      "Berarti 'langit/kosong', tergantung konteks. Dipakai pada kata seperti 空 (langit) dan 空港 (bandara, secara harfiah 'pelabuhan langit').",
    examples: ["空 - Langit"],
  },
  {
    char: "海",
    on: "カイ",
    kun: "うみ",
    meaning: "Laut",
    explanation:
      "Berarti 'laut'. Sering muncul pada nama tempat dan kata seperti 海外 (luar negeri, secara harfiah 'seberang lautan').",
    examples: ["海 - Laut"],
  },
  {
    char: "道",
    on: "ドウ",
    kun: "みち",
    meaning: "Jalan",
    explanation:
      "Berarti 'jalan', baik secara harfiah (jalan raya) maupun kiasan (jalan hidup/ajaran), seperti pada 柔道 (judo, 'jalan lembut').",
    examples: ["道 - Jalan"],
  },
  {
    char: "駅",
    on: "エキ",
    kun: "",
    meaning: "Stasiun",
    explanation:
      "Berarti 'stasiun'. Selalu digabung dengan nama tempat untuk menunjukkan nama stasiun, misalnya 東京駅 (Stasiun Tokyo).",
    examples: ["駅 - Stasiun"],
  },
  {
    char: "車",
    on: "シャ",
    kun: "くるま",
    meaning: "Mobil / Kendaraan",
    explanation:
      "Berarti 'mobil/kendaraan beroda'. Bentuknya menyerupai roda kendaraan dilihat dari atas. Dipakai pada kata seperti 電車 (kereta listrik) dan 自転車 (sepeda).",
    examples: ["電車 - Kereta listrik"],
  },
  {
    char: "話",
    on: "ワ",
    kun: "はなす",
    meaning: "Bicara",
    explanation:
      "Berarti 'bicara/cerita'. Dipakai pada kata seperti 話す (berbicara) dan 電話 (telepon, secara harfiah 'bicara listrik').",
    examples: ["電話 - Telepon"],
  },
  {
    char: "言",
    on: "ゲン",
    kun: "いう",
    meaning: "Berkata",
    explanation:
      "Berarti 'kata/berkata'. Dipakai pada kata seperti 言う (mengatakan) dan 言葉 (bahasa/kata-kata).",
    examples: ["言葉 - Kata"],
  },
  {
    char: "語",
    on: "ゴ",
    kun: "",
    meaning: "Bahasa",
    explanation:
      "Berarti 'bahasa'. Selalu muncul di akhir nama bahasa, misalnya 日本語 (bahasa Jepang) dan 英語 (bahasa Inggris).",
    examples: ["日本語 - Bahasa Jepang"],
  },
  {
    char: "読",
    on: "ドク",
    kun: "よむ",
    meaning: "Membaca",
    explanation:
      "Berarti 'membaca'. Muncul pada kata 読む (membaca) dan 読書 (membaca buku, sebagai aktivitas/hobi).",
    examples: ["読む - Membaca"],
  },
  {
    char: "書",
    on: "ショ",
    kun: "かく",
    meaning: "Menulis",
    explanation:
      "Berarti 'menulis/tulisan'. Muncul pada kata 書く (menulis) dan 辞書 (kamus, secara harfiah 'tulisan kata').",
    examples: ["書く - Menulis"],
  },
  {
    char: "聞",
    on: "ブン",
    kun: "きく",
    meaning: "Mendengar",
    explanation:
      "Berarti 'mendengar/bertanya'. Muncul pada kata 聞く yang bisa berarti 'mendengar' maupun 'bertanya' tergantung konteks kalimat.",
    examples: ["聞く - Mendengar"],
  },
  {
    char: "見",
    on: "ケン",
    kun: "みる",
    meaning: "Melihat",
    explanation:
      "Berarti 'melihat'. Muncul pada kata 見る (melihat) dan 見学 (kunjungan studi/observasi).",
    examples: ["見る - Melihat"],
  },
  {
    char: "食",
    on: "ショク",
    kun: "たべる",
    meaning: "Makan",
    explanation:
      "Berarti 'makan/makanan'. Muncul pada kata 食べる (makan) dan 食事 (makanan/santapan).",
    examples: ["食べる - Makan"],
  },
  {
    char: "飲",
    on: "イン",
    kun: "のむ",
    meaning: "Minum",
    explanation:
      "Berarti 'minum'. Hampir selalu muncul pada kata 飲む (minum) dan 飲み物 (minuman).",
    examples: ["飲む - Minum"],
  },
  {
    char: "買",
    on: "バイ",
    kun: "かう",
    meaning: "Membeli",
    explanation:
      "Berarti 'membeli'. Muncul pada kata 買う (membeli) dan 買い物 (belanja).",
    examples: ["買う - Membeli"],
  },
  {
    char: "売",
    on: "バイ",
    kun: "うる",
    meaning: "Menjual",
    explanation:
      "Berarti 'menjual', kebalikan dari 買. Muncul pada kata 売る (menjual) dan 販売 (penjualan).",
    examples: ["売る - Menjual"],
  },
  {
    char: "行",
    on: "コウ",
    kun: "いく",
    meaning: "Pergi",
    explanation:
      "Berarti 'pergi' saat dibaca sebagai kata kerja (行く), namun juga bisa berarti 'melakukan/perjalanan' pada kata lain seperti 旅行 (perjalanan wisata).",
    examples: ["行く - Pergi"],
  },
  {
    char: "来",
    on: "ライ",
    kun: "くる",
    meaning: "Datang",
    explanation:
      "Berarti 'datang'. Muncul pada kata 来る (datang) dan 来週 (minggu depan, secara harfiah 'minggu yang akan datang').",
    examples: ["来る - Datang"],
  },
  {
    char: "帰",
    on: "キ",
    kun: "かえる",
    meaning: "Pulang",
    explanation:
      "Berarti 'pulang'. Hampir selalu muncul pada kata 帰る (pulang).",
    examples: ["帰る - Pulang"],
  },
  {
    char: "入",
    on: "ニュウ",
    kun: "はいる",
    meaning: "Masuk",
    explanation:
      "Berarti 'masuk'. Muncul pada kata 入る (masuk) dan 入り口 (pintu masuk).",
    examples: ["入る - Masuk"],
  },
  {
    char: "出",
    on: "シュツ",
    kun: "でる",
    meaning: "Keluar",
    explanation:
      "Berarti 'keluar', kebalikan dari 入. Muncul pada kata 出る (keluar) dan 出口 (pintu keluar).",
    examples: ["出る - Keluar"],
  },
  {
    char: "立",
    on: "リツ",
    kun: "たつ",
    meaning: "Berdiri",
    explanation:
      "Berarti 'berdiri'. Bentuknya menyerupai orang yang berdiri tegak di atas tanah. Muncul pada kata 立つ (berdiri).",
    examples: ["立つ - Berdiri"],
  },
  {
    char: "休",
    on: "キュウ",
    kun: "やすむ",
    meaning: "Istirahat",
    explanation:
      "Berarti 'istirahat/libur'. Kanji ini gabungan dari 人 (orang) dan 木 (pohon), melambangkan orang yang bersandar di bawah pohon untuk beristirahat. Muncul pada kata 休む (istirahat) dan 休み (libur).",
    examples: ["休む - Istirahat"],
  },
  {
    char: "名",
    on: "メイ",
    kun: "な",
    meaning: "Nama",
    explanation:
      "Berarti 'nama'. Muncul pada kata 名前 (nama) dan sebagai kata penghitung orang formal, misalnya 三名 (tiga orang).",
    examples: ["名前 - Nama"],
  },
  {
    char: "本",
    on: "ホン",
    kun: "もと",
    meaning: "Buku / Asal",
    explanation:
      "Berarti 'buku' sekaligus 'asal/pokok', tergantung konteks. Muncul pada kata 本 (buku) dan 日本 (Jepang, 'asal matahari').",
    examples: ["本 - Buku"],
  },
  {
    char: "外",
    on: "ガイ",
    kun: "そと",
    meaning: "Luar",
    explanation:
      "Berarti 'luar'. Muncul pada kata 外国 (luar negeri) dan 外に出る (keluar rumah).",
    examples: ["外国 - Negara asing"],
  },
  {
    char: "右",
    on: "ユウ",
    kun: "みぎ",
    meaning: "Kanan",
    explanation:
      "Berarti 'kanan'. Muncul pada kata 右手 (tangan kanan) dan sering dipakai memberi arah, misalnya 右に曲がる (belok kanan).",
    examples: ["右 - Kanan"],
  },
  {
    char: "左",
    on: "サ",
    kun: "ひだり",
    meaning: "Kiri",
    explanation:
      "Berarti 'kiri', kebalikan dari 右. Muncul pada kata 左手 (tangan kiri) dan 左に曲がる (belok kiri).",
    examples: ["左 - Kiri"],
  },
  {
    char: "東",
    on: "トウ",
    kun: "ひがし",
    meaning: "Timur",
    explanation:
      "Berarti 'timur'. Muncul pada nama tempat seperti 東京 (Tokyo, secara harfiah 'ibu kota timur').",
    examples: ["東京 - Tokyo"],
  },
  {
    char: "西",
    on: "セイ",
    kun: "にし",
    meaning: "Barat",
    explanation:
      "Berarti 'barat'. Sering muncul pada nama tempat dan kata arah mata angin bersama 東, 南, 北.",
    examples: ["西 - Barat"],
  },
  {
    char: "南",
    on: "ナン",
    kun: "みなみ",
    meaning: "Selatan",
    explanation:
      "Berarti 'selatan'. Sering muncul pada nama tempat dan kata arah mata angin.",
    examples: ["南 - Selatan"],
  },
  {
    char: "北",
    on: "ホク",
    kun: "きた",
    meaning: "Utara",
    explanation:
      "Berarti 'utara'. Sering muncul pada nama tempat, misalnya 北海道 (Hokkaido, 'jalan laut utara').",
    examples: ["北 - Utara"],
  },
  // Kanji Tambahan
  {
    char: "花",
    on: "カ",
    kun: "はな",
    meaning: "Bunga",
    explanation:
      "Berarti 'bunga'. Bagian atas kanji ini (艹) melambangkan tumbuhan. Muncul pada kata 花見 (melihat bunga sakura, tradisi musim semi Jepang).",
    examples: ["花 - Bunga", "花火 - Kembang api"],
  },
  {
    char: "雨",
    on: "ウ",
    kun: "あめ",
    meaning: "Hujan",
    explanation:
      "Berarti 'hujan'. Bentuk kanjinya menyerupai tetesan air yang jatuh dari langit/awan. Muncul pada kata 雨が降る (hujan turun).",
    examples: ["雨 - Hujan", "大雨 - Hujan lebat"],
  },
  {
    char: "雪",
    on: "セツ",
    kun: "ゆき",
    meaning: "Salju",
    explanation:
      "Berarti 'salju'. Dibentuk dari radikal 雨 (hujan) di atas, melambangkan hujan yang membeku menjadi salju.",
    examples: ["雪 - Salju"],
  },
  {
    char: "風",
    on: "フウ",
    kun: "かぜ",
    meaning: "Angin",
    explanation:
      "Berarti 'angin'. Muncul pada kata 台風 (topan) dan 風邪 (masuk angin/flu, secara harfiah 'angin jahat').",
    examples: ["風 - Angin", "台風 - Topan"],
  },
  {
    char: "手",
    on: "シュ",
    kun: "て",
    meaning: "Tangan",
    explanation:
      "Berarti 'tangan'. Muncul pada banyak kata seperti 上手 (mahir) dan 下手 (kurang mahir), yang secara harfiah menggambarkan 'tangan yang di atas/di bawah' kemampuannya.",
    examples: ["手 - Tangan", "手紙 - Surat"],
  },
  {
    char: "目",
    on: "モク",
    kun: "め",
    meaning: "Mata",
    explanation:
      "Berarti 'mata'. Bentuk kanjinya menyerupai bentuk mata yang digambar tegak. Juga dipakai sebagai akhiran penunjuk urutan, misalnya 三日目 (hari ketiga).",
    examples: ["目 - Mata", "目薬 - Obat mata"],
  },
  {
    char: "口",
    on: "コウ",
    kun: "くち",
    meaning: "Mulut",
    explanation:
      "Berarti 'mulut'. Bentuknya menyerupai bentuk mulut/lubang. Muncul pada kata 入り口 (pintu masuk) dan 人口 (populasi, secara harfiah 'mulut orang').",
    examples: ["口 - Mulut", "出口 - Pintu keluar"],
  },
  {
    char: "耳",
    on: "ジ",
    kun: "みみ",
    meaning: "Telinga",
    explanation:
      "Berarti 'telinga'. Bentuk kanjinya berasal dari gambar telinga manusia.",
    examples: ["耳 - Telinga"],
  },
  {
    char: "足",
    on: "ソク",
    kun: "あし",
    meaning: "Kaki",
    explanation:
      "Berarti 'kaki' sekaligus 'cukup' pada kata lain. Muncul pada kata 足 (kaki) dan 足りる (cukup).",
    examples: ["足 - Kaki", "足りる - Cukup"],
  },
  {
    char: "頭",
    on: "トウ",
    kun: "あたま",
    meaning: "Kepala",
    explanation:
      "Berarti 'kepala'. Muncul pada kata 頭がいい (pintar, secara harfiah 'kepalanya bagus').",
    examples: ["頭 - Kepala", "頭痛 - Sakit kepala"],
  },
  {
    char: "体",
    on: "タイ",
    kun: "からだ",
    meaning: "Tubuh",
    explanation:
      "Berarti 'tubuh/badan'. Muncul pada kata 体育 (olahraga/pendidikan jasmani, secara harfiah 'pendidikan tubuh').",
    examples: ["体 - Tubuh", "体育 - Olahraga"],
  },
  {
    char: "白",
    on: "ハク",
    kun: "しろ",
    meaning: "Putih",
    explanation:
      "Berarti 'putih'. Muncul pada kata 白い (putih, kata sifat) dan 面白い (menarik, secara harfiah unik namun sudah menjadi kata tersendiri).",
    examples: ["白い - Putih", "白黒 - Hitam putih"],
  },
  {
    char: "黒",
    on: "コク",
    kun: "くろ",
    meaning: "Hitam",
    explanation: "Berarti 'hitam'. Muncul pada kata 黒い (hitam, kata sifat).",
    examples: ["黒い - Hitam", "黒板 - Papan tulis"],
  },
  {
    char: "赤",
    on: "セキ",
    kun: "あか",
    meaning: "Merah",
    explanation:
      "Berarti 'merah'. Muncul pada kata 赤い (merah, kata sifat) dan 赤ちゃん (bayi, karena bayi baru lahir berwajah kemerahan).",
    examples: ["赤い - Merah", "赤ちゃん - Bayi"],
  },
  {
    char: "青",
    on: "セイ",
    kun: "あお",
    meaning: "Biru",
    explanation:
      "Berarti 'biru' (kadang juga mencakup hijau dalam konteks tradisional, misalnya lampu lalu lintas 青信号). Muncul pada kata 青い (biru, kata sifat).",
    examples: ["青い - Biru", "青空 - Langit biru"],
  },
  {
    char: "肉",
    on: "ニク",
    kun: "",
    meaning: "Daging",
    explanation:
      "Berarti 'daging'. Muncul pada kata 牛肉 (daging sapi) dan 肉屋 (toko daging).",
    examples: ["肉 - Daging", "牛肉 - Daging sapi"],
  },
  {
    char: "魚",
    on: "ギョ",
    kun: "さかな",
    meaning: "Ikan",
    explanation:
      "Berarti 'ikan'. Bentuk kanjinya menyerupai gambar ikan lengkap dengan siripnya. Muncul pada kata 魚屋 (toko ikan).",
    examples: ["魚 - Ikan"],
  },
  {
    char: "米",
    on: "マイ",
    kun: "こめ",
    meaning: "Beras",
    explanation:
      "Berarti 'beras/nasi (mentah)'. Bentuk kanjinya menyerupai butiran beras. Juga sering dipakai sebagai kependekan untuk 'Amerika' (アメリカ) dalam kata gabungan seperti 米国.",
    examples: ["米 - Beras", "米国 - Amerika"],
  },
  {
    char: "茶",
    on: "チャ",
    kun: "",
    meaning: "Teh",
    explanation:
      "Berarti 'teh'. Muncul pada kata お茶 (teh, sebutan sopan) dan 喫茶店 (kedai teh/kafe).",
    examples: ["お茶 - Teh", "茶色 - Coklat"],
  },
  {
    char: "店",
    on: "テン",
    kun: "みせ",
    meaning: "Toko",
    explanation:
      "Berarti 'toko'. Muncul pada kata 店員 (pegawai toko) dan digabung dengan jenis barang untuk membentuk nama toko, misalnya 花屋 sebenarnya pakai 屋, namun 店 juga umum seperti 喫茶店.",
    examples: ["店 - Toko", "食堂 - Kantin"],
  },
  {
    char: "国",
    on: "コク",
    kun: "くに",
    meaning: "Negara",
    explanation:
      "Berarti 'negara'. Muncul pada kata 外国 (luar negeri) dan 中国 (Tiongkok, 'negara tengah').",
    examples: ["国 - Negara", "外国 - Negara asing"],
  },
  {
    char: "語",
    on: "ゴ",
    kun: "",
    meaning: "Bahasa",
    explanation:
      "Berarti 'bahasa'. Selalu muncul di akhir nama bahasa, misalnya 日本語 (bahasa Jepang) dan 英語 (bahasa Inggris).",
    examples: ["日本語 - Bahasa Jepang", "英語 - Bahasa Inggris"],
  },
  {
    char: "電",
    on: "デン",
    kun: "",
    meaning: "Listrik",
    explanation:
      "Berarti 'listrik'. Muncul pada kata 電気 (listrik) dan 電話 (telepon).",
    examples: ["電車 - Kereta", "電話 - Telepon"],
  },
  {
    char: "雑",
    on: "ザッ",
    kun: "",
    meaning: "Beragam / Campur",
    explanation:
      "Berarti 'campuran/bermacam-macam'. Sering muncul pada kata 雑誌 (majalah, secara harfiah 'catatan campuran') dan 複雑 (rumit).",
    examples: ["雑誌 - Majalah"],
  },
  {
    char: "犬",
    on: "ケン",
    kun: "いぬ",
    meaning: "Anjing",
    explanation:
      "Berarti 'anjing'. Bentuk kanjinya berasal dari gambar sederhana seekor anjing.",
    examples: ["犬 - Anjing"],
  },
  {
    char: "猫",
    on: "",
    kun: "ねこ",
    meaning: "Kucing",
    explanation:
      "Berarti 'kucing'. Radikal di kirinya (犭) menunjukkan bahwa kanji ini berkaitan dengan hewan (mamalia).",
    examples: ["猫 - Kucing"],
  },
  {
    char: "鳥",
    on: "チョウ",
    kun: "とり",
    meaning: "Burung",
    explanation:
      "Berarti 'burung'. Bentuk kanjinya menyerupai gambar burung lengkap dengan sayap dan ekornya.",
    examples: ["鳥 - Burung"],
  },
  {
    char: "牛",
    on: "ギュウ",
    kun: "うし",
    meaning: "Sapi",
    explanation:
      "Berarti 'sapi'. Bentuk kanjinya menyerupai kepala sapi dengan tanduknya dilihat dari depan. Muncul pada kata 牛肉 (daging sapi) dan 牛乳 (susu sapi).",
    examples: ["牛肉 - Daging sapi", "牛乳 - Susu sapi"],
  },
  {
    char: "馬",
    on: "バ",
    kun: "うま",
    meaning: "Kuda",
    explanation:
      "Berarti 'kuda'. Bentuk kanjinya (terutama versi tradisionalnya) menggambarkan kuda lengkap dengan surai dan kakinya.",
    examples: ["馬 - Kuda"],
  },
  {
    char: "広",
    on: "コウ",
    kun: "ひろい",
    meaning: "Luas",
    explanation:
      "Berarti 'luas'. Muncul pada kata 広い (luas, kata sifat) dan nama kota 広島 (Hiroshima, 'pulau luas').",
    examples: ["広い - Luas", "広場 - Alun-alun"],
  },
  {
    char: "細",
    on: "サイ",
    kun: "ほそい",
    meaning: "Tipis / Halus",
    explanation:
      "Berarti 'tipis/kecil (untuk bentuk memanjang)'. Muncul pada kata 細い (kurus/tipis, kata sifat).",
    examples: ["細い - Tipis"],
  },
  {
    char: "太",
    on: "タイ",
    kun: "ふとい",
    meaning: "Gemuk / Tebal",
    explanation:
      "Berarti 'gemuk/tebal'. Muncul pada kata 太い (gemuk/tebal, kata sifat), kebalikan dari 細い.",
    examples: ["太い - Tebal", "太る - Gemuk"],
  },
  {
    char: "早",
    on: "ソウ",
    kun: "はやい",
    meaning: "Cepat / Pagi",
    explanation:
      "Berarti 'cepat/pagi-pagi (waktu)'. Muncul pada kata 早い (cepat/awal waktu, kata sifat) dan 早く (segera).",
    examples: ["早い - Cepat", "早起き - Bangun pagi"],
  },
  {
    char: "強",
    on: "キョウ",
    kun: "つよい",
    meaning: "Kuat",
    explanation:
      "Berarti 'kuat'. Muncul pada kata 強い (kuat, kata sifat) dan 勉強 (belajar, secara harfiah 'memaksakan diri dengan kuat').",
    examples: ["強い - Kuat", "勉強 - Belajar"],
  },
  {
    char: "弱",
    on: "ジャク",
    kun: "よわい",
    meaning: "Lemah",
    explanation:
      "Berarti 'lemah', kebalikan dari 強. Muncul pada kata 弱い (lemah, kata sifat).",
    examples: ["弱い - Lemah"],
  },
  {
    char: "明",
    on: "メイ",
    kun: "あかるい",
    meaning: "Terang / Besok",
    explanation:
      "Berarti 'terang'. Gabungan dari 日 (matahari) dan 月 (bulan), melambangkan cahaya. Muncul pada kata 明るい (terang/cerah, kata sifat).",
    examples: ["明るい - Terang", "明日 - Besok"],
  },
  {
    char: "暗",
    on: "アン",
    kun: "くらい",
    meaning: "Gelap",
    explanation:
      "Berarti 'gelap', kebalikan dari 明. Muncul pada kata 暗い (gelap, kata sifat).",
    examples: ["暗い - Gelap"],
  },
  {
    char: "近",
    on: "キン",
    kun: "ちかい",
    meaning: "Dekat",
    explanation:
      "Berarti 'dekat'. Muncul pada kata 近い (dekat, kata sifat) dan 近く (di sekitar/dekat sini).",
    examples: ["近い - Dekat", "近所 - Lingkungan"],
  },
  {
    char: "遠",
    on: "エン",
    kun: "とおい",
    meaning: "Jauh",
    explanation:
      "Berarti 'jauh', kebalikan dari 近. Muncul pada kata 遠い (jauh, kata sifat).",
    examples: ["遠い - Jauh", "遠足 - Piknik"],
  },
  {
    char: "重",
    on: "ジュウ",
    kun: "おもい",
    meaning: "Berat",
    explanation:
      "Berarti 'berat'. Muncul pada kata 重い (berat, kata sifat) dan 重要 (penting).",
    examples: ["重い - Berat", "体重 - Berat badan"],
  },
  {
    char: "軽",
    on: "ケイ",
    kun: "かるい",
    meaning: "Ringan",
    explanation:
      "Berarti 'ringan', kebalikan dari 重. Muncul pada kata 軽い (ringan, kata sifat).",
    examples: ["軽い - Ringan"],
  },
  {
    char: "寒",
    on: "カン",
    kun: "さむい",
    meaning: "Dingin (cuaca)",
    explanation:
      "Berarti 'dingin (suhu udara/cuaca)'. Muncul pada kata 寒い (dingin, kata sifat), khusus untuk cuaca (berbeda dari 冷たい untuk benda dingin).",
    examples: ["寒い - Dingin", "寒気 - Menggigil"],
  },
  {
    char: "暑",
    on: "ショ",
    kun: "あつい",
    meaning: "Panas (cuaca)",
    explanation:
      "Berarti 'panas (suhu udara/cuaca)', kebalikan dari 寒. Muncul pada kata 暑い (panas, kata sifat).",
    examples: ["暑い - Panas"],
  },
  {
    char: "春",
    on: "シュン",
    kun: "はる",
    meaning: "Musim semi",
    explanation:
      "Berarti 'musim semi'. Muncul pada kata 春休み (libur musim semi).",
    examples: ["春 - Musim semi", "春休み - Liburan musim semi"],
  },
  {
    char: "夏",
    on: "カ",
    kun: "なつ",
    meaning: "Musim panas",
    explanation:
      "Berarti 'musim panas'. Muncul pada kata 夏休み (libur musim panas).",
    examples: ["夏 - Musim panas", "夏休み - Liburan musim panas"],
  },
  {
    char: "秋",
    on: "シュウ",
    kun: "あき",
    meaning: "Musim gugur",
    explanation:
      "Berarti 'musim gugur'. Muncul pada kata 秋休み meski lebih jarang dipakai dibanding musim lainnya.",
    examples: ["秋 - Musim gugur"],
  },
  {
    char: "冬",
    on: "トウ",
    kun: "ふゆ",
    meaning: "Musim dingin",
    explanation:
      "Berarti 'musim dingin'. Muncul pada kata 冬休み (libur musim dingin).",
    examples: ["冬 - Musim dingin", "冬休み - Liburan musim dingin"],
  },
];

// GRAMMAR N5
const GRAMMAR_DATA = [
  {
    pattern: "〜は〜です",
    meaning: "A adalah B",
    structure: "Kata Benda A + は + Kata Benda B + です",
    explanation:
      "Pola paling dasar dalam bahasa Jepang untuk menyatakan bahwa sesuatu (A) adalah sesuatu yang lain (B). 「は」 di sini dibaca 'wa' (bukan 'ha') dan berfungsi sebagai partikel topik, menandai apa yang sedang dibicarakan. 「です」 adalah kata penutup sopan yang berarti 'adalah', digunakan di akhir kalimat untuk memberi kesan formal/sopan. Struktur ini setara dengan kalimat 'A itu B' dalam bahasa Indonesia.",
    tips: "Ingat: 「は」 sebagai partikel selalu dibaca 'wa', walaupun tulisannya huruf 'ha' (は). Untuk bentuk negatif gunakan 「〜ではありません」 atau 「〜じゃないです」 (lebih santai).",
    example: "私は学生です。",
    trans: "Saya pelajar.",
  },
  {
    pattern: "〜ます",
    meaning: "Bentuk sopan (kata kerja masa sekarang/akan datang)",
    structure: "Kata Kerja (bentuk ~masu) + ます",
    explanation:
      "Digunakan untuk mengubah kata kerja bentuk kamus (jisho-kei) menjadi bentuk sopan yang dipakai dalam percakapan formal, dengan atasan, orang yang baru dikenal, atau situasi resmi. Bentuk 「〜ます」 menunjukkan kejadian yang terjadi secara rutin/kebiasaan atau akan terjadi di masa depan (belum lampau). Contoh perubahan: 食べる→食べます, 飲む→飲みます, 行く→行きます.",
    tips: "Cara membentuknya berbeda tergantung jenis kata kerja (grup 1, 2, atau 3), tapi intinya akhiran kata kerja diubah ke bentuk 'i' lalu ditambah ます. Untuk kata kerja grup 2 (akhiran ~eru/~iru) cukup buang る lalu tambah ます.",
    example: "私は勉強します。",
    trans: "Saya belajar.",
  },
  {
    pattern: "〜ました",
    meaning: "Bentuk lampau sopan (sudah melakukan sesuatu)",
    structure: "Kata Kerja (bentuk ~masu) + ました",
    explanation:
      "Bentuk lampau dari 「〜ます」, dipakai untuk menyatakan bahwa suatu kegiatan sudah selesai dilakukan atau sudah terjadi di masa lalu, dalam ragam bahasa yang sopan. Cukup ganti akhiran 「〜ます」 menjadi 「〜ました」 pada kata kerja yang sudah dikonjugasikan. Contoh: 食べます→食べました (sudah makan), 見ます→見ました (sudah melihat).",
    tips: "Jangan bingungkan dengan bentuk lampau kasual 「〜た」 (misalnya 食べた) yang dipakai pada percakapan santai dengan teman dekat.",
    example: "見ました。",
    trans: "Sudah lihat.",
  },
  {
    pattern: "〜ません",
    meaning: "Bentuk negatif sopan (tidak melakukan sesuatu)",
    structure: "Kata Kerja (bentuk ~masu) + ません",
    explanation:
      "Digunakan untuk menyatakan negasi/penolakan secara sopan pada kata kerja masa sekarang atau akan datang. Cukup ganti akhiran 「〜ます」 dengan 「〜ません」. Jika ingin membuat bentuk negatif lampau (tidak melakukan sesuatu di masa lalu), gunakan 「〜ませんでした」. Contoh: 行きます→行きません (tidak pergi), 行きました→行きませんでした (tidak pergi/tidak jadi pergi, lampau).",
    tips: "Pola ini sering dipakai untuk menolak ajakan secara halus, misalnya 「一緒に行きませんか」 (maukah pergi bersama?) yang justru merupakan ajakan sopan, bukan penolakan.",
    example: "行きません。",
    trans: "Tidak pergi.",
  },
  {
    pattern: "〜ましょう",
    meaning: "Ajakan sopan (Ayo/Mari...)",
    structure: "Kata Kerja (bentuk ~masu) + ましょう",
    explanation:
      "Dipakai untuk mengajak orang lain melakukan sesuatu bersama-sama secara sopan, mirip 'Ayo...' atau 'Mari kita...' dalam bahasa Indonesia. Bisa juga dipakai sebagai bentuk 「〜ましょうか」 untuk menawarkan bantuan dengan lebih sopan lagi (misalnya 'Mari saya bantu?'). Contoh: 食べましょう (ayo makan), 休みましょう (ayo istirahat).",
    tips: "Bandingkan dengan 「〜ませんか」 yang juga berarti ajakan namun secara harfiah bertanya 'tidakkah kita...?' — keduanya sama-sama sopan, namun 「〜ませんか」 terasa sedikit lebih rendah hati karena memberi ruang bagi lawan bicara untuk menolak.",
    example: "行きましょう。",
    trans: "Ayo pergi.",
  },
  {
    pattern: "〜てください",
    meaning: "Permintaan sopan (Tolong lakukan...)",
    structure: "Kata Kerja (bentuk ~te) + ください",
    explanation:
      "Digunakan untuk meminta atau menyuruh seseorang melakukan sesuatu dengan sopan, setara dengan 'Tolong...' atau 'Silakan...' dalam bahasa Indonesia. Kata kerja yang digunakan harus dalam bentuk ~te (bentuk sambung), lalu ditambah 「ください」 yang berarti 'tolong berikan/lakukan'. Contoh: 待つ→待って→待ってください (tolong tunggu), 見る→見て→見てください (tolong lihat).",
    tips: "Untuk permintaan yang lebih halus/tidak langsung, bisa ditambahkan kata seperti 「すみませんが」 (maaf, tapi...) di depan kalimat.",
    example: "待ってください。",
    trans: "Tolong tunggu.",
  },
  {
    pattern: "〜てもいい",
    meaning: "Izin (Boleh melakukan...)",
    structure: "Kata Kerja (bentuk ~te) + もいい(です)",
    explanation:
      "Dipakai untuk menyatakan atau menanyakan izin melakukan sesuatu, setara dengan 'boleh...' dalam bahasa Indonesia. Secara harfiah, 「〜てもいい」 berarti 'walaupun melakukan..., itu baik-baik saja'. Sering dipakai dalam bentuk pertanyaan 「〜てもいいですか」 untuk meminta izin secara sopan, misalnya 「入ってもいいですか」 (bolehkah saya masuk?).",
    tips: "Bentuk 「〜てもかまいません」 memiliki arti serupa namun terdengar sedikit lebih formal daripada 「〜てもいい」.",
    example: "入ってもいい。",
    trans: "Boleh masuk.",
  },
  {
    pattern: "〜てはいけない",
    meaning: "Larangan (Tidak boleh melakukan...)",
    structure: "Kata Kerja (bentuk ~te) + はいけない/はいけません",
    explanation:
      "Digunakan untuk menyatakan larangan dengan tegas, setara dengan 'tidak boleh...' atau 'dilarang...'. Secara harfiah berarti 'kalau melakukan..., itu tidak baik/tidak boleh'. Bentuk ini lebih tegas dibanding 「〜ないでください」 (tolong jangan...) dan sering ditemukan pada peraturan atau papan larangan. Contoh: 吸う→吸って→吸ってはいけない (tidak boleh merokok).",
    tips: "Bentuk sopan/formalnya adalah 「〜てはいけません」, sering dipakai dalam pengumuman resmi, misalnya di sekolah atau rumah sakit.",
    example: "吸ってはいけない。",
    trans: "Tidak boleh merokok.",
  },
  {
    pattern: "〜ている",
    meaning: "Sedang berlangsung / kondisi hasil suatu tindakan",
    structure: "Kata Kerja (bentuk ~te) + いる/います",
    explanation:
      "Pola ini punya dua makna utama tergantung jenis kata kerjanya: (1) menyatakan suatu tindakan yang sedang berlangsung, seperti 'sedang melakukan...' (misalnya 勉強している = sedang belajar), dan (2) menyatakan kondisi/hasil yang masih berlaku setelah suatu tindakan selesai, seperti 結婚している (sudah menikah/berstatus menikah). Bentuk sopannya adalah 「〜ています」.",
    tips: "Perhatikan konteks kalimat untuk membedakan makna 'sedang melakukan' dan 'kondisi hasil' — biasanya kata kerja gerakan sesaat (seperti 結婚する, 知る) cenderung menunjukkan kondisi, bukan proses yang sedang berlangsung.",
    example: "勉強している。",
    trans: "Sedang belajar.",
  },
  {
    pattern: "〜たい",
    meaning: "Keinginan (Ingin melakukan...)",
    structure: "Kata Kerja (bentuk ~masu, tanpa ます) + たい",
    explanation:
      "Digunakan untuk menyatakan keinginan diri sendiri (atau menanyakan keinginan orang kedua) untuk melakukan suatu tindakan, setara dengan 'ingin...' dalam bahasa Indonesia. Bentuk ini mengikuti pola konjugasi kata sifat-i (adjektiva-i), sehingga bisa diubah menjadi 「〜たくない」 (tidak ingin), 「〜たかった」 (dulu ingin), dan seterusnya. Contoh: 行きます→行きたい (ingin pergi), 食べます→食べたい (ingin makan).",
    tips: "Pola 「〜たい」 umumnya hanya dipakai untuk menyatakan keinginan diri sendiri; untuk membicarakan keinginan orang lain (orang ketiga), biasanya digunakan bentuk lain seperti 「〜たがっている」.",
    example: "行きたい。",
    trans: "Ingin pergi.",
  },
  {
    pattern: "〜が",
    meaning: "Partikel subjek / penanda hal baru & penekanan",
    structure: "Kata Benda + が + Kata Kerja/Kata Sifat",
    explanation:
      "Partikel 「が」 menandai subjek kalimat, terutama saat memperkenalkan informasi baru yang belum diketahui lawan bicara, atau saat menjawab pertanyaan 'apa/siapa'. Berbeda dengan 「は」 yang menandai topik (hal yang sudah diketahui/sedang dibahas), 「が」 lebih menekankan 'inilah yang melakukan/mengalami'. Juga dipakai setelah kata seperti 好き, 嫌い, わかる, ある/いる, dan kata sifat yang menyatakan keinginan seperti ほしい.",
    tips: "Perbedaan は vs が sering membingungkan: 「田中さんは学生です」 (bicara tentang Tanaka secara umum) vs 「田中さんが学生です」 (menjawab 'siapa yang pelajar?' → Tanaka-lah orangnya).",
    example: "猫がいます。",
    trans: "Ada kucing.",
  },
  {
    pattern: "〜を",
    meaning: "Partikel objek langsung",
    structure: "Kata Benda + を + Kata Kerja",
    explanation:
      "Partikel 「を」 menandai objek langsung dari suatu kata kerja transitif, yaitu benda yang menerima langsung tindakan tersebut. Dibaca 'o' meskipun ditulis dengan huruf 'wo'. Contoh: ご飯を食べる (makan nasi), 本を読む (membaca buku). Kata kerja seperti 出る dan 歩く juga bisa memakai 「を」 untuk menunjukkan tempat yang dilalui/ditinggalkan, misalnya 家を出る (keluar dari rumah).",
    tips: "Partikel ini hanya dipakai untuk huruf tulisan を; dalam percakapan sehari-hari cara bacanya sama persis dengan huruf お.",
    example: "パンを食べます。",
    trans: "Makan roti.",
  },
  {
    pattern: "〜に (waktu/tujuan/arah)",
    meaning: "Menunjukkan waktu tertentu, arah tujuan, atau sasaran",
    structure: "Waktu/Tempat/Orang + に",
    explanation:
      "Partikel 「に」 punya beberapa fungsi penting: (1) menunjukkan waktu spesifik terjadinya sesuatu, misalnya 七時に起きる (bangun jam 7); (2) menunjukkan tempat tujuan setelah kata kerja gerak seperti 行く/来る/帰る, misalnya 学校に行く (pergi ke sekolah); (3) menunjukkan sasaran/penerima suatu tindakan, misalnya 友達に手紙を書く (menulis surat untuk teman); dan (4) menunjukkan keberadaan bersama あります/います, misalnya 机の上に本があります (ada buku di atas meja).",
    tips: "Untuk tujuan/arah, 「に」 dan 「へ」 sering bisa saling menggantikan, namun 「に」 lebih menekankan titik tujuan akhir, sedangkan 「へ」 lebih menekankan arah perjalanannya.",
    example: "六時に寝ます。",
    trans: "Tidur jam enam.",
  },
  {
    pattern: "〜で (tempat/alat)",
    meaning:
      "Menunjukkan tempat terjadinya aksi atau alat/cara melakukan sesuatu",
    structure: "Tempat/Alat + で + Kata Kerja",
    explanation:
      "Partikel 「で」 dipakai untuk dua fungsi utama: (1) menunjukkan lokasi tempat suatu aktivitas berlangsung, misalnya 図書館で勉強する (belajar di perpustakaan) — berbeda dengan 「に」 yang menunjukkan lokasi keberadaan statis; dan (2) menunjukkan alat, cara, atau bahan yang digunakan untuk melakukan sesuatu, misalnya バスで行く (pergi naik bus) atau 箸で食べる (makan pakai sumpit).",
    tips: "Ingat perbedaan penting: 「に」 dipakai untuk keberadaan (います/あります), sedangkan 「で」 dipakai untuk tempat terjadinya suatu kegiatan/aksi.",
    example: "レストランで食べます。",
    trans: "Makan di restoran.",
  },
  {
    pattern: "〜と (dengan/dan)",
    meaning:
      "Menghubungkan kata benda (dan) atau menunjukkan teman melakukan sesuatu (dengan)",
    structure: "Kata Benda A + と + Kata Benda B",
    explanation:
      "Partikel 「と」 dipakai untuk menghubungkan dua kata benda atau lebih secara lengkap (setara 'dan'), misalnya 犬と猫 (anjing dan kucing) — berbeda dengan 「や」 yang menyebutkan contoh tidak lengkap. Selain itu, 「と」 juga dipakai setelah kata benda orang untuk menunjukkan siapa yang menemani suatu kegiatan, misalnya 友達と映画を見る (menonton film dengan teman).",
    tips: "Jangan bingung dengan 「と」 sebagai penanda kutipan langsung/tidak langsung (misalnya 〜と思う, 'berpikir bahwa...'), yang akan dijelaskan pada pola tersendiri.",
    example: "家族と旅行します。",
    trans: "Bepergian dengan keluarga.",
  },
  {
    pattern: "〜も",
    meaning: "Juga / sama-sama",
    structure: "Kata Benda + も (menggantikan は/が/を)",
    explanation:
      "Partikel 「も」 berarti 'juga', dipakai untuk menyatakan bahwa suatu hal berlaku sama seperti yang telah disebutkan sebelumnya. Partikel ini menggantikan posisi は, が, atau を pada kalimat. Contoh: 私は学生です。田中さんも学生です。 (Saya pelajar. Tanaka juga pelajar.) Bila dipakai dua kali berturut-turut (A も B も), artinya 'baik A maupun B'.",
    tips: "Dalam kalimat negatif, 「も」 bisa berarti 'juga tidak', misalnya 何も食べません (tidak makan apa-apa juga/sama sekali).",
    example: "私も行きます。",
    trans: "Saya juga pergi.",
  },
  {
    pattern: "〜や〜など",
    meaning: "Dan (menyebutkan contoh, tidak lengkap)",
    structure: "Kata Benda A + や + Kata Benda B + など",
    explanation:
      "Berbeda dengan 「と」 yang menyebutkan daftar benda secara lengkap, partikel 「や」 dipakai untuk menyebutkan beberapa contoh saja dari sekian banyak hal, dengan makna tersirat 'dan lain-lain'. Sering diakhiri dengan 「など」 yang secara eksplisit berarti 'dan sebagainya'. Contoh: 机の上に本やペンなどがあります (di atas meja ada buku, pulpen, dan lain-lain).",
    tips: "Gunakan 「と」 kalau ingin menyebutkan semua benda secara lengkap tanpa ada yang tersisa; gunakan 「や」 kalau hanya menyebutkan sebagian sebagai contoh.",
    example: "りんごやバナナを買いました。",
    trans: "Membeli apel, pisang, dan lain-lain.",
  },
  {
    pattern: "〜から〜まで",
    meaning: "Dari... sampai...",
    structure: "Titik awal + から + Titik akhir + まで",
    explanation:
      "Pola ini dipakai untuk menyatakan rentang, baik rentang waktu maupun rentang tempat. 「から」 menandai titik awal ('dari'), sedangkan 「まで」 menandai titik akhir ('sampai'). Bisa dipakai bersamaan atau terpisah tergantung kebutuhan kalimat. Contoh waktu: 九時から五時まで働きます (bekerja dari jam 9 sampai jam 5). Contoh tempat: 家から駅まで歩きます (berjalan kaki dari rumah sampai stasiun).",
    tips: "「から」 juga punya fungsi lain yaitu menyatakan alasan/sebab ('karena'), yang akan dijelaskan terpisah — perhatikan konteks kalimatnya.",
    example: "月曜日から金曜日まで学校があります。",
    trans: "Ada sekolah dari Senin sampai Jumat.",
  },
  {
    pattern: "〜より",
    meaning: "Dibanding... (untuk perbandingan)",
    structure: "Kata Benda A + より + Kata Benda B + の方が + Kata Sifat",
    explanation:
      "Partikel 「より」 dipakai untuk menyatakan perbandingan antara dua hal, dengan arti 'dibanding...'. Biasanya muncul bersama pola 「〜の方が〜」 (...lebih...), misalnya 電車よりバスの方が安いです (bus lebih murah dibanding kereta). Objek yang dibandingkan (yang kalah) diikuti より, sedangkan objek yang lebih unggul diikuti の方が.",
    tips: "Urutan A より B の方が boleh dibalik menjadi B の方が A より tanpa mengubah arti, tergantung penekanan yang diinginkan.",
    example: "犬より猫の方が好きです。",
    trans: "Lebih suka kucing dibanding anjing.",
  },
  {
    pattern: "〜の (kepemilikan/penjelas)",
    meaning:
      "Menunjukkan kepemilikan atau menjelaskan hubungan antar kata benda",
    structure: "Kata Benda A + の + Kata Benda B",
    explanation:
      "Partikel 「の」 dipakai untuk menghubungkan dua kata benda, di mana kata benda pertama menjelaskan atau memiliki kata benda kedua, mirip 'nya' atau 'dari' dalam bahasa Indonesia. Contoh: 私の本 (buku saya), 日本語の先生 (guru bahasa Jepang). 「の」 juga bisa berdiri sendiri menggantikan kata benda yang sudah disebutkan sebelumnya, misalnya これは私のです (ini punya saya).",
    tips: "Urutannya terbalik dari bahasa Indonesia: dalam bahasa Jepang, 'pemilik' selalu diletakkan di depan, baru diikuti benda yang dimiliki (私の本 = 'saya-nya buku' = buku saya).",
    example: "これは友達の傘です。",
    trans: "Ini payung milik teman.",
  },
  {
    pattern: "〜へ",
    meaning: "Menuju... (arah tujuan)",
    structure: "Tempat + へ + Kata Kerja gerak",
    explanation:
      "Partikel 「へ」 (dibaca 'e', bukan 'he') dipakai setelah kata benda tempat untuk menunjukkan arah tujuan suatu perjalanan, mirip 「に」 namun dengan penekanan lebih pada arah/jalur perjalanan daripada titik tujuan akhir yang spesifik. Contoh: 日本へ行く (pergi menuju Jepang).",
    tips: "Dalam percakapan sehari-hari, banyak penutur asli menggunakan 「に」 dan 「へ」 secara bergantian tanpa perbedaan makna yang signifikan untuk kalimat sederhana.",
    example: "駅へ行きます。",
    trans: "Pergi menuju stasiun.",
  },
  {
    pattern: "〜か",
    meaning: "Partikel pembentuk kalimat tanya",
    structure: "Kalimat + か？",
    explanation:
      "Partikel 「か」 diletakkan di akhir kalimat untuk mengubahnya menjadi kalimat tanya, menggantikan fungsi tanda tanya dalam bahasa lisan formal. Cukup tambahkan 「か」 di akhir kalimat pernyataan tanpa mengubah urutan kata (berbeda dengan bahasa Inggris yang membalik struktur kalimat). Contoh: 学生です → 学生ですか (apakah [dia] pelajar?).",
    tips: "「か」 juga dipakai dalam kalimat tanya tersemat seperti 「〜かどうかわかりません」 (tidak tahu apakah... atau tidak), serta bisa dipakai untuk menyebutkan pilihan seperti 「AかBか」 (A atau B).",
    example: "これは何ですか。",
    trans: "Ini apa?",
  },
  {
    pattern: "〜ね",
    meaning: "Partikel akhir untuk meminta persetujuan/konfirmasi ('...kan?')",
    structure: "Kalimat + ね",
    explanation:
      "Partikel 「ね」 diletakkan di akhir kalimat untuk mencari persetujuan, konfirmasi, atau sekadar berbagi perasaan dengan lawan bicara, mirip dengan '...ya?' atau '...kan?' dalam bahasa Indonesia. Sering dipakai saat berkomentar tentang cuaca, penampilan, atau hal yang bisa langsung dirasakan bersama, misalnya いい天気ですね (cuacanya bagus ya).",
    tips: "Menambahkan 「ね」 membuat kalimat terasa lebih hangat dan ramah karena mengajak lawan bicara untuk sepakat, bukan sekadar menyatakan fakta secara sepihak.",
    example: "今日は暑いですね。",
    trans: "Hari ini panas ya.",
  },
  {
    pattern: "〜よ",
    meaning: "Partikel akhir untuk penegasan/memberi informasi baru",
    structure: "Kalimat + よ",
    explanation:
      "Partikel 「よ」 diletakkan di akhir kalimat untuk menegaskan suatu informasi kepada lawan bicara, terutama saat pembicara yakin lawan bicara belum tahu hal tersebut. Berbeda dengan 「ね」 yang mencari kesepakatan, 「よ」 lebih ke arah memberi tahu dengan percaya diri, misalnya あの店は美味しいですよ (toko itu enak lho).",
    tips: "Hati-hati memakai 「よ」 pada situasi formal karena bisa terkesan menggurui; gunakan secukupnya, terutama pada percakapan santai.",
    example: "もう時間ですよ。",
    trans: "Sudah waktunya lho.",
  },
  {
    pattern: "辞書形 (Bentuk Kamus)",
    meaning: "Bentuk dasar/kasual kata kerja (seperti tercantum di kamus)",
    structure:
      "Akhiran kata kerja grup 1: ~u, grup 2: ~eru/~iru, grup 3: する/来る",
    explanation:
      "Bentuk kamus adalah bentuk paling dasar suatu kata kerja, seperti yang tercantum dalam kamus, dan dipakai dalam percakapan kasual dengan teman dekat atau keluarga menggantikan bentuk 「〜ます」. Bentuk ini juga menjadi dasar untuk membentuk pola tata bahasa lain seperti 「〜ことができる」 dan 「〜前に」. Contoh: 食べます (sopan) ↔ 食べる (kamus/kasual).",
    tips: "Menguasai bentuk kamus sangat penting karena banyak pola tata bahasa level N5-N4 yang menempel langsung pada bentuk ini, bukan pada bentuk 「〜ます」.",
    example: "毎日日本語を勉強する。",
    trans: "Belajar bahasa Jepang setiap hari. (kasual)",
  },
  {
    pattern: "〜ない",
    meaning: "Bentuk negatif kasual kata kerja",
    structure: "Kata Kerja (bentuk ~nai)",
    explanation:
      "Bentuk negatif kasual dari kata kerja, dipakai dalam percakapan santai menggantikan 「〜ません」. Cara pembentukannya berbeda tiap grup kata kerja: grup 1 mengubah akhiran 'u' menjadi 'a' lalu tambah ない (行く→行かない), grup 2 membuang る lalu tambah ない (食べる→食べない), sedangkan grup 3 bersifat khusus (する→しない, 来る→来ない).",
    tips: "Bentuk 「〜ない」 mengikuti pola konjugasi kata sifat-i, sehingga bisa diubah lagi menjadi 「〜なかった」 (lampau negatif kasual) atau 「〜ないで」 (tanpa melakukan...).",
    example: "今日は勉強しない。",
    trans: "Hari ini tidak belajar. (kasual)",
  },
  {
    pattern: "〜ないでください",
    meaning: "Tolong jangan melakukan...",
    structure: "Kata Kerja (bentuk ~nai) + でください",
    explanation:
      "Digunakan untuk meminta seseorang agar tidak melakukan sesuatu secara sopan, kebalikan dari 「〜てください」. Kata kerja diubah ke bentuk negatif (~ない) terlebih dahulu, lalu ditambah 「でください」. Contoh: 写真を撮らないでください (tolong jangan memotret) dan ここに入らないでください (tolong jangan masuk sini).",
    tips: "Sering ditemukan pada papan peringatan/instruksi di tempat umum karena nadanya sopan namun tetap tegas melarang.",
    example: "ここでたばこを吸わないでください。",
    trans: "Tolong jangan merokok di sini.",
  },
  {
    pattern: "〜たり〜たりする",
    meaning: "Kadang..., kadang... (menyebutkan contoh kegiatan)",
    structure:
      "Kata Kerja (bentuk ~ta) + り + Kata Kerja (bentuk ~ta) + りする",
    explanation:
      "Dipakai untuk menyebutkan beberapa contoh kegiatan yang dilakukan (tidak berurutan secara pasti, dan tidak lengkap — hanya sebagian dari banyak kegiatan), mirip 'kadang melakukan ini, kadang itu'. Bentuk kata kerja yang dipakai sama dengan bentuk lampau kasual (~た) namun ditambah り. Contoh: 週末は本を読んだり、映画を見たりします (akhir pekan kadang membaca buku, kadang menonton film).",
    tips: "Pola ini cocok dipakai saat menjelaskan kegiatan sehari-hari atau hobi secara umum tanpa perlu menyebutkan urutan waktu yang tepat.",
    example: "公園で走ったり歩いたりします。",
    trans: "Di taman kadang berlari, kadang berjalan.",
  },
  {
    pattern: "〜てから",
    meaning: "Setelah melakukan... (baru kemudian)",
    structure: "Kata Kerja (bentuk ~te) + から",
    explanation:
      "Dipakai untuk menyatakan urutan kejadian, yaitu suatu tindakan dilakukan terlebih dahulu, baru setelah itu tindakan berikutnya terjadi. Menekankan urutan waktu yang jelas, lebih kuat daripada sekadar menyambung kalimat dengan bentuk ~te biasa. Contoh: 手を洗ってから、食べます (mencuci tangan dulu, baru makan).",
    tips: "Berbeda dengan 「〜た後で」 yang maknanya mirip, 「〜てから」 sedikit lebih menekankan bahwa tindakan kedua adalah kelanjutan langsung/bergantung pada selesainya tindakan pertama.",
    example: "宿題をしてから、遊びます。",
    trans: "Setelah mengerjakan PR, baru bermain.",
  },
  {
    pattern: "〜前に",
    meaning: "Sebelum melakukan...",
    structure: "Kata Kerja (bentuk kamus) + 前に  /  Kata Benda + の前に",
    explanation:
      "Dipakai untuk menyatakan bahwa suatu tindakan dilakukan sebelum tindakan lain, dengan kata kerja pada klausa pertama tetap dalam bentuk kamus (bukan bentuk lampau), meskipun kalimat secara keseluruhan bermakna lampau. Contoh: 寝る前に、歯を磨きます (sebelum tidur, gosok gigi). Untuk kata benda, tambahkan の, misalnya 食事の前に (sebelum makan).",
    tips: "Kata kerja sebelum 前に SELALU dalam bentuk kamus, tidak peduli apakah kalimatnya tentang masa lalu, sekarang, atau masa depan.",
    example: "食べる前に手を洗います。",
    trans: "Sebelum makan, cuci tangan.",
  },
  {
    pattern: "〜た後で",
    meaning: "Setelah/sesudah melakukan...",
    structure: "Kata Kerja (bentuk ~ta) + 後で  /  Kata Benda + の後で",
    explanation:
      "Kebalikan dari 「〜前に」, pola ini dipakai untuk menyatakan bahwa suatu tindakan dilakukan setelah tindakan lain selesai. Kata kerja pada klausa pertama harus dalam bentuk lampau (~ta), berbeda dengan 「〜前に」 yang memakai bentuk kamus. Contoh: 宿題をした後で、テレビを見ます (setelah mengerjakan PR, menonton TV).",
    tips: "Ingat aturan penting: 前に pakai bentuk kamus, sedangkan 後で pakai bentuk lampau (~た) — kebalikan yang sering tertukar oleh pembelajar pemula.",
    example: "仕事をした後で、休みます。",
    trans: "Setelah bekerja, istirahat.",
  },
  {
    pattern: "〜ながら",
    meaning: "Sambil melakukan... (dua kegiatan bersamaan)",
    structure: "Kata Kerja (bentuk ~masu, tanpa ます) + ながら",
    explanation:
      "Dipakai untuk menyatakan dua tindakan yang dilakukan bersamaan oleh subjek yang sama, dengan tindakan setelah ながら sebagai kegiatan utama. Kata kerja pertama diambil bentuk ~masu-nya lalu dibuang ます-nya, kemudian ditambah ながら. Contoh: 音楽を聞きながら、勉強します (belajar sambil mendengarkan musik).",
    tips: "Kedua tindakan harus dilakukan oleh orang yang sama pada waktu yang sama persis — tidak bisa dipakai jika pelakunya berbeda.",
    example: "テレビを見ながら、ご飯を食べます。",
    trans: "Makan sambil menonton TV.",
  },
  {
    pattern: "〜なければならない",
    meaning: "Harus melakukan...",
    structure: "Kata Kerja (bentuk ~nai, ganti ~i jadi ~ければ) + ならない",
    explanation:
      "Dipakai untuk menyatakan keharusan atau kewajiban, setara 'harus...'. Secara harfiah bermakna 'kalau tidak melakukan..., tidak akan baik-baik saja'. Bentuk lengkapnya cukup panjang, sehingga dalam percakapan santai sering disingkat menjadi 「〜なきゃ」. Contoh: 明日、早く起きなければならない (besok harus bangun pagi-pagi).",
    tips: "Bentuk sopannya adalah 「〜なければなりません」; versi singkat kasual yang sering didengar dalam percakapan sehari-hari adalah 「〜なきゃ」 atau 「〜ないと」.",
    example: "薬を飲まなければならない。",
    trans: "Harus minum obat.",
  },
  {
    pattern: "〜なくてもいい",
    meaning: "Tidak perlu melakukan...",
    structure: "Kata Kerja (bentuk ~nai, ganti ~ない jadi ~なくて) + もいい",
    explanation:
      "Kebalikan dari 「〜なければならない」, pola ini dipakai untuk menyatakan bahwa suatu tindakan tidak wajib dilakukan, setara 'tidak perlu...' atau 'tidak usah...'. Secara harfiah berarti 'walaupun tidak melakukan..., itu tetap baik-baik saja'. Contoh: 今日は学校に行かなくてもいいです (hari ini tidak perlu pergi ke sekolah).",
    tips: "Jangan disamakan dengan 「〜てはいけない」 (dilarang melakukan) — 「〜なくてもいい」 artinya bebas memilih, bukan larangan.",
    example: "明日は早く来なくてもいいです。",
    trans: "Besok tidak perlu datang pagi-pagi.",
  },
  {
    pattern: "〜ことができる",
    meaning: "Bisa/mampu melakukan...",
    structure: "Kata Kerja (bentuk kamus) + ことができる",
    explanation:
      "Dipakai untuk menyatakan kemampuan atau kemungkinan melakukan sesuatu, setara 'bisa/mampu...' dalam bahasa Indonesia. Secara harfiah berarti 'hal melakukan... bisa dilakukan'. Kata kerja yang dipakai harus dalam bentuk kamus. Contoh: 日本語を話すことができます (bisa berbicara bahasa Jepang).",
    tips: "Untuk kata kerja tertentu, ada bentuk potensial yang lebih ringkas (misalnya 話せる = 話すことができる), namun pola 「〜ことができる」 lebih mudah dipakai secara konsisten untuk semua kata kerja di tahap awal belajar.",
    example: "自転車に乗ることができます。",
    trans: "Bisa naik sepeda.",
  },
  {
    pattern: "〜つもりだ",
    meaning: "Berniat/berencana melakukan...",
    structure: "Kata Kerja (bentuk kamus) + つもりだ",
    explanation:
      "Dipakai untuk menyatakan niat atau rencana pembicara (atau menanyakan niat orang lain) untuk melakukan sesuatu di masa depan, dengan tingkat kepastian yang cukup kuat sebagai keputusan pribadi. Kata kerja yang dipakai dalam bentuk kamus. Contoh: 来年、日本へ行くつもりです (tahun depan berniat pergi ke Jepang). Untuk niat 'tidak akan melakukan', gunakan bentuk kamus negatif: 行かないつもりです.",
    tips: "Berbeda dengan 「〜たい」 yang menyatakan keinginan/harapan, 「〜つもりだ」 menyatakan rencana/keputusan yang sudah lebih pasti.",
    example: "夏休みに国へ帰るつもりです。",
    trans: "Berencana pulang kampung saat libur musim panas.",
  },
  {
    pattern: "〜くない (negatif adj-i)",
    meaning: "Bentuk negatif kata sifat-i",
    structure: "Kata Sifat-i (buang い) + くない",
    explanation:
      "Untuk membuat bentuk negatif dari kata sifat-i (adjektiva yang berakhiran い), buang huruf い terakhir lalu tambahkan 「くない」. Contoh: 高い→高くない (tidak tinggi/mahal), 大きい→大きくない (tidak besar). Perkecualian khusus: 良い (bagus) berubah menjadi 良くない, mengambil bentuk dasar よい, bukan langsung dari いい.",
    tips: "Bentuk sopannya cukup tambahkan です di akhir: 高くないです, atau gunakan bentuk yang lebih formal 高くありません.",
    example: "この本は面白くないです。",
    trans: "Buku ini tidak menarik.",
  },
  {
    pattern: "〜じゃない / ではない (negatif adj-na/kata benda)",
    meaning: "Bentuk negatif kata sifat-na dan kata benda",
    structure:
      "Kata Sifat-na/Kata Benda + じゃない (kasual) / ではない (formal)",
    explanation:
      "Untuk membuat bentuk negatif dari kata sifat-na (misalnya 元気, 静か) maupun kata benda (misalnya 学生), cukup tambahkan 「じゃない」 (kasual) atau 「ではない」 (lebih formal/tertulis) — TANPA mengubah bentuk kata sifat-na/benda itu sendiri. Contoh: 元気→元気じゃない (tidak sehat), 学生→学生じゃない (bukan pelajar).",
    tips: "Bentuk sopannya adalah 「〜じゃないです」 atau 「〜じゃありません」 — keduanya sama-sama umum dipakai dalam percakapan sopan sehari-hari.",
    example: "彼は先生じゃないです。",
    trans: "Dia bukan guru.",
  },
  {
    pattern: "〜くて / 〜で (menyambung kata sifat)",
    meaning: "Menghubungkan dua kata sifat atau lebih dalam satu kalimat",
    structure:
      "Kata Sifat-i (buang い) + くて  /  Kata Sifat-na/Kata Benda + で",
    explanation:
      "Dipakai untuk menyambung dua kata sifat (atau lebih) dalam satu kalimat, mirip kata 'dan' yang menghubungkan sifat-sifat tersebut. Untuk kata sifat-i, buang い lalu tambah くて (安い→安くて). Untuk kata sifat-na dan kata benda, cukup tambahkan で (静か→静かで, 学生→学生で). Contoh: この店は安くて美味しいです (toko ini murah dan enak).",
    tips: "Urutan penyambungan bebas asalkan masuk akal secara makna; pola ini juga bisa menyambung dua klausa yang menjelaskan alasan/sebab secara ringan.",
    example: "この部屋は広くて明るいです。",
    trans: "Kamar ini luas dan terang.",
  },
  {
    pattern: "〜は〜より〜 (perbandingan)",
    meaning: "A lebih ... dibanding B",
    structure: "A + は + B + より + Kata Sifat",
    explanation:
      "Pola dasar untuk membandingkan dua hal secara langsung, dengan A sebagai subjek yang dinilai dan B sebagai pembanding. Secara harfiah berarti 'A, dibanding B, adalah [sifat]'. Contoh: この本はあの本より面白いです (buku ini lebih menarik dibanding buku itu). Untuk pertanyaan 'mana yang lebih...', gunakan pola 「AとBとどちらが〜」.",
    tips: "Tidak ada perubahan bentuk kata sifat komparatif seperti dalam bahasa Inggris (-er/more); cukup tambahkan より setelah objek pembanding.",
    example: "今日は昨日より寒いです。",
    trans: "Hari ini lebih dingin dibanding kemarin.",
  },
  {
    pattern: "〜の中で一番〜",
    meaning: "Paling ... di antara semua...",
    structure: "Kelompok + の中で + 一番 + Kata Sifat",
    explanation:
      "Dipakai untuk menyatakan sesuatu yang paling unggul dalam suatu sifat, di antara sekelompok pilihan (superlatif). 「一番」 berarti 'nomor satu/paling', dan 「〜の中で」 menunjukkan cakupan/kelompok pembandingnya. Contoh: 果物の中で、りんごが一番好きです (di antara buah-buahan, saya paling suka apel).",
    tips: "Untuk kelompok berjumlah dua saja, gunakan pola perbandingan biasa (〜より); pola 一番 baru dipakai jika pilihannya tiga atau lebih.",
    example: "クラスの中で田中さんが一番背が高いです。",
    trans: "Di antara sekelas, Tanaka paling tinggi.",
  },
  {
    pattern: "あります / います",
    meaning: "Ada (menyatakan keberadaan benda mati / makhluk hidup)",
    structure: "Tempat + に + Benda/Makhluk + が + あります/います",
    explanation:
      "Dipakai untuk menyatakan keberadaan sesuatu di suatu tempat. 「あります」 dipakai untuk benda mati/tidak bergerak sendiri (buku, meja, gedung), sedangkan 「います」 dipakai untuk makhluk hidup yang bisa bergerak sendiri (orang, hewan). Contoh: 机の上に本があります (di atas meja ada buku); 部屋に猫がいます (di kamar ada kucing).",
    tips: "Pola ini berbeda dari 「〜は〜です」: あります/います fokus pada LOKASI keberadaan, bukan sekadar identitas suatu benda.",
    example: "公園に子供がいます。",
    trans: "Di taman ada anak-anak.",
  },
  {
    pattern: "〜でしょう",
    meaning: "Mungkin/perkiraan (...kan? / mungkin...)",
    structure: "Kata Kerja/Sifat/Benda (bentuk kamus, tanpa です) + でしょう",
    explanation:
      "Dipakai untuk menyatakan dugaan atau perkiraan pembicara terhadap sesuatu yang belum pasti, setara 'mungkin...' atau 'kemungkinan besar...'. Bisa juga dipakai dengan intonasi naik untuk mencari konfirmasi, mirip 「〜ね」 namun lebih formal, misalnya 明日は雨でしょう (besok mungkin hujan).",
    tips: "Bentuk kasualnya adalah 「〜だろう」, sering dipakai laki-laki dalam percakapan santai atau saat bicara pada diri sendiri.",
    example: "明日は晴れでしょう。",
    trans: "Besok mungkin cerah.",
  },
  {
    pattern: "〜と思う",
    meaning: "Saya pikir.../Menurut saya...",
    structure: "Kalimat (bentuk kamus/kasual) + と思う",
    explanation:
      "Dipakai untuk menyatakan pendapat, pikiran, atau perkiraan pribadi pembicara. Kalimat sebelum と思う umumnya memakai bentuk kasual (bukan bentuk sopan ~ます/~です), meskipun kalimat secara keseluruhan tetap bisa diakhiri dengan sopan (と思います). Contoh: 明日は雨だと思います (saya pikir besok akan hujan).",
    tips: "Perhatikan penggunaan 「だ」 sebelum と思う saat kalimatnya berakhiran kata benda atau kata sifat-na, misalnya 元気だと思います (saya pikir dia sehat).",
    example: "この映画は面白いと思います。",
    trans: "Saya pikir film ini menarik.",
  },
  {
    pattern: "〜ませんか",
    meaning: "Ajakan sopan (tidakkah kita...?)",
    structure: "Kata Kerja (bentuk ~masu) + ませんか",
    explanation:
      "Dipakai untuk mengajak seseorang melakukan sesuatu bersama secara sopan dan rendah hati, secara harfiah bertanya 'tidakkah kita melakukan...?'. Terasa lebih sopan dan memberi ruang penolakan dibanding 「〜ましょう」. Contoh: 一緒にご飯を食べませんか (maukah makan bersama?).",
    tips: "Cocok dipakai saat mengajak orang yang baru dikenal atau lebih tua, karena tidak terkesan memaksa.",
    example: "週末、映画を見に行きませんか。",
    trans: "Akhir pekan, mau nonton film bersama?",
  },
  {
    pattern: "〜がほしい",
    meaning: "Ingin memiliki... (untuk kata benda)",
    structure: "Kata Benda + が + ほしい",
    explanation:
      "Dipakai untuk menyatakan keinginan memiliki suatu benda, berbeda dengan 「〜たい」 yang dipakai untuk keinginan MELAKUKAN suatu tindakan. 「ほしい」 sendiri berkonjugasi seperti kata sifat-i. Contoh: 新しいパソコンがほしいです (ingin punya komputer baru).",
    tips: "Sama seperti 「〜たい」, pola ini secara alami hanya dipakai untuk keinginan diri sendiri; untuk orang ketiga biasanya dipakai bentuk 「〜がほしがっている」.",
    example: "私は車がほしいです。",
    trans: "Saya ingin punya mobil.",
  },
  {
    pattern: "〜すぎる",
    meaning: "Terlalu...",
    structure:
      "Kata Sifat-i (buang い)/Kata Sifat-na/Kata Kerja (bentuk ~masu, tanpa ます) + すぎる",
    explanation:
      "Dipakai untuk menyatakan bahwa sesuatu berlebihan atau melampaui batas wajar, setara 'terlalu...'. Bisa menempel pada kata sifat-i (buang い), kata sifat-na (langsung), maupun kata kerja (bentuk ~masu tanpa ます). Contoh: 高い→高すぎる (terlalu mahal), 食べる→食べすぎる (makan terlalu banyak/berlebihan).",
    tips: "Kata 「すぎる」 sendiri berkonjugasi seperti kata kerja grup 2 biasa, sehingga bisa diubah menjadi すぎました (lampau) atau すぎない (negatif).",
    example: "昨日、お酒を飲みすぎました。",
    trans: "Kemarin minum alkohol terlalu banyak.",
  },
  {
    pattern: "〜そうです (kelihatannya)",
    meaning: "Kelihatannya.../Sepertinya... (berdasarkan penampilan)",
    structure: "Kata Sifat-i (buang い)/Kata Sifat-na + そうです",
    explanation:
      "Dipakai untuk menyatakan kesan atau dugaan berdasarkan apa yang terlihat sekilas oleh mata, setara 'kelihatannya...'. Menempel langsung pada kata sifat-i (buang い) atau kata sifat-na (langsung). Contoh: 美味しい→美味しそうです (kelihatannya enak), melihat makanan yang belum dicicipi.",
    tips: "Perkecualian: 良い (bagus) berubah menjadi 良さそうです, bukan 良そうです — bentuk ini agak tidak beraturan sehingga perlu dihafal.",
    example: "このケーキは美味しそうです。",
    trans: "Kue ini kelihatannya enak.",
  },
  {
    pattern: "〜でも",
    meaning: "Tapi (di awal kalimat) / atau (setelah kata tanya)",
    structure: "Kalimat1。でも、Kalimat2  /  Kata Tanya + でも",
    explanation:
      "「でも」 punya dua fungsi: (1) di awal kalimat baru, berarti 'tapi/namun', menghubungkan dua kalimat yang bertentangan, misalnya 高いです。でも、買います (mahal. Tapi, saya beli); (2) setelah kata tanya seperti 誰, 何, どこ, berarti 'siapa pun/apa pun/di mana pun' (universal), misalnya 誰でも (siapa saja boleh).",
    tips: "Untuk fungsi 'tapi' antar kalimat, 「でも」 dipakai di awal kalimat baru, berbeda dengan 「が」 yang menyambung dalam satu kalimat (高いですが、買います).",
    example: "忙しいです。でも、楽しいです。",
    trans: "Sibuk. Tapi menyenangkan.",
  },
  {
    pattern: "これ/それ/あれ/どれ",
    meaning:
      "Ini/itu (dekat lawan bicara)/itu (jauh)/yang mana (kata ganti benda)",
    structure:
      "Berdiri sendiri sebagai kata benda (tanpa diikuti kata benda lain)",
    explanation:
      "Kelompok kata tunjuk yang dipakai untuk MENGGANTIKAN suatu benda tanpa menyebutkannya lagi (berdiri sendiri sebagai subjek/objek kalimat). 「これ」 = benda dekat pembicara, 「それ」 = benda dekat lawan bicara, 「あれ」 = benda jauh dari keduanya, 「どれ」 = pertanyaan 'yang mana'. Contoh: これは私の本です (ini buku saya).",
    tips: "Jangan dicampur dengan この/その/あの/どの yang HARUS diikuti kata benda lain (misalnya この本 = buku ini) — これ berdiri sendiri, この tidak bisa berdiri sendiri.",
    example: "それは何ですか。",
    trans: "Itu apa?",
  },
  {
    pattern: "この/その/あの/どの",
    meaning: "...ini/...itu (dekat lawan bicara)/...itu (jauh)/...yang mana",
    structure: "この/その/あの/どの + Kata Benda",
    explanation:
      "Kelompok kata tunjuk yang SELALU harus diikuti oleh kata benda setelahnya (tidak bisa berdiri sendiri), berbeda dari これ/それ/あれ/どれ. 「この」 = ...ini (dekat pembicara), 「その」 = ...itu (dekat lawan bicara), 「あの」 = ...itu (jauh dari keduanya), 「どの」 = ...yang mana. Contoh: この本は面白いです (buku ini menarik).",
    tips: "Aturan mudah mengingat: kalau setelah kata tunjuknya langsung ada kata benda, pakai この/その/あの/どの; kalau berdiri sendiri, pakai これ/それ/あれ/どれ.",
    example: "あの人は先生です。",
    trans: "Orang itu (di sana) adalah guru.",
  },
  {
    pattern: "ここ/そこ/あそこ/どこ",
    meaning: "Sini/situ (dekat lawan bicara)/sana (jauh)/di mana",
    structure: "Berdiri sendiri sebagai kata benda penunjuk tempat",
    explanation:
      "Kelompok kata tunjuk khusus untuk TEMPAT. 「ここ」 = di sini (dekat pembicara), 「そこ」 = di situ (dekat lawan bicara), 「あそこ」 = di sana (jauh dari keduanya), 「どこ」 = di mana (pertanyaan). Contoh: 駅はどこですか (stasiunnya di mana?) → あそこです (di sana).",
    tips: "Pola ini satu rangkaian dengan これ/この dan だれ/なに — semuanya mengikuti sistem 'ko-so-a-do' (dekat pembicara / dekat lawan bicara / jauh / pertanyaan) yang konsisten dalam bahasa Jepang.",
    example: "トイレはそこです。",
    trans: "Toiletnya di situ.",
  },
  {
    pattern: "〜んです",
    meaning: "Menjelaskan alasan/latar belakang suatu situasi",
    structure:
      "Kata Kerja/Sifat (bentuk kasual) + んです  /  Kata Benda/Sifat-na + なんです",
    explanation:
      "Dipakai untuk memberi penjelasan lebih lanjut tentang suatu situasi, alasan, atau latar belakang yang sedang dibicarakan — sering muncul saat menjawab pertanyaan 'kenapa?' atau saat memberi alasan atas suatu keadaan yang terlihat oleh lawan bicara. Kata kerja/sifat-i memakai bentuk kasual langsung + んです, sedangkan kata benda/sifat-na perlu tambahan な sebelum んです. Contoh: 顔色が悪いですね。「風邪なんです」 (wajahmu pucat ya. 'Soalnya saya sedang flu').",
    tips: "Pola ini memberi nuansa 'penjelasan personal' yang lebih hangat dibanding kalimat biasa, dan sering dipakai dalam percakapan sehari-hari untuk memberi alasan.",
    example: "今日は休むんです。",
    trans: "Hari ini saya izin (soalnya begini ceritanya).",
  },
  {
    pattern: "〜ましょうか",
    meaning: "Menawarkan bantuan (Mari saya...?)",
    structure: "Kata Kerja (bentuk ~masu) + ましょうか",
    explanation:
      "Dipakai untuk menawarkan bantuan kepada lawan bicara secara sopan, setara 'mari saya...?' atau 'perlukah saya...?'. Berbeda dari 「〜ましょう」 yang mengajak melakukan bersama, 「〜ましょうか」 lebih menekankan tawaran bantuan sepihak dari pembicara untuk lawan bicara. Contoh: 荷物を持ちましょうか (mari saya bawakan barangnya?).",
    tips: "Nada suara naik di akhir kalimat (seperti pertanyaan) sangat penting untuk membedakan tawaran ini dari ajakan biasa.",
    example: "窓を閉めましょうか。",
    trans: "Mari saya tutupkan jendelanya?",
  },
];

// READING N5
const READING_DATA = [
  {
    text: "私は毎朝6時に起きます。朝ごはんを食べて、7時に家を出ます。学校まで歩いて30分かかります。",
    questions: [
      {
        text: "この人は毎朝何時に起きますか？",
        options: ["5時", "6時", "7時", "8時"],
        correct: 1,
      },
      {
        text: "学校までどのくらいかかりますか？",
        options: ["15分", "20分", "30分", "40分"],
        correct: 2,
      },
    ],
  },
  {
    text: "私の家族は4人です。父と母と妹と私です。父は会社員で、母は看護師です。妹は小学生です。",
    questions: [
      {
        text: "家族は何人ですか？",
        options: ["3人", "4人", "5人", "6人"],
        correct: 1,
      },
      {
        text: "母の仕事は何ですか？",
        options: ["会社員", "看護師", "先生", "主婦"],
        correct: 1,
      },
    ],
  },
  {
    text: "今日は日曜日です。私は午前中に掃除をしました。午後は友達と映画を見に行きます。",
    questions: [
      {
        text: "今日は何曜日ですか？",
        options: ["土曜日", "日曜日", "月曜日", "金曜日"],
        correct: 1,
      },
      {
        text: "午後は何をしますか？",
        options: ["掃除", "映画を見る", "勉強", "買い物"],
        correct: 1,
      },
    ],
  },
];

// ==================== STORAGE ====================

// Pastikan struktur progress selalu lengkap & valid, walau data tersimpan
// rusak/tidak lengkap. Data yang masih valid tetap dipertahankan,
// hanya field yang bermasalah yang dikembalikan ke nilai default.
function normalizeProgress(data) {
  const safe = {
    learnedVocab: [],
    learnedKanji: [],
    learnedGrammar: [],
    quizDone: 0,
  };

  if (data && typeof data === "object") {
    if (Array.isArray(data.learnedVocab)) safe.learnedVocab = data.learnedVocab;
    if (Array.isArray(data.learnedKanji)) safe.learnedKanji = data.learnedKanji;
    if (Array.isArray(data.learnedGrammar))
      safe.learnedGrammar = data.learnedGrammar;
    if (typeof data.quizDone === "number" && !isNaN(data.quizDone))
      safe.quizDone = data.quizDone;
  }

  return safe;
}

function loadProgress() {
  let raw = null;
  try {
    raw = JSON.parse(localStorage.getItem("n5_progress"));
  } catch (e) {
    console.error(
      "⚠️ Data n5_progress rusak, memakai data default agar halaman tetap bisa dipakai:",
      e,
    );
  }
  return normalizeProgress(raw);
}

function saveProgress() {
  try {
    localStorage.setItem("n5_progress", JSON.stringify(progress));
  } catch (e) {
    console.error("⚠️ Gagal menyimpan progress ke localStorage:", e);
  }
}

let progress = loadProgress();

let currentVocabFilter = "all";

// ==================== RENDER FUNCTIONS ====================

function renderVocab() {
  console.log("🔄 renderVocab() dipanggil");

  let filtered = VOCAB_DATA;
  if (currentVocabFilter !== "all") {
    filtered = VOCAB_DATA.filter((v) => v.type === currentVocabFilter);
  }

  const searchTerm =
    document.getElementById("vocab-search")?.value.toLowerCase() || "";
  if (searchTerm) {
    filtered = filtered.filter(
      (v) =>
        v.jp.includes(searchTerm) ||
        v.reading.includes(searchTerm) ||
        v.meaning.toLowerCase().includes(searchTerm),
    );
  }

  const container = document.getElementById("vocab-list");
  if (!container) {
    console.error("❌ Element #vocab-list tidak ditemukan!");
    return;
  }

  const countEl = document.getElementById("vocab-count");
  if (countEl) countEl.innerText = `${filtered.length} kata`;

  console.log(`📊 Menampilkan ${filtered.length} kosakata`);

  container.innerHTML = filtered
    .map(
      (v) => `
    <div class="vocab-card ${progress.learnedVocab.includes(v.jp) ? "learned" : ""}">
      <div class="vocab-jp">${v.jp}</div>
      <div class="vocab-reading">${v.reading}</div>
      <div class="vocab-meaning">${v.meaning}</div>
      <div class="vocab-example">例: ${v.example}</div>
      <button class="btn-learn" onclick="toggleLearn('vocab','${v.jp}')">
        ${progress.learnedVocab.includes(v.jp) ? "✓ Sudah" : "+ Tandai"}
      </button>
    </div>
  `,
    )
    .join("");
}

function renderKanji() {
  console.log("🔄 renderKanji() dipanggil");

  const search =
    document.getElementById("kanji-search")?.value.toLowerCase() || "";
  const filtered = KANJI_DATA.filter(
    (k) => k.char.includes(search) || k.meaning.toLowerCase().includes(search),
  );

  const container = document.getElementById("kanji-list");
  if (!container) {
    console.error("❌ Element #kanji-list tidak ditemukan!");
    return;
  }

  const countEl = document.getElementById("kanji-count");
  if (countEl) countEl.innerText = `${filtered.length} kanji`;

  console.log(`📊 Menampilkan ${filtered.length} kanji`);

  container.innerHTML = filtered
    .map(
      (k) => `
    <div class="kanji-card ${progress.learnedKanji.includes(k.char) ? "learned" : ""}">
      <div class="kanji-char">${k.char}</div>
      <div class="kanji-reading"><span>On: ${k.on}</span> <span>Kun: ${k.kun}</span></div>
      <div class="kanji-meaning">${k.meaning}</div>
      ${
        k.explanation
          ? `<div class="kanji-explanation" style="font-size:0.83rem;line-height:1.6;margin-top:0.4rem;opacity:0.9;">${k.explanation}</div>`
          : ""
      }
      <div class="kanji-examples">📝 ${k.examples.join(", ")}</div>
      <button class="btn-learn" onclick="toggleLearn('kanji','${k.char}')">
        ${progress.learnedKanji.includes(k.char) ? "✓ Sudah" : "+ Tandai"}
      </button>
    </div>
  `,
    )
    .join("");
}

function renderGrammar() {
  console.log("🔄 renderGrammar() dipanggil");

  const search =
    document.getElementById("bunpou-search")?.value.toLowerCase() || "";
  const filtered = GRAMMAR_DATA.filter(
    (g) =>
      g.pattern.includes(search) || g.meaning.toLowerCase().includes(search),
  );

  const container = document.getElementById("bunpou-list");
  if (!container) {
    console.error("❌ Element #bunpou-list tidak ditemukan!");
    return;
  }

  const countEl = document.getElementById("bunpou-count");
  if (countEl) countEl.innerText = `${filtered.length} pola`;

  console.log(`📊 Menampilkan ${filtered.length} grammar`);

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
      <div style="font-size:0.75rem;color:var(--muted);margin-top:0.5rem;">例: ${g.example} — ${g.trans}</div>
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
}

function renderReading() {
  console.log("🔄 renderReading() dipanggil");

  const container = document.getElementById("dokkai-container");
  if (!container) {
    console.error("❌ Element #dokkai-container tidak ditemukan!");
    return;
  }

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

  console.log(`📊 Menampilkan ${READING_DATA.length} teks bacaan`);
}

// ==================== TOGGLE LEARN ====================

function toggleLearn(type, id) {
  let arr;
  if (type === "vocab") arr = progress.learnedVocab;
  else if (type === "kanji") arr = progress.learnedKanji;
  else arr = progress.learnedGrammar;

  const idx = arr.indexOf(id);
  if (idx === -1) arr.push(id);
  else arr.splice(idx, 1);

  saveProgress();
  renderVocab();
  renderKanji();
  renderGrammar();
}

// ==================== CHECK DOKKAI ====================

function checkDokkaiAnswers() {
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

  progress.quizDone = (progress.quizDone || 0) + 1;
  saveProgress();

  alert(
    `📊 Skor Membaca: ${correct}/${total} (${Math.round((correct / total) * 100)}%)\n\n✅ Quiz ke-${progress.quizDone} selesai!`,
  );
}

// ==================== INIT ====================

function init() {
  console.log("🚀 N5.js init() dipanggil");

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      document
        .querySelectorAll(".tab-section")
        .forEach((s) => s.classList.remove("active"));
      document
        .getElementById(`tab-${this.dataset.tab}`)
        .classList.add("active");
      if (this.dataset.tab === "dokkai") renderReading();
    });
  });

  // Level filter
  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".level-btn")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      currentVocabFilter = this.dataset.level;
      renderVocab();
    });
  });

  // Search
  document
    .getElementById("vocab-search")
    ?.addEventListener("input", renderVocab);
  document
    .getElementById("kanji-search")
    ?.addEventListener("input", renderKanji);
  document
    .getElementById("bunpou-search")
    ?.addEventListener("input", renderGrammar);

  // Render semua
  renderVocab();
  renderKanji();
  renderGrammar();
  renderReading();

  console.log("✅ N5.js init() selesai");
}

// Jalankan saat DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
