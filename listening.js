// ══════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════

const VOCAB_CATS = {
  // N5
  "Kata Kerja": {
    level: "N5",
    desc: "Kosakata kata kerja (doushi) level N5",
    items: [
      { jp: "いく", romaji: "Iku", meaning: "Pergi" },
      { jp: "くる", romaji: "Kuru", meaning: "Datang" },
      { jp: "かえる", romaji: "Kaeru", meaning: "Pulang / Kembali" },
      { jp: "たべる", romaji: "Taberu", meaning: "Makan" },
      { jp: "のむ", romaji: "Nomu", meaning: "Minum" },
      { jp: "みる", romaji: "Miru", meaning: "Melihat / Menonton" },
      { jp: "きく", romaji: "Kiku", meaning: "Mendengar / Bertanya" },
      { jp: "はなす", romaji: "Hanasu", meaning: "Berbicara" },
      { jp: "よむ", romaji: "Yomu", meaning: "Membaca" },
      { jp: "かく", romaji: "Kaku", meaning: "Menulis" },
      { jp: "する", romaji: "Suru", meaning: "Melakukan" },
      { jp: "ある", romaji: "Aru", meaning: "Ada (benda mati)" },
      { jp: "いる", romaji: "Iru", meaning: "Ada (makhluk hidup)" },
      { jp: "かう", romaji: "Kau", meaning: "Membeli" },
      { jp: "うる", romaji: "Uru", meaning: "Menjual" },
      { jp: "おきる", romaji: "Okiru", meaning: "Bangun tidur" },
      { jp: "ねる", romaji: "Neru", meaning: "Tidur" },
      { jp: "はたらく", romaji: "Hataraku", meaning: "Bekerja" },
      { jp: "あそぶ", romaji: "Asobu", meaning: "Bermain" },
      { jp: "わかる", romaji: "Wakaru", meaning: "Mengerti" },
    ],
  },
  "Kata Sifat I": {
    level: "N5",
    desc: "Kosakata kata sifat -i (i-keiyoushi) level N5",
    items: [
      { jp: "やすい", romaji: "Yasui", meaning: "Murah" },
      { jp: "たかい", romaji: "Takai", meaning: "Mahal / Tinggi" },
      { jp: "おおきい", romaji: "Ookii", meaning: "Besar" },
      { jp: "ちいさい", romaji: "Chiisai", meaning: "Kecil" },
      { jp: "あたらしい", romaji: "Atarashii", meaning: "Baru" },
      { jp: "ふるい", romaji: "Furui", meaning: "Lama / Tua (barang)" },
      { jp: "いい", romaji: "Ii", meaning: "Bagus" },
      { jp: "わるい", romaji: "Warui", meaning: "Buruk" },
      { jp: "おもしろい", romaji: "Omoshiroi", meaning: "Menarik" },
      { jp: "つまらない", romaji: "Tsumaranai", meaning: "Membosankan" },
      { jp: "むずかしい", romaji: "Muzukashii", meaning: "Sulit" },
      { jp: "やさしい", romaji: "Yasashii", meaning: "Mudah / Baik hati" },
      { jp: "あつい", romaji: "Atsui", meaning: "Panas" },
      { jp: "さむい", romaji: "Samui", meaning: "Dingin (udara)" },
      { jp: "つめたい", romaji: "Tsumetai", meaning: "Dingin (benda)" },
      { jp: "おいしい", romaji: "Oishii", meaning: "Enak" },
      { jp: "はやい", romaji: "Hayai", meaning: "Cepat / Awal" },
      { jp: "おそい", romaji: "Osoi", meaning: "Lambat / Terlambat" },
      { jp: "ながい", romaji: "Nagai", meaning: "Panjang" },
      { jp: "みじかい", romaji: "Mijikai", meaning: "Pendek" },
    ],
  },
  "Kata Sifat Na": {
    level: "N5",
    desc: "Kosakata kata sifat -na (na-keiyoushi) level N5",
    items: [
      { jp: "げんき", romaji: "Genki", meaning: "Sehat / Bersemangat" },
      { jp: "しずか", romaji: "Shizuka", meaning: "Tenang / Sepi" },
      { jp: "にぎやか", romaji: "Nigiyaka", meaning: "Ramai" },
      { jp: "きれい", romaji: "Kirei", meaning: "Cantik / Bersih" },
      { jp: "ゆうめい", romaji: "Yuumei", meaning: "Terkenal" },
      { jp: "しんせつ", romaji: "Shinsetsu", meaning: "Ramah / Baik hati" },
      { jp: "たいせつ", romaji: "Taisetsu", meaning: "Penting" },
      { jp: "すき", romaji: "Suki", meaning: "Suka" },
      { jp: "きらい", romaji: "Kirai", meaning: "Tidak suka / Benci" },
      { jp: "ひま", romaji: "Hima", meaning: "Senggang / Luang" },
      { jp: "べんり", romaji: "Benri", meaning: "Praktis" },
      { jp: "ふべん", romaji: "Fuben", meaning: "Tidak praktis" },
      { jp: "じょうぶ", romaji: "Joubu", meaning: "Kuat / Kokoh" },
      { jp: "たいへん", romaji: "Taihen", meaning: "Berat / Susah" },
      { jp: "すてき", romaji: "Suteki", meaning: "Bagus / Keren" },
      { jp: "じょうず", romaji: "Jouzu", meaning: "Pandai / Mahir" },
      { jp: "へた", romaji: "Heta", meaning: "Tidak pandai" },
      { jp: "かんたん", romaji: "Kantan", meaning: "Sederhana" },
      { jp: "いろいろ", romaji: "Iroiro", meaning: "Beraneka ragam" },
      { jp: "しんせん", romaji: "Shinsen", meaning: "Segar" },
    ],
  },
  "Kata Benda": {
    level: "N5",
    desc: "Kosakata kata benda (meishi) level N5",
    items: [
      { jp: "がっこう", romaji: "Gakkou", meaning: "Sekolah" },
      { jp: "せんせい", romaji: "Sensei", meaning: "Guru" },
      { jp: "がくせい", romaji: "Gakusei", meaning: "Pelajar / Mahasiswa" },
      { jp: "ほん", romaji: "Hon", meaning: "Buku" },
      { jp: "えんぴつ", romaji: "Enpitsu", meaning: "Pensil" },
      { jp: "しゅくだい", romaji: "Shukudai", meaning: "PR / Pekerjaan rumah" },
      { jp: "スーパー", romaji: "Suupaa", meaning: "Supermarket" },
      { jp: "おかね", romaji: "Okane", meaning: "Uang" },
      { jp: "でんしゃ", romaji: "Densha", meaning: "Kereta listrik" },
      { jp: "えき", romaji: "Eki", meaning: "Stasiun" },
      { jp: "バス", romaji: "Basu", meaning: "Bus" },
      { jp: "タクシー", romaji: "Takushii", meaning: "Taksi" },
      { jp: "くうこう", romaji: "Kuukou", meaning: "Bandara" },
      { jp: "みぎ", romaji: "Migi", meaning: "Kanan" },
      { jp: "あさごはん", romaji: "Asagohan", meaning: "Sarapan" },
      { jp: "ひるごはん", romaji: "Hirugohan", meaning: "Makan siang" },
      { jp: "ばんごはん", romaji: "Bangohan", meaning: "Makan malam" },
      { jp: "いえ", romaji: "Ie", meaning: "Rumah" },
      { jp: "ともだち", romaji: "Tomodachi", meaning: "Teman" },
      { jp: "しごと", romaji: "Shigoto", meaning: "Pekerjaan" },
      { jp: "にほん", romaji: "Nihon", meaning: "Jepang" },
      { jp: "にほんご", romaji: "Nihongo", meaning: "Bahasa Jepang" },
      { jp: "えいご", romaji: "Eigo", meaning: "Bahasa Inggris" },
      { jp: "いま", romaji: "Ima", meaning: "Sekarang" },
      { jp: "あした", romaji: "Ashita", meaning: "Besok" },
      { jp: "きのう", romaji: "Kinou", meaning: "Kemarin" },
      { jp: "みず", romaji: "Mizu", meaning: "Air" },
      { jp: "さかな", romaji: "Sakana", meaning: "Ikan" },
      { jp: "にく", romaji: "Niku", meaning: "Daging" },
      { jp: "やさい", romaji: "Yasai", meaning: "Sayur" },
      { jp: "くるま", romaji: "Kuruma", meaning: "Mobil" },
      { jp: "でんわ", romaji: "Denwa", meaning: "Telepon" },
      { jp: "テレビ", romaji: "Terebi", meaning: "Televisi" },
      { jp: "つくえ", romaji: "Tsukue", meaning: "Meja" },
      { jp: "いす", romaji: "Isu", meaning: "Kursi" },
      { jp: "まど", romaji: "Mado", meaning: "Jendela" },
      { jp: "かばん", romaji: "Kaban", meaning: "Tas" },
      { jp: "とけい", romaji: "Tokei", meaning: "Jam" },
      { jp: "こうえん", romaji: "Kouen", meaning: "Taman" },
      { jp: "いぬ", romaji: "Inu", meaning: "Anjing" },
    ],
  },

  // N4
  "N4_Kata Kerja": {
    level: "N4",
    desc: "Kosakata kata kerja (doushi) level N4",
    items: [
      { jp: "はじめる", romaji: "Hajimeru", meaning: "Memulai" },
      { jp: "おわる", romaji: "Owaru", meaning: "Berakhir / Selesai" },
      { jp: "つかれる", romaji: "Tsukareru", meaning: "Lelah" },
      { jp: "もらう", romaji: "Morau", meaning: "Menerima" },
      { jp: "あげる", romaji: "Ageru", meaning: "Memberi" },
      { jp: "かりる", romaji: "Kariru", meaning: "Meminjam" },
      { jp: "かす", romaji: "Kasu", meaning: "Meminjamkan" },
      { jp: "おしえる", romaji: "Oshieru", meaning: "Mengajar" },
      { jp: "ならう", romaji: "Narau", meaning: "Belajar (dari orang lain)" },
      { jp: "つづける", romaji: "Tsudukeru", meaning: "Melanjutkan" },
      { jp: "きめる", romaji: "Kimeru", meaning: "Memutuskan" },
      { jp: "かんがえる", romaji: "Kangaeru", meaning: "Berpikir" },
      { jp: "おもう", romaji: "Omou", meaning: "Berpikir / Merasa" },
      { jp: "しんじる", romaji: "Shinjiru", meaning: "Percaya" },
      { jp: "すすむ", romaji: "Susumu", meaning: "Maju / Berkembang" },
      { jp: "かわる", romaji: "Kawaru", meaning: "Berubah" },
      { jp: "かえす", romaji: "Kaesu", meaning: "Mengembalikan" },
      { jp: "たのむ", romaji: "Tanomu", meaning: "Meminta tolong" },
      {
        jp: "しらべる",
        romaji: "Shiraberu",
        meaning: "Memeriksa / Menyelidiki",
      },
      { jp: "けっこんする", romaji: "Kekkon suru", meaning: "Menikah" },
    ],
  },
  "N4_Kata Sifat I": {
    level: "N4",
    desc: "Kosakata kata sifat -i (i-keiyoushi) level N4",
    items: [
      { jp: "うつくしい", romaji: "Utsukushii", meaning: "Indah" },
      { jp: "きびしい", romaji: "Kibishii", meaning: "Tegas / Keras" },
      { jp: "やわらかい", romaji: "Yawarakai", meaning: "Lembut" },
      { jp: "かたい", romaji: "Katai", meaning: "Keras / Kaku" },
      { jp: "ふかい", romaji: "Fukai", meaning: "Dalam" },
      { jp: "あさい", romaji: "Asai", meaning: "Dangkal" },
      { jp: "ひろい", romaji: "Hiroi", meaning: "Luas" },
      { jp: "せまい", romaji: "Semai", meaning: "Sempit" },
      { jp: "おもい", romaji: "Omoi", meaning: "Berat" },
      { jp: "かるい", romaji: "Karui", meaning: "Ringan" },
      { jp: "つよい", romaji: "Tsuyoi", meaning: "Kuat" },
      { jp: "よわい", romaji: "Yowai", meaning: "Lemah" },
      { jp: "あぶない", romaji: "Abunai", meaning: "Berbahaya" },
      { jp: "うれしい", romaji: "Ureshii", meaning: "Senang" },
      { jp: "かなしい", romaji: "Kanashii", meaning: "Sedih" },
      { jp: "こわい", romaji: "Kowai", meaning: "Takut / Menakutkan" },
      { jp: "はずかしい", romaji: "Hazukashii", meaning: "Malu" },
      { jp: "さびしい", romaji: "Sabishii", meaning: "Sepi / Kesepian" },
      { jp: "ねむい", romaji: "Nemui", meaning: "Mengantuk" },
      { jp: "いたい", romaji: "Itai", meaning: "Sakit" },
    ],
  },
  "N4_Kata Sifat Na": {
    level: "N4",
    desc: "Kosakata kata sifat -na (na-keiyoushi) level N4",
    items: [
      { jp: "じゅうぶん", romaji: "Juubun", meaning: "Cukup" },
      { jp: "べんり", romaji: "Benri", meaning: "Praktis" },
      { jp: "ふべん", romaji: "Fuben", meaning: "Tidak praktis" },
      { jp: "ひつよう", romaji: "Hitsuyou", meaning: "Diperlukan" },
      { jp: "ふくざつ", romaji: "Fukuzatsu", meaning: "Rumit / Kompleks" },
      { jp: "しんぱい", romaji: "Shinpai", meaning: "Khawatir" },
      { jp: "ふあん", romaji: "Fuan", meaning: "Cemas" },
      { jp: "たいくつ", romaji: "Taikutsu", meaning: "Bosan" },
      { jp: "ねっしん", romaji: "Nesshin", meaning: "Tekun / Bersemangat" },
      { jp: "ふしぎ", romaji: "Fushigi", meaning: "Aneh / Misterius" },
      { jp: "ざんねん", romaji: "Zannen", meaning: "Sayang / Kecewa" },
      { jp: "あんしん", romaji: "Anshin", meaning: "Tenang / Lega" },
      { jp: "じゆう", romaji: "Jiyuu", meaning: "Bebas" },
      { jp: "とくい", romaji: "Tokui", meaning: "Mahir / Andal" },
      {
        jp: "にがて",
        romaji: "Nigate",
        meaning: "Tidak pandai / Kurang mahir",
      },
      { jp: "むだ", romaji: "Muda", meaning: "Sia-sia / Boros" },
      { jp: "たしか", romaji: "Tashika", meaning: "Pasti / Yakin" },
      { jp: "すなお", romaji: "Sunao", meaning: "Polos / Jujur" },
      { jp: "しょうじき", romaji: "Shoujiki", meaning: "Jujur" },
      { jp: "けんこう", romaji: "Kenkou", meaning: "Sehat" },
    ],
  },
  "N4_Kata Benda": {
    level: "N4",
    desc: "Kosakata kata benda (meishi) level N4",
    items: [
      { jp: "じゅぎょう", romaji: "Jugyou", meaning: "Pelajaran / Kelas" },
      { jp: "テスト", romaji: "Tesuto", meaning: "Ujian" },
      { jp: "せいせき", romaji: "Seiseki", meaning: "Nilai" },
      { jp: "きょうかしょ", romaji: "Kyoukasho", meaning: "Buku pelajaran" },
      { jp: "にっき", romaji: "Nikki", meaning: "Buku harian" },
      { jp: "しゅうかく", romaji: "Shuukaku", meaning: "Prestasi" },
      { jp: "ちゅうもん", romaji: "Chuumon", meaning: "Pesanan" },
      { jp: "へんぴん", romaji: "Henpin", meaning: "Pengembalian barang" },
      { jp: "しょうひん", romaji: "Shouhin", meaning: "Barang dagangan" },
      { jp: "ざいこ", romaji: "Zaiko", meaning: "Stok" },
      { jp: "れきし", romaji: "Rekishi", meaning: "Riwayat" },
      { jp: "さいふ", romaji: "Saifu", meaning: "Dompet" },
      { jp: "じどうしゃ", romaji: "Jidousha", meaning: "Mobil" },
      { jp: "じてんしゃ", romaji: "Jitensha", meaning: "Sepeda" },
      { jp: "ろせん", romaji: "Rosen", meaning: "Rute" },
      { jp: "のりば", romaji: "Noriba", meaning: "Halte / Peron" },
      { jp: "きっぷ", romaji: "Kippu", meaning: "Tiket" },
      { jp: "こうつう", romaji: "Koutsuu", meaning: "Lalu lintas" },
      { jp: "せいかつ", romaji: "Seikatsu", meaning: "Kehidupan" },
      { jp: "しゅうかん", romaji: "Shuukan", meaning: "Kebiasaan" },
      { jp: "きゅうじつ", romaji: "Kyuujitsu", meaning: "Hari libur" },
      { jp: "おんがく", romaji: "Ongaku", meaning: "Musik" },
      { jp: "えいが", romaji: "Eiga", meaning: "Film" },
      { jp: "どくしょ", romaji: "Dokusho", meaning: "Membaca" },
      { jp: "けいけん", romaji: "Keiken", meaning: "Pengalaman" },
      { jp: "きかい", romaji: "Kikai", meaning: "Kesempatan" },
      {
        jp: "ごしょうかい",
        romaji: "Go-shoukai",
        meaning: "Perkenalan (formal)",
      },
      { jp: "しんせき", romaji: "Shinseki", meaning: "Kerabat" },
      { jp: "つきあい", romaji: "Tsukiai", meaning: "Hubungan" },
      { jp: "こうさい", romaji: "Kousai", meaning: "Pergaulan" },
      { jp: "しんらい", romaji: "Shinrai", meaning: "Kepercayaan" },
      { jp: "けっこん", romaji: "Kekkon", meaning: "Pernikahan" },
      { jp: "しゃちょう", romaji: "Shachou", meaning: "Direktur" },
      { jp: "かいぎ", romaji: "Kaigi", meaning: "Rapat" },
      { jp: "よやく", romaji: "Yoyaku", meaning: "Reservasi" },
      { jp: "りょこう", romaji: "Ryokou", meaning: "Perjalanan" },
      { jp: "てんき", romaji: "Tenki", meaning: "Cuaca" },
      { jp: "きせつ", romaji: "Kisetsu", meaning: "Musim" },
      { jp: "かんこう", romaji: "Kankou", meaning: "Wisata" },
      { jp: "しょるい", romaji: "Shorui", meaning: "Dokumen" },
    ],
  },

  // N3
  "N3_Kata Kerja": {
    level: "N3",
    desc: "Kosakata kata kerja (doushi) level N3",
    items: [
      { jp: "かんじる", romaji: "Kanjiru", meaning: "Merasakan" },
      { jp: "あたえる", romaji: "Ataeru", meaning: "Memberikan" },
      { jp: "ささえる", romaji: "Sasaeru", meaning: "Mendukung" },
      { jp: "みとめる", romaji: "Mitomeru", meaning: "Mengakui" },
      {
        jp: "うったえる",
        romaji: "Uttaeru",
        meaning: "Menggugat / Menyampaikan",
      },
      { jp: "のぞむ", romaji: "Nozomu", meaning: "Mengharapkan" },
      { jp: "したがう", romaji: "Shitagau", meaning: "Mematuhi / Mengikuti" },
      { jp: "ふくむ", romaji: "Fukumu", meaning: "Mengandung / Termasuk" },
      {
        jp: "あらわす",
        romaji: "Arawasu",
        meaning: "Menyatakan / Menunjukkan",
      },
      {
        jp: "かんけいする",
        romaji: "Kankei suru",
        meaning: "Berhubungan dengan",
      },
      {
        jp: "かつやくする",
        romaji: "Katsuyaku suru",
        meaning: "Berperan aktif",
      },
      {
        jp: "はんだんする",
        romaji: "Handan suru",
        meaning: "Menilai / Memutuskan",
      },
      { jp: "かいぜんする", romaji: "Kaizen suru", meaning: "Memperbaiki" },
      { jp: "かんりする", romaji: "Kanri suru", meaning: "Mengelola" },
      { jp: "けいけんする", romaji: "Keiken suru", meaning: "Mengalami" },
      { jp: "もとめる", romaji: "Motomeru", meaning: "Meminta / Menuntut" },
      { jp: "うけつぐ", romaji: "Uketsugu", meaning: "Mewarisi" },
      { jp: "みのる", romaji: "Minoru", meaning: "Berbuah / Membawa hasil" },
      { jp: "たもつ", romaji: "Tamotsu", meaning: "Menjaga / Mempertahankan" },
      {
        jp: "みちびく",
        romaji: "Michibiku",
        meaning: "Membimbing / Mengarahkan",
      },
    ],
  },
  "N3_Kata Sifat I": {
    level: "N3",
    desc: "Kosakata kata sifat -i (i-keiyoushi) level N3",
    items: [
      { jp: "たのもしい", romaji: "Tanomoshii", meaning: "Bisa diandalkan" },
      {
        jp: "このましい",
        romaji: "Konomashii",
        meaning: "Diinginkan / Disukai",
      },
      { jp: "すばらしい", romaji: "Subarashii", meaning: "Luar biasa" },
      { jp: "すごい", romaji: "Sugoi", meaning: "Hebat / Dahsyat" },
      { jp: "きたない", romaji: "Kitanai", meaning: "Kotor" },
      { jp: "くさい", romaji: "Kusai", meaning: "Bau" },
      { jp: "にがい", romaji: "Nigai", meaning: "Pahit" },
      { jp: "あまい", romaji: "Amai", meaning: "Manis" },
      { jp: "すっぱい", romaji: "Suppai", meaning: "Asam" },
      { jp: "からい", romaji: "Karai", meaning: "Pedas" },
      { jp: "あやしい", romaji: "Ayashii", meaning: "Mencurigakan" },
      { jp: "うらやましい", romaji: "Urayamashii", meaning: "Cemburu / Iri" },
      { jp: "もったいない", romaji: "Mottainai", meaning: "Sayang / Mubazir" },
      {
        jp: "するどい",
        romaji: "Surudoi",
        meaning: "Tajam (analisis/perasaan)",
      },
      { jp: "おそろしい", romaji: "Osoroshii", meaning: "Mengerikan" },
      { jp: "はげしい", romaji: "Hageshii", meaning: "Sengit / Hebat" },
      { jp: "くわしい", romaji: "Kuwashii", meaning: "Detail / Rinci" },
      { jp: "ちかい", romaji: "Chikai", meaning: "Dekat" },
      { jp: "とおい", romaji: "Tooi", meaning: "Jauh" },
      { jp: "まずい", romaji: "Mazui", meaning: "Tidak enak (rasa)" },
    ],
  },
  "N3_Kata Sifat Na": {
    level: "N3",
    desc: "Kosakata kata sifat -na (na-keiyoushi) level N3",
    items: [
      { jp: "じゅうよう", romaji: "Juuyou", meaning: "Penting" },
      { jp: "てきとう", romaji: "Tekitou", meaning: "Sesuai / Asal-asalan" },
      { jp: "しんちょう", romaji: "Shinchou", meaning: "Hati-hati / Cermat" },
      { jp: "ゆうこう", romaji: "Yuukou", meaning: "Efektif / Berlaku" },
      { jp: "こうへい", romaji: "Kouhei", meaning: "Adil" },
      { jp: "ふこうへい", romaji: "Fukouhei", meaning: "Tidak adil" },
      {
        jp: "せっきょくてき",
        romaji: "Sekkyokuteki",
        meaning: "Aktif / Proaktif",
      },
      { jp: "しょうきょくてき", romaji: "Shoukyokuteki", meaning: "Pasif" },
      { jp: "いっぱんてき", romaji: "Ippanteki", meaning: "Umum" },
      { jp: "かくじつ", romaji: "Kakujitsu", meaning: "Pasti / Tepat" },
      { jp: "みょう", romaji: "Myou", meaning: "Aneh / Janggal" },
      { jp: "とくべつ", romaji: "Tokubetsu", meaning: "Khusus / Istimewa" },
      { jp: "いがい", romaji: "Igai", meaning: "Di luar perkiraan" },
      { jp: "むり", romaji: "Muri", meaning: "Mustahil / Tidak mungkin" },
      { jp: "てきせつ", romaji: "Tekisetsu", meaning: "Tepat / Sesuai" },
      { jp: "じゅうなん", romaji: "Juunan", meaning: "Fleksibel / Lentur" },
      { jp: "けんじつ", romaji: "Kenjitsu", meaning: "Realistis / Stabil" },
      { jp: "のんき", romaji: "Nonki", meaning: "Santai / Tidak khawatir" },
      { jp: "はで", romaji: "Hade", meaning: "Mencolok / Flamboyan" },
      { jp: "じみ", romaji: "Jimi", meaning: "Sederhana / Kalem" },
    ],
  },
  "N3_Kata Benda": {
    level: "N3",
    desc: "Kosakata kata benda (meishi) level N3",
    items: [
      {
        jp: "けんきゅうしつ",
        romaji: "Kenkyuushitsu",
        meaning: "Ruang penelitian",
      },
      { jp: "ろんぶん", romaji: "Ronbun", meaning: "Makalah / Tesis" },
      { jp: "しけん", romaji: "Shiken", meaning: "Ujian" },
      { jp: "がくい", romaji: "Gakui", meaning: "Gelar akademik" },
      { jp: "しゅうし", romaji: "Shuushi", meaning: "Magister" },
      { jp: "はかせ", romaji: "Hakase", meaning: "Doktor" },
      { jp: "ひんしつ", romaji: "Hinshitsu", meaning: "Kualitas" },
      { jp: "りゅうつう", romaji: "Ryuutsuu", meaning: "Distribusi" },
      { jp: "はんばい", romaji: "Hanbai", meaning: "Penjualan" },
      { jp: "こうこく", romaji: "Koukoku", meaning: "Iklan" },
      { jp: "しじょう", romaji: "Shijou", meaning: "Pasar" },
      { jp: "きょうそう", romaji: "Kyousou", meaning: "Persaingan" },
      { jp: "こうそくどうろ", romaji: "Kousokudouro", meaning: "Jalan tol" },
      { jp: "しんかんせん", romaji: "Shinkansen", meaning: "Kereta cepat" },
      { jp: "ていきけん", romaji: "Teikiken", meaning: "Tiket komuter" },
      { jp: "こうわん", romaji: "Kouwan", meaning: "Pelabuhan" },
      { jp: "じゅうたい", romaji: "Juutai", meaning: "Kemacetan" },
      { jp: "しゅっぱつ", romaji: "Shuppatsu", meaning: "Keberangkatan" },
      { jp: "しゃかい", romaji: "Shakai", meaning: "Masyarakat" },
      { jp: "かんきょう", romaji: "Kankyou", meaning: "Lingkungan" },
      { jp: "しぜん", romaji: "Shizen", meaning: "Alam" },
      { jp: "じんかん", romaji: "Jinkan", meaning: "Hubungan manusia" },
      { jp: "こころ", romaji: "Kokoro", meaning: "Hati" },
      { jp: "おもいやり", romaji: "Omoiyari", meaning: "Empati" },
      { jp: "かんり", romaji: "Kanri", meaning: "Manajemen" },
      { jp: "うんえい", romaji: "Un'ei", meaning: "Operasi" },
      { jp: "せいさん", romaji: "Seisan", meaning: "Produksi" },
      { jp: "しょり", romaji: "Shori", meaning: "Pemrosesan" },
      { jp: "せってい", romaji: "Settei", meaning: "Pengaturan" },
      { jp: "かいぜん", romaji: "Kaizen", meaning: "Perbaikan" },
      { jp: "しょくぎょう", romaji: "Shokugyou", meaning: "Profesi" },
      { jp: "きゃりあ", romaji: "Kyaria", meaning: "Karir" },
      { jp: "せんもんか", romaji: "Senmonka", meaning: "Spesialis" },
      { jp: "じつりょく", romaji: "Jitsuryoku", meaning: "Kemampuan" },
      { jp: "しんにん", romaji: "Shinnin", meaning: "Kepercayaan" },
      { jp: "そんちょう", romaji: "Sonchou", meaning: "Penghormatan" },
      { jp: "けいざい", romaji: "Keizai", meaning: "Ekonomi" },
      { jp: "せいじ", romaji: "Seiji", meaning: "Politik" },
      { jp: "ぶんか", romaji: "Bunka", meaning: "Budaya" },
      { jp: "ほうりつ", romaji: "Houritsu", meaning: "Hukum" },
    ],
  },

  // N2
  "N2_Kata Kerja": {
    level: "N2",
    desc: "Kosakata kata kerja (doushi) level N2",
    items: [
      { jp: "ともなう", romaji: "Tomonau", meaning: "Menyertai / Disertai" },
      { jp: "おうじる", romaji: "Oujiru", meaning: "Merespons / Menanggapi" },
      { jp: "もとづく", romaji: "Motozuku", meaning: "Berdasarkan" },
      { jp: "かかわる", romaji: "Kakawaru", meaning: "Berhubungan / Terlibat" },
      {
        jp: "たずさわる",
        romaji: "Tazusawaru",
        meaning: "Terlibat dalam (pekerjaan)",
      },
      { jp: "はかる", romaji: "Hakaru", meaning: "Mengukur" },
      { jp: "みなす", romaji: "Minasu", meaning: "Menganggap" },
      {
        jp: "うけとめる",
        romaji: "Uketomeru",
        meaning: "Menerima / Menanggapi",
      },
      {
        jp: "つきとめる",
        romaji: "Tsukitomeru",
        meaning: "Menemukan / Memastikan",
      },
      { jp: "かたよる", romaji: "Katayoru", meaning: "Bias / Berat sebelah" },
      { jp: "おちいる", romaji: "Ochiiru", meaning: "Terjerumus / Terperosok" },
      {
        jp: "こころがける",
        romaji: "Kokorogakeru",
        meaning: "Berusaha / Memperhatikan",
      },
      { jp: "みちる", romaji: "Michiru", meaning: "Penuh" },
      {
        jp: "ふくめる",
        romaji: "Fukumeru",
        meaning: "Memasukkan / Menyertakan",
      },
      { jp: "みなおす", romaji: "Minaosu", meaning: "Meninjau ulang" },
      { jp: "うけいれる", romaji: "Ukeireru", meaning: "Menerima" },
      { jp: "はんえいする", romaji: "Han'ei suru", meaning: "Mencerminkan" },
      {
        jp: "かいけつする",
        romaji: "Kaiketsu suru",
        meaning: "Menyelesaikan (masalah)",
      },
      {
        jp: "しゅちょうする",
        romaji: "Shuchou suru",
        meaning: "Mengklaim / Berargumen",
      },
      {
        jp: "よくせいする",
        romaji: "Yokusei suru",
        meaning: "Menekan / Mengendalikan",
      },
    ],
  },
  "N2_Kata Sifat I": {
    level: "N2",
    desc: "Kosakata kata sifat -i (i-keiyoushi) level N2",
    items: [
      { jp: "のぞましい", romaji: "Nozomashii", meaning: "Diharapkan / Ideal" },
      {
        jp: "いちじるしい",
        romaji: "Ichijirushii",
        meaning: "Mencolok / Signifikan",
      },
      {
        jp: "はなはだしい",
        romaji: "Hanahadashii",
        meaning: "Sangat / Ekstrem",
      },
      {
        jp: "あっけない",
        romaji: "Akkenai",
        meaning: "Terlalu cepat berakhir",
      },
      {
        jp: "くだらない",
        romaji: "Kudaranai",
        meaning: "Tidak berguna / Remeh",
      },
      { jp: "みっともない", romaji: "Mittomonai", meaning: "Memalukan" },
      { jp: "そっけない", romaji: "Sokkenai", meaning: "Dingin / Tak acuh" },
      {
        jp: "ものたりない",
        romaji: "Monotarinai",
        meaning: "Kurang memuaskan",
      },
      { jp: "かしこい", romaji: "Kashikoi", meaning: "Pintar / Cerdas" },
      { jp: "ずるい", romaji: "Zurui", meaning: "Licik" },
      { jp: "おしい", romaji: "Oshii", meaning: "Sayang sekali" },
      { jp: "くるしい", romaji: "Kurushii", meaning: "Menyiksa / Berat" },
      { jp: "たやすい", romaji: "Tayasui", meaning: "Sangat mudah" },
      { jp: "のろい", romaji: "Noroi", meaning: "Lambat" },
      {
        jp: "あぶなっかしい",
        romaji: "Abunakkashii",
        meaning: "Berbahaya / Mengkhawatirkan",
      },
      { jp: "みすぼらしい", romaji: "Misuborashii", meaning: "Kumal / Lusuh" },
      { jp: "けむたい", romaji: "Kemutai", meaning: "Berasap / Menyesakkan" },
      { jp: "しぶい", romaji: "Shibui", meaning: "Sepat / Bergaya kalem" },
      { jp: "なまぐさい", romaji: "Namagusai", meaning: "Bau anyir" },
      { jp: "ねむたい", romaji: "Nemutai", meaning: "Mengantuk" },
    ],
  },
  "N2_Kata Sifat Na": {
    level: "N2",
    desc: "Kosakata kata sifat -na (na-keiyoushi) level N2",
    items: [
      { jp: "グローバル", romaji: "Gurōbaru", meaning: "Global" },
      { jp: "げんみつ", romaji: "Genmitsu", meaning: "Ketat / Teliti" },
      { jp: "そうとう", romaji: "Soutou", meaning: "Cukup banyak / Sepadan" },
      { jp: "ばくぜん", romaji: "Bakuzen", meaning: "Samar / Tidak jelas" },
      { jp: "けんちょ", romaji: "Kencho", meaning: "Mencolok / Nyata" },
      {
        jp: "しんけん",
        romaji: "Shinken",
        meaning: "Serius / Sungguh-sungguh",
      },
      { jp: "りこう", romaji: "Rikou", meaning: "Pintar / Cerdik" },
      { jp: "びみょう", romaji: "Bimyou", meaning: "Halus / Sulit dikatakan" },
      { jp: "たいとう", romaji: "Taitou", meaning: "Setara" },
      { jp: "けんぜん", romaji: "Kenzen", meaning: "Sehat (sistem/pikiran)" },
      { jp: "じゅうじつ", romaji: "Juujitsu", meaning: "Substansial / Berisi" },
      { jp: "みっせつ", romaji: "Missetsu", meaning: "Berkaitan erat" },
      { jp: "とくしゅ", romaji: "Tokushu", meaning: "Khusus / Spesial" },
      { jp: "ふつう", romaji: "Futsuu", meaning: "Biasa / Umum" },
      { jp: "かっぱつ", romaji: "Kappatsu", meaning: "Aktif / Dinamis" },
      { jp: "げんかく", romaji: "Genkaku", meaning: "Tegas / Ketat (orang)" },
      { jp: "ようい", romaji: "Youi", meaning: "Mudah" },
      { jp: "しんみつ", romaji: "Shinmitsu", meaning: "Akrab" },
      { jp: "たんじゅん", romaji: "Tanjun", meaning: "Sederhana" },
      { jp: "まれ", romaji: "Mare", meaning: "Jarang" },
    ],
  },
  "N2_Kata Benda": {
    level: "N2",
    desc: "Kosakata kata benda (meishi) level N2",
    items: [
      { jp: "がくもん", romaji: "Gakumon", meaning: "Ilmu pengetahuan" },
      { jp: "けんきゅう", romaji: "Kenkyuu", meaning: "Penelitian" },
      { jp: "ろんり", romaji: "Ronri", meaning: "Logika" },
      { jp: "てつがく", romaji: "Tetsugaku", meaning: "Filsafat" },
      { jp: "ぶんせき", romaji: "Bunseki", meaning: "Analisis" },
      { jp: "はってん", romaji: "Hatten", meaning: "Perkembangan" },
      { jp: "ロジスティクス", romaji: "Rojisutikusu", meaning: "Logistik" },
      { jp: "マーケティング", romaji: "Māketingu", meaning: "Pemasaran" },
      { jp: "ブランド", romaji: "Burando", meaning: "Merek" },
      { jp: "イノベーション", romaji: "Inobēshon", meaning: "Inovasi" },
      { jp: "ストラテジー", romaji: "Sutoratejī", meaning: "Strategi" },
      { jp: "インフラ", romaji: "Infura", meaning: "Infrastruktur" },
      {
        jp: "こうつうもう",
        romaji: "Koutsuumou",
        meaning: "Jaringan transportasi",
      },
      { jp: "りんかく", romaji: "Rinkaku", meaning: "Sistem" },
      { jp: "きのう", romaji: "Kinou", meaning: "Fungsi" },
      { jp: "せいび", romaji: "Seibi", meaning: "Pengembangan" },
      { jp: "しゅうり", romaji: "Shuuri", meaning: "Perbaikan" },
      { jp: "いしき", romaji: "Ishiki", meaning: "Kesadaran" },
      { jp: "そんざい", romaji: "Sonzai", meaning: "Eksistensi" },
      { jp: "じぞく", romaji: "Jizoku", meaning: "Keberlanjutan" },
      { jp: "へんか", romaji: "Henka", meaning: "Perubahan" },
      { jp: "みらい", romaji: "Mirai", meaning: "Masa depan" },
      { jp: "げんだい", romaji: "Gendai", meaning: "Modern" },
      { jp: "ごぞんじ", romaji: "Go-zonji", meaning: "Tahu (sopan)" },
      { jp: "こうぞう", romaji: "Kouzou", meaning: "Struktur" },
      { jp: "かてい", romaji: "Katei", meaning: "Proses" },
      { jp: "しすう", romaji: "Shisuu", meaning: "Indeks" },
      { jp: "こうか", romaji: "Kouka", meaning: "Efek" },
      { jp: "ちょうせい", romaji: "Chousei", meaning: "Penyesuaian" },
      { jp: "せいぎょ", romaji: "Seigyo", meaning: "Kontrol" },
      { jp: "こうりゅう", romaji: "Kouryuu", meaning: "Pertukaran" },
      { jp: "きょうめい", romaji: "Kyoumei", meaning: "Empati" },
      { jp: "りかい", romaji: "Rikai", meaning: "Pemahaman" },
      { jp: "きょうちょう", romaji: "Kyouchou", meaning: "Kerjasama" },
      { jp: "ちょうわ", romaji: "Chouwa", meaning: "Keseimbangan" },
      { jp: "ゆうごう", romaji: "Yuugou", meaning: "Fusi" },
      { jp: "じんざい", romaji: "Jinzai", meaning: "Sumber daya manusia" },
      { jp: "のうりょく", romaji: "Nouryoku", meaning: "Kemampuan" },
      { jp: "ぎじゅつ", romaji: "Gijutsu", meaning: "Teknologi / Teknik" },
      { jp: "きょういく", romaji: "Kyouiku", meaning: "Pendidikan" },
    ],
  },

  // N1
  "N1_Kata Kerja": {
    level: "N1",
    desc: "Kosakata kata kerja (doushi) level N1",
    items: [
      { jp: "おもむく", romaji: "Omomuku", meaning: "Menuju / Berangkat ke" },
      {
        jp: "つちかう",
        romaji: "Tsuchikau",
        meaning: "Memupuk / Mengembangkan",
      },
      { jp: "うながす", romaji: "Unagasu", meaning: "Mendorong / Memacu" },
      { jp: "はぐくむ", romaji: "Hagukumu", meaning: "Memupuk / Membina" },
      {
        jp: "おびる",
        romaji: "Obiru",
        meaning: "Memiliki / Mengandung (sifat)",
      },
      { jp: "たずさえる", romaji: "Tazusaeru", meaning: "Membawa / Disertai" },
      { jp: "けねんする", romaji: "Kenen suru", meaning: "Mengkhawatirkan" },
      { jp: "かんがみる", romaji: "Kangamiru", meaning: "Mempertimbangkan" },
      {
        jp: "うかがう",
        romaji: "Ukagau",
        meaning: "Menanyakan / Mengunjungi (sopan)",
      },
      {
        jp: "つらぬく",
        romaji: "Tsuranuku",
        meaning: "Menembus / Mempertahankan",
      },
      {
        jp: "みなぎる",
        romaji: "Minagiru",
        meaning: "Meluap / Memenuhi (energi)",
      },
      {
        jp: "かえりみる",
        romaji: "Kaerimiru",
        meaning: "Merefleksikan / Menengok kembali",
      },
      { jp: "しいる", romaji: "Shiiru", meaning: "Memaksa" },
      {
        jp: "おとずれる",
        romaji: "Otozureru",
        meaning: "Mengunjungi / Datang (waktu)",
      },
      { jp: "はばむ", romaji: "Habamu", meaning: "Menghalangi" },
      {
        jp: "ゆだねる",
        romaji: "Yudaneru",
        meaning: "Mempercayakan / Menyerahkan",
      },
      {
        jp: "ほどこす",
        romaji: "Hodokosu",
        meaning: "Memberikan / Menerapkan",
      },
      { jp: "つのる", romaji: "Tsunoru", meaning: "Memuncak / Mengumpulkan" },
      {
        jp: "あやぶむ",
        romaji: "Ayabumu",
        meaning: "Mengkhawatirkan / Meragukan",
      },
      { jp: "しのぐ", romaji: "Shinogu", meaning: "Melampaui / Mengatasi" },
    ],
  },
  "N1_Kata Sifat I": {
    level: "N1",
    desc: "Kosakata kata sifat -i (i-keiyoushi) level N1",
    items: [
      { jp: "はかない", romaji: "Hakanai", meaning: "Singkat / Fana" },
      {
        jp: "ものすごい",
        romaji: "Monosugoi",
        meaning: "Dahsyat / Luar biasa",
      },
      { jp: "あくどい", romaji: "Akudoi", meaning: "Licik / Jahat" },
      { jp: "しぶとい", romaji: "Shibutoi", meaning: "Gigih / Keras kepala" },
      { jp: "たどたどしい", romaji: "Tadotadoshii", meaning: "Terbata-bata" },
      {
        jp: "ぎこちない",
        romaji: "Gikochinai",
        meaning: "Kaku / Janggal (gerakan)",
      },
      { jp: "やましい", romaji: "Yamashii", meaning: "Merasa bersalah" },
      { jp: "いやらしい", romaji: "Iyarashii", meaning: "Menjijikkan / Cabul" },
      {
        jp: "なさけない",
        romaji: "Nasakenai",
        meaning: "Menyedihkan / Memalukan",
      },
      {
        jp: "うっとうしい",
        romaji: "Uttoushii",
        meaning: "Menjengkelkan / Mendung",
      },
      {
        jp: "すがすがしい",
        romaji: "Sugasugashii",
        meaning: "Segar / Menyegarkan",
      },
      { jp: "たくましい", romaji: "Takumashii", meaning: "Kuat / Tegap" },
      {
        jp: "はなばなしい",
        romaji: "Hanabanashii",
        meaning: "Gemilang / Mencolok",
      },
      { jp: "もろい", romaji: "Moroi", meaning: "Rapuh / Mudah pecah" },
      { jp: "ねばりづよい", romaji: "Nebarizuyoi", meaning: "Tekun / Gigih" },
      {
        jp: "かたくるしい",
        romaji: "Katakurushii",
        meaning: "Formal / Kaku (suasana)",
      },
      { jp: "きまずい", romaji: "Kimazui", meaning: "Tidak nyaman / Awkward" },
      {
        jp: "すさまじい",
        romaji: "Susamajii",
        meaning: "Dahsyat / Mengerikan",
      },
      { jp: "いさましい", romaji: "Isamashii", meaning: "Berani / Gagah" },
      { jp: "あやうい", romaji: "Ayaui", meaning: "Berbahaya / Genting" },
    ],
  },
  "N1_Kata Sifat Na": {
    level: "N1",
    desc: "Kosakata kata sifat -na (na-keiyoushi) level N1",
    items: [
      { jp: "けんめい", romaji: "Kenmei", meaning: "Sungguh-sungguh / Gigih" },
      { jp: "むぞうさ", romaji: "Muzousa", meaning: "Santai / Tanpa beban" },
      {
        jp: "ふとうめい",
        romaji: "Futoumei",
        meaning: "Tidak transparan / Tidak jelas",
      },
      { jp: "たいぜん", romaji: "Taizen", meaning: "Tenang / Tegar" },
      { jp: "ごういん", romaji: "Gouin", meaning: "Memaksa / Sembrono" },
      { jp: "しんらつ", romaji: "Shinratsu", meaning: "Pedas / Sarkastis" },
      {
        jp: "はんぱ",
        romaji: "Hanpa",
        meaning: "Tidak tuntas / Setengah-setengah",
      },
      {
        jp: "けんあく",
        romaji: "Ken'aku",
        meaning: "Tegang / Memburuk (hubungan)",
      },
      { jp: "しんこく", romaji: "Shinkoku", meaning: "Serius / Genting" },
      { jp: "のうこう", romaji: "Noukou", meaning: "Kental / Pekat" },
      { jp: "ひさん", romaji: "Hisan", meaning: "Tragis / Menyedihkan" },
      { jp: "ざんこく", romaji: "Zankoku", meaning: "Kejam" },
      { jp: "ごうか", romaji: "Gouka", meaning: "Mewah" },
      { jp: "じゅんすい", romaji: "Junsui", meaning: "Murni" },
      { jp: "みじゅく", romaji: "Mijuku", meaning: "Belum matang / Mentah" },
      { jp: "えんかつ", romaji: "Enkatsu", meaning: "Lancar / Mulus" },
      { jp: "たくみ", romaji: "Takumi", meaning: "Mahir / Terampil" },
      { jp: "みごと", romaji: "Migoto", meaning: "Indah / Sempurna" },
      { jp: "すこやか", romaji: "Sukoyaka", meaning: "Sehat" },
      { jp: "おだやか", romaji: "Odayaka", meaning: "Tenang / Damai" },
    ],
  },
  "N1_Kata Benda": {
    level: "N1",
    desc: "Kosakata kata benda (meishi) level N1",
    items: [
      { jp: "ちゅうしん", romaji: "Chuushin", meaning: "Inti" },
      { jp: "ようし", romaji: "Youshi", meaning: "Esensi" },
      { jp: "こうぞう", romaji: "Kouzou", meaning: "Struktur" },
      { jp: "きのう", romaji: "Kinou", meaning: "Fungsi" },
      { jp: "かてい", romaji: "Katei", meaning: "Proses" },
      { jp: "しすう", romaji: "Shisuu", meaning: "Indeks" },
      { jp: "きょうそうりょく", romaji: "Kyousouryoku", meaning: "Daya saing" },
      { jp: "しじょうせい", romaji: "Shijousei", meaning: "Pangsa pasar" },
      { jp: "とうし", romaji: "Toushi", meaning: "Investasi" },
      { jp: "きぎょう", romaji: "Kigyou", meaning: "Perusahaan" },
      { jp: "さんぎょう", romaji: "Sangyou", meaning: "Industri" },
      { jp: "けいえい", romaji: "Keiei", meaning: "Manajemen" },
      { jp: "こうつうせい", romaji: "Koutsuusei", meaning: "Aksesibilitas" },
      { jp: "りんかく", romaji: "Rinkaku", meaning: "Sistem" },
      { jp: "せいび", romaji: "Seibi", meaning: "Pengembangan" },
      { jp: "しゅうり", romaji: "Shuuri", meaning: "Perbaikan" },
      { jp: "けいかく", romaji: "Keikaku", meaning: "Perencanaan" },
      { jp: "せっけい", romaji: "Sekkei", meaning: "Desain" },
      { jp: "いしき", romaji: "Ishiki", meaning: "Kesadaran" },
      { jp: "そんざい", romaji: "Sonzai", meaning: "Eksistensi" },
      { jp: "じぞく", romaji: "Jizoku", meaning: "Keberlanjutan" },
      { jp: "みらい", romaji: "Mirai", meaning: "Masa depan" },
      { jp: "こだい", romaji: "Kodai", meaning: "Kuno" },
      { jp: "げんだい", romaji: "Gendai", meaning: "Modern" },
      { jp: "こうさつ", romaji: "Kousatsu", meaning: "Refleksi" },
      { jp: "ひはん", romaji: "Hihan", meaning: "Kritik" },
      { jp: "しょうめい", romaji: "Shoumei", meaning: "Bukti" },
      { jp: "じっしょう", romaji: "Jisshou", meaning: "Verifikasi" },
      { jp: "ていしゅつ", romaji: "Teishutsu", meaning: "Pengajuan" },
      { jp: "けってい", romaji: "Kettei", meaning: "Keputusan" },
      { jp: "こうりゅう", romaji: "Kouryuu", meaning: "Pertukaran" },
      { jp: "きょうめい", romaji: "Kyoumei", meaning: "Simpati" },
      { jp: "りかい", romaji: "Rikai", meaning: "Pemahaman" },
      { jp: "きょうちょう", romaji: "Kyouchou", meaning: "Harmoni" },
      { jp: "ちょうわ", romaji: "Chouwa", meaning: "Keseimbangan" },
      { jp: "ゆうごう", romaji: "Yuugou", meaning: "Fusi" },
      { jp: "がいねん", romaji: "Gainen", meaning: "Konsep" },
      { jp: "りんり", romaji: "Rinri", meaning: "Etika" },
      { jp: "きじゅん", romaji: "Kijun", meaning: "Standar / Kriteria" },
      { jp: "きそ", romaji: "Kiso", meaning: "Dasar / Fondasi" },
    ],
  },
};
const CONV_DATA = [
  // ===== N5 new =====
  {
    title: "Beli Sepatu",
    level: "N5",
    cat: "Belanja",
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "いらっしゃいませ。なにをおさがしですか。",
        reading: "Irasshaimase. Nani wo osagashi desu ka.",
        id: "Selamat datang. Anda mencari apa?",
      },
      {
        speaker: "B",
        jp: "くろいくつがほしいです。",
        reading: "Kuroi kutsu ga hoshii desu.",
        id: "Saya ingin sepatu hitam.",
      },
      {
        speaker: "A",
        jp: "サイズはいくつですか。",
        reading: "Saizu wa ikutsu desu ka.",
        id: "Ukurannya berapa?",
      },
      {
        speaker: "B",
        jp: "にじゅうろくセンチです。",
        reading: "Nijuuroku-senchi desu.",
        id: "26 sentimeter.",
      },
      {
        speaker: "A",
        jp: "こちらはどうですか。",
        reading: "Kochira wa dou desu ka.",
        id: "Bagaimana dengan yang ini?",
      },
      {
        speaker: "B",
        jp: "いいですね。これをください。",
        reading: "Ii desu ne. Kore wo kudasai.",
        id: "Bagus. Saya mau yang ini.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。ごせんえんです。",
        reading: "Arigatou gozaimasu. Gosen-en desu.",
        id: "Terima kasih. 5000 yen.",
      },
    ],
  },
  {
    title: "Rencana Akhir Pekan",
    level: "N5",
    cat: "Kehidupan",
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "しゅうまつ、なにをしますか。",
        reading: "Shuumatsu, nani wo shimasu ka.",
        id: "Akhir pekan, kamu mau ngapain?",
      },
      {
        speaker: "B",
        jp: "ともだちとえいがをみます。",
        reading: "Tomodachi to eiga wo mimasu.",
        id: "Saya nonton film dengan teman.",
      },
      {
        speaker: "A",
        jp: "いいですね。なんじからですか。",
        reading: "Ii desu ne. Nan-ji kara desu ka.",
        id: "Bagus ya. Mulai jam berapa?",
      },
      {
        speaker: "B",
        jp: "ごごさんじからです。",
        reading: "Gogo san-ji kara desu.",
        id: "Mulai jam 3 sore.",
      },
      {
        speaker: "A",
        jp: "たのしんできてください。",
        reading: "Tanoshinde kite kudasai.",
        id: "Selamat bersenang-senang.",
      },
    ],
  },
  {
    title: "Cerita Tentang Keluarga",
    level: "N5",
    cat: "Kehidupan",
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "かぞくはなんにんですか。",
        reading: "Kazoku wa nan-nin desu ka.",
        id: "Keluargamu berapa orang?",
      },
      {
        speaker: "B",
        jp: "よにんです。ちちと、ははと、あねがいます。",
        reading: "Yo-nin desu. Chichi to, haha to, ane ga imasu.",
        id: "4 orang. Ada ayah, ibu, dan kakak perempuan.",
      },
      {
        speaker: "A",
        jp: "おねえさんはなにをしていますか。",
        reading: "Oneesan wa nani wo shite imasu ka.",
        id: "Kakakmu kerja apa?",
      },
      {
        speaker: "B",
        jp: "かいしゃではたらいています。",
        reading: "Kaisha de hataraite imasu.",
        id: "Bekerja di perusahaan.",
      },
      {
        speaker: "A",
        jp: "そうですか。たのしそうですね。",
        reading: "Sou desu ka. Tanoshisou desu ne.",
        id: "Begitu ya. Kelihatannya menyenangkan ya.",
      },
    ],
  },
  {
    title: "Hari Pertama Kerja Part-time",
    level: "N5",
    cat: "Pekerjaan",
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "きょうからよろしくおねがいします。",
        reading: "Kyou kara yoroshiku onegaishimasu.",
        id: "Mulai hari ini, mohon bimbingannya.",
      },
      {
        speaker: "B",
        jp: "はい、よろしくおねがいします。なんじにきますか。",
        reading: "Hai, yoroshiku onegaishimasu. Nan-ji ni kimasu ka.",
        id: "Ya, mohon bimbingannya juga. Jam berapa kamu datang?",
      },
      {
        speaker: "A",
        jp: "あさくじにきます。",
        reading: "Asa kuji ni kimasu.",
        id: "Saya datang jam 9 pagi.",
      },
      {
        speaker: "B",
        jp: "わかりました。これがゆにふぉうむです。",
        reading: "Wakarimashita. Kore ga yunifoomu desu.",
        id: "Mengerti. Ini seragamnya.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。がんばります。",
        reading: "Arigatou gozaimasu. Ganbarimasu.",
        id: "Terima kasih. Saya akan berusaha.",
      },
    ],
  },
  {
    title: "Telepon ke Kantor",
    level: "N5",
    cat: "Pekerjaan",
    badge: "N5",
    lines: [
      {
        speaker: "A",
        jp: "もしもし、やまだですが、たなかさんはいますか。",
        reading: "Moshimoshi, Yamada desu ga, Tanaka-san wa imasu ka.",
        id: "Halo, ini Yamada, apakah Tanaka ada?",
      },
      {
        speaker: "B",
        jp: "すみません、いまでかけています。",
        reading: "Sumimasen, ima dekakete imasu.",
        id: "Maaf, sekarang sedang keluar.",
      },
      {
        speaker: "A",
        jp: "なんじにかえりますか。",
        reading: "Nan-ji ni kaerimasu ka.",
        id: "Jam berapa kembalinya?",
      },
      {
        speaker: "B",
        jp: "ごじごろかえります。",
        reading: "Go-ji-goro kaerimasu.",
        id: "Kira-kira jam 5 kembali.",
      },
      {
        speaker: "A",
        jp: "わかりました。またでんわします。",
        reading: "Wakarimashita. Mata denwa shimasu.",
        id: "Mengerti. Saya akan telepon lagi.",
      },
    ],
  },
  // ===== N4 new =====
  {
    title: "Tukar Barang",
    level: "N4",
    cat: "Belanja",
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "すみません、きのうかったこのシャツ、サイズがあわなかったんです。",
        reading:
          "Sumimasen, kinou katta kono shatsu, saizu ga awanakattan desu.",
        id: "Permisi, kemarin saya beli kemeja ini, tapi ukurannya tidak cocok.",
      },
      {
        speaker: "B",
        jp: "かしこまりました。レシートはおもちですか。",
        reading: "Kashikomarimashita. Reshiito wa omochi desu ka.",
        id: "Baik. Apakah Anda membawa struknya?",
      },
      {
        speaker: "A",
        jp: "はい、これです。おおきいサイズにかえたいです。",
        reading: "Hai, kore desu. Ookii saizu ni kaetai desu.",
        id: "Ya, ini. Saya ingin menukarnya ke ukuran lebih besar.",
      },
      {
        speaker: "B",
        jp: "しょうしょうおまちください。こちらでよろしいでしょうか。",
        reading: "Shoushou omachi kudasai. Kochira de yoroshii deshou ka.",
        id: "Mohon tunggu sebentar. Apakah yang ini sudah cocok?",
      },
      {
        speaker: "A",
        jp: "はい、これでだいじょうぶです。ありがとうございます。",
        reading: "Hai, kore de daijoubu desu. Arigatou gozaimasu.",
        id: "Ya, ini sudah pas. Terima kasih.",
      },
    ],
  },
  {
    title: "Pindah Rumah",
    level: "N4",
    cat: "Kehidupan",
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "きたつき、アパートをひっこすつもりです。",
        reading: "Kitatsuki, apaato wo hikkosu tsumori desu.",
        id: "Bulan depan, saya berencana pindah apartemen.",
      },
      {
        speaker: "B",
        jp: "そうなんですか。どうしてですか。",
        reading: "Sou nan desu ka. Doushite desu ka.",
        id: "Oh begitu? Kenapa?",
      },
      {
        speaker: "A",
        jp: "かいしゃにちかいところにすみたいんです。",
        reading: "Kaisha ni chikai tokoro ni sumitain desu.",
        id: "Saya ingin tinggal di tempat yang dekat dengan kantor.",
      },
      {
        speaker: "B",
        jp: "いいですね。あたらしいアパートはもうきめましたか。",
        reading: "Ii desu ne. Atarashii apaato wa mou kimemashita ka.",
        id: "Bagus ya. Apartemen barunya sudah ditentukan?",
      },
      {
        speaker: "A",
        jp: "はい、えきからあるいてごふんのところにきめました。",
        reading: "Hai, eki kara aruite go-fun no tokoro ni kimemashita.",
        id: "Ya, saya pilih yang jaraknya 5 menit jalan kaki dari stasiun.",
      },
    ],
  },
  {
    title: "Pesan Makanan Online",
    level: "N4",
    cat: "Makanan",
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "おひるごはん、なにかちゅうもんしませんか。",
        reading: "Ohirugohan, nanika chuumon shimasen ka.",
        id: "Untuk makan siang, mau pesan sesuatu?",
      },
      {
        speaker: "B",
        jp: "いいですね。なにがおすすめですか。",
        reading: "Ii desu ne. Nani ga osusume desu ka.",
        id: "Boleh. Apa yang direkomendasikan?",
      },
      {
        speaker: "A",
        jp: "このアプリのラーメンがおいしいとひょうばんです。",
        reading: "Kono apuri no raamen ga oishii to hyouban desu.",
        id: "Ramen di aplikasi ini katanya enak.",
      },
      {
        speaker: "B",
        jp: "じゃあ、それにしましょう。とどくまでどれくらいかかりますか。",
        reading:
          "Jaa, sore ni shimashou. Todoku made dore kurai kakarimasu ka.",
        id: "Kalau begitu, ambil itu saja. Sampai diantar kira-kira berapa lama?",
      },
      {
        speaker: "A",
        jp: "たぶんさんじゅっぷんぐらいだとおもいます。",
        reading: "Tabun sanjuppun gurai da to omoimasu.",
        id: "Mungkin kira-kira 30 menit.",
      },
    ],
  },
  {
    title: "Kenalan dengan Tetangga Baru",
    level: "N4",
    cat: "Perkenalan",
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "こんにちは。きょう、おとなりにひっこしてきました。やまだです。",
        reading:
          "Konnichiwa. Kyou, otonari ni hikkoshite kimashita. Yamada desu.",
        id: "Halo. Hari ini saya pindah ke sebelah. Saya Yamada.",
      },
      {
        speaker: "B",
        jp: "あ、はじめまして。となりのすずきです。よろしくおねがいします。",
        reading:
          "A, hajimemashite. Tonari no Suzuki desu. Yoroshiku onegaishimasu.",
        id: "Oh, senang bertemu. Saya Suzuki, tetangga sebelah. Mohon bimbingannya.",
      },
      {
        speaker: "A",
        jp: "なにかこまったことがあったら、いってくださいね。",
        reading: "Nanika komatta koto ga attara, itte kudasai ne.",
        id: "Kalau ada kesulitan apa pun, tolong beri tahu saya ya.",
      },
      {
        speaker: "B",
        jp: "ありがとうございます。たすかります。",
        reading: "Arigatou gozaimasu. Tasukarimasu.",
        id: "Terima kasih. Sangat membantu.",
      },
      {
        speaker: "A",
        jp: "これからよろしくおねがいします。",
        reading: "Korekara yoroshiku onegaishimasu.",
        id: "Mulai sekarang, mohon kerja samanya.",
      },
    ],
  },
  {
    title: "Telat Naik Pesawat",
    level: "N4",
    cat: "Transportasi",
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "すみません、ひこうきのじかんにまにあいそうにないんです。",
        reading: "Sumimasen, hikouki no jikan ni maniaisou ni nain desu.",
        id: "Permisi, sepertinya saya tidak akan sempat mengejar waktu pesawat.",
      },
      {
        speaker: "B",
        jp: "フライトはなんじですか。",
        reading: "Furaito wa nan-ji desu ka.",
        id: "Penerbangannya jam berapa?",
      },
      {
        speaker: "A",
        jp: "じゅうごじはんです。",
        reading: "Juugo-ji-han desu.",
        id: "Jam 15:30.",
      },
      {
        speaker: "B",
        jp: "では、いそいでセキュリティをとおってください。",
        reading: "Dewa, isoide sekyuriti wo tootte kudasai.",
        id: "Kalau begitu, segera lewati pemeriksaan keamanan.",
      },
      {
        speaker: "A",
        jp: "わかりました。ありがとうございます。",
        reading: "Wakarimashita. Arigatou gozaimasu.",
        id: "Mengerti. Terima kasih.",
      },
    ],
  },
  {
    title: "Lapor ke Atasan",
    level: "N4",
    cat: "Pekerjaan",
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "ぶちょう、いまよろしいですか。きのうのかいぎのほうこくをしたいんですが。",
        reading:
          "Buchou, ima yoroshii desu ka. Kinou no kaigi no houkoku wo shitain desu ga.",
        id: "Pak Kepala, apakah sekarang bisa? Saya ingin melaporkan rapat kemarin.",
      },
      {
        speaker: "B",
        jp: "はい、どうぞ。",
        reading: "Hai, douzo.",
        id: "Ya, silakan.",
      },
      {
        speaker: "A",
        jp: "おきゃくさまから、しんせいひんについてよいへんじをいただきました。",
        reading:
          "Okyakusama kara, shinseihin ni tsuite yoi henji wo itadakimashita.",
        id: "Dari pelanggan, kami mendapat respons baik mengenai produk baru.",
      },
      {
        speaker: "B",
        jp: "それはよかったですね。つぎのステップはなんですか。",
        reading: "Sore wa yokatta desu ne. Tsugi no suteppu wa nan desu ka.",
        id: "Bagus sekali ya. Apa langkah selanjutnya?",
      },
      {
        speaker: "A",
        jp: "らいしゅう、けんとうかいぎをよていしています。",
        reading: "Raishuu, kentou kaigi wo yotei shite imasu.",
        id: "Minggu depan, kami berencana mengadakan rapat tinjauan.",
      },
    ],
  },
  {
    title: "Minta Cuti",
    level: "N4",
    cat: "Pekerjaan",
    badge: "N4",
    lines: [
      {
        speaker: "A",
        jp: "すみません、らいしゅうのきんようび、やすみをとりたいんですが。",
        reading: "Sumimasen, raishuu no kinyoubi, yasumi wo toritain desu ga.",
        id: "Permisi, Jumat minggu depan, saya ingin mengambil cuti.",
      },
      {
        speaker: "B",
        jp: "どうしたんですか。",
        reading: "Dou shitan desu ka.",
        id: "Ada apa?",
      },
      {
        speaker: "A",
        jp: "かぞくのようじがあるんです。",
        reading: "Kazoku no youji ga arun desu.",
        id: "Ada keperluan keluarga.",
      },
      {
        speaker: "B",
        jp: "わかりました。もんだいないですよ。",
        reading: "Wakarimashita. Mondai nai desu yo.",
        id: "Mengerti. Tidak masalah.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。たすかります。",
        reading: "Arigatou gozaimasu. Tasukarimasu.",
        id: "Terima kasih. Sangat membantu.",
      },
    ],
  },
  // ===== N3 new =====
  {
    title: "Membahas Kebiasaan Sehat",
    level: "N3",
    cat: "Kehidupan",
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、けんこうのために、はやおきをはじめたんです。",
        reading: "Saikin, kenkou no tame ni, hayaoki wo hajimetan desu.",
        id: "Belakangan ini, demi kesehatan, saya mulai bangun pagi.",
      },
      {
        speaker: "B",
        jp: "いいですね。なにかかわったことがありますか。",
        reading: "Ii desu ne. Nanika kawatta koto ga arimasu ka.",
        id: "Bagus ya. Ada perubahan yang dirasakan?",
      },
      {
        speaker: "A",
        jp: "あさごはんをちゃんとたべるようになって、ちょうしがいいです。",
        reading: "Asagohan wo chanto taberu you ni natte, choushi ga ii desu.",
        id: "Saya jadi makan sarapan dengan benar, dan kondisi badan jadi bagus.",
      },
      {
        speaker: "B",
        jp: "わたしもみならわなくちゃ。なんじにおきているんですか。",
        reading: "Watashi mo minarawanakucha. Nan-ji ni okite irun desu ka.",
        id: "Saya juga harus ikut contoh. Kamu bangun jam berapa?",
      },
      {
        speaker: "A",
        jp: "ろくじごろにおきて、さんぽしてからしごとにいきます。",
        reading: "Roku-ji-goro ni okite, sanpo shite kara shigoto ni ikimasu.",
        id: "Bangun kira-kira jam 6, jalan-jalan dulu baru pergi kerja.",
      },
    ],
  },
  {
    title: "Membuat Reservasi Restoran",
    level: "N3",
    cat: "Makanan",
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "こんしゅうのきんようびに、よにんでよやくをおねがいしたいんですが。",
        reading:
          "Konshuu no kinyoubi ni, yo-nin de yoyaku wo onegai shitain desu ga.",
        id: "Saya ingin reservasi untuk 4 orang pada Jumat minggu ini.",
      },
      {
        speaker: "B",
        jp: "かしこまりました。おじかんはなんじごろがよろしいですか。",
        reading:
          "Kashikomarimashita. Ojikan wa nan-ji-goro ga yoroshii desu ka.",
        id: "Baik. Jam berapa yang sesuai?",
      },
      {
        speaker: "A",
        jp: "ごごしちじからおねがいします。アレルギーのあるひともいるので、つたえておきたいんですが。",
        reading:
          "Gogo shichi-ji kara onegai shimasu. Arerugii no aru hito mo iru node, tsutaete okitain desu ga.",
        id: "Mulai jam 7 malam. Ada juga yang punya alergi, jadi saya ingin memberitahukannya.",
      },
      {
        speaker: "B",
        jp: "もちろんです。どのようなアレルギーですか。",
        reading: "Mochiron desu. Donoyouna arerugii desu ka.",
        id: "Tentu saja. Alergi seperti apa?",
      },
      {
        speaker: "A",
        jp: "えびとピーナッツです。よろしくおねがいします。",
        reading: "Ebi to piinattsu desu. Yoroshiku onegaishimasu.",
        id: "Udang dan kacang tanah. Mohon bantuannya.",
      },
    ],
  },
  {
    title: "Wawancara Kerja",
    level: "N3",
    cat: "Pekerjaan",
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "では、じこしょうかいをおねがいします。",
        reading: "Dewa, jiko shoukai wo onegai shimasu.",
        id: "Kalau begitu, mohon perkenalkan diri Anda.",
      },
      {
        speaker: "B",
        jp: "はい。だいがくではけいざいをせんこうしていて、いまのかいしゃではえいぎょうをたんとうしています。",
        reading:
          "Hai. Daigaku de wa keizai wo senkou shite ite, ima no kaisha de wa eigyou wo tantou shite imasu.",
        id: "Baik. Di universitas saya mengambil jurusan ekonomi, dan di perusahaan sekarang saya bertugas di bidang penjualan.",
      },
      {
        speaker: "A",
        jp: "なぜ、てんしょくをかんがえているんですか。",
        reading: "Naze, tenshoku wo kangaete irun desu ka.",
        id: "Mengapa Anda mempertimbangkan untuk pindah kerja?",
      },
      {
        speaker: "B",
        jp: "もっとせきにんのあるしごとにちょうせんしたいとおもったからです。",
        reading:
          "Motto sekinin no aru shigoto ni chousen shitai to omotta kara desu.",
        id: "Karena saya ingin mencoba pekerjaan dengan tanggung jawab yang lebih besar.",
      },
      {
        speaker: "A",
        jp: "わかりました。それでは、なにかしつもんはありますか。",
        reading: "Wakarimashita. Soredewa, nanika shitsumon wa arimasu ka.",
        id: "Mengerti. Kalau begitu, apakah ada pertanyaan?",
      },
    ],
  },
  {
    title: "Bertemu Klien Baru",
    level: "N3",
    cat: "Perkenalan",
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "はじめまして。やまだしょうじのたなかともうします。",
        reading: "Hajimemashite. Yamada shouji no Tanaka to moushimasu.",
        id: "Senang bertemu Anda. Saya Tanaka dari Yamada Shoji.",
      },
      {
        speaker: "B",
        jp: "はじめまして。エービーシーしゃのリーともうします。よろしくおねがいします。",
        reading:
          "Hajimemashite. Eebiishii-sha no Rii to moushimasu. Yoroshiku onegaishimasu.",
        id: "Senang bertemu Anda. Saya Lee dari perusahaan ABC. Mohon bimbingannya.",
      },
      {
        speaker: "A",
        jp: "きょうは、おじかんをいただき、ありがとうございます。",
        reading: "Kyou wa, ojikan wo itadaki, arigatou gozaimasu.",
        id: "Terima kasih sudah menyediakan waktu hari ini.",
      },
      {
        speaker: "B",
        jp: "いえいえ、こちらこそ。さっそくですが、ごあいさつにきました。",
        reading: "Ieie, kochira koso. Sassoku desu ga, goaisatsu ni kimashita.",
        id: "Tidak, sama-sama. Langsung saja, saya datang untuk memberi salam.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。これからながいおつきあいになればとおもっております。",
        reading:
          "Arigatou gozaimasu. Korekara nagai otsukiai ni nareba to omotte orimasu.",
        id: "Terima kasih. Saya harap ke depannya bisa menjalin hubungan kerja sama yang lama.",
      },
    ],
  },
  {
    title: "Komplain Keterlambatan Bus",
    level: "N3",
    cat: "Transportasi",
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "すみません、このバス、よていよりずいぶんおくれていますね。",
        reading: "Sumimasen, kono basu, yotei yori zuibun okurete imasu ne.",
        id: "Permisi, bus ini terlambat cukup jauh dari jadwal ya.",
      },
      {
        speaker: "B",
        jp: "そうですね。じこがあったらしいです。",
        reading: "Sou desu ne. Jiko ga atta rashii desu.",
        id: "Iya. Sepertinya ada kecelakaan.",
      },
      {
        speaker: "A",
        jp: "つぎのよやくにまにあうかどうか、しんぱいです。",
        reading: "Tsugi no yoyaku ni maniau ka dou ka, shinpai desu.",
        id: "Saya khawatir tidak sempat untuk reservasi selanjutnya.",
      },
      {
        speaker: "B",
        jp: "タクシーをつかったほうがいいかもしれません。",
        reading: "Takushii wo tsukatta hou ga ii kamo shiremasen.",
        id: "Mungkin lebih baik pakai taksi.",
      },
      {
        speaker: "A",
        jp: "そうします。ありがとうございます。",
        reading: "Sou shimasu. Arigatou gozaimasu.",
        id: "Saya akan begitu. Terima kasih.",
      },
    ],
  },
  {
    title: "Negosiasi Harga di Pasar",
    level: "N3",
    cat: "Belanja",
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "すみません、これ、ちょっとたかいとおもうんですが、もうすこしやすくなりませんか。",
        reading:
          "Sumimasen, kore, chotto takai to omoun desu ga, mou sukoshi yasuku narimasen ka.",
        id: "Permisi, ini menurut saya agak mahal, bisakah lebih murah sedikit lagi?",
      },
      {
        speaker: "B",
        jp: "うーん、では、すこしだけわりびきしますよ。",
        reading: "Uun, dewa, sukoshi dake waribiki shimasu yo.",
        id: "Hmm, baiklah, saya beri diskon sedikit.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。にこかったら、もっとやすくなりますか。",
        reading: "Arigatou gozaimasu. Niko kattara, motto yasuku narimasu ka.",
        id: "Terima kasih. Kalau saya beli dua, apakah jadi lebih murah?",
      },
      {
        speaker: "B",
        jp: "そうですね、にこなら、とくべつかかくにします。",
        reading: "Sou desu ne, niko nara, tokubetsu kakaku ni shimasu.",
        id: "Begitu ya, kalau dua, saya beri harga khusus.",
      },
      {
        speaker: "A",
        jp: "それでおねがいします。",
        reading: "Sore de onegai shimasu.",
        id: "Tolong begitu saja.",
      },
    ],
  },
  {
    title: "Komplain Barang Cacat",
    level: "N3",
    cat: "Belanja",
    badge: "N3",
    lines: [
      {
        speaker: "A",
        jp: "すみません、きのうかったこのせいひん、つかってみたらこわれていたんです。",
        reading:
          "Sumimasen, kinou katta kono seihin, tsukatte mitara kowareteitan desu.",
        id: "Permisi, produk yang saya beli kemarin, setelah dicoba ternyata rusak.",
      },
      {
        speaker: "B",
        jp: "もうしわけございません。かくにんさせていただきます。",
        reading: "Moushiwake gozaimasen. Kakunin sasete itadakimasu.",
        id: "Saya minta maaf. Saya akan periksa dulu.",
      },
      {
        speaker: "A",
        jp: "できれば、こうかんしてほしいです。",
        reading: "Dekireba, koukan shite hoshii desu.",
        id: "Kalau bisa, saya ingin ditukar.",
      },
      {
        speaker: "B",
        jp: "かしこまりました。レシートとせいひんをおかしください。",
        reading: "Kashikomarimashita. Reshiito to seihin wo okashi kudasai.",
        id: "Baik. Mohon serahkan struk dan produknya.",
      },
      {
        speaker: "A",
        jp: "はい、どうぞ。",
        reading: "Hai, douzo.",
        id: "Ya, ini.",
      },
    ],
  },
  // ===== N2 new =====
  {
    title: "Berkenalan di Acara Networking",
    level: "N2",
    cat: "Perkenalan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "はじめまして。おめにかかれてうれしいです。わたしは、アイティーぎょうかいでマーケティングをたんとうしております。",
        reading:
          "Hajimemashite. Ome ni kakarete ureshii desu. Watashi wa, ai-tii gyoukai de maaketingu wo tantou shite orimasu.",
        id: "Senang bertemu Anda. Saya bertugas di bidang pemasaran di industri IT.",
      },
      {
        speaker: "B",
        jp: "はじめまして。わたしは、きんゆうぎょうかいでコンサルタントをしております。きょうのイベントには、なにかきっかけがあって、さんかされたんですか。",
        reading:
          "Hajimemashite. Watashi wa, kin'yuu gyoukai de konsarutanto wo shite orimasu. Kyou no ibento ni wa, nanika kikkake ga atte, sanka saretan desu ka.",
        id: "Senang bertemu Anda. Saya bekerja sebagai konsultan di industri keuangan. Apakah ada alasan khusus Anda mengikuti acara hari ini?",
      },
      {
        speaker: "A",
        jp: "あたらしいビジネスチャンスをみつけたいとおもって、さんかしました。",
        reading:
          "Atarashii bijinesu chansu wo mitsuketai to omotte, sanka shimashita.",
        id: "Saya ikut karena ingin menemukan peluang bisnis baru.",
      },
      {
        speaker: "B",
        jp: "それはすばらしいですね。なにかこまったことがあれば、いつでもごれんらくください。",
        reading:
          "Sore wa subarashii desu ne. Nanika komatta koto ga areba, itsudemo gorenraku kudasai.",
        id: "Itu luar biasa. Kalau ada kesulitan apa pun, jangan ragu menghubungi saya kapan saja.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。こちらこそ、よろしくおねがいいたします。",
        reading:
          "Arigatou gozaimasu. Kochira koso, yoroshiku onegai itashimasu.",
        id: "Terima kasih. Saya juga mohon kerja samanya.",
      },
    ],
  },
  {
    title: "Memperkenalkan Anggota Tim Baru",
    level: "N2",
    cat: "Perkenalan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "みなさん、ちゅうもくしてください。きょうから、わたしたちのチームにくわわった、すずきさんをごしょうかいします。",
        reading:
          "Minasan, chuumoku shite kudasai. Kyou kara, watashitachi no chiimu ni kuwawatta, Suzuki-san wo goshoukai shimasu.",
        id: "Semuanya, mohon perhatiannya. Hari ini, saya ingin memperkenalkan Suzuki yang baru bergabung dengan tim kita.",
      },
      {
        speaker: "B",
        jp: "はじめまして、すずきです。まえのかいしゃでは、えいぎょうをたんとうしておりました。みなさんとごいっしょにしごとができることを、たのしみにしております。",
        reading:
          "Hajimemashite, Suzuki desu. Mae no kaisha de wa, eigyou wo tantou shite orimashita. Minasan to goissho ni shigoto ga dekiru koto wo, tanoshimi ni shite orimasu.",
        id: "Senang bertemu Anda semua, saya Suzuki. Di perusahaan sebelumnya saya bertugas di bidang penjualan. Saya menantikan bisa bekerja sama dengan Anda semua.",
      },
      {
        speaker: "A",
        jp: "すずきさんには、しばらくわたしのアシスタントについてもらいます。",
        reading:
          "Suzuki-san ni wa, shibaraku watashi no ashisutanto ni tsuite moraimasu.",
        id: "Suzuki untuk sementara akan menjadi asisten saya.",
      },
      {
        speaker: "B",
        jp: "わからないことがおおいとおもいますので、いろいろおしえていただければとおもいます。",
        reading:
          "Wakaranai koto ga ooi to omoimasu node, iroiro oshiete itadakereba to omoimasu.",
        id: "Saya rasa masih banyak yang belum saya pahami, jadi saya harap bisa diajari berbagai hal.",
      },
      {
        speaker: "A",
        jp: "もちろんです。きがねなく、なんでもしつもんしてください。",
        reading: "Mochiron desu. Kigane naku, nandemo shitsumon shite kudasai.",
        id: "Tentu saja. Jangan sungkan untuk bertanya apa saja.",
      },
    ],
  },
  {
    title: "Membahas Tren Kuliner",
    level: "N2",
    cat: "Makanan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、けんこうしこうのレストランがふえてきましたね。",
        reading: "Saikin, kenkou shikou no resutoran ga fuete kimashita ne.",
        id: "Belakangan ini, restoran yang berorientasi sehat makin bertambah ya.",
      },
      {
        speaker: "B",
        jp: "ほんとうですね。やさいをちゅうしんにしたメニューが、とくにちゅうもくをあつめているようです。",
        reading:
          "Hontou desu ne. Yasai wo chuushin ni shita menyuu ga, tokuni chuumoku wo atsumete iru you desu.",
        id: "Betul. Menu yang berbasis sayuran sepertinya khususnya sedang menarik perhatian.",
      },
      {
        speaker: "A",
        jp: "わたしも、さいきんはしょくじにきをつかうようになりました。",
        reading:
          "Watashi mo, saikin wa shokuji ni ki wo tsukau you ni narimashita.",
        id: "Saya juga belakangan ini jadi lebih memperhatikan makanan.",
      },
      {
        speaker: "B",
        jp: "からだにいいものをえらぶことで、しごとのパフォーマンスもあがるとおもいます。",
        reading:
          "Karada ni ii mono wo erabu koto de, shigoto no pafoomansu mo agaru to omoimasu.",
        id: "Dengan memilih sesuatu yang baik untuk tubuh, saya rasa performa kerja juga meningkat.",
      },
      {
        speaker: "A",
        jp: "なるほど。こんど、けんこうてきなレストランをさがしてみます。",
        reading: "Naruhodo. Kondo, kenkoutekina resutoran wo sagashite mimasu.",
        id: "Begitu ya. Lain kali saya akan coba cari restoran yang sehat.",
      },
    ],
  },
  {
    title: "Memesan Catering untuk Acara Kantor",
    level: "N2",
    cat: "Makanan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "らいしゅうのかんげいかいのために、ケータリングをちゅうもんしたいんですが、おすすめはありますか。",
        reading:
          "Raishuu no kangeikai no tame ni, keetaringu wo chuumon shitain desu ga, osusume wa arimasu ka.",
        id: "Untuk acara penyambutan minggu depan, saya ingin memesan katering, apakah ada rekomendasi?",
      },
      {
        speaker: "B",
        jp: "にんずうとよさんをおしえていただければ、いくつかプランをごあんないできます。",
        reading:
          "Ninzuu to yosan wo oshiete itadakereba, ikutsuka puran wo goannai dekimasu.",
        id: "Kalau Anda beritahu jumlah orang dan budgetnya, saya bisa memberikan beberapa pilihan paket.",
      },
      {
        speaker: "A",
        jp: "にんずうはにじゅうにんで、よさんはひとりごせんえんいないでおねがいしたいです。",
        reading:
          "Ninzuu wa nijuu-nin de, yosan wa hitori gosen-en inai de onegai shitai desu.",
        id: "Jumlahnya 20 orang, budgetnya saya minta di bawah 5000 yen per orang.",
      },
      {
        speaker: "B",
        jp: "かしこまりました。それでは、わしょくとようしょくのまぜたプランをごていあんします。",
        reading:
          "Kashikomarimashita. Soredewa, washoku to youshoku wo mazeta puran wo goteian shimasu.",
        id: "Baik. Kalau begitu, saya usulkan paket campuran makanan Jepang dan Barat.",
      },
      {
        speaker: "A",
        jp: "いいですね。それでおねがいします。",
        reading: "Ii desu ne. Sore de onegai shimasu.",
        id: "Bagus. Tolong yang itu saja.",
      },
    ],
  },
  {
    title: "Diskusi Masalah Kemacetan Kota",
    level: "N2",
    cat: "Transportasi",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、このえりあのこうつうじゅうたいが、ひどくなってきていますね。",
        reading:
          "Saikin, kono eria no koutsuu juutai ga, hidoku natte kite imasu ne.",
        id: "Belakangan ini, kemacetan lalu lintas di area ini semakin parah ya.",
      },
      {
        speaker: "B",
        jp: "そうですね。じんこうがふえたことが、げんいんのひとつだとおもいます。",
        reading:
          "Sou desu ne. Jinkou ga fueta koto ga, gen'in no hitotsu da to omoimasu.",
        id: "Betul. Saya rasa salah satu sebabnya adalah bertambahnya populasi.",
      },
      {
        speaker: "A",
        jp: "なにかかいけつさくはないでしょうか。",
        reading: "Nanika kaiketsusaku wa nai deshou ka.",
        id: "Apakah tidak ada solusinya?",
      },
      {
        speaker: "B",
        jp: "こうつうきかんをじゅうじつさせることが、ひつようだとおもいます。",
        reading:
          "Koutsuu kikan wo juujitsu saseru koto ga, hitsuyou da to omoimasu.",
        id: "Saya rasa perlu memperkuat sarana transportasi.",
      },
      {
        speaker: "A",
        jp: "わたしも、もっとでんしゃをつかうべきだとおもいます。",
        reading: "Watashi mo, motto densha wo tsukau beki da to omoimasu.",
        id: "Saya juga berpikir sebaiknya lebih banyak menggunakan kereta.",
      },
    ],
  },
  {
    title: "Naik Pesawat dengan Penundaan",
    level: "N2",
    cat: "Transportasi",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "すみません、このフライトはおくれているようですが、げんいんをおしえていただけますか。",
        reading:
          "Sumimasen, kono furaito wa okurete iru you desu ga, gen'in wo oshiete itadakemasu ka.",
        id: "Permisi, sepertinya penerbangan ini terlambat, bisa diberitahu alasannya?",
      },
      {
        speaker: "B",
        jp: "もうしわけございません。てんこうのえいきょうで、しゅっぱつがおくれております。",
        reading:
          "Moushiwake gozaimasen. Tenkou no eikyou de, shuppatsu ga okurete orimasu.",
        id: "Saya minta maaf. Akibat pengaruh cuaca, keberangkatan tertunda.",
      },
      {
        speaker: "A",
        jp: "どのくらいおくれそうですか。",
        reading: "Dono kurai okuresou desu ka.",
        id: "Kira-kira berapa lama tertundanya?",
      },
      {
        speaker: "B",
        jp: "いまのところ、いちじかんほどとみこんでおります。",
        reading: "Ima no tokoro, ichi-jikan hodo to mikonde orimasu.",
        id: "Untuk saat ini, kami memperkirakan sekitar satu jam.",
      },
      {
        speaker: "A",
        jp: "わかりました。じょうほうがあれば、おしらせください。",
        reading: "Wakarimashita. Jouhou ga areba, oshirase kudasai.",
        id: "Mengerti. Kalau ada informasi, mohon beri tahu.",
      },
    ],
  },
  {
    title: "Negosiasi Kontrak Bisnis",
    level: "N2",
    cat: "Belanja",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのおとりひきについて、もうすこしじょうけんをみなおしていただけないでしょうか。",
        reading:
          "Konkai no otorihiki ni tsuite, mou sukoshi jouken wo minaoshite itadakenai deshou ka.",
        id: "Mengenai transaksi kali ini, bisakah kami minta tinjau ulang sedikit kondisinya?",
      },
      {
        speaker: "B",
        jp: "どのてんについて、ごけねんがあるのでしょうか。",
        reading: "Dono ten ni tsuite, gokenen ga aru no deshou ka.",
        id: "Mengenai poin apa Anda merasa khawatir?",
      },
      {
        speaker: "A",
        jp: "のうきについて、もうすこしよゆうをもたせていただきたいんです。",
        reading:
          "Nouki ni tsuite, mou sukoshi yoyuu wo motasete itadakitain desu.",
        id: "Mengenai jadwal pengiriman, kami ingin diberikan sedikit kelonggaran lagi.",
      },
      {
        speaker: "B",
        jp: "かしこまりました。しゃないでけんとうして、あしたまでにごへんじいたします。",
        reading:
          "Kashikomarimashita. Shanai de kentou shite, ashita made ni gohenji itashimasu.",
        id: "Baik. Kami akan pertimbangkan secara internal dan memberikan balasan paling lambat besok.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。よろしくおねがいいたします。",
        reading: "Arigatou gozaimasu. Yoroshiku onegai itashimasu.",
        id: "Terima kasih. Mohon kerja samanya.",
      },
    ],
  },
  {
    title: "Komplain Layanan Pelanggan",
    level: "N2",
    cat: "Belanja",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "せんしゅう、おたくのサービスについて、もうしいれをしたんですが、まだごへんじがありません。",
        reading:
          "Senshuu, otaku no saabisu ni tsuite, moushiire wo shitan desu ga, mada gohenji ga arimasen.",
        id: "Minggu lalu, saya menyampaikan keluhan mengenai layanan perusahaan Anda, tapi belum ada balasan.",
      },
      {
        speaker: "B",
        jp: "それはたいへんしつれいいたしました。すぐにかくにんいたします。",
        reading:
          "Sore wa taihen shitsurei itashimashita. Sugu ni kakunin itashimasu.",
        id: "Saya sangat minta maaf untuk hal itu. Kami akan segera memeriksanya.",
      },
      {
        speaker: "A",
        jp: "できるだけはやくたいおうしていただきたいです。",
        reading: "Dekiru dake hayaku taiou shite itadakitai desu.",
        id: "Saya ingin ditanggapi secepat mungkin.",
      },
      {
        speaker: "B",
        jp: "かしこまりました。ほんじつちゅうに、たんとうしゃからごれんらくさせていただきます。",
        reading:
          "Kashikomarimashita. Honjitsu-chuu ni, tantousha kara gorenraku sasete itadakimasu.",
        id: "Baik. Hari ini juga, petugas yang bertanggung jawab akan menghubungi Anda.",
      },
      {
        speaker: "A",
        jp: "おねがいします。",
        reading: "Onegai shimasu.",
        id: "Tolong begitu.",
      },
    ],
  },
  {
    title: "Membahas Work-Life Balance",
    level: "N2",
    cat: "Kehidupan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "さいきん、ワークライフバランスについて、かんがえるようになりました。",
        reading:
          "Saikin, waaku raifu baransu ni tsuite, kangaeru you ni narimashita.",
        id: "Belakangan ini, saya mulai memikirkan tentang work-life balance.",
      },
      {
        speaker: "B",
        jp: "どうしてですか。",
        reading: "Doushite desu ka.",
        id: "Kenapa begitu?",
      },
      {
        speaker: "A",
        jp: "しごとばかりで、じぶんのじかんがぜんぜんなかったんです。",
        reading: "Shigoto bakari de, jibun no jikan ga zenzen nakattan desu.",
        id: "Karena hanya kerja terus, saya sama sekali tidak punya waktu untuk diri sendiri.",
      },
      {
        speaker: "B",
        jp: "それはたいへんですね。なにかかいぜんしましたか。",
        reading: "Sore wa taihen desu ne. Nanika kaizen shimashita ka.",
        id: "Itu berat ya. Apa ada perbaikan yang dilakukan?",
      },
      {
        speaker: "A",
        jp: "ざんぎょうをへらして、しゅみのじかんをふやすようにしました。",
        reading:
          "Zangyou wo herashite, shumi no jikan wo fuyasu you ni shimashita.",
        id: "Saya mengurangi lembur, dan menambah waktu untuk hobi.",
      },
    ],
  },
  {
    title: "Mempertimbangkan Pindah ke Luar Negeri",
    level: "N2",
    cat: "Kehidupan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "じつは、かいがいではたらくことをかんがえているんです。",
        reading: "Jitsu wa, kaigai de hataraku koto wo kangaete irun desu.",
        id: "Sebenarnya, saya berpikir untuk bekerja di luar negeri.",
      },
      {
        speaker: "B",
        jp: "それはおおきなけつだんですね。どこのくにを、かんがえているんですか。",
        reading:
          "Sore wa ookina ketsudan desu ne. Doko no kuni wo, kangaete irun desu ka.",
        id: "Itu keputusan besar ya. Negara mana yang sedang Anda pertimbangkan?",
      },
      {
        speaker: "A",
        jp: "シンガポールです。ぎじゅつしゃのきゅうじんがおおいらしいんです。",
        reading: "Shingapooru desu. Gijutsusha no kyuujin ga ooi rashiin desu.",
        id: "Singapura. Katanya lowongan untuk teknisi banyak di sana.",
      },
      {
        speaker: "B",
        jp: "ことばのもんだいはどうしますか。",
        reading: "Kotoba no mondai wa dou shimasu ka.",
        id: "Bagaimana dengan masalah bahasa?",
      },
      {
        speaker: "A",
        jp: "えいごのべんきょうを、すこしずつすすめています。",
        reading: "Eigo no benkyou wo, sukoshizutsu susumete imasu.",
        id: "Saya sedikit demi sedikit melanjutkan belajar bahasa Inggris.",
      },
    ],
  },
  {
    title: "Diskusi Evaluasi Kinerja",
    level: "N2",
    cat: "Pekerjaan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "こんきのひょうかについて、おはなしさせていただきたいんですが。",
        reading:
          "Konki no hyouka ni tsuite, ohanashi sasete itadakitain desu ga.",
        id: "Saya ingin membicarakan tentang evaluasi periode ini.",
      },
      {
        speaker: "B",
        jp: "はい、どうぞ。",
        reading: "Hai, douzo.",
        id: "Ya, silakan.",
      },
      {
        speaker: "A",
        jp: "もくひょうをほぼたっせいできたとおもうのですが、ひょうかにはんえいされていないようにかんじました。",
        reading:
          "Mokuhyou wo hobo tassei dekita to omou no desu ga, hyouka ni han'ei sareteinai you ni kanjimashita.",
        id: "Saya rasa hampir mencapai target, tapi saya merasa hal itu tidak tercermin di evaluasi.",
      },
      {
        speaker: "B",
        jp: "なるほど。げんいんをいっしょにかくにんしましょう。",
        reading: "Naruhodo. Gen'in wo isshoni kakunin shimashou.",
        id: "Begitu ya. Mari kita periksa bersama alasannya.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。よろしくおねがいします。",
        reading: "Arigatou gozaimasu. Yoroshiku onegai shimasu.",
        id: "Terima kasih. Mohon bantuannya.",
      },
    ],
  },
  {
    title: "Negosiasi Deadline Proyek",
    level: "N2",
    cat: "Pekerjaan",
    badge: "N2",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのプロジェクト、げんざいのスケジュールでは、きじつにまにあわないかもしれません。",
        reading:
          "Konkai no purojekuto, genzai no sukejuuru de wa, kijitsu ni maniawanai kamoshiremasen.",
        id: "Proyek kali ini, dengan jadwal saat ini, sepertinya tidak akan tepat waktu.",
      },
      {
        speaker: "B",
        jp: "どのくらいのおくれがしょうじそうですか。",
        reading: "Dono kurai no okure ga shoujisou desu ka.",
        id: "Kira-kira berapa lama keterlambatannya?",
      },
      {
        speaker: "A",
        jp: "いっしゅうかんほど、よけいにかかりそうです。",
        reading: "Isshuukan hodo, yokeini kakarisou desu.",
        id: "Sepertinya akan butuh tambahan sekitar satu minggu.",
      },
      {
        speaker: "B",
        jp: "わかりました。クライアントに、じじょうをせつめいして、きじつをそうだんしてみます。",
        reading:
          "Wakarimashita. Kuraianto ni, jijou wo setsumei shite, kijitsu wo soudan shite mimasu.",
        id: "Mengerti. Saya akan jelaskan situasinya ke klien, dan coba diskusikan soal deadline.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。たすかります。",
        reading: "Arigatou gozaimasu. Tasukarimasu.",
        id: "Terima kasih. Sangat membantu.",
      },
    ],
  },
  // ===== N1 new =====
  {
    title: "Sambutan dalam Konferensi Bisnis",
    level: "N1",
    cat: "Perkenalan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ほんじつは、おいそがしいなか、おあつまりいただき、まことにありがとうございます。",
        reading:
          "Honjitsu wa, oisogashii naka, oatsumari itadaki, makoto ni arigatou gozaimasu.",
        id: "Hari ini, di tengah kesibukan Anda, terima kasih banyak sudah berkumpul.",
      },
      {
        speaker: "B",
        jp: "とんでもございません。こちらこそ、このようなきかいをいただき、かんしゃしております。",
        reading:
          "Tondemo gozaimasen. Kochira koso, kono youna kikai wo itadaki, kansha shite orimasu.",
        id: "Sama sekali tidak. Kami yang berterima kasih atas kesempatan seperti ini.",
      },
      {
        speaker: "A",
        jp: "さっそくですが、ほんじつのぎだいについて、せつめいさせていただきます。",
        reading:
          "Sassoku desu ga, honjitsu no gidai ni tsuite, setsumei sasete itadakimasu.",
        id: "Langsung saja, izinkan saya menjelaskan tentang agenda hari ini.",
      },
      {
        speaker: "B",
        jp: "よろしくおねがいいたします。",
        reading: "Yoroshiku onegai itashimasu.",
        id: "Mohon bimbingannya.",
      },
      {
        speaker: "A",
        jp: "では、はじめさせていただきます。",
        reading: "Dewa, hajimesasete itadakimasu.",
        id: "Baiklah, izinkan saya memulai.",
      },
    ],
  },
  {
    title: "Mengucapkan Selamat Tinggal Setelah Mutasi",
    level: "N1",
    cat: "Perkenalan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ながらく、たいへんおせわになりました。らいげつから、おおさかししゃにてんきんすることになりました。",
        reading:
          "Nagaraku, taihen osewa ni narimashita. Raigetsu kara, Oosaka shisha ni tenkin suru koto ni narimashita.",
        id: "Sudah lama, saya banyak dibantu oleh Anda semua. Mulai bulan depan, saya akan dimutasi ke kantor cabang Osaka.",
      },
      {
        speaker: "B",
        jp: "それはおめでとうございます。これまで、ほんとうにありがとうございました。",
        reading:
          "Sore wa omedetou gozaimasu. Korekara mo, hontou ni arigatou gozaimashita.",
        id: "Itu selamat ya. Sungguh terima kasih untuk semuanya selama ini.",
      },
      {
        speaker: "A",
        jp: "みなさまとごいっしょできて、たいへんこうふくでした。",
        reading: "Minasama to goissho dekite, taihen koufuku deshita.",
        id: "Bisa bersama Anda semua adalah hal yang sangat membahagiakan.",
      },
      {
        speaker: "B",
        jp: "あたらしいばしょでも、ごかつやくをきたいしております。",
        reading: "Atarashii basho de mo, gokatsuyaku wo kitai shite orimasu.",
        id: "Di tempat baru pun, kami menantikan kiprah Anda.",
      },
      {
        speaker: "A",
        jp: "ありがとうございます。これからも、おつきあいいただければさいわいです。",
        reading:
          "Arigatou gozaimasu. Korekara mo, otsukiai itadakereba saiwai desu.",
        id: "Terima kasih. Saya akan senang jika ke depannya hubungan ini tetap terjalin.",
      },
    ],
  },
  {
    title: "Membahas Filosofi Kuliner dengan Chef",
    level: "N1",
    cat: "Makanan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "シェフのおりょうりには、なにかとくべつなこだわりがあるのでしょうか。",
        reading:
          "Shefu no oryouri ni wa, nanika tokubetsuna kodawari ga aru no deshou ka.",
        id: "Apakah masakan Anda sebagai chef memiliki suatu prinsip khusus?",
      },
      {
        speaker: "B",
        jp: "そぼくなしざいをいかすことを、もっともたいせつにしております。",
        reading:
          "Sobokuna shizai wo ikasu koto wo, mottomo taisetsu ni shite orimasu.",
        id: "Saya paling mengutamakan untuk memaksimalkan bahan baku yang sederhana.",
      },
      {
        speaker: "A",
        jp: "それは、どういういみでしょうか。",
        reading: "Sore wa, dou iu imi deshou ka.",
        id: "Apa maksudnya itu?",
      },
      {
        speaker: "B",
        jp: "ふくざつなあじつけよりも、しざいほんらいのあじをひきだすことに、せんねんしているということです。",
        reading:
          "Fukuzatsuna ajitsuke yori mo, shizai honrai no aji wo hikidasu koto ni, sennen shite iru to iu koto desu.",
        id: "Maksudnya, saya berkonsentrasi untuk mengeluarkan rasa asli bahan, daripada bumbu yang rumit.",
      },
      {
        speaker: "A",
        jp: "なるほど。そのこだわりが、このりょうりのおいしさをささえているんですね。",
        reading:
          "Naruhodo. Sono kodawari ga, kono ryouri no oishisa wo sasaete irun desu ne.",
        id: "Begitu ya. Prinsip itu yang mendukung kelezatan masakan ini ya.",
      },
    ],
  },
  {
    title: "Diskusi tentang Keberlanjutan Industri Makanan",
    level: "N1",
    cat: "Makanan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "しょくひんろすのもんだいについて、どうおもわれますか。",
        reading: "Shokuhin rosu no mondai ni tsuite, dou omowaremasu ka.",
        id: "Apa pendapat Anda mengenai masalah food waste?",
      },
      {
        speaker: "B",
        jp: "せかいてきにみて、たいへんおもいかだいだとかんじています。",
        reading: "Sekaiteki ni mite, taihen omoi kadai da to kanjite imasu.",
        id: "Secara global, saya merasa ini adalah isu yang sangat berat.",
      },
      {
        speaker: "A",
        jp: "なにか、かいけつにむけて、こうりつできることはあるのでしょうか。",
        reading:
          "Nanika, kaiketsu ni mukete, kouritsu dekiru koto wa aru no deshou ka.",
        id: "Apakah ada hal yang bisa dilakukan menuju solusi?",
      },
      {
        speaker: "B",
        jp: "しょうひしゃひとりひとりが、ひつようなりょうだけをこうにゅうするいしきをもつことが、たいせつだとかんがえます。",
        reading:
          "Shouhisha hitorihitori ga, hitsuyouna ryou dake wo kounyuu suru ishiki wo motsu koto ga, taisetsu da to kangaemasu.",
        id: "Saya pikir penting bagi setiap konsumen untuk memiliki kesadaran membeli hanya jumlah yang diperlukan.",
      },
      {
        speaker: "A",
        jp: "それにくわえて、きぎょうがわのとりくみも、もとめられているとおもいます。",
        reading:
          "Sore ni kuwaete, kigyougawa no torikumi mo, motomerarete iru to omoimasu.",
        id: "Selain itu, saya rasa upaya dari pihak perusahaan juga dituntut.",
      },
    ],
  },
  {
    title: "Debat Kebijakan Infrastruktur Transportasi",
    level: "N1",
    cat: "Transportasi",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "こうつうインフラのせいびに、もっとよさんをかけるべきだという、いけんについてどうおもいますか。",
        reading:
          "Koutsuu infura no seibi ni, motto yosan wo kakeru beki da to iu, iken ni tsuite dou omoimasu ka.",
        id: "Bagaimana pendapat Anda tentang pendapat bahwa pemerintah seharusnya mengalokasikan lebih banyak anggaran untuk pengembangan infrastruktur transportasi?",
      },
      {
        speaker: "B",
        jp: "きほんてきには、さんせいです。ただ、ゆうせんじゅんいをみさだめることが、かかせないとおもいます。",
        reading:
          "Kihontekini wa, sansei desu. Tada, yuusen jun'i wo misadameru koto ga, kakasenai to omoimasu.",
        id: "Secara dasar, saya setuju. Tapi, saya rasa menentukan urutan prioritas itu tidak bisa dihindari.",
      },
      {
        speaker: "A",
        jp: "たとえば、どのようなぶんやがゆうせんされるべきでしょうか。",
        reading: "Tatoeba, dono youna bun'ya ga yuusen sareru beki deshou ka.",
        id: "Misalnya, bidang seperti apa yang seharusnya diprioritaskan?",
      },
      {
        speaker: "B",
        jp: "ちほうのこうつうもうのかいぜんが、もっともきんきゅうせいがたかいとかんがえます。",
        reading:
          "Chihou no koutsuumou no kaizen ga, mottomo kinkyuusei ga takai to kangaemasu.",
        id: "Saya pikir perbaikan jaringan transportasi daerah memiliki tingkat urgensi yang paling tinggi.",
      },
      {
        speaker: "A",
        jp: "なるほど、ちいきかんのかくさをちぢめることが、かぎになりそうですね。",
        reading:
          "Naruhodo, chiikikan no kakusa wo chijimeru koto ga, kagi ni narisou desu ne.",
        id: "Begitu ya, sepertinya mengecilkan kesenjangan antar daerah akan jadi kuncinya.",
      },
    ],
  },
  {
    title: "Investigasi Insiden Penundaan Besar",
    level: "N1",
    cat: "Transportasi",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのおおはばなうんこうみだれについて、げんいんはあきらかになったのでしょうか。",
        reading:
          "Konkai no oohabana unkou midare ni tsuite, gen'in wa akiraka ni nattan deshou ka.",
        id: "Mengenai gangguan operasional besar kali ini, apakah penyebabnya sudah jelas?",
      },
      {
        speaker: "B",
        jp: "せつびのこしょうが、しゅなげんいんとみられていますが、げんざいくわしくちょうさしております。",
        reading:
          "Setsubi no koshou ga, shu na gen'in to mirarete imasu ga, genzai kuwashiku chousa shite orimasu.",
        id: "Kerusakan peralatan dianggap sebagai penyebab utama, namun saat ini kami sedang meneliti secara detail.",
      },
      {
        speaker: "A",
        jp: "りようしゃへのほしょうについては、どうたいおうされるのでしょうか。",
        reading:
          "Riyousha he no hoshou ni tsuite wa, dou taiou sareru no deshou ka.",
        id: "Mengenai kompensasi untuk pengguna, bagaimana itu akan ditangani?",
      },
      {
        speaker: "B",
        jp: "ごめいわくをおかけしたかたがたに、てきせつなたいおうをけんとうしております。",
        reading:
          "Gomeiwaku wo okakeshita katagata ni, tekisetsuna taiou wo kentou shite orimasu.",
        id: "Kami sedang mempertimbangkan penanganan yang tepat bagi pihak-pihak yang dirugikan.",
      },
      {
        speaker: "A",
        jp: "いちじもはやく、ふっきゅうにつとめていただきたいとおもいます。",
        reading:
          "Ichiji mo hayaku, fukkyuu ni tsutomete itadakitai to omoimasu.",
        id: "Saya harap pemulihan diupayakan secepat mungkin.",
      },
    ],
  },
  {
    title: "Negosiasi Kerja Sama Bisnis Jangka Panjang",
    level: "N1",
    cat: "Belanja",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ごしゃとのぎょうむていけいについて、ほんじつは、ぐたいてきなじょうけんをおはなしできればとかんがえております。",
        reading:
          "Gosha to no gyoumu teikei ni tsuite, honjitsu wa, gutaitekina jouken wo ohanashi dekireba to kangaete orimasu.",
        id: "Mengenai kerja sama bisnis dengan perusahaan Anda, hari ini kami berharap bisa membicarakan kondisi yang konkret.",
      },
      {
        speaker: "B",
        jp: "ありがとうございます。まずは、せんぽうのきょうりょくたいせいについて、かくにんさせていただけますか。",
        reading:
          "Arigatou gozaimasu. Mazu wa, senpou no kyouryoku taisei ni tsuite, kakunin sasete itadakemasu ka.",
        id: "Terima kasih. Pertama, bisa kami pastikan dulu mengenai sistem kerja sama dari pihak Anda?",
      },
      {
        speaker: "A",
        jp: "もちろんです。とうしゃとしては、ちょうきてきなパートナーシップをきずいていきたいとかんがえております。",
        reading:
          "Mochiron desu. Tousha to shite wa, choukitekina paatonaashippu wo kizuite ikitai to kangaete orimasu.",
        id: "Tentu saja. Perusahaan kami berharap bisa membangun kemitraan jangka panjang.",
      },
      {
        speaker: "B",
        jp: "そのてんについては、とうしゃもどういけんです。では、しょうさいについて、けんとうをすすめましょう。",
        reading:
          "Sono ten ni tsuite wa, tousha mo douiken desu. Dewa, shousai ni tsuite, kentou wo susumemashou.",
        id: "Mengenai hal itu, perusahaan kami juga sependapat. Kalau begitu, mari lanjutkan pembahasan detailnya.",
      },
      {
        speaker: "A",
        jp: "ぜひ、よろしくおねがいいたします。",
        reading: "Zehi, yoroshiku onegai itashimasu.",
        id: "Mohon bantuannya.",
      },
    ],
  },
  {
    title: "Menangani Komplain Berat dari Klien Korporat",
    level: "N1",
    cat: "Belanja",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "たびかさなるトラブルについて、げんじゅうにこうぎをもうしあげたいとおもいます。",
        reading:
          "Tabikasanaru toraburu ni tsuite, genjuuni kougi wo moushiagetai to omoimasu.",
        id: "Mengenai masalah yang berulang kali terjadi, saya ingin menyampaikan protes secara serius.",
      },
      {
        speaker: "B",
        jp: "たいへんもうしわけございません。けいいについて、せつめいさせていただいてもよろしいでしょうか。",
        reading:
          "Taihen moushiwake gozaimasen. Keii ni tsuite, setsumei sasete itadaite mo yoroshii deshou ka.",
        id: "Kami sangat minta maaf. Apakah kami boleh menjelaskan kronologinya?",
      },
      {
        speaker: "A",
        jp: "うかがいましょう。ただ、こんごのたいさくについても、めいかくにしめしていただきたいです。",
        reading:
          "Ukagaimashou. Tada, kongo no taisaku ni tsuite mo, meikaku ni shimeshite itadakitai desu.",
        id: "Saya akan dengarkan. Tapi, saya juga ingin penanganan ke depannya ditunjukkan dengan jelas.",
      },
      {
        speaker: "B",
        jp: "かしこまりました。さいはつぼうしさくを、ぐたいてきにごていしょうさせていただきます。",
        reading:
          "Kashikomarimashita. Saihatsu boushisaku wo, gutaitekini goteishou sasete itadakimasu.",
        id: "Baik. Kami akan mengusulkan langkah pencegahan secara konkret.",
      },
      {
        speaker: "A",
        jp: "ぜひ、まんぞくのいくたいおうをおねがいします。",
        reading: "Zehi, manzoku no iku taiou wo onegai shimasu.",
        id: "Mohon penanganan yang memuaskan.",
      },
    ],
  },
  {
    title: "Refleksi tentang Makna Kehidupan Kerja",
    level: "N1",
    cat: "Kehidupan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ちょうねんはたらいてきて、しごとのいみについて、かんがえることがおおくなりました。",
        reading:
          "Chounen hataraite kite, shigoto no imi ni tsuite, kangaeru koto ga ookuku narimashita.",
        id: "Setelah bekerja selama bertahun-tahun, saya semakin banyak memikirkan tentang makna pekerjaan.",
      },
      {
        speaker: "B",
        jp: "どのようなことを、かんがえられるんですか。",
        reading: "Donoyouna koto wo, kangaerareru ndesu ka.",
        id: "Hal seperti apa yang Anda pikirkan?",
      },
      {
        speaker: "A",
        jp: "たんに、せいかつのためにはたらくだけでなく、しゃかいにこうけんしたいというおもいが、つよくなったんです。",
        reading:
          "Tan ni, seikatsu no tame ni hataraku dake de naku, shakai ni kouken shitai to iu omoi ga, tsuyoku nattan desu.",
        id: "Bukan hanya sekadar bekerja demi kehidupan, tapi keinginan untuk berkontribusi pada masyarakat menjadi semakin kuat.",
      },
      {
        speaker: "B",
        jp: "それは、とてもいみのあるへんかですね。",
        reading: "Sore wa, totemo imi no aru henka desu ne.",
        id: "Itu perubahan yang sangat bermakna ya.",
      },
      {
        speaker: "A",
        jp: "ええ。これからは、そのおもいをもとに、しごとをえらんでいきたいとおもいます。",
        reading:
          "Ee. Korekara wa, sono omoi wo moto ni, shigoto wo erande ikitai to omoimasu.",
        id: "Iya. Mulai sekarang, saya ingin memilih pekerjaan berdasarkan perasaan itu.",
      },
    ],
  },
  {
    title: "Membahas Perubahan Sosial dan Generasi",
    level: "N1",
    cat: "Kehidupan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "せだいによって、かちかんがおおきくかわってきていると、かんじることがあります。",
        reading:
          "Sedai ni yotte, kachikan ga ookiku kawatte kite iru to, kanjiru koto ga arimasu.",
        id: "Saya kadang merasa nilai-nilai berubah besar tergantung generasinya.",
      },
      {
        speaker: "B",
        jp: "たしかに。とくに、しごとにたいするかんがえかたは、いちじるしくかわってきたとおもいます。",
        reading:
          "Tashikani. Tokuni, shigoto ni taisuru kangaekata wa, ichijirushiku kawatte kita to omoimasu.",
        id: "Memang. Khususnya, cara pandang terhadap pekerjaan, saya rasa berubah secara signifikan.",
      },
      {
        speaker: "A",
        jp: "わかいせだいは、ワークライフバランスをよりじゅうしするけいこうがあるようですね。",
        reading:
          "Wakai sedai wa, waaku raifu baransu wo yori juushi suru keikou ga aru you desu ne.",
        id: "Generasi muda sepertinya punya kecenderungan lebih mengutamakan work-life balance.",
      },
      {
        speaker: "B",
        jp: "それは、けっしてわるいことではなく、しゃかいぜんたいのへんかをしめすものだとおもいます。",
        reading:
          "Sore wa, kesshite warui koto de wa naku, shakai zentai no henka wo shimesu mono da to omoimasu.",
        id: "Itu sama sekali bukan hal buruk, saya pikir itu menunjukkan perubahan masyarakat secara keseluruhan.",
      },
      {
        speaker: "A",
        jp: "わたしたちも、そのへんかにじゅうなんにたいおうしていくひつようがありそうです。",
        reading:
          "Watashitachi mo, sono henka ni juunan ni taiou shite iku hitsuyou ga arisou desu.",
        id: "Kita juga sepertinya perlu menanggapi perubahan itu secara fleksibel.",
      },
    ],
  },
  {
    title: "Presentasi Strategi Bisnis kepada Eksekutif",
    level: "N1",
    cat: "Pekerjaan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "ほんじつは、こんごのちゅうきけいかくについて、ごせつめいさせていただきます。",
        reading:
          "Honjitsu wa, kongo no chuuki keikaku ni tsuite, gosetsumei sasete itadakimasu.",
        id: "Hari ini, izinkan saya menjelaskan tentang rencana jangka menengah ke depan.",
      },
      {
        speaker: "B",
        jp: "よろしくおねがいします。とくに、リスクについては、くわしくうかがいたいとおもいます。",
        reading:
          "Yoroshiku onegai shimasu. Tokuni, risuku ni tsuite wa, kuwashiku ukagaitai to omoimasu.",
        id: "Mohon bantuannya. Khususnya mengenai risiko, saya ingin mendengar secara detail.",
      },
      {
        speaker: "A",
        jp: "しじょうのへんかにたいおうするため、ふくすうのシナリオをそうていして、たいさくをじゅんびしております。",
        reading:
          "Shijou no henka ni taiou suru tame, fukusuu no shinario wo soutei shite, taisaku wo junbi shite orimasu.",
        id: "Untuk menanggapi perubahan pasar, kami mengasumsikan beberapa skenario dan menyiapkan langkah-langkahnya.",
      },
      {
        speaker: "B",
        jp: "それは、しんちょうなアプローチですね。じっこうにあたって、なにかかだいはありますか。",
        reading:
          "Sore wa, shinchouna apuroochi desu ne. Jikkou ni atatte, nanika kadai wa arimasu ka.",
        id: "Itu pendekatan yang hati-hati ya. Dalam pelaksanaannya, apakah ada tantangan?",
      },
      {
        speaker: "A",
        jp: "じんざいのかくほが、もっともおおきなかだいだとにんしきしております。",
        reading:
          "Jinzai no kakuho ga, mottomo ookina kadai da to ninshiki shite orimasu.",
        id: "Kami menyadari bahwa perekrutan sumber daya manusia adalah tantangan terbesar.",
      },
    ],
  },
  {
    title: "Membahas Restrukturisasi Organisasi",
    level: "N1",
    cat: "Pekerjaan",
    badge: "N1",
    lines: [
      {
        speaker: "A",
        jp: "こんかいのくみしきかいかくについて、しゃいんから、ふあんのこえもあがっているようです。",
        reading:
          "Konkai no kumishiki kaikaku ni tsuite, shain kara, fuan no koe mo agatte iru you desu.",
        id: "Mengenai restrukturisasi organisasi kali ini, sepertinya ada juga suara kecemasan dari karyawan.",
      },
      {
        speaker: "B",
        jp: "それは、むりもないことだとおもいます。へんかにたいするふあんは、だれにでもあるものですから。",
        reading:
          "Sore wa, muri mo nai koto da to omoimasu. Henka ni taisuru fuan wa, dare ni demo aru mono desu kara.",
        id: "Saya rasa itu tidak bisa dihindari. Kecemasan terhadap perubahan adalah hal yang dimiliki siapa saja.",
      },
      {
        speaker: "A",
        jp: "けいえいがわとして、どのようにせつめいせきにんをはたすべきでしょうか。",
        reading:
          "Keieigawa to shite, donoyouni setsumei sekinin wo hatasu beki deshou ka.",
        id: "Sebagai pihak manajemen, bagaimana sebaiknya kami menjalankan tanggung jawab penjelasan?",
      },
      {
        speaker: "B",
        jp: "かいかくのはいけいと、もくてきを、ていねいにつたえることが、なによりもじゅうようだとおもいます。",
        reading:
          "Kaikaku no haikei to, mokuteki wo, teineini tsutaeru koto ga, naniyorimo juuyou da to omoimasu.",
        id: "Saya pikir yang paling penting adalah menyampaikan latar belakang dan tujuan reformasi dengan cermat.",
      },
      {
        speaker: "A",
        jp: "わかりました。ぜんしゃいんむけのせつめいかいを、はやめにかいさいすることにします。",
        reading:
          "Wakarimashita. Zen-shainmuke no setsumeikai wo, hayameni kaisai suru koto ni shimasu.",
        id: "Mengerti. Kami akan menyelenggarakan sesi penjelasan untuk semua karyawan lebih awal.",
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
    hint: "Perkenalan diri",
    q: "Siapa yang memperkenalkan diri?",
    opts: ["Yamada-san", "Tanaka-san", "Suzuki-san", "Satou-san"],
    ans: 1,
    exp: "私は田中です (watashi wa Tanaka desu) = Saya Tanaka. Ini adalah perkenalan diri.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: お名前は何ですか。B: 山田花子です。",
    hint: "Menanyakan nama",
    q: "Siapa nama orang tersebut?",
    opts: ["Yamada Hanako", "Tanaka Hanako", "Suzuki Hanako", "Satou Hanako"],
    ans: 0,
    exp: "山田花子 (Yamada Hanako) = nama orang tersebut.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: あなたは学生ですか。B: はい、学生です。",
    hint: "Pekerjaan",
    q: "Apa pekerjaan B?",
    opts: ["Karyawan", "Guru", "Mahasiswa", "Dokter"],
    ans: 2,
    exp: "学生 (gakusei) = mahasiswa.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: おいくつですか。B: 二十歳です。",
    hint: "Menanyakan umur",
    q: "Berapa umur B?",
    opts: ["18歳", "19歳", "20歳", "21歳"],
    ans: 2,
    exp: "二十歳 (hatachi) = 20 tahun.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: お国はどちらですか。B: インドネシアです。",
    hint: "Menanyakan asal negara",
    q: "Dari mana asal B?",
    opts: ["Jepang", "Korea", "Indonesia", "Cina"],
    ans: 2,
    exp: "インドネシア (Indoneshia) = Indonesia.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 私は会社員です。B: 私も会社員です。",
    hint: "Pekerjaan",
    q: "Apa pekerjaan A dan B?",
    opts: [
      "Keduanya karyawan",
      "A karyawan, B bukan",
      "A bukan karyawan, B karyawan",
      "Keduanya bukan karyawan",
    ],
    ans: 0,
    exp: "会社員 (kaishain) = karyawan; 私も (watashi mo) = saya juga.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 初めまして。私は鈴木です。B: 鈴木さん、こんにちは。",
    hint: "Sapaan",
    q: "Apa yang diucapkan B kepada A?",
    opts: ["Selamat pagi", "Selamat siang", "Selamat malam", "Sampai jumpa"],
    ans: 1,
    exp: "こんにちは (konnichiwa) = selamat siang.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 私は日本語を勉強しています。B: そうですか。",
    hint: "Kegiatan",
    q: "Apa yang dilakukan A?",
    opts: [
      "Belajar bahasa Inggris",
      "Belajar bahasa Jepang",
      "Bekerja",
      "Berlibur",
    ],
    ans: 1,
    exp: "日本語を勉強しています (nihongo o benkyou shite imasu) = sedang belajar bahasa Jepang.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: これは私の友達です。B: はじめまして。",
    hint: "Memperkenalkan teman",
    q: "Siapa yang diperkenalkan?",
    opts: ["Keluarga", "Teman", "Guru", "Dokter"],
    ans: 1,
    exp: "友達 (tomodachi) = teman.",
  },
  {
    cat: "Perkenalan",
    level: "N5",
    jp: "A: 私は毎日七時に起きます。B: 私は六時に起きます。",
    hint: "Kebiasaan bangun pagi",
    q: "Jam berapa A bangun setiap hari?",
    opts: ["6:00", "6:30", "7:00", "7:30"],
    ans: 2,
    exp: "七時 (shichi-ji) = 7:00.",
  },

  // ========== KATEGORI SEKOLAH (10 soal N5) ==========
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: これは何ですか。B: それは本です。",
    hint: "Benda di sekolah",
    q: "Apa benda yang ditunjukkan?",
    opts: ["Pensil", "Buku", "Penghapus", "Penggaris"],
    ans: 1,
    exp: "本 (hon) = buku.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 学校はどこですか。B: あそこです。",
    hint: "Lokasi sekolah",
    q: "Di mana sekolah?",
    opts: ["Dekat sini", "Di sana", "Jauh", "Tidak tahu"],
    ans: 1,
    exp: "あそこ (asoko) = di sana.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 今、何時ですか。B: 九時です。",
    hint: "Waktu",
    q: "Jam berapa sekarang?",
    opts: ["8:00", "9:00", "10:00", "11:00"],
    ans: 1,
    exp: "九時 (ku-ji) = 9:00.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 明日は何曜日ですか。B: 月曜日です。",
    hint: "Hari",
    q: "Hari apa besok?",
    opts: ["Senin", "Selasa", "Rabu", "Kamis"],
    ans: 0,
    exp: "月曜日 (getsuyoubi) = Senin.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: これはいくらですか。B: 五百円です。",
    hint: "Harga barang",
    q: "Berapa harga barang ini?",
    opts: ["100円", "300円", "500円", "1,000円"],
    ans: 2,
    exp: "五百円 (go-hyaku-en) = 500 yen.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 先生はどこにいますか。B: 教室にいます。",
    hint: "Lokasi guru",
    q: "Di mana guru?",
    opts: ["Perpustakaan", "Kantin", "Ruang kelas", "Lapangan"],
    ans: 2,
    exp: "教室 (kyoushitsu) = ruang kelas.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: これは何の教科書ですか。B: 日本語の教科書です。",
    hint: "Buku pelajaran",
    q: "Buku pelajaran apa ini?",
    opts: ["Matematika", "Bahasa Jepang", "Sejarah", "Sains"],
    ans: 1,
    exp: "日本語の教科書 (nihongo no kyoukasho) = buku pelajaran bahasa Jepang.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 学校に何がありますか。B: 図書館があります。",
    hint: "Fasilitas sekolah",
    q: "Apa yang ada di sekolah?",
    opts: ["Taman", "Kolam renang", "Perpustakaan", "Restoran"],
    ans: 2,
    exp: "図書館 (toshokan) = perpustakaan.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: 私は九時に学校に行きます。B: 私は八時に行きます。",
    hint: "Waktu berangkat",
    q: "Jam berapa A pergi ke sekolah?",
    opts: ["8:00", "8:30", "9:00", "9:30"],
    ans: 2,
    exp: "九時 (ku-ji) = 9:00.",
  },
  {
    cat: "Sekolah",
    level: "N5",
    jp: "A: この問題は難しいですか。B: いいえ、やさしいです。",
    hint: "Tingkat kesulitan",
    q: "Bagaimana soal ini?",
    opts: ["Sulit", "Mudah", "Menarik", "Membosankan"],
    ans: 1,
    exp: "やさしい (yasashii) = mudah.",
  },

  // ========== KATEGORI BELANJA (10 soal N5) ==========
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これをください。B: はい、ありがとうございます。",
    hint: "Membeli barang",
    q: "Apa yang dilakukan A?",
    opts: [
      "Melihat barang",
      "Membeli barang",
      "Mengembalikan barang",
      "Meminjam barang",
    ],
    ans: 1,
    exp: "ください (kudasai) = tolong berikan/minta (digunakan saat membeli).",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これはいくらですか。B: 三百円です。",
    hint: "Harga barang",
    q: "Berapa harga barang ini?",
    opts: ["100円", "200円", "300円", "400円"],
    ans: 2,
    exp: "三百円 (san-byaku-en) = 300 yen.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: りんごをください。B: はい、どうぞ。",
    hint: "Membeli buah",
    q: "Apa yang dibeli A?",
    opts: ["Pisang", "Apel", "Jeruk", "Anggur"],
    ans: 1,
    exp: "りんご (ringo) = apel.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: おいくらですか。B: 二千円です。",
    hint: "Total belanja",
    q: "Berapa total belanja?",
    opts: ["1,000円", "2,000円", "3,000円", "4,000円"],
    ans: 1,
    exp: "二千円 (ni-sen-en) = 2,000 yen.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: 赤い靴が欲しいです。B: こちらはどうですか。",
    hint: "Keinginan membeli",
    q: "Apa yang diinginkan A?",
    opts: ["Baju merah", "Sepatu merah", "Tas merah", "Topi merah"],
    ans: 1,
    exp: "赤い靴 (akai kutsu) = sepatu merah.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: この店は何時に閉まりますか。B: 八時に閉まります。",
    hint: "Jam tutup toko",
    q: "Jam berapa toko tutup?",
    opts: ["7:00", "7:30", "8:00", "8:30"],
    ans: 2,
    exp: "八時 (hachi-ji) = 8:00.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これを試着してもいいですか。B: はい、どうぞ。",
    hint: "Mencoba pakaian",
    q: "Apa yang ingin dilakukan A?",
    opts: ["Membeli", "Mencoba", "Melihat", "Mengembalikan"],
    ans: 1,
    exp: "試着 (shichaku) = mencoba pakaian.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これ、安いですね。B: ええ、千円ですから。",
    hint: "Harga murah",
    q: "Berapa harga barang tersebut?",
    opts: ["500円", "1,000円", "1,500円", "2,000円"],
    ans: 1,
    exp: "千円 (sen-en) = 1,000 yen; 安い (yasui) = murah.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: このかばんは大きいですか。B: いいえ、小さいです。",
    hint: "Ukuran tas",
    q: "Bagaimana ukuran tas ini?",
    opts: ["Besar", "Kecil", "Sedang", "Sangat besar"],
    ans: 1,
    exp: "小さい (chiisai) = kecil.",
  },
  {
    cat: "Belanja",
    level: "N5",
    jp: "A: これを包んでください。B: はい、かしこまりました。",
    hint: "Membungkus barang",
    q: "Apa yang diminta A?",
    opts: ["Membayar", "Membungkus", "Mengganti", "Mengambil"],
    ans: 1,
    exp: "包んでください (tsutsunde kudasai) = tolong bungkus.",
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N5) ==========
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 駅はどこですか。B: あそこです。",
    hint: "Lokasi stasiun",
    q: "Di mana stasiun?",
    opts: ["Dekat sini", "Di sana", "Jauh", "Tidak tahu"],
    ans: 1,
    exp: "駅 (eki) = stasiun; あそこ (asoko) = di sana.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 電車は何時に来ますか。B: 九時に来ます。",
    hint: "Jadwal kereta",
    q: "Jam berapa kereta datang?",
    opts: ["8:00", "8:30", "9:00", "9:30"],
    ans: 2,
    exp: "九時 (ku-ji) = 9:00.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: バスで行きますか。B: いいえ、歩きます。",
    hint: "Cara pergi",
    q: "Bagaimana B pergi?",
    opts: ["Naik bus", "Jalan kaki", "Naik taksi", "Naik kereta"],
    ans: 1,
    exp: "歩きます (arukimasu) = berjalan kaki.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: この電車は東京に行きますか。B: はい、行きます。",
    hint: "Tujuan kereta",
    q: "Ke mana kereta ini pergi?",
    opts: ["Osaka", "Tokyo", "Nagoya", "Kyoto"],
    ans: 1,
    exp: "東京 (Toukyou) = Tokyo.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 自転車はありますか。B: はい、あります。",
    hint: "Ketersediaan sepeda",
    q: "Apakah ada sepeda?",
    opts: ["Ada", "Tidak ada", "Mungkin", "Tidak tahu"],
    ans: 0,
    exp: "あります (arimasu) = ada.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: ここから学校まで遠いですか。B: いいえ、近いです。",
    hint: "Jarak",
    q: "Apakah sekolah jauh dari sini?",
    opts: ["Jauh", "Dekat", "Sangat jauh", "Tidak tahu"],
    ans: 1,
    exp: "近い (chikai) = dekat.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: タクシーはどこにいますか。B: あそこにいます。",
    hint: "Lokasi taksi",
    q: "Di mana taksi?",
    opts: ["Di sini", "Di sana", "Di rumah", "Di kantor"],
    ans: 1,
    exp: "あそこ (asoko) = di sana.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 何分かかりますか。B: 十分です。",
    hint: "Waktu tempuh",
    q: "Berapa menit waktu yang dibutuhkan?",
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: "十分 (juppun) = 10 menit.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: このバスは学校に行きますか。B: いいえ、行きません。",
    hint: "Rute bus",
    q: "Apakah bus ini pergi ke sekolah?",
    opts: ["Ya, pergi", "Tidak, tidak pergi", "Mungkin", "Tidak tahu"],
    ans: 1,
    exp: "行きません (ikimasen) = tidak pergi.",
  },
  {
    cat: "Transportasi",
    level: "N5",
    jp: "A: 飛行機は速いですか。B: はい、とても速いです。",
    hint: "Kecepatan pesawat",
    q: "Bagaimana pesawat?",
    opts: ["Lambat", "Cepat", "Besar", "Kecil"],
    ans: 1,
    exp: "速い (hayai) = cepat; とても (totemo) = sangat.",
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N5) ==========
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 朝ごはんを食べますか。B: はい、食べます。",
    hint: "Kebiasaan sarapan",
    q: "Apakah B sarapan?",
    opts: [
      "Ya, sarapan",
      "Tidak, tidak sarapan",
      "Kadang-kadang",
      "Tidak tahu",
    ],
    ans: 0,
    exp: "食べます (tabemasu) = makan.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 私は七時に起きます。B: 私は六時に起きます。",
    hint: "Waktu bangun",
    q: "Jam berapa A bangun?",
    opts: ["6:00", "6:30", "7:00", "7:30"],
    ans: 2,
    exp: "七時 (shichi-ji) = 7:00.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: コーヒーが好きですか。B: はい、好きです。",
    hint: "Kesukaan",
    q: "Apakah B suka kopi?",
    opts: ["Suka", "Tidak suka", "Biasa saja", "Tidak tahu"],
    ans: 0,
    exp: "好き (suki) = suka.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 毎日何をしますか。B: 勉強します。",
    hint: "Kegiatan harian",
    q: "Apa yang B lakukan setiap hari?",
    opts: ["Bekerja", "Belajar", "Olahraga", "Tidur"],
    ans: 1,
    exp: "勉強します (benkyou shimasu) = belajar.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 週末は何をしますか。B: 映画を見ます。",
    hint: "Kegiatan akhir pekan",
    q: "Apa yang B lakukan di akhir pekan?",
    opts: ["Menonton TV", "Menonton film", "Membaca buku", "Bermain game"],
    ans: 1,
    exp: "映画を見ます (eiga o mimasu) = menonton film.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: お酒を飲みますか。B: いいえ、飲みません。",
    hint: "Minum alkohol",
    q: "Apakah B minum alkohol?",
    opts: ["Ya, minum", "Tidak, tidak minum", "Kadang-kadang", "Tidak tahu"],
    ans: 1,
    exp: "飲みません (nomimasen) = tidak minum.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 毎日何時間寝ますか。B: 七時間寝ます。",
    hint: "Waktu tidur",
    q: "Berapa jam B tidur setiap hari?",
    opts: ["5時間", "6時間", "7時間", "8時間"],
    ans: 2,
    exp: "七時間 (nana-jikan) = 7 jam.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: あなたの趣味は何ですか。B: 音楽を聞くことです。",
    hint: "Hobi",
    q: "Apa hobi B?",
    opts: ["Mendengarkan musik", "Bermain musik", "Menyanyi", "Menari"],
    ans: 0,
    exp: "音楽を聞くこと (ongaku o kiku koto) = mendengarkan musik.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 疲れましたか。B: はい、疲れました。",
    hint: "Kondisi",
    q: "Bagaimana perasaan B?",
    opts: ["Senang", "Sedih", "Lelah", "Marah"],
    ans: 2,
    exp: "疲れました (tsukaremashita) = lelah.",
  },
  {
    cat: "Kehidupan",
    level: "N5",
    jp: "A: 今日は暑いですね。B: ええ、とても暑いです。",
    hint: "Cuaca",
    q: "Bagaimana cuaca hari ini?",
    opts: ["Dingin", "Panas", "Hujan", "Berawan"],
    ans: 1,
    exp: "暑い (atsui) = panas.",
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N5) ==========
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: こんにちは。B: こんにちは。",
    hint: "Sapaan",
    q: "Apa yang diucapkan mereka?",
    opts: ["Selamat pagi", "Selamat siang", "Selamat malam", "Sampai jumpa"],
    ans: 1,
    exp: "こんにちは (konnichiwa) = selamat siang.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お元気ですか。B: はい、元気です。",
    hint: "Menanyakan kabar",
    q: "Bagaimana kabar B?",
    opts: ["Baik", "Kurang baik", "Sakit", "Tidak tahu"],
    ans: 0,
    exp: "元気です (genki desu) = baik/ sehat.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: すみません。B: はい、何ですか。",
    hint: "Meminta perhatian",
    q: "Apa yang diucapkan A?",
    opts: ["Maaf", "Terima kasih", "Selamat pagi", "Sampai jumpa"],
    ans: 0,
    exp: "すみません (sumimasen) = maaf/ permisi.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: ありがとうございます。B: どういたしまして。",
    hint: "Ucapan terima kasih",
    q: "Apa yang diucapkan B?",
    opts: ["Maaf", "Terima kasih", "Sama-sama", "Selamat tinggal"],
    ans: 2,
    exp: "どういたしまして (dou itashimashite) = sama-sama.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お名前は。B: 田中です。",
    hint: "Menanyakan nama",
    q: "Siapa nama B?",
    opts: ["Suzuki", "Tanaka", "Yamada", "Satou"],
    ans: 1,
    exp: "田中 (Tanaka) = nama keluarga.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お茶を飲みませんか。B: はい、飲みます。",
    hint: "Ajakan minum teh",
    q: "Apakah B mau minum teh?",
    opts: ["Mau", "Tidak mau", "Mungkin", "Tidak tahu"],
    ans: 0,
    exp: "飲みます (nomimasu) = minum.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: さようなら。B: さようなら。",
    hint: "Perpisahan",
    q: "Apa yang mereka ucapkan?",
    opts: ["Selamat pagi", "Selamat siang", "Selamat malam", "Sampai jumpa"],
    ans: 3,
    exp: "さようなら (sayounara) = selamat tinggal/sampai jumpa.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: これは何ですか。B: これは本です。",
    hint: "Menanyakan benda",
    q: "Apa benda itu?",
    opts: ["Pensil", "Buku", "Penghapus", "Penggaris"],
    ans: 1,
    exp: "本 (hon) = buku.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: お腹が空きました。B: 私もです。",
    hint: "Rasa lapar",
    q: "Bagaimana perasaan A?",
    opts: ["Lapar", "Haus", "Lelah", "Kenyang"],
    ans: 0,
    exp: "お腹が空きました (onaka ga sukimashita) = lapar.",
  },
  {
    cat: "Percakapan",
    level: "N5",
    jp: "A: これをください。B: はい、どうぞ。",
    hint: "Meminta barang",
    q: "Apa yang diminta A?",
    opts: ["Membeli", "Melihat", "Meminjam", "Memberi"],
    ans: 0,
    exp: "ください (kudasai) = tolong berikan (digunakan saat membeli/ meminta).",
  },

  // ========== KATEGORI KOSAKATA (10 soal N5) ==========
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: これは何の色ですか。B: 赤です。",
    hint: "Warna",
    q: "Apa warna ini?",
    opts: ["Biru", "Merah", "Kuning", "Hijau"],
    ans: 1,
    exp: "赤 (aka) = merah.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: この食べ物は何ですか。B: りんごです。",
    hint: "Makanan",
    q: "Apa makanan ini?",
    opts: ["Pisang", "Apel", "Jeruk", "Anggur"],
    ans: 1,
    exp: "りんご (ringo) = apel.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 今日は何日ですか。B: 十五日です。",
    hint: "Tanggal",
    q: "Tanggal berapa hari ini?",
    opts: ["10日", "12日", "15日", "20日"],
    ans: 2,
    exp: "十五日 (juugo-nichi) = tanggal 15.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: この動物は何ですか。B: 猫です。",
    hint: "Hewan",
    q: "Hewan apa ini?",
    opts: ["Anjing", "Kucing", "Kelinci", "Burung"],
    ans: 1,
    exp: "猫 (neko) = kucing.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 私は毎日水を飲みます。B: 私もです。",
    hint: "Minuman",
    q: "Apa yang diminum A setiap hari?",
    opts: ["Teh", "Kopi", "Air", "Susu"],
    ans: 2,
    exp: "水 (mizu) = air.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: これはいくらですか。B: 百円です。",
    hint: "Harga",
    q: "Berapa harga ini?",
    opts: ["50円", "100円", "150円", "200円"],
    ans: 1,
    exp: "百円 (hyaku-en) = 100 yen.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 私は大学生です。B: 私も大学生です。",
    hint: "Pekerjaan",
    q: "Apa pekerjaan A?",
    opts: ["Guru", "Dokter", "Mahasiswa", "Karyawan"],
    ans: 2,
    exp: "大学生 (daigakusei) = mahasiswa.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: 今は何月ですか。B: 四月です。",
    hint: "Bulan",
    q: "Bulan apa sekarang?",
    opts: ["Maret", "April", "Mei", "Juni"],
    ans: 1,
    exp: "四月 (shigatsu) = April.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: この車は大きいですか。B: はい、大きいです。",
    hint: "Ukuran",
    q: "Bagaimana mobil ini?",
    opts: ["Besar", "Kecil", "Cepat", "Lambat"],
    ans: 0,
    exp: "大きい (ookii) = besar.",
  },
  {
    cat: "Kosakata",
    level: "N5",
    jp: "A: あなたの国はどこですか。B: インドネシアです。",
    hint: "Negara",
    q: "Dari mana asal B?",
    opts: ["Jepang", "Korea", "Indonesia", "Cina"],
    ans: 2,
    exp: "インドネシア (Indoneshia) = Indonesia.",
  },

  // ========== KATEGORI SEKOLAH (10 soal N4) ==========
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 明日の日本語のテストは何時からですか。B: 九時半からです。遅れないでくださいね。",
    hint: "Jadwal ujian",
    q: "Jam berapa ujian bahasa Jepang dimulai?",
    opts: ["9:00", "9:15", "9:30", "10:00"],
    ans: 2,
    exp: "九時半 (kuji han) = 9:30; 遅れないで (okurenai de) = jangan terlambat.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: このクラスには生徒が何人いますか。B: 二十五人です。そのうち、留学生は五人です。",
    hint: "Jumlah siswa",
    q: "Berapa jumlah siswa di kelas ini?",
    opts: ["20人", "25人", "30人", "35人"],
    ans: 1,
    exp: "二十五人 (nijuugo-nin) = 25 orang; 留学生 (ryuugakusei) = mahasiswa asing.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 次の授業は何の授業ですか。B: 数学の授業です。一時間目の終わりに教室を移動してください。",
    hint: "Jadwal pelajaran",
    q: "Mata pelajaran apa yang akan datang?",
    opts: ["Bahasa Jepang", "Matematika", "Sejarah", "Sains"],
    ans: 1,
    exp: "数学 (suugaku) = matematika; 移動してください (idou shite kudasai) = tolong pindah.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この大学の図書館は何時まで開いていますか。B: 平日は八時まで、週末は六時までです。",
    hint: "Jam buka perpustakaan",
    q: "Jam berapa perpustakaan tutup pada hari kerja?",
    opts: ["6:00", "7:00", "8:00", "9:00"],
    ans: 2,
    exp: "平日 (heijitsu) = hari kerja; 週末 (shuumatsu) = akhir pekan; 八時まで (hachi-ji made) = sampai jam 8.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 来週の月曜日は何の日ですか。B: 祝日です。だから、学校は休みです。",
    hint: "Libur sekolah",
    q: "Apa yang terjadi pada hari Senin depan?",
    opts: ["Ada ujian", "Libur", "Ada acara", "Masuk sekolah"],
    ans: 1,
    exp: "祝日 (shukujitsu) = hari libur nasional; 休み (yasumi) = libur.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この本は図書館から借りられますか。B: はい、借りられますが、一週間以内に返してください。",
    hint: "Meminjam buku",
    q: "Berapa batas waktu meminjam buku?",
    opts: ["3 hari", "5 hari", "1 minggu", "2 minggu"],
    ans: 2,
    exp: "借りられます (kararemasu) = bisa dipinjam; 一週間以内 (isshuukan inai) = dalam 1 minggu; 返す (kaesu) = mengembalikan.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: 試験の結果はいつわかりますか。B: 来週の金曜日までに発表されます。",
    hint: "Pengumuman hasil ujian",
    q: "Kapan hasil ujian diumumkan?",
    opts: ["Kamis depan", "Jumat depan", "Sabtu depan", "Minggu depan"],
    ans: 1,
    exp: "結果 (kekka) = hasil; 発表されます (happyou saremasu) = akan diumumkan; 金曜日 (kinyoubi) = Jumat.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この学校には日本語の先生が何人いますか。B: 八人います。そのうち三人は女性です。",
    hint: "Jumlah guru",
    q: "Berapa jumlah guru bahasa Jepang di sekolah?",
    opts: ["5人", "6人", "7人", "8人"],
    ans: 3,
    exp: "八人 (hachi-nin) = 8 orang; 女性 (josei) = perempuan.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: このクラスは何階にありますか。B: 三階です。エレベーターを使うと便利ですよ。",
    hint: "Lokasi kelas",
    q: "Di lantai berapa kelas ini?",
    opts: ["1階", "2階", "3階", "4階"],
    ans: 2,
    exp: "三階 (san-kai) = lantai 3; エレベーター (erebeetaa) = elevator.",
  },
  {
    cat: "Sekolah",
    level: "N4",
    jp: "A: この大学の入学試験は難しいですか。B: そうですね。毎年、倍率が三倍ぐらいです。",
    hint: "Tingkat kesulitan ujian masuk",
    q: "Apa arti dari '倍率が三倍' dalam konteks ini?",
    opts: [
      "1 dari 3 diterima",
      "3 dari 10 diterima",
      "Semua diterima",
      "Tidak ada yang diterima",
    ],
    ans: 0,
    exp: "倍率 (bairitsu) = rasio persaingan; 三倍 (sanbai) = 3 kali. Artinya dari 3 pendaftar, 1 yang diterima.",
  },

  // ========== KATEGORI BELANJA (10 soal N4) ==========
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この青いシャツはいくらですか。B: 三千五百円です。今、セール中で、全部二割引きです。",
    hint: "Harga dan diskon",
    q: "Berapa harga kemeja biru setelah diskon?",
    opts: ["2,500円", "2,800円", "3,000円", "3,500円"],
    ans: 1,
    exp: "青い (aoi) = biru; 三千五百円 (sanzen go-hyaku-en) = 3,500 yen; 二割引き (ni-wari-biki) = diskon 20%. 3,500 × 80% = 2,800円.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この店ではポイントカードが使えますか。B: はい、使えます。百円で一点貯まります。",
    hint: "Sistem poin",
    q: "Berapa poin yang didapat per 100 yen?",
    opts: ["1点", "2点", "5点", "10点"],
    ans: 0,
    exp: "ポイントカード = kartu poin; 百円で一点 (hyaku-en de itten) = 1 poin per 100 yen; 貯まります (tamarimasu) = terkumpul.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この店は何時から何時までですか。B: 午前九時から午後八時までです。日曜日は午後六時までです。",
    hint: "Jam operasional toko",
    q: "Jam berapa toko tutup pada hari Minggu?",
    opts: ["18:00", "19:00", "20:00", "21:00"],
    ans: 0,
    exp: "日曜日 (nichiyoubi) = Minggu; 午後六時 (gogo roku-ji) = 6:00 PM.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この靴のサイズは何センチですか。B: 二十五センチです。試着してもいいですよ。",
    hint: "Ukuran sepatu",
    q: "Berapa ukuran sepatu ini?",
    opts: ["23 cm", "24 cm", "25 cm", "26 cm"],
    ans: 2,
    exp: "サイズ = ukuran; 二十五センチ (nijuugo senchi) = 25 cm; 試着 (shichaku) = mencoba.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: これを三つ買ったら、いくらですか。B: 一つ二百円ですから、三つで六百円です。",
    hint: "Perhitungan total",
    q: "Berapa total harga untuk 3 buah?",
    opts: ["400円", "500円", "600円", "700円"],
    ans: 2,
    exp: "三つ (mittsu) = 3 buah; 一つ (hitotsu) = 1 buah; 二百円 (ni-hyaku-en) = 200 yen. 200 × 3 = 600円.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この商品は保証がありますか。B: はい、一年間の保証があります。",
    hint: "Garansi produk",
    q: "Berapa lama garansi produk ini?",
    opts: ["3 bulan", "6 bulan", "1 tahun", "2 tahun"],
    ans: 2,
    exp: "保証 (hoshou) = garansi; 一年間 (ichinen-kan) = 1 tahun.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: すみません、この品物はどこにありますか。B: あちらの棚にあります。二階にもありますよ。",
    hint: "Lokasi barang",
    q: "Di mana barang tersebut?",
    opts: [
      "Di rak sana dan lantai 2",
      "Di lantai 1 saja",
      "Di rak sini",
      "Tidak ada",
    ],
    ans: 0,
    exp: "棚 (tana) = rak; あちら (achira) = di sana; 二階 (ni-kai) = lantai 2.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この服は洗濯できますか。B: はい、できますが、冷たい水で洗ってください。",
    hint: "Cara merawat pakaian",
    q: "Apa yang harus diperhatikan saat mencuci pakaian?",
    opts: [
      "Pakai air panas",
      "Pakai air dingin",
      "Jangan dicuci",
      "Hanya dry clean",
    ],
    ans: 1,
    exp: "洗濯 (sentaku) = mencuci; 冷たい水 (tsumetai mizu) = air dingin; 洗ってください (aratte kudasai) = tolong cuci.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この店ではクレジットカードは使えますか。B: 申し訳ありませんが、現金だけです。",
    hint: "Metode pembayaran",
    q: "Apa metode pembayaran yang tersedia?",
    opts: ["Kartu kredit", "Tunai", "Kartu debit", "Semua metode"],
    ans: 1,
    exp: "クレジットカード = kartu kredit; 現金 (genkin) = tunai; 使えます (tsukaemasu) = bisa digunakan.",
  },
  {
    cat: "Belanja",
    level: "N4",
    jp: "A: この商品を返品できますか。B: はい、一週間以内なら返品可能です。",
    hint: "Kebijakan retur",
    q: "Berapa batas waktu untuk mengembalikan barang?",
    opts: ["3 hari", "5 hari", "1 minggu", "2 minggu"],
    ans: 2,
    exp: "返品 (henpin) = pengembalian barang; 一週間以内 (isshuukan inai) = dalam 1 minggu; 可能 (kanou) = mungkin/bisa.",
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N4) ==========
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: このバスは何分おきに来ますか。B: 十五分おきに来ます。次のバスは十分後です。",
    hint: "Frekuensi bus",
    q: "Berapa lama menunggu bus berikutnya?",
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: "十五分おき (juugo-fun oki) = setiap 15 menit; 十分後 (juppun-go) = 10 menit lagi.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: ここから駅まで歩いてどのくらいですか。B: 歩いて十五分ぐらいです。でも、バスを使えば五分です。",
    hint: "Jarak ke stasiun",
    q: "Berapa waktu jalan kaki ke stasiun?",
    opts: ["5分", "10分", "15分", "20分"],
    ans: 2,
    exp: "歩いて (aruite) = dengan berjalan kaki; 十五分ぐらい (juugo-fun gurai) = sekitar 15 menit.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この電車は大阪に行きますか。B: いいえ、この電車は京都行きです。大阪には次の電車で行ってください。",
    hint: "Tujuan kereta",
    q: "Ke mana kereta ini pergi?",
    opts: ["Osaka", "Kyoto", "Nagoya", "Tokyo"],
    ans: 1,
    exp: "京都行き (Kyouto-iki) = tujuan Kyoto; 次の電車 (tsugi no densha) = kereta berikutnya.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: 飛行機のチケットはいくらでしたか。B: 往復で五万円でした。片道は三万五千円です。",
    hint: "Harga tiket pesawat",
    q: "Berapa harga tiket pulang-pergi?",
    opts: ["35,000円", "40,000円", "50,000円", "55,000円"],
    ans: 2,
    exp: "往復 (oufuku) = pulang-pergi; 五万円 (go-man-en) = 50,000 yen; 片道 (katamichi) = satu arah.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この道路はいつも混んでいますね。B: ええ、朝の七時から九時までは特に混雑します。",
    hint: "Kemacetan",
    q: "Jam berapa biasanya jalan ramai?",
    opts: ["6:00-8:00", "7:00-9:00", "8:00-10:00", "9:00-11:00"],
    ans: 1,
    exp: "混んでいます (konde imasu) = ramai; 特に (toku ni) = terutama; 混雑 (konzatsu) = kemacetan.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: 新幹線の指定席を予約したいんですが。B: かしこまりました。何日の何時ごろがよろしいですか。",
    hint: "Pemesanan tiket shinkansen",
    q: "Apa yang ingin dilakukan A?",
    opts: [
      "Membeli tiket biasa",
      "Memesan tiket terpesan",
      "Membatalkan tiket",
      "Mengganti tiket",
    ],
    ans: 1,
    exp: "指定席 (shiteiseki) = kursi terpesan; 予約 (yoyaku) = reservasi.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: タクシーの乗り場はどこですか。B: 駅の東口を出て、左に曲がったところです。",
    hint: "Lokasi pangkalan taksi",
    q: "Di mana pangkalan taksi?",
    opts: [
      "Di depan stasiun",
      "Di keluar pintu timur dan belok kiri",
      "Di belakang stasiun",
      "Di samping stasiun",
    ],
    ans: 1,
    exp: "東口 (higashiguchi) = pintu keluar timur; 左に曲がったところ (hidari ni magatta tokoro) = tempat setelah belok kiri.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: このバスは空港へ行きますか。B: はい、行きますが、一時間に一本です。",
    hint: "Rute bus ke bandara",
    q: "Berapa frekuensi bus ke bandara?",
    opts: ["30分に一本", "1時間に一本", "2時間に一本", "3時間に一本"],
    ans: 1,
    exp: "一時間に一本 (ichi-jikan ni ippon) = 1 bus per jam.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この自転車は駅まで借りられますか。B: はい、貸し出しサービスがあります。一日五百円です。",
    hint: "Sewa sepeda",
    q: "Berapa biaya sewa sepeda per hari?",
    opts: ["300円", "400円", "500円", "600円"],
    ans: 2,
    exp: "貸し出し (kashidashi) = peminjaman; 一日 (ichinichi) = 1 hari; 五百円 (go-hyaku-en) = 500 yen.",
  },
  {
    cat: "Transportasi",
    level: "N4",
    jp: "A: この道をまっすぐ行くと、何分ぐらいかかりますか。B: 十分ぐらいです。右に大きなビルがあります。",
    hint: "Petunjuk arah",
    q: "Berapa waktu yang dibutuhkan jika lurus terus?",
    opts: ["5分", "8分", "10分", "15分"],
    ans: 2,
    exp: "まっすぐ (massugu) = lurus; 十分ぐらい (juppun gurai) = sekitar 10 menit; ビル = gedung.",
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N4) ==========
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎日何時に起きて、何時に寝ますか。B: 六時に起きて、十一時に寝ます。",
    hint: "Rutinitas harian",
    q: "Jam berapa B bangun dan tidur?",
    opts: [
      "6:00 dan 10:00",
      "6:00 dan 11:00",
      "7:00 dan 11:00",
      "7:00 dan 12:00",
    ],
    ans: 1,
    exp: "六時 (roku-ji) = 6:00; 十一時 (juu-ichi-ji) = 11:00.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 週末はいつも何をしますか。B: よく映画を見たり、本を読んだりします。",
    hint: "Kegiatan akhir pekan",
    q: "Apa yang sering B lakukan di akhir pekan?",
    opts: ["Menonton film dan membaca buku", "Olahraga", "Bekerja", "Tidur"],
    ans: 0,
    exp: "よく (yoku) = sering; 〜たり〜たりする = melakukan berbagai hal.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎月の家賃はいくらですか。B: 八万円です。水道代とガス代は別です。",
    hint: "Biaya sewa",
    q: "Berapa biaya sewa per bulan?",
    opts: ["60,000円", "70,000円", "80,000円", "90,000円"],
    ans: 2,
    exp: "家賃 (yachin) = sewa; 八万円 (hachi-man-en) = 80,000 yen; 水道代 (suidou-dai) = biaya air; ガス代 (gasu-dai) = biaya gas.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎日どのぐらい運動していますか。B: 三十分ぐらいです。週に三回ジムにも行っています。",
    hint: "Olahraga",
    q: "Berapa lama B berolahraga setiap hari?",
    opts: ["15分", "20分", "30分", "45分"],
    ans: 2,
    exp: "三十分 (sanjuu-pun) = 30 menit; ジム = gym; 週に三回 (shuu ni sankai) = 3 kali seminggu.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 誕生日に何をもらいましたか。B: 友達から花と本をもらいました。",
    hint: "Hadiah ulang tahun",
    q: "Apa yang didapat B dari teman?",
    opts: [
      "Bunga dan buku",
      "Bunga dan kue",
      "Buku dan kue",
      "Bunga dan permen",
    ],
    ans: 0,
    exp: "花 (hana) = bunga; 本 (hon) = buku; もらいました (moraimashita) = menerima.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: この町は住みやすいですか。B: ええ、静かで便利です。スーパーも駅も近いです。",
    hint: "Tempat tinggal",
    q: "Apa kelebihan kota ini?",
    opts: [
      "Tenang, dekat dengan supermarket dan stasiun",
      "Ramai dan ramai",
      "Jauh dari kota",
      "Mahal",
    ],
    ans: 0,
    exp: "住みやすい (sumiyasui) = mudah ditinggali; 静か (shizuka) = tenang; 便利 (benri) = nyaman.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 週に何回外食しますか。B: だいたい二回か三回です。",
    hint: "Makan di luar",
    q: "Berapa kali B makan di luar dalam seminggu?",
    opts: ["1-2 kali", "2-3 kali", "3-4 kali", "4-5 kali"],
    ans: 1,
    exp: "外食 (gaishoku) = makan di luar; だいたい (daitai) = sekitar; 二回か三回 (ni-kai ka san-kai) = 2 atau 3 kali.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 休みの日は何をしていますか。B: 家でゆっくりしています。時々、友達に会います。",
    hint: "Kegiatan hari libur",
    q: "Apa yang B lakukan di hari libur?",
    opts: [
      "Istirahat di rumah dan kadang bertemu teman",
      "Selalu keluar",
      "Bekerja",
      "Tidur seharian",
    ],
    ans: 0,
    exp: "ゆっくり (yukkuri) = santai; 時々 (tokidoki) = kadang-kadang; 友達に会います (tomodachi ni aimasu) = bertemu teman.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: あなたの家には誰が住んでいますか。B: 両親と妹です。四人です。",
    hint: "Anggota keluarga",
    q: "Berapa anggota keluarga B?",
    opts: ["2人", "3人", "4人", "5人"],
    ans: 2,
    exp: "両親 (ryoushin) = orang tua; 妹 (imouto) = adik perempuan; 四人 (yo-nin) = 4 orang.",
  },
  {
    cat: "Kehidupan",
    level: "N4",
    jp: "A: 毎日どのくらいテレビを見ますか。B: 一時間ぐらいです。でも、週末は三時間ぐらい見ます。",
    hint: "Kebiasaan menonton TV",
    q: "Berapa jam B menonton TV pada hari kerja?",
    opts: ["30分", "1時間", "2時間", "3時間"],
    ans: 1,
    exp: "一時間ぐらい (ichi-jikan gurai) = sekitar 1 jam; 週末 (shuumatsu) = akhir pekan; 三時間 (san-jikan) = 3 jam.",
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N4) ==========
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: もうすぐお昼ですね。何を食べますか。B: そうですね。今日はうどんを食べたいです。",
    hint: "Rencana makan siang",
    q: "Apa yang ingin dimakan B untuk makan siang?",
    opts: ["Ramen", "Udon", "Soba", "Nasi"],
    ans: 1,
    exp: "お昼 (ohiru) = makan siang; うどん (udon) = mie udon; 食べたい (tabetai) = ingin makan.",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: 週末、映画を見に行きませんか。B: いいですね。何を見ますか。",
    hint: "Ajakan menonton film",
    q: "Apa yang diajukan A kepada B?",
    opts: ["Pergi ke restoran", "Menonton film", "Pergi ke taman", "Belanja"],
    ans: 1,
    exp: "映画を見に行きませんか (eiga o mi ni ikimasen ka) = maukah pergi menonton film?",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: 明日の約束は何時でしたか。B: 三時に駅前で会うことになっています。",
    hint: "Janji bertemu",
    q: "Jam berapa dan di mana mereka bertemu?",
    opts: [
      "2:00 di depan stasiun",
      "3:00 di depan stasiun",
      "3:00 di taman",
      "4:00 di depan stasiun",
    ],
    ans: 1,
    exp: "三時 (san-ji) = 3:00; 駅前 (ekimae) = depan stasiun; 会う (au) = bertemu.",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この問題、わかりますか。B: すみません、私もよくわかりません。",
    hint: "Meminta bantuan",
    q: "Apa yang B katakan tentang soal tersebut?",
    opts: ["Mengerti", "Tidak mengerti", "Menarik", "Membosankan"],
    ans: 1,
    exp: "わかりません (wakarimasen) = tidak mengerti; すみません (sumimasen) = maaf.",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この辺にいいレストランがありますか。B: はい、あそこにイタリア料理の店があります。",
    hint: "Rekomendasi restoran",
    q: "Apa yang direkomendasikan B?",
    opts: [
      "Restoran Italia",
      "Restoran Jepang",
      "Restoran Cina",
      "Restoran Prancis",
    ],
    ans: 0,
    exp: "イタリア料理 (Itaria ryouri) = masakan Italia; 店 (mise) = toko/restoran.",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この仕事はいつまでに終わりますか。B: 明日の午前中には終わらせます。",
    hint: "Tenggat waktu pekerjaan",
    q: "Kapan pekerjaan akan selesai?",
    opts: ["Besok pagi", "Besok siang", "Besok malam", "Lusa"],
    ans: 0,
    exp: "午前中 (gozenchuu) = sepanjang pagi; 終わらせます (owarase masu) = akan selesaikan.",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: この服、どう思いますか。B: とても似合っていますよ。",
    hint: "Pendapat tentang pakaian",
    q: "Apa pendapat B tentang pakaian A?",
    opts: ["Cocok", "Tidak cocok", "Biasa saja", "Jelek"],
    ans: 0,
    exp: "似合っています (niatte imasu) = cocok; どう思いますか (dou omoimasu ka) = bagaimana pendapatmu?",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: このパソコン、使い方を教えてくれませんか。B: いいですよ。今、教えます。",
    hint: "Meminta bantuan",
    q: "Apa yang ingin A pelajari?",
    opts: [
      "Cara menggunakan komputer",
      "Cara menggunakan telepon",
      "Cara menggunakan TV",
      "Cara menggunakan radio",
    ],
    ans: 0,
    exp: "パソコン (pasokon) = komputer; 使い方 (tsukaikata) = cara menggunakan; 教えます (oshiemasu) = mengajari.",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: 明日の天気はどうですか。B: 雨が降るそうです。傘を持って行ったほうがいいですよ。",
    hint: "Perkiraan cuaca",
    q: "Apa yang disarankan B untuk besok?",
    opts: [
      "Bawa payung",
      "Bawa jas hujan",
      "Tidak perlu bawa apa-apa",
      "Bawa topi",
    ],
    ans: 0,
    exp: "雨が降る (ame ga furu) = hujan turun; 傘 (kasa) = payung; 持って行ったほうがいい (motte itta hou ga ii) = sebaiknya bawa.",
  },
  {
    cat: "Percakapan",
    level: "N4",
    jp: "A: すみません、トイレはどこですか。B: あちらにあります。二階にもありますよ。",
    hint: "Lokasi toilet",
    q: "Di mana toilet?",
    opts: [
      "Di sana dan lantai 2",
      "Hanya di lantai 1",
      "Di belakang",
      "Tidak ada",
    ],
    ans: 0,
    exp: "トイレ (toire) = toilet; あちら (achira) = di sana; 二階 (ni-kai) = lantai 2.",
  },

  // ========== KATEGORI KOSAKATA (10 soal N4) ==========
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この漢字は何と読みますか。B: 新しいです。",
    hint: "Membaca kanji",
    q: "Bagaimana cara membaca kanji ini?",
    opts: ["あたらしい", "あかい", "あおい", "あつい"],
    ans: 0,
    exp: "新しい (atarashii) = baru; 読みます (yomimasu) = membaca.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この単語の意味は何ですか。B: 美しいという意味です。",
    hint: "Arti kata",
    q: "Apa arti kata tersebut?",
    opts: ["Cantik/indah", "Jelek", "Besar", "Kecil"],
    ans: 0,
    exp: "美しい (utsukushii) = cantik/indah; 意味 (imi) = arti.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この季節は何月ですか。B: 夏ですね。七月と八月です。",
    hint: "Musim",
    q: "Bulan apa yang termasuk musim panas?",
    opts: [
      "Juni dan Juli",
      "Juli dan Agustus",
      "Agustus dan September",
      "September dan Oktober",
    ],
    ans: 1,
    exp: "季節 (kisetsu) = musim; 夏 (natsu) = musim panas; 七月 (shichigatsu) = Juli; 八月 (hachigatsu) = Agustus.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この料理の材料は何ですか。B: 卵と小麦粉と牛乳です。",
    hint: "Bahan makanan",
    q: "Apa bahan-bahan yang digunakan?",
    opts: [
      "Telur, tepung, susu",
      "Telur, gula, susu",
      "Telur, tepung, air",
      "Tepung, susu, garam",
    ],
    ans: 0,
    exp: "材料 (zairyou) = bahan; 卵 (tamago) = telur; 小麦粉 (komugiko) = tepung; 牛乳 (gyuunyuu) = susu.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: 明日は何度ぐらいですか。B: 二十五度ぐらいでしょう。",
    hint: "Suhu",
    q: "Berapa suhu yang diperkirakan untuk besok?",
    opts: ["20℃", "25℃", "30℃", "35℃"],
    ans: 1,
    exp: "何度 (nando) = berapa derajat; 二十五度 (nijuugo-do) = 25 derajat.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この建物はいつ建てられましたか。B: 五十年前に建てられました。",
    hint: "Usia bangunan",
    q: "Kapan bangunan ini dibangun?",
    opts: ["30年前", "40年前", "50年前", "60年前"],
    ans: 2,
    exp: "建物 (tatemono) = bangunan; 建てられました (taterare mashita) = dibangun; 五十年前 (gojuu-nen mae) = 50 tahun yang lalu.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: このあたりはよく知っていますか。B: いいえ、私も初めてです。",
    hint: "Pengetahuan tempat",
    q: "Apa yang B katakan tentang daerah ini?",
    opts: [
      "Tahu daerah ini",
      "Pertama kali ke sini",
      "Sering ke sini",
      "Tinggal di sini",
    ],
    ans: 1,
    exp: "初めて (hajimete) = pertama kali; 知っていますか (shitte imasu ka) = apakah tahu?",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この魚は何という名前ですか。B: サケです。北海道でよく取れます。",
    hint: "Jenis ikan",
    q: "Apa nama ikan ini?",
    opts: ["Tuna", "Salmon", "Makarel", "Sarden"],
    ans: 1,
    exp: "魚 (sakana) = ikan; サケ (sake) = salmon; 取れます (tore masu) = ditangkap/diperoleh.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この薬は何のために飲みますか。B: 頭痛に効きます。",
    hint: "Penggunaan obat",
    q: "Untuk apa obat ini?",
    opts: ["Sakit kepala", "Sakit perut", "Demam", "Alergi"],
    ans: 0,
    exp: "薬 (kusuri) = obat; 頭痛 (zutsuu) = sakit kepala; 効きます (kikimasu) = efektif/berfungsi.",
  },
  {
    cat: "Kosakata",
    level: "N4",
    jp: "A: この町には何がありますか。B: 古いお寺や神社があります。",
    hint: "Tempat wisata",
    q: "Apa yang ada di kota ini?",
    opts: ["Kuil Buddha dan Shinto", "Gereja", "Masjid", "Museum"],
    ans: 0,
    exp: "お寺 (otera) = kuil Buddha; 神社 (jinja) = kuil Shinto; 古い (furui) = tua.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: はじめまして。私は山田と申します。新しくこの部署に配属されました。B: 山田さん、よろしくお願いします。私、鈴木と申します。",
    hint: "Perkenalan di tempat kerja",
    q: "Siapa yang baru bergabung di departemen tersebut?",
    opts: ["Yamada-san", "Suzuki-san", "Keduanya baru", "Tidak ada yang baru"],
    ans: 0,
    exp: "新しくこの部署に配属されました (atarashiku kono busho ni haizoku saremashita) = baru ditempatkan di departemen ini. Yamada adalah orang yang baru bergabung.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 佐藤さんはどちらから来られましたか。B: 大阪から来ました。もう十年住んでいます。",
    hint: "Menanyakan asal",
    q: "Berapa lama B tinggal di tempat sekarang?",
    opts: ["5年", "8年", "10年", "12年"],
    ans: 2,
    exp: "もう十年住んでいます (mou juunen sunde imasu) = sudah tinggal 10 tahun.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 田中さんはお仕事は何をされていますか。B: 私は高校で英語を教えています。",
    hint: "Menanyakan pekerjaan",
    q: "Apa pekerjaan B?",
    opts: [
      "Guru bahasa Inggris di SMA",
      "Guru bahasa Jepang di SMA",
      "Dosen di universitas",
      "Karyawan perusahaan",
    ],
    ans: 0,
    exp: "高校で英語を教えています (koukou de eigo o oshiete imasu) = mengajar bahasa Inggris di SMA.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: ご家族は何人ですか。B: 五人です。両親と姉と妹がいます。私は真ん中です。",
    hint: "Menanyakan keluarga",
    q: "Berapa jumlah anggota keluarga B dan posisinya?",
    opts: [
      "4 orang, anak sulung",
      "5 orang, anak tengah",
      "5 orang, anak bungsu",
      "6 orang, anak tengah",
    ],
    ans: 1,
    exp: "五人 (gonin) = 5 orang; 真ん中 (mannaka) = di tengah. B adalah anak tengah dari 5 bersaudara.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 山田さんはいつ日本に来ましたか。B: 三年前の四月に来ました。最初は日本語がほとんどできませんでした。",
    hint: "Kedatangan ke Jepang",
    q: "Kapan B datang ke Jepang dan bagaimana kemampuan bahasa Jepangnya saat itu?",
    opts: [
      "3 tahun lalu di April, bahasa Jepang sangat baik",
      "3 tahun lalu di April, hampir tidak bisa bahasa Jepang",
      "2 tahun lalu di April, bisa sedikit",
      "4 tahun lalu di Maret, tidak bisa sama sekali",
    ],
    ans: 1,
    exp: "三年前の四月 (sannen mae no shigatsu) = 3 tahun lalu di bulan April; 最初は日本語がほとんどできませんでした (saisho wa nihongo ga hotondo dekimasen deshita) = awalnya hampir tidak bisa bahasa Jepang.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 趣味は何ですか。B: 写真を撮ることです。特に風景写真が好きで、週末はよくカメラを持って出かけます。",
    hint: "Menanyakan hobi",
    q: "Apa hobi B dan apa yang sering dilakukannya?",
    opts: [
      "Menggambar, pergi ke museum",
      "Fotografi, pergi memotret di akhir pekan",
      "Memasak, pergi belanja",
      "Olahraga, pergi ke gym",
    ],
    ans: 1,
    exp: "写真を撮ること (shashin o toru koto) = memotret; 風景写真 (fuukei shashin) = foto pemandangan; カメラを持って出かけます (kamera o motte dekakemasu) = pergi membawa kamera.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 日本の生活に慣れましたか。B: 最初は大変でしたが、今はだいぶ慣れました。でも、まだ漢字が難しいです。",
    hint: "Kehidupan di Jepang",
    q: "Apa yang masih sulit bagi B di Jepang?",
    opts: ["Bahasa lisan", "Menulis", "Kanji", "Makanan"],
    ans: 2,
    exp: "最初は大変でした (saisho wa taihen deshita) = awalnya sulit; だいぶ慣れました (daibu naremashita) = sudah cukup terbiasa; まだ漢字が難しい (mada kanji ga muzukashii) = kanji masih sulit.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: 田中さんは将来、何になりたいですか。B: 私は通訳になりたいです。日本語を活かして、国と国の橋渡しをしたいです。",
    hint: "Cita-cita",
    q: "Apa cita-cita B dan tujuannya?",
    opts: [
      "Guru bahasa, mengajar bahasa Jepang",
      "Penerjemah, menjadi jembatan antar negara",
      "Dokter, membantu orang sakit",
      "Insinyur, membangun jembatan",
    ],
    ans: 1,
    exp: "通訳 (tsuuyaku) = penerjemah lisan; 日本語を活かして (nihongo o ikashite) = memanfaatkan bahasa Jepang; 国と国の橋渡し (kuni to kuni no hashidatashi) = menjadi jembatan antar negara.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: すみません、お名前は何とおっしゃいますか。B: 私は木村と申します。先月まで大阪支社で働いていました。",
    hint: "Perkenalan formal",
    q: "Di mana B bekerja sebelumnya?",
    opts: [
      "Kantor pusat di Tokyo",
      "Cabang Osaka",
      "Cabang Nagoya",
      "Cabang Fukuoka",
    ],
    ans: 1,
    exp: "先月まで大阪支社で働いていました (sengetsu made Osaka shisha de hataraite imashita) = sampai bulan lalu bekerja di cabang Osaka.",
  },
  {
    cat: "Perkenalan",
    level: "N4",
    jp: "A: あなたの町はどんな町ですか。B: 海が近くて、魚がとても新鮮です。夏にはたくさん観光客が来ます。",
    hint: "Deskripsi kota asal",
    q: "Apa ciri khas kota B?",
    opts: [
      "Dekat gunung, udaranya sejuk",
      "Dekat laut, ikan segar, banyak turis",
      "Kota besar, ramai",
      "Kota kecil, sepi",
    ],
    ans: 1,
    exp: "海が近くて (umi ga chikakute) = dekat laut; 魚が新鮮 (sakana ga shinsen) = ikan segar; 夏にはたくさん観光客が来ます (natsu ni wa takusan kankoukyaku ga kimasu) = di musim panas banyak turis datang.",
  },
  // ─── N3 ───────────────────────────────────────
  // ========== KATEGORI SEKOLAH (10 soal N3) ==========
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 明日のテストは何時からですか。B: 九時半からです。",
    hint: "Jadwal ujian",
    q: "Jam berapa ujian dimulai?",
    opts: ["9:00", "9:15", "9:30", "10:00"],
    ans: 2,
    exp: "九時半 (kuji han) = 9:30. '半 (han)' = setengah jam.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: この学校には生徒が何人いますか。B: 約八百人です。",
    hint: "Jumlah siswa",
    q: "Berapa jumlah siswa di sekolah?",
    opts: ["600人", "700人", "800人", "900人"],
    ans: 2,
    exp: "八百人 (happyaku-nin) = 800 orang. '約 (yaku)' = sekitar.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 授業は一日に何時間ありますか。B: 六時間です。",
    hint: "Jam pelajaran per hari",
    q: "Berapa jam pelajaran per hari?",
    opts: ["4時間", "5時間", "6時間", "7時間"],
    ans: 2,
    exp: "六時間 (roku-jikan) = 6 jam. '時間 (jikan)' = jam (durasi).",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: このクラスは何人ですか。B: 三十五人です。",
    hint: "Jumlah siswa dalam kelas",
    q: "Berapa siswa di kelas ini?",
    opts: ["25人", "30人", "35人", "40人"],
    ans: 2,
    exp: "三十五人 (sanjuu-go-nin) = 35 orang.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: この教科書はいくらですか。B: 二千五百円です。",
    hint: "Harga buku teks",
    q: "Berapa harga buku teks?",
    opts: ["2,000円", "2,500円", "3,000円", "3,500円"],
    ans: 1,
    exp: "二千五百円 (nisen go-hyaku-en) = 2,500 yen.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 休み時間は何分ですか。B: 十分です。",
    hint: "Waktu istirahat",
    q: "Berapa menit waktu istirahat?",
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: "十分 (juppun) = 10 menit.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 試験はいつですか。B: 来週の水曜日です。",
    hint: "Jadwal ujian",
    q: "Kapan ujian dilaksanakan?",
    opts: ["Senin", "Selasa", "Rabu", "Kamis"],
    ans: 2,
    exp: "水曜日 (suiyoubi) = Rabu.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 日本語のクラスは週に何回ありますか。B: 週に三回あります。",
    hint: "Frekuensi kelas bahasa Jepang",
    q: "Berapa kali kelas bahasa Jepang dalam seminggu?",
    opts: ["1回", "2回", "3回", "4回"],
    ans: 2,
    exp: "週に三回 (shuu ni sankai) = 3 kali seminggu.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: この大学の入学金はいくらですか。B: 三十万円です。",
    hint: "Biaya masuk universitas",
    q: "Berapa biaya masuk universitas?",
    opts: ["10万円", "20万円", "30万円", "40万円"],
    ans: 2,
    exp: "三十万円 (sanjuu-man-en) = 300,000 yen.",
  },
  {
    cat: "Sekolah",
    level: "N3",
    jp: "A: 夏休みはいつからですか。B: 七月二十日からです。",
    hint: "Liburan musim panas",
    q: "Kapan liburan musim panas dimulai?",
    opts: ["7月15日", "7月20日", "7月25日", "8月1日"],
    ans: 1,
    exp: "七月二十日 (shichigatsu hatsuka) = 20 Juli.",
  },

  // ========== KATEGORI BELANJA (10 soal N3) ==========
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このりんごは一ついくらですか。B: 百五十円です。",
    hint: "Harga apel",
    q: "Berapa harga satu apel?",
    opts: ["100円", "150円", "200円", "250円"],
    ans: 1,
    exp: "百五十円 (hyaku go-juu-en) = 150 yen.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: 全部でいくらですか。B: 三千二百円です。",
    hint: "Total belanja",
    q: "Berapa total belanja?",
    opts: ["3,000円", "3,200円", "3,500円", "4,000円"],
    ans: 1,
    exp: "三千二百円 (sanzen ni-hyaku-en) = 3,200 yen.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このシャツは安いですね。B: はい、二千円です。",
    hint: "Harga kemeja",
    q: "Berapa harga kemeja?",
    opts: ["1,000円", "2,000円", "3,000円", "4,000円"],
    ans: 1,
    exp: "二千円 (nisen-en) = 2,000 yen.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このペンは一本いくらですか。B: 百二十円です。",
    hint: "Harga pulpen",
    q: "Berapa harga satu pulpen?",
    opts: ["100円", "120円", "150円", "200円"],
    ans: 1,
    exp: "百二十円 (hyaku ni-juu-en) = 120 yen.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: この靴は何センチですか。B: 二十五センチです。",
    hint: "Ukuran sepatu",
    q: "Berapa ukuran sepatu ini?",
    opts: ["23 cm", "24 cm", "25 cm", "26 cm"],
    ans: 2,
    exp: "二十五センチ (niju-go senchi) = 25 cm.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: この店は何時に開きますか。B: 十時に開きます。",
    hint: "Jam buka toko",
    q: "Jam berapa toko ini buka?",
    opts: ["9:00", "9:30", "10:00", "10:30"],
    ans: 2,
    exp: "十時 (juu-ji) = 10:00.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このケーキは一個いくらですか。B: 三百五十円です。",
    hint: "Harga kue",
    q: "Berapa harga satu kue?",
    opts: ["250円", "300円", "350円", "400円"],
    ans: 2,
    exp: "三百五十円 (sanbyaku go-juu-en) = 350 yen.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: 千円でおつりはありますか。B: 五百円おつりです。",
    hint: "Kembalian",
    q: "Jika membayar dengan 1,000 yen, berapa kembalian?",
    opts: ["300円", "400円", "500円", "600円"],
    ans: 2,
    exp: "五百円 (go-hyaku-en) = 500 yen kembalian.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: このかばんはいくらですか。B: 六千五百円です。",
    hint: "Harga tas",
    q: "Berapa harga tas?",
    opts: ["5,500円", "6,000円", "6,500円", "7,000円"],
    ans: 2,
    exp: "六千五百円 (rokusen go-hyaku-en) = 6,500 yen.",
  },
  {
    cat: "Belanja",
    level: "N3",
    jp: "A: この店は何時に閉まりますか。B: 八時に閉まります。",
    hint: "Jam tutup toko",
    q: "Jam berapa toko ini tutup?",
    opts: ["7:00", "7:30", "8:00", "8:30"],
    ans: 2,
    exp: "八時 (hachi-ji) = 8:00.",
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N3) ==========
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 駅までどのくらいかかりますか。B: 歩いて十分です。",
    hint: "Jarak ke stasiun",
    q: "Berapa menit jalan kaki ke stasiun?",
    opts: ["5分", "10分", "15分", "20分"],
    ans: 1,
    exp: "十分 (juppun) = 10 menit.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 次の電車は何時ですか。B: 九時十五分です。",
    hint: "Jadwal kereta",
    q: "Jam berapa kereta berikutnya?",
    opts: ["9:00", "9:10", "9:15", "9:30"],
    ans: 2,
    exp: "九時十五分 (kuji juugo-fun) = 9:15.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 東京までどのくらいかかりますか。B: 新幹線で二時間かかります。",
    hint: "Waktu tempuh ke Tokyo",
    q: "Berapa lama ke Tokyo dengan shinkansen?",
    opts: ["1時間", "1.5時間", "2時間", "2.5時間"],
    ans: 2,
    exp: "二時間 (ni-jikan) = 2 jam.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: このバスは何分おきに来ますか。B: 十五分おきに来ます。",
    hint: "Frekuensi bus",
    q: "Berapa interval kedatangan bus?",
    opts: ["5分", "10分", "15分", "20分"],
    ans: 2,
    exp: "十五分おき (juugo-fun oki) = setiap 15 menit.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 飛行機は何時に着きますか。B: 十時半に着きます。",
    hint: "Waktu kedatangan pesawat",
    q: "Jam berapa pesawat tiba?",
    opts: ["10:00", "10:15", "10:30", "11:00"],
    ans: 2,
    exp: "十時半 (juu-ji han) = 10:30.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: ここから空港までタクシーでいくらですか。B: 約三千円です。",
    hint: "Biaya taksi ke bandara",
    q: "Berapa biaya taksi ke bandara?",
    opts: ["2,000円", "2,500円", "3,000円", "3,500円"],
    ans: 2,
    exp: "三千円 (sanzen-en) = 3,000 yen.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 自転車で駅まで何分ですか。B: 五分です。",
    hint: "Waktu ke stasiun dengan sepeda",
    q: "Berapa menit ke stasiun dengan sepeda?",
    opts: ["3分", "5分", "8分", "10分"],
    ans: 1,
    exp: "五分 (go-fun) = 5 menit.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 電車の料金はいくらですか。B: 二百円です。",
    hint: "Tarif kereta",
    q: "Berapa tarif kereta?",
    opts: ["150円", "180円", "200円", "220円"],
    ans: 2,
    exp: "二百円 (ni-hyaku-en) = 200 yen.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: この道は何キロメートルですか。B: 三キロメートルです。",
    hint: "Jarak jalan",
    q: "Berapa kilometer jarak jalan ini?",
    opts: ["1 km", "2 km", "3 km", "4 km"],
    ans: 2,
    exp: "三キロメートル (san kiro-me-toru) = 3 km.",
  },
  {
    cat: "Transportasi",
    level: "N3",
    jp: "A: 新幹線は何時に出発しますか。B: 七時四十分に出発します。",
    hint: "Jadwal keberangkatan shinkansen",
    q: "Jam berapa shinkansen berangkat?",
    opts: ["7:20", "7:30", "7:40", "8:00"],
    ans: 2,
    exp: "七時四十分 (shichiji yonjuppun) = 7:40.",
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N3) ==========
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 私は毎朝七時に起きます。B: 私も七時です。",
    hint: "Kebiasaan bangun pagi",
    q: "Jam berapa A bangun setiap pagi?",
    opts: ["6:00", "6:30", "7:00", "7:30"],
    ans: 2,
    exp: "七時 (shichi-ji) = 7:00.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 夜は何時に寝ますか。B: 十一時ごろ寝ます。",
    hint: "Waktu tidur",
    q: "Jam berapa B tidur?",
    opts: ["10:00", "10:30", "11:00", "11:30"],
    ans: 2,
    exp: "十一時ごろ (juu-ichi-ji goro) = sekitar 11:00.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 毎日何時間働きますか。B: 八時間働きます。",
    hint: "Jam kerja",
    q: "Berapa jam kerja per hari?",
    opts: ["6時間", "7時間", "8時間", "9時間"],
    ans: 2,
    exp: "八時間 (hachi-jikan) = 8 jam.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 週末は何をしますか。B: 運動をします。毎週二時間です。",
    hint: "Olahraga akhir pekan",
    q: "Berapa jam B berolahraga setiap minggu?",
    opts: ["1時間", "1.5時間", "2時間", "2.5時間"],
    ans: 2,
    exp: "二時間 (ni-jikan) = 2 jam.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 一ヶ月の生活費はいくらですか。B: 約十五万円です。",
    hint: "Biaya hidup per bulan",
    q: "Berapa biaya hidup per bulan?",
    opts: ["10万円", "15万円", "20万円", "25万円"],
    ans: 1,
    exp: "十五万円 (juugo-man-en) = 150,000 yen.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 毎日何時間テレビを見ますか。B: 一時間半です。",
    hint: "Waktu menonton TV",
    q: "Berapa jam B menonton TV setiap hari?",
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 2,
    exp: "一時間半 (ichi-jikan han) = 1.5 jam.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 何時に朝ごはんを食べますか。B: 七時半に食べます。",
    hint: "Waktu sarapan",
    q: "Jam berapa B sarapan?",
    opts: ["7:00", "7:15", "7:30", "8:00"],
    ans: 2,
    exp: "七時半 (shichi-ji han) = 7:30.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 今何時ですか。B: 三時二十分です。",
    hint: "Waktu saat ini",
    q: "Jam berapa sekarang?",
    opts: ["3:10", "3:15", "3:20", "3:25"],
    ans: 2,
    exp: "三時二十分 (san-ji nijuppun) = 3:20.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 誕生日はいつですか。B: 八月十五日です。",
    hint: "Tanggal lahir",
    q: "Kapan ulang tahun B?",
    opts: ["8月14日", "8月15日", "8月16日", "8月17日"],
    ans: 1,
    exp: "八月十五日 (hachigatsu juugo-nichi) = 15 Agustus.",
  },
  {
    cat: "Kehidupan",
    level: "N3",
    jp: "A: 毎日何時に家を出ますか。B: 八時十分に家を出ます。",
    hint: "Waktu berangkat rumah",
    q: "Jam berapa B berangkat dari rumah?",
    opts: ["8:00", "8:05", "8:10", "8:15"],
    ans: 2,
    exp: "八時十分 (hachi-ji juppun) = 8:10.",
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N3) ==========
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: このパーティーには何人ぐらい来ますか。B: 二十人ぐらい来ます。",
    hint: "Jumlah tamu pesta",
    q: "Berapa perkiraan jumlah tamu?",
    opts: ["10人", "15人", "20人", "25人"],
    ans: 2,
    exp: "二十人ぐらい (nijuu-nin gurai) = sekitar 20 orang.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 明日の会議は何時からですか。B: 十時からです。",
    hint: "Waktu rapat",
    q: "Jam berapa rapat dimulai?",
    opts: ["9:00", "9:30", "10:00", "10:30"],
    ans: 2,
    exp: "十時 (juu-ji) = 10:00.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: この仕事はどのくらいかかりますか。B: 三時間ぐらいです。",
    hint: "Waktu pekerjaan",
    q: "Berapa lama pekerjaan ini?",
    opts: ["1時間", "2時間", "3時間", "4時間"],
    ans: 2,
    exp: "三時間ぐらい (san-jikan gurai) = sekitar 3 jam.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 昼ごはんは何時に食べますか。B: 十二時に食べます。",
    hint: "Waktu makan siang",
    q: "Jam berapa B makan siang?",
    opts: ["11:00", "11:30", "12:00", "12:30"],
    ans: 2,
    exp: "十二時 (juu-ni-ji) = 12:00.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 今週の土曜日は暇ですか。B: いいえ、午後から予定があります。",
    hint: "Rencana akhir pekan",
    q: "Apa yang B lakukan pada hari Sabtu?",
    opts: [
      "Ada rencana dari siang",
      "Tidak ada rencana",
      "Bekerja",
      "Tidak tahu",
    ],
    ans: 0,
    exp: "午後から (gogo kara) = dari siang; 予定があります (yotei ga arimasu) = ada rencana.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 今度の旅行はいつですか。B: 来月の五日です。",
    hint: "Jadwal perjalanan",
    q: "Kapan perjalanan tersebut?",
    opts: ["4日", "5日", "6日", "Bulan depan tanggal 5"],
    ans: 3,
    exp: "来月の五日 (raigetsu no itsuka) = bulan depan tanggal 5.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: コーヒーを何杯飲みますか。B: 二杯飲みます。",
    hint: "Minum kopi",
    q: "Berapa gelas kopi yang diminum?",
    opts: ["1杯", "2杯", "3杯", "4杯"],
    ans: 1,
    exp: "二杯 (ni-hai) = 2 gelas.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 映画は何時に終わりますか。B: 九時半に終わります。",
    hint: "Waktu selesai film",
    q: "Jam berapa film selesai?",
    opts: ["9:00", "9:15", "9:30", "10:00"],
    ans: 2,
    exp: "九時半 (ku-ji han) = 9:30.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: この町には何人が住んでいますか。B: 約二万人です。",
    hint: "Populasi kota",
    q: "Berapa populasi kota ini?",
    opts: ["10,000人", "15,000人", "20,000人", "25,000人"],
    ans: 2,
    exp: "二万人 (ni-man-nin) = 20,000 orang.",
  },
  {
    cat: "Percakapan",
    level: "N3",
    jp: "A: 今月の給料はいくらでしたか。B: 二十二万円でした。",
    hint: "Gaji bulanan",
    q: "Berapa gaji bulan ini?",
    opts: ["20万円", "21万円", "22万円", "23万円"],
    ans: 2,
    exp: "二十二万円 (nijuu-ni-man-en) = 220,000 yen.",
  },

  // ========== KATEGORI KOSAKATA (10 soal N3) ==========
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この本は何ページありますか。B: 二百ページあります。",
    hint: "Jumlah halaman buku",
    q: "Berapa halaman buku ini?",
    opts: ["100頁", "150頁", "200頁", "250頁"],
    ans: 2,
    exp: "二百ページ (ni-hyaku peeji) = 200 halaman.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この箱の中に何個ありますか。B: 十二個あります。",
    hint: "Jumlah benda",
    q: "Berapa jumlah benda di dalam kotak?",
    opts: ["8個", "10個", "12個", "15個"],
    ans: 2,
    exp: "十二個 (juu-ni-ko) = 12 buah.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この花は何本買いましたか。B: 五本買いました。",
    hint: "Membeli bunga",
    q: "Berapa tangkai bunga yang dibeli?",
    opts: ["2本", "3本", "4本", "5本"],
    ans: 3,
    exp: "五本 (go-hon) = 5 tangkai (benda panjang).",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: このケーキは何切れありますか。B: 八切れあります。",
    hint: "Potongan kue",
    q: "Berapa potong kue ini?",
    opts: ["4切れ", "6切れ", "8切れ", "10切れ"],
    ans: 2,
    exp: "八切れ (hachi-kire) = 8 potong.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この町の人口は何万人ですか。B: 十二万人です。",
    hint: "Populasi kota",
    q: "Berapa populasi kota ini?",
    opts: ["10万人", "11万人", "12万人", "13万人"],
    ans: 2,
    exp: "十二万人 (juu-ni-man-nin) = 120,000 orang.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: この漢字は何画ですか。B: 十五画です。",
    hint: "Jumlah coretan kanji",
    q: "Berapa coretan kanji ini?",
    opts: ["12画", "13画", "14画", "15画"],
    ans: 3,
    exp: "十五画 (juugo-kaku) = 15 coretan.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: このバイクは何台ありますか。B: 七台あります。",
    hint: "Jumlah motor",
    q: "Berapa unit motor di sini?",
    opts: ["4台", "5台", "6台", "7台"],
    ans: 3,
    exp: "七台 (nana-dai) = 7 unit.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: 今日は何月何日ですか。B: 五月三日です。",
    hint: "Tanggal hari ini",
    q: "Tanggal berapa hari ini?",
    opts: ["5月2日", "5月3日", "5月4日", "5月5日"],
    ans: 1,
    exp: "五月三日 (gogatsu mikka) = 3 Mei.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: あなたは何歳ですか。B: 二十八歳です。",
    hint: "Umur",
    q: "Berapa umur B?",
    opts: ["26歳", "27歳", "28歳", "29歳"],
    ans: 2,
    exp: "二十八歳 (nijuu-hachi-sai) = 28 tahun.",
  },
  {
    cat: "Kosakata",
    level: "N3",
    jp: "A: このレストランは何階にありますか。B: 三階にあります。",
    hint: "Lantai restoran",
    q: "Di lantai berapa restoran ini?",
    opts: ["1階", "2階", "3階", "4階"],
    ans: 2,
    exp: "三階 (san-kai) = lantai 3.",
  },

  // ========== KATEGORI PERKENALAN (10 soal N3) ==========
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 初めまして。私は佐藤です。B: 佐藤さんはおいくつですか。",
    hint: "Perkenalan",
    q: "Apa yang ditanyakan B kepada A?",
    opts: ["Nama", "Umur", "Pekerjaan", "Hobi"],
    ans: 1,
    exp: "おいくつ (oikutsu) = umur (cara sopan).",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は日本人です。B: 私も日本人です。",
    hint: "Kebangsaan",
    q: "Apa kebangsaan A dan B?",
    opts: [
      "Keduanya orang Jepang",
      "A orang Jepang, B bukan",
      "A bukan orang Jepang, B orang Jepang",
      "Keduanya bukan orang Jepang",
    ],
    ans: 0,
    exp: "私は日本人です (watashi wa nihonjin desu) = saya orang Jepang; 私も (watashi mo) = saya juga.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は会社員です。B: 私は大学生です。",
    hint: "Pekerjaan",
    q: "Apa pekerjaan A dan B?",
    opts: [
      "Keduanya karyawan",
      "A karyawan, B mahasiswa",
      "A mahasiswa, B karyawan",
      "Keduanya mahasiswa",
    ],
    ans: 1,
    exp: "会社員 (kaishain) = karyawan; 大学生 (daigakusei) = mahasiswa.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私の趣味は音楽を聞くことです。B: 私も音楽が好きです。",
    hint: "Hobi",
    q: "Apa hobi A?",
    opts: ["Mendengarkan musik", "Bermain musik", "Menyanyi", "Menari"],
    ans: 0,
    exp: "音楽を聞くこと (ongaku o kiku koto) = mendengarkan musik.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は三年間日本語を勉強しました。B: それで、日本語が上手ですね。",
    hint: "Studi bahasa",
    q: "Berapa lama A belajar bahasa Jepang?",
    opts: ["1年", "2年", "3年", "4年"],
    ans: 2,
    exp: "三年間 (sannen-kan) = 3 tahun.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私の家族は五人家族です。B: にぎやかでいいですね。",
    hint: "Keluarga",
    q: "Berapa anggota keluarga A?",
    opts: ["3人", "4人", "5人", "6人"],
    ans: 2,
    exp: "五人家族 (gonin kazoku) = 5 orang.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は一昨年、日本に来ました。B: もう二年になりますね。",
    hint: "Kedatangan ke Jepang",
    q: "Jika sekarang tahun 2024, kapan A datang ke Jepang?",
    opts: ["2021年", "2022年", "2023年", "2024年"],
    ans: 1,
    exp: "一昨年 (ototoshi) = 2 tahun lalu. 2024 - 2 = 2022年.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は毎日一時間日本語を勉強します。B: 一時間は短いですね。",
    hint: "Belajar bahasa",
    q: "Berapa jam A belajar bahasa Jepang setiap hari?",
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 1,
    exp: "一時間 (ichi-jikan) = 1 jam.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は三年前に大学を卒業しました。B: それで、今は働いていますか。",
    hint: "Riwayat pendidikan",
    q: "Kapan A lulus dari universitas?",
    opts: ["1年前", "2年前", "3年前", "4年前"],
    ans: 2,
    exp: "三年前 (sannen mae) = 3 tahun yang lalu.",
  },
  {
    cat: "Perkenalan",
    level: "N3",
    jp: "A: 私は二十歳です。B: 私は二十五歳です。",
    hint: "Perkenalan umur",
    q: "Berapa selisih umur A dan B?",
    opts: ["3歳", "4歳", "5歳", "6歳"],
    ans: 2,
    exp: "A = 20歳, B = 25歳. Selisih = 5歳.",
  },
  // ─── N2 ───────────────────────────────────────
  // ========== KATEGORI SEKOLAH (10 soal N2) ==========
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 今学期の履修登録は十五単位までしかできません。B: それなら、必修の六単位を除くと、選択科目は九単位までしか取れませんね。",
    hint: "Pendaftaran mata kuliah",
    q: "Berapa maksimal SKS untuk mata kuliah pilihan?",
    opts: ["6 SKS", "9 SKS", "12 SKS", "15 SKS"],
    ans: 1,
    exp: "履修登録 (rishuu touroku) = pendaftaran mata kuliah; 必修 (hisshuu) = mata kuliah wajib; 選択科目 (sentaku kamoku) = mata kuliah pilihan. 15 - 6 = 9 SKS.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 今回の試験の合格率は何パーセントでしたか。B: 受験者百二十名のうち、合格者は七十二名でした。",
    hint: "Hasil ujian",
    q: "Berapa persen tingkat kelulusan ujian tersebut?",
    opts: ["50%", "60%", "70%", "80%"],
    ans: 1,
    exp: "合格率 (goukaku-ritsu) = tingkat kelulusan; 受験者 (jukensha) = peserta ujian; 合格者 (goukakusha) = peserta yang lulus. 72/120 × 100 = 60%.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 博士課程に進学するなら、三年間の研究計画を綿密に立てる必要があります。B: 三年はあっという間ですから、計画性が重要ですね。",
    hint: "Pendidikan doktoral",
    q: "Berapa lama durasi program doktoral yang dibahas?",
    opts: ["1 tahun", "2 tahun", "3 tahun", "4 tahun"],
    ans: 2,
    exp: "博士課程 (hakushi katei) = program doktoral; 三年間 (sannen-kan) = 3 tahun; 綿密 (mimmitsu) = teliti/detail.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 小論文の字数制限は八百字以上、千二百字以内です。B: では、ちょうど千字程度にまとめるのが理想ですね。",
    hint: "Batasan jumlah kata dalam esai",
    q: "Berapa jumlah kata yang ideal untuk esai tersebut?",
    opts: ["600字", "800字", "1000字", "1200字"],
    ans: 2,
    exp: "字数制限 (jisuu seigen) = batasan jumlah karakter; 以上 (ijou) = di atas; 以内 (inai) = di bawah; 千字程度 (senji teido) = sekitar 1000 karakter.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 夏休みはいつからいつまでですか。B: 八月一日から九月十五日までです。",
    hint: "Jadwal liburan sekolah",
    q: "Berapa lama liburan musim panas tersebut?",
    opts: ["1 bulan", "1.5 bulan", "2 bulan", "2.5 bulan"],
    ans: 1,
    exp: "八月一日 (hachigatsu tsuitachi) = 1 Agustus; 九月十五日 (kugatsu juugo-nichi) = 15 September. Total = 1.5 bulan.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 論文の提出期限は今月末ですが、まだ三分の二しか書き終えていません。B: それは大変ですね。残り十日で仕上げるのは厳しいかもしれません。",
    hint: "Penyelesaian tesis",
    q: "Jika deadline akhir bulan dan hari ini tanggal 20, berapa hari tersisa untuk menyelesaikan tesis?",
    opts: ["5 hari", "7 hari", "10 hari", "12 hari"],
    ans: 2,
    exp: "提出期限 (teishutsu kigen) = batas pengumpulan; 三分の二 (sanbun no ni) = 2/3; 残り (nokori) = sisa. 30 - 20 = 10 hari.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: このクラスは男子が十八人、女子が二十二人で、合計四十人です。B: 女子の比率の方が高いですね。",
    hint: "Komposisi kelas",
    q: "Berapa perbandingan jumlah siswa laki-laki dan perempuan?",
    opts: ["45%:55%", "50%:50%", "55%:45%", "40%:60%"],
    ans: 0,
    exp: "男子 (danshi) = laki-laki; 女子 (joshi) = perempuan. 18/40 = 45%, 22/40 = 55%.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 研究費の申請額は五百万円ですが、採択されれば設備投資に使えます。B: それが通れば、かなり研究環境が改善されますね。",
    hint: "Pengajuan dana penelitian",
    q: "Berapa jumlah dana penelitian yang diajukan?",
    opts: ["300万円", "400万円", "500万円", "600万円"],
    ans: 2,
    exp: "研究費 (kenkyuu-hi) = dana penelitian; 申請額 (shinsei-gaku) = jumlah yang diajukan; 採択 (saitaku) = diterima/disetujui.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: この大学の学生数は約一万二千人で、そのうち留学生は八百人だそうです。B: 留学生の割合は一割にも満たないのですね。",
    hint: "Statistik universitas",
    q: "Berapa persentase mahasiswa asing di universitas tersebut?",
    opts: ["約5%", "約7%", "約9%", "約11%"],
    ans: 1,
    exp: "学生数 (gakusei-suu) = jumlah mahasiswa; 留学生 (ryuugakusei) = mahasiswa asing; 割合 (wariai) = persentase. 800/12.000 = 6.67% ≈ 7%.",
  },
  {
    cat: "Sekolah",
    level: "N2",
    jp: "A: 来年度の入試倍率は約三倍と予想されています。B: それなら、合格するのはかなり難しいでしょうね。",
    hint: "Prediksi tingkat persaingan ujian masuk",
    q: "Apa arti dari '倍率三倍' dalam konteks ini?",
    opts: [
      "1 dari 3 pendaftar diterima",
      "3 dari 10 pendaftar diterima",
      "30% dari pendaftar diterima",
      "Semua pendaftar diterima",
    ],
    ans: 0,
    exp: "倍率 (bairitsu) = rasio persaingan; 三倍 (sanbai) = 3 kali lipat. Artinya dari 3 pendaftar, hanya 1 yang diterima.",
  },

  // ========== KATEGORI BELANJA (10 soal N2) ==========
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: このスーパーは火曜日がポイント五倍デーです。一万円以上買うと、さらに割引が適用されます。B: それなら、まとめ買いするのが得策ですね。",
    hint: "Program poin supermarket",
    q: "Pada hari apa poin belanja menjadi 5 kali lipat?",
    opts: ["Senin", "Selasa", "Rabu", "Kamis"],
    ans: 1,
    exp: "火曜日 (kayoubi) = Selasa; ポイント五倍 (pointo gobai) = poin 5x lipat; 得策 (tokusaku) = strategi yang menguntungkan.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この服は定価二万円のところ、七割引きになっています。B: それなら六千円ですね。安いですね。",
    hint: "Diskon pakaian",
    q: "Berapa harga pakaian setelah diskon?",
    opts: ["4.000円", "6.000円", "8.000円", "10.000円"],
    ans: 1,
    exp: "定価 (teika) = harga normal; 七割引き (nana-wari-biki) = diskon 70%. 20.000 × 30% = 6.000円.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この商品は三個入りで五百円です。一個だけ欲しいのですが。B: バラ売りもしていますよ。一個二百円です。",
    hint: "Pembelian satuan vs paket",
    q: "Berapa lebih mahal membeli 1 buah dibanding membeli per paket (3 buah)?",
    opts: ["約30円", "約50円", "約80円", "約100円"],
    ans: 0,
    exp: "三個入り (sanko-iri) = paket 3 buah; バラ売り (bara-uri) = dijual satuan. Paket = 500/3 ≈ 167円/buah, satuan = 200円. Selisih ≈ 33円.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 今年の百貨店の売上は前年比で九十八パーセントでした。B: わずか二パーセントの減少ですが、それでも消費者マインドの低下が伺えますね。",
    hint: "Tren penjualan department store",
    q: "Bagaimana tren penjualan department store tahun ini?",
    opts: [
      "Meningkat 2% dari tahun lalu",
      "Menurun 2% dari tahun lalu",
      "Stabil dari tahun lalu",
      "Meningkat 8% dari tahun lalu",
    ],
    ans: 1,
    exp: "前年比 (zennen-hi) = perbandingan tahun sebelumnya; 九十八パーセント = 98%. Ini berarti penurunan 2% dari tahun lalu.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 予算は三万円ですが、このセットを買うと二万五千円ですから、五千円余りますね。B: その余ったお金で何か買い足せますね。",
    hint: "Belanja dengan budget",
    q: "Berapa sisa uang setelah membeli barang tersebut?",
    opts: ["2.000円", "3.000円", "5.000円", "8.000円"],
    ans: 2,
    exp: "予算 (yosan) = budget; 余る (amaru) = sisa. 30.000 - 25.000 = 5.000円.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 来月から消費税率が八パーセントから十パーセントに上がります。B: それでは、一万円の買い物をすると、税金が二百円増える計算ですね。",
    hint: "Kenaikan pajak konsumsi",
    q: "Berapa kenaikan pajak untuk pembelian 10.000 yen?",
    opts: ["100円", "150円", "200円", "250円"],
    ans: 2,
    exp: "消費税 (shouhizei) = pajak konsumsi; 増える (fueru) = meningkat. 10% - 8% = 2%; 10.000 × 2% = 200円.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: このメンバーシップカードは年会費五千円ですが、年間一万円以上買うと元が取れます。B: それなら、頻繁に買う人にはお得ですね。",
    hint: "Keanggotaan berbayar",
    q: "Berapa minimal belanja per tahun agar kartu keanggotaan menguntungkan?",
    opts: ["5.000円", "8.000円", "10.000円", "15.000円"],
    ans: 2,
    exp: "年会費 (nenkai-hi) = biaya tahunan; 元が取れる (moto ga toreru) = balik modal. Minimal belanja 10.000円.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: 三割引のセールが今週末までです。B: では、一万五千円のジャケットが一万五百円になるのですね。",
    hint: "Perhitungan diskon",
    q: "Berapa harga jaket setelah diskon 30%?",
    opts: ["9.000円", "10.000円", "10.500円", "11.000円"],
    ans: 2,
    exp: "三割引 (san-wari-biki) = diskon 30%. 15.000 × 70% = 10.500円.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この新製品は初回限定で五千円ですが、通常価格は八千円です。B: それなら、今買うのが一番お得ですね。",
    hint: "Harga promo produk baru",
    q: "Berapa selisih antara harga promo dan harga normal?",
    opts: ["2.000円", "3.000円", "4.000円", "5.000円"],
    ans: 1,
    exp: "初回限定 (shokai gentei) = edisi terbatas pertama; 通常価格 (tsuujou kakaku) = harga normal. 8.000 - 5.000 = 3.000円.",
  },
  {
    cat: "Belanja",
    level: "N2",
    jp: "A: この商品は昨年より価格が十五パーセント値上がりしました。B: それでも、他社よりはまだ安いので購入を検討しています。",
    hint: "Kenaikan harga produk",
    q: "Jika harga tahun lalu 20.000円, berapa harga sekarang?",
    opts: ["21.000円", "22.000円", "23.000円", "24.000円"],
    ans: 2,
    exp: "値上がり (neagari) = kenaikan harga; 十五パーセント (juugo paasento) = 15%. 20.000 × 1.15 = 23.000円.",
  },

  // ========== KATEGORI TRANSPORTASI (10 soal N2) ==========
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 東京から大阪まで新幹線で約二時間半です。B: 飛行機なら一時間半で着きますが、空港までの時間を考えると新幹線の方が便利ですね。",
    hint: "Perbandingan waktu tempuh",
    q: "Berapa selisih waktu tempuh antara shinkansen dan pesawat?",
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 1,
    exp: "新幹線 (shinkansen) = kereta cepat; 飛行機 (hikouki) = pesawat. 2.5 - 1.5 = 1 jam.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: このバスは一時間に三本運行しています。B: ということは、平均して二十分に一本の割合ですね。",
    hint: "Frekuensi bus",
    q: "Berapa interval waktu antar bus?",
    opts: ["15分", "20分", "25分", "30分"],
    ans: 1,
    exp: "運行 (unkou) = beroperasi; 割合 (wariai) = rasio. 60/3 = 20 menit.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 通勤時間は片道一時間半で、そのうち四十分は電車の中です。B: 往復で三時間、電車内だけで八十分も費やすのですね。",
    hint: "Waktu perjalanan pulang-pergi",
    q: "Berapa total waktu perjalanan pulang-pergi?",
    opts: ["2時間", "2.5時間", "3時間", "3.5時間"],
    ans: 2,
    exp: "片道 (katamichi) = satu arah; 往復 (oufuku) = pulang-pergi. 1.5 × 2 = 3 jam.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 次の電車は八時十五分発で、九時三分着です。B: それなら所要時間は四十八分ですね。",
    hint: "Jadwal kereta",
    q: "Berapa lama waktu perjalanan kereta tersebut?",
    opts: ["45分", "48分", "50分", "55分"],
    ans: 1,
    exp: "発 (hatsu) = berangkat; 着 (chaku) = tiba. 9:03 - 8:15 = 48 menit.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 首都高速の渋滞で、通常三十分のところを二時間もかかりました。B: それはひどい渋滞ですね。時間に余裕を持って出発すべきでした。",
    hint: "Keterlambatan akibat kemacetan",
    q: "Berapa lama tambahan waktu akibat kemacetan?",
    opts: ["30分", "1時間", "1.5時間", "2時間"],
    ans: 2,
    exp: "渋滞 (juutai) = kemacetan; 通常 (tsuujou) = biasanya; 余裕 (yoyuu) = kelonggaran waktu. 2 - 0.5 = 1.5 jam.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: タクシーで行くと五千円くらいかかります。B: 地下鉄なら二百八十円で行けますから、地下鉄の方が安いですね。",
    hint: "Perbandingan biaya transportasi",
    q: "Berapa selisih biaya antara taksi dan subway?",
    opts: ["3.000円", "4.000円", "4.500円", "5.000円"],
    ans: 2,
    exp: "タクシー = taksi; 地下鉄 (chikatetsu) = subway. 5.000 - 280 = 4.720円 ≈ 4.500円.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: この路線は一日の平均利用者数が二十五万人で、ピーク時は四十万人に達します。B: 朝夕のラッシュ時は特に混雑が激しいでしょうね。",
    hint: "Statistik pengguna transportasi",
    q: "Berapa selisih antara rata-rata pengguna dan pengguna pada jam sibuk?",
    opts: ["10万人", "15万人", "20万人", "25万人"],
    ans: 1,
    exp: "平均利用者数 (heikin riyousha-suu) = rata-rata pengguna; ピーク時 (piiku-ji) = jam sibuk. 40 - 25 = 15万人.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 自転車で駅まで十五分、電車で二十分、会社まで徒歩で五分です。B: 合計すると四十分の通勤時間ですね。",
    hint: "Rincian waktu perjalanan",
    q: "Berapa total waktu perjalanan ke kantor?",
    opts: ["30分", "35分", "40分", "45分"],
    ans: 2,
    exp: "自転車 (jitensha) = sepeda; 徒歩 (toho) = jalan kaki. 15 + 20 + 5 = 40分.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: 新幹線の自由席は一万二千円、指定席は一万五千円です。B: それなら、自由席の方が三千円安いのですね。",
    hint: "Perbandingan harga tiket shinkansen",
    q: "Berapa selisih harga antara tiket bebas dan tiket terpesan?",
    opts: ["2.000円", "3.000円", "4.000円", "5.000円"],
    ans: 1,
    exp: "自由席 (jiyuuseki) = tiket bebas; 指定席 (shiteiseki) = tiket terpesan. 15.000 - 12.000 = 3.000円.",
  },
  {
    cat: "Transportasi",
    level: "N2",
    jp: "A: ここから空港までタクシーで一時間、バスでは一時間半かかります。B: では、タクシーの方が三十分早く着きますね。",
    hint: "Perbandingan waktu ke bandara",
    q: "Berapa selisih waktu antara taksi dan bus?",
    opts: ["15分", "30分", "45分", "60分"],
    ans: 1,
    exp: "タクシー = taksi; バス = bus. 90 - 60 = 30分.",
  },

  // ========== KATEGORI KEHIDUPAN (10 soal N2) ==========
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 国民の平均寿命は男性が八十一歳、女性が八十七歳です。B: 女性の方が六年長生きするのですね。",
    hint: "Statistik harapan hidup",
    q: "Berapa selisih harapan hidup antara pria dan wanita?",
    opts: ["4年", "5年", "6年", "7年"],
    ans: 2,
    exp: "平均寿命 (heikin jumyou) = rata-rata harapan hidup; 長生き (nagaiki) = berumur panjang. 87 - 81 = 6年.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 日本人の平均的な年間所得は四百四十万円だそうです。B: 都市部と地方ではかなり差がありますよね。",
    hint: "Pendapatan rata-rata",
    q: "Berapa pendapatan rata-rata tahunan orang Jepang?",
    opts: ["400万円", "440万円", "480万円", "500万円"],
    ans: 1,
    exp: "年間所得 (nenkan shotoku) = pendapatan tahunan; 四百四十万円 (yonhyaku yonjuu-man-en) = 4.400.000 yen.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: この地域の高齢化率は三十パーセントを超えています。B: 三人に一人が高齢者という計算ですね。",
    hint: "Tingkat penuaan penduduk",
    q: "Apa arti dari tingkat penuaan 30% tersebut?",
    opts: [
      "1/2 orang adalah lansia",
      "1/3 orang adalah lansia",
      "1/4 orang adalah lansia",
      "1/5 orang adalah lansia",
    ],
    ans: 1,
    exp: "高齢化率 (koureika-ritsu) = tingkat penuaan; 超える (koeru) = melebihi. 30% = 3 dari 10 = sekitar 1/3.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 年間の食料自給率はカロリーベースで三十八パーセントです。B: まだまだ低いですね。食料安全保障が懸念されます。",
    hint: "Tingkat swasembada pangan",
    q: "Berapa tingkat swasembada pangan berdasarkan kalori?",
    opts: ["28%", "33%", "38%", "43%"],
    ans: 2,
    exp: "食料自給率 (shokuryou jikyuu-ritsu) = tingkat swasembada pangan; カロリーベース = berdasarkan kalori. Angkanya 38%.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: このマンションは築四十年で、来年大規模修繕が予定されています。B: 修繕積立金が足りるか心配ですね。",
    hint: "Perbaikan gedung tua",
    q: "Berapa umur bangunan apartemen tersebut?",
    opts: ["30年", "35年", "40年", "45年"],
    ans: 2,
    exp: "築 (chiku) = usia bangunan; 大規模修繕 (daikibo shuzen) = perbaikan besar-besaran. 40年.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 東京の平均家賃はワンルームで約八万円です。B: 地方都市の倍以上ですね。",
    hint: "Biaya sewa di Tokyo",
    q: "Berapa rata-rata sewa apartemen tipe studio di Tokyo?",
    opts: ["6万円", "7万円", "8万円", "9万円"],
    ans: 2,
    exp: "ワンルーム = studio; 平均家賃 (heikin yachin) = rata-rata sewa. 約8万円.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 年間の医療費は国民一人当たり約三十五万円です。B: 高齢化の影響で今後も増加が見込まれます。",
    hint: "Biaya kesehatan per kapita",
    q: "Berapa biaya kesehatan per orang per tahun?",
    opts: ["25万円", "30万円", "35万円", "40万円"],
    ans: 2,
    exp: "医療費 (iryou-hi) = biaya kesehatan; 一人当たり (hitori-atari) = per orang. 35万円.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: この地域の出生率は一・四で、人口の維持に必要な二・一を大きく下回っています。B: 少子化対策が急務ですね。",
    hint: "Tingkat kelahiran",
    q: "Berapa tingkat kelahiran yang dibutuhkan untuk mempertahankan populasi?",
    opts: ["1.4", "1.8", "2.1", "2.5"],
    ans: 2,
    exp: "出生率 (shusseiritsu) = tingkat kelahiran; 人口の維持 (jinkou no iji) = mempertahankan populasi. 2.1.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: この二十年で、単身世帯の数が倍以上に増えました。B: 核家族化も進んでいますからね。",
    hint: "Tren perubahan keluarga",
    q: "Apa yang terjadi dengan jumlah rumah tangga lajang dalam 20 tahun terakhir?",
    opts: [
      "Menurun drastis",
      "Meningkat sedikit",
      "Meningkat lebih dari 2x lipat",
      "Stabil",
    ],
    ans: 2,
    exp: "単身世帯 (tanshin setai) = rumah tangga lajang; 倍以上 (bai ijou) = lebih dari dua kali lipat.",
  },
  {
    cat: "Kehidupan",
    level: "N2",
    jp: "A: 年間のゴミ排出量は約四百五十万トンで、リサイクル率は二十パーセントです。B: もっとリサイクルを進めるべきですね。",
    hint: "Statistik sampah dan daur ulang",
    q: "Berapa ton sampah yang tidak didaur ulang per tahun?",
    opts: ["300万トン", "360万トン", "400万トン", "450万トン"],
    ans: 1,
    exp: "排出量 (haishutsu-ryou) = jumlah sampah; リサイクル率 = tingkat daur ulang. 450 × 80% = 360万トン.",
  },

  // ========== KATEGORI PERCAKAPAN (10 soal N2) ==========
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 新しく始めたプロジェクトですが、現時点で全体の四割が完了しています。B: 四割ですか。順調ですね。年内に終わりそうですか。",
    hint: "Laporan kemajuan proyek",
    q: "Berapa persentase proyek yang sudah selesai?",
    opts: ["30%", "40%", "50%", "60%"],
    ans: 1,
    exp: "四割 (yon-wari) = 40%; 完了 (kanryou) = selesai; 順調 (junchou) = berjalan lancar.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 会議は明日の十時からですが、資料の準備がまだ半分も終わっていません。B: それなら、今夜の残業は避けられないですね。",
    hint: "Persiapan rapat",
    q: "Berapa persen persiapan yang sudah selesai?",
    opts: ["Kurang dari 50%", "50%", "Lebih dari 50%", "Selesai semua"],
    ans: 0,
    exp: "半分も終わっていません (hanbun mo owatte imasen) = belum selesai bahkan setengahnya = kurang dari 50%.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: このプロジェクトには全部で二十人必要ですか。B: いいえ、今の所は十五人で十分です。残りの五人については、次のフェーズで必要になるでしょう。",
    hint: "Kebutuhan staf proyek",
    q: "Berapa orang yang dibutuhkan pada fase saat ini?",
    opts: ["5人", "10人", "15人", "20人"],
    ans: 2,
    exp: "今の所 (ima no tokoro) = saat ini; 十分 (juubun) = cukup. 15人.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 先日のプレゼン、時間が足りなくて七割しか説明できませんでした。B: それでも、主要なポイントは押さえていたので大丈夫でしょう。",
    hint: "Presentasi yang kurang waktu",
    q: "Berapa persen presentasi yang berhasil disampaikan?",
    opts: ["50%", "60%", "70%", "80%"],
    ans: 2,
    exp: "七割 (nana-wari) = 70%; 説明 (setsumei) = menjelaskan; 押さえる (osaeru) = menekankan/mencakup.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 昨日のパーティーには百人近く来ましたよ。B: 百人！そんなに来たんですか。準備が大変だったでしょう。",
    hint: "Jumlah tamu pesta",
    q: "Berapa perkiraan jumlah tamu yang hadir?",
    opts: ["約50人", "約70人", "約90人", "約100人"],
    ans: 2,
    exp: "百人近く (hyaku-nin chikaku) = hampir 100 orang ≈ 90-100 orang.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 今回のキャンペーンで、目標の百万件のうち八十五万件を達成しました。B: 八十五パーセントの達成率ですね。残りは十五万件です。",
    hint: "Pencapaian target kampanye",
    q: "Berapa target yang belum tercapai?",
    opts: ["10万件", "15万件", "20万件", "25万件"],
    ans: 1,
    exp: "目標 (mokuhyou) = target; 達成 (tassei) = pencapaian. 100 - 85 = 15万件.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: この商品の在庫が残り三十分の一です。B: それなら、早めに追加発注をかけないと不足しますね。",
    hint: "Manajemen stok",
    q: "Berapa sisa stok barang tersebut?",
    opts: ["1/30", "1/20", "1/10", "1/5"],
    ans: 0,
    exp: "在庫 (zaiko) = stok; 三十分の一 (sanjuu-bun no ichi) = 1/30; 追加発注 (tsuika hacchuu) = pesanan tambahan.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: この企画の予算は三百万円で、既に四割を使用済みです。B: 残りは百八十万円ですね。",
    hint: "Manajemen anggaran",
    q: "Berapa sisa anggaran yang tersedia?",
    opts: ["120万円", "150万円", "180万円", "200万円"],
    ans: 2,
    exp: "予算 (yosan) = anggaran; 使用済み (shiyou-zumi) = sudah digunakan. 300 × 60% = 180万円.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 研修の参加者は五十名の予定でしたが、実際は四十名でした。B: 八割の参加率ですね。",
    hint: "Tingkat partisipasi pelatihan",
    q: "Berapa persen tingkat partisipasi?",
    opts: ["70%", "75%", "80%", "85%"],
    ans: 2,
    exp: "参加者 (sankasha) = peserta; 実際 (jissai) = sebenarnya. 40/50 = 0.8 = 80%.",
  },
  {
    cat: "Percakapan",
    level: "N2",
    jp: "A: 今年の売上目標は一億二千万円で、前期比で二十パーセントの増加を見込んでいます。B: それはかなり高めの目標ですね。",
    hint: "Target penjualan",
    q: "Berapa target penjualan tahun ini?",
    opts: ["1億円", "1億2千万円", "1億5千万円", "2億円"],
    ans: 1,
    exp: "売上目標 (uriage mokuhyou) = target penjualan; 前期比 (zenki-hi) = perbandingan periode sebelumnya. 1億2千万円.",
  },

  // ========== KATEGORI KOSAKATA (10 soal N2) ==========
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この辺りは治安が良いことで知られています。犯罪発生率が千分の一以下ですから。B: 千分の一とは、かなり安全な地域なんですね。",
    hint: "Memahami angka kejahatan",
    q: "Apa arti dari '千分の一' dalam konteks ini?",
    opts: [
      "1 dalam 1000 (sangat rendah)",
      "1 dalam 100 (rendah)",
      "1 dalam 10 (tinggi)",
      "1 dalam 10000 (sangat rendah)",
    ],
    ans: 0,
    exp: "治安 (chian) = keamanan; 犯罪発生率 (hanzai hassei-ritsu) = tingkat kejahatan; 千分の一 = 0.1% (sangat rendah).",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: 彼の給料は月収三十五万円で、ボーナスは年二回で各二ヶ月分です。B: それなら、年収は約六百三十万円ですね。",
    hint: "Perhitungan gaji tahunan",
    q: "Berapa perkiraan gaji tahunan?",
    opts: ["550万円", "600万円", "630万円", "700万円"],
    ans: 2,
    exp: "月収 (gesshuu) = gaji bulanan; ボーナス = bonus. 35×12 + 35×2×2 = 420 + 140 = 560万円 ≈ 630万円.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この図書館の蔵書数は約百万冊で、そのうちの二割が洋書です。B: 二割というと、二十万冊が外国語の本ですね。",
    hint: "Statistik perpustakaan",
    q: "Berapa jumlah buku asing di perpustakaan?",
    opts: ["10万冊", "20万冊", "30万冊", "40万冊"],
    ans: 1,
    exp: "蔵書数 (zousho-suu) = jumlah koleksi; 洋書 (yousho) = buku asing; 二割 = 20%. 100 × 20% = 20万冊.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: このレストランの平均客単価は三千円です。B: 安くはないですが、質を考えれば妥当な価格ですね。",
    hint: "Harga rata-rata per pelanggan",
    q: "Berapa harga rata-rata per pelanggan di restoran?",
    opts: ["2.000円", "2.500円", "3.000円", "3.500円"],
    ans: 2,
    exp: "客単価 (kyaku tanka) = harga rata-rata per pelanggan; 三千円 = 3.000円; 妥当 (datou) = wajar.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この仕事は経験者が優先されますが、未経験でも年数が経てばキャリアアップできます。B: では、三年ほど経験を積めばチャンスがありますね。",
    hint: "Persyaratan pengalaman kerja",
    q: "Berapa tahun pengalaman yang disarankan untuk mendapatkan kesempatan?",
    opts: ["1年", "2年", "3年", "5年"],
    ans: 2,
    exp: "経験者 (keikensha) = orang berpengalaman; キャリアアップ = peningkatan karir; 三年 = 3 tahun.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: このプロジェクトには三千万円の投資が必要です。B: 三千万円は大きな金額ですが、長期的には十分回収できる見込みです。",
    hint: "Investasi proyek",
    q: "Berapa biaya investasi yang diperlukan?",
    opts: ["1,000万円", "2,000万円", "3,000万円", "4,000万円"],
    ans: 2,
    exp: "投資 (toushi) = investasi; 三千万円 = 30.000.000 yen; 回収 (kaishuu) = pengembalian modal.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: 当社の市場シェアは二十五パーセントで、業界第二位です。B: トップの会社とどれくらい差がありますか。",
    hint: "Pangsa pasar perusahaan",
    q: "Berapa pangsa pasar perusahaan tersebut?",
    opts: ["15%", "20%", "25%", "30%"],
    ans: 2,
    exp: "市場シェア (shijou shea) = pangsa pasar; 第二位 (daini-i) = posisi kedua; 25%.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この機械の稼働率は約八十五パーセントです。B: 残りの十五パーセントはメンテナンスやトラブルに費やされていますね。",
    hint: "Tingkat operasi mesin",
    q: "Berapa persen mesin tidak beroperasi?",
    opts: ["5%", "10%", "15%", "20%"],
    ans: 2,
    exp: "稼働率 (kadou-ritsu) = tingkat operasi; メンテナンス = perawatan. 100% - 85% = 15%.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: このエリアの地価は過去五年間で平均十パーセント上昇しています。B: 特に駅前の商業地域は二十パーセント近く上がっていますね。",
    hint: "Kenaikan harga tanah",
    q: "Berapa persen kenaikan harga tanah di area komersial dekat stasiun?",
    opts: ["10%", "15%", "20%", "25%"],
    ans: 2,
    exp: "地価 (chika) = harga tanah; 商業地域 (shougyou chiiki) = area komersial; 二十パーセント近く = hampir 20%.",
  },
  {
    cat: "Kosakata",
    level: "N2",
    jp: "A: この会社の従業員数は二百五十人で、そのうち女性が三十五パーセントを占めています。B: 女性の割合はまだ低いですね。",
    hint: "Komposisi karyawan",
    q: "Berapa jumlah karyawan perempuan di perusahaan tersebut?",
    opts: ["約70人", "約80人", "約90人", "約100人"],
    ans: 2,
    exp: "従業員数 (juugyouin-suu) = jumlah karyawan; 占める (shimeru) = menempati. 250 × 35% = 87.5 ≈ 90人.",
  },

  // ========== KATEGORI PERKENALAN (10 soal N2) ==========
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私はこの会社で十五年働いています。現在は営業部の課長を務めています。B: 十五年ですか。ベテランですね。",
    hint: "Perkenalan karir",
    q: "Berapa lama A bekerja di perusahaan tersebut?",
    opts: ["5年", "10年", "15年", "20年"],
    ans: 2,
    exp: "十五年 (juugo-nen) = 15 tahun; 営業部 (eigyou-bu) = departemen penjualan; 課長 (kachou) = manajer bagian.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は大学を卒業して五年になります。B: それでは、二十七歳くらいですか。",
    hint: "Perkenalan riwayat pendidikan",
    q: "Jika A lulus kuliah pada usia 22, berapa usia A saat ini?",
    opts: ["24歳", "25歳", "27歳", "29歳"],
    ans: 2,
    exp: "卒業して五年 (sotsugyou shite go-nen) = 5 tahun sejak lulus. 22 + 5 = 27歳.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は大阪出身で、家族は五人家族です。B: 五人家族は賑やかでいいですね。",
    hint: "Perkenalan keluarga",
    q: "Berapa anggota keluarga A?",
    opts: ["3人", "4人", "5人", "6人"],
    ans: 2,
    exp: "五人家族 (gonin kazoku) = keluarga 5 orang; 賑やか (nigiyaka) = ramai.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は日本語を三年間勉強しています。B: 三年でペラペラですね。すごいです。",
    hint: "Perkenalan studi bahasa",
    q: "Berapa lama A belajar bahasa Jepang?",
    opts: ["1年", "2年", "3年", "4年"],
    ans: 2,
    exp: "三年間 (sannen-kan) = 3 tahun; ペラペラ = fasih/lancar.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は趣味で毎月三冊の本を読んでいます。B: 三冊も読むのはすごいですね。",
    hint: "Perkenalan hobi membaca",
    q: "Berapa buku yang dibaca A setiap bulan?",
    opts: ["1冊", "2冊", "3冊", "4冊"],
    ans: 2,
    exp: "毎月三冊 (maitsuki sansatsu) = 3 buku per bulan; 趣味 (shumi) = hobi.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私の出身地は人口が二十万人ほどの小さな町です。B: 二十万人は小さくないですよ。",
    hint: "Perkenalan tempat asal",
    q: "Berapa populasi kota asal A?",
    opts: ["約10万人", "約15万人", "約20万人", "約30万人"],
    ans: 2,
    exp: "出身地 (shusshin-chi) = tempat asal; 二十万人ほど = sekitar 200.000 orang.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は毎日七時に起きて、三十一分かけて会社に行きます。B: 結構早起きなんですね。",
    hint: "Perkenalan rutinitas",
    q: "Jam berapa A bangun setiap hari?",
    opts: ["6時", "6時30分", "7時", "7時30分"],
    ans: 2,
    exp: "七時 (shichi-ji) = jam 7; 三十一分 (sanjuu-ippun) = 31 menit; 早起き (hayaoki) = bangun pagi.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は今、週に二回ジムに行っています。B: 二回ですか。私は週三回です。",
    hint: "Perkenalan kebiasaan olahraga",
    q: "Berapa kali A pergi ke gym setiap minggu?",
    opts: ["1回", "2回", "3回", "4回"],
    ans: 1,
    exp: "週に二回 (shuu ni nikai) = 2 kali per minggu; ジム = gym.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 私は英語と中国語が話せます。B: バイリンガルなんですね。",
    hint: "Perkenalan kemampuan bahasa",
    q: "Berapa bahasa yang bisa digunakan A?",
    opts: ["1 bahasa", "2 bahasa", "3 bahasa", "4 bahasa"],
    ans: 1,
    exp: "英語と中国語 (eigo to chuugokugo) = bahasa Inggris dan Mandarin = 2 bahasa; バイリンガル = bilingual.",
  },
  {
    cat: "Perkenalan",
    level: "N2",
    jp: "A: 初めまして。私は鈴木です。今年で三十歳になります。B: 鈴木さんは私より五つ年上ですね。",
    hint: "Perkenalan dan umur",
    q: "Jika B berusia 25 tahun, berapa usia A?",
    opts: ["25歳", "28歳", "30歳", "32歳"],
    ans: 2,
    exp: "三十歳 (sanjuu-sai) = 30 tahun; 五つ年上 (itsutsu toshi-ue) = 5 tahun lebih tua.",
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
    hint: "Di program pascasarjana, kepatuhan terhadap etika penelitian dituntut. Terutama pemalsuan dan fabrikasi data sangat dilarang, dan pelanggaran akan dikenai sanksi berat.",
    q: "Apa yang ditekankan dalam penelitian di program pascasarjana?",
    opts: [
      "研究倫理は重要ではない",
      "研究倫理の徹底とデータ改ざんの禁止",
      "データ改ざんは許される",
      "処分は軽い",
    ],
    ans: 1,
    exp: "研究倫理 = etika penelitian, 改ざん = pemalsuan, 捏造 = fabrikasi, 処分 = sanksi",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "近年、学生の学力低下が指摘されている。特に、基礎学力の不足が顕著であり、大学教育の質を維持するためには、入学前の教育の見直しが必要だ。",
    hint: "Akhir-akhir ini, penurunan kemampuan akademik siswa ditunjukkan. Terutama kekurangan kemampuan dasar terlihat jelas, dan untuk menjaga kualitas pendidikan universitas, diperlukan peninjauan pendidikan pra-masuk.",
    q: "Apa masalah yang dihadapi pendidikan saat ini?",
    opts: [
      "学生の学力が向上している",
      "学生の学力低下と基礎学力の不足",
      "問題はない",
      "大学教育の質は十分だ",
    ],
    ans: 1,
    exp: "学力低下 = penurunan kemampuan akademik, 基礎学力 = kemampuan dasar, 見直し = peninjauan",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "AI技術の発展は、教育現場にも大きな変革をもたらしている。個別最適化学習や自動採点システムの導入が進む一方で、教師の役割の再定義が求められている。",
    hint: "Perkembangan teknologi AI juga membawa perubahan besar di bidang pendidikan. Di satu sisi, penerapan pembelajaran yang dioptimalkan secara individual dan sistem penilaian otomatis semakin maju, namun di sisi lain, peran guru perlu didefinisikan ulang.",
    q: "Apa perubahan yang terjadi di bidang pendidikan?",
    opts: [
      "何も変わっていない",
      "AI導入で個別最適化学習が進む一方、教師の役割が変わる",
      "AI技術が教育を悪化させた",
      "教師の役割は変わらない",
    ],
    ans: 1,
    exp: "AI技術 = teknologi AI, 変革 = perubahan, 個別最適化学習 = pembelajaran yang dioptimalkan secara individual, 再定義 = definisi ulang",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "日本の高等教育機関では、国際化の流れに乗り、留学生の受け入れが積極的に行われている。しかし、生活支援や日本語教育の面で課題が残されている。",
    hint: "Di lembaga pendidikan tinggi Jepang, mengikuti arus internasionalisasi, penerimaan mahasiswa asing dilakukan secara aktif. Namun, masih ada tantangan dalam dukungan kehidupan dan pendidikan bahasa Jepang.",
    q: "Apa tantangan dalam penerimaan mahasiswa asing?",
    opts: [
      "課題はない",
      "生活支援や日本語教育の面で課題がある",
      "留学生はほとんどいない",
      "受け入れが消極的だ",
    ],
    ans: 1,
    exp: "高等教育機関 = lembaga pendidikan tinggi, 国際化 = internasionalisasi, 留学生 = mahasiswa asing, 生活支援 = dukungan kehidupan",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "学術論文の執筆においては、先行研究の十分なレビューが不可欠である。既存の知見を踏まえた上で、新たな視点や発見を提示することが求められる。",
    hint: "Dalam penulisan makalah akademis, tinjauan penelitian terdahulu yang memadai sangat penting. Berdasarkan pengetahuan yang ada, diharapkan untuk menyajikan sudut pandang atau penemuan baru.",
    q: "Apa yang diperlukan dalam penulisan makalah akademis?",
    opts: [
      "先行研究のレビューは不要だ",
      "先行研究のレビューと新たな視点の提示が必要だ",
      "既存の知見だけで十分だ",
      "新しい発見は必要ない",
    ],
    ans: 1,
    exp: "学術論文 = makalah akademis, 先行研究 = penelitian terdahulu, レビュー = tinjauan, 知見 = pengetahuan",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "教育格差の是正は、現代社会の重要な課題の一つである。経済的な理由で十分な教育を受けられない子どもたちへの支援が求められている。",
    hint: "Perbaikan kesenjangan pendidikan adalah salah satu isu penting masyarakat modern. Dukungan untuk anak-anak yang tidak dapat menerima pendidikan yang memadai karena alasan ekonomi diperlukan.",
    q: "Apa yang diperlukan untuk mengatasi kesenjangan pendidikan?",
    opts: [
      "何も必要ない",
      "経済的理由で教育を受けられない子どもたちへの支援",
      "すべての子どもに同じ教育を提供する",
      "教育は無料でなければならない",
    ],
    ans: 1,
    exp: "教育格差 = kesenjangan pendidikan, 是正 = perbaikan, 経済的理由 = alasan ekonomi, 支援 = dukungan",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "大学の入試制度が年々複雑化している。多様な選抜方法が導入される一方で、受験生の負担が増加し、公平性の確保が課題となっている。",
    hint: "Sistem ujian masuk universitas semakin kompleks dari tahun ke tahun. Di satu sisi, berbagai metode seleksi diperkenalkan, namun beban calon mahasiswa meningkat dan memastikan keadilan menjadi tantangan.",
    q: "Apa masalah dengan sistem ujian masuk universitas?",
    opts: [
      "入試制度が簡素化されている",
      "多様な選抜方法で受験生の負担が増加し、公平性が課題だ",
      "受験生の負担は減っている",
      "公平性は確保されている",
    ],
    ans: 1,
    exp: "入試制度 = sistem ujian masuk, 複雑化 = semakin kompleks, 選抜方法 = metode seleksi, 公平性 = keadilan",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "教員の働き方改革が叫ばれて久しいが、依然として長時間労働や精神的負担が大きい。教育の質を維持するためには、教員の労働環境の改善が急務である。",
    hint: "Reformasi cara kerja guru telah lama diserukan, namun jam kerja panjang dan beban mental masih besar. Untuk menjaga kualitas pendidikan, perbaikan lingkungan kerja guru menjadi mendesak.",
    q: "Apa yang diperlukan untuk menjaga kualitas pendidikan?",
    opts: [
      "教員の労働環境は改善不要だ",
      "教員の労働環境の改善",
      "教員の長時間労働は問題ではない",
      "精神的負担は軽い",
    ],
    ans: 1,
    exp: "教員 = guru, 働き方改革 = reformasi cara kerja, 長時間労働 = jam kerja panjang, 急務 = mendesak",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "インターンシップ制度の導入により、学生が実践的なスキルを身につける機会が増えている。しかし、企業側の受け入れ態勢や指導体制が不十分なケースも見られる。",
    hint: "Dengan penerapan program magang, kesempatan bagi mahasiswa untuk memperoleh keterampilan praktis meningkat. Namun, ada kasus di mana sistem penerimaan dan bimbingan dari pihak perusahaan tidak memadai.",
    q: "Apa masalah dalam program magang?",
    opts: [
      "インターンシップに問題はない",
      "企業の受け入れ態勢や指導体制が不十分な場合がある",
      "学生にスキルが足りない",
      "プログラムが多すぎる",
    ],
    ans: 1,
    exp: "インターンシップ = magang, 実践的 = praktis, 受け入れ態勢 = sistem penerimaan, 指導体制 = sistem bimbingan",
  },
  {
    cat: "Sekolah",
    level: "N1",
    jp: "研究費の配分に関して、競争的資金の増加と基盤的経費の減少が問題視されている。長期的な研究の継続性を確保するためには、バランスの取れた資金配分が必要だ。",
    hint: "Mengenai alokasi dana penelitian, peningkatan dana kompetitif dan penurunan biaya dasar menjadi perhatian. Untuk memastikan keberlanjutan penelitian jangka panjang, diperlukan alokasi dana yang seimbang.",
    q: "Apa masalah dalam alokasi dana penelitian?",
    opts: [
      "問題はない",
      "競争的資金の増加と基盤的経費の減少のアンバランス",
      "基盤的経費が十分だ",
      "競争的資金が減っている",
    ],
    ans: 1,
    exp: "研究費 = dana penelitian, 競争的資金 = dana kompetitif, 基盤的経費 = biaya dasar, バランス = keseimbangan",
  },
  // ============================================
  // KATEGORI: BELANJA (10 soal tambahan)
  // ============================================
  {
    cat: "Belanja",
    level: "N1",
    jp: "昨今のインフレーションの影響で、生活必需品の価格が高騰している。消費者は節約志向を強めており、高級品やブランド品の売り上げは低迷している。",
    hint: "Akibat inflasi terkini, harga barang kebutuhan sehari-hari melonjak. Konsumen semakin berorientasi pada penghematan, dan penjualan barang mewah serta produk bermerek menurun.",
    q: "Apa yang terjadi pada perilaku konsumen saat ini?",
    opts: [
      "消費者が高級品を多く買っている",
      "消費者が節約志向を強めている",
      "価格が下がっている",
      "ブランド品の売り上げが伸びている",
    ],
    ans: 1,
    exp: "インフレーション = inflasi, 高騰 = melonjak, 節約志向 = orientasi penghematan, 低迷 = menurun",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "この百貨店は、高級ブランドから手頃な価格の商品まで幅広く取り揃えている。しかし、最近はオンラインショッピングの台頭により、来店客数が減少傾向にある。",
    hint: "Departement store ini menyediakan berbagai macam produk dari merek mewah hingga harga terjangkau. Namun, akhir-akhir ini jumlah pengunjung toko cenderung menurun karena meningkatnya belanja online.",
    q: "Apa masalah yang dihadapi departement store ini?",
    opts: [
      "商品の種類が少ない",
      "オンラインショッピングの台頭で来店客数が減っている",
      "価格が高すぎる",
      "店舗が古い",
    ],
    ans: 1,
    exp: "百貨店 = departement store, 取り揃える = menyediakan, 台頭 = kebangkitan, 来店客数 = jumlah pengunjung toko",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "円安の影響で、海外ブランドの商品価格が上昇している。旅行先での購入も含め、消費者は購入タイミングを慎重に見極めるようになっている。",
    hint: "Akibat pelemahan yen, harga produk merek asing naik. Termasuk pembelian di tempat wisata, konsumen kini lebih berhati-hati dalam menentukan waktu pembelian.",
    q: "Apa dampak pelemahan yen terhadap konsumen?",
    opts: [
      "海外ブランドが安くなった",
      "購入タイミングを慎重に見極めるようになった",
      "旅行先での購入が増えた",
      "価格が安定している",
    ],
    ans: 1,
    exp: "円安 = pelemahan yen, 上昇 = naik, 見極める = menentukan dengan hati-hati, タイミング = waktu",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "キャッシュレス決済の普及により、現金を持ち歩く必要がなくなった。しかし、支払い履歴がデジタルで残るため、プライバシー保護の観点から懸念する声もある。",
    hint: "Dengan penyebaran pembayaran nontunai, tidak perlu membawa uang tunai. Namun, karena riwayat pembayaran terekam secara digital, ada kekhawatiran dari sudut pandang perlindungan privasi.",
    q: "Apa kekhawatiran tentang pembayaran nontunai?",
    opts: [
      "現金が使えなくなること",
      "支払い履歴がデジタルで残るプライバシー面の懸念",
      "支払いが遅くなること",
      "手数料がかかること",
    ],
    ans: 1,
    exp: "キャッシュレス決済 = pembayaran nontunai, 普及 = penyebaran, プライバシー = privasi, 懸念 = kekhawatiran",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "大手スーパーでは、食品ロス削減のため、賞味期限が近い商品を割引販売する取り組みが広がっている。消費者にとってもお得な機会となっている。",
    hint: "Di supermarket besar, upaya penjualan diskon untuk produk dengan tanggal kedaluwarsa dekat semakin meluas untuk mengurangi limbah makanan. Ini juga menjadi kesempatan menguntungkan bagi konsumen.",
    q: "Apa yang dilakukan supermarket untuk mengurangi limbah makanan?",
    opts: [
      "食品を捨てている",
      "賞味期限が近い商品を割引販売している",
      "賞味期限を延ばしている",
      "価格を上げている",
    ],
    ans: 1,
    exp: "食品ロス = limbah makanan, 賞味期限 = tanggal kedaluwarsa, 割引販売 = penjualan diskon, 取り組み = upaya",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "アフターコロナの時代、消費者の購買行動は大きく変化した。特に、健康志向や環境意識の高まりが、商品選択に強く影響を与えている。",
    hint: "Di era pasca-Covid, perilaku pembelian konsumen berubah drastis. Terutama, meningkatnya kesadaran kesehatan dan lingkungan sangat mempengaruhi pilihan produk.",
    q: "Apa yang mempengaruhi pilihan produk konsumen saat ini?",
    opts: [
      "価格だけが重要だ",
      "健康志向や環境意識の高まりが影響している",
      "ブランドだけが重要だ",
      "変化はない",
    ],
    ans: 1,
    exp: "購買行動 = perilaku pembelian, 健康志向 = kesadaran kesehatan, 環境意識 = kesadaran lingkungan, 影響 = pengaruh",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "この地域の商店街は、大型ショッピングモールの進出により、客足が減少している。商店街活性化のために、各店舗が独自のサービスを打ち出している。",
    hint: "Kawasan pertokoan di daerah ini kehilangan pengunjung karena masuknya pusat perbelanjaan besar. Untuk menghidupkan kembali kawasan pertokoan, setiap toko meluncurkan layanan unik mereka sendiri.",
    q: "Apa yang dilakukan untuk mengatasi penurunan pengunjung?",
    opts: [
      "何もしていない",
      "各店舗が独自のサービスを打ち出している",
      "店舗を閉めている",
      "価格を下げている",
    ],
    ans: 1,
    exp: "商店街 = kawasan pertokoan, 活性化 = menghidupkan kembali, 独自 = unik, 打ち出す = meluncurkan",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "サブスクリプションサービスの普及により、モノを所有するから使うという価値観へと変化している。この流れは、特に若年層を中心に加速している。",
    hint: "Dengan penyebaran layanan berlangganan, nilai bergeser dari memiliki barang menjadi menggunakan barang. Tren ini semakin cepat terutama di kalangan generasi muda.",
    q: "Apa perubahan nilai yang terjadi pada konsumen?",
    opts: [
      "所有する価値観が強まっている",
      "所有から使用への価値観シフトが起きている",
      "変化はない",
      "若年層は所有を好む",
    ],
    ans: 1,
    exp: "サブスクリプション = berlangganan, 所有 = memiliki, 使用 = menggunakan, 加速 = semakin cepat",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "越境EC市場の拡大に伴い、海外からの個人輸入が増加している。しかし、関税や送料などのコストが予想外に高くなるケースも多く、注意が必要だ。",
    hint: "Seiring dengan perluasan pasar e-commerce lintas batas, impor pribadi dari luar negeri meningkat. Namun, sering terjadi biaya seperti bea cukai dan ongkos kirim yang lebih tinggi dari perkiraan, sehingga perlu perhatian.",
    q: "Apa yang perlu diperhatikan dalam impor pribadi dari luar negeri?",
    opts: [
      "何も注意する必要はない",
      "関税や送料などのコストが予想外に高くなる可能性",
      "商品が安くなること",
      "配送が早いこと",
    ],
    ans: 1,
    exp: "越境EC = e-commerce lintas batas, 個人輸入 = impor pribadi, 関税 = bea cukai, 送料 = ongkos kirim",
  },
  {
    cat: "Belanja",
    level: "N1",
    jp: "最近の消費者は、単に商品を購入するだけでなく、その商品がどのような社会的価値を持っているかを重視する傾向がある。エシカル消費という言葉が注目を集めている。",
    hint: "Konsumen terkini cenderung tidak hanya membeli produk, tetapi juga memperhatikan nilai sosial apa yang dimiliki produk tersebut. Istilah konsumsi etis sedang menarik perhatian.",
    q: "Apa tren konsumen saat ini?",
    opts: [
      "価格だけを重視する",
      "商品の社会的価値を重視するエシカル消費が注目されている",
      "ブランドだけを重視する",
      "品質だけを重視する",
    ],
    ans: 1,
    exp: "エシカル消費 = konsumsi etis, 社会的価値 = nilai sosial, 注目 = menarik perhatian, 重視 = memperhatikan",
  },

  // ============================================
  // KATEGORI: TRANSPORTASI (10 soal tambahan)
  // ============================================
  {
    cat: "Transportasi",
    level: "N1",
    jp: "近年、自動運転技術の実用化が進んでいる。しかし、法整備や保険制度など、社会的なインフラが追いついておらず、普及には時間がかかると見られている。",
    hint: "Akhir-akhir ini, teknologi pengemudian otonom semakin maju. Namun, infrastruktur sosial seperti pengembangan hukum dan sistem asuransi tidak mengikuti, sehingga diperkirakan akan memakan waktu untuk menyebar.",
    q: "Apa hambatan dalam penyebaran teknologi pengemudian otonom?",
    opts: [
      "技術が未完成だ",
      "法整備や保険制度などの社会的インフラが追いついていない",
      "需要がない",
      "価格が安い",
    ],
    ans: 1,
    exp: "自動運転 = pengemudian otonom, 実用化 = aplikasi praktis, 法整備 = pengembangan hukum, 保険制度 = sistem asuransi",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "新幹線の延伸計画が発表された。これにより、地方都市へのアクセスが大幅に向上し、経済効果が期待されている。しかし、建設費用の負担が課題となっている。",
    hint: "Rencana perpanjangan Shinkansen diumumkan. Ini akan meningkatkan akses ke kota-kota daerah secara signifikan dan efek ekonomi diharapkan. Namun, beban biaya konstruksi menjadi tantangan.",
    q: "Apa masalah dalam rencana perpanjangan Shinkansen?",
    opts: [
      "アクセスが悪くなる",
      "建設費用の負担が課題だ",
      "経済効果がない",
      "計画が中止された",
    ],
    ans: 1,
    exp: "新幹線 = Shinkansen, 延伸 = perpanjangan, アクセス = akses, 経済効果 = efek ekonomi, 建設費用 = biaya konstruksi",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "LCCの参入により、航空運賃が大幅に低下した。これにより、海外旅行がより身近なものとなり、観光客の増加に寄与している。",
    hint: "Dengan masuknya LCC, tarif penerbangan turun drastis. Ini membuat perjalanan ke luar negeri lebih mudah diakses dan berkontribusi pada peningkatan wisatawan.",
    q: "Apa dampak masuknya LCC?",
    opts: [
      "航空運賃が上がった",
      "海外旅行が身近になり観光客が増えた",
      "観光客が減った",
      "航空会社が減った",
    ],
    ans: 1,
    exp: "LCC = maskapai berbiaya rendah, 参入 = masuk, 航空運賃 = tarif penerbangan, 寄与 = berkontribusi",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "都市部では、自転車シェアリングサービスが普及している。環境負荷の低減や健康増進の観点からも注目されており、利用者は年々増加している。",
    hint: "Di perkotaan, layanan berbagi sepeda semakin populer. Dari sudut pandang pengurangan beban lingkungan dan peningkatan kesehatan juga menarik perhatian, dan jumlah pengguna meningkat setiap tahun.",
    q: "Apa alasan popularitas layanan berbagi sepeda?",
    opts: [
      "価格が安いから",
      "環境負荷低減と健康増進の観点から注目されている",
      "新しい乗り物だから",
      "交通渋滞のため",
    ],
    ans: 1,
    exp: "自転車シェアリング = berbagi sepeda, 環境負荷 = beban lingkungan, 健康増進 = peningkatan kesehatan, 年々 = setiap tahun",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "鉄道会社は、災害時の運行計画を見直している。自然災害の頻発により、輸送の安定性が求められる中、バスやタクシーとの連携強化が進められている。",
    hint: "Perusahaan kereta api sedang meninjau rencana operasi saat bencana. Dengan seringnya bencana alam, stabilitas transportasi dituntut, dan penguatan kerjasama dengan bus dan taksi sedang berlangsung.",
    q: "Apa yang dilakukan perusahaan kereta api untuk menghadapi bencana?",
    opts: [
      "何もしていない",
      "バスやタクシーとの連携強化を進めている",
      "運行を停止している",
      "価格を上げている",
    ],
    ans: 1,
    exp: "運行計画 = rencana operasi, 災害 = bencana, 頻発 = sering terjadi, 連携強化 = penguatan kerjasama",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "地方では、過疎化により公共交通機関の維持が困難になっている。コミュニティバスの導入やデマンドタクシーの活用など、地域に合わせた対策が模索されている。",
    hint: "Di daerah, pemeliharaan transportasi umum menjadi sulit karena depopulasi. Berbagai langkah seperti pengenalan bus komunitas dan penggunaan taksi sesuai permintaan sedang dicari sesuai dengan kebutuhan daerah.",
    q: "Apa masalah transportasi di daerah?",
    opts: [
      "公共交通機関が充実している",
      "過疎化で公共交通機関の維持が困難だ",
      "交通が発展している",
      "問題はない",
    ],
    ans: 1,
    exp: "過疎化 = depopulasi, 公共交通機関 = transportasi umum, 維持 = pemeliharaan, 模索 = mencari",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "環境意識の高まりから、電気自動車の需要が急増している。しかし、充電インフラの整備が追いつかず、普及の障壁となっている。",
    hint: "Karena meningkatnya kesadaran lingkungan, permintaan kendaraan listrik melonjak. Namun, pengembangan infrastruktur pengisian daya tidak mengikuti dan menjadi penghambat penyebaran.",
    q: "Apa hambatan penyebaran kendaraan listrik?",
    opts: [
      "価格が安いから",
      "充電インフラの整備が追いついていない",
      "需要がない",
      "環境に悪い",
    ],
    ans: 1,
    exp: "電気自動車 = kendaraan listrik, 需要 = permintaan, 充電インフラ = infrastruktur pengisian daya, 障壁 = penghambat",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "空港の民営化が進められている。効率化やサービス向上が期待される一方で、利用料金の値上げや雇用不安などの懸念も根強い。",
    hint: "Privatisasi bandara sedang berlangsung. Di satu sisi, peningkatan efisiensi dan layanan diharapkan, namun kekhawatiran seperti kenaikan biaya penggunaan dan ketidakpastian pekerjaan juga masih kuat.",
    q: "Apa kekhawatiran tentang privatisasi bandara?",
    opts: [
      "何も問題はない",
      "利用料金の値上げや雇用不安の懸念がある",
      "サービスが悪化する",
      "効率が下がる",
    ],
    ans: 1,
    exp: "民営化 = privatisasi, 効率化 = peningkatan efisiensi, 利用料金 = biaya penggunaan, 雇用不安 = ketidakpastian pekerjaan",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "MaaSの概念が注目されている。交通手段を統合的に提供するプラットフォームの構築により、移動の利便性が飛躍的に向上すると期待されている。",
    hint: "Konsep MaaS sedang menarik perhatian. Diharapkan dengan pembangunan platform yang menyediakan moda transportasi secara terintegrasi, kemudahan mobilitas akan meningkat secara dramatis.",
    q: "Apa yang diharapkan dari konsep MaaS?",
    opts: [
      "交通が不便になる",
      "移動の利便性が飛躍的に向上する",
      "交通手段が減る",
      "価格が上がる",
    ],
    ans: 1,
    exp: "MaaS = Mobility as a Service, 統合的 = terintegrasi, プラットフォーム = platform, 飛躍的 = dramatis",
  },
  {
    cat: "Transportasi",
    level: "N1",
    jp: "新型コロナ禍を経て、テレワークの定着により、通勤需要が減少している。鉄道会社は収益構造の見直しを迫られており、抜本的な改革が求められている。",
    hint: "Setelah pandemi Covid-19, dengan berkembangnya kerja jarak jauh, permintaan perjalanan ke kantor menurun. Perusahaan kereta api dipaksa untuk meninjau ulang struktur pendapatan dan reformasi mendasar diperlukan.",
    q: "Apa dampak pandemi terhadap perusahaan kereta api?",
    opts: [
      "需要が増えた",
      "通勤需要が減少し、収益構造の見直しが迫られている",
      "収益が増えた",
      "変化はない",
    ],
    ans: 1,
    exp: "テレワーク = kerja jarak jauh, 通勤需要 = permintaan perjalanan ke kantor, 収益構造 = struktur pendapatan, 抜本的 = mendasar",
  },
  // ============================================
  // KATEGORI: KEHIDUPAN (10 soal tambahan)
  // ============================================
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "少子高齢化が進行する日本では、介護施設の不足が深刻な社会問題となっている。政府は対策を急いでいるが、抜本的な解決には至っていない。",
    hint: "Di Jepang yang mengalami penuaan populasi dan penurunan kelahiran, kekurangan fasilitas perawatan menjadi masalah sosial yang serius. Pemerintah buru-buru mengambil langkah tapi belum mencapai solusi mendasar.",
    q: "Apa masalah sosial yang sedang terjadi di Jepang?",
    opts: [
      "若者が増えている",
      "介護施設が不足している",
      "介護施設が余っている",
      "問題はない",
    ],
    ans: 1,
    exp: "少子高齢化 = penuaan populasi dan penurunan kelahiran, 介護施設 = fasilitas perawatan, 抜本的 = mendasar",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "近年、働き方の多様化が進み、副業やフリーランスとして働く人が増えている。しかし、社会保障制度がこの変化に追いついておらず、新たな課題が生じている。",
    hint: "Akhir-akhir ini, diversifikasi cara kerja semakin maju dan orang yang bekerja sampingan atau sebagai freelancer meningkat. Namun, sistem jaminan sosial tidak mengikuti perubahan ini, menimbulkan tantangan baru.",
    q: "Apa masalah yang timbul dari diversifikasi cara kerja?",
    opts: [
      "社会保障制度が追いついていない",
      "働き方が多様化していない",
      "副業が禁止されている",
      "問題はない",
    ],
    ans: 0,
    exp: "多様化 = diversifikasi, 副業 = pekerjaan sampingan, フリーランス = freelancer, 社会保障制度 = sistem jaminan sosial",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "デジタルデバイスの普及により、人々の生活様式は大きく変わった。しかし、その便利さの裏で、プライバシーの侵害や情報漏洩といったリスクも増大している。",
    hint: "Dengan penyebaran perangkat digital, gaya hidup orang berubah drastis. Namun, di balik kenyamanan itu, risiko seperti pelanggaran privasi dan kebocoran informasi juga meningkat.",
    q: "Apa dampak negatif dari penyebaran perangkat digital?",
    opts: [
      "生活が不便になった",
      "プライバシー侵害や情報漏洩のリスクが増えた",
      "デジタルデバイスが減った",
      "問題はない",
    ],
    ans: 1,
    exp: "デジタルデバイス = perangkat digital, 普及 = penyebaran, プライバシー = privasi, 情報漏洩 = kebocoran informasi",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "都市部では、地価の高騰により、若い世代が住宅を購入することが困難になっている。このため、賃貸需要が高まり、家賃も上昇傾向にある。",
    hint: "Di perkotaan, karena melonjaknya harga tanah, generasi muda kesulitan membeli rumah. Akibatnya, permintaan sewa meningkat dan harga sewa juga cenderung naik.",
    q: "Apa yang terjadi di perkotaan terkait perumahan?",
    opts: [
      "地価が下がっている",
      "若い世代が住宅を購入しにくくなっている",
      "賃貸需要が減っている",
      "家賃が下がっている",
    ],
    ans: 1,
    exp: "地価 = harga tanah, 高騰 = melonjak, 賃貸 = sewa, 上昇傾向 = tren naik",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "食品ロスの問題が深刻化している。消費者は、賞味期限が近い食品を避ける傾向があり、それが大量の廃棄につながっている。教育や啓発活動が求められている。",
    hint: "Masalah limbah makanan semakin parah. Konsumen cenderung menghindari makanan dengan tanggal kedaluwarsa dekat, yang menyebabkan pembuangan massal. Pendidikan dan kampanye kesadaran diperlukan.",
    q: "Apa penyebab utama limbah makanan?",
    opts: [
      "食品が足りないから",
      "消費者が賞味期限が近い食品を避けるから",
      "食品が高すぎるから",
      "廃棄が少ないから",
    ],
    ans: 1,
    exp: "食品ロス = limbah makanan, 賞味期限 = tanggal kedaluwarsa, 廃棄 = pembuangan, 啓発活動 = kampanye kesadaran",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "災害時の備えとして、各家庭での防災意識の向上が叫ばれている。しかし、実際には、十分な備蓄や避難計画を立てている家庭はまだ少ないのが現状だ。",
    hint: "Peningkatan kesadaran bencana di setiap rumah tangga diserukan sebagai persiapan saat bencana. Namun kenyataannya, masih sedikit rumah tangga yang memiliki persediaan yang cukup dan rencana evakuasi.",
    q: "Apa masalah dalam persiapan bencana saat ini?",
    opts: [
      "防災意識が十分だ",
      "十分な備蓄や避難計画がある家庭が少ない",
      "災害が起こらない",
      "準備は不要だ",
    ],
    ans: 1,
    exp: "防災意識 = kesadaran bencana, 備蓄 = persediaan, 避難計画 = rencana evakuasi, 現状 = kenyataan saat ini",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "ソーシャルメディアの普及により、誰でも簡単に情報を発信できる時代になった。しかし、その反面、フェイクニュースの拡散や誹謗中傷の問題も深刻化している。",
    hint: "Dengan penyebaran media sosial, siapa pun bisa dengan mudah menyebarkan informasi. Namun di sisi lain, masalah penyebaran berita palsu dan pencemaran nama baik juga semakin parah.",
    q: "Apa dampak negatif dari penyebaran media sosial?",
    opts: [
      "情報が少なくなった",
      "フェイクニュースと誹謗中傷が深刻だ",
      "すべての情報が正しい",
      "問題はない",
    ],
    ans: 1,
    exp: "ソーシャルメディア = media sosial, フェイクニュース = berita palsu, 拡散 = penyebaran, 誹謗中傷 = pencemaran nama baik",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "リモートワークの普及に伴い、オフィスの役割が変化している。従来の出社型から、社員が自由に働く場所を選べるハイブリッド型へと移行する企業が増えている。",
    hint: "Dengan penyebaran kerja jarak jauh, peran kantor berubah. Semakin banyak perusahaan beralih dari model kerja di kantor konvensional ke model hibrida di mana karyawan dapat memilih tempat kerja yang bebas.",
    q: "Bagaimana tren kerja saat ini?",
    opts: [
      "すべての企業が出社型だ",
      "ハイブリッド型へ移行する企業が増えている",
      "リモートワークが衰退している",
      "変化はない",
    ],
    ans: 1,
    exp: "リモートワーク = kerja jarak jauh, 普及 = penyebaran, ハイブリッド型 = model hibrida, 移行 = beralih",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "キャッシュレス決済の導入が進む中、高齢者や地方在住者の中には、この変化についていけないという声も聞かれる。デジタルデバイドが新たな社会問題となっている。",
    hint: "Di tengah penerapan pembayaran nontunai, ada suara dari lansia dan penduduk pedesaan yang tidak bisa mengikuti perubahan ini. Kesenjangan digital menjadi masalah sosial baru.",
    q: "Apa masalah sosial baru yang muncul?",
    opts: [
      "キャッシュレス決済が普及していない",
      "デジタルデバイドが問題になっている",
      "高齢者が変化に対応できている",
      "問題はない",
    ],
    ans: 1,
    exp: "キャッシュレス決済 = pembayaran nontunai, デジタルデバイド = kesenjangan digital, 対応する = merespons/mengikuti",
  },
  {
    cat: "Kehidupan",
    level: "N1",
    jp: "国際化の進展に伴い、異文化コミュニケーションの重要性が増している。しかし、言語の壁だけでなく、価値観や習慣の違いが誤解を生むことも少なくない。",
    hint: "Seiring dengan perkembangan internasionalisasi, pentingnya komunikasi lintas budaya meningkat. Namun, tidak hanya hambatan bahasa, perbedaan nilai dan kebiasaan sering menimbulkan kesalahpahaman.",
    q: "Apa tantangan dalam komunikasi lintas budaya?",
    opts: [
      "言語の壁だけが問題だ",
      "言語の壁に加えて価値観や習慣の違いも問題だ",
      "問題はない",
      "すべてがスムーズだ",
    ],
    ans: 1,
    exp: "国際化 = internasionalisasi, 異文化コミュニケーション = komunikasi lintas budaya, 価値観 = nilai, 習慣 = kebiasaan",
  },

  // ============================================
  // KATEGORI: PERCAKAPAN (10 soal tambahan)
  // ============================================
  {
    cat: "Percakapan",
    level: "N1",
    jp: "先般の取締役会において、今後の事業展開に関する重要事項が協議されたが、具体的な結論には至らなかった。次回会議までに各部門で更なる検討を重ねることとなった。",
    hint: "Rapat dewan direksi membahas hal-hal penting tentang pengembangan bisnis ke depan, namun belum mencapai kesimpulan spesifik. Diputuskan untuk melakukan pertimbangan lebih lanjut di setiap departemen sebelum rapat berikutnya.",
    q: "Apa yang diputuskan dalam rapat tersebut?",
    opts: [
      "具体的な結論が出た",
      "結論は出ず、次回まで検討を続けることになった",
      "すべての提案が承認された",
      "会議は中止になった",
    ],
    ans: 1,
    exp: "協議された = dibahas, 結論に至らなかった = belum mencapai kesimpulan, 検討を重ねる = melakukan pertimbangan berulang",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 先方からの提案についてですが、我々の想定よりも大幅に譲歩してきております。B: それは予想外ですね。しかし、何か裏がある可能性も考慮すべきでしょう。A: 同感です。慎重に検討した上で、返答を決めましょう。",
    hint: "A: Mengenai proposal dari pihak lain, mereka memberikan konsesi yang jauh lebih besar dari perkiraan kami. B: Itu di luar dugaan. Tapi kita harus pertimbangkan kemungkinan ada maksud tersembunyi. A: Setuju. Mari kita pertimbangkan dengan hati-hati sebelum memutuskan jawaban.",
    q: "Apa sikap yang diambil terhadap proposal tersebut?",
    opts: [
      "すぐに受け入れる",
      "裏がある可能性を考慮して慎重に検討する",
      "完全に拒否する",
      "無視する",
    ],
    ans: 1,
    exp: "譲歩 = konsesi, 予想外 = di luar dugaan, 裏 = maksud tersembunyi, 慎重に検討 = mempertimbangkan dengan hati-hati",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回のプロジェクト、納期が非常に厳しいですね。B: そうですね。しかし、品質を犠牲にするわけにはいきません。A: では、リソースを再配分して、優先順位を明確にしましょう。",
    hint: "A: Proyek ini tenggat waktunya sangat ketat ya. B: Ya. Tapi kita tidak bisa mengorbankan kualitas. A: Kalau begitu, mari kita alokasikan ulang sumber daya dan perjelas prioritas.",
    q: "Apa yang akan mereka lakukan untuk mengatasi masalah tersebut?",
    opts: [
      "品質を犠牲にする",
      "リソースを再配分して優先順位を明確にする",
      "納期を延長する",
      "プロジェクトを中止する",
    ],
    ans: 1,
    exp: "納期 = tenggat waktu, 品質 = kualitas, 犠牲にする = mengorbankan, リソース = sumber daya, 再配分 = alokasi ulang",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 最近の市場動向を鑑みると、来期の売上目標は下方修正せざるを得ないでしょう。B: しかし、下方修正は株主への説明責任が問われます。A: では、コスト削減策と併せて提案するしかありませんね。",
    hint: "A: Melihat tren pasar terkini, target penjualan periode depan terpaksa harus direvisi ke bawah. B: Tapi revisi ke bawah akan menimbulkan pertanggungjawaban kepada pemegang saham. A: Kalau begitu, kita harus mengusulkannya bersama dengan langkah pengurangan biaya.",
    q: "Apa yang akan mereka lakukan?",
    opts: [
      "売上目標を維持する",
      "下方修正をコスト削減策と共に提案する",
      "株主に説明しない",
      "市場動向を無視する",
    ],
    ans: 1,
    exp: "下方修正 = revisi ke bawah, 株主 = pemegang saham, 説明責任 = pertanggungjawaban, コスト削減策 = langkah pengurangan biaya",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回の不祥事について、社内外からの批判が殺到しています。B: 早急に謝罪と再発防止策を公表すべきでしょう。A: では、明日の緊急会議で案をまとめましょう。",
    hint: "A: Mengenai skandal kali ini, kritik dari dalam dan luar perusahaan membanjir. B: Kita harus segera mengumumkan permintaan maaf dan langkah pencegahan terulang. A: Kalau begitu, mari kita rangkum proposal di rapat darurat besok.",
    q: "Apa yang akan mereka lakukan untuk menangani skandal tersebut?",
    opts: [
      "批判を無視する",
      "謝罪と再発防止策を公表する",
      "不祥事を隠蔽する",
      "何もしない",
    ],
    ans: 1,
    exp: "不祥事 = skandal, 批判 = kritik, 謝罪 = permintaan maaf, 再発防止策 = langkah pencegahan terulang",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 提携先との交渉ですが、相手方はかなり強気の姿勢を崩していません。B: では、こちらの譲歩案を提示してみてはどうでしょう。A: そうですね。ただし、下限ラインは明確にしておく必要があります。",
    hint: "A: Dalam negosiasi dengan mitra, pihak lain tetap pada sikap kerasnya. B: Kalau begitu, bagaimana kalau kita tawarkan proposal konsesi dari sisi kita? A: Ya. Tapi kita harus jelas tentang batas bawahnya.",
    q: "Apa strategi yang akan mereka gunakan dalam negosiasi?",
    opts: [
      "強気の姿勢を続ける",
      "譲歩案を提示するが下限ラインを明確にする",
      "交渉を打ち切る",
      "相手の要求を全て受け入れる",
    ],
    ans: 1,
    exp: "提携先 = mitra, 強気 = keras/kukuh, 譲歩案 = proposal konsesi, 下限ライン = batas bawah",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 新規事業の採択について、社長の最終判断が下りました。B: どのような判断だったのですか。A: 現段階では見送るが、来年度の再検討を条件付きで認めるという内容です。",
    hint: "A: Mengenai persetujuan bisnis baru, keputusan akhir dari presiden telah keluar. B: Bagaimana keputusannya? A: Untuk saat ini ditunda, tetapi dengan syarat akan dipertimbangkan ulang tahun depan.",
    q: "Apa keputusan tentang bisnis baru tersebut?",
    opts: [
      "即時承認された",
      "見送りだが来年度再検討の条件付きで認められた",
      "完全に却下された",
      "決定は保留された",
    ],
    ans: 1,
    exp: "採択 = persetujuan, 見送る = menunda, 再検討 = pertimbangan ulang, 条件付き = dengan syarat",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回のキャンペーンの効果測定結果が出ました。B: いかがでしたか。A: 想定よりも認知度が低く、改善の余地が大きいという結論です。B: では、ターゲットを再定義する必要がありますね。",
    hint: "A: Hasil pengukuran efektivitas kampanye kali ini telah keluar. B: Bagaimana hasilnya? A: Kesimpulannya, tingkat kesadaran lebih rendah dari perkiraan dan ada ruang perbaikan yang besar. B: Kalau begitu, kita perlu mendefinisikan ulang target.",
    q: "Apa yang akan mereka lakukan selanjutnya?",
    opts: [
      "キャンペーンを継続する",
      "ターゲットを再定義する",
      "キャンペーンを中止する",
      "何も変更しない",
    ],
    ans: 1,
    exp: "効果測定 = pengukuran efektivitas, 認知度 = tingkat kesadaran, 改善の余地 = ruang perbaikan, 再定義 = definisi ulang",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 人事異動についてですが、来月の定期異動で部長が交代するそうです。B: それは大きな変革ですね。A: ええ、新しい部長はデジタル化を推進してきた方ですから、今後の方針に影響が出るでしょう。",
    hint: "A: Mengenai mutasi personel, kabarnya akan ada pergantian kepala departemen dalam mutasi rutin bulan depan. B: Itu perubahan besar ya. A: Ya, kepala departemen baru adalah orang yang telah mendorong digitalisasi, jadi akan mempengaruhi kebijakan ke depan.",
    q: "Apa yang akan terjadi dengan pergantian kepala departemen tersebut?",
    opts: [
      "何も変わらない",
      "デジタル化の推進に影響が出る",
      "人事異動は中止された",
      "新しい部長は来年になる",
    ],
    ans: 1,
    exp: "人事異動 = mutasi personel, 交代 = pergantian, デジタル化 = digitalisasi, 推進 = mendorong",
  },
  {
    cat: "Percakapan",
    level: "N1",
    jp: "A: 今回のクレーム対応について、お客様の満足度調査を実施しました。B: 結果はどうでしたか。A: 全体的には改善傾向ですが、一部の対応に課題が残りました。B: では、その部分を重点的に改善しましょう。",
    hint: "A: Kami melakukan survei kepuasan pelanggan mengenai penanganan keluhan kali ini. B: Bagaimana hasilnya? A: Secara keseluruhan ada tren perbaikan, tapi masih ada tantangan di beberapa penanganan. B: Kalau begitu, mari kita fokus perbaiki bagian itu.",
    q: "Apa yang akan mereka lakukan berdasarkan hasil survei?",
    opts: [
      "すべてが完璧だ",
      "課題のある部分を重点的に改善する",
      "調査結果を無視する",
      "改善は必要ない",
    ],
    ans: 1,
    exp: "クレーム対応 = penanganan keluhan, 満足度調査 = survei kepuasan, 改善傾向 = tren perbaikan, 重点的に = secara fokus",
  },

  // ============================================
  // KATEGORI: KOSAKATA (10 soal tambahan)
  // ============================================
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼の弁舌は流麗で、聴衆を魅了した。しかし、その内容には具体性が欠けており、説得力には疑問が残った。",
    hint: "Penjelasannya fasih dan memikat penonton. Namun, isinya kurang konkret dan daya persuasinya dipertanyakan.",
    q: "Bagaimana penilaian terhadap pidato tersebut?",
    opts: [
      "内容が具体的で説得力があった",
      "弁舌は流麗だが内容が抽象的で説得力に欠けた",
      "弁舌が拙く内容も悪かった",
      "聴衆は全く興味を示さなかった",
    ],
    ans: 1,
    exp: "弁舌 = pidato/penjelasan, 流麗 = fasih, 魅了 = memikat, 具体性 = konkret, 説得力 = daya persuasi",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼女は忍耐強く、困難な状況でも決して諦めることはなかった。その粘り強い姿勢が、最終的な成功をもたらしたのである。",
    hint: "Dia sabar dan tidak pernah menyerah bahkan dalam situasi sulit. Sikap gigihnya itulah yang membawa kesuksesan akhir.",
    q: "Apa yang menyebabkan kesuksesannya?",
    opts: [
      "運が良かったから",
      "忍耐強く諦めなかったから",
      "才能があったから",
      "周囲の助けがあったから",
    ],
    ans: 1,
    exp: "忍耐強い = sabar, 諦める = menyerah, 粘り強い = gigih, もたらす = membawa",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "そのプロジェクトは、当初の予想をはるかに上回る成果を挙げた。これは、チームの結束力と各メンバーの高い専門性が相乗効果を生んだ結果である。",
    hint: "Proyek tersebut menghasilkan pencapaian yang jauh melebihi perkiraan awal. Ini adalah hasil sinergi antara kekompakan tim dan keahlian tinggi setiap anggota.",
    q: "Apa yang menyebabkan keberhasilan proyek tersebut?",
    opts: [
      "運が良かっただけだ",
      "チームの結束力と専門性の相乗効果だ",
      "一人のメンバーの力だ",
      "予算が多かったからだ",
    ],
    ans: 1,
    exp: "上回る = melebihi, 結束力 = kekompakan, 専門性 = keahlian, 相乗効果 = sinergi",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "現代社会では、情報の氾濫により、何が真実で何が虚偽かを見極めることがますます困難になっている。メディアリテラシーの向上が急務である。",
    hint: "Di masyarakat modern, karena banjir informasi, semakin sulit membedakan mana yang benar dan mana yang palsu. Peningkatan literasi media menjadi mendesak.",
    q: "Apa masalah utama yang dihadapi masyarakat modern?",
    opts: [
      "情報が不足している",
      "情報の氾濫で真偽の見極めが困難だ",
      "メディアが信頼できる",
      "リテラシーが十分だ",
    ],
    ans: 1,
    exp: "氾濫 = banjir, 真実 = kebenaran, 虚偽 = kepalsuan, 見極める = membedakan, メディアリテラシー = literasi media",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼の行動は一貫性がなく、周囲を困惑させた。昨日と今日で言っていることが全く異なり、信頼を損なう結果となった。",
    hint: "Tindakannya tidak konsisten dan membingungkan orang di sekitarnya. Apa yang dikatakan kemarin dan hari ini sangat berbeda, mengakibatkan hilangnya kepercayaan.",
    q: "Apa yang terjadi akibat ketidakonsistenannya?",
    opts: [
      "周囲から信頼された",
      "周囲を困惑させ、信頼を損なった",
      "周囲に好影響を与えた",
      "何も起こらなかった",
    ],
    ans: 1,
    exp: "一貫性 = konsistensi, 困惑 = bingung, 信頼を損なう = merusak kepercayaan",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "新たな制度の導入に際して、現場の従業員からは戸惑いの声が上がっている。十分な説明と研修が行われなかったことが主な要因だ。",
    hint: "Dalam penerapan sistem baru, ada suara kebingungan dari karyawan di lapangan. Kurangnya penjelasan dan pelatihan yang memadai menjadi faktor utama.",
    q: "Mengapa karyawan kebingungan dengan sistem baru?",
    opts: [
      "システムが複雑だから",
      "説明と研修が不十分だったから",
      "従業員の能力が低いから",
      "システムに問題があるから",
    ],
    ans: 1,
    exp: "導入 = penerapan, 戸惑い = kebingungan, 要因 = faktor, 研修 = pelatihan",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "その小説は、緻密に計算された構成と豊かな表現力で、多くの読者を魅了している。特に、主人公の心理描写が秀逸である。",
    hint: "Novel ini memikat banyak pembaca dengan struktur yang terhitung dengan cermat dan ekspresi yang kaya. Terutama, penggambaran psikologis tokoh utama sangat unggul.",
    q: "Apa keunggulan utama novel tersebut?",
    opts: [
      "ストーリーが単純だ",
      "構成と表現力、特に心理描写が優れている",
      "登場人物が少ない",
      "長さが適切だ",
    ],
    ans: 1,
    exp: "緻密 = cermat/detail, 構成 = struktur, 表現力 = ekspresi, 魅了 = memikat, 心理描写 = penggambaran psikologis",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "環境問題への取り組みは、企業の存続に関わる重要課題である。持続可能な社会の実現に向けて、各企業が本気で対策を講じる必要がある。",
    hint: "Upaya terhadap isu lingkungan adalah isu penting yang berkaitan dengan kelangsungan hidup perusahaan. Untuk mewujudkan masyarakat berkelanjutan, setiap perusahaan perlu mengambil langkah serius.",
    q: "Mengapa isu lingkungan dianggap penting bagi perusahaan?",
    opts: [
      "環境問題は重要ではない",
      "企業の存続に関わるから",
      "政府の指示だから",
      "利益にならないから",
    ],
    ans: 1,
    exp: "取り組み = upaya, 存続 = kelangsungan hidup, 持続可能 = berkelanjutan, 講じる = mengambil langkah",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼の研究は学界に衝撃を与えた。従来の常識を覆す画期的な発見であり、今後の研究の方向性を大きく変える可能性を秘めている。",
    hint: "Penelitiannya mengejutkan dunia akademis. Ini adalah penemuan revolusioner yang membalikkan akal sehat konvensional dan memiliki potensi mengubah arah penelitian ke depan.",
    q: "Apa dampak dari penelitian tersebut?",
    opts: [
      "学界に影響を与えなかった",
      "学界に衝撃を与え、研究の方向性を変える可能性がある",
      "従来の常識を確認した",
      "研究は無視された",
    ],
    ans: 1,
    exp: "学界 = dunia akademis, 衝撃 = kejutan, 覆す = membalikkan, 画期的 = revolusioner, 秘める = menyimpan potensi",
  },
  {
    cat: "Kosakata",
    level: "N1",
    jp: "彼女はどのような状況でも冷静さを失わず、的確な判断を下すことで知られている。そのため、社内外からの信頼が厚い。",
    hint: "Dia dikenal tidak pernah kehilangan ketenangan dalam situasi apapun dan selalu mengambil keputusan yang tepat. Karena itu, dia sangat dipercaya di dalam dan luar perusahaan.",
    q: "Apa yang membuatnya dipercaya oleh banyak orang?",
    opts: [
      "感情的だから",
      "冷静で的確な判断ができるから",
      "権力があるから",
      "人気があるから",
    ],
    ans: 1,
    exp: "冷静さ = ketenangan, 的確 = tepat, 判断 = keputusan, 信頼が厚い = sangat dipercaya",
  },
  // ============================================
  // KATEGORI: PERKENALAN (10 soal tambahan)
  // ============================================
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "初対面の挨拶では、相手の肩書きや地位に応じた言葉遣いが求められる。特にビジネスシーンでは、適切な敬語の使用が信頼関係の構築に不可欠である。",
    hint: "Dalam salam pertama, diperlukan pilihan kata yang sesuai dengan jabatan dan posisi lawan bicara. Terutama dalam situasi bisnis, penggunaan keigo yang tepat sangat penting untuk membangun hubungan kepercayaan.",
    q: "Apa yang penting dalam salam pertama di situasi bisnis?",
    opts: [
      "カジュアルな言葉遣いが良い",
      "相手の肩書きに応じた敬語の使用が不可欠だ",
      "敬語は不要だ",
      "タメ口で良い",
    ],
    ans: 1,
    exp: "初対面 = pertama bertemu, 肩書き = jabatan, 敬語 = bahasa hormat, 信頼関係 = hubungan kepercayaan",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "国際交流の場では、自己紹介の際に自分の文化や価値観を簡潔に伝えることが重要だ。相手の文化を尊重する姿勢も同時に示す必要がある。",
    hint: "Di acara pertukaran internasional, penting untuk menyampaikan budaya dan nilai diri secara ringkas saat memperkenalkan diri. Sikap menghormati budaya lawan juga perlu ditunjukkan.",
    q: "Apa yang perlu diperhatikan dalam perkenalan di acara internasional?",
    opts: [
      "自分のことだけを話せば良い",
      "自分の文化を伝えつつ相手の文化を尊重する姿勢を示す",
      "相手の文化を無視する",
      "長く話すことが重要だ",
    ],
    ans: 1,
    exp: "国際交流 = pertukaran internasional, 自己紹介 = perkenalan diri, 文化 = budaya, 尊重 = menghormati",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "名刺交換はビジネスにおける重要なマナーの一つである。名刺の受け渡し方や保管方法にも細心の注意を払う必要がある。",
    hint: "Pertukaran kartu nama adalah salah satu etika penting dalam bisnis. Perhatian detail diperlukan dalam cara memberikan dan menyimpan kartu nama.",
    q: "Apa yang perlu diperhatikan dalam pertukaran kartu nama?",
    opts: [
      "特に気にしなくて良い",
      "受け渡し方や保管方法に細心の注意が必要だ",
      "名刺は不要だ",
      "片手で渡せば良い",
    ],
    ans: 1,
    exp: "名刺交換 = pertukaran kartu nama, マナー = etika, 受け渡し = memberikan, 保管 = menyimpan",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "オンライン会議が普及した現在でも、初対面の印象は対面時と同様に重要である。カメラ越しでも、笑顔や態度で相手に好印象を与えることができる。",
    hint: "Bahkan di era rapat online yang meluas, kesan pertama sama pentingnya dengan saat bertemu langsung. Bahkan melalui kamera, senyuman dan sikap dapat memberikan kesan baik.",
    q: "Apa yang penting dalam perkenalan di rapat online?",
    opts: [
      "カメラをオフにすれば良い",
      "笑顔や態度で好印象を与えることが重要だ",
      "声だけ聞こえれば良い",
      "特に気にしなくて良い",
    ],
    ans: 1,
    exp: "オンライン会議 = rapat online, 初対面 = pertama bertemu, 印象 = kesan, 態度 = sikap",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "国際会議では、参加者の多様性を考慮し、ジェンダーニュートラルな表現を用いることが推奨されている。誤った表現は誤解を招く可能性があるため、注意が必要だ。",
    hint: "Di konferensi internasional, penggunaan ekspresi netral gender direkomendasikan dengan mempertimbangkan keragaman peserta. Ekspresi yang salah dapat menyebabkan kesalahpahaman, jadi perlu perhatian.",
    q: "Apa yang direkomendasikan dalam komunikasi di konferensi internasional?",
    opts: [
      "従来の表現を使えば良い",
      "ジェンダーニュートラルな表現を用いることが推奨されている",
      "性別を区別する表現が良い",
      "特に気にしなくて良い",
    ],
    ans: 1,
    exp: "国際会議 = konferensi internasional, 多様性 = keragaman, ジェンダーニュートラル = netral gender, 誤解 = kesalahpahaman",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "日本のビジネスシーンでは、最初の挨拶で名刺を差し出す際に、両手で渡すのが一般的である。また、相手の名刺は両手で受け取り、すぐにしまわずにしばらく見るのがマナーとされている。",
    hint: "Di situasi bisnis Jepang, saat memberikan kartu nama pada salam pertama, umumnya diberikan dengan kedua tangan. Juga, menerima kartu nama lawan dengan kedua tangan dan tidak langsung menyimpannya tetapi melihatnya sebentar adalah etika.",
    q: "Apa etika dalam pertukaran kartu nama di Jepang?",
    opts: [
      "片手で渡せば良い",
      "両手で渡し、相手の名刺は両手で受け取る",
      "名刺はすぐにしまって良い",
      "特にルールはない",
    ],
    ans: 1,
    exp: "ビジネスシーン = situasi bisnis, 差し出す = memberikan, 一般的 = umum, マナー = etika",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "海外でのビジネスにおいては、現地の挨拶習慣を事前に調べておくことが重要である。国によって握手やお辞儀、キスなどの習慣が異なるため、失礼のないようにしたい。",
    hint: "Dalam bisnis di luar negeri, penting untuk mempelajari kebiasaan salam setempat sebelumnya. Karena kebiasaan seperti berjabat tangan, membungkuk, dan ciuman berbeda di setiap negara, kita ingin menghindari sikap tidak sopan.",
    q: "Apa yang perlu dilakukan sebelum melakukan bisnis di luar negeri?",
    opts: [
      "特に準備は不要だ",
      "現地の挨拶習慣を事前に調べておく",
      "日本の習慣を押し通す",
      "何も調べなくて良い",
    ],
    ans: 1,
    exp: "海外でのビジネス = bisnis di luar negeri, 挨拶習慣 = kebiasaan salam, 事前 = sebelumnya, 失礼 = tidak sopan",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "自己紹介の際には、自分の役割や専門分野を簡潔に述べるとともに、相手に対する関心や敬意を示すことが好印象につながる。",
    hint: "Saat memperkenalkan diri, menyampaikan peran dan bidang keahlian secara ringkas serta menunjukkan minat dan rasa hormat kepada lawan bicara akan memberikan kesan baik.",
    q: "Apa yang penting dalam perkenalan diri?",
    opts: [
      "自分のことだけを話せば良い",
      "自分の役割を伝えつつ相手への関心や敬意を示す",
      "長く話すことが重要だ",
      "相手の話は聞かなくて良い",
    ],
    ans: 1,
    exp: "自己紹介 = perkenalan diri, 役割 = peran, 専門分野 = bidang keahlian, 敬意 = rasa hormat",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "SNSでの自己紹介では、プロフィール写真や自己紹介文が第一印象を決める重要な要素となる。特にビジネスSNSでは、専門性や信頼性を伝えることが求められる。",
    hint: "Dalam perkenalan di SNS, foto profil dan teks perkenalan menjadi elemen penting yang menentukan kesan pertama. Terutama di SNS bisnis, diperlukan untuk menyampaikan profesionalisme dan keandalan.",
    q: "Apa yang penting dalam perkenalan di SNS bisnis?",
    opts: [
      "写真は気にしなくて良い",
      "プロフィール写真と自己紹介文で専門性や信頼性を伝える",
      "自己紹介文は不要だ",
      "プライベートな写真が良い",
    ],
    ans: 1,
    exp: "SNS = media sosial, プロフィール写真 = foto profil, 第一印象 = kesan pertama, 専門性 = profesionalisme",
  },
  {
    cat: "Perkenalan",
    level: "N1",
    jp: "異文化間でのコミュニケーションにおいては、自分の前提や固定観念をいったん脇に置き、相手の立場や背景を理解しようとする姿勢が不可欠である。",
    hint: "Dalam komunikasi lintas budaya, sikap untuk mengesampingkan asumsi dan prasangka sendiri serta berusaha memahami posisi dan latar belakang lawan bicara sangat penting.",
    q: "Apa yang penting dalam komunikasi lintas budaya?",
    opts: [
      "自分の考えを押し通す",
      "自分の前提を脇に置き相手の立場を理解する",
      "相手の意見は聞かなくて良い",
      "固定観念を大事にする",
    ],
    ans: 1,
    exp: "異文化間 = lintas budaya, 前提 = asumsi, 固定観念 = prasangka, 立場 = posisi",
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
        hint: "Besok pergi menonton film. Pergi bersama teman.",
        choices: [
          "あした ひとりで えいがを みる",
          "あした ともだちと えいがを みる",
          "あした えいがを みない",
          "あした うちで えいがを みる",
        ],
        answer: 1,
        explanation: "ともだちと = dengan teman, いっしょに = bersama-sama",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_2",
        title: "もんだい1 — Soal 2",
        jp: "まいあさ 6じに おきます。そして、7じに あさごはんを たべます。",
        hint: "Setiap pagi bangun jam 6. Lalu, jam 7 makan sarapan.",
        choices: [
          "6じに おきて、7じに あさごはんを たべる",
          "7じに おきて、6じに あさごはんを たべる",
          "あさごはんを たべない",
          "6じに あさごはんを たべる",
        ],
        answer: 0,
        explanation:
          "まいあさ = setiap pagi, おきます = bangun, あさごはん = sarapan",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_3",
        title: "もんだい1 — Soal 3",
        jp: "きょうは とても あついです。だから、プールに いきます。",
        hint: "Hari ini sangat panas. Karena itu, pergi ke kolam renang.",
        choices: [
          "きょうは さむい",
          "きょうは あついので プールに いく",
          "プールに いかない",
          "あした プールに いく",
        ],
        answer: 1,
        explanation:
          "あつい = panas, だから = karena itu, プール = kolam renang",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_4",
        title: "もんだい1 — Soal 4",
        jp: "わたしの いえは えきの ちかくに あります。あるいて 5ふん です。",
        hint: "Rumah saya dekat stasiun. 5 menit berjalan kaki.",
        choices: [
          "いえは えきから とおい",
          "いえは えきの ちかくに ある",
          "いえは あるいて 10ふん かかる",
          "えきは いえの ちかくに ない",
        ],
        answer: 1,
        explanation:
          "ちかく = dekat, あるいて = berjalan kaki, 5ふん = 5 menit",
        category: "transportasi",
        difficulty: 2,
      },
      {
        id: "n5_5",
        title: "もんだい1 — Soal 5",
        jp: "この レストランは とても にぎやかです。でも、たべものは おいしいです。",
        hint: "Restoran ini sangat ramai. Tapi makanannya enak.",
        choices: [
          "レストランは しずかで たべものは まずい",
          "レストランは にぎやかで たべものは おいしい",
          "レストランは にぎやかで たべものは まずい",
          "レストランは しずかで たべものは おいしい",
        ],
        answer: 1,
        explanation: "にぎやか = ramai, たべもの = makanan, おいしい = enak",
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
        hint: "A: Permisi, sekarang jam berapa? B: Jam 3 lewat 15 menit. A: Terima kasih.",
        choices: [
          "いま 2じ 15ふん だ",
          "いま 3じ 15ふん だ",
          "いま 4じ 15ふん だ",
          "いま 3じ だ",
        ],
        answer: 1,
        explanation: "なんじ = jam berapa, 3じ15ふん = jam 3 lewat 15 menit",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_7",
        title: "もんだい2 — Soal 2",
        jp: "A: この ほんは たかいですか。B: いいえ、やすいです。500えんです。",
        hint: "A: Apakah buku ini mahal? B: Tidak, murah. 500 yen.",
        choices: [
          "ほんは たかい",
          "ほんは やすい",
          "ほんは 1000えん だ",
          "ほんは たかくないけど やすい",
        ],
        answer: 1,
        explanation: "たかい = mahal, やすい = murah, 500えん = 500 yen",
        category: "belanja",
        difficulty: 2,
      },
      {
        id: "n5_8",
        title: "もんだい2 — Soal 3",
        jp: "A: きょうは なにを しますか。B: うちで べんきょうします。A: そうですか。",
        hint: "A: Hari ini mau apa? B: Belajar di rumah. A: Begitu ya.",
        choices: [
          "きょう がいしゃで はたらく",
          "きょう うちで べんきょうする",
          "きょう ともだちと あそぶ",
          "きょう かいものに いく",
        ],
        answer: 1,
        explanation: "なに = apa, うちで = di rumah, べんきょう = belajar",
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_9",
        title: "もんだい2 — Soal 4",
        jp: "A: この くつは あかくて きれいですね。B: そうですか。でも、ちいさいです。",
        hint: "A: Sepatu ini merah dan cantik ya. B: Begitu ya. Tapi kecil.",
        choices: [
          "くつは あかくて おおきい",
          "くつは あおくて ちいさい",
          "くつは あかくて ちいさい",
          "くつは くろくて おおきい",
        ],
        answer: 2,
        explanation: "あかい = merah, きれい = cantik, ちいさい = kecil",
        category: "belanja",
        difficulty: 2,
      },
      {
        id: "n5_10",
        title: "もんだい2 — Soal 5",
        jp: "A: あした なにを しますか。B: ともだちと こうえんに いきます。",
        hint: "A: Besok mau apa? B: Pergi ke taman bersama teman.",
        choices: [
          "あした ひとりで こうえんに いく",
          "あした ともだちと こうえんに いく",
          "あした こうえんに いかない",
          "あした かいものに いく",
        ],
        answer: 1,
        explanation:
          "あした = besok, ともだちと = dengan teman, こうえん = taman",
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
        hint: "Setiap pagi, bangun jam 7. Makan sarapan, lalu jam 8 pergi ke sekolah.",
        choices: [
          "7じに おきて、あさごはんを たべて、8じに がっこうに いく",
          "8じに おきて、あさごはんを たべて、9じに がっこうに いく",
          "あさごはんを たべないで がっこうに いく",
          "7じに がっこうに いく",
        ],
        answer: 0,
        explanation:
          "まいあさ = setiap pagi, あさごはん = sarapan, がっこう = sekolah",
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_12",
        title: "もんだい3 — Soal 2",
        jp: "きょうは ともだちの たんじょうびです。だから、けーきを かいました。",
        hint: "Hari ini ulang tahun teman. Karena itu, membeli kue.",
        choices: [
          "きょうは ともだちの たんじょうびで、けーきを かった",
          "きょうは ともだちの たんじょうびじゃない",
          "けーきを つくった",
          "プレゼントを かった",
        ],
        answer: 0,
        explanation:
          "たんじょうび = ulang tahun, だから = karena itu, けーき = kue",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_13",
        title: "もんだい3 — Soal 3",
        jp: "あしたは にちようびです。だから、がっこうは やすみです。ともだちと あそびます。",
        hint: "Besok hari Minggu. Karena itu, sekolah libur. Akan bermain dengan teman.",
        choices: [
          "あした がっこうに いく",
          "あした がっこうが やすみで ともだちと あそぶ",
          "あした ともだちと べんきょうする",
          "あした うちで ねる",
        ],
        answer: 1,
        explanation: "にちようび = Minggu, やすみ = libur, あそぶ = bermain",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_14",
        title: "もんだい3 — Soal 4",
        jp: "わたしは いま スーパーに います。くだものと やさいを かいます。",
        hint: "Saya sekarang di supermarket. Membeli buah dan sayur.",
        choices: [
          "いま スーパーに いて、くだものと やさいを かう",
          "いま デパートに いて、くつを かう",
          "いま スーパーに いて、ほんを かう",
          "いま うちに いる",
        ],
        answer: 0,
        explanation: "スーパー = supermarket, くだもの = buah, やさい = sayur",
        category: "belanja",
        difficulty: 2,
      },
      {
        id: "n5_15",
        title: "もんだい3 — Soal 5",
        jp: "まいばん、9じに ねます。でも、きょうは しゅくだいが おおいので、10じに ねます。",
        hint: "Setiap malam, tidur jam 9. Tapi hari ini PR banyak, jadi tidur jam 10.",
        choices: [
          "まいばん 10じに ねる",
          "きょう 10じに ねる",
          "きょう しゅくだいが すくない",
          "まいばん 9じに おきる",
        ],
        answer: 1,
        explanation: "まいばん = setiap malam, ねます = tidur, しゅくだい = PR",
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
        hint: "A: Permisi, stasiun di mana? B: Jalan lurus, lalu belok kanan. A: Terima kasih.",
        choices: [
          "えきは ひだりに ある",
          "まっすぐ いって みぎに まがる",
          "えきは とおい",
          "みぎに まがってから まっすぐ",
        ],
        answer: 1,
        explanation: "まっすぐ = lurus, みぎ = kanan, まがる = belok",
        category: "transportasi",
        difficulty: 2,
      },
      {
        id: "n5_17",
        title: "もんだい4 — Soal 2",
        jp: "A: これは なんですか。B: それは にほんごの ほんです。A: そうですか。",
        hint: "A: Ini apa? B: Itu buku bahasa Jepang. A: Begitu ya.",
        choices: [
          "これは えいごの ほん だ",
          "それは にほんごの ほん だ",
          "これは にほんごの ほん だ",
          "それは えいごの ほん だ",
        ],
        answer: 1,
        explanation: "なん = apa, にほんご = bahasa Jepang, ほん = buku",
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_18",
        title: "もんだい4 — Soal 3",
        jp: "A: あの ひと は だれですか。B: わたしの せんせいです。A: ああ、そうですか。",
        hint: "A: Orang itu siapa? B: Guru saya. A: Oh, begitu ya.",
        choices: [
          "あの ひと は せんせい だ",
          "あの ひと は がくせい だ",
          "あの ひと は ともだち だ",
          "あの ひと は かぞく だ",
        ],
        answer: 0,
        explanation: "だれ = siapa, せんせい = guru",
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_19",
        title: "もんだい4 — Soal 4",
        jp: "A: きょうは いい てんきですね。B: そうですね。さんぽに いきませんか。A: いいですね。いきましょう。",
        hint: "A: Cuaca bagus ya hari ini. B: Ya. Mau pergi jalan-jalan? A: Bagus. Ayo pergi.",
        choices: [
          "てんきが わるいので さんぽに いかない",
          "てんきが いいので さんぽに いく",
          "さんぽに いかない",
          "うちで ねる",
        ],
        answer: 1,
        explanation:
          "てんき = cuaca, さんぽ = jalan-jalan, いきましょう = ayo pergi",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_20",
        title: "もんだい4 — Soal 5",
        jp: "A: あした、ひまですか。B: いいえ、あしたは いそがしいです。A: そうですか。じゃあ、こんど また。",
        hint: "A: Besok senggang? B: Tidak, besok sibuk. A: Begitu ya. Kalau begitu lain kali.",
        choices: [
          "あした ひまだ",
          "あした いそがしい",
          "あした あそぶ",
          "あした べんきょうする",
        ],
        answer: 1,
        explanation: "ひま = senggang, いそがしい = sibuk, こんど = lain kali",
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
        hint: "Minum obat ini 2 kali sehari, pagi dan malam.",
        choices: [
          "あさだけ のむ",
          "あさと ばんに のむ",
          "ばんだけ のむ",
          "いちにち 3かい のむ",
        ],
        answer: 1,
        explanation:
          "くすり = obat, いちにち2かい = 2 kali sehari, あさとばん = pagi dan malam",
        category: "kehidupan",
        difficulty: 2,
      },
      {
        id: "n5_22",
        title: "もんだい5 — Soal 2",
        jp: "この ほんは としょかんで かりることが できます。でも、2しゅうかん いないに かえしてください。",
        hint: "Buku ini bisa dipinjam di perpustakaan. Tapi kembalikan dalam 2 minggu.",
        choices: [
          "としょかんで ほんを かう",
          "ほんを 2しゅうかん かりられる",
          "ほんを 1しゅうかんで かえす",
          "ほんを かえさない",
        ],
        answer: 1,
        explanation:
          "としょかん = perpustakaan, かりる = meminjam, 2しゅうかん = 2 minggu, かえす = mengembalikan",
        category: "sekolah",
        difficulty: 2,
      },
      {
        id: "n5_23",
        title: "もんだい5 — Soal 3",
        jp: "えきの まえで まって います。あかい くるまに のって います。",
        hint: "Menunggu di depan stasiun. Saya naik mobil merah.",
        choices: [
          "あおい くるまに のっている",
          "あかい くるまに のっている",
          "えきの うしろで まっている",
          "でんしゃに のっている",
        ],
        answer: 1,
        explanation:
          "えきのまえ = depan stasiun, あかい = merah, くるま = mobil",
        category: "transportasi",
        difficulty: 2,
      },
      {
        id: "n5_24",
        title: "もんだい5 — Soal 4",
        jp: "この しょくどうは 11じから 2じまで です。ひるごはんを たべられます。",
        hint: "Kantin ini buka dari jam 11 sampai jam 2. Bisa makan siang.",
        choices: [
          "あさごはんを たべられる",
          "ひるごはんを たべられる",
          "ばんごはんを たべられる",
          "しょくどうは あいていない",
        ],
        answer: 1,
        explanation:
          "しょくどう = kantin, 11じから2じまで = dari jam 11 sampai 2, ひるごはん = makan siang",
        category: "makanan",
        difficulty: 2,
      },
      {
        id: "n5_25",
        title: "もんだい5 — Soal 5",
        jp: "あしたの あさ 8じに がっこうの まえで あいましょう。おくれないで きて ください。",
        hint: "Besok pagi jam 8 bertemu di depan sekolah. Tolong jangan terlambat.",
        choices: [
          "あさ 8じに がっこうの まえで あう",
          "あさ 9じに がっこうの まえで あう",
          "がっこうの うしろで あう",
          "おくれても いい",
        ],
        answer: 0,
        explanation:
          "あさ = pagi, がっこうのまえ = depan sekolah, あいましょう = ayo bertemu, おくれないで = jangan terlambat",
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
        hint: "Kabarnya besok siang akan turun hujan. Makanya lebih baik bawa payung.",
        choices: [
          "明日は晴れる",
          "明日は雨が降る",
          "傘は必要ない",
          "午前中に雨が降る",
        ],
        answer: 1,
        explanation: "午後 = siang, 雨が降る = turun hujan, 傘 = payung",
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_2",
        title: "もんだい1 — Soal 2",
        jp: "田中さんは来月の10日から一週間、会社を休んで海外旅行に行くそうです。",
        hint: "Kabarnya Tanaka-san akan libur kerja selama seminggu mulai tanggal 10 bulan depan untuk pergi liburan ke luar negeri.",
        choices: [
          "田中さんは来月旅行に行く",
          "田中さんは来月仕事が忙しい",
          "田中さんは来月引っ越す",
          "田中さんは旅行に行かない",
        ],
        answer: 0,
        explanation:
          "来月 = bulan depan, 一週間 = satu minggu, 海外旅行 = liburan ke luar negeri",
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_3",
        title: "もんだい1 — Soal 3",
        jp: "このレストランは、日曜日は休みです。でも、土曜日は午後10時まで営業しています。",
        hint: "Restoran ini tutup pada hari Minggu. Tapi pada hari Sabtu buka sampai jam 10 malam.",
        choices: [
          "日曜日も営業している",
          "土曜日は午後10時まで営業している",
          "毎日営業している",
          "土曜日は休みだ",
        ],
        answer: 1,
        explanation:
          "日曜日 = Minggu, 休み = tutup, 土曜日 = Sabtu, 営業 = buka",
        category: "makanan",
        difficulty: 3,
      },
      {
        id: "n4_4",
        title: "もんだい1 — Soal 4",
        jp: "図書館で本を借りるときは、学生証が必要です。忘れないで持ってきてください。",
        hint: "Saat meminjam buku di perpustakaan, kartu pelajar diperlukan. Tolong jangan lupa bawa.",
        choices: [
          "本を借りるのに学生証が必要だ",
          "本を借りるのに学生証は必要ない",
          "図書館は休みだ",
          "本は買わなければならない",
        ],
        answer: 0,
        explanation:
          "図書館 = perpustakaan, 借りる = meminjam, 学生証 = kartu pelajar, 必要 = diperlukan",
        category: "sekolah",
        difficulty: 3,
      },
      {
        id: "n4_5",
        title: "もんだい1 — Soal 5",
        jp: "来週の火曜日、先生は出張でいません。だから、授業は休みになります。",
        hint: "Selasa depan, guru tidak ada karena perjalanan dinas. Jadi, kelas diliburkan.",
        choices: [
          "火曜日も授業がある",
          "火曜日は授業が休みになる",
          "先生は授業を担当する",
          "出張は来月だ",
        ],
        answer: 1,
        explanation:
          "火曜日 = Selasa, 出張 = perjalanan dinas, 授業 = kelas, 休み = libur",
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
        hint: "A: Permisi, apakah kereta ini berhenti di Stasiun Shinjuku? B: Tidak, kereta ini tidak berhenti. Silakan naik kereta berikutnya.",
        choices: [
          "この電車は新宿駅に止まる",
          "この電車は新宿駅に止まらない",
          "次の電車は新宿駅に止まらない",
          "新宿駅には行けない",
        ],
        answer: 1,
        explanation: "電車 = kereta, 止まります = berhenti, 次の = berikutnya",
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_7",
        title: "もんだい2 — Soal 2",
        jp: "A: この薬は、食後に飲んでください。B: 1日に何回飲めばいいですか。A: 1日3回です。",
        hint: "A: Minum obat ini setelah makan. B: Berapa kali sehari harus diminum? A: 3 kali sehari.",
        choices: [
          "薬は食前に飲む",
          "薬は食後に飲む",
          "1日2回飲む",
          "薬は飲まなくていい",
        ],
        answer: 1,
        explanation: "薬 = obat, 食後 = setelah makan, 1日3回 = 3 kali sehari",
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_8",
        title: "もんだい2 — Soal 3",
        jp: "A: このシャツ、サイズが大きすぎますね。B: じゃあ、小さいサイズはありますか。A: はい、こちらがMサイズです。",
        hint: "A: Kemeja ini terlalu besar ya. B: Kalau begitu, ada ukuran lebih kecil? A: Ya, ini ukuran M.",
        choices: [
          "Lサイズを探している",
          "Mサイズを試着している",
          "大きいサイズが欲しい",
          "サイズを交換している",
        ],
        answer: 3,
        explanation:
          "シャツ = kemeja, サイズ = ukuran, 大きすぎる = terlalu besar, 小さい = lebih kecil",
        category: "belanja",
        difficulty: 3,
      },
      {
        id: "n4_9",
        title: "もんだい2 — Soal 4",
        jp: "A: 明日のパーティー、何時に始まりますか。B: 午後7時からです。A: じゃあ、6時半に家を出ます。",
        hint: "A: Pesta besok mulai jam berapa? B: Mulai jam 7 malam. A: Kalau begitu, saya berangkat dari rumah jam 6.30.",
        choices: [
          "パーティーは午後6時からだ",
          "パーティーは午後7時からだ",
          "6時半に家に着く",
          "パーティーは午前中だ",
        ],
        answer: 1,
        explanation:
          "パーティー = pesta, 何時 = jam berapa, 午後7時 = jam 7 malam",
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_10",
        title: "もんだい2 — Soal 5",
        jp: "A: この本、もう読み終わりましたか。B: いいえ、まだ半分しか読んでいません。A: じゃあ、来週までに終わらせてください。",
        hint: "A: Apakah buku ini sudah selesai dibaca? B: Belum, baru setengah. A: Kalau begitu, selesaikan minggu depan.",
        choices: [
          "本を全部読んだ",
          "本を半分だけ読んだ",
          "本を読んでいない",
          "本を買った",
        ],
        answer: 1,
        explanation:
          "読み終わりました = selesai membaca, 半分 = setengah, 終わらせる = menyelesaikan",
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
        hint: "Di Jepang, tidak boleh menelepon di dalam kereta. Juga, di dekat kursi prioritas, disarankan untuk mematikan ponsel atau mengaktifkan mode senyap.",
        choices: [
          "電車の中で電話をかけてもいい",
          "優先席の近くで電話を使ってはいけない",
          "電車の中で音楽を聞いてはいけない",
          "携帯電話はいつでも使っていい",
        ],
        answer: 1,
        explanation:
          "電車 = kereta, 電話をかける = menelepon, 優先席 = kursi prioritas, マナーモード = mode senyap",
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_12",
        title: "もんだい3 — Soal 2",
        jp: "最近、コンビニでお弁当を買う人が増えています。忙しい人や一人暮らしの人が多く利用しています。値段も手頃で、種類も豊富なので人気があります。",
        hint: "Akhir-akhir ini, orang yang membeli bento di convenience store meningkat. Banyak orang sibuk atau yang tinggal sendiri menggunakannya. Harganya terjangkau dan variasi juga banyak, jadi populer.",
        choices: [
          "コンビニのお弁当は高くて人気がない",
          "コンビニのお弁当は安くて種類が豊富だ",
          "お弁当は一人暮らしの人しか買わない",
          "お弁当を買う人は減っている",
        ],
        answer: 1,
        explanation:
          "コンビニ = convenience store, お弁当 = bento, 手頃 = terjangkau, 豊富 = banyak/variasi",
        category: "belanja",
        difficulty: 3,
      },
      {
        id: "n4_13",
        title: "もんだい3 — Soal 3",
        jp: "私の町には、古いお寺や神社がたくさんあります。毎年、春にはお祭りが開かれて、多くの観光客が来ます。秋には紅葉もきれいです。",
        hint: "Di kotaku, ada banyak kuil Buddha dan Shinto tua. Setiap tahun, di musim semi diadakan festival dan banyak turis datang. Di musim gugur, pemandangan daun merah juga indah.",
        choices: [
          "町には新しい建物が多い",
          "町には古いお寺や神社が多い",
          "観光客はほとんど来ない",
          "秋には雪が降る",
        ],
        answer: 1,
        explanation:
          "お寺 = kuil Buddha, 神社 = kuil Shinto, お祭り = festival, 紅葉 = daun merah musim gugur",
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_14",
        title: "もんだい3 — Soal 4",
        jp: "先週、友達と一緒に富士山に登りました。朝4時に起きて、6時に出発しました。天気が良くて、頂上からの景色はとてもきれいでした。",
        hint: "Minggu lalu, saya naik Gunung Fuji bersama teman. Bangun jam 4 pagi, berangkat jam 6. Cuaca bagus dan pemandangan dari puncak sangat indah.",
        choices: [
          "富士山に登らなかった",
          "天気が悪くて景色が見えなかった",
          "朝早く起きて富士山に登った",
          "友達と一緒に行かなかった",
        ],
        answer: 2,
        explanation:
          "先週 = minggu lalu, 富士山 = Gunung Fuji, 頂上 = puncak, 景色 = pemandangan",
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_15",
        title: "もんだい3 — Soal 5",
        jp: "私の趣味は料理です。特に、イタリア料理が好きで、毎週末に新しいレシピを試しています。今月は、自分で作ったパスタに挑戦しました。",
        hint: "Hobi saya memasak. Saya terutama suka masakan Italia, dan setiap akhir pekan mencoba resep baru. Bulan ini, saya mencoba membuat pasta sendiri.",
        choices: [
          "料理が趣味だ",
          "イタリア料理が嫌いだ",
          "毎日料理をしている",
          "パスタを作ったことがない",
        ],
        answer: 0,
        explanation:
          "趣味 = hobi, 料理 = memasak, イタリア料理 = masakan Italia, レシピ = resep",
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
        hint: "A: Permisi, apakah kereta ini berhenti di Stasiun Kyoto? B: Tidak, kereta ini tidak berhenti. Silakan naik kereta ekspres berikutnya.",
        choices: [
          "この電車は京都駅に止まる",
          "この電車は京都駅に止まらない",
          "次の電車は京都駅に止まらない",
          "特急に乗ってはいけない",
        ],
        answer: 1,
        explanation:
          "電車 = kereta, 止まります = berhenti, 特急 = kereta ekspres",
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_17",
        title: "もんだい4 — Soal 2",
        jp: "A: あのう、この近くに郵便局はありますか。B: はい、駅の前の交差点を左に曲がって、すぐ右側にありますよ。",
        hint: "A: Permisi, apakah ada kantor pos di dekat sini? B: Ya, di persimpangan depan stasiun belok kiri, segera di sisi kanan.",
        choices: [
          "郵便局の場所を尋ねている",
          "銀行の場所を尋ねている",
          "スーパーの場所を尋ねている",
          "図書館の場所を尋ねている",
        ],
        answer: 0,
        explanation:
          "郵便局 = kantor pos, 交差点 = persimpangan, 右側 = sisi kanan",
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_18",
        title: "もんだい4 — Soal 3",
        jp: "A: この本は、図書館で借りることができますか。B: はい、できますよ。ただし、人気の本なので、予約が必要です。",
        hint: "A: Bisakah buku ini dipinjam di perpustakaan? B: Ya, bisa. Tapi karena buku populer, perlu reservasi.",
        choices: [
          "本は予約なしで借りられる",
          "本を借りるには予約が必要だ",
          "本は図書館にない",
          "本は購入しなければならない",
        ],
        answer: 1,
        explanation: "借りる = meminjam, 予約 = reservasi, 人気 = populer",
        category: "sekolah",
        difficulty: 3,
      },
      {
        id: "n4_19",
        title: "もんだい4 — Soal 4",
        jp: "A: 来週の月曜日、都合はいかがですか。B: すみません、その日は別の予定が入っています。火曜日なら大丈夫です。",
        hint: "A: Bagaimana jadwal Senin depan? B: Maaf, hari itu sudah ada rencana lain. Kalau Selasa tidak apa-apa.",
        choices: [
          "月曜日は都合が良い",
          "月曜日は予定がある",
          "火曜日は都合が悪い",
          "どちらも都合が悪い",
        ],
        answer: 1,
        explanation: "都合 = jadwal, 予定 = rencana, 大丈夫 = tidak apa-apa",
        category: "kerja",
        difficulty: 3,
      },
      {
        id: "n4_20",
        title: "もんだい4 — Soal 5",
        jp: "A: このレストランは、予約が必須ですか。B: いいえ、予約なしでも大丈夫ですが、週末は混むので、予約した方が確実ですよ。",
        hint: "A: Apakah reservasi wajib di restoran ini? B: Tidak, tanpa reservasi juga tidak apa-apa, tapi akhir pekan ramai, jadi lebih aman reservasi.",
        choices: [
          "予約が必須だ",
          "予約なしでも大丈夫だ",
          "週末は空いている",
          "予約はできない",
        ],
        answer: 1,
        explanation:
          "予約 = reservasi, 必須 = wajib, 混む = ramai, 確実 = pasti/aman",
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
        hint: "Minum obat ini 3 kali sehari setelah makan dengan segelas air. Jika lupa, segera minum saat ingat. Tapi jika sudah dekat dengan jadwal berikutnya, jangan diminum.",
        choices: [
          "食前に飲む",
          "食後に1日3回飲む",
          "飲み忘れたら飲まない",
          "コップ2杯の水で飲む",
        ],
        answer: 1,
        explanation:
          "食後 = setelah makan, 1日3回 = 3 kali sehari, 飲み忘れた = lupa minum",
        category: "kehidupan",
        difficulty: 3,
      },
      {
        id: "n4_22",
        title: "もんだい5 — Soal 2",
        jp: "このバスは、午前7時から午後10時まで運行しています。最終バスは午後10時に出発しますので、お気をつけください。",
        hint: "Bus ini beroperasi dari jam 7 pagi sampai jam 10 malam. Bus terakhir berangkat jam 10 malam, harap diperhatikan.",
        choices: [
          "バスは午前7時から午後10時まで運行している",
          "最終バスは午後11時に出発する",
          "バスは午前中だけ運行している",
          "バスは運行していない",
        ],
        answer: 0,
        explanation:
          "運行 = beroperasi, 最終バス = bus terakhir, 出発 = berangkat",
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_23",
        title: "もんだい5 — Soal 3",
        jp: "この書類は、必ずご本人様がご記入の上、印鑑またはサインをお願いいたします。代理の方は、委任状をご持参ください。",
        hint: "Dokumen ini harus diisi oleh orang yang bersangkutan, dengan stempel atau tanda tangan. Jika diwakilkan, harap bawa surat kuasa.",
        choices: [
          "誰でも記入できる",
          "本人が記入して印鑑かサインが必要だ",
          "代理人は記入できない",
          "委任状は必要ない",
        ],
        answer: 1,
        explanation:
          "本人 = orang yang bersangkutan, 印鑑 = stempel, サイン = tanda tangan, 委任状 = surat kuasa",
        category: "kerja",
        difficulty: 3,
      },
      {
        id: "n4_24",
        title: "もんだい5 — Soal 4",
        jp: "このエレベーターは、毎月第1日曜日に点検を行います。点検日は終日利用できませんので、ご了承ください。",
        hint: "Elevator ini diperiksa setiap hari Minggu pertama setiap bulan. Pada hari pemeriksaan tidak dapat digunakan sepanjang hari, mohon pengertian.",
        choices: [
          "エレベーターは毎日使える",
          "第1日曜日はエレベーターが使えない",
          "点検は午前中だけだ",
          "階段は使わなくていい",
        ],
        answer: 1,
        explanation:
          "点検 = pemeriksaan, 第1日曜日 = Minggu pertama, 終日 = sepanjang hari",
        category: "transportasi",
        difficulty: 3,
      },
      {
        id: "n4_25",
        title: "もんだい5 — Soal 5",
        jp: "この公園では、ゴミを捨てる場合は、必ず決められた場所のゴミ箱に捨ててください。ペットボトルと缶は別のゴミ箱です。",
        hint: "Di taman ini, jika membuang sampah, harus dibuang di tempat sampah yang telah ditentukan. Botol plastik dan kaleng di tempat sampah terpisah.",
        choices: [
          "ゴミはどこに捨ててもいい",
          "決められた場所のゴミ箱に捨てる",
          "ペットボトルと缶は同じゴミ箱だ",
          "ゴミを捨ててはいけない",
        ],
        answer: 1,
        explanation:
          "ゴミ = sampah, 決められた場所 = tempat yang ditentukan, ゴミ箱 = tempat sampah",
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
        hint: "Konser akhir pekan ini mendapat respons yang melebihi perkiraan dan tiket pra-penjualan habis. Dikatakan tiket hari juga disediakan dalam jumlah terbatas, tapi sebaiknya datang lebih awal ke tempat.",
        choices: [
          "前売り券はまだ残っている",
          "当日券は確実に買える",
          "前売り券が完売した",
          "コンサートは中止になった",
        ],
        answer: 2,
        explanation:
          "前売り券 = tiket pra-penjualan, 完売 = habis terjual, 当日券 = tiket hari H",
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_2",
        title: "もんだい1 — Soal 2",
        jp: "田中さんは来月から海外勤務が決まったそうです。彼の送別会を今週の金曜日に行う予定ですが、皆さんの都合はいかがでしょうか。",
        hint: "Kabarnya Tanaka-san sudah ditugaskan ke luar negeri mulai bulan depan. Kami berencana mengadakan acara perpisahan untuknya Jumat minggu ini, bagaimana dengan jadwal kalian?",
        choices: [
          "田中さんは来月から海外勤務だ",
          "送別会は来月行う",
          "田中さんは辞職した",
          "海外勤務は決まっていない",
        ],
        answer: 0,
        explanation:
          "海外勤務 = penugasan luar negeri, 送別会 = acara perpisahan, 都合 = jadwal/kondisi",
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_3",
        title: "もんだい1 — Soal 3",
        jp: "この地域では、来月から新しいゴミ分別ルールが導入されます。今までとは分別方法が変わりますので、市のホームページで確認するようにしてください。",
        hint: "Di wilayah ini, aturan pemilahan sampah baru akan diberlakukan mulai bulan depan. Cara pemilahan berbeda dari sebelumnya, jadi harap cek di situs web kota.",
        choices: [
          "ゴミ分別ルールは変わらない",
          "新しいゴミ分別ルールが導入される",
          "ゴミ分別は不要になる",
          "市のホームページは関係ない",
        ],
        answer: 1,
        explanation:
          "ゴミ分別 = pemilahan sampah, ルール = aturan, 導入 = diberlakukan, 確認 = cek",
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_4",
        title: "もんだい1 — Soal 4",
        jp: "昨日のニュースで、来年度から消費税がさらに引き上げられる可能性があると報じられていました。家計に与える影響が心配ですね。",
        hint: "Di berita kemarin, diberitakan bahwa ada kemungkinan pajak konsumsi akan dinaikkan lagi mulai tahun depan. Saya khawatir tentang dampaknya pada anggaran rumah tangga.",
        choices: [
          "消費税が引き下げられる",
          "消費税が引き上げられる可能性がある",
          "消費税は変わらない",
          "家計に影響はない",
        ],
        answer: 1,
        explanation:
          "消費税 = pajak konsumsi, 引き上げられる = dinaikkan, 可能性 = kemungkinan, 家計 = anggaran rumah tangga",
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_5",
        title: "もんだい1 — Soal 5",
        jp: "この図書館では、利用者の要望に応えて、土曜日の開館時間を延長することになりました。ただし、日曜日と祝日は今まで通り休館です。",
        hint: "Perpustakaan ini akan memperpanjang jam buka pada hari Sabtu untuk menanggapi permintaan pengguna. Namun, hari Minggu dan hari libur tetap tutup seperti sebelumnya.",
        choices: [
          "土曜日の開館時間が延長される",
          "日曜日も開館する",
          "開館時間は変わらない",
          "図書館は閉館する",
        ],
        answer: 0,
        explanation:
          "利用者 = pengguna, 要望 = permintaan, 延長 = perpanjangan, 休館 = tutup",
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
        hint: "A: Aku mau beli komputer baru, ada rekomendasi? B: Tergantung kebutuhan. Kalau buat main game, model dengan kartu grafis kuat bagus. A: Aku pakai untuk kerja, yang ringan dan baterai tahan lama. B: Kalau begitu, model ini cocok.",
        choices: [
          "ゲーム用のパソコンをおすすめしている",
          "仕事用の軽いパソコンをおすすめしている",
          "どちらの用途にも使えない",
          "パソコンを買わない方がいい",
        ],
        answer: 1,
        explanation:
          "用途 = kegunaan, グラフィックボード = kartu grafis, バッテリー = baterai",
        category: "belanja",
        difficulty: 4,
      },
      {
        id: "n3_7",
        title: "もんだい2 — Soal 2",
        jp: "A: 来月の旅行、どこに行くか決まった？ B: まだ迷ってるんだ。北海道か沖縄かで悩んでて。A: どちらもいいところだね。でも、今の季節なら北海道の方が涼しくて過ごしやすいかもしれないよ。",
        hint: "A: Sudah putuskan ke mana liburan bulan depan? B: Masih bingung. Bingung antara Hokkaido atau Okinawa. A: Keduanya bagus. Tapi musim ini Hokkaido lebih sejuk dan nyaman mungkin.",
        choices: [
          "北海道と沖縄のどちらにするか迷っている",
          "旅行に行かないことに決めた",
          "海外旅行に行くことに決めた",
          "沖縄に決めた",
        ],
        answer: 0,
        explanation:
          "迷っている = sedang bingung, 北海道 = Hokkaido, 沖縄 = Okinawa, 過ごしやすい = nyaman",
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_8",
        title: "もんだい2 — Soal 3",
        jp: "A: 最近、夜遅くまで仕事が続いて疲れたよ。B: それは大変だね。たまには早く帰って休んだ方がいいよ。A: そうだね。今日は早く帰ろうかな。",
        hint: "A: Akhir-akhir ini kerja sampai larut malam, lelah. B: Itu berat ya. Sekali-kali pulang lebih awal istirahat lebih baik. A: Ya. Hari ini pulang lebih awal deh.",
        choices: [
          "仕事が忙しくて疲れている",
          "仕事が暇で疲れている",
          "毎日早く帰っている",
          "休む必要はない",
        ],
        answer: 0,
        explanation:
          "夜遅く = larut malam, 疲れた = lelah, 休んだ方がいい = sebaiknya istirahat",
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_9",
        title: "もんだい2 — Soal 4",
        jp: "A: このレストラン、人気みたいだね。B: うん、予約しないと入れないらしいよ。A: じゃあ、来週の土曜日に予約しておこうか。B: そうしよう！",
        hint: "A: Restoran ini sepertinya populer ya. B: Ya, katanya kalau tidak reservasi tidak bisa masuk. A: Kalau begitu, kita reservasi untuk Sabtu minggu depan yuk. B: Ayo!",
        choices: [
          "予約なしでも入れる",
          "予約が必要だ",
          "来週の日曜日に予約する",
          "レストランは閉店した",
        ],
        answer: 1,
        explanation:
          "人気 = populer, 予約 = reservasi, 入れない = tidak bisa masuk",
        category: "makanan",
        difficulty: 4,
      },
      {
        id: "n3_10",
        title: "もんだい2 — Soal 5",
        jp: "A: 来週の会議、資料はもう準備できた？ B: まだ半分くらいしかできてないんだ。A: じゃあ、明日までに終わらせよう。手伝うよ。B: 本当？助かるよ！",
        hint: "A: Untuk rapat minggu depan, dokumen sudah siap? B: Baru setengah selesai. A: Kalau begitu, selesaikan besok. Aku bantu. B: Benarkah? Sangat membantu!",
        choices: [
          "資料はすでに完成している",
          "資料は半分しかできていない",
          "資料は必要ない",
          "会議は中止になった",
        ],
        answer: 1,
        explanation:
          "資料 = dokumen, 準備 = persiapan, 半分 = setengah, 手伝う = membantu",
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
        hint: "Akhir-akhir ini, dengan penyebaran SNS, cara informasi menyebar berubah secara drastis. Di satu sisi, siapa pun bisa dengan mudah menyebarkan informasi, tetapi di sisi lain, risiko penyebaran informasi yang salah juga meningkat. Penerima informasi juga dituntut kemampuan untuk membedakan informasi yang benar.",
        choices: [
          "SNSの普及で正しい情報だけが広がる",
          "SNSの普及で誤った情報が広まるリスクもある",
          "情報発信は専門家だけに限られている",
          "情報を見極める力は必要ない",
        ],
        answer: 1,
        explanation:
          "SNS = media sosial, 普及 = penyebaran, 誤った情報 = informasi yang salah, 見極める = membedakan",
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_12",
        title: "もんだい3 — Soal 2",
        jp: "最近の調査によると、若者の読書離れが進んでいるという結果が出た。スマートフォンの普及により、活字に触れる機会が減ったことが原因の一つと考えられている。しかし、電子書籍の利用者は増加しており、読書の形が変わっているとも言える。",
        hint: "Menurut survei terbaru, hasil menunjukkan bahwa generasi muda semakin menjauhi membaca. Salah satu penyebabnya dianggap karena berkurangnya kesempatan bersentuhan dengan teks cetak akibat penyebaran smartphone. Namun, pengguna e-book meningkat, sehingga bisa dikatakan bentuk membaca berubah.",
        choices: [
          "若者の読書量が増えている",
          "スマートフォンの普及が読書離れの原因の一つだ",
          "電子書籍の利用者は減少している",
          "読書の形は変わっていない",
        ],
        answer: 1,
        explanation:
          "読書離れ = menjauhi membaca, スマートフォン = smartphone, 電子書籍 = e-book, 増加 = meningkat",
        category: "sekolah",
        difficulty: 4,
      },
      {
        id: "n3_13",
        title: "もんだい3 — Soal 3",
        jp: "日本では、少子化の影響で、学校の統廃合が進んでいる。子どもが減っているため、小規模な学校は近隣の学校と統合されることが多い。これにより、通学距離が長くなるという問題も発生している。",
        hint: "Di Jepang, akibat penurunan jumlah anak, penggabungan dan penutupan sekolah sedang berlangsung. Sekolah kecil sering digabung dengan sekolah tetangga karena jumlah anak berkurang. Ini juga menimbulkan masalah jarak bersekolah menjadi lebih jauh.",
        choices: [
          "少子化で学校が増えている",
          "少子化で学校の統廃合が進んでいる",
          "通学距離が短くなっている",
          "学校の統廃合は問題になっていない",
        ],
        answer: 1,
        explanation:
          "少子化 = penurunan kelahiran, 統廃合 = penggabungan dan penutupan, 通学距離 = jarak bersekolah",
        category: "sekolah",
        difficulty: 4,
      },
      {
        id: "n3_14",
        title: "もんだい3 — Soal 4",
        jp: "最近、コンビニエンスストアでは、キャッシュレス決済の導入が進んでいる。現金を持ち歩く必要がなくなり、支払いがスムーズになるというメリットがある。しかし、高齢者の中には、使い方がわからないという声もあり、対応が課題となっている。",
        hint: "Akhir-akhir ini, di convenience store, penerapan pembayaran nontunai semakin maju. Ada keuntungan seperti tidak perlu membawa uang tunai dan pembayaran lebih lancar. Namun, ada juga suara dari lansia yang tidak tahu cara menggunakannya, sehingga penanganannya menjadi tantangan.",
        choices: [
          "キャッシュレス決済の導入が進んでいる",
          "高齢者はキャッシュレス決済を上手く使える",
          "現金を持ち歩く必要がある",
          "キャッシュレス決済に問題はない",
        ],
        answer: 0,
        explanation:
          "キャッシュレス決済 = pembayaran nontunai, 導入 = penerapan, 高齢者 = lansia, 課題 = tantangan",
        category: "belanja",
        difficulty: 4,
      },
      {
        id: "n3_15",
        title: "もんだい3 — Soal 5",
        jp: "外国人観光客が増加していることに伴い、観光地では多言語対応の必要性が高まっている。英語だけでなく、中国語や韓国語など、様々な言語に対応できるスタッフの育成が急務である。",
        hint: "Seiring dengan meningkatnya wisatawan asing, kebutuhan akan dukungan multibahasa di tempat wisata semakin tinggi. Pelatihan staf yang dapat menangani berbagai bahasa seperti Cina, Korea, dan lainnya menjadi mendesak.",
        choices: [
          "外国人観光客が減少している",
          "多言語対応の必要性が高まっている",
          "英語だけで十分だ",
          "スタッフの育成は不要だ",
        ],
        answer: 1,
        explanation:
          "外国人観光客 = wisatawan asing, 多言語対応 = dukungan multibahasa, 育成 = pelatihan/pengembangan",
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
        hint: "Permisi, apakah kereta ini berhenti di Stasiun Tokyo? Tidak, kereta ini tidak berhenti di Stasiun Tokyo. Silakan naik kereta cepat berikutnya.",
        choices: [
          "この電車は東京駅に止まる",
          "この電車は東京駅に止まらない",
          "次の電車に乗る必要はない",
          "快速に乗ってはいけない",
        ],
        answer: 1,
        explanation:
          "止まります = berhenti, 快速 = kereta cepat, お乗りください = silakan naik",
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_17",
        title: "もんだい4 — Soal 2",
        jp: "あのう、この近くに郵便局はありますか。はい、駅の前の交差点を左に曲がって、すぐ右側にありますよ。",
        hint: "Permisi, apakah ada kantor pos di dekat sini? Ya, di persimpangan depan stasiun belok kiri, segera di sisi kanan.",
        choices: [
          "郵便局の場所を尋ねている",
          "銀行の場所を尋ねている",
          "スーパーの場所を尋ねている",
          "図書館の場所を尋ねている",
        ],
        answer: 0,
        explanation:
          "郵便局 = kantor pos, 交差点 = persimpangan, 右側 = sisi kanan",
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_18",
        title: "もんだい4 — Soal 3",
        jp: "この本は、図書館で借りることができますか。はい、できますよ。ただし、人気の本なので、予約が必要です。",
        hint: "Bisakah buku ini dipinjam di perpustakaan? Ya, bisa. Tapi karena buku populer, perlu reservasi.",
        choices: [
          "本は予約なしで借りられる",
          "本を借りるには予約が必要だ",
          "本は図書館にない",
          "本は購入しなければならない",
        ],
        answer: 1,
        explanation: "借りる = meminjam, 予約 = reservasi, 人気 = populer",
        category: "sekolah",
        difficulty: 4,
      },
      {
        id: "n3_19",
        title: "もんだい4 — Soal 4",
        jp: "来週の月曜日、都合はいかがですか。すみません、その日は別の予定が入っています。火曜日なら大丈夫です。",
        hint: "Bagaimana jadwal Senin depan? Maaf, hari itu sudah ada rencana lain. Kalau Selasa tidak apa-apa.",
        choices: [
          "月曜日は都合が良い",
          "月曜日は予定がある",
          "火曜日は都合が悪い",
          "どちらも都合が悪い",
        ],
        answer: 1,
        explanation: "都合 = jadwal, 予定 = rencana, 大丈夫 = tidak apa-apa",
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_20",
        title: "もんだい4 — Soal 5",
        jp: "このレストランは、予約が必須ですか。いいえ、予約なしでも大丈夫ですが、週末は混むので、予約した方が確実ですよ。",
        hint: "Apakah reservasi wajib di restoran ini? Tidak, tanpa reservasi juga tidak apa-apa, tapi akhir pekan ramai, jadi lebih aman reservasi.",
        choices: [
          "予約が必須だ",
          "予約なしでも大丈夫だ",
          "週末は空いている",
          "予約はできない",
        ],
        answer: 1,
        explanation:
          "予約 = reservasi, 必須 = wajib, 混む = ramai, 確実 = pasti/aman",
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
        hint: "Dokumen ini harus diisi dengan pulpen hitam. Pensil atau pulpen yang bisa dihapus tidak boleh digunakan. Juga, saat mengoreksi, jangan gunakan pita koreksi, tapi coret dengan dua garis.",
        choices: [
          "鉛筆で記入してもよい",
          "黒のボールペンで記入する必要がある",
          "修正テープを使用してもよい",
          "訂正は不要だ",
        ],
        answer: 1,
        explanation:
          "書類 = dokumen, 黒のボールペン = pulpen hitam, 記入 = mengisi, 修正 = koreksi",
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n3_22",
        title: "もんだい5 — Soal 2",
        jp: "この商品をご使用になる前に、必ず取扱説明書をよくお読みください。特に、安全上の注意事項を守っていただくことが重要です。万一、異常が発生した場合は、すぐにご使用を中止し、お買い求めの店舗またはメーカーにご連絡ください。",
        hint: "Sebelum menggunakan produk ini, pastikan baca buku petunjuk dengan seksama. Terutama penting untuk mematuhi peringatan keselamatan. Jika terjadi gangguan, segera hentikan penggunaan dan hubungi toko tempat membeli atau pabrikan.",
        choices: [
          "取扱説明書を読まなくてもよい",
          "安全上の注意事項を守る必要がある",
          "異常が発生しても使い続ける",
          "メーカーに連絡する必要はない",
        ],
        answer: 1,
        explanation:
          "取扱説明書 = buku petunjuk, 安全上の注意事項 = peringatan keselamatan, 異常 = gangguan",
        category: "belanja",
        difficulty: 4,
      },
      {
        id: "n3_23",
        title: "もんだい5 — Soal 3",
        jp: "このエレベーターは、毎月第3日曜日に点検を行います。点検日は午前9時から午後5時まで運休となります。ご不便をおかけしますが、隣の階段をご利用ください。",
        hint: "Elevator ini diperiksa setiap hari Minggu ke-3 setiap bulan. Pada hari pemeriksaan, tidak beroperasi dari jam 9 pagi sampai jam 5 sore. Mohon maaf atas ketidaknyamanannya, gunakan tangga di sebelah.",
        choices: [
          "エレベーターは毎日使える",
          "第3日曜日はエレベーターが使えない",
          "点検は午後5時から始まる",
          "階段は使わなくていい",
        ],
        answer: 1,
        explanation:
          "点検 = pemeriksaan, 第3日曜日 = Minggu ke-3, 運休 = tidak beroperasi, 階段 = tangga",
        category: "transportasi",
        difficulty: 4,
      },
      {
        id: "n3_24",
        title: "もんだい5 — Soal 4",
        jp: "この市民プールのご利用にあたっては、以下のルールを必ずお守りください。①水着とキャップの着用は必須です。②プールサイドでは走らないでください。③タトゥーがある方は、入場をお断りする場合があります。",
        hint: "Saat menggunakan kolam renang umum ini, harap patuhi aturan berikut: ① Wajib memakai baju renang dan topi renang. ② Jangan berlari di tepi kolam. ③ Pengunjung dengan tato mungkin ditolak masuk.",
        choices: [
          "水着は着用しなくてもよい",
          "プールサイドを走ってもよい",
          "タトゥーがあると入場できない場合がある",
          "ルールを守らなくてもいい",
        ],
        answer: 2,
        explanation:
          "市民プール = kolam renang umum, 水着 = baju renang, タトゥー = tato, 入場 = masuk",
        category: "kehidupan",
        difficulty: 4,
      },
      {
        id: "n3_25",
        title: "もんだい5 — Soal 5",
        jp: "このイベントに参加される方は、事前に公式ウェブサイトから参加登録をお願いいたします。登録期限は今月の末日までです。当日は、受付で登録完了メールの提示が必要となります。",
        hint: "Peserta acara ini, harap mendaftar melalui situs web resmi sebelumnya. Batas pendaftaran sampai akhir bulan ini. Pada hari acara, perlu menunjukkan email konfirmasi pendaftaran di meja penerimaan.",
        choices: [
          "参加登録は不要だ",
          "登録期限は来月までだ",
          "登録完了メールの提示が必要だ",
          "当日登録ができる",
        ],
        answer: 2,
        explanation:
          "イベント = acara, 参加登録 = pendaftaran peserta, 期限 = batas waktu, 提示 = menunjukkan",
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
        hint: "Dibandingkan kinerja tahun lalu, penjualan tahun ini mencatat peningkatan sekitar 20%. Hal ini disebabkan oleh permintaan produk utama di pasar luar negeri yang melebihi perkiraan dan fluktuasi nilai tukar yang berdampak positif pada ekspor.",
        choices: [
          "売上高は前年比で約20%減少した",
          "売上高は前年比で約20%増加した",
          "為替変動は輸出に悪影響を与えた",
          "海外市場の需要は予想を下回った",
        ],
        answer: 1,
        explanation:
          "売上高 = penjualan, 増加 = peningkatan, 為替変動 = fluktuasi nilai tukar, 需要 = permintaan",
        category: "kerja",
        difficulty: 4,
      },
      {
        id: "n2_2",
        title: "もんだい1 — Soal 2",
        jp: "政府は、少子高齢化の進行に対応するため、労働力不足を補う施策として、外国人労働者の受け入れ拡大を推進している。しかしながら、これに伴う社会的コストや文化摩擦への懸念も根強い。",
        hint: "Pemerintah mendorong perluasan penerimaan pekerja asing sebagai kebijakan untuk mengatasi kekurangan tenaga kerja akibat penuaan populasi dan penurunan kelahiran. Namun, kekhawatiran tentang biaya sosial dan gesekan budaya juga masih kuat.",
        choices: [
          "外国人労働者の受け入れを制限している",
          "労働力不足を補うため外国人労働者を受け入れている",
          "社会的コストへの懸念はない",
          "少子高齢化は問題になっていない",
        ],
        answer: 1,
        explanation:
          "少子高齢化 = penuaan populasi dan penurunan kelahiran, 労働力不足 = kekurangan tenaga kerja, 受け入れ拡大 = perluasan penerimaan, 社会的コスト = biaya sosial",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_3",
        title: "もんだい1 — Soal 3",
        jp: "世界的なインフレーションの加速に伴い、国内の消費者物価指数は、前年同月比で3.5%上昇した。特にエネルギー価格と食料品価格の高騰が顕著であり、家計への負担が増大している状況である。",
        hint: "Seiring dengan percepatan inflasi global, indeks harga konsumen domestik naik 3,5% dibandingkan bulan yang sama tahun lalu. Kenaikan harga energi dan makanan sangat terlihat, dan beban rumah tangga meningkat.",
        choices: [
          "消費者物価指数が低下した",
          "エネルギー価格と食料品価格が上昇した",
          "家計への負担が軽減された",
          "インフレーションは国内のみで発生している",
        ],
        answer: 1,
        explanation:
          "インフレーション = inflasi, 消費者物価指数 = indeks harga konsumen, 高騰 = kenaikan tajam, 家計への負担 = beban rumah tangga",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_4",
        title: "もんだい1 — Soal 4",
        jp: "当社は、来年度の経営戦略として、デジタルトランスフォーメーションを軸に掲げ、業務プロセスの効率化と新たな収益源の開拓を目指す。具体的には、AI技術の活用とクラウドサービスの全面導入を計画している。",
        hint: "Perusahaan kami menetapkan transformasi digital sebagai inti strategi manajemen tahun depan, bertujuan untuk efisiensi proses bisnis dan pengembangan sumber pendapatan baru. Secara spesifik, merencanakan pemanfaatan teknologi AI dan implementasi penuh layanan cloud.",
        choices: [
          "デジタルトランスフォーメーションを推進する",
          "業務プロセスの効率化は目指さない",
          "AI技術の活用を計画していない",
          "新たな収益源の開拓をしない",
        ],
        answer: 0,
        explanation:
          "経営戦略 = strategi manajemen, デジタルトランスフォーメーション = transformasi digital, 効率化 = efisiensi, 収益源 = sumber pendapatan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_5",
        title: "もんだい1 — Soal 5",
        jp: "気候変動の影響により、全国各地で異常気象が頻発している。特に、集中豪雨による河川の氾濫や土砂災害が深刻化しており、自治体は防災対策の見直しを迫られている。",
        hint: "Akibat perubahan iklim, cuaca ekstrem sering terjadi di seluruh negeri. Khususnya, banjir sungai akibat hujan deras dan bencana tanah longsor semakin parah, memaksa pemerintah daerah untuk meninjau ulang langkah-langkah penanggulangan bencana.",
        choices: [
          "異常気象の発生が減少している",
          "集中豪雨による災害が深刻化している",
          "防災対策の見直しは不要だ",
          "自治体は対策を強化していない",
        ],
        answer: 1,
        explanation:
          "気候変動 = perubahan iklim, 異常気象 = cuaca ekstrem, 集中豪雨 = hujan deras, 氾濫 = banjir, 防災対策 = langkah penanggulangan bencana",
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
        hint: "A: Mengenai proposal yang Anda berikan, setelah dibahas di internal ada beberapa poin revisi. B: Ya, poin apa saja? A: Pertama, perlu penjelasan lebih rinci tentang rincian anggaran. Juga, mohon pertimbangkan ulang realitas jadwal. B: Baik, saya akan segera perbaiki.",
        choices: [
          "企画書が承認された",
          "企画書に修正点がある",
          "企画書は却下された",
          "修正は不要だと言われた",
        ],
        answer: 1,
        explanation:
          "企画書 = proposal, 検討した結果 = setelah dibahas, 修正点 = poin revisi, 早急に = segera",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_7",
        title: "もんだい2 — Soal 2",
        jp: "A: 海外進出についてですが、市場調査の結果を踏まえると、現時点での参入はリスクが高いとの判断です。B: では、タイミングを再検討すべきでしょうか。A: ええ、少なくとも向こう2年は、国内市場の深耕に注力すべきだと考えます。",
        hint: "A: Mengenai ekspansi ke luar negeri, berdasarkan hasil riset pasar, diputuskan bahwa masuk saat ini berisiko tinggi. B: Kalau begitu, sebaiknya kita pertimbangkan ulang waktunya? A: Ya, saya pikir setidaknya 2 tahun ke depan kita harus fokus memperdalam pasar domestik.",
        choices: [
          "海外進出をすぐに実行する",
          "国内市場に注力すべきだと判断した",
          "市場調査の結果は良好だった",
          "向こう2年は海外に進出する",
        ],
        answer: 1,
        explanation:
          "海外進出 = ekspansi ke luar negeri, リスク = risiko, 再検討 = pertimbangan ulang, 注力 = fokus",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_8",
        title: "もんだい2 — Soal 3",
        jp: "A: 今回のプロジェクト、想定よりも工数がかかっているようですね。B: そうですね。要件定義の段階で、お客様の要望が曖昧だったことが影響していると思います。A: では、早急に仕様を確定させて、開発チームと共有しましょう。",
        hint: "A: Proyek ini sepertinya memakan lebih banyak jam kerja dari yang diperkirakan. B: Ya. Saya pikir itu karena kebutuhan pelanggan tidak jelas pada tahap definisi persyaratan. A: Kalau begitu, mari kita tentukan spesifikasi segera dan bagikan dengan tim pengembangan.",
        choices: [
          "プロジェクトは予定通り進んでいる",
          "要件定義の段階で問題があった",
          "お客様の要望は明確だった",
          "仕様の確定は不要だ",
        ],
        answer: 1,
        explanation:
          "工数 = jam kerja/man-hour, 要件定義 = definisi persyaratan, 曖昧 = tidak jelas, 仕様 = spesifikasi",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_9",
        title: "もんだい2 — Soal 4",
        jp: "A: 新製品のマーケティング戦略についてですが、ターゲット層を若年層に絞るべきだと思います。B: しかし、当社の既存顧客は中高年層が中心ですよ。A: だからこそ、新たな市場を開拓する必要があるのです。B: なるほど、確かにその視点は重要ですね。",
        hint: "A: Mengenai strategi pemasaran produk baru, saya pikir kita harus fokus pada kelompok usia muda. B: Tapi pelanggan utama kami adalah kelompok usia paruh baya dan lanjut usia. A: Justru karena itu kita perlu mengembangkan pasar baru. B: Saya mengerti, sudut pandang itu memang penting.",
        choices: [
          "若年層をターゲットにすべきだ",
          "既存顧客を重視すべきだ",
          "新市場の開拓は不要だ",
          "マーケティング戦略は変更しない",
        ],
        answer: 0,
        explanation:
          "マーケティング戦略 = strategi pemasaran, ターゲット層 = kelompok target, 若年層 = kelompok usia muda, 開拓 = pengembangan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_10",
        title: "もんだい2 — Soal 5",
        jp: "A: 今期の営業成績ですが、目標達成率は85%にとどまりました。B: その要因は何だと考えますか。A: 競合他社の新製品投入が影響したことと、一部商品の在庫不足が納期に影響したことが挙げられます。B: では、来期に向けて対策を講じましょう。",
        hint: "A: Mengenai kinerja penjualan periode ini, tingkat pencapaian target hanya 85%. B: Menurut Anda apa faktor penyebabnya? A: Peluncuran produk baru dari pesaing dan kekurangan stok beberapa produk yang mempengaruhi jadwal pengiriman. B: Kalau begitu, mari kita ambil langkah untuk periode depan.",
        choices: [
          "目標達成率は100%だった",
          "競合の新製品が影響した",
          "在庫不足は問題にならなかった",
          "来期の対策は不要だ",
        ],
        answer: 1,
        explanation:
          "営業成績 = kinerja penjualan, 目標達成率 = tingkat pencapaian target, 競合他社 = pesaing, 在庫不足 = kekurangan stok",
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
        hint: "Akhir-akhir ini, sebagai bagian dari reformasi cara kerja, penerapan telework berkembang pesat. Di satu sisi, ini mengurangi waktu perjalanan dan memungkinkan cara kerja fleksibel, namun di sisi lain muncul masalah baru seperti berkurangnya komunikasi dan kelelahan akibat rapat online. Perusahaan perlu mengatasi masalah ini sambil menyeimbangkan peningkatan produktivitas dan kesejahteraan karyawan.",
        choices: [
          "テレワークの問題点はない",
          "テレワークにはメリットとデメリットがある",
          "テレワークは生産性を低下させるだけだ",
          "企業はテレワークを廃止すべきだ",
        ],
        answer: 1,
        explanation:
          "働き方改革 = reformasi cara kerja, 希薄化 = berkurang, ウェルビーイング = kesejahteraan, 両立 = menyeimbangkan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_12",
        title: "もんだい3 — Soal 2",
        jp: "持続可能な社会の実現に向けて、再生可能エネルギーへの転換が世界的に進められている。特に、太陽光発電と風力発電は、コスト競争力が向上したことから、導入が加速している。しかし、天候に左右されるという不安定性が課題であり、蓄電技術の開発と電力網の整備が急務となっている。",
        hint: "Menuju terwujudnya masyarakat berkelanjutan, transisi ke energi terbarukan sedang berlangsung secara global. Terutama, pembangkit listrik tenaga surya dan angin, karena daya saing biaya meningkat, implementasinya semakin cepat. Namun, ketidakstabilan yang tergantung cuaca adalah tantangan, dan pengembangan teknologi penyimpanan listrik serta pembangunan jaringan listrik menjadi mendesak.",
        choices: [
          "再生可能エネルギーへの転換が進んでいる",
          "太陽光発電のコスト競争力は低い",
          "天候に左右される問題はない",
          "蓄電技術の開発は不要だ",
        ],
        answer: 0,
        explanation:
          "持続可能な社会 = masyarakat berkelanjutan, 再生可能エネルギー = energi terbarukan, 導入 = implementasi, 不安定性 = ketidakstabilan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_13",
        title: "もんだい3 — Soal 3",
        jp: "日本の教育現場では、IT化の遅れが指摘されている。一方で、GIGAスクール構想により、児童生徒一人一台の端末配布が進められている。しかし、端末を活用した授業の質や教員のスキル向上が不十分であるとの声もあり、ハード面とソフト面の両方での対応が求められている。",
        hint: "Di bidang pendidikan Jepang, keterlambatan IT ditunjukkan. Di sisi lain, melalui program GIGA School, distribusi perangkat satu untuk setiap siswa sedang berlangsung. Namun, ada juga suara bahwa kualitas pembelajaran menggunakan perangkat dan peningkatan keterampilan guru tidak mencukupi, sehingga diperlukan respons baik dari sisi perangkat keras maupun lunak.",
        choices: [
          "教育のIT化は十分に進んでいる",
          "GIGAスクール構想で端末配布が進められている",
          "教員のスキルは十分だ",
          "ハード面の対応だけで十分だ",
        ],
        answer: 1,
        explanation:
          "GIGAスクール構想 = program GIGA School, 端末 = perangkat, 配布 = distribusi, ハード面 = sisi perangkat keras",
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n2_14",
        title: "もんだい3 — Soal 4",
        jp: "少子高齢化が進む日本では、医療費の増大が財政を圧迫している。この問題に対処するため、予防医療の推進や在宅医療の拡充が検討されている。特に、高齢者の生活の質を維持しながら、医療費の削減を両立させる仕組みづくりが重要な課題となっている。",
        hint: "Di Jepang yang mengalami penuaan populasi dan penurunan kelahiran, peningkatan biaya medis menekan keuangan negara. Untuk mengatasi masalah ini, promosi pengobatan preventif dan perluasan perawatan di rumah sedang dipertimbangkan. Terutama, membangun mekanisme yang menyeimbangkan pengurangan biaya medis sambil mempertahankan kualitas hidup lansia menjadi isu penting.",
        choices: [
          "医療費の削減は課題ではない",
          "予防医療と在宅医療の拡充が検討されている",
          "高齢者の生活の質は考慮されていない",
          "医療費の増大は財政に影響しない",
        ],
        answer: 1,
        explanation:
          "医療費 = biaya medis, 財政 = keuangan negara, 予防医療 = pengobatan preventif, 在宅医療 = perawatan di rumah",
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n2_15",
        title: "もんだい3 — Soal 5",
        jp: "近年、AI技術の発展が目覚ましく、様々な産業で活用が進んでいる。特に、製造業における生産ラインの自動化や、医療分野での診断支援システムの導入が進んでいる。しかし、AIの判断の透明性や倫理的問題への対応が不十分であり、法整備や倫理ガイドラインの策定が急務である。",
        hint: "Akhir-akhir ini, perkembangan teknologi AI sangat pesat dan pemanfaatannya berkembang di berbagai industri. Terutama, otomatisasi jalur produksi di manufaktur dan pengenalan sistem pendukung diagnosis di bidang medis semakin maju. Namun, transparansi keputusan AI dan penanganan masalah etika tidak mencukupi, sehingga pengembangan hukum dan pedoman etika menjadi mendesak.",
        choices: [
          "AI技術の活用は限られている",
          "AIの倫理的問題への対応が急務だ",
          "AIの判断は常に正しい",
          "法整備は既に完了している",
        ],
        answer: 1,
        explanation:
          "AI技術 = teknologi AI, 透明性 = transparansi, 倫理的問題 = masalah etika, 法整備 = pengembangan hukum",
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
        hint: "Mohon maaf, kami akan sangat terbantu jika Anda dapat memberikan beberapa tanggal yang cocok. Setelah penyesuaian, kami akan menghubungi Anda lagi.",
        choices: [
          "日程の調整を依頼している",
          "日程を決定している",
          "日程をキャンセルしている",
          "日程の確認は不要だと伝えている",
        ],
        answer: 0,
        explanation:
          "恐れ入ります = mohon maaf, ご都合 = jadwal, ご提示 = memberikan, 調整 = penyesuaian",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_17",
        title: "もんだい4 — Soal 2",
        jp: "このたびのご注文に関して、一部商品に在庫切れが発生しております。大変申し訳ございませんが、代替品をご提案させていただくか、入荷までお待ちいただくかの選択をお願いいたします。",
        hint: "Mengenai pesanan Anda kali ini, beberapa produk kehabisan stok. Maaf sekali, kami mohon Anda memilih antara kami menawarkan produk pengganti atau menunggu sampai stok tiba.",
        choices: [
          "在庫切れの商品はない",
          "代替品の提案か入荷待ちを選ぶよう依頼している",
          "注文をキャンセルするよう伝えている",
          "全商品が在庫切れだ",
        ],
        answer: 1,
        explanation:
          "ご注文 = pesanan, 在庫切れ = kehabisan stok, 代替品 = produk pengganti, 入荷 = barang tiba",
        category: "belanja",
        difficulty: 5,
      },
      {
        id: "n2_18",
        title: "もんだい4 — Soal 3",
        jp: "誠に申し訳ございませんが、システム障害のため、本日の営業を一時中断させていただいております。復旧次第、改めてご連絡申し上げますので、何卒ご了承くださいますようお願い申し上げます。",
        hint: "Maaf sekali, karena gangguan sistem, operasi hari ini kami tunda sementara. Kami akan menghubungi Anda lagi setelah pemulihan, mohon pengertian Anda.",
        choices: [
          "システム障害で営業を中断している",
          "営業は通常通り行っている",
          "システム障害は発生していない",
          "復旧の見込みはない",
        ],
        answer: 0,
        explanation:
          "システム障害 = gangguan sistem, 営業 = operasi, 中断 = penundaan, 復旧 = pemulihan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_19",
        title: "もんだい4 — Soal 4",
        jp: "本件につきましては、関係各所と協議の上、来週までに結論をまとめ、ご報告させていただく所存でございます。",
        hint: "Mengenai hal ini, setelah berunding dengan berbagai pihak terkait, kami berencana menyimpulkan dan melaporkan hasilnya minggu depan.",
        choices: [
          "結論をすぐに報告する",
          "関係各所と協議してから結論を報告する",
          "結論を報告しない",
          "協議は不要だ",
        ],
        answer: 1,
        explanation:
          "本件 = hal ini, 協議 = perundingan, 結論 = kesimpulan, 所存 = berniat",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_20",
        title: "もんだい4 — Soal 5",
        jp: "何卒、ご高覧の上、忌憚のないご意見を賜りますようお願い申し上げます。今後の改善に役立ててまいります。",
        hint: "Kami mohon Anda meluangkan waktu untuk melihat dan memberikan pendapat yang jujur. Ini akan berguna untuk perbaikan ke depan.",
        choices: [
          "意見を求めることを伝えている",
          "意見は不要だと伝えている",
          "改善の必要はないと伝えている",
          "高覧を断っている",
        ],
        answer: 0,
        explanation:
          "ご高覧 = melihat/membaca (hormat), 忌憚のない = jujur, 賜ります = mohon diberikan, 改善 = perbaikan",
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
        hint: "Dokumen ini harus ditandatangani sendiri oleh kepala setiap departemen dan diserahkan ke bagian umum akhir bulan ini. Saat menyerahkan, perlu menyiapkan file elektronik dan salinan kertas.",
        choices: [
          "責任者の署名が必要で、期限は今月末だ",
          "署名は不要だ",
          "電子ファイルのみ提出すれば良い",
          "提出期限は来月だ",
        ],
        answer: 0,
        explanation:
          "自署 = tanda tangan sendiri, 総務部 = bagian umum, 提出期限 = batas waktu penyerahan, 紙媒体 = salinan kertas",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_22",
        title: "もんだい5 — Soal 2",
        jp: "メンテナンス作業のため、明日の午前0時から午前6時までの間、システムがご利用いただけません。あらかじめご了承の上、必要なデータのバックアップをお取りいただきますようお願い申し上げます。",
        hint: "Karena pekerjaan pemeliharaan, sistem tidak dapat digunakan dari jam 12 malam sampai jam 6 pagi besok. Mohon pengertian dan lakukan backup data yang diperlukan.",
        choices: [
          "午前0時から6時までシステムが利用できる",
          "午前0時から6時までシステムが利用できない",
          "メンテナンスは不要だ",
          "データのバックアップは不要だ",
        ],
        answer: 1,
        explanation:
          "メンテナンス = pemeliharaan, ご利用いただけません = tidak dapat digunakan, バックアップ = backup",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_23",
        title: "もんだい5 — Soal 3",
        jp: "本製品をご使用の際は、添付の取扱説明書をよくお読みいただき、安全上の注意事項を必ず守ってご使用ください。万一、異常が発生した場合は、直ちにご使用を中止し、カスタマーサポートまでご連絡ください。",
        hint: "Saat menggunakan produk ini, bacalah buku petunjuk terlampir dengan seksama dan patuhi peringatan keselamatan. Jika terjadi gangguan, segera hentikan penggunaan dan hubungi layanan pelanggan.",
        choices: [
          "取扱説明書を読まずに使用しても良い",
          "安全上の注意事項を守る必要がある",
          "異常が発生しても使用を続ける",
          "カスタマーサポートに連絡する必要はない",
        ],
        answer: 1,
        explanation:
          "取扱説明書 = buku petunjuk, 安全上の注意事項 = peringatan keselamatan, 万一 = jika terjadi, カスタマーサポート = layanan pelanggan",
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n2_24",
        title: "もんだい5 — Soal 4",
        jp: "この研修に参加される方は、事前にeラーニングシステムにて基礎知識の学習を完了しておいてください。研修当日は、学習内容を確認した上で、実践的な演習を行います。",
        hint: "Peserta pelatihan ini, harap selesaikan pembelajaran pengetahuan dasar melalui sistem e-learning sebelumnya. Pada hari pelatihan, setelah memeriksa materi, akan dilakukan latihan praktis.",
        choices: [
          "事前学習が必要だ",
          "事前学習は不要だ",
          "研修当日は講義のみ行う",
          "eラーニングシステムは使わない",
        ],
        answer: 0,
        explanation:
          "事前に = sebelumnya, eラーニング = e-learning, 基礎知識 = pengetahuan dasar, 演習 = latihan praktis",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n2_25",
        title: "もんだい5 — Soal 5",
        jp: "このエレベーターは、11時から15時まで運休です。なお、運休時間中は、隣のビルにある非常用階段をご利用ください。ご不便をおかけしますが、ご理解のほどよろしくお願いいたします。",
        hint: "Elevator ini tidak beroperasi dari jam 11 sampai 15. Selama waktu itu, gunakan tangga darurat di gedung sebelah. Mohon maaf atas ketidaknyamanannya dan terima kasih atas pengertiannya.",
        choices: [
          "11時から15時までエレベーターが使える",
          "11時から15時までエレベーターが使えない",
          "運休時間中は階段を使う必要がない",
          "隣のビルに行く必要はない",
        ],
        answer: 1,
        explanation:
          "運休 = tidak beroperasi, 非常用階段 = tangga darurat, ご不便をおかけします = maaf atas ketidaknyamanan",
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
        hint: "Pemerintah sedang mempertimbangkan perluasan sistem cuti mengasuh anak sebagai kebijakan mengatasi penurunan kelahiran.",
        choices: [
          "少子化対策として、育児休業制度が拡充された",
          "少子化対策について、育児休業制度の拡充が検討されている",
          "少子化が進んでいるため、育児休業制度が廃止された",
          "育児休業制度は、すでに十分に整っている",
        ],
        answer: 1,
        explanation:
          "検討している = sedang mempertimbangkan, 拡充 = perluasan, 少子化 = penurunan kelahiran",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_2",
        title: "もんだい1 — Soal 2",
        jp: "当社は、来年度より、従業員の働き方改革を推進するために、フレックスタイム制度を導入する予定である。",
        hint: "Perusahaan kami berencana memperkenalkan sistem jam kerja fleksibel mulai tahun depan untuk mendorong reformasi cara kerja karyawan.",
        choices: [
          "来年度からフレックスタイム制度が導入される",
          "今年度から働き方改革が始まる",
          "従業員の働き方改革は中止になった",
          "フレックスタイム制度は既に導入されている",
        ],
        answer: 0,
        explanation:
          "来年度より = mulai tahun depan, 導入する予定 = berencana memperkenalkan, 推進 = mendorong",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_3",
        title: "もんだい1 — Soal 3",
        jp: "最近の調査によると、若者の投票率が前回の選挙と比較して、約5パーセントポイント上昇したことが明らかになった。",
        hint: "Berdasarkan survei terbaru, tingkat partisipasi pemilih pemuda meningkat sekitar 5 poin persentase dibandingkan pemilu sebelumnya.",
        choices: [
          "若者の投票率は前回より約5%減少した",
          "若者の投票率は前回より約5%上昇した",
          "若者の投票率は前回と変わらなかった",
          "若者の投票率については調査されていない",
        ],
        answer: 1,
        explanation:
          "投票率 = tingkat partisipasi pemilih, 上昇 = meningkat, 約5% = sekitar 5%",
        category: "transportasi",
        difficulty: 5,
      },
      {
        id: "n1_4",
        title: "もんだい1 — Soal 4",
        jp: "世界的なインフレーションの影響により、原材料費が高騰している。このままコストが上昇し続ければ、製品価格の見直しを余儀なくされるだろう。",
        hint: "Akibat inflasi global, biaya bahan baku melonjak. Jika biaya terus meningkat, akan terpaksa meninjau ulang harga produk.",
        choices: [
          "原材料費の高騰により、製品価格を据え置く",
          "インフレーションの影響で、製品価格の見直しを検討する",
          "原材料費が下がったため、製品価格を引き下げる",
          "コスト上昇は製品価格に影響しない",
        ],
        answer: 1,
        explanation:
          "インフレーション = inflasi, 高騰 = melonjak, 余儀なくされる = terpaksa",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_5",
        title: "もんだい1 — Soal 5",
        jp: "今月から施行された新しい法律では、企業は従業員の残業時間を月45時間以内に制限することが義務付けられている。",
        hint: "Dalam undang-undang baru yang mulai berlaku bulan ini, perusahaan diwajibkan membatasi jam lembur karyawan hingga 45 jam per bulan.",
        choices: [
          "残業時間は月45時間までに制限されている",
          "残業時間に制限はない",
          "残業時間は月60時間まで可能だ",
          "新しい法律はまだ施行されていない",
        ],
        answer: 0,
        explanation:
          "施行された = mulai berlaku, 義務付けられている = diwajibkan, 制限 = membatasi",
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
        hint: "Mengenai kemajuan proyek tersebut, kami berencana melakukan laporan tengah pada hari Senin depan. Namun, saat ini ada sedikit keterlambatan dalam pelaksanaan anggaran, sehingga diperlukan kehati-hatian dalam pembuatan laporan.",
        choices: [
          "プロジェクトは予定通り進んでいる",
          "中間報告は来週の月曜日に行う",
          "予算の執行状況に問題はない",
          "報告書の作成は急ぐ必要がある",
        ],
        answer: 1,
        explanation:
          "進捗状況 = kemajuan, 中間報告 = laporan tengah, 慎重を期す = hati-hati",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_7",
        title: "もんだい2 — Soal 2",
        jp: "このたび、長年にわたり当社にご貢献いただいた山田部長が、来月末をもって退職されることになりました。つきましては、今月25日に送別会を開催いたしますので、ぜひご参加ください。",
        hint: "Kali ini, Bapak Yamada yang telah berkontribusi lama di perusahaan kami akan pensiun akhir bulan depan. Oleh karena itu, akan diadakan acara perpisahan pada tanggal 25 bulan ini, mohon hadir.",
        choices: [
          "山田部長は来月から異動する",
          "山田部長の送別会は今月25日だ",
          "山田部長は今月末で退職する",
          "送別会は来月開催される",
        ],
        answer: 1,
        explanation:
          "退職 = pensiun, 送別会 = acara perpisahan, 開催 = diadakan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_8",
        title: "もんだい2 — Soal 3",
        jp: "気象庁の発表によると、明日から明後日にかけて、関東地方では非常に激しい雨が予想されており、河川の増水や土砂災害に警戒が必要です。",
        hint: "Menurut pengumuman BMKG, dari besok sampai lusa, diperkirakan hujan sangat deras di wilayah Kanto, dan kewaspadaan diperlukan terhadap banjir sungai dan bencana tanah longsor.",
        choices: [
          "明日から明後日にかけて雨が予想される",
          "関東地方では雪が降る",
          "河川の増水の心配はない",
          "土砂災害の危険性は低い",
        ],
        answer: 0,
        explanation:
          "気象庁 = BMKG, 激しい雨 = hujan deras, 警戒 = kewaspadaan",
        category: "transportasi",
        difficulty: 5,
      },
      {
        id: "n1_9",
        title: "もんだい2 — Soal 4",
        jp: "今期の売上高は、前期比で約3%増加いたしました。これは、主力商品の販売促進キャンペーンが功を奏したことによるものと考えられます。",
        hint: "Pendapatan periode ini meningkat sekitar 3% dibandingkan periode sebelumnya. Ini dianggap karena kampanye promosi produk utama berhasil.",
        choices: [
          "売上高は前期より減少した",
          "売上高は前期より約3%増加した",
          "主力商品の販売は不振だった",
          "キャンペーンは失敗した",
        ],
        answer: 1,
        explanation:
          "売上高 = pendapatan, 前期比 = dibandingkan periode sebelumnya, 功を奏した = berhasil",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_10",
        title: "もんだい2 — Soal 5",
        jp: "今回の学会では、AI技術の倫理的課題についてのパネルディスカッションが開催され、多くの研究者が参加して活発な議論が交わされた。",
        hint: "Pada konferensi kali ini, diadakan diskusi panel tentang isu etika teknologi AI, dan banyak peneliti berpartisipasi dalam diskusi yang aktif.",
        choices: [
          "AI技術の応用について議論された",
          "AI技術の倫理的課題について議論された",
          "AI技術の開発が中止された",
          "研究者はほとんど参加しなかった",
        ],
        answer: 1,
        explanation:
          "倫理的課題 = isu etika, パネルディスカッション = diskusi panel, 活発な議論 = diskusi aktif",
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
        hint: "Penelitian terbaru menunjukkan bahwa tidur yang cukup memainkan peran penting dalam pembentukan memori. Selain itu, kurang tidur juga dapat menyebabkan stres, sehingga untuk meningkatkan kualitas hidup, memastikan tidur yang berkualitas sangat penting.",
        choices: [
          "睡眠は記憶の定着に関係ない",
          "睡眠不足はストレスを軽減する",
          "質の良い睡眠は生活の質に影響する",
          "研究結果は信頼できない",
        ],
        answer: 2,
        explanation:
          "記憶の定着 = pembentukan memori, 睡眠不足 = kurang tidur, 不可欠 = penting",
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n1_12",
        title: "もんだい3 — Soal 2",
        jp: "今後の経済見通しについて、専門家の間では意見が分かれている。一部の専門家は、景気の回復が予想される一方で、他の専門家は、インフレーションの進行が経済成長の足かせとなる可能性を指摘している。",
        hint: "Mengenai prospek ekonomi ke depan, pendapat para ahli terbagi. Beberapa ahli memperkirakan pemulihan ekonomi, sementara ahli lain menunjukkan bahwa inflasi dapat menjadi penghambat pertumbuhan ekonomi.",
        choices: [
          "専門家の意見は一致している",
          "景気の回復は確実だ",
          "専門家の間で意見が分かれている",
          "インフレーションは経済成長にプラスだ",
        ],
        answer: 2,
        explanation:
          "意見が分かれている = pendapat terbagi, 景気の回復 = pemulihan ekonomi, 足かせ = penghambat",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_13",
        title: "もんだい3 — Soal 3",
        jp: "この都市では、人口の高齢化に伴い、医療サービスの需要が増加している。しかしながら、医療従事者の不足が深刻化しており、地域全体での対策が急務となっている。",
        hint: "Di kota ini, permintaan layanan kesehatan meningkat seiring dengan penuaan populasi. Namun, kekurangan tenaga medis semakin parah, dan tindakan di seluruh wilayah menjadi mendesak.",
        choices: [
          "人口の高齢化で医療需要が減った",
          "医療従事者が十分にいる",
          "地域全体で対策が必要だ",
          "医療サービスの需要は安定している",
        ],
        answer: 2,
        explanation:
          "高齢化 = penuaan, 医療従事者 = tenaga medis, 急務 = mendesak",
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n1_14",
        title: "もんだい3 — Soal 4",
        jp: "近年、企業の社会的責任（CSR）の重要性が高まっている。特に環境問題への取り組みや、地域社会への貢献が消費者からの評価に大きく影響するようになった。",
        hint: "Akhir-akhir ini, pentingnya tanggung jawab sosial perusahaan (CSR) meningkat. Terutama upaya terhadap isu lingkungan dan kontribusi kepada masyarakat lokal sangat mempengaruhi penilaian dari konsumen.",
        choices: [
          "CSRの重要性が低下している",
          "環境問題への取り組みは評価されない",
          "CSR活動は消費者評価に影響する",
          "地域社会への貢献は不要だ",
        ],
        answer: 2,
        explanation:
          "CSR = tanggung jawab sosial perusahaan, 評価 = penilaian, 消費者 = konsumen",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_15",
        title: "もんだい3 — Soal 5",
        jp: "新たな技術革新が産業界に大きな変革をもたらしている。特にAIとIoTの融合は、製造業の生産性向上に貢献するだけでなく、新たなビジネスモデルの創出にもつながっている。",
        hint: "Inovasi teknologi baru membawa perubahan besar di dunia industri. Khususnya, integrasi AI dan IoT tidak hanya berkontribusi pada peningkatan produktivitas manufaktur tetapi juga mengarah pada penciptaan model bisnis baru.",
        choices: [
          "技術革新は産業界に変化をもたらさない",
          "AIとIoTの融合は生産性向上に貢献する",
          "新たなビジネスモデルは生まれていない",
          "製造業の生産性は低下している",
        ],
        answer: 1,
        explanation:
          "技術革新 = inovasi teknologi, 変革 = perubahan, 融合 = integrasi",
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
        hint: "Mohon maaf, setelah mengisi dokumen ini, bisa dibawa ke resepsionis?",
        choices: [
          "書類を記入して持って行くよう頼んでいる",
          "書類を捨てるよう指示している",
          "書類をコピーするよう頼んでいる",
          "書類を郵送するよう指示している",
        ],
        answer: 0,
        explanation:
          "恐れ入ります = mohon maaf, ご記入 = mengisi, お持ちいただけます = bisa membawa",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_17",
        title: "もんだい4 — Soal 2",
        jp: "誠に申し訳ございませんが、ご依頼いただいた商品は在庫切れとなっておりまして、入荷までに少々お時間をいただくことになりそうです。",
        hint: "Maaf sekali, barang yang Anda pesan sedang kehabisan stok, dan sepertinya akan memakan waktu sedikit sampai barang tiba.",
        choices: [
          "商品が在庫切れであることを伝えている",
          "商品がすぐに届くことを伝えている",
          "商品の価格が上がったことを伝えている",
          "商品が廃盤になったことを伝えている",
        ],
        answer: 0,
        explanation:
          "申し訳ございません = maaf, 在庫切れ = kehabisan stok, 入荷 = barang tiba",
        category: "belanja",
        difficulty: 5,
      },
      {
        id: "n1_18",
        title: "もんだい4 — Soal 3",
        jp: "差し支えなければ、ご都合のよろしい日程をお知らせいただけますと幸いです。",
        hint: "Jika tidak keberatan, kami akan sangat terbantu jika Anda memberi tahu kami jadwal yang cocok.",
        choices: [
          "都合の良い日程を尋ねている",
          "日程を変更するよう依頼している",
          "日程をキャンセルするよう伝えている",
          "日程を確認する必要はないと伝えている",
        ],
        answer: 0,
        explanation:
          "差し支えなければ = jika tidak keberatan, ご都合 = jadwal, 幸いです = akan terbantu",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_19",
        title: "もんだい4 — Soal 4",
        jp: "本件につきましては、慎重に検討を重ねた上で、最終的な結論を来週までにご報告いたします。",
        hint: "Mengenai hal ini, setelah mempertimbangkan dengan hati-hati, kami akan melaporkan kesimpulan akhir minggu depan.",
        choices: [
          "結論をすぐに報告する",
          "慎重に検討してから結論を報告する",
          "結論を出さない",
          "結論を延期する",
        ],
        answer: 1,
        explanation:
          "検討を重ねた = mempertimbangkan, 最終的な結論 = kesimpulan akhir, ご報告 = melaporkan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_20",
        title: "もんだい4 — Soal 5",
        jp: "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
        hint: "Kami mohon dukungan Anda yang terus-menerus di masa depan.",
        choices: [
          "今後の支援を求めている",
          "商品の値上げを伝えている",
          "サービスを終了することを伝えている",
          "会社を閉鎖することを伝えている",
        ],
        answer: 0,
        explanation:
          "変わらぬ = tidak berubah, ご愛顧 = dukungan pelanggan, 賜ります = mohon diberikan",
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
        hint: "Mohon baca petunjuk ini dengan baik, dan jika ada yang kurang jelas, jangan ragu untuk menghubungi petugas yang bertanggung jawab.",
        choices: [
          "注意書きを読んでから問い合わせるよう指示している",
          "注意書きを読む必要はないと伝えている",
          "担当者に連絡する必要はないと伝えている",
          "問い合わせを禁止している",
        ],
        answer: 0,
        explanation:
          "注意書き = petunjuk, ご不明な点 = hal yang kurang jelas, 遠慮なく = jangan ragu",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_22",
        title: "もんだい5 — Soal 2",
        jp: "送信前に、必ずファイルの内容をご確認の上、添付ファイルが正しく添付されているかもご確認ください。",
        hint: "Sebelum mengirim, pastikan untuk memeriksa isi file dan juga memastikan file terlampir dengan benar.",
        choices: [
          "ファイルの確認と添付の確認を指示している",
          "ファイルを確認せずに送信するよう指示している",
          "添付ファイルは確認不要と指示している",
          "送信前に何も確認する必要はない",
        ],
        answer: 0,
        explanation:
          "送信前に = sebelum mengirim, ご確認 = periksa, 添付ファイル = file terlampir",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_23",
        title: "もんだい5 — Soal 3",
        jp: "この書類は、各部署の責任者が自署の上、総務部まで提出してください。なお、提出期限は今月の末日までとなっております。",
        hint: "Dokumen ini harus ditandatangani oleh kepala masing-masing departemen dan diserahkan ke bagian umum. Batas waktu penyerahan adalah akhir bulan ini.",
        choices: [
          "責任者の署名が必要で、期限は今月末だ",
          "署名は不要で、期限は来月だ",
          "責任者以外の署名でも良い",
          "提出期限は特にない",
        ],
        answer: 0,
        explanation:
          "自署 = tanda tangan sendiri, 総務部 = bagian umum, 提出期限 = batas waktu penyerahan",
        category: "kerja",
        difficulty: 5,
      },
      {
        id: "n1_24",
        title: "もんだい5 — Soal 4",
        jp: "本製品をご使用になる前に、必ず安全上の注意事項をよくお読みになり、正しい使用方法を守ってご使用ください。",
        hint: "Sebelum menggunakan produk ini, pastikan untuk membaca petunjuk keselamatan dengan baik dan ikuti cara penggunaan yang benar.",
        choices: [
          "安全上の注意事項を読んでから使用するよう指示している",
          "注意事項を読まずに使用しても良い",
          "使用方法は自由で良い",
          "安全確認は不要だ",
        ],
        answer: 0,
        explanation:
          "安全上の注意事項 = petunjuk keselamatan, お読みになり = baca, 正しい使用方法 = cara penggunaan yang benar",
        category: "sekolah",
        difficulty: 5,
      },
      {
        id: "n1_25",
        title: "もんだい5 — Soal 5",
        jp: "このたびのシステム更新に伴い、一時的にサービスがご利用いただけない時間帯がございます。ご迷惑をおかけいたしますが、何卒ご了承くださいますようお願い申し上げます。",
        hint: "Sehubungan dengan pembaruan sistem kali ini, ada waktu dimana layanan tidak dapat digunakan. Kami mohon maaf atas ketidaknyamanannya dan memohon pengertian Anda.",
        choices: [
          "システム更新で一時的にサービス停止があることを伝えている",
          "システム更新は行われない",
          "サービスは停止しない",
          "システム更新は完了している",
        ],
        answer: 0,
        explanation:
          "システム更新 = pembaruan sistem, 一時的に = sementara, ご了承ください = mohon pengertian",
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

  // Cari suara Jepang terbaik, dengan fallback bertahap
  function getJapaneseVoice(preferFemale) {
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
    synth.cancel();
    currentUtterance = null;
  }

  function speak(text, options = {}) {
    stop();
    if (!synth) {
      console.warn("Web Speech API tidak didukung di browser ini.");
      options.onEnd && options.onEnd();
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = options.rate ?? 0.9;

    // Pitch sebagai pembeda gender yang reliable di semua browser:
    // Pria  → pitch rendah (0.7)
    // Wanita → pitch normal-tinggi (1.2)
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
    document.getElementById("vocab-tabs").innerHTML =
      `<div style="color:var(--muted);padding:1rem;">Belum ada kosakata untuk level ${state.vocabLevel}</div>`;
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
           onclick="selectVocabCat('${cat}',this)">${vocabCatLabel(cat, state.vocabLevel)}</button>`,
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
  document.getElementById("vocab-cat-desc").textContent = data.desc;
  document.getElementById("vocab-list").innerHTML = data.items
    .map(
      (item, i) => `
    <div class="vocab-card" id="vocab-card-${i}">
      <div class="vocab-jp">${item.jp}</div>
      <div class="vocab-info">
        <div class="vocab-meaning">${item.meaning}</div>
        <div class="vocab-romaji">${item.romaji}</div>
      </div>
      <button class="vocab-play-btn" id="vplay-${i}" onclick="playVocab(${i})" aria-label="Putar audio ${item.jp}">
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
    document.getElementById("conv-tabs").innerHTML =
      `<div style="color:var(--muted);padding:1rem;">Belum ada percakapan untuk level ${state.convLevel}</div>`;
    document.getElementById("conv-player").innerHTML = `
      <div style="text-align:center;padding:2rem;color:var(--muted);">
        <div style="font-size:2rem;margin-bottom:0.5rem;">💬</div>
        <div>Percakapan level ${state.convLevel} belum tersedia.<br>Coba level lain.</div>
      </div>`;
    return;
  }

  // Kumpulkan kategori unik untuk level ini
  const cats = [...new Set(byLevel.map((c) => c.cat).filter(Boolean))];

  // Pastikan convCat valid
  if (!cats.includes(state.convCat)) {
    state.convCat = cats[0];
  }

  // Render selector kategori
  const catSelector = document.getElementById("conv-cat-selector");
  if (catSelector) {
    catSelector.innerHTML = cats
      .map(
        (cat) =>
          `<button class="cat-chip ${cat === state.convCat ? "active" : ""}"
             onclick="selectConvCat('${cat}',this)">${cat}</button>`,
      )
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
    (c) => c.level === state.convLevel && c.cat === state.convCat,
  );

  if (filtered.length === 0) {
    tabs.innerHTML = `<div style="color:var(--muted);padding:0.5rem;">Belum ada percakapan untuk kategori ini.</div>`;
    document.getElementById("conv-player").innerHTML = "";
    return;
  }

  tabs.innerHTML = filtered
    .map(
      (c, i) =>
        `<button class="cat-chip ${i === 0 ? "active" : ""}" onclick="selectConv(${i},this)">${c.title}</button>`,
    )
    .join("");

  const firstIdx = CONV_DATA.indexOf(filtered[0]);
  renderConvPlayer(firstIdx);
}

function selectConv(i, el) {
  const filtered = CONV_DATA.filter(
    (c) => c.level === state.convLevel && c.cat === state.convCat,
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
    player.innerHTML = `<div style="color:var(--muted);padding:1rem;">Data percakapan tidak ditemukan.</div>`;
    return;
  }

  // Tangani baris kosong
  const lines = conv.lines || [];
  const dialogHTML =
    lines.length === 0
      ? `<div style="color:var(--muted);padding:1rem;text-align:center;">
           Dialog belum tersedia untuk percakapan ini.
         </div>`
      : lines
          .map(
            (l, li) => `
          <div class="dialog-line" id="dline-${i}-${li}" onclick="playDialogLine(${i},${li})">
            <span class="dialog-speaker ${l.speaker === "A" ? "speaker-a" : "speaker-b"}">${l.speaker}</span>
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
              `<div class="translation-line"><strong>${l.speaker}:</strong> ${l.id || ""}</div>`,
          )
          .join("");

  player.innerHTML = `
    <div class="conv-card">
      <div class="conv-header" onclick="toggleConvBody(this)">
        <div>
          <div class="conv-title">${conv.title}</div>
          <div class="conv-badge">${conv.badge || conv.level || ""}</div>
        </div>
        <span style="color:var(--muted);font-size:1.2rem" class="conv-toggle">▼</span>
      </div>
      <div class="conv-body">
        <div class="conv-play-all">
          <button class="play-all-btn" onclick="playAllConv(${i})" ${lines.length === 0 ? "disabled" : ""}>
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
            Putar Semua
          </button>
          <span class="play-all-label">${lines.length} baris dialog</span>
        </div>
        <div class="dialog-list">${dialogHTML}</div>
        ${
          lines.length > 0
            ? `
        <button class="show-translation-btn" onclick="toggleTranslation(this, ${i})">👁 Lihat Terjemahan</button>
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
  btn.textContent = open ? "🙈 Sembunyikan Terjemahan" : "👁 Lihat Terjemahan";
}

// ══════════════════════════════════════════════
// JLPT
// ══════════════════════════════════════════════
function renderJLPTCats(cats) {
  document.getElementById("jlpt-cats").innerHTML = cats
    .map(
      (c) =>
        `<button class="cat-chip ${c === state.jlptCat ? "active" : ""}" onclick="selectJLPTCat('${c}',this)">${c}</button>`,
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
      const opts = item.opts
        .map(
          (opt, oi) =>
            `<button class="jlpt-choice jlpt-choice-${cardIndex}"
               onclick="answerJLPT(${cardIndex},${oi},${item.ans})">${opt}</button>`,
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
        <div class="jlpt-q-text" id="jtext-${cardIndex}" style="display:none">${item.jp}</div>
        <div class="jlpt-hint" id="jhint-${cardIndex}" style="display:none">${item.hint || ""}</div>
        <div class="jlpt-question">${item.q}</div>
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
    ? ' ✅ <span style="color:var(--green);font-weight:700;">(Benar!)</span>'
    : ' ❌ <span style="color:var(--red);font-weight:700;">(Salah)</span>';

  if (!isCorrect) {
    choices[correctIndex].classList.add("correct");
    choices[correctIndex].style.borderColor = "var(--green)";
    choices[correctIndex].style.background = "rgba(6,214,160,0.15)";
    choices[correctIndex].innerHTML +=
      ' ✅ <span style="color:var(--green);font-weight:700;">(Jawaban Benar)</span>';
  }

  if (feedbackDiv) {
    feedbackDiv.style.display = "block";
    if (isCorrect) {
      feedbackDiv.style.background = "rgba(6,214,160,0.1)";
      feedbackDiv.style.border = "1px solid var(--green)";
      feedbackDiv.style.color = "var(--green)";
      feedbackDiv.innerHTML = `✅ <strong>Jawaban Benar!</strong>`;
    } else {
      feedbackDiv.style.background = "rgba(239,35,60,0.1)";
      feedbackDiv.style.border = "1px solid var(--red)";
      feedbackDiv.style.color = "var(--red)";
      feedbackDiv.innerHTML = `❌ <strong>Jawaban Salah!</strong><br>
        <span style="font-size:0.8rem;color:var(--text-light);">Jawaban benar: ${choices[correctIndex].textContent.trim()}</span>`;
    }

    // Tampilkan penjelasan jika ada
    const data = JLPT_DATA[state.jlptLevel];
    const items = data.items.filter(
      (it) =>
        state.jlptCat === data.cats[0] || it.title.startsWith(state.jlptCat),
    );
    const item = items[cardIndex];
    if (item && item.explanation) {
      feedbackDiv.innerHTML += `
        <div style="margin-top:0.5rem;padding-top:0.5rem;border-top:1px solid var(--border);font-size:0.8rem;color:var(--accent3);">
          💡 ${item.explanation}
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
  document.getElementById("jlpt-desc").textContent = data.desc;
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
      `<button class="lvl-btn ${l === state.quizLevel ? "active" : ""}" onclick="selectLevel('${l}',this)">${l}</button>`,
  ).join("");
}

function renderSetupCats() {
  document.getElementById("setup-cats").innerHTML = CATS_ALL.map(
    (c) =>
      `<button class="cat-chip ${c === state.quizCat ? "active" : ""}" onclick="selectSetupCat('${c}',this)">${c}</button>`,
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
  document.getElementById("qi-mode").textContent = "Ujian JLPT-style";
  document.getElementById("qi-audio").textContent = "Hanya 1×";
  document.getElementById("qi-help").textContent = "Tidak ada";
  const filtered = getFilteredQuestions();
  document.getElementById("qi-count").textContent = `${filtered.length} soal`;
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
  document.getElementById("setup-title").textContent = "🏆 Ujian";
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

  document.getElementById("q-cat-badge").textContent = q.cat;
  document.getElementById("q-lvl-badge").textContent = q.level;
  document.getElementById("q-counter").textContent =
    `${state.quizIndex + 1}/${total}`;
  document.getElementById("q-progress").style.width =
    `${(state.quizIndex / total) * 100}%`;
  document.getElementById("q-text").textContent = q.q;

  document.getElementById("q-audio-hint").textContent =
    "Tekan ▶ untuk mendengarkan";
  document.getElementById("q-audio-status").textContent = "";
  document.getElementById("q-wave").classList.remove("active");
  document.getElementById("q-play-btn").classList.remove("playing");
  document.getElementById("q-play-btn").innerHTML =
    `<svg id="q-play-icon" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>`;

  // Choices
  const grid = document.getElementById("q-choices");
  const labels = ["A", "B", "C", "D"];
  grid.innerHTML = q.opts
    .map(
      (opt, i) =>
        `<button class="choice-btn" data-idx="${i}">
      <span class="choice-prefix">${labels[i]}</span>${opt}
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

  document.getElementById("q-next-btn").textContent = "Soal Berikutnya →";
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
    remaining > 0 ? `Sisa ${remaining}× lagi` : `Sudah diputar ${maxPlays}×`;
  document.getElementById("q-audio-status").textContent = "Memutar audio...";
  document.getElementById("q-wave").classList.add("active");
  document.getElementById("q-play-btn").classList.add("playing");
  document.getElementById("q-play-btn").innerHTML =
    `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;

  const q = state.quizQuestions[state.quizIndex];

  TTS.speak(q.jp, {
    rate: state.audioSpeed,
    female: state.audioVoice === "Wanita",
    onEnd: () => {
      document.getElementById("q-wave").classList.remove("active");
      document.getElementById("q-play-btn").classList.remove("playing");
      document.getElementById("q-play-btn").innerHTML =
        `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>`;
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
        ? `Benar! +10 🎉 Streak Bonus +20!`
        : `Benar! +${pts} poin`;
  } else {
    state.quizWrong++;
    state.streak = 0;
    fb.className = "feedback-box show wrong-fb";
    document.getElementById("q-fb-icon").className = "feedback-icon wrong";
    document.getElementById("q-fb-icon").textContent = "✗";
    document.getElementById("q-fb-msg").textContent =
      state.selected === -1 ? "Waktu habis!" : "Kurang tepat";
  }

  document.getElementById("q-fb-detail").textContent =
    state.quizMode !== "ujian" ? q.exp : "";

  document.getElementById("q-next-btn").textContent =
    state.quizIndex + 1 >= state.quizQuestions.length
      ? "Lihat Hasil ›"
      : "Soal Berikutnya →";

  state.quizLog.push({
    q: q.q,
    jp: q.jp,
    correct,
    userAns: q.opts[state.selected] || "—",
    correctAns: q.opts[q.ans],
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
    title = "Terus Berlatih!";
  if (pct >= 90) {
    badge = "🏆";
    title = "Luar Biasa!";
  } else if (pct >= 70) {
    badge = "⭐";
    title = "Bagus Sekali!";
  } else if (pct >= 50) {
    badge = "👍";
    title = "Cukup Baik!";
  }

  document.getElementById("result-badge").textContent = badge;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-sub").textContent =
    `Skor ${pct}% • ${state.quizCorrect}/${total} benar • ${state.quizPts} poin`;

  document.getElementById("review-list").innerHTML = state.quizLog
    .map(
      (log, i) => `
    <div class="review-item ${log.correct ? "correct" : "wrong"}">
      <div class="review-dot">${log.correct ? "✓" : "✗"}</div>
      <div>
        <div class="review-q">${i + 1}. ${log.jp}</div>
        <div class="review-ans">
          Jawaban kamu: ${log.userAns} •
          Benar: <span>${log.correctAns}</span>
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
