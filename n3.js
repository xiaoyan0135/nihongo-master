/* ========================================
   JLPT N3 - Data Lengkap untuk Lulus Ujian
   ======================================== */

// ==================== KOSAKATA N3 ====================
const VOCAB_DATA = [
  // Kata Kerja N3
  {
    jp: "災害",
    reading: "さいがい",
    meaning: "Bencana",
    type: "noun",
    example: "自然災害に備える。",
    trans: "Bersiap menghadapi bencana alam.",
  },
  {
    jp: "最悪",
    reading: "さいあく",
    meaning: "Terburuk",
    type: "adj-na",
    example: "最悪の結果になった。",
    trans: "Berakhir dengan hasil terburuk.",
  },
  {
    jp: "採用",
    reading: "さいよう",
    meaning: "Perekrutan",
    type: "noun",
    example: "新入社員を採用する。",
    trans: "Merekrut karyawan baru.",
  },
  {
    jp: "逆さま",
    reading: "さかさま",
    meaning: "Terbalik",
    type: "adj-na",
    example: "本を逆さまに置く。",
    trans: "Meletakkan buku secara terbalik.",
  },
  {
    jp: "遡る",
    reading: "さかのぼる",
    meaning: "Menelusuri kembali",
    type: "verb",
    example: "歴史を遡る。",
    trans: "Menelusuri kembali sejarah.",
  },
  {
    jp: "盛ん",
    reading: "さかん",
    meaning: "Makmur / Giat",
    type: "adj-na",
    example: "貿易が盛んになる。",
    trans: "Perdagangan menjadi makin giat.",
  },
  {
    jp: "作成",
    reading: "さくせい",
    meaning: "Pembuatan",
    type: "noun",
    example: "資料を作成する。",
    trans: "Membuat dokumen.",
  },
  {
    jp: "支える",
    reading: "ささえる",
    meaning: "Menopang / Mendukung",
    type: "verb",
    example: "家族を支える。",
    trans: "Menopang keluarga.",
  },
  {
    jp: "誘う",
    reading: "さそう",
    meaning: "Mengajak",
    type: "verb",
    example: "映画に誘う。",
    trans: "Mengajak nonton film.",
  },
  {
    jp: "定める",
    reading: "さだめる",
    meaning: "Menetapkan",
    type: "verb",
    example: "規則を定める。",
    trans: "Menetapkan peraturan.",
  },
  {
    jp: "错覚",
    reading: "さっかく",
    meaning: "Ilusi / Salah persepsi",
    type: "noun",
    example: "錯覚を起こす。",
    trans: "Menimbulkan ilusi.",
  },
  {
    jp: "早速",
    reading: "さっそく",
    meaning: "Segera",
    type: "adv",
    example: "早速始めましょう。",
    trans: "Mari kita mulai segera.",
  },
  {
    jp: "さっぱり",
    reading: "さっぱり",
    meaning: "Segar / Sama sekali tidak",
    type: "adv",
    example: "さっぱり分からない。",
    trans: "Sama sekali tidak mengerti.",
  },
  {
    jp: "妨げる",
    reading: "さまたげる",
    meaning: "Menghalangi",
    type: "verb",
    example: "成長を妨げる。",
    trans: "Menghalangi pertumbuhan.",
  },
  {
    jp: "冷ます",
    reading: "さます",
    meaning: "Mendinginkan",
    type: "verb",
    example: "スープを冷ます。",
    trans: "Mendinginkan sup.",
  },
  {
    jp: "覚ます",
    reading: "さます",
    meaning: "Membangunkan",
    type: "verb",
    example: "目を覚ます。",
    trans: "Bangun dari tidur.",
  },
  {
    jp: "作用",
    reading: "さよう",
    meaning: "Efek / Kerja",
    type: "noun",
    example: "薬の作用がある。",
    trans: "Obat memiliki efek.",
  },
  {
    jp: "去る",
    reading: "さる",
    meaning: "Meninggalkan",
    type: "verb",
    example: "故郷を去る。",
    trans: "Meninggalkan kampung halaman.",
  },
  {
    jp: "騒がしい",
    reading: "さわがしい",
    meaning: "Ribut / Berisik",
    type: "adj-i",
    example: "教室が騒がしい。",
    trans: "Kelas ribut.",
  },
  {
    jp: "支持",
    reading: "しじ",
    meaning: "Dukungan",
    type: "noun",
    example: "国民の支持を得る。",
    trans: "Mendapat dukungan rakyat.",
  },
  {
    jp: "指示",
    reading: "しじ",
    meaning: "Instruksi",
    type: "noun",
    example: "指示に従う。",
    trans: "Mengikuti instruksi.",
  },
  {
    jp: "自習",
    reading: "じしゅう",
    meaning: "Belajar mandiri",
    type: "noun",
    example: "自習室で勉強する。",
    trans: "Belajar di ruang belajar mandiri.",
  },
  {
    jp: "従う",
    reading: "したがう",
    meaning: "Mematuhi",
    type: "verb",
    example: "規則に従う。",
    trans: "Mematuhi peraturan.",
  },
  {
    jp: "従って",
    reading: "したがって",
    meaning: "Oleh karena itu",
    type: "adv",
    example: "雨だ。従って延期する。",
    trans: "Hujan. Oleh karena itu ditunda.",
  },
  {
    jp: "しつこい",
    reading: "しつこい",
    meaning: "Terus-menerus mengganggu",
    type: "adj-i",
    example: "しつこく誘われる。",
    trans: "Diajak terus-menerus dengan mengganggu.",
  },
  {
    jp: "実践",
    reading: "じっせん",
    meaning: "Praktik",
    type: "noun",
    example: "理論を実践する。",
    trans: "Mempraktikkan teori.",
  },
  {
    jp: "実施",
    reading: "じっし",
    meaning: "Pelaksanaan",
    type: "noun",
    example: "調査を実施する。",
    trans: "Melaksanakan survei.",
  },
  {
    jp: "指摘",
    reading: "してき",
    meaning: "Menunjukkan / Menegur",
    type: "noun",
    example: "問題点を指摘する。",
    trans: "Menunjukkan masalah.",
  },
  {
    jp: "自動的",
    reading: "じどうてき",
    meaning: "Otomatis",
    type: "adj-na",
    example: "自動的に処理される。",
    trans: "Diproses secara otomatis.",
  },
  {
    jp: "しなやか",
    reading: "しなやか",
    meaning: "Lentur",
    type: "adj-na",
    example: "しなやかな体を作る。",
    trans: "Membentuk tubuh yang lentur.",
  },
  {
    jp: "しばしば",
    reading: "しばしば",
    meaning: "Sering",
    type: "adv",
    example: "しばしば遅刻する。",
    trans: "Sering terlambat.",
  },
  {
    jp: "縛る",
    reading: "しばる",
    meaning: "Mengikat",
    type: "verb",
    example: "ひもで縛る。",
    trans: "Mengikat dengan tali.",
  },
  {
    jp: "自慢",
    reading: "じまん",
    meaning: "Kesombongan / Bangga",
    type: "noun",
    example: "料理を自慢する。",
    trans: "Membanggakan masakannya.",
  },
  {
    jp: "しみじみ",
    reading: "しみじみ",
    meaning: "Mendalam / Terharu",
    type: "adv",
    example: "しみじみと感じる。",
    trans: "Merasakan secara mendalam.",
  },
  {
    jp: "地味",
    reading: "じみ",
    meaning: "Sederhana / Kalem",
    type: "adj-na",
    example: "地味な服を着る。",
    trans: "Memakai baju yang sederhana.",
  },
  {
    jp: "占める",
    reading: "しめる",
    meaning: "Menempati / Menduduki",
    type: "verb",
    example: "大部分を占める。",
    trans: "Menempati sebagian besar.",
  },
  {
    jp: "湿気",
    reading: "しっけ",
    meaning: "Kelembaban",
    type: "noun",
    example: "湿気が多い。",
    trans: "Kelembabannya tinggi.",
  },
  {
    jp: "若干",
    reading: "じゃっかん",
    meaning: "Sedikit / Agak",
    type: "adv",
    example: "若干の不安がある。",
    trans: "Ada sedikit kekhawatiran.",
  },
  {
    jp: "収穫",
    reading: "しゅうかく",
    meaning: "Panen",
    type: "noun",
    example: "米を収穫する。",
    trans: "Memanen padi.",
  },
  {
    jp: "重視",
    reading: "じゅうし",
    meaning: "Mementingkan",
    type: "noun",
    example: "品質を重視する。",
    trans: "Mementingkan kualitas.",
  },
  {
    jp: "従事",
    reading: "じゅうじ",
    meaning: "Bekerja di bidang",
    type: "noun",
    example: "農業に従事する。",
    trans: "Bekerja di bidang pertanian.",
  },
  {
    jp: "収集",
    reading: "しゅうしゅう",
    meaning: "Pengumpulan",
    type: "noun",
    example: "情報を収集する。",
    trans: "Mengumpulkan informasi.",
  },
  {
    jp: "修正",
    reading: "しゅうせい",
    meaning: "Koreksi / Revisi",
    type: "noun",
    example: "計画を修正する。",
    trans: "Merevisi rencana.",
  },
  {
    jp: "習得",
    reading: "しゅうとく",
    meaning: "Menguasai",
    type: "noun",
    example: "技術を習得する。",
    trans: "Menguasai teknik.",
  },
  {
    jp: "重複",
    reading: "じゅうふく",
    meaning: "Duplikasi / Tumpang tindih",
    type: "noun",
    example: "内容が重複する。",
    trans: "Isinya tumpang tindih.",
  },
  {
    jp: "主観",
    reading: "しゅかん",
    meaning: "Subjektivitas",
    type: "noun",
    example: "主観的な意見だ。",
    trans: "Ini pendapat yang subjektif.",
  },
  {
    jp: "縮小",
    reading: "しゅくしょう",
    meaning: "Pengecilan / Pengurangan",
    type: "noun",
    example: "規模を縮小する。",
    trans: "Mengurangi skala.",
  },
  {
    jp: "手段",
    reading: "しゅだん",
    meaning: "Cara / Sarana",
    type: "noun",
    example: "手段を選ばない。",
    trans: "Tidak memilih-milih cara.",
  },
  {
    jp: "主張",
    reading: "しゅちょう",
    meaning: "Klaim / Pendirian",
    type: "noun",
    example: "権利を主張する。",
    trans: "Menuntut hak.",
  },
  {
    jp: "出演",
    reading: "しゅつえん",
    meaning: "Tampil (di acara)",
    type: "noun",
    example: "番組に出演する。",
    trans: "Tampil di acara TV.",
  },
  {
    jp: "出張",
    reading: "しゅっちょう",
    meaning: "Dinas luar",
    type: "noun",
    example: "海外へ出張する。",
    trans: "Dinas luar ke luar negeri.",
  },
  {
    jp: "主要",
    reading: "しゅよう",
    meaning: "Utama",
    type: "adj-na",
    example: "主要な原因だ。",
    trans: "Ini penyebab utama.",
  },
  {
    jp: "瞬間",
    reading: "しゅんかん",
    meaning: "Sesaat / Momen",
    type: "noun",
    example: "その瞬間を捉える。",
    trans: "Menangkap momen itu.",
  },
  {
    jp: "順調",
    reading: "じゅんちょう",
    meaning: "Lancar",
    type: "adj-na",
    example: "計画が順調に進む。",
    trans: "Rencana berjalan lancar.",
  },
  {
    jp: "上昇",
    reading: "じょうしょう",
    meaning: "Kenaikan",
    type: "noun",
    example: "気温が上昇する。",
    trans: "Suhu naik.",
  },
  {
    jp: "生じる",
    reading: "しょうじる",
    meaning: "Timbul / Muncul",
    type: "verb",
    example: "問題が生じる。",
    trans: "Masalah timbul.",
  },
  {
    jp: "少々",
    reading: "しょうしょう",
    meaning: "Sedikit / Sebentar",
    type: "adv",
    example: "少々お待ちください。",
    trans: "Mohon tunggu sebentar.",
  },
  {
    jp: "承知",
    reading: "しょうち",
    meaning: "Memahami / Menyetujui",
    type: "noun",
    example: "承知しました。",
    trans: "Baik, saya mengerti.",
  },
  {
    jp: "象徴",
    reading: "しょうちょう",
    meaning: "Simbol",
    type: "noun",
    example: "平和の象徴だ。",
    trans: "Simbol perdamaian.",
  },
  {
    jp: "衝突",
    reading: "しょうとつ",
    meaning: "Tabrakan / Benturan",
    type: "noun",
    example: "車が衝突する。",
    trans: "Mobil bertabrakan.",
  },
  {
    jp: "承認",
    reading: "しょうにん",
    meaning: "Persetujuan",
    type: "noun",
    example: "計画を承認する。",
    trans: "Menyetujui rencana.",
  },
  {
    jp: "省略",
    reading: "しょうりゃく",
    meaning: "Penyingkatan",
    type: "noun",
    example: "説明を省略する。",
    trans: "Menyingkat penjelasan.",
  },
  {
    jp: "初期",
    reading: "しょき",
    meaning: "Tahap awal",
    type: "noun",
    example: "初期の段階だ。",
    trans: "Ini tahap awal.",
  },
  {
    jp: "触れる",
    reading: "ふれる",
    meaning: "Menyentuh / Menyinggung",
    type: "verb",
    example: "話題に触れる。",
    trans: "Menyinggung topik itu.",
  },
  {
    jp: "所属",
    reading: "しょぞく",
    meaning: "Keanggotaan",
    type: "noun",
    example: "部活に所属する。",
    trans: "Menjadi anggota klub.",
  },
  {
    jp: "処理",
    reading: "しょり",
    meaning: "Pemrosesan",
    type: "noun",
    example: "データを処理する。",
    trans: "Memproses data.",
  },
  {
    jp: "退く",
    reading: "しりぞく",
    meaning: "Mundur",
    type: "verb",
    example: "一歩退く。",
    trans: "Mundur selangkah.",
  },
  {
    jp: "白髪",
    reading: "しらが",
    meaning: "Rambut putih",
    type: "noun",
    example: "白髪が増えた。",
    trans: "Rambut putih bertambah banyak.",
  },
  {
    jp: "退ける",
    reading: "しりぞける",
    meaning: "Menolak / Mengusir",
    type: "verb",
    example: "提案を退ける。",
    trans: "Menolak usulan.",
  },
  {
    jp: "白状",
    reading: "はくじょう",
    meaning: "Mengaku",
    type: "noun",
    example: "罪を白状する。",
    trans: "Mengaku kesalahan.",
  },
  {
    jp: "人格",
    reading: "じんかく",
    meaning: "Kepribadian",
    type: "noun",
    example: "人格を尊重する。",
    trans: "Menghormati kepribadian orang.",
  },
  {
    jp: "深刻",
    reading: "しんこく",
    meaning: "Serius",
    type: "adj-na",
    example: "深刻な問題だ。",
    trans: "Ini masalah yang serius.",
  },
  {
    jp: "人材",
    reading: "じんざい",
    meaning: "Sumber daya manusia",
    type: "noun",
    example: "優秀な人材を集める。",
    trans: "Mengumpulkan SDM unggul.",
  },
  {
    jp: "神秘",
    reading: "しんぴ",
    meaning: "Misteri",
    type: "noun",
    example: "自然の神秘を感じる。",
    trans: "Merasakan misteri alam.",
  },
  {
    jp: "辛抱",
    reading: "しんぼう",
    meaning: "Kesabaran",
    type: "noun",
    example: "辛抱強く待つ。",
    trans: "Menunggu dengan sabar.",
  },
  {
    jp: "信頼",
    reading: "しんらい",
    meaning: "Kepercayaan",
    type: "noun",
    example: "信頼を得る。",
    trans: "Mendapatkan kepercayaan.",
  },
  {
    jp: "水準",
    reading: "すいじゅん",
    meaning: "Standar / Tingkat",
    type: "noun",
    example: "生活水準が上がる。",
    trans: "Standar hidup meningkat.",
  },
  {
    jp: "推進",
    reading: "すいしん",
    meaning: "Mendorong / Promosi",
    type: "noun",
    example: "改革を推進する。",
    trans: "Mendorong reformasi.",
  },
  {
    jp: "推測",
    reading: "すいそく",
    meaning: "Perkiraan / Dugaan",
    type: "noun",
    example: "結果を推測する。",
    trans: "Menduga hasilnya.",
  },
  {
    jp: "推理",
    reading: "すいり",
    meaning: "Deduksi / Penalaran",
    type: "noun",
    example: "犯人を推理する。",
    trans: "Menduga pelakunya.",
  },
  {
    jp: "優れる",
    reading: "すぐれる",
    meaning: "Unggul",
    type: "verb",
    example: "才能に優れる。",
    trans: "Unggul dalam bakat.",
  },
  {
    jp: "スケジュール",
    reading: "スケジュール",
    meaning: "Jadwal",
    type: "noun",
    example: "スケジュールを立てる。",
    trans: "Membuat jadwal.",
  },
  {
    jp: "スト",
    reading: "スト",
    meaning: "Mogok kerja",
    type: "noun",
    example: "ストを行う。",
    trans: "Melakukan mogok kerja.",
  },
  {
    jp: "廃れる",
    reading: "すたれる",
    meaning: "Ketinggalan zaman",
    type: "verb",
    example: "流行が廃れる。",
    trans: "Tren menjadi ketinggalan zaman.",
  },
  {
    jp: "既に",
    reading: "すでに",
    meaning: "Sudah",
    type: "adv",
    example: "既に終わった。",
    trans: "Sudah selesai.",
  },
  {
    jp: "頭痛",
    reading: "ずつう",
    meaning: "Sakit kepala",
    type: "noun",
    example: "頭痛がする。",
    trans: "Merasa sakit kepala.",
  },
  {
    jp: "図々しい",
    reading: "ずうずうしい",
    meaning: "Tidak tahu malu",
    type: "adj-i",
    example: "図々しい態度だ。",
    trans: "Sikap yang tidak tahu malu.",
  },
  {
    jp: "済ませる",
    reading: "すませる",
    meaning: "Menyelesaikan",
    type: "verb",
    example: "仕事を済ませる。",
    trans: "Menyelesaikan pekerjaan.",
  },
  {
    jp: "すり減る",
    reading: "すりへる",
    meaning: "Aus / Terkikis",
    type: "verb",
    example: "タイヤがすり減る。",
    trans: "Ban menjadi aus.",
  },
  {
    jp: "誠意",
    reading: "せいい",
    meaning: "Ketulusan",
    type: "noun",
    example: "誠意を示す。",
    trans: "Menunjukkan ketulusan.",
  },
  {
    jp: "制限",
    reading: "せいげん",
    meaning: "Pembatasan",
    type: "noun",
    example: "速度を制限する。",
    trans: "Membatasi kecepatan.",
  },
  {
    jp: "成長",
    reading: "せいちょう",
    meaning: "Pertumbuhan",
    type: "noun",
    example: "経済が成長する。",
    trans: "Ekonomi tumbuh.",
  },
  {
    jp: "整備",
    reading: "せいび",
    meaning: "Perawatan / Penataan",
    type: "noun",
    example: "道路を整備する。",
    trans: "Menata jalan.",
  },
  {
    jp: "成分",
    reading: "せいぶん",
    meaning: "Komposisi / Kandungan",
    type: "noun",
    example: "成分を確認する。",
    trans: "Memeriksa kandungan.",
  },
  {
    jp: "勢力",
    reading: "せいりょく",
    meaning: "Kekuatan / Pengaruh",
    type: "noun",
    example: "勢力を拡大する。",
    trans: "Memperluas pengaruh.",
  },
  {
    jp: "接触",
    reading: "せっしょく",
    meaning: "Kontak",
    type: "noun",
    example: "他人と接触する。",
    trans: "Berkontak dengan orang lain.",
  },
  {
    jp: "積極的",
    reading: "せっきょくてき",
    meaning: "Aktif / Proaktif",
    type: "adj-na",
    example: "積極的に参加する。",
    trans: "Berpartisipasi secara aktif.",
  },
  {
    jp: "切実",
    reading: "せつじつ",
    meaning: "Mendesak / Serius",
    type: "adj-na",
    example: "切実な願いだ。",
    trans: "Permohonan yang mendesak.",
  },
  {
    jp: "設立",
    reading: "せつりつ",
    meaning: "Pendirian (organisasi)",
    type: "noun",
    example: "会社を設立する。",
    trans: "Mendirikan perusahaan.",
  },
  {
    jp: "迫る",
    reading: "せまる",
    meaning: "Mendekat / Mendesak",
    type: "verb",
    example: "締め切りが迫る。",
    trans: "Tenggat waktu mendekat.",
  },
  {
    jp: "占領",
    reading: "せんりょう",
    meaning: "Pendudukan",
    type: "noun",
    example: "領土を占領する。",
    trans: "Menduduki wilayah.",
  },
  {
    jp: "専念",
    reading: "せんねん",
    meaning: "Fokus / Berkonsentrasi",
    type: "noun",
    example: "研究に専念する。",
    trans: "Fokus pada penelitian.",
  },
  {
    jp: "騒動",
    reading: "そうどう",
    meaning: "Keributan / Huru-hara",
    type: "noun",
    example: "騒動が起きる。",
    trans: "Keributan terjadi.",
  },
  {
    jp: "操作",
    reading: "そうさ",
    meaning: "Pengoperasian",
    type: "noun",
    example: "機械を操作する。",
    trans: "Mengoperasikan mesin.",
  },
  {
    jp: "喪失",
    reading: "そうしつ",
    meaning: "Kehilangan",
    type: "noun",
    example: "自信を喪失する。",
    trans: "Kehilangan kepercayaan diri.",
  },
  {
    jp: "相当",
    reading: "そうとう",
    meaning: "Cukup / Setara",
    type: "adv",
    example: "相当疲れた。",
    trans: "Cukup lelah.",
  },
  {
    jp: "促進",
    reading: "そくしん",
    meaning: "Mendorong / Mempercepat",
    type: "noun",
    example: "成長を促進する。",
    trans: "Mendorong pertumbuhan.",
  },
  {
    jp: "袖",
    reading: "そで",
    meaning: "Lengan baju",
    type: "noun",
    example: "袖をまくる。",
    trans: "Menggulung lengan baju.",
  },
  {
    jp: "備える",
    reading: "そなえる",
    meaning: "Bersiap / Melengkapi",
    type: "verb",
    example: "災害に備える。",
    trans: "Bersiap menghadapi bencana.",
  },
  {
    jp: "染まる",
    reading: "そまる",
    meaning: "Terwarnai",
    type: "verb",
    example: "空が赤く染まる。",
    trans: "Langit terwarnai merah.",
  },
  {
    jp: "背く",
    reading: "そむく",
    meaning: "Melanggar / Membangkang",
    type: "verb",
    example: "命令に背く。",
    trans: "Membangkang terhadap perintah.",
  },
  {
    jp: "そもそも",
    reading: "そもそも",
    meaning: "Pada dasarnya / Awalnya",
    type: "adv",
    example: "そもそも無理な話だ。",
    trans: "Pada dasarnya memang hal yang mustahil.",
  },
  {
    jp: "揃う",
    reading: "そろう",
    meaning: "Lengkap / Berkumpul",
    type: "verb",
    example: "メンバーが揃う。",
    trans: "Anggota sudah berkumpul lengkap.",
  },
  {
    jp: "存在",
    reading: "そんざい",
    meaning: "Keberadaan",
    type: "noun",
    example: "神の存在を信じる。",
    trans: "Percaya pada keberadaan Tuhan.",
  },
  {
    jp: "尊重",
    reading: "そんちょう",
    meaning: "Menghormati",
    type: "noun",
    example: "意見を尊重する。",
    trans: "Menghormati pendapat.",
  },
  {
    jp: "対応",
    reading: "たいおう",
    meaning: "Menangani / Respons",
    type: "noun",
    example: "苦情に対応する。",
    trans: "Menangani keluhan.",
  },
  {
    jp: "退屈",
    reading: "たいくつ",
    meaning: "Bosan",
    type: "adj-na",
    example: "退屈な授業だ。",
    trans: "Pelajaran yang membosankan.",
  },
  {
    jp: "対策",
    reading: "たいさく",
    meaning: "Langkah / Tindakan",
    type: "noun",
    example: "対策を立てる。",
    trans: "Menyusun langkah penanganan.",
  },
  {
    jp: "対処",
    reading: "たいしょ",
    meaning: "Mengatasi",
    type: "noun",
    example: "問題に対処する。",
    trans: "Mengatasi masalah.",
  },
  {
    jp: "退治",
    reading: "たいじ",
    meaning: "Membasmi",
    type: "noun",
    example: "害虫を退治する。",
    trans: "Membasmi hama.",
  },
  {
    jp: "耐える",
    reading: "たえる",
    meaning: "Bertahan / Menahan",
    type: "verb",
    example: "苦しみに耐える。",
    trans: "Menahan penderitaan.",
  },
  {
    jp: "絶える",
    reading: "たえる",
    meaning: "Terputus / Berhenti",
    type: "verb",
    example: "会話が絶える。",
    trans: "Percakapan terputus.",
  },
  {
    jp: "耕す",
    reading: "たがやす",
    meaning: "Membajak / Mengolah tanah",
    type: "verb",
    example: "畑を耕す。",
    trans: "Membajak ladang.",
  },
  {
    jp: "抱く",
    reading: "だく",
    meaning: "Memeluk / Memiliki (perasaan)",
    type: "verb",
    example: "希望を抱く。",
    trans: "Memiliki harapan.",
  },
  {
    jp: "巧み",
    reading: "たくみ",
    meaning: "Terampil / Mahir",
    type: "adj-na",
    example: "巧みな話術。",
    trans: "Kepiawaian bicara.",
  },
  {
    jp: "多少",
    reading: "たしょう",
    meaning: "Sedikit banyak",
    type: "adv",
    example: "多少の不便はある。",
    trans: "Ada sedikit ketidaknyamanan.",
  },
  {
    jp: "携わる",
    reading: "たずさわる",
    meaning: "Terlibat dalam",
    type: "verb",
    example: "研究に携わる。",
    trans: "Terlibat dalam penelitian.",
  },
  {
    jp: "漂う",
    reading: "ただよう",
    meaning: "Melayang / Mengambang",
    type: "verb",
    example: "香りが漂う。",
    trans: "Aroma tercium melayang.",
  },
  {
    jp: "立ち上げる",
    reading: "たちあげる",
    meaning: "Memulai / Mendirikan",
    type: "verb",
    example: "事業を立ち上げる。",
    trans: "Memulai bisnis.",
  },
  {
    jp: "脱出",
    reading: "だっしゅつ",
    meaning: "Melarikan diri / Keluar",
    type: "noun",
    example: "危険から脱出する。",
    trans: "Melarikan diri dari bahaya.",
  },
  {
    jp: "縦",
    reading: "たて",
    meaning: "Vertikal",
    type: "noun",
    example: "縦に並べる。",
    trans: "Menyusun secara vertikal.",
  },
  {
    jp: "多分",
    reading: "たぶん",
    meaning: "Mungkin",
    type: "adv",
    example: "多分大丈夫だろう。",
    trans: "Mungkin akan baik-baik saja.",
  },
  {
    jp: "食べ切れる",
    reading: "たべきれる",
    meaning: "Sanggup menghabiskan makanan",
    type: "verb",
    example: "全部食べ切れない。",
    trans: "Tidak sanggup menghabiskan semuanya.",
  },
  {
    jp: "打撲",
    reading: "だぼく",
    meaning: "Memar",
    type: "noun",
    example: "腕を打撲する。",
    trans: "Lengan mengalami memar.",
  },
  {
    jp: "たまたま",
    reading: "たまたま",
    meaning: "Kebetulan",
    type: "adv",
    example: "たまたま出会った。",
    trans: "Kebetulan bertemu.",
  },
  {
    jp: "貯まる",
    reading: "たまる",
    meaning: "Terkumpul / Menumpuk",
    type: "verb",
    example: "お金が貯まる。",
    trans: "Uang terkumpul.",
  },
  {
    jp: "黙る",
    reading: "だまる",
    meaning: "Diam",
    type: "verb",
    example: "黙って聞く。",
    trans: "Mendengarkan dengan diam.",
  },
  {
    jp: "試す",
    reading: "ためす",
    meaning: "Mencoba",
    type: "verb",
    example: "新商品を試す。",
    trans: "Mencoba produk baru.",
  },
  {
    jp: "頼る",
    reading: "たよる",
    meaning: "Bergantung",
    type: "verb",
    example: "人に頼る。",
    trans: "Bergantung pada orang lain.",
  },
  {
    jp: "だらしない",
    reading: "だらしない",
    meaning: "Ceroboh / Tidak rapi",
    type: "adj-i",
    example: "だらしない生活を送る。",
    trans: "Menjalani hidup yang tidak rapi.",
  },
  {
    jp: "垂らす",
    reading: "たらす",
    meaning: "Menjatuhkan / Meneteskan",
    type: "verb",
    example: "しょうゆを垂らす。",
    trans: "Meneteskan kecap asin.",
  },
  {
    jp: "断言",
    reading: "だんげん",
    meaning: "Menegaskan",
    type: "noun",
    example: "成功すると断言する。",
    trans: "Menegaskan akan berhasil.",
  },
  {
    jp: "単純",
    reading: "たんじゅん",
    meaning: "Sederhana",
    type: "adj-na",
    example: "単純な問題だ。",
    trans: "Ini masalah yang sederhana.",
  },
  {
    jp: "淡々",
    reading: "たんたん",
    meaning: "Datar / Tanpa emosi",
    type: "adv",
    example: "淡々と話す。",
    trans: "Berbicara dengan datar.",
  },
  {
    jp: "近寄る",
    reading: "ちかよる",
    meaning: "Mendekat",
    type: "verb",
    example: "危険な場所に近寄る。",
    trans: "Mendekat ke tempat berbahaya.",
  },
  {
    jp: "秩序",
    reading: "ちつじょ",
    meaning: "Ketertiban",
    type: "noun",
    example: "秩序を守る。",
    trans: "Menjaga ketertiban.",
  },
  {
    jp: "縮む",
    reading: "ちぢむ",
    meaning: "Menyusut",
    type: "verb",
    example: "服が縮む。",
    trans: "Baju menyusut.",
  },
  {
    jp: "縮める",
    reading: "ちぢめる",
    meaning: "Memperkecil / Memendekkan",
    type: "verb",
    example: "距離を縮める。",
    trans: "Mempersempit jarak.",
  },
  {
    jp: "秩序立てる",
    reading: "ちつじょだてる",
    meaning: "Menertibkan",
    type: "verb",
    example: "話を秩序立てて説明する。",
    trans: "Menjelaskan cerita secara tertib.",
  },
  {
    jp: "着目",
    reading: "ちゃくもく",
    meaning: "Fokus perhatian",
    type: "noun",
    example: "新技術に着目する。",
    trans: "Memberi perhatian pada teknologi baru.",
  },
  {
    jp: "中断",
    reading: "ちゅうだん",
    meaning: "Penghentian sementara",
    type: "noun",
    example: "工事を中断する。",
    trans: "Menghentikan sementara pekerjaan konstruksi.",
  },
  {
    jp: "中旬",
    reading: "ちゅうじゅん",
    meaning: "Pertengahan bulan",
    type: "noun",
    example: "来月中旬に行く。",
    trans: "Pergi pada pertengahan bulan depan.",
  },
  {
    jp: "抽象的",
    reading: "ちゅうしょうてき",
    meaning: "Abstrak",
    type: "adj-na",
    example: "抽象的な話だ。",
    trans: "Ini pembicaraan yang abstrak.",
  },
  {
    jp: "調和",
    reading: "ちょうわ",
    meaning: "Harmoni",
    type: "noun",
    example: "自然と調和する。",
    trans: "Selaras dengan alam.",
  },
  {
    jp: "直面",
    reading: "ちょくめん",
    meaning: "Menghadapi langsung",
    type: "noun",
    example: "困難に直面する。",
    trans: "Menghadapi kesulitan secara langsung.",
  },
  {
    jp: "散らかる",
    reading: "ちらかる",
    meaning: "Berantakan",
    type: "verb",
    example: "部屋が散らかる。",
    trans: "Kamar menjadi berantakan.",
  },
  {
    jp: "追及",
    reading: "ついきゅう",
    meaning: "Mengejar / Menuntut",
    type: "noun",
    example: "責任を追及する。",
    trans: "Menuntut tanggung jawab.",
  },
  {
    jp: "追加",
    reading: "ついか",
    meaning: "Tambahan",
    type: "noun",
    example: "メニューを追加する。",
    trans: "Menambahkan menu.",
  },
  {
    jp: "通用",
    reading: "つうよう",
    meaning: "Berlaku umum",
    type: "noun",
    example: "世界で通用する技術。",
    trans: "Teknologi yang berlaku di dunia.",
  },
  {
    jp: "使いこなす",
    reading: "つかいこなす",
    meaning: "Menguasai penggunaan",
    type: "verb",
    example: "パソコンを使いこなす。",
    trans: "Menguasai penggunaan komputer.",
  },
  {
    jp: "尽きる",
    reading: "つきる",
    meaning: "Habis",
    type: "verb",
    example: "体力が尽きる。",
    trans: "Stamina habis.",
  },
  {
    jp: "つく",
    reading: "つく",
    meaning: "Menyala / Melekat",
    type: "verb",
    example: "電気がつく。",
    trans: "Lampu menyala.",
  },
  {
    jp: "尽くす",
    reading: "つくす",
    meaning: "Mengabdikan / Menghabiskan",
    type: "verb",
    example: "力を尽くす。",
    trans: "Mengerahkan segala kekuatan.",
  },
  {
    jp: "繕う",
    reading: "つくろう",
    meaning: "Memperbaiki / Menutupi",
    type: "verb",
    example: "服を繕う。",
    trans: "Memperbaiki baju.",
  },
  {
    jp: "都合",
    reading: "つごう",
    meaning: "Kondisi / Kesempatan",
    type: "noun",
    example: "都合が悪い。",
    trans: "Kondisinya tidak memungkinkan.",
  },
  {
    jp: "伝わる",
    reading: "つたわる",
    meaning: "Tersampaikan / Menyebar",
    type: "verb",
    example: "気持ちが伝わる。",
    trans: "Perasaan tersampaikan.",
  },
  {
    jp: "突き当たる",
    reading: "つきあたる",
    meaning: "Menabrak / Mentok",
    type: "verb",
    example: "壁に突き当たる。",
    trans: "Menabrak dinding.",
  },
  {
    jp: "慎む",
    reading: "つつしむ",
    meaning: "Berhati-hati / Menahan diri",
    type: "verb",
    example: "言葉を慎む。",
    trans: "Berhati-hati dalam berkata-kata.",
  },
  {
    jp: "務める",
    reading: "つとめる",
    meaning: "Menjabat / Bertugas",
    type: "verb",
    example: "議長を務める。",
    trans: "Menjabat sebagai ketua rapat.",
  },
  {
    jp: "つらい",
    reading: "つらい",
    meaning: "Berat / Menyakitkan",
    type: "adj-i",
    example: "別れがつらい。",
    trans: "Perpisahan itu menyakitkan.",
  },
  {
    jp: "貫く",
    reading: "つらぬく",
    meaning: "Menembus / Mempertahankan prinsip",
    type: "verb",
    example: "信念を貫く。",
    trans: "Mempertahankan keyakinan.",
  },
  {
    jp: "呟く",
    reading: "つぶやく",
    meaning: "Bergumam",
    type: "verb",
    example: "小さく呟く。",
    trans: "Bergumam pelan.",
  },
  {
    jp: "潰す",
    reading: "つぶす",
    meaning: "Menghancurkan / Menghabiskan waktu",
    type: "verb",
    example: "時間を潰す。",
    trans: "Menghabiskan waktu.",
  },
  {
    jp: "手掛かり",
    reading: "てがかり",
    meaning: "Petunjuk",
    type: "noun",
    example: "手掛かりを探す。",
    trans: "Mencari petunjuk.",
  },
  {
    jp: "定義",
    reading: "ていぎ",
    meaning: "Definisi",
    type: "noun",
    example: "言葉を定義する。",
    trans: "Mendefinisikan kata.",
  },
  {
    jp: "提供",
    reading: "ていきょう",
    meaning: "Penyediaan",
    type: "noun",
    example: "情報を提供する。",
    trans: "Menyediakan informasi.",
  },
  {
    jp: "低下",
    reading: "ていか",
    meaning: "Penurunan",
    type: "noun",
    example: "成績が低下する。",
    trans: "Nilai menurun.",
  },
  {
    jp: "訂正",
    reading: "ていせい",
    meaning: "Koreksi",
    type: "noun",
    example: "誤りを訂正する。",
    trans: "Mengoreksi kesalahan.",
  },
  {
    jp: "適応",
    reading: "てきおう",
    meaning: "Adaptasi",
    type: "noun",
    example: "環境に適応する。",
    trans: "Beradaptasi dengan lingkungan.",
  },
  {
    jp: "適用",
    reading: "てきよう",
    meaning: "Penerapan",
    type: "noun",
    example: "法律を適用する。",
    trans: "Menerapkan hukum.",
  },
  {
    jp: "手軽",
    reading: "てがる",
    meaning: "Praktis / Mudah",
    type: "adj-na",
    example: "手軽に作れる料理。",
    trans: "Masakan yang mudah dibuat.",
  },
  {
    jp: "手数",
    reading: "てすう",
    meaning: "Kerepotan",
    type: "noun",
    example: "お手数をおかけします。",
    trans: "Mohon maaf atas kerepotan yang ditimbulkan.",
  },
  {
    jp: "手続き",
    reading: "てつづき",
    meaning: "Prosedur / Pengurusan",
    type: "noun",
    example: "手続きを済ませる。",
    trans: "Menyelesaikan prosedur pengurusan.",
  },
  {
    jp: "徹底",
    reading: "てってい",
    meaning: "Menyeluruh / Tuntas",
    type: "noun",
    example: "安全対策を徹底する。",
    trans: "Menerapkan langkah keamanan secara menyeluruh.",
  },
  {
    jp: "手間",
    reading: "てま",
    meaning: "Usaha / Tenaga",
    type: "noun",
    example: "手間がかかる。",
    trans: "Memakan banyak usaha.",
  },
  {
    jp: "照れる",
    reading: "てれる",
    meaning: "Malu-malu",
    type: "verb",
    example: "褒められて照れる。",
    trans: "Malu karena dipuji.",
  },
  {
    jp: "問い合わせる",
    reading: "といあわせる",
    meaning: "Menanyakan",
    type: "verb",
    example: "会社に問い合わせる。",
    trans: "Menanyakan ke perusahaan.",
  },
  {
    jp: "同意",
    reading: "どうい",
    meaning: "Persetujuan",
    type: "noun",
    example: "意見に同意する。",
    trans: "Menyetujui pendapat.",
  },
  {
    jp: "同時に",
    reading: "どうじに",
    meaning: "Sekaligus / Bersamaan",
    type: "adv",
    example: "二つの仕事を同時に行う。",
    trans: "Melakukan dua pekerjaan sekaligus.",
  },
  {
    jp: "統計",
    reading: "とうけい",
    meaning: "Statistik",
    type: "noun",
    example: "統計を取る。",
    trans: "Mengambil data statistik.",
  },
  {
    jp: "投資",
    reading: "とうし",
    meaning: "Investasi",
    type: "noun",
    example: "株に投資する。",
    trans: "Berinvestasi di saham.",
  },
  {
    jp: "透明",
    reading: "とうめい",
    meaning: "Transparan",
    type: "adj-na",
    example: "透明な水だ。",
    trans: "Air yang transparan.",
  },
  {
    jp: "遠回り",
    reading: "とおまわり",
    meaning: "Memutar jalan",
    type: "noun",
    example: "遠回りして帰る。",
    trans: "Pulang dengan memutar jalan.",
  },
  {
    jp: "とがる",
    reading: "とがる",
    meaning: "Meruncing / Tajam",
    type: "verb",
    example: "先がとがる。",
    trans: "Ujungnya meruncing.",
  },
  {
    jp: "解ける",
    reading: "とける",
    meaning: "Terpecahkan / Terlepas",
    type: "verb",
    example: "謎が解ける。",
    trans: "Teka-teki terpecahkan.",
  },
  {
    jp: "とっさに",
    reading: "とっさに",
    meaning: "Secara spontan",
    type: "adv",
    example: "とっさに逃げた。",
    trans: "Spontan langsung lari.",
  },
  {
    jp: "整う",
    reading: "ととのう",
    meaning: "Tersusun rapi / Siap",
    type: "verb",
    example: "準備が整う。",
    trans: "Persiapan sudah siap.",
  },
  {
    jp: "怒鳴る",
    reading: "どなる",
    meaning: "Membentak",
    type: "verb",
    example: "大声で怒鳴る。",
    trans: "Membentak dengan suara keras.",
  },
  {
    jp: "とぼける",
    reading: "とぼける",
    meaning: "Pura-pura tidak tahu",
    type: "verb",
    example: "知らないふりをしてとぼける。",
    trans: "Berpura-pura tidak tahu.",
  },
  {
    jp: "戸惑う",
    reading: "とまどう",
    meaning: "Bingung",
    type: "verb",
    example: "急な質問に戸惑う。",
    trans: "Bingung karena pertanyaan mendadak.",
  },
  {
    jp: "富む",
    reading: "とむ",
    meaning: "Kaya akan / Berlimpah",
    type: "verb",
    example: "経験に富む。",
    trans: "Kaya akan pengalaman.",
  },
  {
    jp: "共働き",
    reading: "ともばたらき",
    meaning: "Suami istri bekerja",
    type: "noun",
    example: "共働き夫婦が増えた。",
    trans: "Pasangan yang keduanya bekerja bertambah.",
  },
  {
    jp: "捉える",
    reading: "とらえる",
    meaning: "Menangkap (makna)",
    type: "verb",
    example: "本質を捉える。",
    trans: "Menangkap esensinya.",
  },
  {
    jp: "取り扱う",
    reading: "とりあつかう",
    meaning: "Menangani",
    type: "verb",
    example: "商品を取り扱う。",
    trans: "Menangani produk.",
  },
  {
    jp: "取り消す",
    reading: "とりけす",
    meaning: "Membatalkan",
    type: "verb",
    example: "予約を取り消す。",
    trans: "Membatalkan reservasi.",
  },
  {
    jp: "鈍い",
    reading: "にぶい",
    meaning: "Tumpul / Lambat",
    type: "adj-i",
    example: "反応が鈍い。",
    trans: "Reaksinya lambat.",
  },
  {
    jp: "似通う",
    reading: "にかよう",
    meaning: "Mirip",
    type: "verb",
    example: "考え方が似通う。",
    trans: "Cara berpikirnya mirip.",
  },
  {
    jp: "苦手",
    reading: "にがて",
    meaning: "Tidak jago / Tidak suka",
    type: "adj-na",
    example: "英語が苦手だ。",
    trans: "Tidak jago bahasa Inggris.",
  },
  {
    jp: "握る",
    reading: "にぎる",
    meaning: "Menggenggam",
    type: "verb",
    example: "手を握る。",
    trans: "Menggenggam tangan.",
  },
  {
    jp: "担う",
    reading: "になう",
    meaning: "Memikul tanggung jawab",
    type: "verb",
    example: "将来を担う人材。",
    trans: "SDM yang memikul masa depan.",
  },
  {
    jp: "睨む",
    reading: "にらむ",
    meaning: "Melotot / Menatap tajam",
    type: "verb",
    example: "相手を睨む。",
    trans: "Melotot pada lawan.",
  },
  {
    jp: "認識",
    reading: "にんしき",
    meaning: "Pemahaman / Persepsi",
    type: "noun",
    example: "問題を認識する。",
    trans: "Memahami masalah.",
  },
  {
    jp: "抜く",
    reading: "ぬく",
    meaning: "Mencabut / Melewati",
    type: "verb",
    example: "釘を抜く。",
    trans: "Mencabut paku.",
  },
  {
    jp: "抜け出す",
    reading: "ぬけだす",
    meaning: "Meloloskan diri",
    type: "verb",
    example: "会議を抜け出す。",
    trans: "Meloloskan diri dari rapat.",
  },
  {
    jp: "願う",
    reading: "ねがう",
    meaning: "Berharap / Memohon",
    type: "verb",
    example: "幸せを願う。",
    trans: "Berharap kebahagiaan.",
  },
  {
    jp: "根強い",
    reading: "ねづよい",
    meaning: "Berakar kuat",
    type: "adj-i",
    example: "根強い人気がある。",
    trans: "Popularitasnya berakar kuat.",
  },
  {
    jp: "熱意",
    reading: "ねつい",
    meaning: "Semangat / Antusiasme",
    type: "noun",
    example: "熱意を持って働く。",
    trans: "Bekerja dengan penuh semangat.",
  },
  {
    jp: "念のため",
    reading: "ねんのため",
    meaning: "Untuk berjaga-jaga",
    type: "adv",
    example: "念のため確認する。",
    trans: "Memastikan untuk berjaga-jaga.",
  },
  {
    jp: "望ましい",
    reading: "のぞましい",
    meaning: "Diharapkan / Ideal",
    type: "adj-i",
    example: "早い対応が望ましい。",
    trans: "Respons cepat sangat diharapkan.",
  },
  {
    jp: "覗く",
    reading: "のぞく",
    meaning: "Mengintip",
    type: "verb",
    example: "窓から覗く。",
    trans: "Mengintip dari jendela.",
  },
  {
    jp: "除く",
    reading: "のぞく",
    meaning: "Menghilangkan / Mengecualikan",
    type: "verb",
    example: "不安を除く。",
    trans: "Menghilangkan kekhawatiran.",
  },
  {
    jp: "延びる",
    reading: "のびる",
    meaning: "Memanjang / Tertunda",
    type: "verb",
    example: "期限が延びる。",
    trans: "Batas waktu tertunda.",
  },
  {
    jp: "乗り越える",
    reading: "のりこえる",
    meaning: "Mengatasi / Melewati",
    type: "verb",
    example: "困難を乗り越える。",
    trans: "Mengatasi kesulitan.",
  },
  {
    jp: "把握",
    reading: "はあく",
    meaning: "Memahami sepenuhnya",
    type: "noun",
    example: "状況を把握する。",
    trans: "Memahami situasi sepenuhnya.",
  },
  {
    jp: "把手",
    reading: "とって",
    meaning: "Pegangan / Gagang",
    type: "noun",
    example: "ドアの把手を握る。",
    trans: "Memegang gagang pintu.",
  },
  {
    jp: "配布",
    reading: "はいふ",
    meaning: "Pembagian / Distribusi",
    type: "noun",
    example: "資料を配布する。",
    trans: "Membagikan dokumen.",
  },
  {
    jp: "破壊",
    reading: "はかい",
    meaning: "Perusakan",
    type: "noun",
    example: "環境を破壊する。",
    trans: "Merusak lingkungan.",
  },
  {
    jp: "破棄",
    reading: "はき",
    meaning: "Membatalkan / Membuang",
    type: "noun",
    example: "契約を破棄する。",
    trans: "Membatalkan kontrak.",
  },
  {
    jp: "励ます",
    reading: "はげます",
    meaning: "Menyemangati",
    type: "verb",
    example: "友達を励ます。",
    trans: "Menyemangati teman.",
  },
  {
    jp: "励む",
    reading: "はげむ",
    meaning: "Berusaha keras",
    type: "verb",
    example: "勉強に励む。",
    trans: "Berusaha keras belajar.",
  },
  {
    jp: "はさまる",
    reading: "はさまる",
    meaning: "Terjepit",
    type: "verb",
    example: "指がドアにはさまる。",
    trans: "Jari terjepit pintu.",
  },
  {
    jp: "弾む",
    reading: "はずむ",
    meaning: "Memantul / Bersemangat",
    type: "verb",
    example: "会話が弾む。",
    trans: "Percakapan menjadi bersemangat.",
  },
  {
    jp: "外れる",
    reading: "はずれる",
    meaning: "Meleset / Terlepas",
    type: "verb",
    example: "予想が外れる。",
    trans: "Perkiraan meleset.",
  },
  {
    jp: "肌寒い",
    reading: "はだざむい",
    meaning: "Sedikit dingin",
    type: "adj-i",
    example: "肌寒い朝だ。",
    trans: "Pagi yang sedikit dingin.",
  },
  {
    jp: "甚だしい",
    reading: "はなはだしい",
    meaning: "Sangat / Amat sangat",
    type: "adj-i",
    example: "甚だしい誤解だ。",
    trans: "Ini kesalahpahaman yang sangat besar.",
  },
  {
    jp: "跳ねる",
    reading: "はねる",
    meaning: "Melompat / Terpental",
    type: "verb",
    example: "泥が跳ねる。",
    trans: "Lumpur terpental.",
  },
  {
    jp: "省く",
    reading: "はぶく",
    meaning: "Menghilangkan / Menyingkat",
    type: "verb",
    example: "手間を省く。",
    trans: "Menghemat usaha.",
  },
  {
    jp: "早めに",
    reading: "はやめに",
    meaning: "Lebih awal",
    type: "adv",
    example: "早めに出発する。",
    trans: "Berangkat lebih awal.",
  },
  {
    jp: "腹立つ",
    reading: "はらだつ",
    meaning: "Kesal / Marah",
    type: "verb",
    example: "彼の態度に腹立つ。",
    trans: "Kesal dengan sikapnya.",
  },
  {
    jp: "反映",
    reading: "はんえい",
    meaning: "Refleksi / Mencerminkan",
    type: "noun",
    example: "意見を反映する。",
    trans: "Mencerminkan pendapat.",
  },
  {
    jp: "反する",
    reading: "はんする",
    meaning: "Bertentangan",
    type: "verb",
    example: "規則に反する。",
    trans: "Bertentangan dengan peraturan.",
  },
  {
    jp: "反発",
    reading: "はんぱつ",
    meaning: "Penolakan / Perlawanan",
    type: "noun",
    example: "反発を招く。",
    trans: "Menimbulkan penolakan.",
  },
  {
    jp: "控える",
    reading: "ひかえる",
    meaning: "Menahan diri / Mencatat",
    type: "verb",
    example: "喫煙を控える。",
    trans: "Menahan diri untuk tidak merokok.",
  },
  {
    jp: "悲観的",
    reading: "ひかんてき",
    meaning: "Pesimis",
    type: "adj-na",
    example: "悲観的に考える。",
    trans: "Berpikir secara pesimis.",
  },
  {
    jp: "引き止める",
    reading: "ひきとめる",
    meaning: "Menahan / Mencegah pergi",
    type: "verb",
    example: "友達を引き止める。",
    trans: "Menahan teman agar tidak pergi.",
  },
  {
    jp: "引っ張る",
    reading: "ひっぱる",
    meaning: "Menarik",
    type: "verb",
    example: "ロープを引っ張る。",
    trans: "Menarik tali.",
  },
  {
    jp: "否定",
    reading: "ひてい",
    meaning: "Penyangkalan",
    type: "noun",
    example: "事実を否定する。",
    trans: "Menyangkal fakta.",
  },
  {
    jp: "皮肉",
    reading: "ひにく",
    meaning: "Sindiran / Ironi",
    type: "noun",
    example: "皮肉を言う。",
    trans: "Melontarkan sindiran.",
  },
  {
    jp: "批判",
    reading: "ひはん",
    meaning: "Kritik",
    type: "noun",
    example: "政府を批判する。",
    trans: "Mengkritik pemerintah.",
  },
  {
    jp: "秘密",
    reading: "ひみつ",
    meaning: "Rahasia",
    type: "noun",
    example: "秘密を守る。",
    trans: "Menjaga rahasia.",
  },
  {
    jp: "評価",
    reading: "ひょうか",
    meaning: "Penilaian",
    type: "noun",
    example: "業績を評価する。",
    trans: "Menilai kinerja.",
  },
  {
    jp: "表現",
    reading: "ひょうげん",
    meaning: "Ekspresi",
    type: "noun",
    example: "気持ちを表現する。",
    trans: "Mengekspresikan perasaan.",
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
    jp: "敏感",
    reading: "びんかん",
    meaning: "Sensitif",
    type: "adj-na",
    example: "肌が敏感だ。",
    trans: "Kulitnya sensitif.",
  },
  {
    jp: "不安定",
    reading: "ふあんてい",
    meaning: "Tidak stabil",
    type: "adj-na",
    example: "情勢が不安定だ。",
    trans: "Situasinya tidak stabil.",
  },
  {
    jp: "封じる",
    reading: "ふうじる",
    meaning: "Mengunci / Menyegel",
    type: "verb",
    example: "口を封じる。",
    trans: "Membungkam mulut.",
  },
  {
    jp: "不可欠",
    reading: "ふかけつ",
    meaning: "Tidak dapat dipisahkan / Mutlak diperlukan",
    type: "adj-na",
    example: "水は生活に不可欠だ。",
    trans: "Air mutlak diperlukan dalam kehidupan.",
  },
  {
    jp: "深まる",
    reading: "ふかまる",
    meaning: "Semakin dalam",
    type: "verb",
    example: "理解が深まる。",
    trans: "Pemahaman semakin dalam.",
  },
  {
    jp: "不吉",
    reading: "ふきつ",
    meaning: "Pertanda buruk",
    type: "adj-na",
    example: "不吉な予感がする。",
    trans: "Merasakan firasat buruk.",
  },
  {
    jp: "普及",
    reading: "ふきゅう",
    meaning: "Penyebarluasan",
    type: "noun",
    example: "技術が普及する。",
    trans: "Teknologi tersebar luas.",
  },
  {
    jp: "含む",
    reading: "ふくむ",
    meaning: "Mengandung",
    type: "verb",
    example: "税金を含む。",
    trans: "Termasuk pajak.",
  },
  {
    jp: "含める",
    reading: "ふくめる",
    meaning: "Memasukkan / Menyertakan",
    type: "verb",
    example: "税込みで含める。",
    trans: "Menyertakan sudah termasuk pajak.",
  },
  {
    jp: "膨らむ",
    reading: "ふくらむ",
    meaning: "Menggembung",
    type: "verb",
    example: "風船が膨らむ。",
    trans: "Balon menggembung.",
  },
  {
    jp: "不景気",
    reading: "ふけいき",
    meaning: "Resesi",
    type: "noun",
    example: "不景気が続く。",
    trans: "Resesi terus berlanjut.",
  },
  {
    jp: "負傷",
    reading: "ふしょう",
    meaning: "Cedera",
    type: "noun",
    example: "事故で負傷する。",
    trans: "Cedera akibat kecelakaan.",
  },
  {
    jp: "不足",
    reading: "ふそく",
    meaning: "Kekurangan",
    type: "noun",
    example: "水が不足する。",
    trans: "Air kekurangan.",
  },
  {
    jp: "負担",
    reading: "ふたん",
    meaning: "Beban",
    type: "noun",
    example: "経済的な負担がある。",
    trans: "Ada beban ekonomi.",
  },
  {
    jp: "普段",
    reading: "ふだん",
    meaning: "Biasanya",
    type: "adv",
    example: "普段は静かだ。",
    trans: "Biasanya tenang.",
  },
  {
    jp: "不調",
    reading: "ふちょう",
    meaning: "Tidak enak badan / Bermasalah",
    type: "noun",
    example: "体調が不調だ。",
    trans: "Kondisi tubuh bermasalah.",
  },
  {
    jp: "復旧",
    reading: "ふっきゅう",
    meaning: "Pemulihan (fasilitas)",
    type: "noun",
    example: "電気が復旧する。",
    trans: "Listrik pulih kembali.",
  },
  {
    jp: "復興",
    reading: "ふっこう",
    meaning: "Rekonstruksi",
    type: "noun",
    example: "被災地を復興する。",
    trans: "Merekonstruksi daerah bencana.",
  },
  {
    jp: "物騒",
    reading: "ぶっそう",
    meaning: "Berbahaya / Tidak aman",
    type: "adj-na",
    example: "物騒な世の中だ。",
    trans: "Dunia yang tidak aman.",
  },
  {
    jp: "不特定",
    reading: "ふとくてい",
    meaning: "Tidak spesifik",
    type: "adj-na",
    example: "不特定多数に向ける。",
    trans: "Ditujukan untuk khalayak umum yang tidak spesifik.",
  },
  {
    jp: "不服",
    reading: "ふふく",
    meaning: "Tidak puas / Protes",
    type: "noun",
    example: "判決に不服だ。",
    trans: "Tidak puas dengan keputusan.",
  },
  {
    jp: "不利",
    reading: "ふり",
    meaning: "Merugikan",
    type: "adj-na",
    example: "不利な条件だ。",
    trans: "Kondisi yang merugikan.",
  },
  {
    jp: "振り返る",
    reading: "ふりかえる",
    meaning: "Menoleh ke belakang / Merefleksikan",
    type: "verb",
    example: "過去を振り返る。",
    trans: "Merefleksikan masa lalu.",
  },
  {
    jp: "触れ合う",
    reading: "ふれあう",
    meaning: "Berinteraksi",
    type: "verb",
    example: "自然と触れ合う。",
    trans: "Berinteraksi dengan alam.",
  },
  {
    jp: "分解",
    reading: "ぶんかい",
    meaning: "Membongkar",
    type: "noun",
    example: "機械を分解する。",
    trans: "Membongkar mesin.",
  },
  {
    jp: "分担",
    reading: "ぶんたん",
    meaning: "Berbagi tugas",
    type: "noun",
    example: "作業を分担する。",
    trans: "Berbagi tugas pekerjaan.",
  },
  {
    jp: "分布",
    reading: "ぶんぷ",
    meaning: "Distribusi / Sebaran",
    type: "noun",
    example: "人口分布を調べる。",
    trans: "Meneliti sebaran populasi.",
  },
  {
    jp: "平気",
    reading: "へいき",
    meaning: "Tenang-tenang saja",
    type: "adj-na",
    example: "平気な顔をする。",
    trans: "Bermuka tenang-tenang saja.",
  },
  {
    jp: "並行",
    reading: "へいこう",
    meaning: "Paralel / Bersamaan",
    type: "noun",
    example: "並行して進める。",
    trans: "Mengerjakan secara paralel.",
  },
  {
    jp: "平常",
    reading: "へいじょう",
    meaning: "Normal / Biasa",
    type: "noun",
    example: "平常心を保つ。",
    trans: "Menjaga ketenangan hati.",
  },
  {
    jp: "隔てる",
    reading: "へだてる",
    meaning: "Memisahkan",
    type: "verb",
    example: "壁で隔てる。",
    trans: "Memisahkan dengan dinding.",
  },
  {
    jp: "隔たり",
    reading: "へだたり",
    meaning: "Jarak / Kesenjangan",
    type: "noun",
    example: "考え方に隔たりがある。",
    trans: "Ada kesenjangan cara berpikir.",
  },
  {
    jp: "べつに",
    reading: "べつに",
    meaning: "Tidak terutama / Tidak khusus",
    type: "adv",
    example: "べつに構わない。",
    trans: "Tidak masalah sama sekali.",
  },
  {
    jp: "へりくだる",
    reading: "へりくだる",
    meaning: "Merendahkan diri",
    type: "verb",
    example: "へりくだった態度を取る。",
    trans: "Bersikap merendah.",
  },
  {
    jp: "偏見",
    reading: "へんけん",
    meaning: "Prasangka",
    type: "noun",
    example: "偏見を持つ。",
    trans: "Memiliki prasangka.",
  },
  {
    jp: "変更",
    reading: "へんこう",
    meaning: "Perubahan",
    type: "noun",
    example: "予定を変更する。",
    trans: "Mengubah jadwal.",
  },
  {
    jp: "偏る",
    reading: "かたよる",
    meaning: "Berat sebelah / Tidak seimbang",
    type: "verb",
    example: "栄養が偏る。",
    trans: "Nutrisi tidak seimbang.",
  },
  {
    jp: "変動",
    reading: "へんどう",
    meaning: "Fluktuasi",
    type: "noun",
    example: "為替が変動する。",
    trans: "Kurs berfluktuasi.",
  },
  {
    jp: "抱える",
    reading: "かかえる",
    meaning: "Memikul / Memeluk masalah",
    type: "verb",
    example: "問題を抱える。",
    trans: "Memikul masalah.",
  },
  {
    jp: "妨害",
    reading: "ぼうがい",
    meaning: "Gangguan / Sabotase",
    type: "noun",
    example: "業務を妨害する。",
    trans: "Mengganggu pekerjaan.",
  },
  {
    jp: "崩壊",
    reading: "ほうかい",
    meaning: "Runtuh / Kolaps",
    type: "noun",
    example: "建物が崩壊する。",
    trans: "Bangunan runtuh.",
  },
  {
    jp: "包括",
    reading: "ほうかつ",
    meaning: "Mencakup / Komprehensif",
    type: "noun",
    example: "包括的な対策を取る。",
    trans: "Mengambil langkah yang komprehensif.",
  },
  {
    jp: "報告",
    reading: "ほうこく",
    meaning: "Laporan",
    type: "noun",
    example: "結果を報告する。",
    trans: "Melaporkan hasil.",
  },
  {
    jp: "膨大",
    reading: "ぼうだい",
    meaning: "Sangat besar / Masif",
    type: "adj-na",
    example: "膨大な資料を読む。",
    trans: "Membaca dokumen yang sangat banyak.",
  },
  {
    jp: "包装",
    reading: "ほうそう",
    meaning: "Pengemasan",
    type: "noun",
    example: "プレゼントを包装する。",
    trans: "Membungkus hadiah.",
  },
  {
    jp: "方針",
    reading: "ほうしん",
    meaning: "Kebijakan / Arah",
    type: "noun",
    example: "方針を決める。",
    trans: "Menentukan kebijakan.",
  },
  {
    jp: "法則",
    reading: "ほうそく",
    meaning: "Hukum / Aturan alam",
    type: "noun",
    example: "自然の法則に従う。",
    trans: "Mengikuti hukum alam.",
  },
  {
    jp: "訪問",
    reading: "ほうもん",
    meaning: "Kunjungan",
    type: "noun",
    example: "取引先を訪問する。",
    trans: "Mengunjungi mitra bisnis.",
  },
  {
    jp: "頬",
    reading: "ほお",
    meaning: "Pipi",
    type: "noun",
    example: "頬を赤らめる。",
    trans: "Wajahnya memerah di pipi.",
  },
  {
    jp: "誇る",
    reading: "ほこる",
    meaning: "Membanggakan",
    type: "verb",
    example: "実力を誇る。",
    trans: "Membanggakan kemampuan.",
  },
  {
    jp: "干す",
    reading: "ほす",
    meaning: "Menjemur",
    type: "verb",
    example: "洗濯物を干す。",
    trans: "Menjemur cucian.",
  },
  {
    jp: "施す",
    reading: "ほどこす",
    meaning: "Memberi bantuan / Menerapkan",
    type: "verb",
    example: "対策を施す。",
    trans: "Menerapkan langkah penanganan.",
  },
  {
    jp: "ほほえむ",
    reading: "ほほえむ",
    meaning: "Tersenyum",
    type: "verb",
    example: "優しくほほえむ。",
    trans: "Tersenyum dengan lembut.",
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
    jp: "ぼんやり",
    reading: "ぼんやり",
    meaning: "Samar-samar / Melamun",
    type: "adv",
    example: "ぼんやりと考える。",
    trans: "Berpikir sambil melamun.",
  },
  {
    jp: "毎度",
    reading: "まいど",
    meaning: "Setiap kali",
    type: "adv",
    example: "毎度ありがとうございます。",
    trans: "Terima kasih setiap kali.",
  },
  {
    jp: "任せる",
    reading: "まかせる",
    meaning: "Mempercayakan",
    type: "verb",
    example: "仕事を任せる。",
    trans: "Mempercayakan pekerjaan.",
  },
  {
    jp: "賄う",
    reading: "まかなう",
    meaning: "Membiayai / Mencukupi",
    type: "verb",
    example: "費用を賄う。",
    trans: "Membiayai pengeluaran.",
  },
  {
    jp: "紛れる",
    reading: "まぎれる",
    meaning: "Bercampur / Menyamar",
    type: "verb",
    example: "人混みに紛れる。",
    trans: "Menyamar dalam keramaian.",
  },
  {
    jp: "紛らわしい",
    reading: "まぎらわしい",
    meaning: "Membingungkan / Mirip-mirip",
    type: "adj-i",
    example: "紛らわしい表現だ。",
    trans: "Ungkapan yang membingungkan.",
  },
  {
    jp: "真心",
    reading: "まごころ",
    meaning: "Ketulusan hati",
    type: "noun",
    example: "真心を込めて作る。",
    trans: "Membuat dengan sepenuh hati.",
  },
  {
    jp: "誠",
    reading: "まこと",
    meaning: "Kebenaran / Ketulusan",
    type: "noun",
    example: "誠を尽くす。",
    trans: "Mengerahkan segenap ketulusan.",
  },
  {
    jp: "勝る",
    reading: "まさる",
    meaning: "Lebih unggul",
    type: "verb",
    example: "実力で勝る。",
    trans: "Lebih unggul dalam kemampuan.",
  },
  {
    jp: "交える",
    reading: "まじえる",
    meaning: "Mencampurkan",
    type: "verb",
    example: "冗談を交える。",
    trans: "Mencampurkan candaan.",
  },
  {
    jp: "混ざる",
    reading: "まざる",
    meaning: "Bercampur",
    type: "verb",
    example: "色が混ざる。",
    trans: "Warnanya bercampur.",
  },
  {
    jp: "増す",
    reading: "ます",
    meaning: "Bertambah",
    type: "verb",
    example: "水の量が増す。",
    trans: "Jumlah air bertambah.",
  },
  {
    jp: "跨ぐ",
    reading: "またぐ",
    meaning: "Melangkahi",
    type: "verb",
    example: "溝を跨ぐ。",
    trans: "Melangkahi selokan.",
  },
  {
    jp: "全うする",
    reading: "まっとうする",
    meaning: "Menyelesaikan sepenuhnya",
    type: "verb",
    example: "任務を全うする。",
    trans: "Menyelesaikan tugas sepenuhnya.",
  },
  {
    jp: "まとまる",
    reading: "まとまる",
    meaning: "Tersusun / Tercapai kesepakatan",
    type: "verb",
    example: "話がまとまる。",
    trans: "Pembicaraan mencapai kesepakatan.",
  },
  {
    jp: "免れる",
    reading: "まぬかれる",
    meaning: "Terhindar dari",
    type: "verb",
    example: "危険を免れる。",
    trans: "Terhindar dari bahaya.",
  },
  {
    jp: "招く",
    reading: "まねく",
    meaning: "Mengundang / Menyebabkan",
    type: "verb",
    example: "誤解を招く。",
    trans: "Menyebabkan kesalahpahaman.",
  },
  {
    jp: "まめ",
    reading: "まめ",
    meaning: "Rajin / Telaten",
    type: "adj-na",
    example: "まめに連絡する。",
    trans: "Rajin menghubungi.",
  },
  {
    jp: "見合わせる",
    reading: "みあわせる",
    meaning: "Menunda / Membandingkan",
    type: "verb",
    example: "計画を見合わせる。",
    trans: "Menunda rencana.",
  },
  {
    jp: "見下ろす",
    reading: "みおろす",
    meaning: "Melihat ke bawah",
    type: "verb",
    example: "町を見下ろす。",
    trans: "Melihat kota dari atas.",
  },
  {
    jp: "見かける",
    reading: "みかける",
    meaning: "Kebetulan melihat",
    type: "verb",
    example: "駅で見かける。",
    trans: "Kebetulan melihatnya di stasiun.",
  },
  {
    jp: "未確認",
    reading: "みかくにん",
    meaning: "Belum dikonfirmasi",
    type: "adj-na",
    example: "未確認の情報だ。",
    trans: "Ini informasi yang belum dikonfirmasi.",
  },
  {
    jp: "見苦しい",
    reading: "みぐるしい",
    meaning: "Memalukan / Tidak sedap dipandang",
    type: "adj-i",
    example: "見苦しい態度だ。",
    trans: "Sikap yang memalukan.",
  },
  {
    jp: "未熟",
    reading: "みじゅく",
    meaning: "Belum matang / Mentah",
    type: "adj-na",
    example: "経験が未熟だ。",
    trans: "Pengalamannya masih mentah.",
  },
  {
    jp: "見せびらかす",
    reading: "みせびらかす",
    meaning: "Memamerkan",
    type: "verb",
    example: "財産を見せびらかす。",
    trans: "Memamerkan harta.",
  },
  {
    jp: "満たす",
    reading: "みたす",
    meaning: "Memenuhi",
    type: "verb",
    example: "条件を満たす。",
    trans: "Memenuhi syarat.",
  },
  {
    jp: "見出す",
    reading: "みいだす",
    meaning: "Menemukan",
    type: "verb",
    example: "答えを見出す。",
    trans: "Menemukan jawaban.",
  },
  {
    jp: "見積もる",
    reading: "みつもる",
    meaning: "Memperkirakan / Estimasi",
    type: "verb",
    example: "費用を見積もる。",
    trans: "Mengestimasi biaya.",
  },
  {
    jp: "みなす",
    reading: "みなす",
    meaning: "Menganggap",
    type: "verb",
    example: "合格とみなす。",
    trans: "Dianggap lulus.",
  },
  {
    jp: "見習う",
    reading: "みならう",
    meaning: "Mencontoh / Belajar dari",
    type: "verb",
    example: "先輩を見習う。",
    trans: "Mencontoh senior.",
  },
  {
    jp: "見逃す",
    reading: "みのがす",
    meaning: "Melewatkan",
    type: "verb",
    example: "チャンスを見逃す。",
    trans: "Melewatkan kesempatan.",
  },
  {
    jp: "身の回り",
    reading: "みのまわり",
    meaning: "Sekitar diri / Keperluan sehari-hari",
    type: "noun",
    example: "身の回りを整理する。",
    trans: "Merapikan barang-barang sekitar diri.",
  },
  {
    jp: "見計らう",
    reading: "みはからう",
    meaning: "Memperkirakan waktu yang tepat",
    type: "verb",
    example: "タイミングを見計らう。",
    trans: "Memperkirakan waktu yang tepat.",
  },
  {
    jp: "見張る",
    reading: "みはる",
    meaning: "Berjaga / Mengawasi",
    type: "verb",
    example: "犯人を見張る。",
    trans: "Mengawasi pelaku kejahatan.",
  },
  {
    jp: "見舞う",
    reading: "みまう",
    meaning: "Menjenguk",
    type: "verb",
    example: "病人を見舞う。",
    trans: "Menjenguk orang sakit.",
  },
  {
    jp: "身近",
    reading: "みぢか",
    meaning: "Dekat / Familiar",
    type: "adj-na",
    example: "身近な問題だ。",
    trans: "Ini masalah yang dekat dengan kehidupan sehari-hari.",
  },
  {
    jp: "醜い",
    reading: "みにくい",
    meaning: "Jelek / Buruk rupa",
    type: "adj-i",
    example: "醜い争いだ。",
    trans: "Pertengkaran yang buruk.",
  },
  {
    jp: "見渡す",
    reading: "みわたす",
    meaning: "Memandang sekeliling",
    type: "verb",
    example: "景色を見渡す。",
    trans: "Memandang pemandangan sekeliling.",
  },
  {
    jp: "無我夢中",
    reading: "むがむちゅう",
    meaning: "Sangat terlarut / Lupa diri",
    type: "noun",
    example: "無我夢中で走る。",
    trans: "Berlari sambil lupa diri.",
  },
  {
    jp: "無効",
    reading: "むこう",
    meaning: "Tidak berlaku",
    type: "adj-na",
    example: "契約が無効になる。",
    trans: "Kontrak menjadi tidak berlaku.",
  },
  {
    jp: "矛盾",
    reading: "むじゅん",
    meaning: "Kontradiksi",
    type: "noun",
    example: "話が矛盾する。",
    trans: "Ceritanya kontradiktif.",
  },
  {
    jp: "無責任",
    reading: "むせきにん",
    meaning: "Tidak bertanggung jawab",
    type: "adj-na",
    example: "無責任な発言だ。",
    trans: "Ucapan yang tidak bertanggung jawab.",
  },
  {
    jp: "空しい",
    reading: "むなしい",
    meaning: "Hampa / Sia-sia",
    type: "adj-i",
    example: "努力が空しい。",
    trans: "Usahanya terasa sia-sia.",
  },
  {
    jp: "夢中",
    reading: "むちゅう",
    meaning: "Sangat tertarik / Asyik",
    type: "adj-na",
    example: "ゲームに夢中になる。",
    trans: "Sangat asyik dengan game.",
  },
  {
    jp: "無闇に",
    reading: "むやみに",
    meaning: "Sembarangan / Tanpa alasan",
    type: "adv",
    example: "無闇に叱らない。",
    trans: "Tidak memarahi sembarangan.",
  },
  {
    jp: "群れる",
    reading: "むれる",
    meaning: "Berkumpul / Bergerombol",
    type: "verb",
    example: "鳥が群れる。",
    trans: "Burung bergerombol.",
  },
  {
    jp: "名誉",
    reading: "めいよ",
    meaning: "Kehormatan",
    type: "noun",
    example: "名誉を守る。",
    trans: "Menjaga kehormatan.",
  },
  {
    jp: "目上",
    reading: "めうえ",
    meaning: "Atasan / Lebih senior",
    type: "noun",
    example: "目上の人を敬う。",
    trans: "Menghormati orang yang lebih senior.",
  },
  {
    jp: "恵まれる",
    reading: "めぐまれる",
    meaning: "Diberkati / Beruntung",
    type: "verb",
    example: "才能に恵まれる。",
    trans: "Diberkati bakat.",
  },
  {
    jp: "巡る",
    reading: "めぐる",
    meaning: "Berkeliling / Berputar",
    type: "verb",
    example: "町を巡る。",
    trans: "Berkeliling kota.",
  },
  {
    jp: "目覚める",
    reading: "めざめる",
    meaning: "Terbangun / Sadar",
    type: "verb",
    example: "才能に目覚める。",
    trans: "Menyadari bakatnya.",
  },
  {
    jp: "目印",
    reading: "めじるし",
    meaning: "Penanda / Tanda pengenal",
    type: "noun",
    example: "目印をつける。",
    trans: "Memberi tanda pengenal.",
  },
  {
    jp: "面倒",
    reading: "めんどう",
    meaning: "Merepotkan",
    type: "adj-na",
    example: "面倒な手続きだ。",
    trans: "Prosedur yang merepotkan.",
  },
  {
    jp: "面目",
    reading: "めんぼく",
    meaning: "Harga diri / Muka",
    type: "noun",
    example: "面目を保つ。",
    trans: "Menjaga harga diri.",
  },
  {
    jp: "儲かる",
    reading: "もうかる",
    meaning: "Menguntungkan / Untung",
    type: "verb",
    example: "商売が儲かる。",
    trans: "Bisnisnya menguntungkan.",
  },
  {
    jp: "申し出る",
    reading: "もうしでる",
    meaning: "Mengajukan / Mengusulkan",
    type: "verb",
    example: "協力を申し出る。",
    trans: "Mengajukan kerjasama.",
  },
  {
    jp: "目撃",
    reading: "もくげき",
    meaning: "Menyaksikan",
    type: "noun",
    example: "事故を目撃する。",
    trans: "Menyaksikan kecelakaan.",
  },
  {
    jp: "目先",
    reading: "もくさき",
    meaning: "Sesaat / Jangka pendek",
    type: "noun",
    example: "目先の利益を考える。",
    trans: "Memikirkan keuntungan jangka pendek.",
  },
  {
    jp: "目安",
    reading: "めやす",
    meaning: "Patokan / Standar acuan",
    type: "noun",
    example: "目安として使う。",
    trans: "Digunakan sebagai patokan.",
  },
  {
    jp: "もしかすると",
    reading: "もしかすると",
    meaning: "Mungkin saja",
    type: "adv",
    example: "もしかすると来るかもしれない。",
    trans: "Mungkin saja dia akan datang.",
  },
  {
    jp: "もたらす",
    reading: "もたらす",
    meaning: "Membawa (dampak)",
    type: "verb",
    example: "利益をもたらす。",
    trans: "Membawa keuntungan.",
  },
  {
    jp: "餅",
    reading: "もち",
    meaning: "Kue mochi",
    type: "noun",
    example: "餅を食べる。",
    trans: "Makan kue mochi.",
  },
  {
    jp: "用いる",
    reading: "もちいる",
    meaning: "Menggunakan",
    type: "verb",
    example: "道具を用いる。",
    trans: "Menggunakan alat.",
  },
  {
    jp: "もっとも",
    reading: "もっとも",
    meaning: "Wajar / Namun demikian",
    type: "adv",
    example: "もっともな意見だ。",
    trans: "Pendapat yang wajar.",
  },
  {
    jp: "戻す",
    reading: "もどす",
    meaning: "Mengembalikan",
    type: "verb",
    example: "本を戻す。",
    trans: "Mengembalikan buku.",
  },
  {
    jp: "求める",
    reading: "もとめる",
    meaning: "Meminta / Mencari",
    type: "verb",
    example: "助けを求める。",
    trans: "Meminta pertolongan.",
  },
  {
    jp: "もはや",
    reading: "もはや",
    meaning: "Sudah tidak lagi",
    type: "adv",
    example: "もはや手遅れだ。",
    trans: "Sudah terlambat.",
  },
  {
    jp: "揉める",
    reading: "もめる",
    meaning: "Bertengkar / Ribut",
    type: "verb",
    example: "話し合いが揉める。",
    trans: "Perundingan menjadi ribut.",
  },
  {
    jp: "催す",
    reading: "もよおす",
    meaning: "Menyelenggarakan",
    type: "verb",
    example: "イベントを催す。",
    trans: "Menyelenggarakan acara.",
  },
  {
    jp: "漏らす",
    reading: "もらす",
    meaning: "Membocorkan",
    type: "verb",
    example: "秘密を漏らす。",
    trans: "Membocorkan rahasia.",
  },
  {
    jp: "漏れる",
    reading: "もれる",
    meaning: "Bocor",
    type: "verb",
    example: "情報が漏れる。",
    trans: "Informasi bocor.",
  },
  {
    jp: "焼ける",
    reading: "やける",
    meaning: "Terbakar / Matang",
    type: "verb",
    example: "パンが焼ける。",
    trans: "Roti matang.",
  },
  {
    jp: "養う",
    reading: "やしなう",
    meaning: "Menghidupi / Membina",
    type: "verb",
    example: "家族を養う。",
    trans: "Menghidupi keluarga.",
  },
  {
    jp: "雇う",
    reading: "やとう",
    meaning: "Mempekerjakan",
    type: "verb",
    example: "社員を雇う。",
    trans: "Mempekerjakan karyawan.",
  },
  {
    jp: "破れる",
    reading: "やぶれる",
    meaning: "Robek",
    type: "verb",
    example: "紙が破れる。",
    trans: "Kertas robek.",
  },
  {
    jp: "敗れる",
    reading: "やぶれる",
    meaning: "Kalah",
    type: "verb",
    example: "試合に敗れる。",
    trans: "Kalah dalam pertandingan.",
  },
  {
    jp: "やむを得ない",
    reading: "やむをえない",
    meaning: "Terpaksa / Tidak dapat dihindari",
    type: "adj-i",
    example: "やむを得ない事情だ。",
    trans: "Ini keadaan yang tidak dapat dihindari.",
  },
  {
    jp: "和らげる",
    reading: "やわらげる",
    meaning: "Meredakan",
    type: "verb",
    example: "痛みを和らげる。",
    trans: "Meredakan rasa sakit.",
  },
  {
    jp: "有効",
    reading: "ゆうこう",
    meaning: "Berlaku / Efektif",
    type: "adj-na",
    example: "有効な方法だ。",
    trans: "Metode yang efektif.",
  },
  {
    jp: "優先",
    reading: "ゆうせん",
    meaning: "Prioritas",
    type: "noun",
    example: "安全を優先する。",
    trans: "Memprioritaskan keselamatan.",
  },
  {
    jp: "誘導",
    reading: "ゆうどう",
    meaning: "Memandu / Mengarahkan",
    type: "noun",
    example: "客を誘導する。",
    trans: "Memandu tamu.",
  },
  {
    jp: "誘惑",
    reading: "ゆうわく",
    meaning: "Godaan",
    type: "noun",
    example: "誘惑に負ける。",
    trans: "Kalah pada godaan.",
  },
  {
    jp: "行方",
    reading: "ゆくえ",
    meaning: "Keberadaan / Ke mana perginya",
    type: "noun",
    example: "行方が分からない。",
    trans: "Tidak diketahui keberadaannya.",
  },
  {
    jp: "揺さぶる",
    reading: "ゆさぶる",
    meaning: "Mengguncang",
    type: "verb",
    example: "木を揺さぶる。",
    trans: "Mengguncang pohon.",
  },
  {
    jp: "緩い",
    reading: "ゆるい",
    meaning: "Longgar / Kendur",
    type: "adj-i",
    example: "ネジが緩い。",
    trans: "Sekrupnya longgar.",
  },
  {
    jp: "許す",
    reading: "ゆるす",
    meaning: "Memaafkan / Mengizinkan",
    type: "verb",
    example: "失敗を許す。",
    trans: "Memaafkan kesalahan.",
  },
  {
    jp: "揺れる",
    reading: "ゆれる",
    meaning: "Bergoyang",
    type: "verb",
    example: "地面が揺れる。",
    trans: "Tanah bergoyang.",
  },
  {
    jp: "余計",
    reading: "よけい",
    meaning: "Berlebihan / Tidak perlu",
    type: "adj-na",
    example: "余計なお世話だ。",
    trans: "Ini kepedulian yang tidak perlu.",
  },
  {
    jp: "よそ見",
    reading: "よそみ",
    meaning: "Melihat ke arah lain / Lengah",
    type: "noun",
    example: "よそ見をして転ぶ。",
    trans: "Terjatuh karena lengah melihat ke arah lain.",
  },
  {
    jp: "余地",
    reading: "よち",
    meaning: "Ruang / Kesempatan",
    type: "noun",
    example: "改善の余地がある。",
    trans: "Ada ruang untuk perbaikan.",
  },
  {
    jp: "予測",
    reading: "よそく",
    meaning: "Prediksi",
    type: "noun",
    example: "将来を予測する。",
    trans: "Memprediksi masa depan.",
  },
  {
    jp: "呼びかける",
    reading: "よびかける",
    meaning: "Menyerukan",
    type: "verb",
    example: "協力を呼びかける。",
    trans: "Menyerukan kerjasama.",
  },
  {
    jp: "余裕",
    reading: "よゆう",
    meaning: "Kelonggaran / Kelapangan",
    type: "noun",
    example: "時間に余裕がある。",
    trans: "Ada kelonggaran waktu.",
  },
  {
    jp: "宜しい",
    reading: "よろしい",
    meaning: "Baik / Boleh (sopan)",
    type: "adj-i",
    example: "こちらでよろしいですか。",
    trans: "Apakah ini sudah baik?",
  },
  {
    jp: "喜ばしい",
    reading: "よろこばしい",
    meaning: "Menggembirakan",
    type: "adj-i",
    example: "喜ばしい知らせだ。",
    trans: "Kabar yang menggembirakan.",
  },
  {
    jp: "理屈",
    reading: "りくつ",
    meaning: "Logika / Alasan",
    type: "noun",
    example: "理屈を言う。",
    trans: "Mengemukakan alasan logis.",
  },
  {
    jp: "利益",
    reading: "りえき",
    meaning: "Keuntungan",
    type: "noun",
    example: "利益を上げる。",
    trans: "Meningkatkan keuntungan.",
  },
  {
    jp: "利害",
    reading: "りがい",
    meaning: "Untung rugi / Kepentingan",
    type: "noun",
    example: "利害が一致する。",
    trans: "Kepentingannya sejalan.",
  },
  {
    jp: "理想",
    reading: "りそう",
    meaning: "Ideal",
    type: "noun",
    example: "理想の生活を送る。",
    trans: "Menjalani hidup yang ideal.",
  },
  {
    jp: "立証",
    reading: "りっしょう",
    meaning: "Pembuktian",
    type: "noun",
    example: "事実を立証する。",
    trans: "Membuktikan fakta.",
  },
  {
    jp: "略す",
    reading: "りゃくす",
    meaning: "Menyingkat",
    type: "verb",
    example: "説明を略す。",
    trans: "Menyingkat penjelasan.",
  },
  {
    jp: "領域",
    reading: "りょういき",
    meaning: "Wilayah / Ranah",
    type: "noun",
    example: "研究の領域を広げる。",
    trans: "Memperluas ranah penelitian.",
  },
  {
    jp: "了承",
    reading: "りょうしょう",
    meaning: "Persetujuan / Pemahaman",
    type: "noun",
    example: "条件を了承する。",
    trans: "Menyetujui persyaratan.",
  },
  {
    jp: "領収書",
    reading: "りょうしゅうしょ",
    meaning: "Kuitansi",
    type: "noun",
    example: "領収書をもらう。",
    trans: "Meminta kuitansi.",
  },
  {
    jp: "類似",
    reading: "るいじ",
    meaning: "Kemiripan",
    type: "noun",
    example: "類似の事例がある。",
    trans: "Ada kasus yang mirip.",
  },
  {
    jp: "劣化",
    reading: "れっか",
    meaning: "Penurunan kualitas",
    type: "noun",
    example: "性能が劣化する。",
    trans: "Performa menurun.",
  },
  {
    jp: "連携",
    reading: "れんけい",
    meaning: "Kerja sama / Koordinasi",
    type: "noun",
    example: "他社と連携する。",
    trans: "Berkoordinasi dengan perusahaan lain.",
  },
  {
    jp: "老朽",
    reading: "ろうきゅう",
    meaning: "Usang / Tua dan rusak",
    type: "noun",
    example: "老朽化した建物。",
    trans: "Bangunan yang sudah usang.",
  },
  {
    jp: "労力",
    reading: "ろうりょく",
    meaning: "Tenaga kerja / Usaha",
    type: "noun",
    example: "労力をかける。",
    trans: "Mengerahkan tenaga dan usaha.",
  },
  {
    jp: "露骨",
    reading: "ろこつ",
    meaning: "Terang-terangan / Vulgar",
    type: "adj-na",
    example: "露骨な態度を取る。",
    trans: "Bersikap terang-terangan.",
  },
  {
    jp: "論じる",
    reading: "ろんじる",
    meaning: "Membahas / Mendiskusikan",
    type: "verb",
    example: "問題を論じる。",
    trans: "Membahas masalah.",
  },
  {
    jp: "湧く",
    reading: "わく",
    meaning: "Muncul / Memancar",
    type: "verb",
    example: "興味が湧く。",
    trans: "Rasa tertarik muncul.",
  },
  {
    jp: "分かち合う",
    reading: "わかちあう",
    meaning: "Berbagi bersama",
    type: "verb",
    example: "喜びを分かち合う。",
    trans: "Berbagi kebahagiaan bersama.",
  },
  {
    jp: "訳",
    reading: "わけ",
    meaning: "Alasan / Arti",
    type: "noun",
    example: "訳を説明する。",
    trans: "Menjelaskan alasannya.",
  },
  {
    jp: "わずか",
    reading: "わずか",
    meaning: "Sedikit sekali",
    type: "adv",
    example: "わずかな差で勝つ。",
    trans: "Menang dengan selisih yang sedikit sekali.",
  },
  {
    jp: "煩わしい",
    reading: "わずらわしい",
    meaning: "Merepotkan / Ribet",
    type: "adj-i",
    example: "煩わしい手続きだ。",
    trans: "Prosedur yang merepotkan.",
  },
  {
    jp: "わずらう",
    reading: "わずらう",
    meaning: "Menderita sakit / Cemas",
    type: "verb",
    example: "病を患う。",
    trans: "Menderita suatu penyakit.",
  },
  {
    jp: "詫びる",
    reading: "わびる",
    meaning: "Meminta maaf",
    type: "verb",
    example: "非礼を詫びる。",
    trans: "Meminta maaf atas ketidaksopanan.",
  },
  {
    jp: "割り込む",
    reading: "わりこむ",
    meaning: "Menyerobot / Menyela",
    type: "verb",
    example: "列に割り込む。",
    trans: "Menyerobot antrean.",
  },
  {
    jp: "アプローチ",
    reading: "アプローチ",
    meaning: "Pendekatan",
    type: "noun",
    example: "新しいアプローチを試す。",
    trans: "Mencoba pendekatan baru.",
  },
  {
    jp: "インパクト",
    reading: "インパクト",
    meaning: "Dampak",
    type: "noun",
    example: "強いインパクトを与える。",
    trans: "Memberikan dampak yang kuat.",
  },
  {
    jp: "キャンセル",
    reading: "キャンセル",
    meaning: "Pembatalan",
    type: "noun",
    example: "予約をキャンセルする。",
    trans: "Membatalkan reservasi.",
  },
  {
    jp: "クレーム",
    reading: "クレーム",
    meaning: "Keluhan",
    type: "noun",
    example: "クレームを受ける。",
    trans: "Menerima keluhan.",
  },
  {
    jp: "コスト",
    reading: "コスト",
    meaning: "Biaya",
    type: "noun",
    example: "コストを削減する。",
    trans: "Mengurangi biaya.",
  },
  {
    jp: "シリーズ",
    reading: "シリーズ",
    meaning: "Seri",
    type: "noun",
    example: "人気シリーズを見る。",
    trans: "Menonton seri yang populer.",
  },
  {
    jp: "スムーズ",
    reading: "スムーズ",
    meaning: "Lancar",
    type: "adj-na",
    example: "手続きがスムーズだ。",
    trans: "Prosedurnya lancar.",
  },
  {
    jp: "セールス",
    reading: "セールス",
    meaning: "Penjualan",
    type: "noun",
    example: "セールスの仕事をする。",
    trans: "Bekerja di bidang penjualan.",
  },
  {
    jp: "トラブル",
    reading: "トラブル",
    meaning: "Masalah",
    type: "noun",
    example: "トラブルが起きる。",
    trans: "Masalah terjadi.",
  },
  {
    jp: "バランス",
    reading: "バランス",
    meaning: "Keseimbangan",
    type: "noun",
    example: "バランスを取る。",
    trans: "Menjaga keseimbangan.",
  },
  {
    jp: "パターン",
    reading: "パターン",
    meaning: "Pola",
    type: "noun",
    example: "行動パターンを分析する。",
    trans: "Menganalisis pola perilaku.",
  },
  {
    jp: "プレッシャー",
    reading: "プレッシャー",
    meaning: "Tekanan",
    type: "noun",
    example: "プレッシャーを感じる。",
    trans: "Merasakan tekanan.",
  },
  {
    jp: "ペース",
    reading: "ペース",
    meaning: "Kecepatan / Ritme",
    type: "noun",
    example: "自分のペースで進める。",
    trans: "Melangkah dengan ritme sendiri.",
  },
  {
    jp: "ポイント",
    reading: "ポイント",
    meaning: "Poin / Inti",
    type: "noun",
    example: "重要なポイントを伝える。",
    trans: "Menyampaikan poin penting.",
  },
  {
    jp: "マナー",
    reading: "マナー",
    meaning: "Sopan santun / Etika",
    type: "noun",
    example: "マナーを守る。",
    trans: "Menjaga sopan santun.",
  },
  {
    jp: "メリット",
    reading: "メリット",
    meaning: "Kelebihan / Manfaat",
    type: "noun",
    example: "メリットとデメリットを比べる。",
    trans: "Membandingkan kelebihan dan kekurangan.",
  },
  {
    jp: "リスク",
    reading: "リスク",
    meaning: "Risiko",
    type: "noun",
    example: "リスクを避ける。",
    trans: "Menghindari risiko.",
  },
  {
    jp: "刑事",
    reading: "けいじ",
    meaning: "Detektif / Kriminal",
    type: "noun",
    example: "刑事事件を扱う。",
    trans: "Menangani kasus kriminal.",
  },
  {
    jp: "経由",
    reading: "けいゆ",
    meaning: "Melalui / Transit",
    type: "noun",
    example: "東京経由で行く。",
    trans: "Pergi melalui Tokyo.",
  },
  {
    jp: "計略",
    reading: "けいりゃく",
    meaning: "Siasat / Strategi",
    type: "noun",
    example: "計略を練る。",
    trans: "Menyusun siasat.",
  },
  {
    jp: "怪我",
    reading: "けが",
    meaning: "Cedera / Luka",
    type: "noun",
    example: "怪我をする。",
    trans: "Terluka.",
  },
  {
    jp: "削る",
    reading: "けずる",
    meaning: "Mengurangi / Meraut",
    type: "verb",
    example: "予算を削る。",
    trans: "Mengurangi anggaran.",
  },
  {
    jp: "決断",
    reading: "けつだん",
    meaning: "Keputusan",
    type: "noun",
    example: "決断を下す。",
    trans: "Mengambil keputusan.",
  },
  {
    jp: "けれども",
    reading: "けれども",
    meaning: "Tetapi",
    type: "adv",
    example: "頑張った、けれども負けた。",
    trans: "Sudah berusaha, tapi tetap kalah.",
  },
  {
    jp: "権威",
    reading: "けんい",
    meaning: "Otoritas / Wewenang",
    type: "noun",
    example: "権威を持つ人物。",
    trans: "Sosok yang punya otoritas.",
  },
  {
    jp: "見解",
    reading: "けんかい",
    meaning: "Pandangan / Opini",
    type: "noun",
    example: "見解を述べる。",
    trans: "Menyampaikan pandangan.",
  },
  {
    jp: "健全",
    reading: "けんぜん",
    meaning: "Sehat / Sound",
    type: "adj-na",
    example: "健全な経営を行う。",
    trans: "Menjalankan manajemen yang sehat.",
  },
  {
    jp: "謙虚",
    reading: "けんきょ",
    meaning: "Rendah hati",
    type: "adj-na",
    example: "謙虚な態度を持つ。",
    trans: "Memiliki sikap rendah hati.",
  },
  {
    jp: "権利",
    reading: "けんり",
    meaning: "Hak",
    type: "noun",
    example: "権利を主張する。",
    trans: "Menuntut hak.",
  },
  {
    jp: "小型",
    reading: "こがた",
    meaning: "Ukuran kecil",
    type: "noun",
    example: "小型のカメラを買う。",
    trans: "Membeli kamera ukuran kecil.",
  },
  {
    jp: "抗議",
    reading: "こうぎ",
    meaning: "Protes",
    type: "noun",
    example: "決定に抗議する。",
    trans: "Memprotes keputusan.",
  },
  {
    jp: "貢献",
    reading: "こうけん",
    meaning: "Kontribusi",
    type: "noun",
    example: "社会に貢献する。",
    trans: "Berkontribusi pada masyarakat.",
  },
  {
    jp: "交渉",
    reading: "こうしょう",
    meaning: "Negosiasi",
    type: "noun",
    example: "価格を交渉する。",
    trans: "Menegosiasikan harga.",
  },
  {
    jp: "強盗",
    reading: "ごうとう",
    meaning: "Perampokan",
    type: "noun",
    example: "強盗事件が起きた。",
    trans: "Terjadi kasus perampokan.",
  },
  {
    jp: "克服",
    reading: "こくふく",
    meaning: "Mengatasi",
    type: "noun",
    example: "困難を克服する。",
    trans: "Mengatasi kesulitan.",
  },
  {
    jp: "心当たり",
    reading: "こころあたり",
    meaning: "Petunjuk / Dugaan",
    type: "noun",
    example: "心当たりがない。",
    trans: "Tidak punya petunjuk sama sekali.",
  },
  {
    jp: "心得る",
    reading: "こころえる",
    meaning: "Memahami / Menguasai",
    type: "verb",
    example: "礼儀を心得る。",
    trans: "Memahami sopan santun.",
  },
  {
    jp: "心掛ける",
    reading: "こころがける",
    meaning: "Selalu berusaha",
    type: "verb",
    example: "健康に心掛ける。",
    trans: "Selalu berusaha menjaga kesehatan.",
  },
  {
    jp: "腰",
    reading: "こし",
    meaning: "Pinggang",
    type: "noun",
    example: "腰が痛い。",
    trans: "Pinggang sakit.",
  },
  {
    jp: "誇張",
    reading: "こちょう",
    meaning: "Melebih-lebihkan",
    type: "noun",
    example: "話を誇張する。",
    trans: "Melebih-lebihkan cerita.",
  },
  {
    jp: "拘る",
    reading: "こだわる",
    meaning: "Sangat memperhatikan / Terpaku",
    type: "verb",
    example: "味にこだわる。",
    trans: "Sangat memperhatikan rasa.",
  },
  {
    jp: "国産",
    reading: "こくさん",
    meaning: "Produksi dalam negeri",
    type: "noun",
    example: "国産の野菜を選ぶ。",
    trans: "Memilih sayur produksi dalam negeri.",
  },
  {
    jp: "小言",
    reading: "こごと",
    meaning: "Omelan",
    type: "noun",
    example: "小言を言う。",
    trans: "Mengomel.",
  },
  {
    jp: "快い",
    reading: "こころよい",
    meaning: "Menyenangkan",
    type: "adj-i",
    example: "快い返事をもらう。",
    trans: "Mendapat jawaban yang menyenangkan.",
  },
  {
    jp: "越える",
    reading: "こえる",
    meaning: "Melewati / Melampaui",
    type: "verb",
    example: "山を越える。",
    trans: "Melewati gunung.",
  },
  {
    jp: "焦がす",
    reading: "こがす",
    meaning: "Menghanguskan",
    type: "verb",
    example: "パンを焦がす。",
    trans: "Menghanguskan roti.",
  },
  {
    jp: "凍る",
    reading: "こおる",
    meaning: "Membeku",
    type: "verb",
    example: "水が凍る。",
    trans: "Air membeku.",
  },
  {
    jp: "呼吸",
    reading: "こきゅう",
    meaning: "Pernapasan",
    type: "noun",
    example: "深く呼吸する。",
    trans: "Bernapas dalam-dalam.",
  },
  {
    jp: "国籍",
    reading: "こくせき",
    meaning: "Kewarganegaraan",
    type: "noun",
    example: "国籍を取得する。",
    trans: "Memperoleh kewarganegaraan.",
  },
  {
    jp: "焦げる",
    reading: "こげる",
    meaning: "Gosong / Hangus",
    type: "verb",
    example: "肉が焦げる。",
    trans: "Daging jadi gosong.",
  },
  {
    jp: "心地よい",
    reading: "ここちよい",
    meaning: "Nyaman",
    type: "adj-i",
    example: "心地よい風が吹く。",
    trans: "Angin sepoi yang nyaman berhembus.",
  },
  {
    jp: "五感",
    reading: "ごかん",
    meaning: "Panca indra",
    type: "noun",
    example: "五感を使って楽しむ。",
    trans: "Menikmati dengan panca indra.",
  },
  {
    jp: "極端",
    reading: "きょくたん",
    meaning: "Ekstrem",
    type: "adj-na",
    example: "極端な意見だ。",
    trans: "Pendapat yang ekstrem.",
  },
  {
    jp: "困難",
    reading: "こんなん",
    meaning: "Kesulitan",
    type: "adj-na",
    example: "困難な状況に陥る。",
    trans: "Terjebak dalam situasi sulit.",
  },
  {
    jp: "根拠",
    reading: "こんきょ",
    meaning: "Dasar / Alasan",
    type: "noun",
    example: "根拠のない噂だ。",
    trans: "Rumor yang tidak berdasar.",
  },
  {
    jp: "混乱",
    reading: "こんらん",
    meaning: "Kekacauan",
    type: "noun",
    example: "会場が混乱する。",
    trans: "Tempat acara menjadi kacau.",
  },
  {
    jp: "混同",
    reading: "こんどう",
    meaning: "Kekeliruan / Tertukar",
    type: "noun",
    example: "二つを混同する。",
    trans: "Menganggap dua hal sebagai satu (tertukar).",
  },
  {
    jp: "相変わらず",
    reading: "あいかわらず",
    meaning: "Seperti biasa",
    type: "adv",
    example: "彼は相変わらず元気だ。",
    trans: "Dia seperti biasa sehat-sehat saja.",
  },
  {
    jp: "挨拶",
    reading: "あいさつ",
    meaning: "Salam / Sapaan",
    type: "noun",
    example: "朝の挨拶をする。",
    trans: "Memberi salam pagi.",
  },
  {
    jp: "相手",
    reading: "あいて",
    meaning: "Lawan / Pasangan bicara",
    type: "noun",
    example: "相手の意見を聞く。",
    trans: "Mendengarkan pendapat lawan bicara.",
  },
  {
    jp: "明らか",
    reading: "あきらか",
    meaning: "Jelas / Nyata",
    type: "adj-na",
    example: "原因は明らかだ。",
    trans: "Penyebabnya sudah jelas.",
  },
  {
    jp: "飽きる",
    reading: "あきる",
    meaning: "Bosan",
    type: "verb",
    example: "同じ料理に飽きる。",
    trans: "Bosan dengan masakan yang sama.",
  },
  {
    jp: "浅い",
    reading: "あさい",
    meaning: "Dangkal",
    type: "adj-i",
    example: "この川は浅い。",
    trans: "Sungai ini dangkal.",
  },
  {
    jp: "焦る",
    reading: "あせる",
    meaning: "Terburu-buru / Panik",
    type: "verb",
    example: "時間がなくて焦る。",
    trans: "Panik karena tidak ada waktu.",
  },
  {
    jp: "扱う",
    reading: "あつかう",
    meaning: "Menangani",
    type: "verb",
    example: "荷物を丁寧に扱う。",
    trans: "Menangani barang dengan hati-hati.",
  },
  {
    jp: "厚かましい",
    reading: "あつかましい",
    meaning: "Tidak tahu malu",
    type: "adj-i",
    example: "厚かましいお願いですが。",
    trans: "Ini permintaan yang tidak tahu malu.",
  },
  {
    jp: "扱い",
    reading: "あつかい",
    meaning: "Perlakuan / Penanganan",
    type: "noun",
    example: "客の扱いが上手だ。",
    trans: "Pandai melayani pelanggan.",
  },
  {
    jp: "圧倒的",
    reading: "あっとうてき",
    meaning: "Luar biasa / Dominan",
    type: "adj-na",
    example: "圧倒的な差で勝った。",
    trans: "Menang dengan selisih yang luar biasa.",
  },
  {
    jp: "誤り",
    reading: "あやまり",
    meaning: "Kesalahan",
    type: "noun",
    example: "誤りを直す。",
    trans: "Memperbaiki kesalahan.",
  },
  {
    jp: "過ち",
    reading: "あやまち",
    meaning: "Kekeliruan",
    type: "noun",
    example: "過ちを認める。",
    trans: "Mengakui kekeliruan.",
  },
  {
    jp: "怪しい",
    reading: "あやしい",
    meaning: "Mencurigakan",
    type: "adj-i",
    example: "あの人は怪しい。",
    trans: "Orang itu mencurigakan.",
  },
  {
    jp: "荒い",
    reading: "あらい",
    meaning: "Kasar",
    type: "adj-i",
    example: "言葉が荒い。",
    trans: "Kata-katanya kasar.",
  },
  {
    jp: "争う",
    reading: "あらそう",
    meaning: "Bertengkar / Bersaing",
    type: "verb",
    example: "順位を争う。",
    trans: "Bersaing memperebutkan peringkat.",
  },
  {
    jp: "表す",
    reading: "あらわす",
    meaning: "Menyatakan",
    type: "verb",
    example: "気持ちを表す。",
    trans: "Menyatakan perasaan.",
  },
  {
    jp: "現れる",
    reading: "あらわれる",
    meaning: "Muncul",
    type: "verb",
    example: "太陽が現れた。",
    trans: "Matahari muncul.",
  },
  {
    jp: "有難い",
    reading: "ありがたい",
    meaning: "Bersyukur / Berterima kasih",
    type: "adj-i",
    example: "ご協力、大変有難いです。",
    trans: "Sangat berterima kasih atas kerjasamanya.",
  },
  {
    jp: "或いは",
    reading: "あるいは",
    meaning: "Atau mungkin",
    type: "adv",
    example: "或いは彼は来ないかもしれない。",
    trans: "Mungkin saja dia tidak akan datang.",
  },
  {
    jp: "案外",
    reading: "あんがい",
    meaning: "Di luar dugaan",
    type: "adv",
    example: "案外簡単だった。",
    trans: "Ternyata di luar dugaan mudah.",
  },
  {
    jp: "案の定",
    reading: "あんのじょう",
    meaning: "Seperti dugaan",
    type: "adv",
    example: "案の定、雨が降った。",
    trans: "Seperti dugaan, hujan turun.",
  },
  {
    jp: "以下",
    reading: "いか",
    meaning: "Di bawah / Berikut",
    type: "noun",
    example: "五歳以下は無料。",
    trans: "Di bawah lima tahun gratis.",
  },
  {
    jp: "維持",
    reading: "いじ",
    meaning: "Mempertahankan",
    type: "noun",
    example: "健康を維持する。",
    trans: "Menjaga kesehatan.",
  },
  {
    jp: "意外",
    reading: "いがい",
    meaning: "Tak terduga",
    type: "adj-na",
    example: "意外な結果だった。",
    trans: "Hasilnya tak terduga.",
  },
  {
    jp: "以外",
    reading: "いがい",
    meaning: "Selain",
    type: "noun",
    example: "彼以外みんな来た。",
    trans: "Selain dia, semua datang.",
  },
  {
    jp: "いかに",
    reading: "いかに",
    meaning: "Bagaimana / Betapa",
    type: "adv",
    example: "いかに難しいか分かる。",
    trans: "Aku paham betapa sulitnya.",
  },
  {
    jp: "遺憾",
    reading: "いかん",
    meaning: "Menyesal / Disayangkan",
    type: "adj-na",
    example: "誠に遺憾に思います。",
    trans: "Sungguh sangat disayangkan.",
  },
  {
    jp: "生き生き",
    reading: "いきいき",
    meaning: "Hidup / Bersemangat",
    type: "adv",
    example: "生き生きと働く。",
    trans: "Bekerja dengan penuh semangat.",
  },
  {
    jp: "行き先",
    reading: "いきさき",
    meaning: "Tujuan",
    type: "noun",
    example: "行き先を確認する。",
    trans: "Memastikan tujuan.",
  },
  {
    jp: "勢い",
    reading: "いきおい",
    meaning: "Momentum / Semangat",
    type: "noun",
    example: "勢いよく飛び出す。",
    trans: "Melompat keluar dengan penuh semangat.",
  },
  {
    jp: "育成",
    reading: "いくせい",
    meaning: "Pembinaan",
    type: "noun",
    example: "人材を育成する。",
    trans: "Membina sumber daya manusia.",
  },
  {
    jp: "移行",
    reading: "いこう",
    meaning: "Peralihan",
    type: "noun",
    example: "新制度に移行する。",
    trans: "Beralih ke sistem baru.",
  },
  {
    jp: "いずれ",
    reading: "いずれ",
    meaning: "Nanti / Cepat atau lambat",
    type: "adv",
    example: "いずれ分かるだろう。",
    trans: "Cepat atau lambat akan mengerti.",
  },
  {
    jp: "依然",
    reading: "いぜん",
    meaning: "Masih tetap",
    type: "adv",
    example: "状況は依然厳しい。",
    trans: "Situasinya masih tetap berat.",
  },
  {
    jp: "至る",
    reading: "いたる",
    meaning: "Sampai pada / Mencapai",
    type: "verb",
    example: "結論に至る。",
    trans: "Mencapai kesimpulan.",
  },
  {
    jp: "一種",
    reading: "いっしゅ",
    meaning: "Semacam / Sejenis",
    type: "noun",
    example: "これも一種の芸術だ。",
    trans: "Ini juga semacam seni.",
  },
  {
    jp: "一斉に",
    reading: "いっせいに",
    meaning: "Secara serentak",
    type: "adv",
    example: "一斉に立ち上がった。",
    trans: "Berdiri secara serentak.",
  },
  {
    jp: "一致",
    reading: "いっち",
    meaning: "Kesesuaian",
    type: "noun",
    example: "意見が一致した。",
    trans: "Pendapat sudah sesuai.",
  },
  {
    jp: "一定",
    reading: "いってい",
    meaning: "Tetap / Konstan",
    type: "adj-na",
    example: "一定の速度で走る。",
    trans: "Berlari dengan kecepatan tetap.",
  },
  {
    jp: "一旦",
    reading: "いったん",
    meaning: "Sekali / Sementara",
    type: "adv",
    example: "一旦家に帰る。",
    trans: "Pulang ke rumah sementara.",
  },
  {
    jp: "移動",
    reading: "いどう",
    meaning: "Perpindahan",
    type: "noun",
    example: "電車で移動する。",
    trans: "Berpindah dengan kereta.",
  },
  {
    jp: "田舎",
    reading: "いなか",
    meaning: "Desa / Kampung",
    type: "noun",
    example: "田舎で暮らす。",
    trans: "Tinggal di desa.",
  },
  {
    jp: "違反",
    reading: "いはん",
    meaning: "Pelanggaran",
    type: "noun",
    example: "交通違反をする。",
    trans: "Melakukan pelanggaran lalu lintas.",
  },
  {
    jp: "嫌がる",
    reading: "いやがる",
    meaning: "Enggan",
    type: "verb",
    example: "仕事を嫌がる。",
    trans: "Enggan bekerja.",
  },
  {
    jp: "依頼",
    reading: "いらい",
    meaning: "Permintaan",
    type: "noun",
    example: "仕事を依頼する。",
    trans: "Meminta pekerjaan.",
  },
  {
    jp: "苛立つ",
    reading: "いらだつ",
    meaning: "Kesal",
    type: "verb",
    example: "待たされて苛立つ。",
    trans: "Kesal karena dibiarkan menunggu.",
  },
  {
    jp: "違和感",
    reading: "いわかん",
    meaning: "Rasa janggal",
    type: "noun",
    example: "違和感を覚える。",
    trans: "Merasakan sesuatu yang janggal.",
  },
  {
    jp: "陰気",
    reading: "いんき",
    meaning: "Muram",
    type: "adj-na",
    example: "陰気な雰囲気だ。",
    trans: "Suasananya muram.",
  },
  {
    jp: "印刷",
    reading: "いんさつ",
    meaning: "Cetak",
    type: "noun",
    example: "資料を印刷する。",
    trans: "Mencetak dokumen.",
  },
  {
    jp: "引退",
    reading: "いんたい",
    meaning: "Pensiun",
    type: "noun",
    example: "選手を引退する。",
    trans: "Pensiun sebagai pemain.",
  },
  {
    jp: "植木",
    reading: "うえき",
    meaning: "Tanaman pot",
    type: "noun",
    example: "植木に水をやる。",
    trans: "Menyiram tanaman pot.",
  },
  {
    jp: "浮かべる",
    reading: "うかべる",
    meaning: "Mengapungkan",
    type: "verb",
    example: "船を浮かべる。",
    trans: "Mengapungkan perahu.",
  },
  {
    jp: "浮く",
    reading: "うく",
    meaning: "Mengambang",
    type: "verb",
    example: "油が水に浮く。",
    trans: "Minyak mengambang di air.",
  },
  {
    jp: "受け持つ",
    reading: "うけもつ",
    meaning: "Menangani / Bertanggung jawab",
    type: "verb",
    example: "クラスを受け持つ。",
    trans: "Bertanggung jawab atas kelas.",
  },
  {
    jp: "動かす",
    reading: "うごかす",
    meaning: "Menggerakkan",
    type: "verb",
    example: "機械を動かす。",
    trans: "Menggerakkan mesin.",
  },
  {
    jp: "動き",
    reading: "うごき",
    meaning: "Gerakan",
    type: "noun",
    example: "市場の動きを見る。",
    trans: "Melihat pergerakan pasar.",
  },
  {
    jp: "薄める",
    reading: "うすめる",
    meaning: "Mengencerkan",
    type: "verb",
    example: "ジュースを薄める。",
    trans: "Mengencerkan jus.",
  },
  {
    jp: "薄れる",
    reading: "うすれる",
    meaning: "Memudar",
    type: "verb",
    example: "記憶が薄れる。",
    trans: "Ingatan memudar.",
  },
  {
    jp: "訴える",
    reading: "うったえる",
    meaning: "Menuntut / Mengadu",
    type: "verb",
    example: "痛みを訴える。",
    trans: "Mengeluhkan rasa sakit.",
  },
  {
    jp: "うっとうしい",
    reading: "うっとうしい",
    meaning: "Menjengkelkan / Mendung",
    type: "adj-i",
    example: "うっとうしい天気だ。",
    trans: "Cuaca yang mendung dan bikin malas.",
  },
  {
    jp: "腕前",
    reading: "うでまえ",
    meaning: "Keahlian / Kemampuan",
    type: "noun",
    example: "料理の腕前を披露する。",
    trans: "Menunjukkan keahlian memasak.",
  },
  {
    jp: "うなずく",
    reading: "うなずく",
    meaning: "Mengangguk",
    type: "verb",
    example: "黙ってうなずいた。",
    trans: "Mengangguk diam-diam.",
  },
  {
    jp: "生まれつき",
    reading: "うまれつき",
    meaning: "Sejak lahir / Bawaan",
    type: "adv",
    example: "生まれつき目が悪い。",
    trans: "Matanya buruk sejak lahir.",
  },
  {
    jp: "膿",
    reading: "うみ",
    meaning: "Nanah",
    type: "noun",
    example: "傷口から膿が出る。",
    trans: "Nanah keluar dari luka.",
  },
  {
    jp: "有無",
    reading: "うむ",
    meaning: "Ada tidaknya",
    type: "noun",
    example: "経験の有無を問う。",
    trans: "Menanyakan ada tidaknya pengalaman.",
  },
  {
    jp: "裏切る",
    reading: "うらぎる",
    meaning: "Mengkhianati",
    type: "verb",
    example: "友達を裏切る。",
    trans: "Mengkhianati teman.",
  },
  {
    jp: "占う",
    reading: "うらなう",
    meaning: "Meramal",
    type: "verb",
    example: "運命を占う。",
    trans: "Meramal nasib.",
  },
  {
    jp: "恨む",
    reading: "うらむ",
    meaning: "Dendam",
    type: "verb",
    example: "人を恨む。",
    trans: "Mendendam pada seseorang.",
  },
  {
    jp: "潤う",
    reading: "うるおう",
    meaning: "Menjadi lembab / Makmur",
    type: "verb",
    example: "肌が潤う。",
    trans: "Kulit menjadi lembab.",
  },
  {
    jp: "上回る",
    reading: "うわまわる",
    meaning: "Melebihi",
    type: "verb",
    example: "予想を上回る売上。",
    trans: "Penjualan melebihi prediksi.",
  },
  {
    jp: "運賃",
    reading: "うんちん",
    meaning: "Ongkos angkut",
    type: "noun",
    example: "運賃を値上げする。",
    trans: "Menaikkan ongkos angkut.",
  },
  {
    jp: "運搬",
    reading: "うんぱん",
    meaning: "Pengangkutan",
    type: "noun",
    example: "荷物を運搬する。",
    trans: "Mengangkut barang.",
  },
  {
    jp: "描く",
    reading: "えがく",
    meaning: "Menggambarkan",
    type: "verb",
    example: "未来を描く。",
    trans: "Menggambarkan masa depan.",
  },
  {
    jp: "笑顔",
    reading: "えがお",
    meaning: "Wajah tersenyum",
    type: "noun",
    example: "笑顔で挨拶する。",
    trans: "Menyapa dengan senyum.",
  },
  {
    jp: "餌",
    reading: "えさ",
    meaning: "Makanan hewan / Umpan",
    type: "noun",
    example: "鳥に餌をやる。",
    trans: "Memberi makan burung.",
  },
  {
    jp: "遠慮",
    reading: "えんりょ",
    meaning: "Sungkan",
    type: "noun",
    example: "遠慮なく食べる。",
    trans: "Makan tanpa sungkan.",
  },
  {
    jp: "追いつく",
    reading: "おいつく",
    meaning: "Menyusul",
    type: "verb",
    example: "前の人に追いつく。",
    trans: "Menyusul orang di depan.",
  },
  {
    jp: "応じる",
    reading: "おうじる",
    meaning: "Menanggapi",
    type: "verb",
    example: "要求に応じる。",
    trans: "Menanggapi permintaan.",
  },
  {
    jp: "応募",
    reading: "おうぼ",
    meaning: "Mendaftar",
    type: "noun",
    example: "コンテストに応募する。",
    trans: "Mendaftar lomba.",
  },
  {
    jp: "大幅",
    reading: "おおはば",
    meaning: "Besar-besaran",
    type: "adj-na",
    example: "大幅に値上がりした。",
    trans: "Naik harga secara besar-besaran.",
  },
  {
    jp: "大まか",
    reading: "おおまか",
    meaning: "Kasar / Garis besar",
    type: "adj-na",
    example: "大まかな計画を立てる。",
    trans: "Membuat rencana garis besar.",
  },
  {
    jp: "おおよそ",
    reading: "おおよそ",
    meaning: "Kira-kira",
    type: "adv",
    example: "おおよその金額を教えて。",
    trans: "Beri tahu perkiraan jumlahnya.",
  },
  {
    jp: "補う",
    reading: "おぎなう",
    meaning: "Melengkapi",
    type: "verb",
    example: "不足を補う。",
    trans: "Melengkapi kekurangan.",
  },
  {
    jp: "臆病",
    reading: "おくびょう",
    meaning: "Penakut",
    type: "adj-na",
    example: "臆病な性格だ。",
    trans: "Sifatnya penakut.",
  },
  {
    jp: "怠ける",
    reading: "おこたる",
    meaning: "Bermalas-malasan",
    type: "verb",
    example: "勉強を怠ける。",
    trans: "Bermalas-malasan belajar.",
  },
  {
    jp: "行う",
    reading: "おこなう",
    meaning: "Melaksanakan",
    type: "verb",
    example: "会議を行う。",
    trans: "Melaksanakan rapat.",
  },
  {
    jp: "収まる",
    reading: "おさまる",
    meaning: "Mereda / Muat",
    type: "verb",
    example: "騒ぎが収まる。",
    trans: "Keributan mereda.",
  },
  {
    jp: "押さえる",
    reading: "おさえる",
    meaning: "Menekan",
    type: "verb",
    example: "傷口を押さえる。",
    trans: "Menekan luka.",
  },
  {
    jp: "収める",
    reading: "おさめる",
    meaning: "Mencapai",
    type: "verb",
    example: "成功を収める。",
    trans: "Mencapai kesuksesan.",
  },
  {
    jp: "納める",
    reading: "おさめる",
    meaning: "Membayar / Menyerahkan",
    type: "verb",
    example: "税金を納める。",
    trans: "Membayar pajak.",
  },
  {
    jp: "恐ろしい",
    reading: "おそろしい",
    meaning: "Mengerikan",
    type: "adj-i",
    example: "恐ろしい事件だった。",
    trans: "Kejadian yang mengerikan.",
  },
  {
    jp: "おっしゃる",
    reading: "おっしゃる",
    meaning: "Berkata (sopan)",
    type: "verb",
    example: "先生がおっしゃった通りです。",
    trans: "Sesuai apa yang dikatakan guru.",
  },
  {
    jp: "驚かす",
    reading: "おどろかす",
    meaning: "Mengagetkan",
    type: "verb",
    example: "人を驚かす。",
    trans: "Mengagetkan orang.",
  },
  {
    jp: "衰える",
    reading: "おとろえる",
    meaning: "Melemah",
    type: "verb",
    example: "体力が衰える。",
    trans: "Stamina melemah.",
  },
  {
    jp: "劣る",
    reading: "おとる",
    meaning: "Kalah / Lebih rendah",
    type: "verb",
    example: "品質が劣る。",
    trans: "Kualitasnya lebih rendah.",
  },
  {
    jp: "溺れる",
    reading: "おぼれる",
    meaning: "Tenggelam",
    type: "verb",
    example: "川で溺れる。",
    trans: "Tenggelam di sungai.",
  },
  {
    jp: "重んじる",
    reading: "おもんじる",
    meaning: "Mementingkan",
    type: "verb",
    example: "礼儀を重んじる。",
    trans: "Mementingkan sopan santun.",
  },
  {
    jp: "思いやり",
    reading: "おもいやり",
    meaning: "Kepedulian",
    type: "noun",
    example: "思いやりのある人だ。",
    trans: "Orang yang penuh kepedulian.",
  },
  {
    jp: "表向き",
    reading: "おもてむき",
    meaning: "Secara resmi / Kelihatannya",
    type: "noun",
    example: "表向きは元気そうだ。",
    trans: "Secara resmi terlihat sehat.",
  },
  {
    jp: "赴く",
    reading: "おもむく",
    meaning: "Pergi menuju",
    type: "verb",
    example: "任地に赴く。",
    trans: "Pergi menuju tempat tugas.",
  },
  {
    jp: "主に",
    reading: "おもに",
    meaning: "Terutama",
    type: "adv",
    example: "主に野菜を食べる。",
    trans: "Terutama makan sayur.",
  },
  {
    jp: "面白半分",
    reading: "おもしろはんぶん",
    meaning: "Setengah bercanda",
    type: "adv",
    example: "面白半分でやった。",
    trans: "Melakukannya setengah bercanda.",
  },
  {
    jp: "卸す",
    reading: "おろす",
    meaning: "Menurunkan / Menjual grosir",
    type: "verb",
    example: "荷物を下ろす。",
    trans: "Menurunkan barang.",
  },
  {
    jp: "恩恵",
    reading: "おんけい",
    meaning: "Anugerah / Manfaat",
    type: "noun",
    example: "自然の恩恵を受ける。",
    trans: "Menerima anugerah alam.",
  },
  {
    jp: "温暖",
    reading: "おんだん",
    meaning: "Hangat (iklim)",
    type: "adj-na",
    example: "地球が温暖化する。",
    trans: "Bumi mengalami pemanasan.",
  },
  {
    jp: "解雇",
    reading: "かいこ",
    meaning: "Pemecatan",
    type: "noun",
    example: "社員を解雇する。",
    trans: "Memecat karyawan.",
  },
  {
    jp: "解決",
    reading: "かいけつ",
    meaning: "Penyelesaian",
    type: "noun",
    example: "問題を解決する。",
    trans: "Menyelesaikan masalah.",
  },
  {
    jp: "解散",
    reading: "かいさん",
    meaning: "Pembubaran",
    type: "noun",
    example: "会を解散する。",
    trans: "Membubarkan organisasi.",
  },
  {
    jp: "改善",
    reading: "かいぜん",
    meaning: "Perbaikan",
    type: "noun",
    example: "環境を改善する。",
    trans: "Memperbaiki lingkungan.",
  },
  {
    jp: "解釈",
    reading: "かいしゃく",
    meaning: "Interpretasi",
    type: "noun",
    example: "文章を解釈する。",
    trans: "Menginterpretasi kalimat.",
  },
  {
    jp: "解消",
    reading: "かいしょう",
    meaning: "Penghapusan",
    type: "noun",
    example: "ストレスを解消する。",
    trans: "Menghilangkan stres.",
  },
  {
    jp: "改正",
    reading: "かいせい",
    meaning: "Revisi",
    type: "noun",
    example: "法律を改正する。",
    trans: "Merevisi undang-undang.",
  },
  {
    jp: "回復",
    reading: "かいふく",
    meaning: "Pemulihan",
    type: "noun",
    example: "体力が回復する。",
    trans: "Stamina pulih.",
  },
  {
    jp: "改良",
    reading: "かいりょう",
    meaning: "Perbaikan / Penyempurnaan",
    type: "noun",
    example: "製品を改良する。",
    trans: "Menyempurnakan produk.",
  },
  {
    jp: "飼う",
    reading: "かう",
    meaning: "Memelihara",
    type: "verb",
    example: "犬を飼う。",
    trans: "Memelihara anjing.",
  },
  {
    jp: "輝く",
    reading: "かがやく",
    meaning: "Bersinar",
    type: "verb",
    example: "星が輝く。",
    trans: "Bintang bersinar.",
  },
  {
    jp: "限る",
    reading: "かぎる",
    meaning: "Membatasi",
    type: "verb",
    example: "人数を限る。",
    trans: "Membatasi jumlah orang.",
  },
  {
    jp: "架空",
    reading: "かくう",
    meaning: "Fiktif / Khayalan",
    type: "adj-na",
    example: "架空の人物だ。",
    trans: "Tokoh fiktif.",
  },
  {
    jp: "隠す",
    reading: "かくす",
    meaning: "Menyembunyikan",
    type: "verb",
    example: "真実を隠す。",
    trans: "Menyembunyikan kebenaran.",
  },
  {
    jp: "確認",
    reading: "かくにん",
    meaning: "Konfirmasi",
    type: "noun",
    example: "予定を確認する。",
    trans: "Mengonfirmasi jadwal.",
  },
  {
    jp: "確保",
    reading: "かくほ",
    meaning: "Menjamin / Mengamankan",
    type: "noun",
    example: "席を確保する。",
    trans: "Mengamankan tempat duduk.",
  },
  {
    jp: "欠ける",
    reading: "かける",
    meaning: "Retak / Kurang",
    type: "verb",
    example: "コップが欠ける。",
    trans: "Gelas retak.",
  },
  {
    jp: "加減",
    reading: "かげん",
    meaning: "Kondisi / Tingkat",
    type: "noun",
    example: "体の加減が悪い。",
    trans: "Kondisi badan kurang baik.",
  },
  {
    jp: "囲む",
    reading: "かこむ",
    meaning: "Mengelilingi",
    type: "verb",
    example: "家を囲む。",
    trans: "Mengelilingi rumah.",
  },
  {
    jp: "重なる",
    reading: "かさなる",
    meaning: "Bertumpuk",
    type: "verb",
    example: "予定が重なる。",
    trans: "Jadwal bertumpuk.",
  },
  {
    jp: "重ねる",
    reading: "かさねる",
    meaning: "Menumpuk",
    type: "verb",
    example: "本を重ねる。",
    trans: "Menumpuk buku.",
  },
  {
    jp: "稼ぐ",
    reading: "かせぐ",
    meaning: "Mencari nafkah",
    type: "verb",
    example: "お金を稼ぐ。",
    trans: "Mencari uang.",
  },
  {
    jp: "固まる",
    reading: "かたまる",
    meaning: "Mengeras",
    type: "verb",
    example: "セメントが固まる。",
    trans: "Semen mengeras.",
  },
  {
    jp: "片付く",
    reading: "かたづく",
    meaning: "Beres",
    type: "verb",
    example: "部屋が片付く。",
    trans: "Kamar menjadi beres.",
  },
  {
    jp: "傾く",
    reading: "かたむく",
    meaning: "Miring",
    type: "verb",
    example: "建物が傾く。",
    trans: "Bangunan miring.",
  },
  {
    jp: "勝手",
    reading: "かって",
    meaning: "Seenaknya",
    type: "adj-na",
    example: "勝手に決める。",
    trans: "Memutuskan seenaknya.",
  },
  {
    jp: "活動",
    reading: "かつどう",
    meaning: "Aktivitas",
    type: "noun",
    example: "ボランティア活動をする。",
    trans: "Melakukan kegiatan sukarela.",
  },
  {
    jp: "活躍",
    reading: "かつやく",
    meaning: "Berperan aktif",
    type: "noun",
    example: "世界で活躍する。",
    trans: "Berperan aktif di dunia.",
  },
  {
    jp: "かつて",
    reading: "かつて",
    meaning: "Dahulu",
    type: "adv",
    example: "かつてここは森だった。",
    trans: "Dahulu di sini adalah hutan.",
  },
  {
    jp: "必ずしも",
    reading: "かならずしも",
    meaning: "Belum tentu",
    type: "adv",
    example: "必ずしも正しいとは限らない。",
    trans: "Belum tentu benar.",
  },
  {
    jp: "加入",
    reading: "かにゅう",
    meaning: "Bergabung",
    type: "noun",
    example: "保険に加入する。",
    trans: "Bergabung asuransi.",
  },
  {
    jp: "可能",
    reading: "かのう",
    meaning: "Memungkinkan",
    type: "adj-na",
    example: "参加が可能だ。",
    trans: "Bisa untuk ikut serta.",
  },
  {
    jp: "我慢",
    reading: "がまん",
    meaning: "Menahan diri",
    type: "noun",
    example: "痛みを我慢する。",
    trans: "Menahan rasa sakit.",
  },
  {
    jp: "空っぽ",
    reading: "からっぽ",
    meaning: "Kosong",
    type: "adj-na",
    example: "財布が空っぽだ。",
    trans: "Dompet kosong.",
  },
  {
    jp: "刈る",
    reading: "かる",
    meaning: "Memotong (rumput)",
    type: "verb",
    example: "芝を刈る。",
    trans: "Memotong rumput.",
  },
  {
    jp: "枯れる",
    reading: "かれる",
    meaning: "Layu / Kering",
    type: "verb",
    example: "花が枯れる。",
    trans: "Bunga layu.",
  },
  {
    jp: "為替",
    reading: "かわせ",
    meaning: "Kurs",
    type: "noun",
    example: "為替レートが変わる。",
    trans: "Kurs berubah.",
  },
  {
    jp: "関する",
    reading: "かんする",
    meaning: "Berkaitan dengan",
    type: "verb",
    example: "仕事に関する質問。",
    trans: "Pertanyaan terkait pekerjaan.",
  },
  {
    jp: "完成",
    reading: "かんせい",
    meaning: "Penyelesaian",
    type: "noun",
    example: "作品が完成した。",
    trans: "Karya telah selesai.",
  },
  {
    jp: "感想",
    reading: "かんそう",
    meaning: "Kesan",
    type: "noun",
    example: "感想を述べる。",
    trans: "Menyampaikan kesan.",
  },
  {
    jp: "感覚",
    reading: "かんかく",
    meaning: "Perasaan / Indra",
    type: "noun",
    example: "時間の感覚を失う。",
    trans: "Kehilangan rasa waktu.",
  },
  {
    jp: "観察",
    reading: "かんさつ",
    meaning: "Pengamatan",
    type: "noun",
    example: "昆虫を観察する。",
    trans: "Mengamati serangga.",
  },
  {
    jp: "乾燥",
    reading: "かんそう",
    meaning: "Kekeringan",
    type: "noun",
    example: "空気が乾燥する。",
    trans: "Udara kering.",
  },
  {
    jp: "感謝",
    reading: "かんしゃ",
    meaning: "Rasa syukur",
    type: "noun",
    example: "支援に感謝する。",
    trans: "Berterima kasih atas bantuan.",
  },
  {
    jp: "関心",
    reading: "かんしん",
    meaning: "Minat",
    type: "noun",
    example: "政治に関心がある。",
    trans: "Berminat pada politik.",
  },
  {
    jp: "完全",
    reading: "かんぜん",
    meaning: "Sempurna",
    type: "adj-na",
    example: "完全に理解する。",
    trans: "Memahami secara sempurna.",
  },
  {
    jp: "勧誘",
    reading: "かんゆう",
    meaning: "Ajakan",
    type: "noun",
    example: "入会を勧誘する。",
    trans: "Mengajak untuk bergabung.",
  },
  {
    jp: "記憶",
    reading: "きおく",
    meaning: "Ingatan",
    type: "noun",
    example: "記憶をたどる。",
    trans: "Menelusuri ingatan.",
  },
  {
    jp: "危機",
    reading: "きき",
    meaning: "Krisis",
    type: "noun",
    example: "危機に直面する。",
    trans: "Menghadapi krisis.",
  },
  {
    jp: "規則",
    reading: "きそく",
    meaning: "Peraturan",
    type: "noun",
    example: "規則を守る。",
    trans: "Mematuhi peraturan.",
  },
  {
    jp: "期待",
    reading: "きたい",
    meaning: "Harapan",
    type: "noun",
    example: "成功を期待する。",
    trans: "Mengharapkan kesuksesan.",
  },
  {
    jp: "鍛える",
    reading: "きたえる",
    meaning: "Melatih",
    type: "verb",
    example: "体を鍛える。",
    trans: "Melatih tubuh.",
  },
  {
    jp: "貴重",
    reading: "きちょう",
    meaning: "Berharga",
    type: "adj-na",
    example: "貴重な経験。",
    trans: "Pengalaman yang berharga.",
  },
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
  {
    jp: "当り",
    reading: "あたり",
    meaning: "Keberhasilan / Kena",
    type: "noun",
    example: "この店は当りだ。",
    trans: "Toko ini pilihan yang tepat.",
  },
  {
    jp: "アップ",
    reading: "アップ",
    meaning: "Naik / Meningkat",
    type: "noun",
    example: "レベルアップする。",
    trans: "Meningkatkan level.",
  },
  {
    jp: "宛てる",
    reading: "あてる",
    meaning: "Menujukan (surat)",
    type: "verb",
    example: "手紙を彼に宛てる。",
    trans: "Menujukan surat kepadanya.",
  },
  {
    jp: "アンケート",
    reading: "アンケート",
    meaning: "Survei / Angket",
    type: "noun",
    example: "アンケートに答える。",
    trans: "Mengisi survei.",
  },
  {
    jp: "医院",
    reading: "いいん",
    meaning: "Klinik dokter",
    type: "noun",
    example: "医院で診てもらう。",
    trans: "Diperiksa di klinik.",
  },
  {
    jp: "怒り",
    reading: "いかり",
    meaning: "Kemarahan",
    type: "noun",
    example: "怒りを感じる。",
    trans: "Merasakan kemarahan.",
  },
  {
    jp: "意地",
    reading: "いじ",
    meaning: "Sifat keras kepala",
    type: "noun",
    example: "意地を張る。",
    trans: "Bersikeras/keras kepala.",
  },
  {
    jp: "傷める",
    reading: "いためる",
    meaning: "Melukai / Merusak",
    type: "verb",
    example: "腰を傷める。",
    trans: "Melukai pinggang.",
  },
  {
    jp: "炒める",
    reading: "いためる",
    meaning: "Menumis",
    type: "verb",
    example: "野菜を炒める。",
    trans: "Menumis sayur.",
  },
  {
    jp: "一帯",
    reading: "いったい",
    meaning: "Seluruh kawasan",
    type: "noun",
    example: "この一帯は静かだ。",
    trans: "Kawasan ini tenang.",
  },
  {
    jp: "異動",
    reading: "いどう",
    meaning: "Mutasi kerja",
    type: "noun",
    example: "異動が決まった。",
    trans: "Mutasi sudah diputuskan.",
  },
  {
    jp: "衣料",
    reading: "いりょう",
    meaning: "Pakaian",
    type: "noun",
    example: "衣料品を買う。",
    trans: "Membeli produk pakaian.",
  },
  {
    jp: "渦",
    reading: "うず",
    meaning: "Pusaran",
    type: "noun",
    example: "渦が起きる。",
    trans: "Pusaran terjadi.",
  },
  {
    jp: "埋まる",
    reading: "うまる",
    meaning: "Terkubur / Terisi penuh",
    type: "verb",
    example: "駐車場が埋まる。",
    trans: "Tempat parkir terisi penuh.",
  },
  {
    jp: "産む",
    reading: "うむ",
    meaning: "Melahirkan",
    type: "verb",
    example: "赤ちゃんを産む。",
    trans: "Melahirkan bayi.",
  },
  {
    jp: "縁",
    reading: "えん",
    meaning: "Jodoh / Keterkaitan",
    type: "noun",
    example: "縁を感じる。",
    trans: "Merasakan ada jodoh/keterkaitan.",
  },
  {
    jp: "尾",
    reading: "お",
    meaning: "Ekor",
    type: "noun",
    example: "犬の尾を触る。",
    trans: "Menyentuh ekor anjing.",
  },
  {
    jp: "遅れ",
    reading: "おくれ",
    meaning: "Keterlambatan",
    type: "noun",
    example: "電車の遅れ。",
    trans: "Keterlambatan kereta.",
  },
  {
    jp: "教え",
    reading: "おしえ",
    meaning: "Ajaran",
    type: "noun",
    example: "先生の教えを守る。",
    trans: "Menjaga ajaran guru.",
  },
  {
    jp: "驚き",
    reading: "おどろき",
    meaning: "Kekagetan",
    type: "noun",
    example: "驚きの結果。",
    trans: "Hasil yang mengejutkan.",
  },
  {
    jp: "織る",
    reading: "おる",
    meaning: "Menenun",
    type: "verb",
    example: "布を織る。",
    trans: "Menenun kain.",
  },
  {
    jp: "欠く",
    reading: "かく",
    meaning: "Kurang / Retak",
    type: "verb",
    example: "常識を欠く。",
    trans: "Kurang berakal sehat.",
  },
  {
    jp: "学歴",
    reading: "がくれき",
    meaning: "Riwayat pendidikan",
    type: "noun",
    example: "学歴を書く。",
    trans: "Menulis riwayat pendidikan.",
  },
  {
    jp: "駆ける",
    reading: "かける",
    meaning: "Berlari kencang",
    type: "verb",
    example: "馬が駆ける。",
    trans: "Kuda berlari kencang.",
  },
  {
    jp: "賭ける",
    reading: "かける",
    meaning: "Bertaruh",
    type: "verb",
    example: "お金を賭ける。",
    trans: "Bertaruh dengan uang.",
  },
  {
    jp: "課題",
    reading: "かだい",
    meaning: "Tugas / Masalah",
    type: "noun",
    example: "課題を解決する。",
    trans: "Menyelesaikan masalah.",
  },
  {
    jp: "片付け",
    reading: "かたづけ",
    meaning: "Membereskan",
    type: "noun",
    example: "部屋の片付けをする。",
    trans: "Membereskan kamar.",
  },
  {
    jp: "借り",
    reading: "かり",
    meaning: "Utang / Pinjaman",
    type: "noun",
    example: "借りを返す。",
    trans: "Membayar utang.",
  },
  {
    jp: "狩り",
    reading: "かり",
    meaning: "Berburu",
    type: "noun",
    example: "紅葉狩りに行く。",
    trans: "Pergi melihat dedaunan musim gugur.",
  },
  {
    jp: "管",
    reading: "かん",
    meaning: "Pipa / Selang",
    type: "noun",
    example: "水の管が壊れた。",
    trans: "Pipa air rusak.",
  },
  {
    jp: "癌",
    reading: "がん",
    meaning: "Kanker",
    type: "noun",
    example: "癌になる。",
    trans: "Terkena kanker.",
  },
  {
    jp: "刊行",
    reading: "かんこう",
    meaning: "Penerbitan",
    type: "noun",
    example: "本を刊行する。",
    trans: "Menerbitkan buku.",
  },
  {
    jp: "慣行",
    reading: "かんこう",
    meaning: "Kebiasaan/tradisi",
    type: "noun",
    example: "この慣行を守る。",
    trans: "Menjaga tradisi ini.",
  },
  {
    jp: "歓声",
    reading: "かんせい",
    meaning: "Sorak gembira",
    type: "noun",
    example: "歓声が上がる。",
    trans: "Sorak gembira terdengar.",
  },
  {
    jp: "官僚",
    reading: "かんりょう",
    meaning: "Birokrat",
    type: "noun",
    example: "官僚になる。",
    trans: "Menjadi birokrat.",
  },
  {
    jp: "器官",
    reading: "きかん",
    meaning: "Organ tubuh",
    type: "noun",
    example: "呼吸器官。",
    trans: "Organ pernapasan.",
  },
  {
    jp: "季刊",
    reading: "きかん",
    meaning: "Terbitan triwulan",
    type: "noun",
    example: "季刊誌を読む。",
    trans: "Membaca majalah triwulan.",
  },
  {
    jp: "起源",
    reading: "きげん",
    meaning: "Asal usul",
    type: "noun",
    example: "文化の起源。",
    trans: "Asal usul budaya.",
  },
  {
    jp: "機構",
    reading: "きこう",
    meaning: "Mekanisme / Lembaga",
    type: "noun",
    example: "国際機構。",
    trans: "Lembaga internasional.",
  },
  {
    jp: "築く",
    reading: "きずく",
    meaning: "Membangun",
    type: "verb",
    example: "信頼を築く。",
    trans: "Membangun kepercayaan.",
  },
  {
    jp: "規制",
    reading: "きせい",
    meaning: "Regulasi",
    type: "noun",
    example: "規制を強める。",
    trans: "Memperketat regulasi.",
  },
  {
    jp: "丘陵",
    reading: "きゅうりょう",
    meaning: "Perbukitan",
    type: "noun",
    example: "丘陵地帯。",
    trans: "Kawasan perbukitan.",
  },
  {
    jp: "協議",
    reading: "きょうぎ",
    meaning: "Perundingan",
    type: "noun",
    example: "協議を行う。",
    trans: "Melakukan perundingan.",
  },
  {
    jp: "享受",
    reading: "きょうじゅ",
    meaning: "Menikmati (manfaat)",
    type: "noun",
    example: "自由を享受する。",
    trans: "Menikmati kebebasan.",
  },
  {
    jp: "協調",
    reading: "きょうちょう",
    meaning: "Kerja sama",
    type: "noun",
    example: "協調して働く。",
    trans: "Bekerja dengan kerja sama.",
  },
  {
    jp: "菌",
    reading: "きん",
    meaning: "Kuman / Bakteri",
    type: "noun",
    example: "菌が増える。",
    trans: "Kuman berkembang biak.",
  },
  {
    jp: "近視",
    reading: "きんし",
    meaning: "Rabun jauh",
    type: "noun",
    example: "近視になった。",
    trans: "Terkena rabun jauh.",
  },
  {
    jp: "経緯",
    reading: "けいい",
    meaning: "Kronologi kejadian",
    type: "noun",
    example: "経緯を説明する。",
    trans: "Menjelaskan kronologi.",
  },
  {
    jp: "計器",
    reading: "けいき",
    meaning: "Alat ukur",
    type: "noun",
    example: "計器を確認する。",
    trans: "Memeriksa alat ukur.",
  },
  {
    jp: "契機",
    reading: "けいき",
    meaning: "Kesempatan/pemicu",
    type: "noun",
    example: "成功の契機。",
    trans: "Pemicu kesuksesan.",
  },
  {
    jp: "形態",
    reading: "けいたい",
    meaning: "Bentuk/wujud",
    type: "noun",
    example: "新しい形態。",
    trans: "Bentuk baru.",
  },
  {
    jp: "血管",
    reading: "けっかん",
    meaning: "Pembuluh darah",
    type: "noun",
    example: "血管が詰まる。",
    trans: "Pembuluh darah tersumbat.",
  },
  {
    jp: "決行",
    reading: "けっこう",
    meaning: "Melaksanakan dengan tekad",
    type: "noun",
    example: "計画を決行する。",
    trans: "Melaksanakan rencana.",
  },
  {
    jp: "減少",
    reading: "げんしょう",
    meaning: "Penurunan",
    type: "noun",
    example: "人口が減少する。",
    trans: "Populasi menurun.",
  },
  {
    jp: "公演",
    reading: "こうえん",
    meaning: "Pertunjukan publik",
    type: "noun",
    example: "公演を見る。",
    trans: "Menonton pertunjukan.",
  },
  {
    jp: "後悔",
    reading: "こうかい",
    meaning: "Penyesalan",
    type: "noun",
    example: "後悔している。",
    trans: "Sedang menyesal.",
  },
  {
    jp: "航海",
    reading: "こうかい",
    meaning: "Pelayaran",
    type: "noun",
    example: "航海に出る。",
    trans: "Berangkat berlayar.",
  },
  {
    jp: "拘束",
    reading: "こうそく",
    meaning: "Pembatasan / Penahanan",
    type: "noun",
    example: "時間に拘束される。",
    trans: "Terikat oleh waktu.",
  },
  {
    jp: "荒廃",
    reading: "こうはい",
    meaning: "Kehancuran",
    type: "noun",
    example: "町が荒廃する。",
    trans: "Kota menjadi hancur.",
  },
  {
    jp: "降伏",
    reading: "こうふく",
    meaning: "Menyerah",
    type: "noun",
    example: "敵が降伏する。",
    trans: "Musuh menyerah.",
  },
  {
    jp: "興奮",
    reading: "こうふん",
    meaning: "Kegembiraan / Kegairahan",
    type: "noun",
    example: "興奮して眠れない。",
    trans: "Terlalu bersemangat sampai tidak bisa tidur.",
  },
  {
    jp: "語句",
    reading: "ごく",
    meaning: "Kata dan frasa",
    type: "noun",
    example: "語句を調べる。",
    trans: "Mencari arti kata.",
  },
  {
    jp: "故人",
    reading: "こじん",
    meaning: "Almarhum",
    type: "noun",
    example: "故人を偲ぶ。",
    trans: "Mengenang almarhum.",
  },
  {
    jp: "小銭",
    reading: "こぜに",
    meaning: "Uang receh",
    type: "noun",
    example: "小銭を数える。",
    trans: "Menghitung uang receh.",
  },
  {
    jp: "ことによると",
    reading: "ことによると",
    meaning: "Tergantung situasi/mungkin saja",
    type: "adv",
    example: "ことによると中止かもしれない。",
    trans: "Mungkin saja dibatalkan.",
  },
  {
    jp: "コンテスト",
    reading: "コンテスト",
    meaning: "Kontes",
    type: "noun",
    example: "コンテストに出る。",
    trans: "Mengikuti kontes.",
  },
  {
    jp: "採集",
    reading: "さいしゅう",
    meaning: "Mengumpulkan (spesimen)",
    type: "noun",
    example: "昆虫採集をする。",
    trans: "Mengumpulkan koleksi serangga.",
  },
  {
    jp: "裂ける",
    reading: "さける",
    meaning: "Robek/terbelah",
    type: "verb",
    example: "布が裂ける。",
    trans: "Kainnya robek.",
  },
  {
    jp: "裁く",
    reading: "さばく",
    meaning: "Mengadili",
    type: "verb",
    example: "罪人を裁く。",
    trans: "Mengadili pelaku kejahatan.",
  },
  {
    jp: "酸化",
    reading: "さんか",
    meaning: "Oksidasi",
    type: "noun",
    example: "鉄が酸化する。",
    trans: "Besi teroksidasi.",
  },
  {
    jp: "資格",
    reading: "しかく",
    meaning: "Kualifikasi",
    type: "noun",
    example: "資格を取る。",
    trans: "Mengambil kualifikasi.",
  },
  {
    jp: "視覚",
    reading: "しかく",
    meaning: "Indra penglihatan",
    type: "noun",
    example: "視覚に訴える。",
    trans: "Menarik secara visual.",
  },
  {
    jp: "指揮",
    reading: "しき",
    meaning: "Komando/dirigen",
    type: "noun",
    example: "指揮を執る。",
    trans: "Memegang komando.",
  },
  {
    jp: "磁気",
    reading: "じき",
    meaning: "Magnetisme",
    type: "noun",
    example: "磁気を帯びる。",
    trans: "Mengandung magnet.",
  },
  {
    jp: "磁器",
    reading: "じき",
    meaning: "Porselen",
    type: "noun",
    example: "磁器の皿。",
    trans: "Piring porselen.",
  },
  {
    jp: "自己",
    reading: "じこ",
    meaning: "Diri sendiri",
    type: "noun",
    example: "自己紹介をする。",
    trans: "Memperkenalkan diri.",
  },
  {
    jp: "字体",
    reading: "じたい",
    meaning: "Bentuk huruf",
    type: "noun",
    example: "字体を変える。",
    trans: "Mengubah bentuk huruf.",
  },
  {
    jp: "辞退",
    reading: "じたい",
    meaning: "Menolak dengan sopan",
    type: "noun",
    example: "招待を辞退する。",
    trans: "Menolak undangan dengan sopan.",
  },
  {
    jp: "視点",
    reading: "してん",
    meaning: "Sudut pandang",
    type: "noun",
    example: "違う視点で見る。",
    trans: "Melihat dari sudut pandang berbeda.",
  },
  {
    jp: "脂肪",
    reading: "しぼう",
    meaning: "Lemak",
    type: "noun",
    example: "脂肪を減らす。",
    trans: "Mengurangi lemak.",
  },
  {
    jp: "志望",
    reading: "しぼう",
    meaning: "Cita-cita / Keinginan",
    type: "noun",
    example: "第一志望の大学。",
    trans: "Universitas pilihan pertama.",
  },
  {
    jp: "修飾",
    reading: "しゅうしょく",
    meaning: "Modifikasi (tata bahasa)",
    type: "noun",
    example: "名詞を修飾する。",
    trans: "Memodifikasi kata benda.",
  },
  {
    jp: "私用",
    reading: "しよう",
    meaning: "Kepentingan pribadi",
    type: "noun",
    example: "私用で休む。",
    trans: "Izin karena keperluan pribadi.",
  },
  {
    jp: "仕様",
    reading: "しよう",
    meaning: "Spesifikasi",
    type: "noun",
    example: "製品の仕様。",
    trans: "Spesifikasi produk.",
  },
  {
    jp: "生涯",
    reading: "しょうがい",
    meaning: "Seumur hidup",
    type: "noun",
    example: "生涯忘れない。",
    trans: "Tidak akan lupa seumur hidup.",
  },
  {
    jp: "正体",
    reading: "しょうたい",
    meaning: "Wujud asli/identitas",
    type: "noun",
    example: "正体を隠す。",
    trans: "Menyembunyikan identitas asli.",
  },
  {
    jp: "照明",
    reading: "しょうめい",
    meaning: "Pencahayaan",
    type: "noun",
    example: "照明をつける。",
    trans: "Menyalakan lampu penerangan.",
  },
  {
    jp: "女史",
    reading: "じょし",
    meaning: "Nyonya/Ibu (gelar)",
    type: "noun",
    example: "田中女史。",
    trans: "Nyonya Tanaka.",
  },
  {
    jp: "助詞",
    reading: "じょし",
    meaning: "Partikel (tata bahasa)",
    type: "noun",
    example: "助詞を学ぶ。",
    trans: "Belajar partikel.",
  },
  {
    jp: "ショック",
    reading: "ショック",
    meaning: "Kejut / Shok",
    type: "noun",
    example: "ショックを受ける。",
    trans: "Mendapat kejutan buruk.",
  },
  {
    jp: "進行",
    reading: "しんこう",
    meaning: "Kemajuan/berjalannya",
    type: "noun",
    example: "工事が進行する。",
    trans: "Pekerjaan konstruksi berjalan.",
  },
  {
    jp: "新興",
    reading: "しんこう",
    meaning: "Baru berkembang",
    type: "adj-na",
    example: "新興国。",
    trans: "Negara berkembang baru.",
  },
  {
    jp: "振興",
    reading: "しんこう",
    meaning: "Promosi/pengembangan",
    type: "noun",
    example: "産業振興。",
    trans: "Pengembangan industri.",
  },
  {
    jp: "申告",
    reading: "しんこく",
    meaning: "Pelaporan (pajak dll)",
    type: "noun",
    example: "税金を申告する。",
    trans: "Melaporkan pajak.",
  },
  {
    jp: "真理",
    reading: "しんり",
    meaning: "Kebenaran hakiki",
    type: "noun",
    example: "真理を探る。",
    trans: "Mencari kebenaran.",
  },
  {
    jp: "水洗",
    reading: "すいせん",
    meaning: "Sistem siram air",
    type: "noun",
    example: "水洗トイレ。",
    trans: "Toilet dengan sistem siram.",
  },
  {
    jp: "ストレス",
    reading: "ストレス",
    meaning: "Stres",
    type: "noun",
    example: "ストレスがたまる。",
    trans: "Stres menumpuk.",
  },
  {
    jp: "擦る",
    reading: "する",
    meaning: "Menggosok",
    type: "verb",
    example: "目を擦る。",
    trans: "Menggosok mata.",
  },
  {
    jp: "正規",
    reading: "せいき",
    meaning: "Reguler / Resmi",
    type: "adj-na",
    example: "正規の手続き。",
    trans: "Prosedur resmi.",
  },
  {
    jp: "精巧",
    reading: "せいこう",
    meaning: "Sangat teliti/rumit",
    type: "adj-na",
    example: "精巧な機械。",
    trans: "Mesin yang sangat teliti.",
  },
  {
    jp: "精算",
    reading: "せいさん",
    meaning: "Perhitungan akhir/penyelesaian",
    type: "noun",
    example: "料金を精算する。",
    trans: "Menyelesaikan pembayaran.",
  },
  {
    jp: "成年",
    reading: "せいねん",
    meaning: "Usia dewasa",
    type: "noun",
    example: "成年に達する。",
    trans: "Mencapai usia dewasa.",
  },
  {
    jp: "声明",
    reading: "せいめい",
    meaning: "Pernyataan resmi",
    type: "noun",
    example: "声明を発表する。",
    trans: "Mengumumkan pernyataan resmi.",
  },
  {
    jp: "姓名",
    reading: "せいめい",
    meaning: "Nama lengkap",
    type: "noun",
    example: "姓名を書く。",
    trans: "Menulis nama lengkap.",
  },
  {
    jp: "生理",
    reading: "せいり",
    meaning: "Fisiologi/menstruasi",
    type: "noun",
    example: "生理現象。",
    trans: "Fenomena fisiologis.",
  },
  {
    jp: "選挙",
    reading: "せんきょ",
    meaning: "Pemilihan umum",
    type: "noun",
    example: "選挙に行く。",
    trans: "Pergi memilih.",
  },
  {
    jp: "先行",
    reading: "せんこう",
    meaning: "Mendahului",
    type: "noun",
    example: "先行販売。",
    trans: "Penjualan lebih awal.",
  },
  {
    jp: "選考",
    reading: "せんこう",
    meaning: "Seleksi",
    type: "noun",
    example: "書類選考。",
    trans: "Seleksi berkas.",
  },
  {
    jp: "沿う",
    reading: "そう",
    meaning: "Mengikuti (arah/aturan)",
    type: "verb",
    example: "川に沿って歩く。",
    trans: "Berjalan menyusuri sungai.",
  },
  {
    jp: "添う",
    reading: "そう",
    meaning: "Menemani/sesuai",
    type: "verb",
    example: "希望に添う。",
    trans: "Sesuai dengan harapan.",
  },
  {
    jp: "捜査",
    reading: "そうさ",
    meaning: "Penyelidikan",
    type: "noun",
    example: "事件を捜査する。",
    trans: "Menyelidiki kasus.",
  },
  {
    jp: "操縦",
    reading: "そうじゅう",
    meaning: "Mengendalikan (pesawat dll)",
    type: "noun",
    example: "飛行機を操縦する。",
    trans: "Mengendalikan pesawat.",
  },
  {
    jp: "創造",
    reading: "そうぞう",
    meaning: "Kreasi",
    type: "noun",
    example: "新しい物を創造する。",
    trans: "Menciptakan sesuatu yang baru.",
  },
  {
    jp: "退学",
    reading: "たいがく",
    meaning: "Keluar dari sekolah",
    type: "noun",
    example: "退学になる。",
    trans: "Dikeluarkan dari sekolah.",
  },
  {
    jp: "タイトル",
    reading: "タイトル",
    meaning: "Judul",
    type: "noun",
    example: "本のタイトル。",
    trans: "Judul buku.",
  },
  {
    jp: "ダウン",
    reading: "ダウン",
    meaning: "Turun/rusak",
    type: "noun",
    example: "パソコンがダウンする。",
    trans: "Komputernya rusak/mati.",
  },
  {
    jp: "高まる",
    reading: "たかまる",
    meaning: "Meningkat",
    type: "verb",
    example: "期待が高まる。",
    trans: "Harapan meningkat.",
  },
  {
    jp: "断つ",
    reading: "たつ",
    meaning: "Memutuskan/menghentikan",
    type: "verb",
    example: "関係を断つ。",
    trans: "Memutuskan hubungan.",
  },
  {
    jp: "盾",
    reading: "たて",
    meaning: "Perisai",
    type: "noun",
    example: "盾を持つ。",
    trans: "Membawa perisai.",
  },
  {
    jp: "例え",
    reading: "たとえ",
    meaning: "Perumpamaan",
    type: "noun",
    example: "例え話をする。",
    trans: "Bercerita dengan perumpamaan.",
  },
  {
    jp: "チャイム",
    reading: "チャイム",
    meaning: "Bel/chime",
    type: "noun",
    example: "チャイムが鳴る。",
    trans: "Bel berbunyi.",
  },
  {
    jp: "挑戦",
    reading: "ちょうせん",
    meaning: "Tantangan",
    type: "noun",
    example: "新しい挑戦をする。",
    trans: "Mencoba tantangan baru.",
  },
  {
    jp: "治療",
    reading: "ちりょう",
    meaning: "Pengobatan",
    type: "noun",
    example: "治療を受ける。",
    trans: "Menerima pengobatan.",
  },
  {
    jp: "対",
    reading: "つい",
    meaning: "Sepasang",
    type: "noun",
    example: "対の花瓶。",
    trans: "Sepasang vas bunga.",
  },
  {
    jp: "接ぐ",
    reading: "つぐ",
    meaning: "Menyambung",
    type: "verb",
    example: "骨を接ぐ。",
    trans: "Menyambung tulang.",
  },
  {
    jp: "継ぐ",
    reading: "つぐ",
    meaning: "Mewarisi",
    type: "verb",
    example: "家業を継ぐ。",
    trans: "Mewarisi bisnis keluarga.",
  },
  {
    jp: "摘む",
    reading: "つむ",
    meaning: "Memetik",
    type: "verb",
    example: "花を摘む。",
    trans: "Memetik bunga.",
  },
  {
    jp: "露",
    reading: "つゆ",
    meaning: "Embun",
    type: "noun",
    example: "朝露が光る。",
    trans: "Embun pagi berkilau.",
  },
  {
    jp: "強まる",
    reading: "つよまる",
    meaning: "Menguat",
    type: "verb",
    example: "風が強まる。",
    trans: "Anginnya menguat.",
  },
  {
    jp: "強める",
    reading: "つよめる",
    meaning: "Memperkuat",
    type: "verb",
    example: "火を強める。",
    trans: "Memperbesar api.",
  },
  {
    jp: "データ",
    reading: "データ",
    meaning: "Data",
    type: "noun",
    example: "データを集める。",
    trans: "Mengumpulkan data.",
  },
  {
    jp: "デザイン",
    reading: "デザイン",
    meaning: "Desain",
    type: "noun",
    example: "デザインを考える。",
    trans: "Memikirkan desain.",
  },
  {
    jp: "デザート",
    reading: "デザート",
    meaning: "Makanan penutup",
    type: "noun",
    example: "デザートを食べる。",
    trans: "Makan makanan penutup.",
  },
  {
    jp: "転校",
    reading: "てんこう",
    meaning: "Pindah sekolah",
    type: "noun",
    example: "転校することになった。",
    trans: "Diputuskan akan pindah sekolah.",
  },
  {
    jp: "伝言",
    reading: "でんごん",
    meaning: "Pesan lisan",
    type: "noun",
    example: "伝言を残す。",
    trans: "Meninggalkan pesan.",
  },
  {
    jp: "問う",
    reading: "とう",
    meaning: "Menanyakan (formal)",
    type: "verb",
    example: "責任を問う。",
    trans: "Mempertanyakan tanggung jawab.",
  },
  {
    jp: "倒産",
    reading: "とうさん",
    meaning: "Bangkrut",
    type: "noun",
    example: "会社が倒産する。",
    trans: "Perusahaan bangkrut.",
  },
  {
    jp: "同士",
    reading: "どうし",
    meaning: "Sesama",
    type: "noun",
    example: "友達同士で遊ぶ。",
    trans: "Bermain sesama teman.",
  },
  {
    jp: "同志",
    reading: "どうし",
    meaning: "Rekan seperjuangan",
    type: "noun",
    example: "同志と協力する。",
    trans: "Bekerja sama dengan rekan seperjuangan.",
  },
  {
    jp: "当然",
    reading: "とうぜん",
    meaning: "Wajar / Sudah pasti",
    type: "adj-na",
    example: "当然のことだ。",
    trans: "Itu hal yang wajar.",
  },
  {
    jp: "動揺",
    reading: "どうよう",
    meaning: "Kegoncangan hati",
    type: "noun",
    example: "動揺を隠せない。",
    trans: "Tidak bisa menyembunyikan kegoncangan hati.",
  },
  {
    jp: "説く",
    reading: "とく",
    meaning: "Menjelaskan/menganjurkan",
    type: "verb",
    example: "重要性を説く。",
    trans: "Menjelaskan pentingnya sesuatu.",
  },
  {
    jp: "綴じる",
    reading: "とじる",
    meaning: "Menjilid",
    type: "verb",
    example: "書類を綴じる。",
    trans: "Menjilid dokumen.",
  },
  {
    jp: "供",
    reading: "とも",
    meaning: "Pendamping/pengikut",
    type: "noun",
    example: "お供します。",
    trans: "Saya akan menemani.",
  },
  {
    jp: "並",
    reading: "なみ",
    meaning: "Standar/biasa",
    type: "noun",
    example: "並のサイズ。",
    trans: "Ukuran standar.",
  },
  {
    jp: "慣らす",
    reading: "ならす",
    meaning: "Membiasakan",
    type: "verb",
    example: "体を慣らす。",
    trans: "Membiasakan tubuh.",
  },
  {
    jp: "馴らす",
    reading: "ならす",
    meaning: "Menjinakkan",
    type: "verb",
    example: "動物を馴らす。",
    trans: "Menjinakkan hewan.",
  },
  {
    jp: "年鑑",
    reading: "ねんかん",
    meaning: "Buku tahunan",
    type: "noun",
    example: "年鑑を発行する。",
    trans: "Menerbitkan buku tahunan.",
  },
  {
    jp: "臨む",
    reading: "のぞむ",
    meaning: "Menghadapi (situasi)",
    type: "verb",
    example: "試験に臨む。",
    trans: "Menghadapi ujian.",
  },
  {
    jp: "映える",
    reading: "はえる",
    meaning: "Terlihat menarik/bersinar",
    type: "verb",
    example: "写真映えする。",
    trans: "Terlihat bagus di foto.",
  },
  {
    jp: "諮る",
    reading: "はかる",
    meaning: "Berkonsultasi",
    type: "verb",
    example: "委員会に諮る。",
    trans: "Berkonsultasi dengan komite.",
  },
  {
    jp: "図る",
    reading: "はかる",
    meaning: "Merencanakan/mengupayakan",
    type: "verb",
    example: "改善を図る。",
    trans: "Mengupayakan perbaikan.",
  },
  {
    jp: "生やす",
    reading: "はやす",
    meaning: "Menumbuhkan (rambut/jenggot)",
    type: "verb",
    example: "髭を生やす。",
    trans: "Menumbuhkan jenggot.",
  },
  {
    jp: "非行",
    reading: "ひこう",
    meaning: "Kenakalan",
    type: "noun",
    example: "非行に走る。",
    trans: "Terjerumus kenakalan.",
  },
  {
    jp: "広まる",
    reading: "ひろまる",
    meaning: "Menyebar luas",
    type: "verb",
    example: "噂が広まる。",
    trans: "Gosip menyebar luas.",
  },
  {
    jp: "深める",
    reading: "ふかめる",
    meaning: "Memperdalam",
    type: "verb",
    example: "理解を深める。",
    trans: "Memperdalam pemahaman.",
  },
  {
    jp: "振り",
    reading: "ふり",
    meaning: "Gaya/gerakan",
    type: "noun",
    example: "手振りで話す。",
    trans: "Berbicara dengan gerakan tangan.",
  },
  {
    jp: "経る",
    reading: "へる",
    meaning: "Melalui (waktu/proses)",
    type: "verb",
    example: "十年を経る。",
    trans: "Melalui sepuluh tahun.",
  },
  {
    jp: "保護",
    reading: "ほご",
    meaning: "Perlindungan",
    type: "noun",
    example: "動物を保護する。",
    trans: "Melindungi hewan.",
  },
  {
    jp: "保障",
    reading: "ほしょう",
    meaning: "Jaminan",
    type: "noun",
    example: "社会保障。",
    trans: "Jaminan sosial.",
  },
  {
    jp: "補償",
    reading: "ほしょう",
    meaning: "Kompensasi",
    type: "noun",
    example: "損害を補償する。",
    trans: "Memberi kompensasi kerugian.",
  },
  {
    jp: "ほっと",
    reading: "ほっと",
    meaning: "Merasa lega",
    type: "adv",
    example: "ほっとした。",
    trans: "Merasa lega.",
  },
  {
    jp: "前もって",
    reading: "まえもって",
    meaning: "Sebelumnya / Terlebih dahulu",
    type: "adv",
    example: "前もって連絡する。",
    trans: "Menghubungi terlebih dahulu.",
  },
  {
    jp: "マスコミ",
    reading: "マスコミ",
    meaning: "Media massa",
    type: "noun",
    example: "マスコミが集まる。",
    trans: "Media massa berkumpul.",
  },
  {
    jp: "マッサージ",
    reading: "マッサージ",
    meaning: "Pijat",
    type: "noun",
    example: "マッサージを受ける。",
    trans: "Menerima pijat.",
  },
  {
    jp: "見掛ける",
    reading: "みかける",
    meaning: "Kebetulan melihat",
    type: "verb",
    example: "駅で見掛けた。",
    trans: "Kebetulan melihatnya di stasiun.",
  },
  {
    jp: "捲る",
    reading: "めくる",
    meaning: "Membuka halaman",
    type: "verb",
    example: "ページを捲る。",
    trans: "Membuka halaman.",
  },
  {
    jp: "メッセージ",
    reading: "メッセージ",
    meaning: "Pesan",
    type: "noun",
    example: "メッセージを送る。",
    trans: "Mengirim pesan.",
  },
  {
    jp: "野党",
    reading: "やとう",
    meaning: "Partai oposisi",
    type: "noun",
    example: "野党が反対する。",
    trans: "Partai oposisi menentang.",
  },
  {
    jp: "有機",
    reading: "ゆうき",
    meaning: "Organik",
    type: "noun",
    example: "有機野菜。",
    trans: "Sayur organik.",
  },
  {
    jp: "予想",
    reading: "よそう",
    meaning: "Prediksi",
    type: "noun",
    example: "結果を予想する。",
    trans: "Memprediksi hasil.",
  },
  {
    jp: "弱まる",
    reading: "よわまる",
    meaning: "Melemah",
    type: "verb",
    example: "風が弱まる。",
    trans: "Anginnya melemah.",
  },
  {
    jp: "弱める",
    reading: "よわめる",
    meaning: "Melemahkan",
    type: "verb",
    example: "火を弱める。",
    trans: "Mengecilkan api.",
  },
  {
    jp: "ラベル",
    reading: "ラベル",
    meaning: "Label",
    type: "noun",
    example: "ラベルを貼る。",
    trans: "Menempel label.",
  },
  {
    jp: "ルール",
    reading: "ルール",
    meaning: "Aturan",
    type: "noun",
    example: "ルールを守る。",
    trans: "Mematuhi aturan.",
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
    examples: [
      { word: "営業", reading: "えいぎょう", meaning: "Penjualan" },
      { word: "経営", reading: "けいえい", meaning: "Manajemen" },
    ],
  },
  {
    char: "益",
    on: "エキ",
    kun: "",
    meaning: "Manfaat",
    explanation:
      "Kanji yang berarti 'manfaat', dibaca onyomi エキ. Contoh: 利益 - Keuntungan.",
    examples: [
      { word: "利益", reading: "りえき", meaning: "Keuntungan" },
      { word: "有益", reading: "ゆうえき", meaning: "Bermanfaat" },
    ],
  },
  {
    char: "損",
    on: "ソン",
    kun: "そこ",
    meaning: "Rugi",
    explanation:
      "Kanji yang berarti 'rugi', dibaca onyomi ソン dan kunyomi そこ. Contoh: 損失 - Kerugian.",
    examples: [
      { word: "損失", reading: "そんしつ", meaning: "Kerugian" },
      { word: "損する", reading: "そんする", meaning: "Rugi" },
    ],
  },
  {
    char: "得",
    on: "トク",
    kun: "え",
    meaning: "Untung",
    explanation:
      "Kanji yang berarti 'untung', dibaca onyomi トク dan kunyomi え. Contoh: 得する - Untung.",
    examples: [
      { word: "得する", reading: "とくする", meaning: "Untung" },
      { word: "獲得", reading: "かくとく", meaning: "Memperoleh" },
    ],
  },
  {
    char: "費",
    on: "ヒ",
    kun: "つい",
    meaning: "Biaya",
    explanation:
      "Kanji yang berarti 'biaya', dibaca onyomi ヒ dan kunyomi つい. Contoh: 費用 - Biaya.",
    examples: [
      { word: "費用", reading: "ひよう", meaning: "Biaya" },
      { word: "消費", reading: "しょうひ", meaning: "Konsumsi" },
    ],
  },
  {
    char: "消",
    on: "ショウ",
    kun: "き",
    meaning: "Menghapus",
    explanation:
      "Kanji yang berarti 'menghapus', dibaca onyomi ショウ dan kunyomi き. Contoh: 消費 - Konsumsi.",
    examples: [
      { word: "消費", reading: "しょうひ", meaning: "Konsumsi" },
      { word: "消す", reading: "けす", meaning: "Memadamkan" },
    ],
  },
  {
    char: "経",
    on: "ケイ",
    kun: "へ",
    meaning: "Melewati",
    explanation:
      "Kanji yang berarti 'melewati', dibaca onyomi ケイ dan kunyomi へ. Contoh: 経済 - Ekonomi.",
    examples: [
      { word: "経済", reading: "けいざい", meaning: "Ekonomi" },
      { word: "経験", reading: "けいけん", meaning: "Pengalaman" },
    ],
  },
  {
    char: "験",
    on: "ケン",
    kun: "",
    meaning: "Ujian",
    explanation:
      "Kanji yang berarti 'ujian', dibaca onyomi ケン. Contoh: 経験 - Pengalaman.",
    examples: [
      { word: "経験", reading: "けいけん", meaning: "Pengalaman" },
      { word: "試験", reading: "しけん", meaning: "Ujian" },
    ],
  },
  {
    char: "試",
    on: "シ",
    kun: "こころ",
    meaning: "Mencoba",
    explanation:
      "Kanji yang berarti 'mencoba', dibaca onyomi シ dan kunyomi こころ. Contoh: 試験 - Ujian.",
    examples: [
      { word: "試験", reading: "しけん", meaning: "Ujian" },
      { word: "試す", reading: "ためす", meaning: "Mencoba" },
    ],
  },
  {
    char: "接",
    on: "セツ",
    kun: "つ",
    meaning: "Berhubungan",
    explanation:
      "Kanji yang berarti 'berhubungan', dibaca onyomi セツ dan kunyomi つ. Contoh: 接続 - Koneksi.",
    examples: [
      { word: "接続", reading: "せつぞく", meaning: "Koneksi" },
      { word: "面接", reading: "めんせつ", meaning: "Wawancara" },
    ],
  },
  {
    char: "続",
    on: "ゾク",
    kun: "つづ",
    meaning: "Melanjutkan",
    explanation:
      "Kanji yang berarti 'melanjutkan', dibaca onyomi ゾク dan kunyomi つづ. Contoh: 続く - Berlanjut.",
    examples: [
      { word: "続く", reading: "つづく", meaning: "Berlanjut" },
      { word: "接続", reading: "せつぞく", meaning: "Koneksi" },
    ],
  },
  {
    char: "連",
    on: "レン",
    kun: "つ",
    meaning: "Membawa",
    explanation:
      "Kanji yang berarti 'membawa', dibaca onyomi レン dan kunyomi つ. Contoh: 連絡 - Kontak.",
    examples: [
      { word: "連絡", reading: "れんらく", meaning: "Kontak" },
      { word: "連れる", reading: "つれる", meaning: "Membawa" },
    ],
  },
  {
    char: "構",
    on: "コウ",
    kun: "かま",
    meaning: "Membangun",
    explanation:
      "Kanji yang berarti 'membangun', dibaca onyomi コウ dan kunyomi かま. Contoh: 構造 - Struktur.",
    examples: [
      { word: "構造", reading: "こうぞう", meaning: "Struktur" },
      { word: "構う", reading: "かまう", meaning: "Peduli" },
    ],
  },
  {
    char: "造",
    on: "ゾウ",
    kun: "つく",
    meaning: "Membangun",
    explanation:
      "Kanji yang berarti 'membangun', dibaca onyomi ゾウ dan kunyomi つく. Contoh: 構造 - Struktur.",
    examples: [
      { word: "構造", reading: "こうぞう", meaning: "Struktur" },
      { word: "製造", reading: "せいぞう", meaning: "Manufaktur" },
    ],
  },
  {
    char: "制",
    on: "セイ",
    kun: "",
    meaning: "Sistem",
    explanation:
      "Kanji yang berarti 'sistem', dibaca onyomi セイ. Contoh: 制度 - Sistem.",
    examples: [
      { word: "制度", reading: "せいど", meaning: "Sistem" },
      { word: "制限", reading: "せいげん", meaning: "Batasan" },
    ],
  },
  {
    char: "度",
    on: "ド",
    kun: "たび",
    meaning: "Derajat",
    explanation:
      "Kanji yang berarti 'derajat', dibaca onyomi ド dan kunyomi たび. Contoh: 制度 - Sistem.",
    examples: [
      { word: "制度", reading: "せいど", meaning: "Sistem" },
      { word: "毎度", reading: "まいど", meaning: "Setiap kali" },
    ],
  },
  {
    char: "限",
    on: "ゲン",
    kun: "かぎ",
    meaning: "Batasan",
    explanation:
      "Kanji yang berarti 'batasan', dibaca onyomi ゲン dan kunyomi かぎ. Contoh: 制限 - Batasan.",
    examples: [
      { word: "制限", reading: "せいげん", meaning: "Batasan" },
      { word: "限る", reading: "かぎる", meaning: "Terbatas" },
    ],
  },
  {
    char: "際",
    on: "サイ",
    kun: "きわ",
    meaning: "Saat",
    explanation:
      "Kanji yang berarti 'saat', dibaca onyomi サイ dan kunyomi きわ. Contoh: 国際 - Internasional.",
    examples: [
      { word: "国際", reading: "こくさい", meaning: "Internasional" },
      { word: "際に", reading: "さいに", meaning: "Pada saat" },
    ],
  },
  {
    char: "域",
    on: "イキ",
    kun: "",
    meaning: "Wilayah",
    explanation:
      "Kanji yang berarti 'wilayah', dibaca onyomi イキ. Contoh: 地域 - Daerah.",
    examples: [
      { word: "地域", reading: "ちいき", meaning: "Daerah" },
      { word: "水域", reading: "すいいき", meaning: "Wilayah air" },
    ],
  },
  {
    char: "革",
    on: "カク",
    kun: "かわ",
    meaning: "Reformasi",
    explanation:
      "Kanji yang berarti 'reformasi', dibaca onyomi カク dan kunyomi かわ. Contoh: 革命 - Revolusi.",
    examples: [
      { word: "革命", reading: "かくめい", meaning: "Revolusi" },
      { word: "改革", reading: "かいかく", meaning: "Reformasi" },
    ],
  },
  {
    char: "命",
    on: "メイ",
    kun: "いのち",
    meaning: "Kehidupan",
    explanation:
      "Kanji yang berarti 'kehidupan', dibaca onyomi メイ dan kunyomi いのち. Contoh: 命令 - Perintah.",
    examples: [
      { word: "命令", reading: "めいれい", meaning: "Perintah" },
      { word: "生命", reading: "せいめい", meaning: "Kehidupan" },
    ],
  },
  {
    char: "条",
    on: "ジョウ",
    kun: "",
    meaning: "Pasal",
    explanation:
      "Kanji yang berarti 'pasal', dibaca onyomi ジョウ. Contoh: 条件 - Syarat.",
    examples: [
      { word: "条件", reading: "じょうけん", meaning: "Syarat" },
      { word: "条例", reading: "じょうれい", meaning: "Peraturan" },
    ],
  },
  {
    char: "件",
    on: "ケン",
    kun: "くだん",
    meaning: "Perkara",
    explanation:
      "Kanji yang berarti 'perkara', dibaca onyomi ケン dan kunyomi くだん. Contoh: 条件 - Syarat.",
    examples: [
      { word: "条件", reading: "じょうけん", meaning: "Syarat" },
      { word: "事件", reading: "じけん", meaning: "Insiden" },
    ],
  },
  {
    char: "務",
    on: "ム",
    kun: "つと",
    meaning: "Tugas",
    explanation:
      "Kanji yang berarti 'tugas', dibaca onyomi ム dan kunyomi つと. Contoh: 任務 - Tugas.",
    examples: [
      { word: "任務", reading: "にんむ", meaning: "Tugas" },
      { word: "務める", reading: "つとめる", meaning: "Bekerja" },
    ],
  },
  {
    char: "労",
    on: "ロウ",
    kun: "いた",
    meaning: "Kerja keras",
    explanation:
      "Kanji yang berarti 'kerja keras', dibaca onyomi ロウ dan kunyomi いた. Contoh: 労働 - Buruh.",
    examples: [
      { word: "労働", reading: "ろうどう", meaning: "Buruh" },
      { word: "苦労", reading: "くろう", meaning: "Kesulitan" },
    ],
  },
  {
    char: "働",
    on: "ドウ",
    kun: "はたら",
    meaning: "Bekerja",
    explanation:
      "Kanji yang berarti 'bekerja', dibaca onyomi ドウ dan kunyomi はたら. Contoh: 労働 - Buruh.",
    examples: [
      { word: "労働", reading: "ろうどう", meaning: "Buruh" },
      { word: "働く", reading: "はたらく", meaning: "Bekerja" },
    ],
  },
  {
    char: "動",
    on: "ドウ",
    kun: "うご",
    meaning: "Bergerak",
    explanation:
      "Kanji yang berarti 'bergerak', dibaca onyomi ドウ dan kunyomi うご. Contoh: 自動 - Otomatis.",
    examples: [
      { word: "自動", reading: "じどう", meaning: "Otomatis" },
      { word: "動く", reading: "うごく", meaning: "Bergerak" },
    ],
  },
  {
    char: "変",
    on: "ヘン",
    kun: "か",
    meaning: "Berubah",
    explanation:
      "Kanji yang berarti 'berubah', dibaca onyomi ヘン dan kunyomi か. Contoh: 変化 - Perubahan.",
    examples: [
      { word: "変化", reading: "へんか", meaning: "Perubahan" },
      { word: "変わる", reading: "かわる", meaning: "Berubah" },
    ],
  },
  {
    char: "化",
    on: "カ",
    kun: "ば",
    meaning: "Berubah",
    explanation:
      "Kanji yang berarti 'berubah', dibaca onyomi カ dan kunyomi ば. Contoh: 変化 - Perubahan.",
    examples: [
      { word: "変化", reading: "へんか", meaning: "Perubahan" },
      { word: "文化", reading: "ぶんか", meaning: "Budaya" },
    ],
  },
  {
    char: "品",
    on: "ヒン",
    kun: "しな",
    meaning: "Barang",
    explanation:
      "Kanji yang berarti 'barang', dibaca onyomi ヒン dan kunyomi しな. Contoh: 商品 - Produk.",
    examples: [
      { word: "商品", reading: "しょうひん", meaning: "Produk" },
      { word: "品質", reading: "ひんしつ", meaning: "Kualitas" },
    ],
  },
  {
    char: "質",
    on: "シツ",
    kun: "",
    meaning: "Kualitas",
    explanation:
      "Kanji yang berarti 'kualitas', dibaca onyomi シツ. Contoh: 品質 - Kualitas.",
    examples: [
      { word: "品質", reading: "ひんしつ", meaning: "Kualitas" },
      { word: "質素", reading: "しっそ", meaning: "Sederhana" },
    ],
  },
  {
    char: "素",
    on: "ソ",
    kun: "もと",
    meaning: "Unsur",
    explanation:
      "Kanji yang berarti 'unsur', dibaca onyomi ソ dan kunyomi もと. Contoh: 素晴らしい - Hebat.",
    examples: [
      { word: "素晴らしい", reading: "すばらしい", meaning: "Hebat" },
      { word: "要素", reading: "ようそ", meaning: "Elemen" },
    ],
  },
  {
    char: "要",
    on: "ヨウ",
    kun: "い",
    meaning: "Penting",
    explanation:
      "Kanji yang berarti 'penting', dibaca onyomi ヨウ dan kunyomi い. Contoh: 必要 - Perlu.",
    examples: [
      { word: "必要", reading: "ひつよう", meaning: "Perlu" },
      { word: "要素", reading: "ようそ", meaning: "Elemen" },
    ],
  },
  {
    char: "必",
    on: "ヒツ",
    kun: "かなら",
    meaning: "Pasti",
    explanation:
      "Kanji yang berarti 'pasti', dibaca onyomi ヒツ dan kunyomi かなら. Contoh: 必要 - Perlu.",
    examples: [
      { word: "必要", reading: "ひつよう", meaning: "Perlu" },
      { word: "必ず", reading: "かならず", meaning: "Pasti" },
    ],
  },
  {
    char: "貿",
    on: "ボウ",
    kun: "",
    meaning: "Perdagangan",
    explanation:
      "Kanji yang berarti 'perdagangan', dibaca onyomi ボウ. Contoh: 貿易 - Perdagangan.",
    examples: [
      { word: "貿易", reading: "ぼうえき", meaning: "Perdagangan" },
      {
        word: "貿易会社",
        reading: "ぼうえきがいしゃ",
        meaning: "Perusahaan dagang",
      },
    ],
  },
  {
    char: "販",
    on: "ハン",
    kun: "",
    meaning: "Menjual",
    explanation:
      "Kanji yang berarti 'menjual', dibaca onyomi ハン. Contoh: 販売 - Penjualan.",
    examples: [
      { word: "販売", reading: "はんばい", meaning: "Penjualan" },
      {
        word: "通販",
        reading: "つうはん",
        meaning: "Belanja lewat pos/online",
      },
    ],
  },
  {
    char: "売",
    on: "バイ",
    kun: "う",
    meaning: "Menjual",
    explanation:
      "Kanji yang berarti 'menjual', dibaca onyomi バイ dan kunyomi う. Contoh: 販売 - Penjualan.",
    examples: [
      { word: "販売", reading: "はんばい", meaning: "Penjualan" },
      { word: "売る", reading: "うる", meaning: "Menjual" },
    ],
  },
  {
    char: "買",
    on: "バイ",
    kun: "か",
    meaning: "Membeli",
    explanation:
      "Kanji yang berarti 'membeli', dibaca onyomi バイ dan kunyomi か. Contoh: 買う - Membeli.",
    examples: [
      { word: "買う", reading: "かう", meaning: "Membeli" },
      { word: "購買", reading: "こうばい", meaning: "Pembelian" },
    ],
  },
  {
    char: "店",
    on: "テン",
    kun: "みせ",
    meaning: "Toko",
    explanation:
      "Kanji yang berarti 'toko', dibaca onyomi テン dan kunyomi みせ. Contoh: 店 - Toko.",
    examples: [
      { word: "店", reading: "みせ", meaning: "Toko" },
      { word: "店員", reading: "てんいん", meaning: "Karyawan" },
    ],
  },
  {
    char: "員",
    on: "イン",
    kun: "",
    meaning: "Anggota",
    explanation:
      "Kanji yang berarti 'anggota', dibaca onyomi イン. Contoh: 店員 - Karyawan.",
    examples: [
      { word: "店員", reading: "てんいん", meaning: "Karyawan" },
      { word: "社員", reading: "しゃいん", meaning: "Karyawan" },
    ],
  },
  {
    char: "職",
    on: "ショク",
    kun: "",
    meaning: "Pekerjaan",
    explanation:
      "Kanji yang berarti 'pekerjaan', dibaca onyomi ショク. Contoh: 職業 - Profesi.",
    examples: [
      { word: "職業", reading: "しょくぎょう", meaning: "Profesi" },
      { word: "職場", reading: "しょくば", meaning: "Tempat kerja" },
    ],
  },
  {
    char: "業",
    on: "ギョウ",
    kun: "わざ",
    meaning: "Industri",
    explanation:
      "Kanji yang berarti 'industri', dibaca onyomi ギョウ dan kunyomi わざ. Contoh: 職業 - Profesi.",
    examples: [
      { word: "職業", reading: "しょくぎょう", meaning: "Profesi" },
      { word: "産業", reading: "さんぎょう", meaning: "Industri" },
    ],
  },
  {
    char: "産",
    on: "サン",
    kun: "う",
    meaning: "Produksi",
    explanation:
      "Kanji yang berarti 'produksi', dibaca onyomi サン dan kunyomi う. Contoh: 産業 - Industri.",
    examples: [
      { word: "産業", reading: "さんぎょう", meaning: "Industri" },
      { word: "生産", reading: "せいさん", meaning: "Produksi" },
    ],
  },
  {
    char: "生",
    on: "セイ",
    kun: "い",
    meaning: "Hidup",
    explanation:
      "Kanji yang berarti 'hidup', dibaca onyomi セイ dan kunyomi い. Contoh: 生産 - Produksi.",
    examples: [
      { word: "生産", reading: "せいさん", meaning: "Produksi" },
      { word: "生活", reading: "せいかつ", meaning: "Kehidupan" },
    ],
  },
  {
    char: "活",
    on: "カツ",
    kun: "い",
    meaning: "Aktif",
    explanation:
      "Kanji yang berarti 'aktif', dibaca onyomi カツ dan kunyomi い. Contoh: 生活 - Kehidupan.",
    examples: [
      { word: "生活", reading: "せいかつ", meaning: "Kehidupan" },
      { word: "活動", reading: "かつどう", meaning: "Aktivitas" },
    ],
  },
  {
    char: "情",
    on: "ジョウ",
    kun: "なさ",
    meaning: "Informasi",
    explanation:
      "Kanji yang berarti 'informasi', dibaca onyomi ジョウ dan kunyomi なさ. Contoh: 情報 - Informasi.",
    examples: [
      { word: "情報", reading: "じょうほう", meaning: "Informasi" },
      { word: "感情", reading: "かんじょう", meaning: "Perasaan" },
    ],
  },
  {
    char: "報",
    on: "ホウ",
    kun: "しら",
    meaning: "Laporan",
    explanation:
      "Kanji yang berarti 'laporan', dibaca onyomi ホウ dan kunyomi しら. Contoh: 情報 - Informasi.",
    examples: [
      { word: "情報", reading: "じょうほう", meaning: "Informasi" },
      { word: "報告", reading: "ほうこく", meaning: "Laporan" },
    ],
  },
  {
    char: "広",
    on: "コウ",
    kun: "ひろ",
    meaning: "Luas",
    explanation:
      "Kanji yang berarti 'luas', dibaca onyomi コウ dan kunyomi ひろ. Contoh: 広告 - Iklan.",
    examples: [
      { word: "広告", reading: "こうこく", meaning: "Iklan" },
      { word: "広い", reading: "ひろい", meaning: "Luas" },
    ],
  },
  {
    char: "伝",
    on: "デン",
    kun: "つた",
    meaning: "Menyampaikan",
    explanation:
      "Kanji yang berarti 'menyampaikan', dibaca onyomi デン dan kunyomi つた. Contoh: 伝える - Menyampaikan.",
    examples: [
      { word: "伝える", reading: "つたえる", meaning: "Menyampaikan" },
      { word: "伝統", reading: "でんとう", meaning: "Tradisi" },
    ],
  },
  {
    char: "統",
    on: "トウ",
    kun: "す",
    meaning: "Memerintah",
    explanation:
      "Kanji yang berarti 'memerintah', dibaca onyomi トウ dan kunyomi す. Contoh: 伝統 - Tradisi.",
    examples: [
      { word: "伝統", reading: "でんとう", meaning: "Tradisi" },
      { word: "統合", reading: "とうごう", meaning: "Integrasi" },
    ],
  },
  {
    char: "合",
    on: "ゴウ",
    kun: "あ",
    meaning: "Bertemu",
    explanation:
      "Kanji yang berarti 'bertemu', dibaca onyomi ゴウ dan kunyomi あ. Contoh: 統合 - Integrasi.",
    examples: [
      { word: "統合", reading: "とうごう", meaning: "Integrasi" },
      { word: "都合", reading: "つごう", meaning: "Kemudahan" },
    ],
  },
  {
    char: "都",
    on: "ト",
    kun: "みやこ",
    meaning: "Ibukota",
    explanation:
      "Kanji yang berarti 'ibukota', dibaca onyomi ト dan kunyomi みやこ. Contoh: 都合 - Kemudahan.",
    examples: [
      { word: "都合", reading: "つごう", meaning: "Kemudahan" },
      { word: "都市", reading: "とし", meaning: "Kota" },
    ],
  },
  {
    char: "市",
    on: "シ",
    kun: "いち",
    meaning: "Kota",
    explanation:
      "Kanji yang berarti 'kota', dibaca onyomi シ dan kunyomi いち. Contoh: 都市 - Kota.",
    examples: [
      { word: "都市", reading: "とし", meaning: "Kota" },
      { word: "市場", reading: "いちば", meaning: "Pasar" },
    ],
  },
  {
    char: "場",
    on: "ジョウ",
    kun: "ば",
    meaning: "Tempat",
    explanation:
      "Kanji yang berarti 'tempat', dibaca onyomi ジョウ dan kunyomi ば. Contoh: 市場 - Pasar.",
    examples: [
      { word: "市場", reading: "いちば", meaning: "Pasar" },
      { word: "場所", reading: "ばしょ", meaning: "Tempat" },
    ],
  },
  {
    char: "民",
    on: "ミン",
    kun: "たみ",
    meaning: "Rakyat",
    explanation:
      "Kanji yang berarti 'rakyat', dibaca onyomi ミン dan kunyomi たみ. Contoh: 国民 - Warga.",
    examples: [
      { word: "国民", reading: "こくみん", meaning: "Warga" },
      { word: "民主", reading: "みんしゅ", meaning: "Demokrasi" },
    ],
  },
  {
    char: "主",
    on: "シュ",
    kun: "ぬし",
    meaning: "Utama",
    explanation:
      "Kanji yang berarti 'utama', dibaca onyomi シュ dan kunyomi ぬし. Contoh: 民主 - Demokrasi.",
    examples: [
      { word: "民主", reading: "みんしゅ", meaning: "Demokrasi" },
      { word: "主人", reading: "しゅじん", meaning: "Tuan rumah" },
    ],
  },
  {
    char: "共",
    on: "キョウ",
    kun: "とも",
    meaning: "Bersama",
    explanation:
      "Kanji yang berarti 'bersama', dibaca onyomi キョウ dan kunyomi とも. Contoh: 共通 - Umum.",
    examples: [
      { word: "共通", reading: "きょうつう", meaning: "Umum" },
      { word: "共同", reading: "きょうどう", meaning: "Bersama" },
    ],
  },
  {
    char: "通",
    on: "ツウ",
    kun: "とお",
    meaning: "Melalui",
    explanation:
      "Kanji yang berarti 'melalui', dibaca onyomi ツウ dan kunyomi とお. Contoh: 共通 - Umum.",
    examples: [
      { word: "共通", reading: "きょうつう", meaning: "Umum" },
      { word: "通る", reading: "とおる", meaning: "Melewati" },
    ],
  },
  {
    char: "同",
    on: "ドウ",
    kun: "おな",
    meaning: "Sama",
    explanation:
      "Kanji yang berarti 'sama', dibaca onyomi ドウ dan kunyomi おな. Contoh: 共通 - Umum.",
    examples: [
      { word: "共通", reading: "きょうつう", meaning: "Umum" },
      { word: "同じ", reading: "おなじ", meaning: "Sama" },
    ],
  },
  {
    char: "異",
    on: "イ",
    kun: "こと",
    meaning: "Berbeda",
    explanation:
      "Kanji yang berarti 'berbeda', dibaca onyomi イ dan kunyomi こと. Contoh: 異なる - Berbeda.",
    examples: [
      { word: "異なる", reading: "ことなる", meaning: "Berbeda" },
      { word: "異常", reading: "いじょう", meaning: "Tidak normal" },
    ],
  },
  {
    char: "常",
    on: "ジョウ",
    kun: "つね",
    meaning: "Biasa",
    explanation:
      "Kanji yang berarti 'biasa', dibaca onyomi ジョウ dan kunyomi つね. Contoh: 異常 - Tidak normal.",
    examples: [
      { word: "異常", reading: "いじょう", meaning: "Tidak normal" },
      { word: "日常", reading: "にちじょう", meaning: "Sehari-hari" },
    ],
  },
  {
    char: "環",
    on: "カン",
    kun: "",
    meaning: "Lingkaran",
    explanation:
      "Kanji yang berarti 'lingkaran', dibaca onyomi カン. Contoh: 環境 - Lingkungan.",
    examples: [
      { word: "環境", reading: "かんきょう", meaning: "Lingkungan" },
      { word: "循環", reading: "じゅんかん", meaning: "Sirkulasi" },
    ],
  },
  {
    char: "境",
    on: "キョウ",
    kun: "さかい",
    meaning: "Batas",
    explanation:
      "Kanji yang berarti 'batas', dibaca onyomi キョウ dan kunyomi さかい. Contoh: 環境 - Lingkungan.",
    examples: [
      { word: "環境", reading: "かんきょう", meaning: "Lingkungan" },
      { word: "境界", reading: "きょうかい", meaning: "Batas" },
    ],
  },
  {
    char: "害",
    on: "ガイ",
    kun: "",
    meaning: "Bahaya",
    explanation:
      "Kanji yang berarti 'bahaya', dibaca onyomi ガイ. Contoh: 被害 - Kerusakan.",
    examples: [
      { word: "被害", reading: "ひがい", meaning: "Kerusakan" },
      { word: "災害", reading: "さいがい", meaning: "Bencana" },
    ],
  },
  {
    char: "優",
    on: "ユウ",
    kun: "やさ",
    meaning: "Baik hati",
    explanation:
      "Kanji yang berarti 'baik hati', dibaca onyomi ユウ dan kunyomi やさ. Contoh: 優しい - Baik hati.",
    examples: [
      { word: "優しい", reading: "やさしい", meaning: "Baik hati" },
      { word: "優秀", reading: "ゆうしゅう", meaning: "Unggul" },
    ],
  },
  {
    char: "良",
    on: "リョウ",
    kun: "よ",
    meaning: "Baik",
    explanation:
      "Kanji yang berarti 'baik', dibaca onyomi リョウ dan kunyomi よ. Contoh: 良い - Baik.",
    examples: [
      { word: "良い", reading: "よい", meaning: "Baik" },
      { word: "良心", reading: "りょうしん", meaning: "Hati nurani" },
    ],
  },
  {
    char: "心",
    on: "シン",
    kun: "こころ",
    meaning: "Hati",
    explanation:
      "Kanji yang berarti 'hati', dibaca onyomi シン dan kunyomi こころ. Contoh: 良心 - Hati nurani.",
    examples: [
      { word: "良心", reading: "りょうしん", meaning: "Hati nurani" },
      { word: "心配", reading: "しんぱい", meaning: "Khawatir" },
    ],
  },
  {
    char: "悪",
    on: "アク",
    kun: "わる",
    meaning: "Buruk",
    explanation:
      "Kanji yang berarti 'buruk', dibaca onyomi アク dan kunyomi わる. Contoh: 悪い - Buruk.",
    examples: [
      { word: "悪い", reading: "わるい", meaning: "Buruk" },
      { word: "悪魔", reading: "あくま", meaning: "Iblis" },
    ],
  },
  {
    char: "力",
    on: "リョク",
    kun: "ちから",
    meaning: "Kekuatan",
    explanation:
      "Kanji yang berarti 'kekuatan', dibaca onyomi リョク dan kunyomi ちから. Contoh: 努力 - Usaha.",
    examples: [
      { word: "努力", reading: "どりょく", meaning: "Usaha" },
      { word: "能力", reading: "のうりょく", meaning: "Kemampuan" },
    ],
  },
  {
    char: "努",
    on: "ド",
    kun: "つと",
    meaning: "Berusaha",
    explanation:
      "Kanji yang berarti 'berusaha', dibaca onyomi ド dan kunyomi つと. Contoh: 努力 - Usaha.",
    examples: [
      { word: "努力", reading: "どりょく", meaning: "Usaha" },
      { word: "努める", reading: "つとめる", meaning: "Berusaha" },
    ],
  },
  {
    char: "病",
    on: "ビョウ",
    kun: "やまい",
    meaning: "Sakit",
    explanation:
      "Kanji yang berarti 'sakit', dibaca onyomi ビョウ dan kunyomi やまい. Contoh: 病気 - Penyakit.",
    examples: [
      { word: "病気", reading: "びょうき", meaning: "Penyakit" },
      { word: "病院", reading: "びょういん", meaning: "Rumah sakit" },
    ],
  },
  {
    char: "薬",
    on: "ヤク",
    kun: "くすり",
    meaning: "Obat",
    explanation:
      "Kanji yang berarti 'obat', dibaca onyomi ヤク dan kunyomi くすり. Contoh: 薬 - Obat.",
    examples: [
      { word: "薬", reading: "くすり", meaning: "Obat" },
      { word: "薬局", reading: "やっきょく", meaning: "Apotek" },
    ],
  },
  {
    char: "便",
    on: "ベン",
    kun: "たよ",
    meaning: "Kemudahan",
    explanation:
      "Kanji yang berarti 'kemudahan', dibaca onyomi ベン dan kunyomi たよ. Contoh: 便利 - Praktis.",
    examples: [
      { word: "便利", reading: "べんり", meaning: "Praktis" },
      { word: "郵便", reading: "ゆうびん", meaning: "Pos" },
    ],
  },
  {
    char: "利",
    on: "リ",
    kun: "き",
    meaning: "Keuntungan",
    explanation:
      "Kanji yang berarti 'keuntungan', dibaca onyomi リ dan kunyomi き. Contoh: 便利 - Praktis.",
    examples: [
      { word: "便利", reading: "べんり", meaning: "Praktis" },
      { word: "利用", reading: "りよう", meaning: "Penggunaan" },
    ],
  },
  {
    char: "用",
    on: "ヨウ",
    kun: "もち",
    meaning: "Menggunakan",
    explanation:
      "Kanji yang berarti 'menggunakan', dibaca onyomi ヨウ dan kunyomi もち. Contoh: 利用 - Penggunaan.",
    examples: [
      { word: "利用", reading: "りよう", meaning: "Penggunaan" },
      { word: "用事", reading: "ようじ", meaning: "Urusan" },
    ],
  },
  {
    char: "別",
    on: "ベツ",
    kun: "わか",
    meaning: "Terpisah",
    explanation:
      "Kanji yang berarti 'terpisah', dibaca onyomi ベツ dan kunyomi わか. Contoh: 特別 - Istimewa.",
    examples: [
      { word: "特別", reading: "とくべつ", meaning: "Istimewa" },
      { word: "別れる", reading: "わかれる", meaning: "Berpisah" },
    ],
  },
  {
    char: "特",
    on: "トク",
    kun: "",
    meaning: "Istimewa",
    explanation:
      "Kanji yang berarti 'istimewa', dibaca onyomi トク. Contoh: 特別 - Istimewa.",
    examples: [
      { word: "特別", reading: "とくべつ", meaning: "Istimewa" },
      { word: "特徴", reading: "とくちょう", meaning: "Karakteristik" },
    ],
  },
  {
    char: "表",
    on: "ヒョウ",
    kun: "あらわ",
    meaning: "Menunjukkan",
    explanation:
      "Kanji yang berarti 'menunjukkan', dibaca onyomi ヒョウ dan kunyomi あらわ. Contoh: 表現 - Ekspresi.",
    examples: [
      { word: "表現", reading: "ひょうげん", meaning: "Ekspresi" },
      { word: "表", reading: "ひょう", meaning: "Tabel" },
    ],
  },
  {
    char: "現",
    on: "ゲン",
    kun: "あらわ",
    meaning: "Muncul",
    explanation:
      "Kanji yang berarti 'muncul', dibaca onyomi ゲン dan kunyomi あらわ. Contoh: 表現 - Ekspresi.",
    examples: [
      { word: "表現", reading: "ひょうげん", meaning: "Ekspresi" },
      { word: "現在", reading: "げんざい", meaning: "Sekarang" },
    ],
  },
  {
    char: "在",
    on: "ザイ",
    kun: "あ",
    meaning: "Ada",
    explanation:
      "Kanji yang berarti 'ada', dibaca onyomi ザイ dan kunyomi あ. Contoh: 現在 - Sekarang.",
    examples: [
      { word: "現在", reading: "げんざい", meaning: "Sekarang" },
      { word: "存在", reading: "そんざい", meaning: "Eksistensi" },
    ],
  },
  {
    char: "存",
    on: "ソン",
    kun: "そん",
    meaning: "Ada",
    explanation:
      "Kanji yang berarti 'ada', dibaca onyomi ソン dan kunyomi そん. Contoh: 存在 - Eksistensi.",
    examples: [
      { word: "存在", reading: "そんざい", meaning: "Eksistensi" },
      { word: "保存", reading: "ほぞん", meaning: "Menyimpan" },
    ],
  },
  {
    char: "保",
    on: "ホ",
    kun: "たも",
    meaning: "Menjaga",
    explanation:
      "Kanji yang berarti 'menjaga', dibaca onyomi ホ dan kunyomi たも. Contoh: 保存 - Menyimpan.",
    examples: [
      { word: "保存", reading: "ほぞん", meaning: "Menyimpan" },
      { word: "保証", reading: "ほしょう", meaning: "Jaminan" },
    ],
  },
  {
    char: "証",
    on: "ショウ",
    kun: "あかし",
    meaning: "Bukti",
    explanation:
      "Kanji yang berarti 'bukti', dibaca onyomi ショウ dan kunyomi あかし. Contoh: 保証 - Jaminan.",
    examples: [
      { word: "保証", reading: "ほしょう", meaning: "Jaminan" },
      { word: "証明", reading: "しょうめい", meaning: "Bukti" },
    ],
  },
  {
    char: "明",
    on: "メイ",
    kun: "あ",
    meaning: "Terang",
    explanation:
      "Kanji yang berarti 'terang', dibaca onyomi メイ dan kunyomi あ. Contoh: 証明 - Bukti.",
    examples: [
      { word: "証明", reading: "しょうめい", meaning: "Bukti" },
      { word: "明日", reading: "あした", meaning: "Besok" },
    ],
  },
  {
    char: "確",
    on: "カク",
    kun: "たし",
    meaning: "Pasti",
    explanation:
      "Kanji yang berarti 'pasti', dibaca onyomi カク dan kunyomi たし. Contoh: 確か - Pasti.",
    examples: [
      { word: "確か", reading: "たしか", meaning: "Pasti" },
      { word: "確認", reading: "かくにん", meaning: "Konfirmasi" },
    ],
  },
  {
    char: "認",
    on: "ニン",
    kun: "みと",
    meaning: "Mengakui",
    explanation:
      "Kanji yang berarti 'mengakui', dibaca onyomi ニン dan kunyomi みと. Contoh: 確認 - Konfirmasi.",
    examples: [
      { word: "確認", reading: "かくにん", meaning: "Konfirmasi" },
      { word: "認める", reading: "みとめる", meaning: "Mengakui" },
    ],
  },
  {
    char: "忘",
    on: "ボウ",
    kun: "わす",
    meaning: "Lupa",
    explanation:
      "Kanji yang berarti 'lupa', dibaca onyomi ボウ dan kunyomi わす. Contoh: 忘れる - Lupa.",
    examples: [
      { word: "忘れる", reading: "わすれる", meaning: "Lupa" },
      { word: "忘れ物", reading: "わすれもの", meaning: "Barang ketinggalan" },
    ],
  },
  {
    char: "貸",
    on: "タイ",
    kun: "か",
    meaning: "Meminjamkan",
    explanation:
      "Kanji yang berarti 'meminjamkan', dibaca onyomi タイ dan kunyomi か. Contoh: 貸す - Meminjamkan.",
    examples: [
      { word: "貸す", reading: "かす", meaning: "Meminjamkan" },
      { word: "貸し出し", reading: "かしだし", meaning: "Peminjaman" },
    ],
  },
  {
    char: "借",
    on: "シャク",
    kun: "か",
    meaning: "Meminjam",
    explanation:
      "Kanji yang berarti 'meminjam', dibaca onyomi シャク dan kunyomi か. Contoh: 借りる - Meminjam.",
    examples: [
      { word: "借りる", reading: "かりる", meaning: "Meminjam" },
      { word: "借金", reading: "しゃっきん", meaning: "Utang" },
    ],
  },
  {
    char: "払",
    on: "フツ",
    kun: "はら",
    meaning: "Membayar",
    explanation:
      "Kanji yang berarti 'membayar', dibaca onyomi フツ dan kunyomi はら. Contoh: 払う - Membayar.",
    examples: [
      { word: "払う", reading: "はらう", meaning: "Membayar" },
      { word: "支払い", reading: "しはらい", meaning: "Pembayaran" },
    ],
  },
  {
    char: "支",
    on: "シ",
    kun: "ささ",
    meaning: "Mendukung",
    explanation:
      "Kanji yang berarti 'mendukung', dibaca onyomi シ dan kunyomi ささ. Contoh: 支払い - Pembayaran.",
    examples: [
      { word: "支払い", reading: "しはらい", meaning: "Pembayaran" },
      { word: "支持", reading: "しじ", meaning: "Dukungan" },
    ],
  },
  {
    char: "返",
    on: "ヘン",
    kun: "かえ",
    meaning: "Mengembalikan",
    explanation:
      "Kanji yang berarti 'mengembalikan', dibaca onyomi ヘン dan kunyomi かえ. Contoh: 返す - Mengembalikan.",
    examples: [
      { word: "返す", reading: "かえす", meaning: "Mengembalikan" },
      { word: "返事", reading: "へんじ", meaning: "Balasan" },
    ],
  },
  {
    char: "送",
    on: "ソウ",
    kun: "おく",
    meaning: "Mengirim",
    explanation:
      "Kanji yang berarti 'mengirim', dibaca onyomi ソウ dan kunyomi おく. Contoh: 送る - Mengirim.",
    examples: [
      { word: "送る", reading: "おくる", meaning: "Mengirim" },
      { word: "送別", reading: "そうべつ", meaning: "Perpisahan" },
    ],
  },
  {
    char: "受",
    on: "ジュ",
    kun: "う",
    meaning: "Menerima",
    explanation:
      "Kanji yang berarti 'menerima', dibaca onyomi ジュ dan kunyomi う. Contoh: 受ける - Menerima.",
    examples: [
      { word: "受ける", reading: "うける", meaning: "Menerima" },
      { word: "受付", reading: "うけつけ", meaning: "Resepsionis" },
    ],
  },
  {
    char: "集",
    on: "シュウ",
    kun: "あつ",
    meaning: "Berkumpul",
    explanation:
      "Kanji yang berarti 'berkumpul', dibaca onyomi シュウ dan kunyomi あつ. Contoh: 集める - Mengumpulkan.",
    examples: [
      { word: "集める", reading: "あつめる", meaning: "Mengumpulkan" },
      { word: "集合", reading: "しゅうごう", meaning: "Kumpul" },
    ],
  },
  {
    char: "配",
    on: "ハイ",
    kun: "くば",
    meaning: "Mendistribusikan",
    explanation:
      "Kanji yang berarti 'mendistribusikan', dibaca onyomi ハイ dan kunyomi くば. Contoh: 配る - Membagi.",
    examples: [
      { word: "配る", reading: "くばる", meaning: "Membagi" },
      { word: "心配", reading: "しんぱい", meaning: "Khawatir" },
    ],
  },
  {
    char: "届",
    on: "トドク",
    kun: "とど",
    meaning: "Sampai / Menyampaikan",
    explanation:
      "Kanji yang berarti 'sampai / menyampaikan', dibaca onyomi トドク dan kunyomi とど. Contoh: 届く - Sampai.",
    examples: [
      { word: "届く", reading: "とどく", meaning: "Sampai" },
      { word: "届ける", reading: "とどける", meaning: "Mengantarkan" },
    ],
  },
  {
    char: "選",
    on: "セン",
    kun: "えら",
    meaning: "Memilih",
    explanation:
      "Kanji yang berarti 'memilih', dibaca onyomi セン dan kunyomi えら. Contoh: 選ぶ - Memilih.",
    examples: [
      { word: "選ぶ", reading: "えらぶ", meaning: "Memilih" },
      { word: "選択", reading: "せんたく", meaning: "Pilihan" },
    ],
  },
  {
    char: "決",
    on: "ケツ",
    kun: "き",
    meaning: "Memutuskan",
    explanation:
      "Kanji yang berarti 'memutuskan', dibaca onyomi ケツ dan kunyomi き. Contoh: 決める - Memutuskan.",
    examples: [
      { word: "決める", reading: "きめる", meaning: "Memutuskan" },
      { word: "解決", reading: "かいけつ", meaning: "Penyelesaian" },
    ],
  },
  {
    char: "解",
    on: "カイ",
    kun: "と",
    meaning: "Memahami / Memecahkan",
    explanation:
      "Kanji yang berarti 'memahami / memecahkan', dibaca onyomi カイ dan kunyomi と. Contoh: 解決 - Penyelesaian.",
    examples: [
      { word: "解決", reading: "かいけつ", meaning: "Penyelesaian" },
      { word: "理解", reading: "りかい", meaning: "Pemahaman" },
    ],
  },
  {
    char: "理",
    on: "リ",
    kun: "",
    meaning: "Alasan / Prinsip",
    explanation:
      "Kanji yang berarti 'alasan / prinsip', dibaca onyomi リ. Contoh: 理解 - Pemahaman.",
    examples: [
      { word: "理解", reading: "りかい", meaning: "Pemahaman" },
      { word: "理由", reading: "りゆう", meaning: "Alasan" },
    ],
  },
  {
    char: "答",
    on: "トウ",
    kun: "こた",
    meaning: "Menjawab",
    explanation:
      "Kanji yang berarti 'menjawab', dibaca onyomi トウ dan kunyomi こた. Contoh: 答える - Menjawab.",
    examples: [
      { word: "答える", reading: "こたえる", meaning: "Menjawab" },
      { word: "回答", reading: "かいとう", meaning: "Jawaban" },
    ],
  },
  {
    char: "問",
    on: "モン",
    kun: "と",
    meaning: "Bertanya",
    explanation:
      "Kanji yang berarti 'bertanya', dibaca onyomi モン dan kunyomi と. Contoh: 問題 - Masalah.",
    examples: [
      { word: "問題", reading: "もんだい", meaning: "Masalah" },
      { word: "質問", reading: "しつもん", meaning: "Pertanyaan" },
    ],
  },
  {
    char: "願",
    on: "ガン",
    kun: "ねが",
    meaning: "Berharap / Memohon",
    explanation:
      "Kanji yang berarti 'berharap / memohon', dibaca onyomi ガン dan kunyomi ねが. Contoh: 願う - Berharap.",
    examples: [
      { word: "願う", reading: "ねがう", meaning: "Berharap" },
      { word: "お願い", reading: "おねがい", meaning: "Permintaan" },
    ],
  },
  {
    char: "頑",
    on: "ガン",
    kun: "",
    meaning: "Keras kepala / Gigih",
    explanation:
      "Kanji yang berarti 'keras kepala / gigih', dibaca onyomi ガン. Contoh: 頑張る - Berusaha keras.",
    examples: [
      { word: "頑張る", reading: "がんばる", meaning: "Berusaha keras" },
      { word: "頑固", reading: "がんこ", meaning: "Keras kepala" },
    ],
  },
  {
    char: "張",
    on: "チョウ",
    kun: "は",
    meaning: "Merentangkan",
    explanation:
      "Kanji yang berarti 'merentangkan', dibaca onyomi チョウ dan kunyomi は. Contoh: 頑張る - Berusaha keras.",
    examples: [
      { word: "頑張る", reading: "がんばる", meaning: "Berusaha keras" },
      { word: "主張", reading: "しゅちょう", meaning: "Pernyataan" },
    ],
  },
  {
    char: "負",
    on: "フ",
    kun: "ま",
    meaning: "Kalah / Menanggung",
    explanation:
      "Kanji yang berarti 'kalah / menanggung', dibaca onyomi フ dan kunyomi ま. Contoh: 負ける - Kalah.",
    examples: [
      { word: "負ける", reading: "まける", meaning: "Kalah" },
      { word: "負担", reading: "ふたん", meaning: "Beban" },
    ],
  },
  {
    char: "勝",
    on: "ショウ",
    kun: "か",
    meaning: "Menang",
    explanation:
      "Kanji yang berarti 'menang', dibaca onyomi ショウ dan kunyomi か. Contoh: 勝つ - Menang.",
    examples: [
      { word: "勝つ", reading: "かつ", meaning: "Menang" },
      { word: "勝利", reading: "しょうり", meaning: "Kemenangan" },
    ],
  },
  {
    char: "争",
    on: "ソウ",
    kun: "あらそ",
    meaning: "Bersaing / Bertengkar",
    explanation:
      "Kanji yang berarti 'bersaing / bertengkar', dibaca onyomi ソウ dan kunyomi あらそ. Contoh: 争う - Bersaing.",
    examples: [
      { word: "争う", reading: "あらそう", meaning: "Bersaing" },
      { word: "競争", reading: "きょうそう", meaning: "Kompetisi" },
    ],
  },
  {
    char: "競",
    on: "キョウ",
    kun: "きそ",
    meaning: "Bersaing",
    explanation:
      "Kanji yang berarti 'bersaing', dibaca onyomi キョウ dan kunyomi きそ. Contoh: 競争 - Kompetisi.",
    examples: [
      { word: "競争", reading: "きょうそう", meaning: "Kompetisi" },
      { word: "競技", reading: "きょうぎ", meaning: "Perlombaan" },
    ],
  },
  {
    char: "約",
    on: "ヤク",
    kun: "",
    meaning: "Janji / Kira-kira",
    explanation:
      "Kanji yang berarti 'janji / kira-kira', dibaca onyomi ヤク. Contoh: 約束 - Janji.",
    examples: [
      { word: "約束", reading: "やくそく", meaning: "Janji" },
      { word: "約", reading: "やく", meaning: "Kira-kira" },
    ],
  },
  {
    char: "束",
    on: "ソク",
    kun: "たば",
    meaning: "Ikatan / Janji",
    explanation:
      "Kanji yang berarti 'ikatan / janji', dibaca onyomi ソク dan kunyomi たば. Contoh: 約束 - Janji.",
    examples: [
      { word: "約束", reading: "やくそく", meaning: "Janji" },
      { word: "束ねる", reading: "たばねる", meaning: "Mengikat" },
    ],
  },
  {
    char: "念",
    on: "ネン",
    kun: "",
    meaning: "Pikiran / Perasaan",
    explanation:
      "Kanji yang berarti 'pikiran / perasaan', dibaca onyomi ネン. Contoh: 記念 - Peringatan.",
    examples: [
      { word: "記念", reading: "きねん", meaning: "Peringatan" },
      { word: "残念", reading: "ざんねん", meaning: "Sayang sekali" },
    ],
  },
  {
    char: "感",
    on: "カン",
    kun: "",
    meaning: "Perasaan",
    explanation:
      "Kanji yang berarti 'perasaan', dibaca onyomi カン. Contoh: 感じる - Merasakan.",
    examples: [
      { word: "感じる", reading: "かんじる", meaning: "Merasakan" },
      { word: "感謝", reading: "かんしゃ", meaning: "Terima kasih" },
    ],
  },
  {
    char: "謝",
    on: "シャ",
    kun: "あやま",
    meaning: "Meminta maaf",
    explanation:
      "Kanji yang berarti 'meminta maaf', dibaca onyomi シャ dan kunyomi あやま. Contoh: 謝る - Meminta maaf.",
    examples: [
      { word: "謝る", reading: "あやまる", meaning: "Meminta maaf" },
      { word: "感謝", reading: "かんしゃ", meaning: "Terima kasih" },
    ],
  },
  {
    char: "笑",
    on: "ショウ",
    kun: "わら",
    meaning: "Tertawa",
    explanation:
      "Kanji yang berarti 'tertawa', dibaca onyomi ショウ dan kunyomi わら. Contoh: 笑う - Tertawa.",
    examples: [
      { word: "笑う", reading: "わらう", meaning: "Tertawa" },
      { word: "笑顔", reading: "えがお", meaning: "Wajah tersenyum" },
    ],
  },
  {
    char: "泣",
    on: "キュウ",
    kun: "な",
    meaning: "Menangis",
    explanation:
      "Kanji yang berarti 'menangis', dibaca onyomi キュウ dan kunyomi な. Contoh: 泣く - Menangis.",
    examples: [
      { word: "泣く", reading: "なく", meaning: "Menangis" },
      { word: "泣き声", reading: "なきごえ", meaning: "Suara tangisan" },
    ],
  },
  {
    char: "怒",
    on: "ド",
    kun: "おこ",
    meaning: "Marah",
    explanation:
      "Kanji yang berarti 'marah', dibaca onyomi ド dan kunyomi おこ. Contoh: 怒る - Marah.",
    examples: [
      { word: "怒る", reading: "おこる", meaning: "Marah" },
      { word: "怒り", reading: "いかり", meaning: "Kemarahan" },
    ],
  },
  {
    char: "喜",
    on: "キ",
    kun: "よろこ",
    meaning: "Gembira",
    explanation:
      "Kanji yang berarti 'gembira', dibaca onyomi キ dan kunyomi よろこ. Contoh: 喜ぶ - Bergembira.",
    examples: [
      { word: "喜ぶ", reading: "よろこぶ", meaning: "Bergembira" },
      { word: "喜び", reading: "よろこび", meaning: "Kegembiraan" },
    ],
  },
  {
    char: "苦",
    on: "ク",
    kun: "くる",
    meaning: "Menderita / Pahit",
    explanation:
      "Kanji yang berarti 'menderita / pahit', dibaca onyomi ク dan kunyomi くる. Contoh: 苦労 - Kesulitan.",
    examples: [
      { word: "苦労", reading: "くろう", meaning: "Kesulitan" },
      { word: "苦しい", reading: "くるしい", meaning: "Menderita" },
    ],
  },
  {
    char: "楽",
    on: "ラク",
    kun: "たの",
    meaning: "Menyenangkan / Mudah",
    explanation:
      "Kanji yang berarti 'menyenangkan / mudah', dibaca onyomi ラク dan kunyomi たの. Contoh: 楽しい - Menyenangkan.",
    examples: [
      { word: "楽しい", reading: "たのしい", meaning: "Menyenangkan" },
      { word: "楽", reading: "らく", meaning: "Nyaman" },
    ],
  },
  {
    char: "静",
    on: "セイ",
    kun: "しず",
    meaning: "Sunyi / Tenang",
    explanation:
      "Kanji yang berarti 'sunyi / tenang', dibaca onyomi セイ dan kunyomi しず. Contoh: 静か - Sunyi.",
    examples: [
      { word: "静か", reading: "しずか", meaning: "Sunyi" },
      { word: "静止", reading: "せいし", meaning: "Diam" },
    ],
  },
  {
    char: "深",
    on: "シン",
    kun: "ふか",
    meaning: "Dalam / Mendalam",
    explanation:
      "Kanji yang berarti 'dalam / mendalam', dibaca onyomi シン dan kunyomi ふか. Contoh: 深い - Dalam.",
    examples: [
      { word: "深い", reading: "ふかい", meaning: "Dalam" },
      { word: "深夜", reading: "しんや", meaning: "Tengah malam" },
    ],
  },
  {
    char: "細",
    on: "サイ",
    kun: "ほそ",
    meaning: "Tipis / Rinci",
    explanation:
      "Kanji yang berarti 'tipis / rinci', dibaca onyomi サイ dan kunyomi ほそ. Contoh: 細い - Tipis.",
    examples: [
      { word: "細い", reading: "ほそい", meaning: "Tipis" },
      { word: "詳細", reading: "しょうさい", meaning: "Rincian" },
    ],
  },
  {
    char: "重",
    on: "ジュウ",
    kun: "おも",
    meaning: "Berat / Penting",
    explanation:
      "Kanji yang berarti 'berat / penting', dibaca onyomi ジュウ dan kunyomi おも. Contoh: 重い - Berat.",
    examples: [
      { word: "重い", reading: "おもい", meaning: "Berat" },
      { word: "重要", reading: "じゅうよう", meaning: "Penting" },
    ],
  },
  {
    char: "軽",
    on: "ケイ",
    kun: "かる",
    meaning: "Ringan",
    explanation:
      "Kanji yang berarti 'ringan', dibaca onyomi ケイ dan kunyomi かる. Contoh: 軽い - Ringan.",
    examples: [
      { word: "軽い", reading: "かるい", meaning: "Ringan" },
      { word: "軽減", reading: "けいげん", meaning: "Pengurangan" },
    ],
  },
  {
    char: "速",
    on: "ソク",
    kun: "はや",
    meaning: "Cepat",
    explanation:
      "Kanji yang berarti 'cepat', dibaca onyomi ソク dan kunyomi はや. Contoh: 速い - Cepat.",
    examples: [
      { word: "速い", reading: "はやい", meaning: "Cepat" },
      { word: "速度", reading: "そくど", meaning: "Kecepatan" },
    ],
  },
  {
    char: "遅",
    on: "チ",
    kun: "おそ",
    meaning: "Lambat / Terlambat",
    explanation:
      "Kanji yang berarti 'lambat / terlambat', dibaca onyomi チ dan kunyomi おそ. Contoh: 遅い - Lambat.",
    examples: [
      { word: "遅い", reading: "おそい", meaning: "Lambat" },
      { word: "遅刻", reading: "ちこく", meaning: "Terlambat" },
    ],
  },
  {
    char: "腹",
    on: "フク",
    kun: "はら",
    meaning: "Perut",
    explanation:
      "Kanji yang berarti 'Perut', dibaca onyomi フク dan kunyomi はら. Makna asli: abdomen, belly, stomach.",
    examples: [
      { word: "腹", reading: "はら", meaning: "Perut" },
      { word: "お腹", reading: "おなか", meaning: "Perut (umum)" },
    ],
  },
  {
    char: "能",
    on: "ノウ",
    kun: "-",
    meaning: "Kemampuan",
    explanation:
      "Kanji yang berarti 'Kemampuan', dibaca onyomi ノウ. Makna asli: ability, talent, skill.",
    examples: [
      { word: "能力", reading: "のうりょく", meaning: "Kemampuan" },
      { word: "可能", reading: "かのう", meaning: "Mungkin" },
    ],
  },
  {
    char: "偶",
    on: "グウ",
    kun: "たま",
    meaning: "Kebetulan / Genap",
    explanation:
      "Kanji yang berarti 'Kebetulan / Genap', dibaca onyomi グウ dan kunyomi たま. Makna asli: accidentally, even number, couple.",
    examples: [
      { word: "偶然", reading: "ぐうぜん", meaning: "Kebetulan" },
      { word: "偶数", reading: "ぐうすう", meaning: "Bilangan genap" },
    ],
  },
  {
    char: "達",
    on: "タツ",
    kun: "-たち",
    meaning: "Mencapai",
    explanation:
      "Kanji yang berarti 'Mencapai', dibaca onyomi タツ dan kunyomi -たち. Makna asli: accomplished, reach, arrive.",
    examples: [
      { word: "友達", reading: "ともだち", meaning: "Teman" },
      { word: "発達", reading: "はったつ", meaning: "Perkembangan" },
    ],
  },
  {
    char: "付",
    on: "フ",
    kun: "つける",
    meaning: "Menempel / Melampirkan",
    explanation:
      "Kanji yang berarti 'Menempel / Melampirkan', dibaca onyomi フ dan kunyomi つける. Makna asli: adhere, attach, append.",
    examples: [
      { word: "付ける", reading: "つける", meaning: "Menempelkan" },
      { word: "受付", reading: "うけつけ", meaning: "Resepsionis" },
    ],
  },
  {
    char: "偉",
    on: "イ",
    kun: "えらい",
    meaning: "Hebat / Agung",
    explanation:
      "Kanji yang berarti 'Hebat / Agung', dibaca onyomi イ dan kunyomi えらい. Makna asli: admirable, greatness, remarkable.",
    examples: [
      { word: "偉い", reading: "えらい", meaning: "Hebat" },
      { word: "偉大", reading: "いだい", meaning: "Agung" },
    ],
  },
  {
    char: "警",
    on: "ケイ",
    kun: "いましめる",
    meaning: "Waspada / Peringatan",
    explanation:
      "Kanji yang berarti 'Waspada / Peringatan', dibaca onyomi ケイ dan kunyomi いましめる. Makna asli: admonish, commandment.",
    examples: [
      { word: "警察", reading: "けいさつ", meaning: "Polisi" },
      { word: "警告", reading: "けいこく", meaning: "Peringatan" },
    ],
  },
  {
    char: "進",
    on: "シン",
    kun: "すすむ",
    meaning: "Maju",
    explanation:
      "Kanji yang berarti 'Maju', dibaca onyomi シン dan kunyomi すすむ. Makna asli: advance, proceed, progress.",
    examples: [
      { word: "進む", reading: "すすむ", meaning: "Maju" },
      { word: "進歩", reading: "しんぽ", meaning: "Kemajuan" },
    ],
  },
  {
    char: "皆",
    on: "カイ",
    kun: "みな",
    meaning: "Semua",
    explanation:
      "Kanji yang berarti 'Semua', dibaca onyomi カイ dan kunyomi みな. Makna asli: all, everything.",
    examples: [
      { word: "皆さん", reading: "みなさん", meaning: "Semua orang" },
      { word: "皆", reading: "みな", meaning: "Semua" },
    ],
  },
  {
    char: "望",
    on: "ボウ",
    kun: "のぞむ",
    meaning: "Harapan / Mengharap",
    explanation:
      "Kanji yang berarti 'Harapan / Mengharap', dibaca onyomi ボウ dan kunyomi のぞむ. Makna asli: hope, desire, aspire to.",
    examples: [
      { word: "希望", reading: "きぼう", meaning: "Harapan" },
      { word: "望む", reading: "のぞむ", meaning: "Mengharapkan" },
    ],
  },
  {
    char: "祖",
    on: "ソ",
    kun: "-",
    meaning: "Leluhur",
    explanation:
      "Kanji yang berarti 'Leluhur', dibaca onyomi ソ. Makna asli: ancestor, pioneer, founder.",
    examples: [
      { word: "祖父", reading: "そふ", meaning: "Kakek" },
      { word: "祖母", reading: "そぼ", meaning: "Nenek" },
    ],
  },
  {
    char: "反",
    on: "ハン",
    kun: "そる",
    meaning: "Berlawanan / Anti",
    explanation:
      "Kanji yang berarti 'Berlawanan / Anti', dibaca onyomi ハン dan kunyomi そる. Makna asli: anti-, opposite.",
    examples: [
      { word: "反対", reading: "はんたい", meaning: "Berlawanan" },
      { word: "反省", reading: "はんせい", meaning: "Introspeksi" },
    ],
  },
  {
    char: "賛",
    on: "サン",
    kun: "-",
    meaning: "Menyetujui / Memuji",
    explanation:
      "Kanji yang berarti 'Menyetujui / Memuji', dibaca onyomi サン. Makna asli: approve, praise, agree with.",
    examples: [
      { word: "賛成", reading: "さんせい", meaning: "Setuju" },
      { word: "称賛", reading: "しょうさん", meaning: "Pujian" },
    ],
  },
  {
    char: "論",
    on: "ロン",
    kun: "-",
    meaning: "Argumen / Diskusi",
    explanation:
      "Kanji yang berarti 'Argumen / Diskusi', dibaca onyomi ロン. Makna asli: argument, discourse.",
    examples: [
      { word: "議論", reading: "ぎろん", meaning: "Diskusi/debat" },
      { word: "論文", reading: "ろんぶん", meaning: "Makalah/skripsi" },
    ],
  },
  {
    char: "到",
    on: "トウ",
    kun: "いたる",
    meaning: "Tiba / Mencapai",
    explanation:
      "Kanji yang berarti 'Tiba / Mencapai', dibaca onyomi トウ dan kunyomi いたる. Makna asli: arrival, reach, attain.",
    examples: [
      { word: "到着", reading: "とうちゃく", meaning: "Kedatangan" },
      { word: "到達", reading: "とうたつ", meaning: "Mencapai" },
    ],
  },
  {
    char: "術",
    on: "ジュツ",
    kun: "すべ",
    meaning: "Teknik / Keahlian",
    explanation:
      "Kanji yang berarti 'Teknik / Keahlian', dibaca onyomi ジュツ dan kunyomi すべ. Makna asli: art, technique, skill, means.",
    examples: [
      { word: "技術", reading: "ぎじゅつ", meaning: "Teknologi/keterampilan" },
      { word: "手術", reading: "しゅじゅつ", meaning: "Operasi (medis)" },
    ],
  },
  {
    char: "登",
    on: "トウ",
    kun: "のぼる",
    meaning: "Menaiki / Mendaki",
    explanation:
      "Kanji yang berarti 'Menaiki / Mendaki', dibaca onyomi トウ dan kunyomi のぼる. Makna asli: ascend, climb up.",
    examples: [
      { word: "登る", reading: "のぼる", meaning: "Mendaki" },
      { word: "登録", reading: "とうろく", meaning: "Pendaftaran" },
    ],
  },
  {
    char: "資",
    on: "シ",
    kun: "-",
    meaning: "Modal / Sumber daya",
    explanation:
      "Kanji yang berarti 'Modal / Sumber daya', dibaca onyomi シ. Makna asli: assets, resources, capital.",
    examples: [
      { word: "資料", reading: "しりょう", meaning: "Materi/dokumen" },
      { word: "資金", reading: "しきん", meaning: "Dana" },
    ],
  },
  {
    char: "組",
    on: "ソ",
    kun: "くむ",
    meaning: "Menyusun / Kelompok",
    explanation:
      "Kanji yang berarti 'Menyusun / Kelompok', dibaca onyomi ソ dan kunyomi くむ. Makna asli: association, construct, assemble.",
    examples: [
      { word: "組む", reading: "くむ", meaning: "Menyusun" },
      { word: "番組", reading: "ばんぐみ", meaning: "Acara siaran" },
    ],
  },
  {
    char: "迷",
    on: "メイ",
    kun: "まよう",
    meaning: "Bingung / Tersesat",
    explanation:
      "Kanji yang berarti 'Bingung / Tersesat', dibaca onyomi メイ dan kunyomi まよう. Makna asli: astray, be perplexed, lost.",
    examples: [
      { word: "迷う", reading: "まよう", meaning: "Bingung" },
      { word: "迷子", reading: "まいご", meaning: "Anak hilang" },
    ],
  },
  {
    char: "権",
    on: "ケン",
    kun: "-",
    meaning: "Kekuasaan / Hak",
    explanation:
      "Kanji yang berarti 'Kekuasaan / Hak', dibaca onyomi ケン. Makna asli: authority, power, rights.",
    examples: [
      { word: "権利", reading: "けんり", meaning: "Hak" },
      { word: "人権", reading: "じんけん", meaning: "Hak asasi manusia" },
    ],
  },
  {
    char: "球",
    on: "キュウ",
    kun: "たま",
    meaning: "Bola",
    explanation:
      "Kanji yang berarti 'Bola', dibaca onyomi キュウ dan kunyomi たま. Makna asli: ball, sphere.",
    examples: [
      { word: "地球", reading: "ちきゅう", meaning: "Bumi" },
      { word: "野球", reading: "やきゅう", meaning: "Bisbol" },
    ],
  },
  {
    char: "美",
    on: "ビ",
    kun: "うつくしい",
    meaning: "Keindahan",
    explanation:
      "Kanji yang berarti 'Keindahan', dibaca onyomi ビ dan kunyomi うつくしい. Makna asli: beauty, beautiful.",
    examples: [
      { word: "美しい", reading: "うつくしい", meaning: "Indah" },
      { word: "美術", reading: "びじゅつ", meaning: "Seni rupa" },
    ],
  },
  {
    char: "招",
    on: "ショウ",
    kun: "まねく",
    meaning: "Mengundang",
    explanation:
      "Kanji yang berarti 'Mengundang', dibaca onyomi ショウ dan kunyomi まねく. Makna asli: beckon, invite, summon.",
    examples: [
      { word: "招待", reading: "しょうたい", meaning: "Undangan" },
      { word: "招く", reading: "まねく", meaning: "Mengundang" },
    ],
  },
  {
    char: "似",
    on: "ジ",
    kun: "にる",
    meaning: "Menyerupai",
    explanation:
      "Kanji yang berarti 'Menyerupai', dibaca onyomi ジ dan kunyomi にる. Makna asli: becoming, resemble, imitate.",
    examples: [
      { word: "似る", reading: "にる", meaning: "Mirip" },
      { word: "似合う", reading: "にあう", meaning: "Cocok/serasi" },
    ],
  },
  {
    char: "予",
    on: "ヨ",
    kun: "あらかじめ",
    meaning: "Sebelumnya",
    explanation:
      "Kanji yang berarti 'Sebelumnya', dibaca onyomi ヨ dan kunyomi あらかじめ. Makna asli: beforehand, previous.",
    examples: [
      { word: "予定", reading: "よてい", meaning: "Rencana" },
      { word: "予約", reading: "よやく", meaning: "Reservasi" },
    ],
  },
  {
    char: "曲",
    on: "キョク",
    kun: "まがる",
    meaning: "Membengkok / Lagu",
    explanation:
      "Kanji yang berarti 'Membengkok / Lagu', dibaca onyomi キョク dan kunyomi まがる. Makna asli: bend, music, melody, curve.",
    examples: [
      { word: "曲がる", reading: "まがる", meaning: "Berbelok" },
      { word: "曲", reading: "きょく", meaning: "Lagu" },
    ],
  },
  {
    char: "与",
    on: "ヨ",
    kun: "あたえる",
    meaning: "Memberi",
    explanation:
      "Kanji yang berarti 'Memberi', dibaca onyomi ヨ dan kunyomi あたえる. Makna asli: bestow, give, award, provide.",
    examples: [
      { word: "与える", reading: "あたえる", meaning: "Memberikan" },
      { word: "給与", reading: "きゅうよ", meaning: "Gaji" },
    ],
  },
  {
    char: "責",
    on: "セキ",
    kun: "せめる",
    meaning: "Menyalahkan / Tanggung jawab",
    explanation:
      "Kanji yang berarti 'Menyalahkan / Tanggung jawab', dibaca onyomi セキ dan kunyomi せめる. Makna asli: blame, condemn, censure.",
    examples: [
      { word: "責任", reading: "せきにん", meaning: "Tanggung jawab" },
      { word: "責める", reading: "せめる", meaning: "Menyalahkan" },
    ],
  },
  {
    char: "福",
    on: "フク",
    kun: "-",
    meaning: "Keberuntungan",
    explanation:
      "Kanji yang berarti 'Keberuntungan', dibaca onyomi フク. Makna asli: blessing, fortune, luck.",
    examples: [
      { word: "幸福", reading: "こうふく", meaning: "Kebahagiaan" },
      { word: "福祉", reading: "ふくし", meaning: "Kesejahteraan" },
    ],
  },
  {
    char: "吹",
    on: "スイ",
    kun: "ふく",
    meaning: "Meniup",
    explanation:
      "Kanji yang berarti 'Meniup', dibaca onyomi スイ dan kunyomi ふく. Makna asli: blow, breathe, puff.",
    examples: [
      { word: "吹く", reading: "ふく", meaning: "Meniup/bertiup" },
      { word: "吹雪", reading: "ふぶき", meaning: "Badai salju" },
    ],
  },
  {
    char: "両",
    on: "リョウ",
    kun: "-",
    meaning: "Kedua / Keduanya",
    explanation:
      "Kanji yang berarti 'Kedua / Keduanya', dibaca onyomi リョウ. Makna asli: both, counter for vehicles.",
    examples: [
      { word: "両方", reading: "りょうほう", meaning: "Keduanya" },
      { word: "両親", reading: "りょうしん", meaning: "Kedua orang tua" },
    ],
  },
  {
    char: "箱",
    on: "ソウ",
    kun: "はこ",
    meaning: "Kotak",
    explanation:
      "Kanji yang berarti 'Kotak', dibaca onyomi ソウ dan kunyomi はこ. Makna asli: box, chest, case.",
    examples: [
      { word: "箱", reading: "はこ", meaning: "Kotak" },
      { word: "本箱", reading: "ほんばこ", meaning: "Rak buku" },
    ],
  },
  {
    char: "息",
    on: "ソク",
    kun: "いき",
    meaning: "Napas / Anak laki-laki",
    explanation:
      "Kanji yang berarti 'Napas / Anak laki-laki', dibaca onyomi ソク dan kunyomi いき. Makna asli: breath, respiration, son.",
    examples: [
      { word: "息", reading: "いき", meaning: "Napas" },
      { word: "息子", reading: "むすこ", meaning: "Anak laki-laki" },
    ],
  },
  {
    char: "局",
    on: "キョク",
    kun: "-",
    meaning: "Biro / Kantor",
    explanation:
      "Kanji yang berarti 'Biro / Kantor', dibaca onyomi キョク. Makna asli: bureau, board, office.",
    examples: [
      { word: "郵便局", reading: "ゆうびんきょく", meaning: "Kantor pos" },
      { word: "薬局", reading: "やっきょく", meaning: "Apotek" },
    ],
  },
  {
    char: "官",
    on: "カン",
    kun: "-",
    meaning: "Birokrat / Pemerintah",
    explanation:
      "Kanji yang berarti 'Birokrat / Pemerintah', dibaca onyomi カン. Makna asli: bureaucrat, the government.",
    examples: [
      { word: "警官", reading: "けいかん", meaning: "Polisi" },
      { word: "官僚", reading: "かんりょう", meaning: "Birokrat" },
    ],
  },
  {
    char: "忙",
    on: "ボウ",
    kun: "いそがしい",
    meaning: "Sibuk",
    explanation:
      "Kanji yang berarti 'Sibuk', dibaca onyomi ボウ dan kunyomi いそがしい. Makna asli: busy, occupied, restless.",
    examples: [
      { word: "忙しい", reading: "いそがしい", meaning: "Sibuk" },
      { word: "多忙", reading: "たぼう", meaning: "Sangat sibuk" },
    ],
  },
  {
    char: "訪",
    on: "ホウ",
    kun: "たずねる",
    meaning: "Mengunjungi",
    explanation:
      "Kanji yang berarti 'Mengunjungi', dibaca onyomi ホウ dan kunyomi たずねる. Makna asli: call on, visit, look up.",
    examples: [
      { word: "訪ねる", reading: "たずねる", meaning: "Mengunjungi" },
      { word: "訪問", reading: "ほうもん", meaning: "Kunjungan" },
    ],
  },
  {
    char: "呼",
    on: "コ",
    kun: "よぶ",
    meaning: "Memanggil",
    explanation:
      "Kanji yang berarti 'Memanggil', dibaca onyomi コ dan kunyomi よぶ. Makna asli: call, call out to, invite.",
    examples: [
      { word: "呼ぶ", reading: "よぶ", meaning: "Memanggil" },
      { word: "呼吸", reading: "こきゅう", meaning: "Pernapasan" },
    ],
  },
  {
    char: "捕",
    on: "ホ",
    kun: "つかまえる",
    meaning: "Menangkap",
    explanation:
      "Kanji yang berarti 'Menangkap', dibaca onyomi ホ dan kunyomi つかまえる. Makna asli: catch, capture.",
    examples: [
      { word: "捕まえる", reading: "つかまえる", meaning: "Menangkap" },
      { word: "逮捕", reading: "たいほ", meaning: "Penangkapan" },
    ],
  },
  {
    char: "因",
    on: "イン",
    kun: "よる",
    meaning: "Penyebab",
    explanation:
      "Kanji yang berarti 'Penyebab', dibaca onyomi イン dan kunyomi よる. Makna asli: cause, factor, depend on.",
    examples: [
      { word: "原因", reading: "げんいん", meaning: "Penyebab" },
      { word: "要因", reading: "よういん", meaning: "Faktor" },
    ],
  },
  {
    char: "追",
    on: "ツイ",
    kun: "おう",
    meaning: "Mengejar",
    explanation:
      "Kanji yang berarti 'Mengejar', dibaca onyomi ツイ dan kunyomi おう. Makna asli: chase, drive away, pursue.",
    examples: [
      { word: "追う", reading: "おう", meaning: "Mengejar" },
      { word: "追加", reading: "ついか", meaning: "Tambahan" },
    ],
  },
  {
    char: "鳴",
    on: "メイ",
    kun: "なく",
    meaning: "Berbunyi",
    explanation:
      "Kanji yang berarti 'Berbunyi', dibaca onyomi メイ dan kunyomi なく. Makna asli: chirp, cry, sound, ring.",
    examples: [
      { word: "鳴る", reading: "なる", meaning: "Berdering/berbunyi" },
      { word: "鳴く", reading: "なく", meaning: "Berkicau/mengeong" },
    ],
  },
  {
    char: "晴",
    on: "セイ",
    kun: "はれる",
    meaning: "Cerah",
    explanation:
      "Kanji yang berarti 'Cerah', dibaca onyomi セイ dan kunyomi はれる. Makna asli: clear up.",
    examples: [
      { word: "晴れる", reading: "はれる", meaning: "Cerah" },
      { word: "晴天", reading: "せいてん", meaning: "Cuaca cerah" },
    ],
  },
  {
    char: "候",
    on: "コウ",
    kun: "そうろう",
    meaning: "Iklim / Musim",
    explanation:
      "Kanji yang berarti 'Iklim / Musim', dibaca onyomi コウ dan kunyomi そうろう. Makna asli: climate, season, weather.",
    examples: [
      { word: "気候", reading: "きこう", meaning: "Iklim" },
      { word: "候補", reading: "こうほ", meaning: "Kandidat" },
    ],
  },
  {
    char: "想",
    on: "ソウ",
    kun: "おもう",
    meaning: "Pikiran / Gagasan",
    explanation:
      "Kanji yang berarti 'Pikiran / Gagasan', dibaca onyomi ソウ dan kunyomi おもう. Makna asli: concept, think, idea, thought.",
    examples: [
      { word: "予想", reading: "よそう", meaning: "Perkiraan" },
      { word: "想像", reading: "そうぞう", meaning: "Imajinasi" },
    ],
  },
  {
    char: "容",
    on: "ヨウ",
    kun: "いれる",
    meaning: "Menampung / Wujud",
    explanation:
      "Kanji yang berarti 'Menampung / Wujud', dibaca onyomi ヨウ dan kunyomi いれる. Makna asli: contain, form, looks.",
    examples: [
      { word: "内容", reading: "ないよう", meaning: "Isi/konten" },
      { word: "容易", reading: "ようい", meaning: "Mudah" },
    ],
  },
  {
    char: "杯",
    on: "ハイ",
    kun: "さかずき",
    meaning: "Cangkir / Gelas",
    explanation:
      "Kanji yang berarti 'Cangkir / Gelas', dibaca onyomi ハイ dan kunyomi さかずき. Makna asli: counter for cupfuls, glass.",
    examples: [
      { word: "一杯", reading: "いっぱい", meaning: "Satu gelas/penuh" },
      { word: "乾杯", reading: "かんぱい", meaning: "Bersulang" },
    ],
  },
  {
    char: "庭",
    on: "テイ",
    kun: "にわ",
    meaning: "Halaman / Taman",
    explanation:
      "Kanji yang berarti 'Halaman / Taman', dibaca onyomi テイ dan kunyomi にわ. Makna asli: courtyard, garden, yard.",
    examples: [
      { word: "庭", reading: "にわ", meaning: "Halaman/taman" },
      { word: "家庭", reading: "かてい", meaning: "Keluarga/rumah tangga" },
    ],
  },
  {
    char: "犯",
    on: "ハン",
    kun: "おかす",
    meaning: "Kejahatan / Melanggar",
    explanation:
      "Kanji yang berarti 'Kejahatan / Melanggar', dibaca onyomi ハン dan kunyomi おかす. Makna asli: crime, sin, offense.",
    examples: [
      { word: "犯人", reading: "はんにん", meaning: "Pelaku kejahatan" },
      { word: "犯罪", reading: "はんざい", meaning: "Kejahatan" },
    ],
  },
  {
    char: "込",
    on: "-",
    kun: "こむ",
    meaning: "Ramai / Termasuk",
    explanation:
      "Kanji yang berarti 'Ramai / Termasuk', dibaca onyomi - dan kunyomi こむ. Makna asli: crowded, mixture, included.",
    examples: [
      { word: "込む", reading: "こむ", meaning: "Padat/ramai" },
      { word: "申し込む", reading: "もうしこむ", meaning: "Mendaftar" },
    ],
  },
  {
    char: "流",
    on: "リュウ",
    kun: "ながれる",
    meaning: "Mengalir / Aliran",
    explanation:
      "Kanji yang berarti 'Mengalir / Aliran', dibaca onyomi リュウ dan kunyomi ながれる. Makna asli: current, flow, forfeit.",
    examples: [
      { word: "流れる", reading: "ながれる", meaning: "Mengalir" },
      { word: "交流", reading: "こうりゅう", meaning: "Pertukaran/interaksi" },
    ],
  },
  {
    char: "舞",
    on: "ブ",
    kun: "まう",
    meaning: "Menari",
    explanation:
      "Kanji yang berarti 'Menari', dibaca onyomi ブ dan kunyomi まう. Makna asli: dance, flit, circle.",
    examples: [
      { word: "舞う", reading: "まう", meaning: "Menari (anggun)" },
      { word: "舞台", reading: "ぶたい", meaning: "Panggung" },
    ],
  },
  {
    char: "危",
    on: "キ",
    kun: "あぶない",
    meaning: "Berbahaya",
    explanation:
      "Kanji yang berarti 'Berbahaya', dibaca onyomi キ dan kunyomi あぶない. Makna asli: dangerous, fear, uneasy.",
    examples: [
      { word: "危ない", reading: "あぶない", meaning: "Berbahaya" },
      { word: "危険", reading: "きけん", meaning: "Bahaya" },
    ],
  },
  {
    char: "娘",
    on: "ジョウ",
    kun: "むすめ",
    meaning: "Anak perempuan",
    explanation:
      "Kanji yang berarti 'Anak perempuan', dibaca onyomi ジョウ dan kunyomi むすめ. Makna asli: daughter, girl.",
    examples: [
      { word: "娘", reading: "むすめ", meaning: "Anak perempuan" },
      {
        word: "娘さん",
        reading: "むすめさん",
        meaning: "Anak perempuan (org lain)",
      },
    ],
  },
  {
    char: "亡",
    on: "ボウ",
    kun: "ない",
    meaning: "Meninggal",
    explanation:
      "Kanji yang berarti 'Meninggal', dibaca onyomi ボウ dan kunyomi ない. Makna asli: deceased, dying, perish.",
    examples: [
      { word: "亡くなる", reading: "なくなる", meaning: "Meninggal dunia" },
      { word: "死亡", reading: "しぼう", meaning: "Kematian" },
    ],
  },
  {
    char: "議",
    on: "ギ",
    kun: "-",
    meaning: "Perundingan / Debat",
    explanation:
      "Kanji yang berarti 'Perundingan / Debat', dibaca onyomi ギ. Makna asli: deliberation, consultation, debate.",
    examples: [
      { word: "会議", reading: "かいぎ", meaning: "Rapat" },
      { word: "議論", reading: "ぎろん", meaning: "Diskusi" },
    ],
  },
  {
    char: "科",
    on: "カ",
    kun: "-",
    meaning: "Jurusan / Seksi",
    explanation:
      "Kanji yang berarti 'Jurusan / Seksi', dibaca onyomi カ. Makna asli: department, course, section.",
    examples: [
      { word: "科目", reading: "かもく", meaning: "Mata pelajaran" },
      { word: "内科", reading: "ないか", meaning: "Poli penyakit dalam" },
    ],
  },
  {
    char: "留",
    on: "リュウ",
    kun: "とめる",
    meaning: "Menahan / Berhenti",
    explanation:
      "Kanji yang berarti 'Menahan / Berhenti', dibaca onyomi リュウ dan kunyomi とめる. Makna asli: detain, fasten, halt, stop.",
    examples: [
      {
        word: "留学",
        reading: "りゅうがく",
        meaning: "Belajar di luar negeri",
      },
      { word: "留守", reading: "るす", meaning: "Tidak ada di rumah" },
    ],
  },
  {
    char: "定",
    on: "テイ",
    kun: "さだめる",
    meaning: "Menetapkan",
    explanation:
      "Kanji yang berarti 'Menetapkan', dibaca onyomi テイ dan kunyomi さだめる. Makna asli: determine, fix, decide.",
    examples: [
      { word: "予定", reading: "よてい", meaning: "Rencana" },
      { word: "定食", reading: "ていしょく", meaning: "Set makanan" },
    ],
  },
  {
    char: "違",
    on: "イ",
    kun: "ちがう",
    meaning: "Berbeda",
    explanation:
      "Kanji yang berarti 'Berbeda', dibaca onyomi イ dan kunyomi ちがう. Makna asli: difference, differ.",
    examples: [
      { word: "違う", reading: "ちがう", meaning: "Berbeda" },
      { word: "間違い", reading: "まちがい", meaning: "Kesalahan" },
    ],
  },
  {
    char: "難",
    on: "ナン",
    kun: "むずかしい",
    meaning: "Sulit",
    explanation:
      "Kanji yang berarti 'Sulit', dibaca onyomi ナン dan kunyomi むずかしい. Makna asli: difficult, trouble, accident.",
    examples: [
      { word: "難しい", reading: "むずかしい", meaning: "Sulit" },
      { word: "困難", reading: "こんなん", meaning: "Kesulitan" },
    ],
  },
  {
    char: "勤",
    on: "キン",
    kun: "つとめる",
    meaning: "Bekerja / Rajin",
    explanation:
      "Kanji yang berarti 'Bekerja / Rajin', dibaca onyomi キン dan kunyomi つとめる. Makna asli: diligence, become employed, serve.",
    examples: [
      {
        word: "勤める",
        reading: "つとめる",
        meaning: "Bekerja (di perusahaan)",
      },
      { word: "出勤", reading: "しゅっきん", meaning: "Berangkat kerja" },
    ],
  },
  {
    char: "絶",
    on: "ゼツ",
    kun: "たえる",
    meaning: "Memutuskan / Terputus",
    explanation:
      "Kanji yang berarti 'Memutuskan / Terputus', dibaca onyomi ゼツ dan kunyomi たえる. Makna asli: discontinue, sever, cut off.",
    examples: [
      { word: "絶対", reading: "ぜったい", meaning: "Mutlak" },
      { word: "絶える", reading: "たえる", meaning: "Terputus" },
    ],
  },
  {
    char: "識",
    on: "シキ",
    kun: "しる",
    meaning: "Mengenali / Mengetahui",
    explanation:
      "Kanji yang berarti 'Mengenali / Mengetahui', dibaca onyomi シキ dan kunyomi しる. Makna asli: discriminating, know.",
    examples: [
      { word: "知識", reading: "ちしき", meaning: "Pengetahuan" },
      { word: "意識", reading: "いしき", meaning: "Kesadaran" },
    ],
  },
  {
    char: "談",
    on: "ダン",
    kun: "-",
    meaning: "Berbicara / Diskusi",
    explanation:
      "Kanji yang berarti 'Berbicara / Diskusi', dibaca onyomi ダン. Makna asli: discuss, talk.",
    examples: [
      { word: "相談", reading: "そうだん", meaning: "Konsultasi" },
      { word: "冗談", reading: "じょうだん", meaning: "Lelucon" },
    ],
  },
  {
    char: "処",
    on: "ショ",
    kun: "ところ",
    meaning: "Menangani / Tempat",
    explanation:
      "Kanji yang berarti 'Menangani / Tempat', dibaca onyomi ショ dan kunyomi ところ. Makna asli: dispose, manage, deal with.",
    examples: [
      { word: "処理", reading: "しょり", meaning: "Penanganan/proses" },
      { word: "対処", reading: "たいしょ", meaning: "Menangani situasi" },
    ],
  },
  {
    char: "差",
    on: "サ",
    kun: "さす",
    meaning: "Selisih / Perbedaan",
    explanation:
      "Kanji yang berarti 'Selisih / Perbedaan', dibaca onyomi サ dan kunyomi さす. Makna asli: distinction, difference, margin.",
    examples: [
      { word: "差", reading: "さ", meaning: "Perbedaan" },
      { word: "時差", reading: "じさ", meaning: "Perbedaan waktu" },
    ],
  },
  {
    char: "疑",
    on: "ギ",
    kun: "うたがう",
    meaning: "Meragukan",
    explanation:
      "Kanji yang berarti 'Meragukan', dibaca onyomi ギ dan kunyomi うたがう. Makna asli: doubt, distrust, question.",
    examples: [
      { word: "疑う", reading: "うたがう", meaning: "Meragukan" },
      { word: "疑問", reading: "ぎもん", meaning: "Keraguan/pertanyaan" },
    ],
  },
  {
    char: "寄",
    on: "キ",
    kun: "よる",
    meaning: "Mendekat / Mampir",
    explanation:
      "Kanji yang berarti 'Mendekat / Mampir', dibaca onyomi キ dan kunyomi よる. Makna asli: draw near, gather, collect.",
    examples: [
      { word: "寄る", reading: "よる", meaning: "Mampir" },
      { word: "寄付", reading: "きふ", meaning: "Donasi" },
    ],
  },
  {
    char: "怖",
    on: "フ",
    kun: "こわい",
    meaning: "Menakutkan",
    explanation:
      "Kanji yang berarti 'Menakutkan', dibaca onyomi フ dan kunyomi こわい. Makna asli: dreadful, be frightened, fearful.",
    examples: [
      { word: "怖い", reading: "こわい", meaning: "Menakutkan" },
      { word: "恐怖", reading: "きょうふ", meaning: "Ketakutan" },
    ],
  },
  {
    char: "役",
    on: "ヤク",
    kun: "-",
    meaning: "Peran / Tugas",
    explanation:
      "Kanji yang berarti 'Peran / Tugas', dibaca onyomi ヤク. Makna asli: duty, war, office, role.",
    examples: [
      { word: "役に立つ", reading: "やくにたつ", meaning: "Berguna" },
      { word: "役者", reading: "やくしゃ", meaning: "Aktor" },
    ],
  },
  {
    char: "易",
    on: "エキ",
    kun: "やさしい",
    meaning: "Mudah",
    explanation:
      "Kanji yang berarti 'Mudah', dibaca onyomi エキ dan kunyomi やさしい. Makna asli: easy, simple, divination.",
    examples: [
      { word: "容易", reading: "ようい", meaning: "Mudah" },
      { word: "易しい", reading: "やさしい", meaning: "Mudah" },
    ],
  },
  {
    char: "抱",
    on: "ホウ",
    kun: "だく",
    meaning: "Memeluk",
    explanation:
      "Kanji yang berarti 'Memeluk', dibaca onyomi ホウ dan kunyomi だく. Makna asli: embrace, hug, hold in arms.",
    examples: [
      { word: "抱く", reading: "だく", meaning: "Memeluk" },
      { word: "抱える", reading: "かかえる", meaning: "Memikul/menggendong" },
    ],
  },
  {
    char: "末",
    on: "マツ",
    kun: "すえ",
    meaning: "Akhir",
    explanation:
      "Kanji yang berarti 'Akhir', dibaca onyomi マツ dan kunyomi すえ. Makna asli: end, close, tip, powder.",
    examples: [
      { word: "週末", reading: "しゅうまつ", meaning: "Akhir pekan" },
      { word: "末", reading: "すえ", meaning: "Akhir" },
    ],
  },
  {
    char: "刻",
    on: "コク",
    kun: "きざむ",
    meaning: "Mengukir / Waktu",
    explanation:
      "Kanji yang berarti 'Mengukir / Waktu', dibaca onyomi コク dan kunyomi きざむ. Makna asli: engrave, chop, time, carving.",
    examples: [
      { word: "時刻", reading: "じこく", meaning: "Waktu (jam)" },
      { word: "刻む", reading: "きざむ", meaning: "Mengiris/mengukir" },
    ],
  },
  {
    char: "逃",
    on: "トウ",
    kun: "にげる",
    meaning: "Melarikan diri",
    explanation:
      "Kanji yang berarti 'Melarikan diri', dibaca onyomi トウ dan kunyomi にげる. Makna asli: escape, flee, evade, set free.",
    examples: [
      { word: "逃げる", reading: "にげる", meaning: "Melarikan diri" },
      { word: "逃す", reading: "のがす", meaning: "Melewatkan kesempatan" },
    ],
  },
  {
    char: "様",
    on: "ヨウ",
    kun: "さま",
    meaning: "Cara / Akhiran hormat",
    explanation:
      "Kanji yang berarti 'Cara / Akhiran hormat', dibaca onyomi ヨウ dan kunyomi さま. Makna asli: way, manner, situation, polite suffix.",
    examples: [
      { word: "様子", reading: "ようす", meaning: "Keadaan" },
      {
        word: "お客様",
        reading: "おきゃくさま",
        meaning: "Pelanggan (hormat)",
      },
    ],
  },
  {
    char: "等",
    on: "トウ",
    kun: "など",
    meaning: "Dan lain-lain / Setara",
    explanation:
      "Kanji yang berarti 'Dan lain-lain / Setara', dibaca onyomi トウ dan kunyomi など. Makna asli: etc., class, quality, equal.",
    examples: [
      { word: "等しい", reading: "ひとしい", meaning: "Setara" },
      { word: "～など", reading: "など", meaning: "Dan lain-lain" },
    ],
  },
  {
    char: "平",
    on: "ヘイ",
    kun: "たいら",
    meaning: "Datar / Damai",
    explanation:
      "Kanji yang berarti 'Datar / Damai', dibaca onyomi ヘイ dan kunyomi たいら. Makna asli: even, flat, peace.",
    examples: [
      { word: "平和", reading: "へいわ", meaning: "Perdamaian" },
      { word: "平日", reading: "へいじつ", meaning: "Hari kerja" },
    ],
  },
  {
    char: "例",
    on: "レイ",
    kun: "たとえる",
    meaning: "Contoh",
    explanation:
      "Kanji yang berarti 'Contoh', dibaca onyomi レイ dan kunyomi たとえる. Makna asli: example, custom, precedent.",
    examples: [
      { word: "例えば", reading: "たとえば", meaning: "Contohnya" },
      { word: "例", reading: "れい", meaning: "Contoh" },
    ],
  },
  {
    char: "除",
    on: "ジョ",
    kun: "のぞく",
    meaning: "Menghilangkan / Kecuali",
    explanation:
      "Kanji yang berarti 'Menghilangkan / Kecuali', dibaca onyomi ジョ dan kunyomi のぞく. Makna asli: exclude, remove, except.",
    examples: [
      { word: "掃除", reading: "そうじ", meaning: "Membersihkan" },
      { word: "除く", reading: "のぞく", meaning: "Mengecualikan" },
    ],
  },
  {
    char: "疲",
    on: "ヒ",
    kun: "つかれる",
    meaning: "Lelah",
    explanation:
      "Kanji yang berarti 'Lelah', dibaca onyomi ヒ dan kunyomi つかれる. Makna asli: exhausted, tire, weary.",
    examples: [
      { word: "疲れる", reading: "つかれる", meaning: "Lelah" },
      { word: "疲労", reading: "ひろう", meaning: "Kelelahan" },
    ],
  },
  {
    char: "師",
    on: "シ",
    kun: "-",
    meaning: "Guru / Ahli",
    explanation:
      "Kanji yang berarti 'Guru / Ahli', dibaca onyomi シ. Makna asli: expert, teacher, master, army.",
    examples: [
      { word: "医師", reading: "いし", meaning: "Dokter" },
      { word: "教師", reading: "きょうし", meaning: "Guru" },
    ],
  },
  {
    char: "程",
    on: "テイ",
    kun: "ほど",
    meaning: "Derajat / Sekitar",
    explanation:
      "Kanji yang berarti 'Derajat / Sekitar', dibaca onyomi テイ dan kunyomi ほど. Makna asli: extent, degree, distance.",
    examples: [
      { word: "程度", reading: "ていど", meaning: "Tingkat/derajat" },
      { word: "～ほど", reading: "ほど", meaning: "Sekitar/sebatas" },
    ],
  },
  {
    char: "落",
    on: "ラク",
    kun: "おちる",
    meaning: "Jatuh",
    explanation:
      "Kanji yang berarti 'Jatuh', dibaca onyomi ラク dan kunyomi おちる. Makna asli: fall, drop, come down, village.",
    examples: [
      { word: "落ちる", reading: "おちる", meaning: "Jatuh" },
      { word: "落とす", reading: "おとす", meaning: "Menjatuhkan" },
    ],
  },
  {
    char: "恐",
    on: "キョウ",
    kun: "おそれる",
    meaning: "Takut",
    explanation:
      "Kanji yang berarti 'Takut', dibaca onyomi キョウ dan kunyomi おそれる. Makna asli: fear, dread, awe.",
    examples: [
      { word: "恐ろしい", reading: "おそろしい", meaning: "Menakutkan" },
      { word: "恐怖", reading: "きょうふ", meaning: "Ketakutan" },
    ],
  },
  {
    char: "列",
    on: "レツ",
    kun: "-",
    meaning: "Baris / Deret",
    explanation:
      "Kanji yang berarti 'Baris / Deret', dibaca onyomi レツ. Makna asli: file, row, rank, column.",
    examples: [
      { word: "列", reading: "れつ", meaning: "Barisan" },
      { word: "行列", reading: "ぎょうれつ", meaning: "Antrean" },
    ],
  },
  {
    char: "指",
    on: "シ",
    kun: "ゆび",
    meaning: "Jari / Menunjuk",
    explanation:
      "Kanji yang berarti 'Jari / Menunjuk', dibaca onyomi シ dan kunyomi ゆび. Makna asli: finger, point to, indicate.",
    examples: [
      { word: "指", reading: "ゆび", meaning: "Jari" },
      { word: "指す", reading: "さす", meaning: "Menunjuk" },
    ],
  },
  {
    char: "済",
    on: "サイ",
    kun: "すむ",
    meaning: "Selesai / Melunasi",
    explanation:
      "Kanji yang berarti 'Selesai / Melunasi', dibaca onyomi サイ dan kunyomi すむ. Makna asli: finish, settle (debt), come to an end.",
    examples: [
      { word: "済む", reading: "すむ", meaning: "Selesai" },
      { word: "経済", reading: "けいざい", meaning: "Ekonomi" },
    ],
  },
  {
    char: "初",
    on: "ショ",
    kun: "はじめ",
    meaning: "Pertama / Permulaan",
    explanation:
      "Kanji yang berarti 'Pertama / Permulaan', dibaca onyomi ショ dan kunyomi はじめ. Makna asli: first time, beginning.",
    examples: [
      { word: "初めて", reading: "はじめて", meaning: "Untuk pertama kalinya" },
      { word: "最初", reading: "さいしょ", meaning: "Awal/pertama" },
    ],
  },
  {
    char: "浮",
    on: "フ",
    kun: "うく",
    meaning: "Mengapung",
    explanation:
      "Kanji yang berarti 'Mengapung', dibaca onyomi フ dan kunyomi うく. Makna asli: floating, float, rise to surface.",
    examples: [
      { word: "浮く", reading: "うく", meaning: "Mengapung" },
      { word: "浮かぶ", reading: "うかぶ", meaning: "Terapung/terlintas" },
    ],
  },
  {
    char: "折",
    on: "セツ",
    kun: "おる",
    meaning: "Melipat / Mematahkan",
    explanation:
      "Kanji yang berarti 'Melipat / Mematahkan', dibaca onyomi セツ dan kunyomi おる. Makna asli: fold, break, bend, yield.",
    examples: [
      { word: "折る", reading: "おる", meaning: "Melipat/mematahkan" },
      { word: "折れる", reading: "おれる", meaning: "Patah" },
    ],
  },
  {
    char: "果",
    on: "カ",
    kun: "はたす",
    meaning: "Buah / Hasil",
    explanation:
      "Kanji yang berarti 'Buah / Hasil', dibaca onyomi カ dan kunyomi はたす. Makna asli: fruit, reward, carry out, achieve.",
    examples: [
      { word: "果物", reading: "くだもの", meaning: "Buah" },
      { word: "結果", reading: "けっか", meaning: "Hasil" },
    ],
  },
  {
    char: "満",
    on: "マン",
    kun: "みちる",
    meaning: "Penuh",
    explanation:
      "Kanji yang berarti 'Penuh', dibaca onyomi マン dan kunyomi みちる. Makna asli: full, enough, satisfy.",
    examples: [
      { word: "満員", reading: "まんいん", meaning: "Penuh sesak" },
      { word: "満足", reading: "まんぞく", meaning: "Kepuasan" },
    ],
  },
  {
    char: "才",
    on: "サイ",
    kun: "-",
    meaning: "Bakat / Usia",
    explanation:
      "Kanji yang berarti 'Bakat / Usia', dibaca onyomi サイ. Makna asli: genius, years old.",
    examples: [
      { word: "天才", reading: "てんさい", meaning: "Jenius" },
      { word: "～才", reading: "さい", meaning: "Satuan usia" },
    ],
  },
  {
    char: "神",
    on: "シン",
    kun: "かみ",
    meaning: "Dewa / Jiwa",
    explanation:
      "Kanji yang berarti 'Dewa / Jiwa', dibaca onyomi シン dan kunyomi かみ. Makna asli: gods, mind, soul.",
    examples: [
      { word: "神様", reading: "かみさま", meaning: "Tuhan/dewa" },
      { word: "神社", reading: "じんじゃ", meaning: "Kuil Shinto" },
    ],
  },
  {
    char: "段",
    on: "ダン",
    kun: "-",
    meaning: "Tingkat / Tangga",
    explanation:
      "Kanji yang berarti 'Tingkat / Tangga', dibaca onyomi ダン. Makna asli: grade, steps, stairs.",
    examples: [
      { word: "段階", reading: "だんかい", meaning: "Tahap" },
      { word: "値段", reading: "ねだん", meaning: "Harga" },
    ],
  },
  {
    char: "草",
    on: "ソウ",
    kun: "くさ",
    meaning: "Rumput",
    explanation:
      "Kanji yang berarti 'Rumput', dibaca onyomi ソウ dan kunyomi くさ. Makna asli: grass, weeds, herbs.",
    examples: [
      { word: "草", reading: "くさ", meaning: "Rumput" },
      { word: "草原", reading: "そうげん", meaning: "Padang rumput" },
    ],
  },
  {
    char: "探",
    on: "タン",
    kun: "さがす",
    meaning: "Mencari",
    explanation:
      "Kanji yang berarti 'Mencari', dibaca onyomi タン dan kunyomi さがす. Makna asli: grope, search, look for.",
    examples: [
      { word: "探す", reading: "さがす", meaning: "Mencari" },
      { word: "探検", reading: "たんけん", meaning: "Ekspedisi" },
    ],
  },
  {
    char: "更",
    on: "コウ",
    kun: "さら",
    meaning: "Semakin / Memperbarui",
    explanation:
      "Kanji yang berarti 'Semakin / Memperbarui', dibaca onyomi コウ dan kunyomi さら. Makna asli: grow late, again, renew.",
    examples: [
      { word: "更に", reading: "さらに", meaning: "Lebih lagi" },
      { word: "変更", reading: "へんこう", meaning: "Perubahan" },
    ],
  },
  {
    char: "守",
    on: "シュ",
    kun: "まもる",
    meaning: "Menjaga / Melindungi",
    explanation:
      "Kanji yang berarti 'Menjaga / Melindungi', dibaca onyomi シュ dan kunyomi まもる. Makna asli: guard, protect, defend, obey.",
    examples: [
      { word: "守る", reading: "まもる", meaning: "Menjaga" },
      { word: "守衛", reading: "しゅえい", meaning: "Penjaga keamanan" },
    ],
  },
  {
    char: "察",
    on: "サツ",
    kun: "-",
    meaning: "Menduga / Memahami",
    explanation:
      "Kanji yang berarti 'Menduga / Memahami', dibaca onyomi サツ. Makna asli: guess, presume, judge, understand.",
    examples: [
      { word: "警察", reading: "けいさつ", meaning: "Polisi" },
      { word: "観察", reading: "かんさつ", meaning: "Observasi" },
    ],
  },
  {
    char: "客",
    on: "キャク",
    kun: "-",
    meaning: "Tamu / Pelanggan",
    explanation:
      "Kanji yang berarti 'Tamu / Pelanggan', dibaca onyomi キャク. Makna asli: guest, visitor, customer.",
    examples: [
      { word: "客", reading: "きゃく", meaning: "Tamu" },
      {
        word: "お客様",
        reading: "おきゃくさま",
        meaning: "Pelanggan (hormat)",
      },
    ],
  },
  {
    char: "罪",
    on: "ザイ",
    kun: "つみ",
    meaning: "Dosa / Kejahatan",
    explanation:
      "Kanji yang berarti 'Dosa / Kejahatan', dibaca onyomi ザイ dan kunyomi つみ. Makna asli: guilt, sin, crime, fault.",
    examples: [
      { word: "罪", reading: "つみ", meaning: "Dosa/kejahatan" },
      { word: "犯罪", reading: "はんざい", meaning: "Kejahatan" },
    ],
  },
  {
    char: "髪",
    on: "ハツ",
    kun: "かみ",
    meaning: "Rambut",
    explanation:
      "Kanji yang berarti 'Rambut', dibaca onyomi ハツ dan kunyomi かみ. Makna asli: hair of the head.",
    examples: [
      { word: "髪", reading: "かみ", meaning: "Rambut" },
      { word: "髪型", reading: "かみがた", meaning: "Gaya rambut" },
    ],
  },
  {
    char: "掛",
    on: "カイ",
    kun: "かける",
    meaning: "Menggantung",
    explanation:
      "Kanji yang berarti 'Menggantung', dibaca onyomi カイ dan kunyomi かける. Makna asli: hang, suspend, depend.",
    examples: [
      { word: "掛ける", reading: "かける", meaning: "Menggantungkan/memakai" },
      {
        word: "心掛ける",
        reading: "こころがける",
        meaning: "Berusaha memperhatikan",
      },
    ],
  },
  {
    char: "幸",
    on: "コウ",
    kun: "しあわせ",
    meaning: "Kebahagiaan",
    explanation:
      "Kanji yang berarti 'Kebahagiaan', dibaca onyomi コウ dan kunyomi しあわせ. Makna asli: happiness, blessing, fortune.",
    examples: [
      { word: "幸せ", reading: "しあわせ", meaning: "Bahagia" },
      { word: "幸運", reading: "こううん", meaning: "Keberuntungan" },
    ],
  },
  {
    char: "港",
    on: "コウ",
    kun: "みなと",
    meaning: "Pelabuhan",
    explanation:
      "Kanji yang berarti 'Pelabuhan', dibaca onyomi コウ dan kunyomi みなと. Makna asli: harbor.",
    examples: [
      { word: "港", reading: "みなと", meaning: "Pelabuhan" },
      { word: "空港", reading: "くうこう", meaning: "Bandara" },
    ],
  },
  {
    char: "和",
    on: "ワ",
    kun: "やわらぐ",
    meaning: "Harmoni / Gaya Jepang",
    explanation:
      "Kanji yang berarti 'Harmoni / Gaya Jepang', dibaca onyomi ワ dan kunyomi やわらぐ. Makna asli: harmony, Japanese style, peace.",
    examples: [
      { word: "和食", reading: "わしょく", meaning: "Makanan Jepang" },
      { word: "平和", reading: "へいわ", meaning: "Perdamaian" },
    ],
  },
  {
    char: "申",
    on: "シン",
    kun: "もうす",
    meaning: "Mengatakan (merendah)",
    explanation:
      "Kanji yang berarti 'Mengatakan (merendah)', dibaca onyomi シン dan kunyomi もうす. Makna asli: have the honor to, say (humble).",
    examples: [
      { word: "申す", reading: "もうす", meaning: "Mengatakan (merendah)" },
      { word: "申し込む", reading: "もうしこむ", meaning: "Mendaftar" },
    ],
  },
  {
    char: "彼",
    on: "ヒ",
    kun: "かれ",
    meaning: "Dia (laki-laki)",
    explanation:
      "Kanji yang berarti 'Dia (laki-laki)', dibaca onyomi ヒ dan kunyomi かれ. Makna asli: he, that, the.",
    examples: [
      { word: "彼", reading: "かれ", meaning: "Dia (laki-laki)/pacar" },
      { word: "彼女", reading: "かのじょ", meaning: "Dia (perempuan)/pacar" },
    ],
  },
  {
    char: "助",
    on: "ジョ",
    kun: "たすける",
    meaning: "Menolong",
    explanation:
      "Kanji yang berarti 'Menolong', dibaca onyomi ジョ dan kunyomi たすける. Makna asli: help, rescue, assist.",
    examples: [
      { word: "助ける", reading: "たすける", meaning: "Menolong" },
      { word: "助手", reading: "じょしゅ", meaning: "Asisten" },
    ],
  },
  {
    char: "当",
    on: "トウ",
    kun: "あたる",
    meaning: "Kena / Tepat",
    explanation:
      "Kanji yang berarti 'Kena / Tepat', dibaca onyomi トウ dan kunyomi あたる. Makna asli: hit, right, appropriate.",
    examples: [
      { word: "当たる", reading: "あたる", meaning: "Mengenai/kena" },
      { word: "本当", reading: "ほんとう", meaning: "Sungguhan" },
    ],
  },
  {
    char: "宅",
    on: "タク",
    kun: "-",
    meaning: "Rumah / Kediaman",
    explanation:
      "Kanji yang berarti 'Rumah / Kediaman', dibaca onyomi タク. Makna asli: home, house, residence.",
    examples: [
      { word: "自宅", reading: "じたく", meaning: "Rumah sendiri" },
      { word: "お宅", reading: "おたく", meaning: "Rumah Anda (sopan)" },
    ],
  },
  {
    char: "御",
    on: "ゴ",
    kun: "おん",
    meaning: "Terhormat",
    explanation:
      "Kanji yang berarti 'Terhormat', dibaca onyomi ゴ dan kunyomi おん. Makna asli: honorable, manipulate, govern.",
    examples: [
      { word: "御飯", reading: "ごはん", meaning: "Nasi" },
      { word: "御礼", reading: "おれい", meaning: "Ucapan terima kasih" },
    ],
  },
  {
    char: "幾",
    on: "キ",
    kun: "いく",
    meaning: "Berapa banyak",
    explanation:
      "Kanji yang berarti 'Berapa banyak', dibaca onyomi キ dan kunyomi いく. Makna asli: how many, how much, several.",
    examples: [
      { word: "幾つ", reading: "いくつ", meaning: "Berapa buah" },
      { word: "幾ら", reading: "いくら", meaning: "Berapa harga" },
    ],
  },
  {
    char: "夫",
    on: "フ",
    kun: "おっと",
    meaning: "Suami",
    explanation:
      "Kanji yang berarti 'Suami', dibaca onyomi フ dan kunyomi おっと. Makna asli: husband, man.",
    examples: [
      { word: "夫", reading: "おっと", meaning: "Suami" },
      { word: "夫婦", reading: "ふうふ", meaning: "Pasangan suami istri" },
    ],
  },
  {
    char: "収",
    on: "シュウ",
    kun: "おさめる",
    meaning: "Pendapatan / Memperoleh",
    explanation:
      "Kanji yang berarti 'Pendapatan / Memperoleh', dibaca onyomi シュウ dan kunyomi おさめる. Makna asli: income, obtain, reap, store.",
    examples: [
      { word: "収入", reading: "しゅうにゅう", meaning: "Pendapatan" },
      { word: "収める", reading: "おさめる", meaning: "Menyimpan/memperoleh" },
    ],
  },
  {
    char: "増",
    on: "ゾウ",
    kun: "ふえる",
    meaning: "Bertambah",
    explanation:
      "Kanji yang berarti 'Bertambah', dibaca onyomi ゾウ dan kunyomi ふえる. Makna asli: increase, add, augment, gain.",
    examples: [
      { word: "増える", reading: "ふえる", meaning: "Bertambah" },
      { word: "増加", reading: "ぞうか", meaning: "Peningkatan" },
    ],
  },
  {
    char: "宿",
    on: "シュク",
    kun: "やど",
    meaning: "Penginapan",
    explanation:
      "Kanji yang berarti 'Penginapan', dibaca onyomi シュク dan kunyomi やど. Makna asli: inn, lodging, dwell, lodge.",
    examples: [
      { word: "宿題", reading: "しゅくだい", meaning: "PR" },
      { word: "宿泊", reading: "しゅくはく", meaning: "Menginap" },
    ],
  },
  {
    char: "内",
    on: "ナイ",
    kun: "うち",
    meaning: "Dalam",
    explanation:
      "Kanji yang berarti 'Dalam', dibaca onyomi ナイ dan kunyomi うち. Makna asli: inside, within, house, home.",
    examples: [
      { word: "内", reading: "うち", meaning: "Dalam" },
      { word: "案内", reading: "あんない", meaning: "Panduan" },
    ],
  },
  {
    char: "相",
    on: "ソウ",
    kun: "あい",
    meaning: "Saling / Aspek",
    explanation:
      "Kanji yang berarti 'Saling / Aspek', dibaca onyomi ソウ dan kunyomi あい. Makna asli: inter-, mutual, together, aspect.",
    examples: [
      { word: "相談", reading: "そうだん", meaning: "Konsultasi" },
      { word: "相手", reading: "あいて", meaning: "Lawan/pasangan" },
    ],
  },
  {
    char: "判",
    on: "ハン",
    kun: "-",
    meaning: "Penilaian / Cap",
    explanation:
      "Kanji yang berarti 'Penilaian / Cap', dibaca onyomi ハン. Makna asli: judgement, signature, stamp, seal.",
    examples: [
      { word: "判断", reading: "はんだん", meaning: "Keputusan" },
      { word: "裁判", reading: "さいばん", meaning: "Persidangan" },
    ],
  },
  {
    char: "徒",
    on: "ト",
    kun: "-",
    meaning: "Junior / Pejalan kaki",
    explanation:
      "Kanji yang berarti 'Junior / Pejalan kaki', dibaca onyomi ト. Makna asli: junior, vain, gang, on foot.",
    examples: [
      { word: "生徒", reading: "せいと", meaning: "Siswa" },
      { word: "徒歩", reading: "とほ", meaning: "Berjalan kaki" },
    ],
  },
  {
    char: "殺",
    on: "サツ",
    kun: "ころす",
    meaning: "Membunuh",
    explanation:
      "Kanji yang berarti 'Membunuh', dibaca onyomi サツ dan kunyomi ころす. Makna asli: kill, murder, butcher.",
    examples: [
      { word: "殺す", reading: "ころす", meaning: "Membunuh" },
      { word: "自殺", reading: "じさつ", meaning: "Bunuh diri" },
    ],
  },
  {
    char: "王",
    on: "オウ",
    kun: "-",
    meaning: "Raja",
    explanation:
      "Kanji yang berarti 'Raja', dibaca onyomi オウ. Makna asli: king, rule, magnate.",
    examples: [
      { word: "王様", reading: "おうさま", meaning: "Raja" },
      { word: "女王", reading: "じょおう", meaning: "Ratu" },
    ],
  },
  {
    char: "欠",
    on: "ケツ",
    kun: "かける",
    meaning: "Kurang",
    explanation:
      "Kanji yang berarti 'Kurang', dibaca onyomi ケツ dan kunyomi かける. Makna asli: lack, gap, fail.",
    examples: [
      { word: "欠席", reading: "けっせき", meaning: "Absen" },
      { word: "欠点", reading: "けってん", meaning: "Kekurangan" },
    ],
  },
  {
    char: "婦",
    on: "フ",
    kun: "-",
    meaning: "Wanita / Istri",
    explanation:
      "Kanji yang berarti 'Wanita / Istri', dibaca onyomi フ. Makna asli: lady, woman, wife, bride.",
    examples: [
      { word: "主婦", reading: "しゅふ", meaning: "Ibu rumah tangga" },
      { word: "婦人", reading: "ふじん", meaning: "Wanita (formal)" },
    ],
  },
  {
    char: "葉",
    on: "ヨウ",
    kun: "は",
    meaning: "Daun",
    explanation:
      "Kanji yang berarti 'Daun', dibaca onyomi ヨウ dan kunyomi は. Makna asli: leaf, plane, blade, counter for flat things.",
    examples: [
      { word: "葉", reading: "は", meaning: "Daun" },
      { word: "紅葉", reading: "もみじ", meaning: "Daun musim gugur" },
    ],
  },
  {
    char: "寝",
    on: "シン",
    kun: "ねる",
    meaning: "Tidur / Berbaring",
    explanation:
      "Kanji yang berarti 'Tidur / Berbaring', dibaca onyomi シン dan kunyomi ねる. Makna asli: lie down, sleep, rest, bed.",
    examples: [
      { word: "寝る", reading: "ねる", meaning: "Tidur" },
      { word: "昼寝", reading: "ひるね", meaning: "Tidur siang" },
    ],
  },
  {
    char: "暮",
    on: "ボ",
    kun: "くらす",
    meaning: "Menjalani hidup / Senja",
    explanation:
      "Kanji yang berarti 'Menjalani hidup / Senja', dibaca onyomi ボ dan kunyomi くらす. Makna asli: livelihood, spend time, evening.",
    examples: [
      { word: "暮らす", reading: "くらす", meaning: "Hidup/tinggal" },
      { word: "夕暮れ", reading: "ゆうぐれ", meaning: "Senja" },
    ],
  },
  {
    char: "欲",
    on: "ヨク",
    kun: "ほしい",
    meaning: "Keinginan / Nafsu",
    explanation:
      "Kanji yang berarti 'Keinginan / Nafsu', dibaca onyomi ヨク dan kunyomi ほしい. Makna asli: longing, greed, desire, craving.",
    examples: [
      { word: "欲しい", reading: "ほしい", meaning: "Ingin memiliki" },
      { word: "意欲", reading: "いよく", meaning: "Semangat/motivasi" },
    ],
  },
  {
    char: "愛",
    on: "アイ",
    kun: "-",
    meaning: "Cinta",
    explanation:
      "Kanji yang berarti 'Cinta', dibaca onyomi アイ. Makna asli: love, affection, favourite.",
    examples: [
      { word: "愛", reading: "あい", meaning: "Cinta" },
      { word: "恋愛", reading: "れんあい", meaning: "Cinta asmara" },
    ],
  },
  {
    char: "商",
    on: "ショウ",
    kun: "あきなう",
    meaning: "Berdagang",
    explanation:
      "Kanji yang berarti 'Berdagang', dibaca onyomi ショウ dan kunyomi あきなう. Makna asli: make a deal, selling, merchant.",
    examples: [
      { word: "商品", reading: "しょうひん", meaning: "Barang dagangan" },
      { word: "商店", reading: "しょうてん", meaning: "Toko" },
    ],
  },
  {
    char: "面",
    on: "メン",
    kun: "おもて",
    meaning: "Wajah / Permukaan",
    explanation:
      "Kanji yang berarti 'Wajah / Permukaan', dibaca onyomi メン dan kunyomi おもて. Makna asli: mask, face, surface.",
    examples: [
      { word: "面接", reading: "めんせつ", meaning: "Wawancara" },
      { word: "場面", reading: "ばめん", meaning: "Adegan" },
    ],
  },
  {
    char: "原",
    on: "ゲン",
    kun: "はら",
    meaning: "Padang / Asal",
    explanation:
      "Kanji yang berarti 'Padang / Asal', dibaca onyomi ゲン dan kunyomi はら. Makna asli: meadow, original, field, plain.",
    examples: [
      { word: "原因", reading: "げんいん", meaning: "Penyebab" },
      { word: "原料", reading: "げんりょう", meaning: "Bahan baku" },
    ],
  },
  {
    char: "機",
    on: "キ",
    kun: "はた",
    meaning: "Mesin / Kesempatan",
    explanation:
      "Kanji yang berarti 'Mesin / Kesempatan', dibaca onyomi キ dan kunyomi はた. Makna asli: mechanism, opportunity, machine.",
    examples: [
      { word: "機会", reading: "きかい", meaning: "Kesempatan" },
      { word: "飛行機", reading: "ひこうき", meaning: "Pesawat" },
    ],
  },
  {
    char: "誤",
    on: "ゴ",
    kun: "あやまる",
    meaning: "Kesalahan",
    explanation:
      "Kanji yang berarti 'Kesalahan', dibaca onyomi ゴ dan kunyomi あやまる. Makna asli: mistake, err, do wrong.",
    examples: [
      { word: "誤解", reading: "ごかい", meaning: "Kesalahpahaman" },
      { word: "誤り", reading: "あやまり", meaning: "Kesalahan" },
    ],
  },
  {
    char: "互",
    on: "ゴ",
    kun: "たがい",
    meaning: "Saling",
    explanation:
      "Kanji yang berarti 'Saling', dibaca onyomi ゴ dan kunyomi たがい. Makna asli: mutually, reciprocally, together.",
    examples: [
      { word: "互いに", reading: "たがいに", meaning: "Saling" },
      { word: "相互", reading: "そうご", meaning: "Timbal balik" },
    ],
  },
  {
    char: "首",
    on: "シュ",
    kun: "くび",
    meaning: "Leher",
    explanation:
      "Kanji yang berarti 'Leher', dibaca onyomi シュ dan kunyomi くび. Makna asli: neck, counter for songs and poems.",
    examples: [
      { word: "首", reading: "くび", meaning: "Leher" },
      { word: "首相", reading: "しゅしょう", meaning: "Perdana menteri" },
    ],
  },
  {
    char: "否",
    on: "ヒ",
    kun: "いな",
    meaning: "Menyangkal / Tidak",
    explanation:
      "Kanji yang berarti 'Menyangkal / Tidak', dibaca onyomi ヒ dan kunyomi いな. Makna asli: negate, no, refuse, deny.",
    examples: [
      { word: "否定", reading: "ひてい", meaning: "Penyangkalan" },
      { word: "賛否", reading: "さんぴ", meaning: "Setuju atau tidak" },
    ],
  },
  {
    char: "次",
    on: "ジ",
    kun: "つぎ",
    meaning: "Berikutnya",
    explanation:
      "Kanji yang berarti 'Berikutnya', dibaca onyomi ジ dan kunyomi つぎ. Makna asli: next, order, sequence.",
    examples: [
      { word: "次", reading: "つぎ", meaning: "Berikutnya" },
      { word: "次回", reading: "じかい", meaning: "Kali berikutnya" },
    ],
  },
  {
    char: "君",
    on: "クン",
    kun: "きみ",
    meaning: "Kamu / Akhiran nama",
    explanation:
      "Kanji yang berarti 'Kamu / Akhiran nama', dibaca onyomi クン dan kunyomi きみ. Makna asli: old boy, name-suffix, ruler, you.",
    examples: [
      { word: "君", reading: "きみ", meaning: "Kamu (informal)" },
      { word: "～君", reading: "くん", meaning: "Akhiran nama laki-laki" },
    ],
  },
  {
    char: "老",
    on: "ロウ",
    kun: "おいる",
    meaning: "Tua / Menua",
    explanation:
      "Kanji yang berarti 'Tua / Menua', dibaca onyomi ロウ dan kunyomi おいる. Makna asli: old man, old age, grow old.",
    examples: [
      { word: "老人", reading: "ろうじん", meaning: "Orang tua/lansia" },
      { word: "老いる", reading: "おいる", meaning: "Menua" },
    ],
  },
  {
    char: "昔",
    on: "セキ",
    kun: "むかし",
    meaning: "Zaman dulu",
    explanation:
      "Kanji yang berarti 'Zaman dulu', dibaca onyomi セキ dan kunyomi むかし. Makna asli: once upon a time, old times.",
    examples: [
      { word: "昔", reading: "むかし", meaning: "Zaman dulu" },
      { word: "昔話", reading: "むかしばなし", meaning: "Cerita rakyat" },
    ],
  },
  {
    char: "他",
    on: "タ",
    kun: "ほか",
    meaning: "Lain",
    explanation:
      "Kanji yang berarti 'Lain', dibaca onyomi タ dan kunyomi ほか. Makna asli: other, another, the others.",
    examples: [
      { word: "他", reading: "ほか", meaning: "Lain" },
      { word: "他人", reading: "たにん", meaning: "Orang lain" },
    ],
  },
  {
    char: "観",
    on: "カン",
    kun: "みる",
    meaning: "Pandangan / Penampilan",
    explanation:
      "Kanji yang berarti 'Pandangan / Penampilan', dibaca onyomi カン dan kunyomi みる. Makna asli: outlook, look, appearance, view.",
    examples: [
      { word: "観光", reading: "かんこう", meaning: "Wisata" },
      { word: "観察", reading: "かんさつ", meaning: "Observasi" },
    ],
  },
  {
    char: "過",
    on: "カ",
    kun: "すぎる",
    meaning: "Melewati / Berlebihan",
    explanation:
      "Kanji yang berarti 'Melewati / Berlebihan', dibaca onyomi カ dan kunyomi すぎる. Makna asli: overdo, exceed, go beyond, error.",
    examples: [
      { word: "過ぎる", reading: "すぎる", meaning: "Melewati/berlebihan" },
      { word: "過去", reading: "かこ", meaning: "Masa lalu" },
    ],
  },
  {
    char: "倒",
    on: "トウ",
    kun: "たおれる",
    meaning: "Roboh / Jatuh",
    explanation:
      "Kanji yang berarti 'Roboh / Jatuh', dibaca onyomi トウ dan kunyomi たおれる. Makna asli: overthrow, fall, collapse.",
    examples: [
      { word: "倒れる", reading: "たおれる", meaning: "Roboh" },
      { word: "倒産", reading: "とうさん", meaning: "Bangkrut" },
    ],
  },
  {
    char: "園",
    on: "エン",
    kun: "その",
    meaning: "Taman / Kebun",
    explanation:
      "Kanji yang berarti 'Taman / Kebun', dibaca onyomi エン dan kunyomi その. Makna asli: park, garden, yard, farm.",
    examples: [
      { word: "公園", reading: "こうえん", meaning: "Taman" },
      { word: "幼稚園", reading: "ようちえん", meaning: "Taman kanak-kanak" },
    ],
  },
  {
    char: "路",
    on: "ロ",
    kun: "みち",
    meaning: "Jalan / Rute",
    explanation:
      "Kanji yang berarti 'Jalan / Rute', dibaca onyomi ロ dan kunyomi みち. Makna asli: path, route, road, distance.",
    examples: [
      { word: "道路", reading: "どうろ", meaning: "Jalan raya" },
      { word: "通路", reading: "つうろ", meaning: "Lorong" },
    ],
  },
  {
    char: "完",
    on: "カン",
    kun: "-",
    meaning: "Sempurna / Selesai",
    explanation:
      "Kanji yang berarti 'Sempurna / Selesai', dibaca onyomi カン. Makna asli: perfect, completion, end.",
    examples: [
      { word: "完成", reading: "かんせい", meaning: "Selesai" },
      { word: "完全", reading: "かんぜん", meaning: "Sempurna" },
    ],
  },
  {
    char: "演",
    on: "エン",
    kun: "-",
    meaning: "Pertunjukan / Berperan",
    explanation:
      "Kanji yang berarti 'Pertunjukan / Berperan', dibaca onyomi エン. Makna asli: performance, act, play, render.",
    examples: [
      { word: "演奏", reading: "えんそう", meaning: "Pertunjukan musik" },
      { word: "出演", reading: "しゅつえん", meaning: "Tampil" },
    ],
  },
  {
    char: "期",
    on: "キ",
    kun: "-",
    meaning: "Periode / Waktu",
    explanation:
      "Kanji yang berarti 'Periode / Waktu', dibaca onyomi キ. Makna asli: period, time, date, term.",
    examples: [
      { word: "期間", reading: "きかん", meaning: "Periode" },
      { word: "時期", reading: "じき", meaning: "Waktu/musim" },
    ],
  },
  {
    char: "許",
    on: "キョ",
    kun: "ゆるす",
    meaning: "Mengizinkan",
    explanation:
      "Kanji yang berarti 'Mengizinkan', dibaca onyomi キョ dan kunyomi ゆるす. Makna asli: permit, approve.",
    examples: [
      { word: "許す", reading: "ゆるす", meaning: "Mengizinkan/memaafkan" },
      { word: "許可", reading: "きょか", meaning: "Izin" },
    ],
  },
  {
    char: "絵",
    on: "カイ",
    kun: "-",
    meaning: "Gambar / Lukisan",
    explanation:
      "Kanji yang berarti 'Gambar / Lukisan', dibaca onyomi カイ. Makna asli: picture, drawing, painting.",
    examples: [
      { word: "絵", reading: "え", meaning: "Gambar/lukisan" },
      { word: "絵本", reading: "えほん", meaning: "Buku bergambar" },
    ],
  },
  {
    char: "頂",
    on: "チョウ",
    kun: "いただく",
    meaning: "Puncak / Menerima",
    explanation:
      "Kanji yang berarti 'Puncak / Menerima', dibaca onyomi チョウ dan kunyomi いただく. Makna asli: place on the head, receive, top, summit.",
    examples: [
      { word: "頂上", reading: "ちょうじょう", meaning: "Puncak" },
      { word: "頂く", reading: "いただく", meaning: "Menerima (merendah)" },
    ],
  },
  {
    char: "置",
    on: "チ",
    kun: "おく",
    meaning: "Meletakkan",
    explanation:
      "Kanji yang berarti 'Meletakkan', dibaca onyomi チ dan kunyomi おく. Makna asli: placement, put, set, leave behind.",
    examples: [
      { word: "置く", reading: "おく", meaning: "Meletakkan" },
      { word: "位置", reading: "いち", meaning: "Posisi" },
    ],
  },
  {
    char: "遊",
    on: "ユウ",
    kun: "あそぶ",
    meaning: "Bermain",
    explanation:
      "Kanji yang berarti 'Bermain', dibaca onyomi ユウ dan kunyomi あそぶ. Makna asli: play.",
    examples: [
      { word: "遊ぶ", reading: "あそぶ", meaning: "Bermain" },
      { word: "遊園地", reading: "ゆうえんち", meaning: "Taman bermain" },
    ],
  },
  {
    char: "政",
    on: "セイ",
    kun: "まつりごと",
    meaning: "Politik / Pemerintahan",
    explanation:
      "Kanji yang berarti 'Politik / Pemerintahan', dibaca onyomi セイ dan kunyomi まつりごと. Makna asli: politics, government.",
    examples: [
      { word: "政治", reading: "せいじ", meaning: "Politik" },
      { word: "政府", reading: "せいふ", meaning: "Pemerintah" },
    ],
  },
  {
    char: "貧",
    on: "ヒン",
    kun: "まずしい",
    meaning: "Miskin",
    explanation:
      "Kanji yang berarti 'Miskin', dibaca onyomi ヒン dan kunyomi まずしい. Makna asli: poverty, poor.",
    examples: [
      { word: "貧しい", reading: "まずしい", meaning: "Miskin" },
      { word: "貧困", reading: "ひんこん", meaning: "Kemiskinan" },
    ],
  },
  {
    char: "険",
    on: "ケン",
    kun: "けわしい",
    meaning: "Curam / Berbahaya",
    explanation:
      "Kanji yang berarti 'Curam / Berbahaya', dibaca onyomi ケン dan kunyomi けわしい. Makna asli: precipitous, steep place.",
    examples: [
      { word: "危険", reading: "きけん", meaning: "Bahaya" },
      { word: "保険", reading: "ほけん", meaning: "Asuransi" },
    ],
  },
  {
    char: "値",
    on: "チ",
    kun: "ね",
    meaning: "Harga / Nilai",
    explanation:
      "Kanji yang berarti 'Harga / Nilai', dibaca onyomi チ dan kunyomi ね. Makna asli: price, cost, value.",
    examples: [
      { word: "値段", reading: "ねだん", meaning: "Harga" },
      { word: "価値", reading: "かち", meaning: "Nilai" },
    ],
  },
  {
    char: "財",
    on: "ザイ",
    kun: "-",
    meaning: "Harta / Kekayaan",
    explanation:
      "Kanji yang berarti 'Harta / Kekayaan', dibaca onyomi ザイ. Makna asli: property, money, wealth, assets.",
    examples: [
      { word: "財布", reading: "さいふ", meaning: "Dompet" },
      { word: "財産", reading: "ざいさん", meaning: "Kekayaan/aset" },
    ],
  },
  {
    char: "割",
    on: "カツ",
    kun: "わる",
    meaning: "Membagi / Proporsi",
    explanation:
      "Kanji yang berarti 'Membagi / Proporsi', dibaca onyomi カツ dan kunyomi わる. Makna asli: proportion, divide, cut, split.",
    examples: [
      { word: "割る", reading: "わる", meaning: "Membagi/memecahkan" },
      { word: "割引", reading: "わりびき", meaning: "Diskon" },
    ],
  },
  {
    char: "引",
    on: "イン",
    kun: "ひく",
    meaning: "Menarik",
    explanation:
      "Kanji yang berarti 'Menarik', dibaca onyomi イン dan kunyomi ひく. Makna asli: pull, tug, admit, quote, refer to.",
    examples: [
      { word: "引く", reading: "ひく", meaning: "Menarik" },
      { word: "引っ越す", reading: "ひっこす", meaning: "Pindah rumah" },
    ],
  },
  {
    char: "押",
    on: "オウ",
    kun: "おす",
    meaning: "Mendorong / Menekan",
    explanation:
      "Kanji yang berarti 'Mendorong / Menekan', dibaca onyomi オウ dan kunyomi おす. Makna asli: push, stop, subdue, press, seal.",
    examples: [
      { word: "押す", reading: "おす", meaning: "Mendorong/menekan" },
      { word: "押し入れ", reading: "おしいれ", meaning: "Lemari geser" },
    ],
  },
  {
    char: "位",
    on: "イ",
    kun: "くらい",
    meaning: "Peringkat / Tahta",
    explanation:
      "Kanji yang berarti 'Peringkat / Tahta', dibaca onyomi イ dan kunyomi くらい. Makna asli: rank, grade, throne, about.",
    examples: [
      { word: "位", reading: "くらい", meaning: "Peringkat" },
      { word: "一位", reading: "いちい", meaning: "Peringkat pertama" },
    ],
  },
  {
    char: "光",
    on: "コウ",
    kun: "ひかり",
    meaning: "Cahaya",
    explanation:
      "Kanji yang berarti 'Cahaya', dibaca onyomi コウ dan kunyomi ひかり. Makna asli: ray, light.",
    examples: [
      { word: "光", reading: "ひかり", meaning: "Cahaya" },
      { word: "観光", reading: "かんこう", meaning: "Wisata" },
    ],
  },
  {
    char: "実",
    on: "ジツ",
    kun: "み",
    meaning: "Kenyataan / Buah",
    explanation:
      "Kanji yang berarti 'Kenyataan / Buah', dibaca onyomi ジツ dan kunyomi み. Makna asli: reality, truth, fruit, nut, seed.",
    examples: [
      { word: "実は", reading: "じつは", meaning: "Sebenarnya" },
      { word: "実験", reading: "じっけん", meaning: "Eksperimen" },
    ],
  },
  {
    char: "精",
    on: "セイ",
    kun: "-",
    meaning: "Halus / Energi",
    explanation:
      "Kanji yang berarti 'Halus / Energi', dibaca onyomi セイ. Makna asli: refined, energy, vitality, purity, skill.",
    examples: [
      { word: "精神", reading: "せいしん", meaning: "Jiwa/mental" },
      { word: "精密", reading: "せいみつ", meaning: "Presisi" },
    ],
  },
  {
    char: "治",
    on: "ジ",
    kun: "なおる",
    meaning: "Menyembuhkan / Memerintah",
    explanation:
      "Kanji yang berarti 'Menyembuhkan / Memerintah', dibaca onyomi ジ dan kunyomi なおる. Makna asli: reign, calm down, cure, heal, rule.",
    examples: [
      { word: "治る", reading: "なおる", meaning: "Sembuh" },
      { word: "政治", reading: "せいじ", meaning: "Politik" },
    ],
  },
  {
    char: "残",
    on: "ザン",
    kun: "のこる",
    meaning: "Sisa",
    explanation:
      "Kanji yang berarti 'Sisa', dibaca onyomi ザン dan kunyomi のこる. Makna asli: remainder, leftover, balance.",
    examples: [
      { word: "残る", reading: "のこる", meaning: "Tersisa" },
      { word: "残念", reading: "ざんねん", meaning: "Sayang sekali" },
    ],
  },
  {
    char: "破",
    on: "ハ",
    kun: "やぶる",
    meaning: "Merobek / Menghancurkan",
    explanation:
      "Kanji yang berarti 'Merobek / Menghancurkan', dibaca onyomi ハ dan kunyomi やぶる. Makna asli: rend, rip, tear, break, destroy.",
    examples: [
      { word: "破る", reading: "やぶる", meaning: "Merobek" },
      { word: "破産", reading: "はさん", meaning: "Bangkrut" },
    ],
  },
  {
    char: "求",
    on: "キュウ",
    kun: "もとめる",
    meaning: "Meminta / Menuntut",
    explanation:
      "Kanji yang berarti 'Meminta / Menuntut', dibaca onyomi キュウ dan kunyomi もとめる. Makna asli: request, want, wish for, demand.",
    examples: [
      { word: "求める", reading: "もとめる", meaning: "Meminta/menuntut" },
      { word: "要求", reading: "ようきゅう", meaning: "Tuntutan" },
    ],
  },
  {
    char: "居",
    on: "キョ",
    kun: "いる",
    meaning: "Berada / Tinggal",
    explanation:
      "Kanji yang berarti 'Berada / Tinggal', dibaca onyomi キョ dan kunyomi いる. Makna asli: reside, to be, exist.",
    examples: [
      { word: "居る", reading: "いる", meaning: "Berada/ada" },
      { word: "住居", reading: "じゅうきょ", meaning: "Tempat tinggal" },
    ],
  },
  {
    char: "辞",
    on: "ジ",
    kun: "やめる",
    meaning: "Berhenti / Kata",
    explanation:
      "Kanji yang berarti 'Berhenti / Kata', dibaca onyomi ジ dan kunyomi やめる. Makna asli: resign, word, term, expression.",
    examples: [
      { word: "辞める", reading: "やめる", meaning: "Berhenti (kerja)" },
      { word: "辞書", reading: "じしょ", meaning: "Kamus" },
    ],
  },
  {
    char: "任",
    on: "ニン",
    kun: "まかせる",
    meaning: "Tanggung jawab / Mempercayakan",
    explanation:
      "Kanji yang berarti 'Tanggung jawab / Mempercayakan', dibaca onyomi ニン dan kunyomi まかせる. Makna asli: responsibility, duty, entrust, appoint.",
    examples: [
      { word: "任せる", reading: "まかせる", meaning: "Mempercayakan" },
      { word: "責任", reading: "せきにん", meaning: "Tanggung jawab" },
    ],
  },
  {
    char: "退",
    on: "タイ",
    kun: "しりぞく",
    meaning: "Mundur / Pensiun",
    explanation:
      "Kanji yang berarti 'Mundur / Pensiun', dibaca onyomi タイ dan kunyomi しりぞく. Makna asli: retreat, withdraw, retire, resign.",
    examples: [
      { word: "退院", reading: "たいいん", meaning: "Keluar rumah sakit" },
      { word: "退職", reading: "たいしょく", meaning: "Pensiun" },
    ],
  },
  {
    char: "告",
    on: "コク",
    kun: "つげる",
    meaning: "Memberitahu",
    explanation:
      "Kanji yang berarti 'Memberitahu', dibaca onyomi コク dan kunyomi つげる. Makna asli: revelation, tell, inform, announce.",
    examples: [
      { word: "報告", reading: "ほうこく", meaning: "Laporan" },
      { word: "広告", reading: "こうこく", meaning: "Iklan" },
    ],
  },
  {
    char: "途",
    on: "ト",
    kun: "みち",
    meaning: "Jalan / Rute",
    explanation:
      "Kanji yang berarti 'Jalan / Rute', dibaca onyomi ト dan kunyomi みち. Makna asli: route, way, road.",
    examples: [
      { word: "途中", reading: "とちゅう", meaning: "Di tengah jalan" },
      { word: "用途", reading: "ようと", meaning: "Kegunaan" },
    ],
  },
  {
    char: "酒",
    on: "シュ",
    kun: "さけ",
    meaning: "Sake / Alkohol",
    explanation:
      "Kanji yang berarti 'Sake / Alkohol', dibaca onyomi シュ dan kunyomi さけ. Makna asli: sake, alcohol.",
    examples: [
      { word: "お酒", reading: "おさけ", meaning: "Minuman alkohol" },
      { word: "酒屋", reading: "さかや", meaning: "Toko minuman keras" },
    ],
  },
  {
    char: "給",
    on: "キュウ",
    kun: "-",
    meaning: "Gaji / Memberi",
    explanation:
      "Kanji yang berarti 'Gaji / Memberi', dibaca onyomi キュウ. Makna asli: salary, wage, gift, grant.",
    examples: [
      { word: "給料", reading: "きゅうりょう", meaning: "Gaji" },
      { word: "給食", reading: "きゅうしょく", meaning: "Makan siang sekolah" },
    ],
  },
  {
    char: "礼",
    on: "レイ",
    kun: "-",
    meaning: "Salam / Terima kasih",
    explanation:
      "Kanji yang berarti 'Salam / Terima kasih', dibaca onyomi レイ. Makna asli: salute, bow, ceremony, thanks.",
    examples: [
      { word: "お礼", reading: "おれい", meaning: "Ucapan terima kasih" },
      { word: "礼儀", reading: "れいぎ", meaning: "Sopan santun" },
    ],
  },
  {
    char: "散",
    on: "サン",
    kun: "ちる",
    meaning: "Berserakan / Bertebaran",
    explanation:
      "Kanji yang berarti 'Berserakan / Bertebaran', dibaca onyomi サン dan kunyomi ちる. Makna asli: scatter, disperse, spend, squander.",
    examples: [
      { word: "散歩", reading: "さんぽ", meaning: "Jalan-jalan" },
      { word: "散る", reading: "ちる", meaning: "Berguguran" },
    ],
  },
  {
    char: "景",
    on: "ケイ",
    kun: "-",
    meaning: "Pemandangan",
    explanation:
      "Kanji yang berarti 'Pemandangan', dibaca onyomi ケイ. Makna asli: scenery, view.",
    examples: [
      { word: "景色", reading: "けしき", meaning: "Pemandangan" },
      { word: "風景", reading: "ふうけい", meaning: "Lanskap" },
    ],
  },
  {
    char: "記",
    on: "キ",
    kun: "しるす",
    meaning: "Mencatat",
    explanation:
      "Kanji yang berarti 'Mencatat', dibaca onyomi キ dan kunyomi しるす. Makna asli: scribe, account, narrative.",
    examples: [
      { word: "日記", reading: "にっき", meaning: "Buku harian" },
      { word: "記録", reading: "きろく", meaning: "Rekor/catatan" },
    ],
  },
  {
    char: "席",
    on: "セキ",
    kun: "-",
    meaning: "Kursi / Tempat",
    explanation:
      "Kanji yang berarti 'Kursi / Tempat', dibaca onyomi セキ. Makna asli: seat, mat, occasion, place.",
    examples: [
      { word: "席", reading: "せき", meaning: "Kursi/tempat duduk" },
      { word: "出席", reading: "しゅっせき", meaning: "Kehadiran" },
    ],
  },
  {
    char: "部",
    on: "ブ",
    kun: "-",
    meaning: "Bagian / Departemen",
    explanation:
      "Kanji yang berarti 'Bagian / Departemen', dibaca onyomi ブ. Makna asli: section, bureau, dept, part, portion.",
    examples: [
      { word: "部屋", reading: "へや", meaning: "Kamar" },
      { word: "部分", reading: "ぶぶん", meaning: "Bagian" },
    ],
  },
  {
    char: "放",
    on: "ホウ",
    kun: "はなす",
    meaning: "Melepaskan / Menyiarkan",
    explanation:
      "Kanji yang berarti 'Melepaskan / Menyiarkan', dibaca onyomi ホウ dan kunyomi はなす. Makna asli: set free, release, emit, banish.",
    examples: [
      { word: "放送", reading: "ほうそう", meaning: "Siaran" },
      { word: "放す", reading: "はなす", meaning: "Melepaskan" },
    ],
  },
  {
    char: "性",
    on: "セイ",
    kun: "-",
    meaning: "Sifat / Gender",
    explanation:
      "Kanji yang berarti 'Sifat / Gender', dibaca onyomi セイ. Makna asli: sex, gender, nature.",
    examples: [
      { word: "性格", reading: "せいかく", meaning: "Karakter/kepribadian" },
      { word: "女性", reading: "じょせい", meaning: "Wanita" },
    ],
  },
  {
    char: "恥",
    on: "チ",
    kun: "はじ",
    meaning: "Malu",
    explanation:
      "Kanji yang berarti 'Malu', dibaca onyomi チ dan kunyomi はじ. Makna asli: shame, dishonor.",
    examples: [
      { word: "恥ずかしい", reading: "はずかしい", meaning: "Malu" },
      { word: "恥", reading: "はじ", meaning: "Rasa malu" },
    ],
  },
  {
    char: "形",
    on: "ケイ",
    kun: "かたち",
    meaning: "Bentuk",
    explanation:
      "Kanji yang berarti 'Bentuk', dibaca onyomi ケイ dan kunyomi かたち. Makna asli: shape, form, style.",
    examples: [
      { word: "形", reading: "かたち", meaning: "Bentuk" },
      { word: "人形", reading: "にんぎょう", meaning: "Boneka" },
    ],
  },
  {
    char: "船",
    on: "セン",
    kun: "ふね",
    meaning: "Kapal",
    explanation:
      "Kanji yang berarti 'Kapal', dibaca onyomi セン dan kunyomi ふね. Makna asli: ship, boat.",
    examples: [
      { word: "船", reading: "ふね", meaning: "Kapal" },
      { word: "風船", reading: "ふうせん", meaning: "Balon" },
    ],
  },
  {
    char: "靴",
    on: "カ",
    kun: "くつ",
    meaning: "Sepatu",
    explanation:
      "Kanji yang berarti 'Sepatu', dibaca onyomi カ dan kunyomi くつ. Makna asli: shoes.",
    examples: [
      { word: "靴", reading: "くつ", meaning: "Sepatu" },
      { word: "靴下", reading: "くつした", meaning: "Kaus kaki" },
    ],
  },
  {
    char: "示",
    on: "ジ",
    kun: "しめす",
    meaning: "Menunjukkan",
    explanation:
      "Kanji yang berarti 'Menunjukkan', dibaca onyomi ジ dan kunyomi しめす. Makna asli: show, indicate, point out, display.",
    examples: [
      { word: "示す", reading: "しめす", meaning: "Menunjukkan" },
      { word: "指示", reading: "しじ", meaning: "Instruksi" },
    ],
  },
  {
    char: "側",
    on: "ソク",
    kun: "がわ",
    meaning: "Sisi",
    explanation:
      "Kanji yang berarti 'Sisi', dibaca onyomi ソク dan kunyomi がわ. Makna asli: side, lean, oppose.",
    examples: [
      { word: "側", reading: "がわ", meaning: "Sisi" },
      { word: "右側", reading: "みぎがわ", meaning: "Sisi kanan" },
    ],
  },
  {
    char: "横",
    on: "オウ",
    kun: "よこ",
    meaning: "Samping / Horizontal",
    explanation:
      "Kanji yang berarti 'Samping / Horizontal', dibaca onyomi オウ dan kunyomi よこ. Makna asli: sideways, horizontal, width.",
    examples: [
      { word: "横", reading: "よこ", meaning: "Samping" },
      { word: "横断歩道", reading: "おうだんほどう", meaning: "Zebra cross" },
    ],
  },
  {
    char: "単",
    on: "タン",
    kun: "-",
    meaning: "Tunggal / Sederhana",
    explanation:
      "Kanji yang berarti 'Tunggal / Sederhana', dibaca onyomi タン. Makna asli: simple, one, single, merely.",
    examples: [
      { word: "簡単", reading: "かんたん", meaning: "Mudah/sederhana" },
      { word: "単語", reading: "たんご", meaning: "Kosakata" },
    ],
  },
  {
    char: "眠",
    on: "ミン",
    kun: "ねむる",
    meaning: "Tidur / Mengantuk",
    explanation:
      "Kanji yang berarti 'Tidur / Mengantuk', dibaca onyomi ミン dan kunyomi ねむる. Makna asli: sleep, die, sleepy.",
    examples: [
      { word: "眠る", reading: "ねむる", meaning: "Tidur" },
      { word: "睡眠", reading: "すいみん", meaning: "Tidur (istilah)" },
    ],
  },
  {
    char: "抜",
    on: "バツ",
    kun: "ぬく",
    meaning: "Mencabut / Melewatkan",
    explanation:
      "Kanji yang berarti 'Mencabut / Melewatkan', dibaca onyomi バツ dan kunyomi ぬく. Makna asli: slip out, extract, pull out, omit.",
    examples: [
      { word: "抜く", reading: "ぬく", meaning: "Mencabut" },
      { word: "追い抜く", reading: "おいぬく", meaning: "Menyalip" },
    ],
  },
  {
    char: "煙",
    on: "エン",
    kun: "けむり",
    meaning: "Asap",
    explanation:
      "Kanji yang berarti 'Asap', dibaca onyomi エン dan kunyomi けむり. Makna asli: smoke.",
    examples: [
      { word: "煙", reading: "けむり", meaning: "Asap" },
      { word: "煙草", reading: "たばこ", meaning: "Rokok" },
    ],
  },
  {
    char: "然",
    on: "ゼン",
    kun: "-",
    meaning: "Demikian",
    explanation:
      "Kanji yang berarti 'Demikian', dibaca onyomi ゼン. Makna asli: sort of thing, so, in that case.",
    examples: [
      { word: "自然", reading: "しぜん", meaning: "Alam" },
      { word: "全然", reading: "ぜんぜん", meaning: "Sama sekali (tidak)" },
    ],
  },
  {
    char: "類",
    on: "ルイ",
    kun: "たぐい",
    meaning: "Jenis / Golongan",
    explanation:
      "Kanji yang berarti 'Jenis / Golongan', dibaca onyomi ルイ dan kunyomi たぐい. Makna asli: sort, kind, variety, class, genus.",
    examples: [
      { word: "種類", reading: "しゅるい", meaning: "Jenis" },
      { word: "人類", reading: "じんるい", meaning: "Umat manusia" },
    ],
  },
  {
    char: "種",
    on: "シュ",
    kun: "たね",
    meaning: "Jenis / Benih",
    explanation:
      "Kanji yang berarti 'Jenis / Benih', dibaca onyomi シュ dan kunyomi たね. Makna asli: species, kind, class, variety, seed.",
    examples: [
      { word: "種類", reading: "しゅるい", meaning: "Jenis" },
      { word: "種", reading: "たね", meaning: "Biji" },
    ],
  },
  {
    char: "座",
    on: "ザ",
    kun: "すわる",
    meaning: "Duduk / Kursi",
    explanation:
      "Kanji yang berarti 'Duduk / Kursi', dibaca onyomi ザ dan kunyomi すわる. Makna asli: squat, seat, gathering, sit.",
    examples: [
      { word: "座る", reading: "すわる", meaning: "Duduk" },
      { word: "座席", reading: "ざせき", meaning: "Tempat duduk" },
    ],
  },
  {
    char: "突",
    on: "トツ",
    kun: "つく",
    meaning: "Menusuk / Tiba-tiba",
    explanation:
      "Kanji yang berarti 'Menusuk / Tiba-tiba', dibaca onyomi トツ dan kunyomi つく. Makna asli: stab, thrust, pierce, sudden.",
    examples: [
      { word: "突然", reading: "とつぜん", meaning: "Tiba-tiba" },
      { word: "突く", reading: "つく", meaning: "Menusuk" },
    ],
  },
  {
    char: "規",
    on: "キ",
    kun: "-",
    meaning: "Standar / Ukuran",
    explanation:
      "Kanji yang berarti 'Standar / Ukuran', dibaca onyomi キ. Makna asli: standard, measure.",
    examples: [
      { word: "規則", reading: "きそく", meaning: "Peraturan" },
      { word: "規模", reading: "きぼ", meaning: "Skala" },
    ],
  },
  {
    char: "背",
    on: "ハイ",
    kun: "せ",
    meaning: "Punggung / Tinggi badan",
    explanation:
      "Kanji yang berarti 'Punggung / Tinggi badan', dibaca onyomi ハイ dan kunyomi せ. Makna asli: stature, height, back, disobey.",
    examples: [
      { word: "背", reading: "せ", meaning: "Punggung/tinggi badan" },
      { word: "背中", reading: "せなか", meaning: "Punggung" },
    ],
  },
  {
    char: "状",
    on: "ジョウ",
    kun: "-",
    meaning: "Kondisi / Bentuk",
    explanation:
      "Kanji yang berarti 'Kondisi / Bentuk', dibaca onyomi ジョウ. Makna asli: status quo, conditions, form.",
    examples: [
      { word: "状態", reading: "じょうたい", meaning: "Kondisi/keadaan" },
      {
        word: "招待状",
        reading: "しょうたいじょう",
        meaning: "Surat undangan",
      },
    ],
  },
  {
    char: "盗",
    on: "トウ",
    kun: "ぬすむ",
    meaning: "Mencuri",
    explanation:
      "Kanji yang berarti 'Mencuri', dibaca onyomi トウ dan kunyomi ぬすむ. Makna asli: steal, rob, pilfer.",
    examples: [
      { word: "盗む", reading: "ぬすむ", meaning: "Mencuri" },
      { word: "盗難", reading: "とうなん", meaning: "Pencurian" },
    ],
  },
  {
    char: "石",
    on: "セキ",
    kun: "いし",
    meaning: "Batu",
    explanation:
      "Kanji yang berarti 'Batu', dibaca onyomi セキ dan kunyomi いし. Makna asli: stone.",
    examples: [
      { word: "石", reading: "いし", meaning: "Batu" },
      { word: "宝石", reading: "ほうせき", meaning: "Batu permata" },
    ],
  },
  {
    char: "直",
    on: "チョク",
    kun: "なおる",
    meaning: "Memperbaiki / Langsung",
    explanation:
      "Kanji yang berarti 'Memperbaiki / Langsung', dibaca onyomi チョク dan kunyomi なおる. Makna asli: straightaway, honesty, fix, repair.",
    examples: [
      { word: "直す", reading: "なおす", meaning: "Memperbaiki" },
      { word: "直接", reading: "ちょくせつ", meaning: "Langsung" },
    ],
  },
  {
    char: "打",
    on: "ダ",
    kun: "うつ",
    meaning: "Memukul",
    explanation:
      "Kanji yang berarti 'Memukul', dibaca onyomi ダ dan kunyomi うつ. Makna asli: strike, hit, knock, pound, dozen.",
    examples: [
      { word: "打つ", reading: "うつ", meaning: "Memukul" },
      {
        word: "打ち合わせ",
        reading: "うちあわせ",
        meaning: "Rapat perencanaan",
      },
    ],
  },
  {
    char: "式",
    on: "シキ",
    kun: "-",
    meaning: "Upacara / Rumus",
    explanation:
      "Kanji yang berarti 'Upacara / Rumus', dibaca onyomi シキ. Makna asli: style, ceremony, method, system.",
    examples: [
      { word: "式", reading: "しき", meaning: "Upacara" },
      {
        word: "卒業式",
        reading: "そつぎょうしき",
        meaning: "Upacara kelulusan",
      },
    ],
  },
  {
    char: "供",
    on: "キョウ",
    kun: "そなえる",
    meaning: "Menyajikan / Menemani",
    explanation:
      "Kanji yang berarti 'Menyajikan / Menemani', dibaca onyomi キョウ dan kunyomi そなえる. Makna asli: submit, offer, present, accompany.",
    examples: [
      { word: "子供", reading: "こども", meaning: "Anak" },
      { word: "提供", reading: "ていきょう", meaning: "Penyediaan" },
    ],
  },
  {
    char: "吸",
    on: "キュウ",
    kun: "すう",
    meaning: "Menghirup",
    explanation:
      "Kanji yang berarti 'Menghirup', dibaca onyomi キュウ dan kunyomi すう. Makna asli: suck, inhale, sip.",
    examples: [
      { word: "吸う", reading: "すう", meaning: "Menghirup/menghisap" },
      { word: "呼吸", reading: "こきゅう", meaning: "Pernapasan" },
    ],
  },
  {
    char: "適",
    on: "テキ",
    kun: "-",
    meaning: "Cocok / Sesuai",
    explanation:
      "Kanji yang berarti 'Cocok / Sesuai', dibaca onyomi テキ. Makna asli: suitable, qualified, capable.",
    examples: [
      { word: "適当", reading: "てきとう", meaning: "Sesuai/sembarangan" },
      { word: "適切", reading: "てきせつ", meaning: "Tepat" },
    ],
  },
  {
    char: "陽",
    on: "ヨウ",
    kun: "ひ",
    meaning: "Matahari / Positif",
    explanation:
      "Kanji yang berarti 'Matahari / Positif', dibaca onyomi ヨウ dan kunyomi ひ. Makna asli: sunshine, positive, heaven, daytime.",
    examples: [
      { word: "太陽", reading: "たいよう", meaning: "Matahari" },
      { word: "陽気", reading: "ようき", meaning: "Ceria" },
    ],
  },
  {
    char: "越",
    on: "エツ",
    kun: "こえる",
    meaning: "Melewati / Menyeberang",
    explanation:
      "Kanji yang berarti 'Melewati / Menyeberang', dibaca onyomi エツ dan kunyomi こえる. Makna asli: surpass, cross over, exceed.",
    examples: [
      { word: "引っ越す", reading: "ひっこす", meaning: "Pindah rumah" },
      { word: "越える", reading: "こえる", meaning: "Melewati" },
    ],
  },
  {
    char: "取",
    on: "シュ",
    kun: "とる",
    meaning: "Mengambil",
    explanation:
      "Kanji yang berarti 'Mengambil', dibaca onyomi シュ dan kunyomi とる. Makna asli: take, fetch, take up.",
    examples: [
      { word: "取る", reading: "とる", meaning: "Mengambil" },
      { word: "受け取る", reading: "うけとる", meaning: "Menerima" },
    ],
  },
  {
    char: "緒",
    on: "ショ",
    kun: "お",
    meaning: "Tali / Permulaan",
    explanation:
      "Kanji yang berarti 'Tali / Permulaan', dibaca onyomi ショ dan kunyomi お. Makna asli: thong, beginning, cord, strap.",
    examples: [
      { word: "一緒に", reading: "いっしょに", meaning: "Bersama-sama" },
      { word: "緒", reading: "お", meaning: "Tali" },
    ],
  },
  {
    char: "投",
    on: "トウ",
    kun: "なげる",
    meaning: "Melempar",
    explanation:
      "Kanji yang berarti 'Melempar', dibaca onyomi トウ dan kunyomi なげる. Makna asli: throw, discard, abandon, hurl.",
    examples: [
      { word: "投げる", reading: "なげる", meaning: "Melempar" },
      { word: "投票", reading: "とうひょう", meaning: "Pemungutan suara" },
    ],
  },
  {
    char: "余",
    on: "ヨ",
    kun: "あまる",
    meaning: "Berlebih / Sisa",
    explanation:
      "Kanji yang berarti 'Berlebih / Sisa', dibaca onyomi ヨ dan kunyomi あまる. Makna asli: too much, surplus, remainder.",
    examples: [
      { word: "余る", reading: "あまる", meaning: "Berlebih/tersisa" },
      { word: "余裕", reading: "よゆう", meaning: "Kelonggaran/waktu luang" },
    ],
  },
  {
    char: "具",
    on: "グ",
    kun: "-",
    meaning: "Alat / Perkakas",
    explanation:
      "Kanji yang berarti 'Alat / Perkakas', dibaca onyomi グ. Makna asli: tool, utensil, means, ingredients.",
    examples: [
      { word: "道具", reading: "どうぐ", meaning: "Alat" },
      { word: "家具", reading: "かぐ", meaning: "Perabotan" },
    ],
  },
  {
    char: "歯",
    on: "シ",
    kun: "は",
    meaning: "Gigi",
    explanation:
      "Kanji yang berarti 'Gigi', dibaca onyomi シ dan kunyomi は. Makna asli: tooth, cog.",
    examples: [
      { word: "歯", reading: "は", meaning: "Gigi" },
      { word: "歯医者", reading: "はいしゃ", meaning: "Dokter gigi" },
    ],
  },
  {
    char: "渡",
    on: "ト",
    kun: "わたる",
    meaning: "Menyeberang",
    explanation:
      "Kanji yang berarti 'Menyeberang', dibaca onyomi ト dan kunyomi わたる. Makna asli: transit, ford, cross, deliver.",
    examples: [
      { word: "渡る", reading: "わたる", meaning: "Menyeberang" },
      { word: "渡す", reading: "わたす", meaning: "Memberikan" },
    ],
  },
  {
    char: "頼",
    on: "ライ",
    kun: "たのむ",
    meaning: "Meminta tolong / Mengandalkan",
    explanation:
      "Kanji yang berarti 'Meminta tolong / Mengandalkan', dibaca onyomi ライ dan kunyomi たのむ. Makna asli: trust, request.",
    examples: [
      { word: "頼む", reading: "たのむ", meaning: "Meminta tolong" },
      { word: "頼る", reading: "たよる", meaning: "Mengandalkan" },
    ],
  },
  {
    char: "調",
    on: "チョウ",
    kun: "しらべる",
    meaning: "Menyelidiki / Nada",
    explanation:
      "Kanji yang berarti 'Menyelidiki / Nada', dibaca onyomi チョウ dan kunyomi しらべる. Makna asli: tune, tone, key, investigate, prepare.",
    examples: [
      { word: "調べる", reading: "しらべる", meaning: "Menyelidiki" },
      { word: "調子", reading: "ちょうし", meaning: "Kondisi" },
    ],
  },
  {
    char: "非",
    on: "ヒ",
    kun: "-",
    meaning: "Bukan / Salah",
    explanation:
      "Kanji yang berarti 'Bukan / Salah', dibaca onyomi ヒ. Makna asli: un-, mistake, negative, non-.",
    examples: [
      { word: "非常に", reading: "ひじょうに", meaning: "Sangat" },
      { word: "非常口", reading: "ひじょうぐち", meaning: "Pintu darurat" },
    ],
  },
  {
    char: "未",
    on: "ミ",
    kun: "まだ",
    meaning: "Belum",
    explanation:
      "Kanji yang berarti 'Belum', dibaca onyomi ミ dan kunyomi まだ. Makna asli: un-, not yet, still, even now.",
    examples: [
      { word: "未来", reading: "みらい", meaning: "Masa depan" },
      { word: "未定", reading: "みてい", meaning: "Belum ditentukan" },
    ],
  },
  {
    char: "最",
    on: "サイ",
    kun: "もっとも",
    meaning: "Paling",
    explanation:
      "Kanji yang berarti 'Paling', dibaca onyomi サイ dan kunyomi もっとも. Makna asli: utmost, most, extreme.",
    examples: [
      { word: "最初", reading: "さいしょ", meaning: "Awal/pertama" },
      { word: "最後", reading: "さいご", meaning: "Terakhir" },
    ],
  },
  {
    char: "対",
    on: "タイ",
    kun: "あいて",
    meaning: "Berlawanan / Versus",
    explanation:
      "Kanji yang berarti 'Berlawanan / Versus', dibaca onyomi タイ dan kunyomi あいて. Makna asli: vis-a-vis, opposite, versus, compare.",
    examples: [
      { word: "反対", reading: "はんたい", meaning: "Berlawanan" },
      { word: "対応", reading: "たいおう", meaning: "Respons/penanganan" },
    ],
  },
  {
    char: "積",
    on: "セキ",
    kun: "つむ",
    meaning: "Menumpuk / Volume",
    explanation:
      "Kanji yang berarti 'Menumpuk / Volume', dibaca onyomi セキ dan kunyomi つむ. Makna asli: volume, pile up, stack, load, amass.",
    examples: [
      { word: "積む", reading: "つむ", meaning: "Menumpuk" },
      { word: "面積", reading: "めんせき", meaning: "Luas area" },
    ],
  },
  {
    char: "戦",
    on: "セン",
    kun: "たたかう",
    meaning: "Perang / Bertarung",
    explanation:
      "Kanji yang berarti 'Perang / Bertarung', dibaca onyomi セン dan kunyomi たたかう. Makna asli: war, battle, match.",
    examples: [
      { word: "戦争", reading: "せんそう", meaning: "Perang" },
      { word: "戦う", reading: "たたかう", meaning: "Bertarung" },
    ],
  },
  {
    char: "洗",
    on: "セン",
    kun: "あらう",
    meaning: "Mencuci",
    explanation:
      "Kanji yang berarti 'Mencuci', dibaca onyomi セン dan kunyomi あらう. Makna asli: wash, inquire into, probe.",
    examples: [
      { word: "洗う", reading: "あらう", meaning: "Mencuci" },
      { word: "洗濯", reading: "せんたく", meaning: "Cuci pakaian" },
    ],
  },
  {
    char: "富",
    on: "フ",
    kun: "とみ",
    meaning: "Kekayaan / Melimpah",
    explanation:
      "Kanji yang berarti 'Kekayaan / Melimpah', dibaca onyomi フ dan kunyomi とみ. Makna asli: wealth, enrich, abundant.",
    examples: [
      { word: "富む", reading: "とむ", meaning: "Kaya/melimpah" },
      { word: "豊富", reading: "ほうふ", meaning: "Berlimpah" },
    ],
  },
  {
    char: "全",
    on: "ゼン",
    kun: "すべて",
    meaning: "Seluruh / Semua",
    explanation:
      "Kanji yang berarti 'Seluruh / Semua', dibaca onyomi ゼン dan kunyomi すべて. Makna asli: whole, entire, all, complete.",
    examples: [
      { word: "全部", reading: "ぜんぶ", meaning: "Semuanya" },
      { word: "全然", reading: "ぜんぜん", meaning: "Sama sekali (tidak)" },
    ],
  },
  {
    char: "妻",
    on: "サイ",
    kun: "つま",
    meaning: "Istri",
    explanation:
      "Kanji yang berarti 'Istri', dibaca onyomi サイ dan kunyomi つま. Makna asli: wife, spouse.",
    examples: [
      { word: "妻", reading: "つま", meaning: "Istri" },
      { word: "夫妻", reading: "ふさい", meaning: "Suami istri" },
    ],
  },
  {
    char: "窓",
    on: "ソウ",
    kun: "まど",
    meaning: "Jendela",
    explanation:
      "Kanji yang berarti 'Jendela', dibaca onyomi ソウ dan kunyomi まど. Makna asli: window, pane.",
    examples: [
      { word: "窓", reading: "まど", meaning: "Jendela" },
      { word: "窓口", reading: "まどぐち", meaning: "Loket" },
    ],
  },
  {
    char: "歳",
    on: "サイ",
    kun: "とし",
    meaning: "Usia / Akhir tahun",
    explanation:
      "Kanji yang berarti 'Usia / Akhir tahun', dibaca onyomi サイ dan kunyomi とし. Makna asli: year-end, age, occasion.",
    examples: [
      { word: "～歳", reading: "さい", meaning: "Satuan usia" },
      { word: "歳月", reading: "さいげつ", meaning: "Waktu yang berlalu" },
    ],
  },
  {
    char: "昨",
    on: "サク",
    kun: "-",
    meaning: "Kemarin / Sebelumnya",
    explanation:
      "Kanji yang berarti 'Kemarin / Sebelumnya', dibaca onyomi サク. Makna asli: yesterday, previous.",
    examples: [
      { word: "昨日", reading: "きのう", meaning: "Kemarin" },
      { word: "昨年", reading: "さくねん", meaning: "Tahun lalu" },
    ],
  },
];

// ==================== BUNPOU N3 ====================
const GRAMMAR_DATA = [
  {
    pattern: "〜によって",
    meaning: "Tergantung pada ~",
    structure: "Kata Benda + によって",
    explanation:
      "Menyatakan bahwa sesuatu berbeda atau ditentukan tergantung pada faktor yang disebutkan; pada kalimat pasif formal juga bisa berarti 'oleh (pelaku)'. Contoh: 人によって考え方が違う (cara berpikir berbeda tergantung orang).",
    tips: "Pola terkait 〜による + kata benda dipakai untuk menerangkan kata benda berikutnya, misalnya 地震による被害 (kerusakan akibat gempa).",
    example:
      "<ruby>人<rt>ひと</rt></ruby>によって<ruby>考え方<rt>かんがえかた</rt></ruby>が<ruby>違<rt>ちが</rt></ruby>う。",
    trans: "Cara berpikir berbeda tergantung orang.",
  },
  {
    pattern: "〜に<ruby>従<rt>したが</rt></ruby>って",
    meaning: "Seiring dengan ~",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + に従って",
    explanation:
      "Memiliki dua arti: mengikuti aturan/instruksi, atau menyatakan perubahan yang terjadi seiring perubahan lain. Contoh: 指示に従って行動する (bertindak sesuai instruksi).",
    tips: "Saat menyatakan 'seiring perubahan', maknanya mirip 〜につれて namun 〜に従って terkesan sedikit lebih formal.",
    example:
      "<ruby>指示<rt>しじ</rt></ruby>に<ruby>従<rt>したが</rt></ruby>って<ruby>行動<rt>こうどう</rt></ruby>する。",
    trans: "Bertindak sesuai instruksi.",
  },
  {
    pattern: "〜につれて",
    meaning: "Seiring dengan ~",
    structure: "Kata Kerja (bentuk kamus)/Kata Benda + につれて",
    explanation:
      "Menyatakan bahwa suatu perubahan terjadi secara bertahap seiring dengan perubahan lain, umumnya untuk perubahan alami tanpa campur tangan kehendak seseorang. Contoh: 暑くなるにつれて、アイスが売れる (seiring cuaca panas, es krim laku).",
    tips: "Klausa akhir biasanya juga menyatakan perubahan bertahap (naik/turun, bertambah/berkurang), bukan tindakan sesaat.",
    example:
      "<ruby>暑<rt>あつ</rt></ruby>くなるにつれて、アイスが<ruby>売<rt>う</rt></ruby>れる。",
    trans: "Seiring cuaca panas, es krim laku.",
  },
  {
    pattern: "〜に<ruby>違<rt>ちが</rt></ruby>いない",
    meaning: "Pasti ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + に違いない",
    explanation:
      "Menyatakan keyakinan kuat berdasarkan bukti atau alasan, setara 'pasti...'. Contoh: 彼は犯人に違いない (dia pasti pelakunya).",
    tips: "Tingkat kepastiannya lebih tinggi daripada 〜かもしれない dan mendekati 〜はずだ, tapi terkesan sebagai dugaan pribadi yang kuat.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>は<ruby>犯人<rt>はんにん</rt></ruby>に<ruby>違<rt>ちが</rt></ruby>いない。",
    trans: "Dia pasti pelakunya.",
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
    example:
      "10<ruby>時間<rt>じかん</rt></ruby>も<ruby>寝<rt>ね</rt></ruby>たから、<ruby>眠<rt>ねむ</rt></ruby>いわけだ。",
    trans: "Karena tidur 10 jam, pasti mengantuk.",
  },
  {
    pattern: "〜わけではない",
    meaning: "Bukan berarti ~",
    structure: "Kata Kerja/Kata Sifat/Kata Benda (bentuk biasa) + わけではない",
    explanation:
      "Menyatakan penyangkalan sebagian, bahwa sesuatu tidak selalu benar meski terkesan begitu, setara 'bukan berarti selalu...'. Contoh: 勉強すればいいというわけではない (bukan berarti belajar saja cukup).",
    tips: "Sering dipakai untuk mengoreksi kesalahpahaman lawan bicara secara halus.",
    example:
      "<ruby>勉強<rt>べんきょう</rt></ruby>すればいいというわけではない。",
    trans: "Bukan berarti belajar saja cukup.",
  },
  {
    pattern: "〜べきだ",
    meaning: "Seharusnya ~",
    structure: "Kata Kerja (bentuk kamus) + べきだ",
    explanation:
      "Menyatakan anjuran moral atau kewajiban berdasarkan norma umum, setara 'seharusnya/sepatutnya...'. Contoh: 約束は守るべきだ (seharusnya menepati janji).",
    tips: "Untuk kata kerja する, bentuknya bisa すべきだ atau するべきだ; hindari memakainya untuk hal yang sangat pribadi/santai.",
    example:
      "<ruby>約束<rt>やくそく</rt></ruby>は<ruby>守<rt>まも</rt></ruby>るべきだ。",
    trans: "Seharusnya menepati janji.",
  },
  {
    pattern: "〜からには",
    meaning: "Karena sudah ~",
    structure: "Kata Kerja (bentuk biasa) + からには",
    explanation:
      "Menyatakan bahwa karena suatu keadaan/keputusan sudah terjadi, maka konsekuensi logisnya harus dijalankan sepenuhnya, setara 'karena sudah terlanjur...'. Contoh: やるからには、最後までやる (karena sudah melakukannya, lakukan sampai akhir).",
    tips: "Klausa akhir biasanya berisi tekad, kewajiban, atau anjuran kuat seperti 〜べきだ atau 〜なければならない.",
    example: "やるからには、<ruby>最後<rt>さいご</rt></ruby>までやる。",
    trans: "Karena sudah melakukannya, lakukan sampai akhir.",
  },
  {
    pattern: "〜さえ",
    meaning: "Bahkan ~",
    structure: "Kata Benda + さえ",
    explanation:
      "Menyatakan contoh ekstrem untuk menekankan suatu situasi, setara 'bahkan...pun'. Contoh: 子供でさえできる (bahkan anak kecil bisa).",
    tips: "Sering dipakai bersama pola 〜さえ〜ば untuk arti 'asal saja/cukup dengan...'.",
    example: "<ruby>子供<rt>こども</rt></ruby>でさえできる。",
    trans: "Bahkan anak kecil bisa.",
  },
  {
    pattern: "〜たびに",
    meaning: "Setiap kali ~",
    structure: "Kata Kerja (bentuk kamus)/Kata Benda+の + たびに",
    explanation:
      "Menyatakan bahwa setiap kali suatu kejadian terjadi, hal lain juga selalu terjadi, setara 'setiap kali...'. Contoh: 旅行するたびに、お土産を買う (setiap kali bepergian, membeli oleh-oleh).",
    tips: "Mirip dengan 〜ときはいつも, tapi 〜たびに lebih menekankan keteraturan/kebiasaan yang berulang.",
    example:
      "<ruby>旅行<rt>りょこう</rt></ruby>するたびに、お<ruby>土産<rt>みやげ</rt></ruby>を<ruby>買<rt>か</rt></ruby>う。",
    trans: "Setiap kali bepergian, membeli oleh-oleh.",
  },
  {
    pattern: "〜うちに",
    meaning: "Sementara ~",
    structure: "Kata Kerja (bentuk kamus/~te iru)/Kata Sifat + うちに",
    explanation:
      "Menyatakan bahwa suatu tindakan perlu dilakukan sebelum suatu keadaan berubah, setara 'selagi/sementara masih...'. Contoh: 若いうちに勉強しなさい (belajarlah selagi muda).",
    tips: "Sering dipakai dengan 〜ないうちに untuk arti 'sebelum sesuatu terjadi', misalnya 雨が降らないうちに帰ろう (pulang sebelum hujan turun).",
    example:
      "<ruby>若<rt>わか</rt></ruby>いうちに<ruby>勉強<rt>べんきょう</rt></ruby>しなさい。",
    trans: "Belajarlah selagi muda.",
  },
  {
    pattern: "〜ということだ",
    meaning: "Konon ~",
    structure: "Kalimat (bentuk biasa) + ということだ",
    explanation:
      "Menyatakan informasi yang didengar dari orang lain atau sumber lain, setara 'katanya/konon...'. Contoh: 彼は来年結婚するということだ (konon dia akan menikah tahun depan).",
    tips: "Mirip 〜そうだ (denbun/berita), tapi 〜ということだ terkesan lebih formal dan sering dipakai dalam berita atau laporan resmi.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>は<ruby>来年<rt>らいねん</rt></ruby><ruby>結婚<rt>けっこん</rt></ruby>するということだ。",
    trans: "Konon dia akan menikah tahun depan.",
  },
  {
    pattern: "〜とは<ruby>限<rt>かぎ</rt></ruby>らない",
    meaning: "Belum tentu ~",
    structure: "Kalimat (bentuk biasa) + とは限らない",
    explanation:
      "Menyatakan bahwa suatu hal umum tidak selalu berlaku pada semua kasus, setara 'belum tentu/tidak selalu...'. Contoh: 高いものが必ずしも良いとは限らない (barang mahal belum tentu bagus).",
    tips: "Sering berpasangan dengan kata keterangan 必ずしも (belum tentu semuanya) untuk memperkuat maknanya.",
    example:
      "<ruby>高<rt>たか</rt></ruby>いものが<ruby>必<rt>かなら</rt></ruby>ずしも<ruby>良<rt>よ</rt></ruby>いとは<ruby>限<rt>かぎ</rt></ruby>らない。",
    trans: "Barang mahal belum tentu bagus.",
  },
  {
    pattern: "〜がちだ",
    meaning: "Cenderung ~",
    structure: "Kata Kerja (bentuk ~masu)/Kata Benda + がちだ",
    explanation:
      "Menyatakan kecenderungan suatu hal terjadi, biasanya bernuansa negatif atau tidak diinginkan, setara 'cenderung/sering...'. Contoh: 冬は風邪を引きがちだ (musim dingin cenderung mudah flu).",
    tips: "Umumnya dipakai untuk kebiasaan buruk atau kondisi kurang diinginkan, misalnya 病気がち (sering sakit-sakitan).",
    example:
      "<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>風邪<rt>かぜ</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>きがちだ。",
    trans: "Musim dingin cenderung mudah flu.",
  },
  {
    pattern: "〜っぽい",
    meaning: "Seperti ~",
    structure: "Kata Benda/Kata Kerja (bentuk ~masu)/Kata Sifat + っぽい",
    explanation:
      "Menyatakan kesan atau sifat yang menonjol pada sesuatu, sering bernuansa agak negatif, setara 'ke-...-an/cenderung terlihat...'. Contoh: 彼は怒りっぽい (dia cenderung mudah marah).",
    tips: "Berbeda dari 〜らしい yang lebih netral/objektif, 〜っぽい lebih bernuansa subjektif dan santai.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>は<ruby>怒<rt>おこ</rt></ruby>りっぽい。",
    trans: "Dia cenderung mudah marah.",
  },
  {
    pattern: "とても〜ない",
    meaning: "Sama sekali tidak mungkin...",
    structure: "とても + Kata Kerja (bentuk ~nai)",
    explanation:
      "Menyatakan bahwa sesuatu sama sekali tidak mungkin dilakukan/terjadi, dengan penekanan yang lebih kuat dibanding 「全然〜ない」. Contoh: とても信じられない (sama sekali tidak bisa dipercaya).",
    tips: "Jangan bingung dengan 「とても」 sebagai kata keterangan positif (sangat); di sini とても selalu berpasangan dengan bentuk negatif untuk memberi penekanan.",
    example:
      "<ruby>一日<rt>いちにち</rt></ruby>では、とても<ruby>終<rt>お</rt></ruby>わらない。",
    trans: "Sama sekali tidak akan selesai dalam satu hari.",
  },
  {
    pattern: "〜て<ruby>初<rt>はじ</rt></ruby>めて",
    meaning: "Baru setelah... (menyadari/mengalami sesuatu)",
    structure: "Kata Kerja (bentuk ~te) + 初めて",
    explanation:
      "Menyatakan bahwa seseorang baru menyadari atau mengalami sesuatu setelah suatu kejadian terjadi, sering dipakai untuk penyesalan atau pembelajaran hidup. Contoh: 病気になって初めて、健康の大切さが分かった (baru setelah sakit, saya menyadari pentingnya kesehatan).",
    tips: "Pola ini sering muncul dalam kalimat reflektif/perenungan, cocok untuk cerita pengalaman pribadi.",
    example:
      "<ruby>留学<rt>りゅうがく</rt></ruby>して<ruby>初<rt>はじ</rt></ruby>めて、<ruby>家族<rt>かぞく</rt></ruby>のありがたさが<ruby>分<rt>わ</rt></ruby>かった。",
    trans:
      "Baru setelah kuliah di luar negeri, saya menyadari betapa berharganya keluarga.",
  },
  {
    pattern: "〜ば〜ほど",
    meaning: "Semakin... semakin...",
    structure:
      "Kata Kerja/Kata Sifat (bentuk ~ba) + Kata Kerja/Kata Sifat (bentuk kamus) + ほど",
    explanation:
      "Menyatakan bahwa semakin suatu hal terjadi, semakin besar/kecil pula akibatnya, setara 'semakin...semakin...'. Contoh: 勉強すればするほど、上手になる (semakin banyak belajar, semakin mahir).",
    tips: "Untuk kata sifat-na dan kata benda, bentuknya menjadi 「〜であればあるほど」 atau disingkat 「〜なら〜なほど」.",
    example:
      "<ruby>安<rt>やす</rt></ruby>ければ<ruby>安<rt>やす</rt></ruby>いほどいい。",
    trans: "Semakin murah semakin baik.",
  },
  {
    pattern: "N + を<ruby>始<rt>はじ</rt></ruby>め",
    meaning: "Dimulai dari.../Termasuk (dan lainnya)",
    structure: "Kata Benda + を始め(として)",
    explanation:
      "Menyebutkan satu contoh perwakilan yang paling utama dari suatu kelompok, dengan implikasi masih ada yang lain. Contoh: 田中さんを始め、多くの社員が参加した (mulai dari Tanaka, banyak karyawan ikut berpartisipasi).",
    tips: "Sering dipakai dalam konteks formal seperti pidato atau tulisan resmi untuk menyebut tokoh penting terlebih dahulu.",
    example:
      "<ruby>社長<rt>しゃちょう</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>め、<ruby>全員<rt>ぜんいん</rt></ruby>が<ruby>出席<rt>しゅっせき</rt></ruby>した。",
    trans: "Mulai dari direktur, semua orang hadir.",
  },
  {
    pattern: "〜<ruby>的<rt>てき</rt></ruby>",
    meaning: "Bersifat.../Secara...",
    structure: "Kata Benda (terutama serapan Tionghoa) + 的",
    explanation:
      "Akhiran yang mengubah kata benda menjadi kata sifat-na, menyatakan sifat/karakteristik terkait kata tersebut. Contoh: 一般的 (umum/bersifat umum), 具体的 (konkret), 個人的 (bersifat pribadi).",
    tips: "Setelah ditempel 的, kata tersebut berperilaku sebagai kata sifat-na, jadi butuh 「な」 sebelum kata benda, misalnya 一般的な問題 (masalah yang umum).",
    example:
      "それは<ruby>個人的<rt>こじんてき</rt></ruby>な<ruby>意見<rt>いけん</rt></ruby>です。",
    trans: "Itu adalah pendapat pribadi.",
  },
  {
    pattern: "〜さえ〜ば",
    meaning: "Asalkan... saja",
    structure: "Kata Benda + さえ + Kata Kerja/Kata Sifat (bentuk ~ba)",
    explanation:
      "Menyatakan bahwa jika satu syarat minimal terpenuhi, maka hasilnya akan tercapai, setara 'asalkan...saja'. Contoh: お金さえあれば、何でも買える (asalkan ada uang saja, apa pun bisa dibeli).",
    tips: "Menekankan bahwa syarat yang disebutkan adalah satu-satunya hal yang penting/kurang, mengabaikan faktor lain.",
    example:
      "<ruby>君<rt>きみ</rt></ruby>さえいれば、<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だ。",
    trans: "Asalkan ada kamu saja, semuanya akan baik-baik saja.",
  },
  {
    pattern: "〜ほど",
    meaning: "Sebesar/Se-...-nya (derajat)",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + ほど",
    explanation:
      "Menyatakan tingkat/derajat suatu hal dengan memberi contoh perbandingan konkret, sering dipakai untuk melebih-lebihkan (hiperbola). Contoh: 死ぬほど疲れた (lelah sampai rasanya mau mati).",
    tips: "Berbeda dari 「〜ほど〜ない」 (N4, tidak se-) yang selalu dipakai dalam kalimat negatif; 「〜ほど」 di sini berdiri sendiri untuk menyatakan derajat secara positif.",
    example:
      "<ruby>山<rt>やま</rt></ruby>ほど<ruby>宿題<rt>しゅくだい</rt></ruby>がある。",
    trans: "PR-nya menggunung banyaknya.",
  },
  {
    pattern: "わざわざ",
    meaning: "Sengaja repot-repot melakukan...",
    structure: "わざわざ + Kata Kerja",
    explanation:
      "Menyatakan bahwa seseorang melakukan sesuatu dengan sengaja meluangkan usaha ekstra, meski sebenarnya tidak wajib. Contoh: わざわざ空港まで迎えに来てくれた (repot-repot datang menjemput sampai ke bandara).",
    tips: "Sering dipakai untuk mengekspresikan rasa terima kasih atas usaha ekstra seseorang, atau sebaliknya menyatakan sesuatu tidak perlu dilakukan berlebihan.",
    example: "わざわざ<ruby>来<rt>き</rt></ruby>てくれてありがとう。",
    trans: "Terima kasih sudah repot-repot datang.",
  },
  {
    pattern: "〜としたら",
    meaning: "Seandainya.../Jika diandaikan...",
    structure: "Kalimat (bentuk biasa) + としたら",
    explanation:
      "Menyatakan pengandaian hipotetis, lalu menanyakan atau menyimpulkan sesuatu berdasarkan andaian tersebut. Contoh: 宝くじが当たったとしたら、何をしますか (seandainya menang lotre, apa yang akan kamu lakukan?).",
    tips: "Mirip dengan 「〜たら」 dan 「〜なら」, tapi 「〜としたら」 lebih menekankan sifat hipotetis/spekulatif dari pengandaian tersebut.",
    example:
      "<ruby>行<rt>い</rt></ruby>けないとしたら、<ruby>連絡<rt>れんらく</rt></ruby>してください。",
    trans: "Seandainya tidak bisa pergi, tolong hubungi saya.",
  },
  {
    pattern: "〜たものだ",
    meaning: "Dulu sering... (kenangan kebiasaan lama)",
    structure: "Kata Kerja (bentuk ~ta) + ものだ",
    explanation:
      "Menyatakan kenangan tentang kebiasaan yang sering dilakukan di masa lalu, dengan nuansa nostalgia. Contoh: 子供の頃、よくここで遊んだものだ (dulu waktu kecil, saya sering bermain di sini).",
    tips: "Jangan bingung dengan 「〜たらいいものだ」 atau ungkapan lain yang memakai もの secara berbeda; 「〜たものだ」 khusus untuk kenangan kebiasaan lampau.",
    example:
      "<ruby>若<rt>わか</rt></ruby>い<ruby>頃<rt>ころ</rt></ruby>はよく<ruby>旅行<rt>りょこう</rt></ruby>したものだ。",
    trans: "Waktu muda dulu saya sering bepergian.",
  },
  {
    pattern: "〜たて",
    meaning: "Baru saja dibuat/segar",
    structure: "Kata Kerja (bentuk ~masu, tanpa ます) + たて",
    explanation:
      "Menyatakan bahwa sesuatu baru saja selesai dibuat/dilakukan dan masih dalam kondisi segar/baru. Contoh: 焼きたてのパン (roti yang baru dipanggang).",
    tips: "Hampir selalu dipakai untuk makanan atau hal-hal yang berkaitan dengan kesegaran, misalnya 出来立て (baru jadi/baru matang).",
    example:
      "<ruby>炊<rt>た</rt></ruby>きたてのご<ruby>飯<rt>はん</rt></ruby>は<ruby>美味<rt>おい</rt></ruby>しい。",
    trans: "Nasi yang baru matang itu enak.",
  },
  {
    pattern: "かえって",
    meaning: "Malah / Sebaliknya",
    structure: "かえって + Kalimat",
    explanation:
      "Menyatakan hasil yang berlawanan dari yang diharapkan atau diperkirakan, setara 'malah/justru sebaliknya'. Contoh: 薬を飲んだら、かえって具合が悪くなった (setelah minum obat, malah kondisinya makin buruk).",
    tips: "Sering dipakai untuk menunjukkan ironi atau hasil yang tidak terduga dari suatu tindakan.",
    example:
      "<ruby>急<rt>いそ</rt></ruby>いだら、かえって<ruby>遅<rt>おそ</rt></ruby>くなった。",
    trans: "Karena buru-buru, malah jadi terlambat.",
  },
  {
    pattern: "〜に<ruby>関<rt>かん</rt></ruby>する",
    meaning: "Berkaitan dengan / Mengenai...",
    structure: "Kata Benda + に関する + Kata Benda",
    explanation:
      "Menunjukkan topik/hal yang berkaitan dengan sesuatu, mirip 「〜について」 (N4) tapi lebih formal dan biasa dipakai sebelum kata benda. Contoh: 環境に関する問題 (masalah yang berkaitan dengan lingkungan).",
    tips: "Bandingkan dengan 「〜について」 yang lebih umum dipakai di akhir kalimat/sebelum kata kerja; 「〜に関する」 lebih sering menempel langsung sebelum kata benda.",
    example:
      "<ruby>経済<rt>けいざい</rt></ruby>に<ruby>関<rt>かん</rt></ruby>するニュースを<ruby>見<rt>み</rt></ruby>る。",
    trans: "Menonton berita yang berkaitan dengan ekonomi.",
  },
  {
    pattern: "まさか",
    meaning: "Masa sih / Tidak mungkin",
    structure: "まさか + Kalimat (sering + でしょう/ないだろう)",
    explanation:
      "Menyatakan keterkejutan atau ketidakpercayaan terhadap suatu kemungkinan, setara 'masa sih/tidak mungkin'. Contoh: まさか彼が犯人だとは思わなかった (tidak menyangka sama sekali dia pelakunya).",
    tips: "Sering dipakai sebagai reaksi spontan terhadap berita mengejutkan, biasanya di awal kalimat.",
    example: "まさか、こんなことになるとは。",
    trans: "Masa sih bisa jadi begini.",
  },
  {
    pattern: "〜まい",
    meaning: "Sepertinya tidak akan.../Tidak akan...",
    structure: "Kata Kerja (bentuk kamus) + まい",
    explanation:
      "Menyatakan dugaan kuat bahwa sesuatu tidak akan terjadi, atau tekad kuat untuk tidak melakukan sesuatu, bentuk formal/tertulis. Contoh: もう二度と会うまい (tidak akan bertemu lagi, sekali lagi pun).",
    tips: "Untuk kata kerja grup 2 dan する/来る, bisa juga memakai bentuk ~masu + まい, misalnya 食べまい.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>はもう<ruby>来<rt>こ</rt></ruby>まい。",
    trans: "Dia sepertinya tidak akan datang lagi.",
  },
  {
    pattern: "〜きり",
    meaning: "Hanya sekali/Sejak saat itu tidak lagi",
    structure: "Kata Kerja (bentuk ~ta)/Kata Benda + きり",
    explanation:
      "Menyatakan bahwa setelah suatu kejadian, tidak ada kelanjutan yang diharapkan terjadi, setara 'sejak itu tidak lagi'. Contoh: 去年会ったきり、connect一度も連絡していない (sejak bertemu tahun lalu, belum pernah menghubungi sama sekali).",
    tips: "Juga bisa berarti 'hanya' dalam konteks tertentu, misalnya 二人きり (hanya berdua saja).",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>とは<ruby>一度<rt>いちど</rt></ruby><ruby>会<rt>あ</rt></ruby>ったきりだ。",
    trans: "Dengan dia hanya bertemu sekali saja (dan tidak lagi).",
  },
  {
    pattern: "いったい",
    meaning: "Sebenarnya... (penegasan pertanyaan)",
    structure: "いったい + Kalimat Tanya",
    explanation:
      "Dipakai untuk menekankan rasa penasaran/heran dalam kalimat tanya, setara 'sebenarnya...apa/kenapa'. Contoh: いったい何が起きたのですか (sebenarnya apa yang terjadi?).",
    tips: "Selalu dipakai bersama kata tanya lain (何、どうして、なぜ, dll), tidak berdiri sendiri.",
    example: "いったいどうしたんですか。",
    trans: "Sebenarnya ada apa ini?",
  },
  {
    pattern: "〜ふり",
    meaning: "Berpura-pura...",
    structure: "Kata Kerja (bentuk kamus/~ta)/Kata Sifat + ふりをする",
    explanation:
      "Menyatakan bahwa seseorang berpura-pura melakukan/menjadi sesuatu yang sebenarnya tidak sesuai kenyataan. Contoh: 知らないふりをする (berpura-pura tidak tahu).",
    tips: "Selalu dipakai dengan pola 「〜ふりをする」 secara lengkap, jarang berdiri sendiri.",
    example: "<ruby>寝<rt>ね</rt></ruby>ているふりをした。",
    trans: "Berpura-pura sedang tidur.",
  },
  {
    pattern: "どうやら",
    meaning: "Sepertinya / Kelihatannya",
    structure: "どうやら + Kalimat (sering + ようだ/らしい)",
    explanation:
      "Menyatakan dugaan berdasarkan kesan umum yang samar-samar, biasanya diikuti 「ようだ」 atau 「らしい」 di akhir kalimat. Contoh: どうやら雨が降りそうだ (sepertinya akan hujan).",
    tips: "Memberi kesan lebih 'tidak yakin sepenuhnya' dibanding memakai ようだ/らしい saja tanpa どうやら.",
    example:
      "どうやら<ruby>道<rt>みち</rt></ruby>に<ruby>迷<rt>まよ</rt></ruby>ったようだ。",
    trans: "Sepertinya kita tersesat.",
  },
  {
    pattern: "さらに",
    meaning: "Selain itu / Lebih lanjut",
    structure: "さらに + Kalimat",
    explanation:
      "Menyatakan penambahan informasi atau intensitas dari yang sudah disebutkan sebelumnya, setara 'selain itu/lebih lanjut'. Contoh: 値段が上がり、さらに品質も落ちた (harganya naik, dan lebih lanjut kualitasnya juga turun).",
    tips: "Lebih formal dibanding 「それに」 (N4), sering dipakai dalam tulisan atau pidato resmi.",
    example:
      "さらに<ruby>詳<rt>くわ</rt></ruby>しく<ruby>説明<rt>せつめい</rt></ruby>します。",
    trans: "Saya akan jelaskan lebih detail lagi.",
  },
  {
    pattern: "すでに",
    meaning: "Sudah (formal)",
    structure: "すでに + Kata Kerja (bentuk ~ta)",
    explanation:
      "Bentuk formal/tertulis dari 「もう」 (sudah), sering dipakai dalam berita, laporan, atau tulisan resmi. Contoh: 会議はすでに始まっている (rapat sudah dimulai).",
    tips: "Cocok dipakai dalam konteks formal; untuk percakapan sehari-hari, 「もう」 tetap lebih umum dipakai.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>はすでに<ruby>帰<rt>かえ</rt></ruby>った。",
    trans: "Dia sudah pulang.",
  },
  {
    pattern: "つい",
    meaning: "Tanpa sengaja / Keceplosan",
    structure: "つい + Kata Kerja (bentuk ~ta)",
    explanation:
      "Menyatakan bahwa seseorang melakukan sesuatu tanpa sengaja atau tidak bisa menahan diri. Contoh: つい食べ過ぎてしまった (tanpa sadar terlanjur makan berlebihan).",
    tips: "Sering dipakai bersama 「〜てしまう」 (N4) untuk menekankan penyesalan atas tindakan yang tidak disengaja.",
    example:
      "つい<ruby>本当<rt>ほんとう</rt></ruby>のことを<ruby>言<rt>い</rt></ruby>ってしまった。",
    trans: "Tanpa sengaja terlanjur mengatakan yang sebenarnya.",
  },
  {
    pattern: "むしろ",
    meaning: "Justru / Lebih baik...",
    structure: "むしろ + Kalimat (sering membandingkan dua pilihan)",
    explanation:
      "Menyatakan preferensi terhadap satu pilihan dibanding yang lain, setara 'justru/lebih baik'. Contoh: 休むより、むしろ働いた方がいい (daripada istirahat, justru lebih baik bekerja).",
    tips: "Sering muncul berpasangan dengan 「〜より」 untuk membandingkan dua opsi secara eksplisit.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>はむしろ<ruby>静<rt>しず</rt></ruby>かな<ruby>方<rt>ほう</rt></ruby>が<ruby>好<rt>す</rt></ruby>きだ。",
    trans: "Dia justru lebih suka yang tenang.",
  },
  {
    pattern: "なかなか",
    meaning: "Cukup.../Tidak mudah...",
    structure: "なかなか + Kata Sifat/Kata Kerja (positif atau negatif)",
    explanation:
      "Dengan kalimat positif berarti 'cukup/lumayan' (memberi pujian), dengan kalimat negatif berarti 'tidak mudah/susah'. Contoh: なかなか面白い (lumayan menarik), なかなか終わらない (tidak kunjung selesai).",
    tips: "Perhatikan konteks positif/negatif kalimat karena maknanya cukup berbeda tergantung itu.",
    example:
      "この<ruby>問題<rt>もんだい</rt></ruby>はなかなか<ruby>難<rt>むずか</rt></ruby>しい。",
    trans: "Soal ini lumayan sulit.",
  },
  {
    pattern: "〜ず",
    meaning: "Tanpa melakukan... (bentuk klasik)",
    structure: "Kata Kerja (bentuk ~nai, buang ない) + ず",
    explanation:
      "Bentuk klasik/formal dari negatif kata kerja, mirip 「〜ないで」 tapi lebih tertulis/sastra. Contoh: 何も言わず、部屋を出た (tanpa berkata apa-apa, keluar dari kamar).",
    tips: "Pengecualian: する menjadi せず, bukan しず — sama seperti pola ずに (N4).",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>は<ruby>諦<rt>あきら</rt></ruby>めず、<ruby>頑張<rt>がんば</rt></ruby>り<ruby>続<rt>つづ</rt></ruby>けた。",
    trans: "Dia terus berjuang tanpa menyerah.",
  },
  {
    pattern: "〜によると",
    meaning: "Menurut...",
    structure: "Kata Benda + によると",
    explanation:
      "Menunjukkan sumber informasi, biasanya diikuti kalimat yang berakhiran 「そうだ」 (伝聞, N4) atau 「らしい」. Contoh: 天気予報によると、明日は雨だそうだ (menurut ramalan cuaca, katanya besok hujan).",
    tips: "Selalu dipakai bersama sumber informasi (berita, seseorang, penelitian, dll), tidak berdiri sendiri.",
    example:
      "<ruby>先生<rt>せんせい</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>によると、テストは<ruby>来週<rt>らいしゅう</rt></ruby>らしい。",
    trans: "Menurut cerita guru, katanya ujian minggu depan.",
  },
  {
    pattern: "〜ようにする",
    meaning: "Berusaha untuk.../Mengupayakan agar...",
    structure: "Kata Kerja (bentuk kamus/~nai) + ようにする",
    explanation:
      "Menyatakan usaha sadar untuk membiasakan diri melakukan atau tidak melakukan sesuatu. Contoh: 毎日運動するようにしています (saya berusaha berolahraga setiap hari).",
    tips: "Berbeda dari 「〜ようになる」 (N4, perubahan alami menjadi bisa) — 「〜ようにする」 menekankan usaha sadar/disengaja.",
    example:
      "<ruby>野菜<rt>やさい</rt></ruby>を<ruby>食<rt>た</rt></ruby>べるようにしている。",
    trans: "Saya berusaha untuk makan sayur.",
  },
  {
    pattern: "〜<ruby>始<rt>はじ</rt></ruby>める",
    meaning: "Mulai melakukan...",
    structure: "Kata Kerja (bentuk ~masu, tanpa ます) + 始める",
    explanation:
      "Menyatakan bahwa suatu tindakan mulai dilakukan/terjadi. Contoh: 雨が降り始めた (hujan mulai turun).",
    tips: "Bandingkan dengan 「〜出す」 (N4) yang punya kesan lebih tiba-tiba; 「〜始める」 lebih netral untuk permulaan biasa.",
    example:
      "<ruby>赤<rt>あか</rt></ruby>ちゃんが<ruby>泣<rt>な</rt></ruby>き<ruby>始<rt>はじ</rt></ruby>めた。",
    trans: "Bayi mulai menangis.",
  },
  {
    pattern: "〜として",
    meaning: "Sebagai...",
    structure: "Kata Benda + として",
    explanation:
      "Menunjukkan peran, status, atau kapasitas seseorang/sesuatu, setara 'sebagai...'. Contoh: 彼は先生として働いている (dia bekerja sebagai guru).",
    tips: "Berbeda dari partikel 「に」 yang menunjukkan hasil menjadi sesuatu; 「として」 menunjukkan peran/fungsi saat ini.",
    example:
      "この<ruby>部屋<rt>へや</rt></ruby>は<ruby>事務所<rt>じむしょ</rt></ruby>として<ruby>使<rt>つか</rt></ruby>っている。",
    trans: "Ruangan ini dipakai sebagai kantor.",
  },
  {
    pattern: "〜こそ",
    meaning: "Justru/Tepatnya... (penekanan)",
    structure: "Kata Benda + こそ",
    explanation:
      "Partikel penekanan yang menyoroti satu hal secara khusus di antara yang lain, setara 'justru/tepatnya'. Contoh: 今度こそ成功する (kali ini pasti/justru akan berhasil).",
    tips: "Sering dipakai dalam balasan sopan seperti 「こちらこそ」 (justru sayalah yang berterima kasih).",
    example: "あなたこそ<ruby>頑張<rt>がんば</rt></ruby>ってください。",
    trans: "Justru kamulah yang harus semangat.",
  },
  {
    pattern: "〜ないうちに",
    meaning: "Sebelum... (terjadi)",
    structure: "Kata Kerja (bentuk ~nai) + うちに",
    explanation:
      "Menyatakan bahwa sesuatu dilakukan sebelum suatu keadaan berubah/terjadi, setara 'sebelum... (terlanjur terjadi)'. Contoh: 雨が降らないうちに帰りましょう (ayo pulang sebelum hujan turun).",
    tips: "Bandingkan dengan 「〜うちに」 (N3, sementara masih...) yang dipakai untuk kalimat positif; 「〜ないうちに」 khusus untuk kondisi negatif yang ingin dihindari.",
    example: "<ruby>忘<rt>わす</rt></ruby>れないうちにメモしておく。",
    trans: "Mencatat sebelum lupa.",
  },
  {
    pattern: "どうしても",
    meaning: "Apa pun yang terjadi / Pasti",
    structure: "どうしても + Kalimat (positif/negatif)",
    explanation:
      "Menyatakan tekad kuat atau kesulitan yang tidak bisa diatasi, setara 'apa pun yang terjadi/bagaimana pun caranya'. Contoh: どうしても行きたい (apa pun yang terjadi, saya ingin pergi).",
    tips: "Dengan kalimat negatif, menekankan bahwa sesuatu benar-benar tidak bisa dilakukan meski sudah berusaha keras, misalnya どうしても分からない (benar-benar tidak mengerti walau sudah berusaha).",
    example: "どうしても<ruby>諦<rt>あきら</rt></ruby>められない。",
    trans: "Apa pun yang terjadi, tidak bisa menyerah.",
  },
  {
    pattern: "せいぜい",
    meaning: "Paling banyak/Paling-paling",
    structure: "せいぜい + Angka/Jumlah",
    explanation:
      "Menyatakan batas atas suatu perkiraan, dengan kesan bahwa jumlahnya tidak akan lebih dari itu. Contoh: せいぜい三日で終わる (paling lama tiga hari akan selesai).",
    tips: "Sering dipakai untuk meremehkan/meredam ekspektasi terhadap suatu jumlah atau kemampuan.",
    example:
      "せいぜい<ruby>五人<rt>ごにん</rt></ruby>ぐらいしか<ruby>来<rt>こ</rt></ruby>ないだろう。",
    trans: "Paling-paling hanya sekitar lima orang yang akan datang.",
  },
  {
    pattern: "〜に<ruby>限<rt>かぎ</rt></ruby>る",
    meaning: "Paling baik.../Terbatas pada...",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + に限る",
    explanation:
      "Menyatakan bahwa sesuatu adalah pilihan terbaik di antara yang lain, atau menunjukkan batasan. Contoh: 疲れた時は寝るに限る (saat lelah, tidur adalah pilihan terbaik).",
    tips: "Dalam konteks formal/tertulis, juga bisa berarti 'terbatas hanya pada', misalnya 会員に限る (terbatas hanya untuk anggota).",
    example:
      "<ruby>夏<rt>なつ</rt></ruby>はやっぱりビールに<ruby>限<rt>かぎ</rt></ruby>る。",
    trans: "Musim panas memang paling cocok dengan bir.",
  },
  {
    pattern: "〜とともに",
    meaning: "Bersamaan dengan...",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + とともに",
    explanation:
      "Menyatakan bahwa dua hal terjadi/berubah secara bersamaan, setara 'bersamaan dengan...'. Contoh: 年を取るとともに、体力が落ちる (bersamaan dengan bertambahnya usia, stamina menurun).",
    tips: "Bisa juga berarti 'bersama-sama dengan (seseorang)' dalam konteks lain, misalnya 家族とともに暮らす (tinggal bersama keluarga).",
    example:
      "<ruby>技術<rt>ぎじゅつ</rt></ruby>の<ruby>進歩<rt>しんぽ</rt></ruby>とともに、<ruby>生活<rt>せいかつ</rt></ruby>が<ruby>便利<rt>べんり</rt></ruby>になった。",
    trans: "Bersamaan dengan kemajuan teknologi, hidup menjadi lebih praktis.",
  },
  {
    pattern: "〜にすぎない",
    meaning: "Hanya sekadar.../Tidak lebih dari...",
    structure: "Kata Kerja/Kata Benda (bentuk biasa) + にすぎない",
    explanation:
      "Menyatakan bahwa sesuatu hanyalah sebatas itu saja, tidak lebih besar/penting dari yang disebutkan, sering meremehkan. Contoh: それはうわさにすぎない (itu hanya sekadar gosip).",
    tips: "Memberi kesan meremehkan/mengecilkan sesuatu, cocok dipakai untuk menyangkal anggapan yang berlebihan.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>はまだ<ruby>子供<rt>こども</rt></ruby>にすぎない。",
    trans: "Dia hanyalah seorang anak-anak.",
  },
  {
    pattern: "〜において",
    meaning: "Di/Pada... (formal)",
    structure: "Kata Benda + において",
    explanation:
      "Bentuk formal dari partikel 「で」 untuk menunjukkan tempat, waktu, atau bidang terjadinya sesuatu, biasa dipakai dalam pidato/tulisan resmi. Contoh: この分野において、彼は専門家だ (di bidang ini, dia adalah ahlinya).",
    tips: "Kata benda penjelas sebelum kata benda lain menjadi 「〜における」, misalnya 日本における文化 (budaya di Jepang).",
    example:
      "<ruby>会議<rt>かいぎ</rt></ruby>は<ruby>本社<rt>ほんしゃ</rt></ruby>において<ruby>行<rt>おこな</rt></ruby>われます。",
    trans: "Rapat akan diadakan di kantor pusat.",
  },
  {
    pattern: "〜げ",
    meaning: "Kelihatan.../Terlihat... (perasaan)",
    structure: "Kata Sifat-i (buang い) / Kata Sifat-na (batang) + げ",
    explanation:
      "Menyatakan kesan bahwa seseorang terlihat merasakan suatu emosi dari luar, mirip 「〜そう」 tapi lebih sastra/klasik. Contoh: 寂しげな顔 (wajah yang terlihat kesepian).",
    tips: "Sering muncul dalam karya sastra atau deskripsi puitis, jarang dipakai dalam percakapan sehari-hari biasa.",
    example:
      "<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>悲<rt>かな</rt></ruby>しげな<ruby>目<rt>め</rt></ruby>をしていた。",
    trans: "Dia memiliki mata yang terlihat sedih.",
  },
  {
    pattern: "〜おかげで",
    meaning: "Berkat ~ (alasan positif)",
    structure: "Kata Benda/Kata Kerja (bentuk kamus/lampau) + おかげで",
    explanation:
      "Menyatakan sebab yang membawa hasil positif atau menguntungkan; berterima kasih atas suatu faktor. Contoh: 先生のおかげで合格した (Berkat guru, saya lulus).",
    tips: "Kebalikannya adalah 〜せいで yang dipakai untuk hasil negatif.",
    example:
      "<ruby>先生<rt>せんせい</rt></ruby>のおかげで<ruby>合格<rt>ごうかく</rt></ruby>した。",
    trans: "Berkat guru, saya lulus.",
  },
  {
    pattern: "〜せいで",
    meaning: "Gara-gara ~ (alasan negatif)",
    structure: "Kata Benda/Kata Kerja (bentuk kamus/lampau) + せいで",
    explanation:
      "Menyatakan sebab yang membawa hasil buruk atau merugikan, sering mengandung nuansa menyalahkan. Contoh: 雨のせいで試合が中止になった (Gara-gara hujan, pertandingan dibatalkan).",
    tips: "Jangan dipakai untuk hasil positif; untuk itu gunakan 〜おかげで.",
    example:
      "<ruby>雨<rt>あめ</rt></ruby>のせいで<ruby>試合<rt>しあい</rt></ruby>が<ruby>中止<rt>ちゅうし</rt></ruby>になった。",
    trans: "Gara-gara hujan, pertandingan dibatalkan.",
  },
  {
    pattern: "〜たとたん(に)",
    meaning: "Begitu ~, tiba-tiba",
    structure: "Kata Kerja (bentuk た) + とたん(に)",
    explanation:
      "Menyatakan sesuatu terjadi tepat setelah/segera setelah suatu tindakan, biasanya sesuatu yang tak terduga. Contoh: ドアを開けたとたん、猫が飛び出した (Begitu pintu dibuka, kucing melompat keluar).",
    tips: "Peristiwa kedua biasanya di luar kendali pembicara.",
    example:
      "ドアを<ruby>開<rt>あ</rt></ruby>けたとたん、<ruby>猫<rt>ねこ</rt></ruby>が<ruby>飛<rt>と</rt></ruby>び<ruby>出<rt>だ</rt></ruby>した。",
    trans: "Begitu pintu dibuka, kucing melompat keluar.",
  },
  {
    pattern: "〜<ruby>次第<rt>しだい</rt></ruby>だ",
    meaning: "Tergantung pada ~",
    structure: "Kata Benda + 次第だ",
    explanation:
      "Menyatakan bahwa hasil sepenuhnya ditentukan oleh faktor yang disebutkan. Contoh: 成功するかどうかは努力次第だ (Berhasil atau tidak tergantung usaha).",
    tips: "Jangan bingung dengan 〜次第で(は) yang bermakna serupa namun dipakai sebagai keterangan kalimat.",
    example:
      "<ruby>成功<rt>せいこう</rt></ruby>するかどうかは<ruby>努力<rt>どりょく</rt></ruby>次第だ。",
    trans: "Berhasil atau tidak tergantung usaha.",
  },
  {
    pattern: "〜<ruby>次第<rt>しだい</rt></ruby>で",
    meaning: "Bergantung pada ~ (menentukan hasil berbeda)",
    structure: "Kata Benda + 次第で(は)",
    explanation:
      "Menyatakan bahwa hasil akan berbeda-beda tergantung pada kondisi/faktor tersebut. Contoh: 天気次第で予定が変わる (Rencana berubah tergantung cuaca).",
    tips: "Sering diikuti dengan 変わる atau 決まる.",
    example:
      "<ruby>天気<rt>てんき</rt></ruby>次第で<ruby>予定<rt>よてい</rt></ruby>が<ruby>変<rt>か</rt></ruby>わる。",
    trans: "Rencana berubah tergantung cuaca.",
  },
  {
    pattern: "〜あげく(に)",
    meaning: "Pada akhirnya (setelah usaha panjang, hasil negatif)",
    structure: "Kata Kerja (bentuk た) + あげく(に)",
    explanation:
      "Menyatakan hasil akhir dari proses panjang, biasanya hasilnya buruk atau tidak diinginkan. Contoh: 長時間悩んだあげく、諦めた (Setelah lama galau, akhirnya menyerah).",
    tips: "Nuansanya cenderung negatif; jarang dipakai untuk hasil positif.",
    example:
      "<ruby>長時間<rt>ちょうじかん</rt></ruby><ruby>悩<rt>なや</rt></ruby>んだあげく、<ruby>諦<rt>あきら</rt></ruby>めた。",
    trans: "Setelah lama galau, akhirnya menyerah.",
  },
  {
    pattern: "〜<ruby>末<rt>すえ</rt></ruby>に",
    meaning: "Setelah melalui ~ (pada akhirnya)",
    structure: "Kata Benda (の) / Kata Kerja (bentuk た) + 末に",
    explanation:
      "Menyatakan hasil akhir setelah melalui proses yang panjang atau sulit, netral atau bisa positif. Contoh: 議論の末に、結論が出た (Setelah berdiskusi panjang, kesimpulan pun keluar).",
    tips: "Lebih netral dibanding 〜あげく yang cenderung negatif.",
    example:
      "<ruby>議論<rt>ぎろん</rt></ruby>の<ruby>末<rt>すえ</rt></ruby>に、<ruby>結論<rt>けつろん</rt></ruby>が<ruby>出<rt>で</rt></ruby>た。",
    trans: "Setelah berdiskusi panjang, kesimpulan pun keluar.",
  },
  {
    pattern: "〜<ruby>一方<rt>いっぽう</rt></ruby>だ",
    meaning: "Terus-menerus ~ (satu arah perubahan)",
    structure: "Kata Kerja (bentuk kamus) + 一方だ",
    explanation:
      "Menyatakan suatu keadaan terus berubah ke satu arah tanpa henti, biasanya memburuk atau meningkat terus. Contoh: 物価は上がる一方だ (Harga barang terus naik).",
    tips: "Umumnya dipakai dengan kata kerja perubahan seperti 増える, 減る, 上がる.",
    example:
      "<ruby>物価<rt>ぶっか</rt></ruby>は<ruby>上<rt>あ</rt></ruby>がる<ruby>一方<rt>いっぽう</rt></ruby>だ。",
    trans: "Harga barang terus naik.",
  },
  {
    pattern: "〜<ruby>一方<rt>いっぽう</rt></ruby>で",
    meaning: "Di satu sisi ~, di sisi lain",
    structure: "Kalimat + 一方で",
    explanation:
      "Menyatakan dua sisi atau aspek berbeda dari satu hal secara bersamaan. Contoh: 便利な一方で、危険もある (Di satu sisi praktis, di sisi lain ada bahayanya).",
    tips: "Sering dipakai untuk membandingkan kelebihan dan kekurangan sekaligus.",
    example:
      "<ruby>便利<rt>べんり</rt></ruby>な<ruby>一方<rt>いっぽう</rt></ruby>で、<ruby>危険<rt>きけん</rt></ruby>もある。",
    trans: "Di satu sisi praktis, di sisi lain ada bahayanya.",
  },
  {
    pattern: "〜<ruby>反面<rt>はんめん</rt></ruby>",
    meaning: "Di sisi lain / Sebaliknya",
    structure: "Kata Sifat/Kata Kerja + 反面",
    explanation:
      "Mirip dengan 〜一方で, menunjukkan dua sisi berlawanan dari suatu hal. Contoh: この仕事は大変な反面、やりがいがある (Pekerjaan ini berat, tapi di sisi lain memberi kepuasan).",
    tips: "Lebih formal dan sering dipakai dalam tulisan.",
    example:
      "この<ruby>仕事<rt>しごと</rt></ruby>は<ruby>大変<rt>たいへん</rt></ruby>な<ruby>反面<rt>はんめん</rt></ruby>、やりがいがある。",
    trans: "Pekerjaan ini berat, tapi di sisi lain memberi kepuasan.",
  },
  {
    pattern: "〜おそれがある",
    meaning: "Ada kemungkinan/kekhawatiran ~ (hal buruk)",
    structure: "Kata Kerja (bentuk kamus)/Kata Benda (の) + おそれがある",
    explanation:
      "Menyatakan kekhawatiran bahwa sesuatu yang tidak diinginkan mungkin terjadi. Sering dipakai dalam berita/peringatan resmi. Contoh: 台風が接近するおそれがある (Ada kemungkinan topan mendekat).",
    tips: "Bersifat formal, umum dijumpai di ramalan cuaca dan pengumuman resmi.",
    example:
      "<ruby>台風<rt>たいふう</rt></ruby>が<ruby>接近<rt>せっきん</rt></ruby>するおそれがある。",
    trans: "Ada kemungkinan topan mendekat.",
  },
  {
    pattern: "〜かねない",
    meaning: "Bisa jadi ~ (kemungkinan hal buruk)",
    structure: "Kata Kerja (bentuk ます) + かねない",
    explanation:
      "Menyatakan kemungkinan terjadinya hal negatif/berbahaya. Contoh: 無理をすると病気になりかねない (Kalau memaksakan diri, bisa jadi sakit).",
    tips: "Selalu untuk kemungkinan buruk, tidak dipakai untuk hal baik.",
    example:
      "<ruby>無理<rt>むり</rt></ruby>をすると<ruby>病気<rt>びょうき</rt></ruby>になりかねない。",
    trans: "Kalau memaksakan diri, bisa jadi sakit.",
  },
  {
    pattern: "〜かねる",
    meaning: "Sulit untuk ~ / Tidak bisa ~",
    structure: "Kata Kerja (bentuk ます) + かねる",
    explanation:
      "Menyatakan kesulitan melakukan sesuatu karena alasan tertentu, sering dipakai secara sopan untuk menolak. Contoh: その提案には賛成しかねます (Saya sulit menyetujui usulan itu).",
    tips: "Ungkapan sopan dan formal, sering di dunia bisnis.",
    example:
      "その<ruby>提案<rt>ていあん</rt></ruby>には<ruby>賛成<rt>さんせい</rt></ruby>しかねます。",
    trans: "Saya sulit menyetujui usulan itu.",
  },
  {
    pattern: "〜がたい",
    meaning: "Sulit untuk ~ (secara emosional/mental)",
    structure: "Kata Kerja (bentuk ます) + がたい",
    explanation:
      "Menyatakan sesuatu yang secara emosional atau logis sulit dilakukan/diterima. Contoh: 彼の話は信じがたい (Ceritanya sulit dipercaya).",
    tips: "Sering dipakai dengan kata kerja seperti 信じる, 理解する, 忘れる.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>は<ruby>信<rt>しん</rt></ruby>じがたい。",
    trans: "Ceritanya sulit dipercaya.",
  },
  {
    pattern: "〜<ruby>得<rt>う</rt></ruby>る",
    meaning: "Bisa / Mungkin ~",
    structure: "Kata Kerja (bentuk ます) + 得る",
    explanation:
      "Menyatakan kemungkinan sesuatu bisa terjadi secara logis. Contoh: それは十分あり得る話だ (Itu cerita yang sangat mungkin terjadi).",
    tips: "Dibaca 'うる' dalam bentuk kamus, tapi 'える' saat dikonjugasikan seperti 得ます.",
    example:
      "それは<ruby>十分<rt>じゅうぶん</rt></ruby>あり<ruby>得<rt>う</rt></ruby>る<ruby>話<rt>はなし</rt></ruby>だ。",
    trans: "Itu cerita yang sangat mungkin terjadi.",
  },
  {
    pattern: "〜<ruby>得<rt>え</rt></ruby>ない",
    meaning: "Tidak mungkin ~",
    structure: "Kata Kerja (bentuk ます) + 得ない",
    explanation:
      "Menyatakan bahwa sesuatu secara logis tidak mungkin terjadi. Contoh: そんなことはあり得ない (Hal seperti itu tidak mungkin terjadi).",
    tips: "Selalu dibaca 'えない', berbeda dari bentuk positifnya yang dibaca 'うる'.",
    example: "そんなことはあり<ruby>得<rt>え</rt></ruby>ない。",
    trans: "Hal seperti itu tidak mungkin terjadi.",
  },
  {
    pattern: "〜ざるを<ruby>得<rt>え</rt></ruby>ない",
    meaning: "Terpaksa harus ~",
    structure: "Kata Kerja (bentuk nai, tanpa ない) + ざるを得ない",
    explanation:
      "Menyatakan bahwa pembicara terpaksa melakukan sesuatu karena keadaan, meski tidak menginginkannya. Contoh: 状況を考えると、辞めざるを得ない (Melihat situasinya, terpaksa harus berhenti).",
    tips: "Kata kerja する berubah menjadi せざるを得ない (bukan しざるを得ない).",
    example:
      "<ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>考<rt>かんが</rt></ruby>えると、<ruby>辞<rt>や</rt></ruby>めざるを<ruby>得<rt>え</rt></ruby>ない。",
    trans: "Melihat situasinya, terpaksa harus berhenti.",
  },
  {
    pattern: "〜てしょうがない",
    meaning: "Sangat ~ (tak tertahankan)",
    structure: "Kata Sifat/Kata Kerja (bentuk て) + しょうがない",
    explanation:
      "Menyatakan perasaan atau kondisi yang sangat kuat hingga tak tertahankan. Contoh: 眠くてしょうがない (Sangat mengantuk sekali).",
    tips: "Sinonim dengan 〜てたまらない dan 〜てならない.",
    example: "<ruby>眠<rt>ねむ</rt></ruby>くてしょうがない。",
    trans: "Sangat mengantuk sekali.",
  },
  {
    pattern: "〜てたまらない",
    meaning: "Tak tertahankan / Sangat ~",
    structure: "Kata Sifat/Kata Kerja (bentuk て) + たまらない",
    explanation:
      "Menyatakan perasaan fisik atau emosional yang sangat kuat, tak tertahankan. Contoh: のどが渇いてたまらない (Sangat haus sekali).",
    tips: "Dipakai untuk perasaan/sensasi yang dialami langsung oleh pembicara.",
    example: "のどが<ruby>渇<rt>かわ</rt></ruby>いてたまらない。",
    trans: "Sangat haus sekali.",
  },
  {
    pattern: "〜てならない",
    meaning: "Tidak bisa tidak ~ / Sangat ~",
    structure: "Kata Sifat/Kata Kerja (bentuk て) + ならない",
    explanation:
      "Menyatakan perasaan yang muncul secara alami dan tidak bisa dikendalikan. Contoh: 将来が心配でならない (Sangat khawatir tentang masa depan).",
    tips: "Lebih sering dipakai dengan kata sifat perasaan seperti 心配, 気になる.",
    example:
      "<ruby>将来<rt>しょうらい</rt></ruby>が<ruby>心配<rt>しんぱい</rt></ruby>でならない。",
    trans: "Sangat khawatir tentang masa depan.",
  },
  {
    pattern: "〜ものだ",
    meaning: "Memang seharusnya ~ / Biasanya ~",
    structure: "Kata Kerja (bentuk kamus)/Kata Sifat + ものだ",
    explanation:
      "Menyatakan kebenaran umum, norma sosial, atau kenangan kebiasaan di masa lalu. Contoh: 人は誰でも失敗するものだ (Setiap orang pasti pernah gagal).",
    tips: "Bisa juga menyatakan kekaguman/kejutan: よくやったものだ (Hebat sekali kamu bisa melakukannya).",
    example:
      "<ruby>人<rt>ひと</rt></ruby>は<ruby>誰<rt>だれ</rt></ruby>でも<ruby>失敗<rt>しっぱい</rt></ruby>するものだ。",
    trans: "Setiap orang pasti pernah gagal.",
  },
  {
    pattern: "〜ものだから",
    meaning: "Karena ~ (alasan, agak membela diri)",
    structure: "Kata Kerja/Kata Sifat (bentuk biasa) + ものだから",
    explanation:
      "Menyatakan alasan dengan nuansa membela diri atau menjelaskan situasi tak terduga. Contoh: 急に雨が降ってきたものだから、濡れてしまった (Karena tiba-tiba hujan turun, saya jadi basah).",
    tips: "Sering dipakai dalam percakapan santai sebagai alasan/pembelaan.",
    example:
      "<ruby>急<rt>きゅう</rt></ruby>に<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>ってきたものだから、<ruby>濡<rt>ぬ</rt></ruby>れてしまった。",
    trans: "Karena tiba-tiba hujan turun, saya jadi basah.",
  },
  {
    pattern: "〜ものの",
    meaning: "Meskipun ~ (tapi kenyataannya)",
    structure: "Kata Kerja/Kata Sifat (bentuk biasa) + ものの",
    explanation:
      "Menyatakan pertentangan antara harapan/rencana dan kenyataan. Contoh: 約束したものの、行けなかった (Meski sudah janji, tapi tidak bisa pergi).",
    tips: "Mirip dengan 〜けれども namun lebih formal dan sering dipakai dalam tulisan.",
    example:
      "<ruby>約束<rt>やくそく</rt></ruby>したものの、<ruby>行<rt>い</rt></ruby>けなかった。",
    trans: "Meski sudah janji, tapi tidak bisa pergi.",
  },
  {
    pattern: "〜わりに",
    meaning: "Padahal ~ (tidak sesuai ekspektasi)",
    structure: "Kata Kerja/Kata Sifat (bentuk biasa)/Kata Benda (の) + わりに",
    explanation:
      "Menyatakan hasil yang tidak sesuai dengan yang diharapkan berdasarkan suatu kondisi. Contoh: 値段が高いわりに、味はいまいちだ (Padahal harganya mahal, rasanya biasa saja).",
    tips: "Menekankan ketidaksesuaian, sering dipakai dalam evaluasi.",
    example:
      "<ruby>値段<rt>ねだん</rt></ruby>が<ruby>高<rt>たか</rt></ruby>いわりに、<ruby>味<rt>あじ</rt></ruby>はいまいちだ。",
    trans: "Padahal harganya mahal, rasanya biasa saja.",
  },
  {
    pattern: "〜くせに",
    meaning: "Padahal ~ (nada mencela/mengejek)",
    structure: "Kata Kerja/Kata Sifat (bentuk biasa)/Kata Benda (の) + くせに",
    explanation:
      "Menyatakan pertentangan dengan nada negatif, sering untuk mengkritik atau mengejek. Contoh: 下手なくせに、偉そうに言う (Padahal tidak jago, tapi bicaranya sombong).",
    tips: "Hati-hati, nadanya kasar dan bisa menyinggung, hindari dipakai formal.",
    example:
      "<ruby>下手<rt>へた</rt></ruby>なくせに、<ruby>偉<rt>えら</rt></ruby>そうに<ruby>言<rt>い</rt></ruby>う。",
    trans: "Padahal tidak jago, tapi bicaranya sombong.",
  },
  {
    pattern: "〜にもかかわらず",
    meaning: "Meskipun ~ / Walaupun ~",
    structure:
      "Kata Kerja/Kata Sifat (bentuk biasa)/Kata Benda + にもかかわらず",
    explanation:
      "Menyatakan pertentangan yang kuat dan formal antara kondisi dan hasil. Contoh: 雨にもかかわらず、試合は行われた (Meskipun hujan, pertandingan tetap dilaksanakan).",
    tips: "Lebih formal dibanding 〜のに, sering dipakai di tulisan resmi.",
    example:
      "<ruby>雨<rt>あめ</rt></ruby>にもかかわらず、<ruby>試合<rt>しあい</rt></ruby>は<ruby>行<rt>おこな</rt></ruby>われた。",
    trans: "Meskipun hujan, pertandingan tetap dilaksanakan.",
  },
  {
    pattern: "〜としても",
    meaning: "Sekalipun ~ / Andaikan pun ~",
    structure: "Kata Kerja/Kata Sifat (bentuk biasa) + としても",
    explanation:
      "Menyatakan bahwa walaupun suatu andaian terjadi, hasilnya tetap tidak berubah. Contoh: 頑張ったとしても、間に合わないだろう (Sekalipun berusaha keras, tetap tidak akan sempat).",
    tips: "Menekankan hasil tidak akan berubah meski kondisi hipotesis terpenuhi.",
    example:
      "<ruby>頑張<rt>がんば</rt></ruby>ったとしても、<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わないだろう。",
    trans: "Sekalipun berusaha keras, tetap tidak akan sempat.",
  },
  {
    pattern: "〜たところで",
    meaning: "Meskipun ~ (tetap sia-sia)",
    structure: "Kata Kerja (bentuk た) + ところで",
    explanation:
      "Menyatakan bahwa suatu tindakan tidak akan berguna atau tidak mengubah hasil apa pun. Contoh: 今から急いだところで、間に合わない (Meski buru-buru sekarang pun, tetap tidak akan sempat).",
    tips: "Selalu diikuti hasil negatif/sia-sia di klausa berikutnya.",
    example:
      "<ruby>今<rt>いま</rt></ruby>から<ruby>急<rt>いそ</rt></ruby>いだところで、<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わない。",
    trans: "Meski buru-buru sekarang pun, tetap tidak akan sempat.",
  },
  {
    pattern: "〜てからでないと",
    meaning: "Kalau tidak setelah ~ (dulu)",
    structure: "Kata Kerja (bentuk て) + からでないと",
    explanation:
      "Menyatakan bahwa suatu hal harus dilakukan terlebih dahulu sebelum hal lain bisa dilakukan. Contoh: 予約してからでないと、入れません (Kalau belum reservasi dulu, tidak bisa masuk).",
    tips: "Sering diikuti bentuk negatif di kalimat berikutnya.",
    example:
      "<ruby>予約<rt>よやく</rt></ruby>してからでないと、<ruby>入<rt>はい</rt></ruby>れません。",
    trans: "Kalau belum reservasi dulu, tidak bisa masuk.",
  },
  {
    pattern: "〜てからというもの",
    meaning: "Sejak ~ (perubahan besar terjadi)",
    structure: "Kata Kerja (bentuk て) + からというもの",
    explanation:
      "Menyatakan bahwa sejak suatu peristiwa terjadi, ada perubahan besar dan berkelanjutan. Contoh: 結婚してからというもの、生活が変わった (Sejak menikah, hidup saya berubah total).",
    tips: "Menekankan perubahan yang berlangsung terus-menerus sejak titik waktu tersebut.",
    example:
      "<ruby>結婚<rt>けっこん</rt></ruby>してからというもの、<ruby>生活<rt>せいかつ</rt></ruby>が<ruby>変<rt>か</rt></ruby>わった。",
    trans: "Sejak menikah, hidup saya berubah total.",
  },
  {
    pattern: "〜<ruby>上<rt>うえ</rt></ruby>で",
    meaning: "Setelah ~ (baru kemudian)",
    structure: "Kata Kerja (bentuk た)/Kata Benda (の) + 上で",
    explanation:
      "Menyatakan bahwa suatu tindakan dilakukan setelah tindakan lain selesai, dengan urutan yang penting. Contoh: よく確認した上で、契約してください (Setelah memastikan dengan baik, silakan tanda tangan kontrak).",
    tips: "Berbeda dengan 〜上に yang berarti 'selain itu' (menambahkan informasi).",
    example:
      "よく<ruby>確認<rt>かくにん</rt></ruby>した<ruby>上<rt>うえ</rt></ruby>で、<ruby>契約<rt>けいやく</rt></ruby>してください。",
    trans: "Setelah memastikan dengan baik, silakan tanda tangan kontrak.",
  },
  {
    pattern: "〜<ruby>上<rt>うえ</rt></ruby>に",
    meaning: "Selain itu / Ditambah lagi ~",
    structure: "Kata Kerja/Kata Sifat (bentuk biasa) + 上に",
    explanation:
      "Menyatakan tambahan informasi yang memperkuat kondisi sebelumnya, baik positif maupun negatif. Contoh: このレストランは安い上に、美味しい (Restoran ini murah, ditambah lagi enak).",
    tips: "Kedua hal yang disebutkan biasanya searah (sama-sama positif atau sama-sama negatif).",
    example:
      "このレストランは<ruby>安<rt>やす</rt></ruby>い<ruby>上<rt>うえ</rt></ruby>に、<ruby>美味<rt>おい</rt></ruby>しい。",
    trans: "Restoran ini murah, ditambah lagi enak.",
  },
  {
    pattern: "〜<ruby>上<rt>うえ</rt></ruby>は",
    meaning: "Karena sudah ~ (maka harus)",
    structure: "Kata Kerja (bentuk kamus/た) + 上は",
    explanation:
      "Menyatakan bahwa karena suatu keadaan sudah terjadi/diputuskan, maka konsekuensi tertentu harus dijalankan. Contoh: 引き受けた上は、最後までやる (Karena sudah menerima, saya akan lakukan sampai akhir).",
    tips: "Bernuansa formal dan tegas, mirip dengan からには.",
    example:
      "<ruby>引<rt>ひ</rt></ruby>き<ruby>受<rt>う</rt></ruby>けた<ruby>上<rt>うえ</rt></ruby>は、<ruby>最後<rt>さいご</rt></ruby>までやる。",
    trans: "Karena sudah menerima, saya akan lakukan sampai akhir.",
  },
  {
    pattern: "〜あまり",
    meaning: "Karena terlalu ~ (akibat berlebihan)",
    structure: "Kata Kerja (bentuk kamus/た)/Kata Benda (の) + あまり",
    explanation:
      "Menyatakan bahwa tingkat suatu perasaan/keadaan yang berlebihan menyebabkan suatu akibat. Contoh: 心配のあまり、眠れなかった (Karena terlalu khawatir, tidak bisa tidur).",
    tips: "Akibatnya sering hal yang tidak diinginkan atau di luar kendali.",
    example:
      "<ruby>心配<rt>しんぱい</rt></ruby>のあまり、<ruby>眠<rt>ねむ</rt></ruby>れなかった。",
    trans: "Karena terlalu khawatir, tidak bisa tidur.",
  },
  {
    pattern: "〜<ruby>以上<rt>いじょう</rt></ruby>は",
    meaning: "Karena sudah ~ (maka seharusnya)",
    structure: "Kata Kerja (bentuk biasa) + 以上は",
    explanation:
      "Menyatakan bahwa karena suatu kondisi sudah pasti/terjadi, ada kewajiban atau konsekuensi logis yang mengikuti. Contoh: 約束した以上は、守らなければならない (Karena sudah berjanji, harus ditepati).",
    tips: "Mirip dengan 〜からには, sering diikuti kalimat berisi kewajiban.",
    example:
      "<ruby>約束<rt>やくそく</rt></ruby>した<ruby>以上<rt>いじょう</rt></ruby>は、<ruby>守<rt>まも</rt></ruby>らなければならない。",
    trans: "Karena sudah berjanji, harus ditepati.",
  },
  {
    pattern: "〜<ruby>限<rt>かぎ</rt></ruby>り",
    meaning: "Selama ~ (kondisi tetap berlaku)",
    structure: "Kata Kerja (bentuk kamus/ない)/Kata Sifat + 限り",
    explanation:
      "Menyatakan bahwa selama suatu kondisi berlangsung, hal lain akan tetap berlaku. Contoh: 生きている限り、頑張り続ける (Selama masih hidup, saya akan terus berusaha).",
    tips: "Menekankan batas waktu atau syarat berlakunya suatu keadaan.",
    example:
      "<ruby>生<rt>い</rt></ruby>きている<ruby>限<rt>かぎ</rt></ruby>り、<ruby>頑張<rt>がんば</rt></ruby>り<ruby>続<rt>つづ</rt></ruby>ける。",
    trans: "Selama masih hidup, saya akan terus berusaha.",
  },
  {
    pattern: "〜<ruby>限<rt>かぎ</rt></ruby>りでは",
    meaning: "Sejauh yang ~ (pengetahuan/informasi terbatas)",
    structure: "Kata Kerja (bentuk biasa) + 限りでは",
    explanation:
      "Menyatakan batasan pengetahuan atau informasi pembicara saat menyampaikan sesuatu. Contoh: 私が知っている限りでは、彼は正直な人だ (Sejauh yang saya tahu, dia orang yang jujur).",
    tips: "Sering dipakai dengan 見る, 聞く, 調べる untuk menunjukkan sumber informasi terbatas.",
    example:
      "<ruby>私<rt>わたし</rt></ruby>が<ruby>知<rt>し</rt></ruby>っている<ruby>限<rt>かぎ</rt></ruby>りでは、<ruby>彼<rt>かれ</rt></ruby>は<ruby>正直<rt>しょうじき</rt></ruby>な<ruby>人<rt>ひと</rt></ruby>だ。",
    trans: "Sejauh yang saya tahu, dia orang yang jujur.",
  },
  {
    pattern: "〜ことなく",
    meaning: "Tanpa ~",
    structure: "Kata Kerja (bentuk kamus) + ことなく",
    explanation:
      "Menyatakan suatu tindakan dilakukan tanpa melalui hal lain yang disebutkan. Contoh: 休むことなく、働き続けた (Tanpa istirahat, terus bekerja).",
    tips: "Bentuk formal dari 〜ないで, sering dipakai dalam tulisan.",
    example:
      "<ruby>休<rt>やす</rt></ruby>むことなく、<ruby>働<rt>はたら</rt></ruby>き<ruby>続<rt>つづ</rt></ruby>けた。",
    trans: "Tanpa istirahat, terus bekerja.",
  },
  {
    pattern: "〜ことに",
    meaning: "Sungguh ~ (mengungkapkan emosi di awal kalimat)",
    structure: "Kata Sifat/Kata Kerja (bentuk た) + ことに",
    explanation:
      "Menyatakan reaksi emosional pembicara sebelum menjelaskan fakta yang menyebabkannya. Contoh: 驚いたことに、彼は一位になった (Yang mengejutkan, dia jadi juara satu).",
    tips: "Selalu diletakkan di awal kalimat, diikuti fakta yang menimbulkan emosi tersebut.",
    example:
      "<ruby>驚<rt>おどろ</rt></ruby>いたことに、<ruby>彼<rt>かれ</rt></ruby>は<ruby>一位<rt>いちい</rt></ruby>になった。",
    trans: "Yang mengejutkan, dia jadi juara satu.",
  },
  {
    pattern: "〜ことから",
    meaning: "Karena / Dari fakta bahwa ~",
    structure: "Kalimat (bentuk biasa) + ことから",
    explanation:
      "Menyatakan alasan atau asal-usul suatu nama/kesimpulan berdasarkan fakta tertentu. Contoh: 形が似ていることから、この名前がついた (Karena bentuknya mirip, nama ini diberikan).",
    tips: "Sering dipakai untuk menjelaskan asal-usul nama atau sebutan.",
    example:
      "<ruby>形<rt>かたち</rt></ruby>が<ruby>似<rt>に</rt></ruby>ていることから、この<ruby>名前<rt>なまえ</rt></ruby>がついた。",
    trans: "Karena bentuknya mirip, nama ini diberikan.",
  },
  {
    pattern: "〜ことだから",
    meaning: "Karena memang (khas) ~",
    structure: "Kata Benda (の) + ことだから",
    explanation:
      "Menyatakan perkiraan berdasarkan sifat/kebiasaan seseorang yang sudah diketahui. Contoh: 彼のことだから、また遅刻するだろう (Karena memang dia, pasti terlambat lagi).",
    tips: "Selalu merujuk pada karakter/kebiasaan seseorang yang sudah dikenal pembicara.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>のことだから、また<ruby>遅刻<rt>ちこく</rt></ruby>するだろう。",
    trans: "Karena memang dia, pasti terlambat lagi.",
  },
  {
    pattern: "〜ことはない",
    meaning: "Tidak perlu ~",
    structure: "Kata Kerja (bentuk kamus) + ことはない",
    explanation:
      "Menyatakan bahwa tidak ada keharusan atau kebutuhan untuk melakukan sesuatu, sering untuk menenangkan lawan bicara. Contoh: そんなに心配することはない (Tidak perlu khawatir sebegitunya).",
    tips: "Sering dipakai untuk memberi semangat atau menenangkan orang lain.",
    example: "そんなに<ruby>心配<rt>しんぱい</rt></ruby>することはない。",
    trans: "Tidak perlu khawatir sebegitunya.",
  },
  {
    pattern: "〜<ruby>抜<rt>ぬ</rt></ruby>きで",
    meaning: "Tanpa ~ (mengecualikan sesuatu)",
    structure: "Kata Benda + 抜きで",
    explanation:
      "Menyatakan bahwa sesuatu dilakukan tanpa menyertakan hal/orang tertentu. Contoh: 冗談抜きで話そう (Mari bicara serius, tanpa bercanda).",
    tips: "Sering dipakai dalam ungkapan tetap seperti 冗談抜きで.",
    example:
      "<ruby>冗談<rt>じょうだん</rt></ruby>抜きで<ruby>話<rt>はな</rt></ruby>そう。",
    trans: "Mari bicara serius, tanpa bercanda.",
  },
  {
    pattern: "〜っぱなし",
    meaning: "Dibiarkan begitu saja ~ (tanpa diurus)",
    structure: "Kata Kerja (bentuk ます) + っぱなし",
    explanation:
      "Menyatakan sesuatu dibiarkan dalam kondisi tertentu tanpa diselesaikan/diurus, sering bernuansa negatif. Contoh: 電気をつけっぱなしにする (Membiarkan lampu menyala terus).",
    tips: "Menekankan kelalaian atau kebiasaan buruk membiarkan sesuatu.",
    example: "<ruby>電気<rt>でんき</rt></ruby>をつけっぱなしにする。",
    trans: "Membiarkan lampu menyala terus.",
  },
  {
    pattern: "〜つつある",
    meaning: "Sedang berlangsung ~ (perubahan bertahap)",
    structure: "Kata Kerja (bentuk ます) + つつある",
    explanation:
      "Menyatakan suatu proses perubahan yang sedang berlangsung secara bertahap. Contoh: 状況は改善しつつある (Situasinya sedang membaik secara bertahap).",
    tips: "Bernuansa formal, sering dipakai dalam berita atau laporan.",
    example:
      "<ruby>状況<rt>じょうきょう</rt></ruby>は<ruby>改善<rt>かいぜん</rt></ruby>しつつある。",
    trans: "Situasinya sedang membaik secara bertahap.",
  },
  {
    pattern: "〜つつも",
    meaning: "Meskipun sambil ~ (kontradiksi)",
    structure: "Kata Kerja (bentuk ます) + つつも",
    explanation:
      "Menyatakan bahwa meski melakukan/menyadari sesuatu, tindakan yang bertentangan tetap dilakukan. Contoh: 悪いと知りつつも、やめられない (Meski tahu itu buruk, tetap tidak bisa berhenti).",
    tips: "Mirip dengan 〜ながらも, menekankan kontradiksi batin.",
    example:
      "<ruby>悪<rt>わる</rt></ruby>いと<ruby>知<rt>し</rt></ruby>りつつも、やめられない。",
    trans: "Meski tahu itu buruk, tetap tidak bisa berhenti.",
  },
  {
    pattern: "〜に<ruby>沿<rt>そ</rt></ruby>って",
    meaning: "Sesuai dengan / Mengikuti ~",
    structure: "Kata Benda + に沿って",
    explanation:
      "Menyatakan bahwa sesuatu dilakukan sesuai dengan pedoman, rencana, atau garis tertentu. Contoh: 計画に沿って進める (Melanjutkan sesuai dengan rencana).",
    tips: "Juga bisa dipakai secara harfiah, misalnya 川に沿って歩く (berjalan menyusuri sungai).",
    example:
      "<ruby>計画<rt>けいかく</rt></ruby>に<ruby>沿<rt>そ</rt></ruby>って<ruby>進<rt>すす</rt></ruby>める。",
    trans: "Melanjutkan sesuai dengan rencana.",
  },
  {
    pattern: "〜にかけて",
    meaning: "Sekitar / Sampai kira-kira ~",
    structure: "Kata Benda (waktu/tempat) + にかけて",
    explanation:
      "Menyatakan rentang waktu atau tempat yang tidak terlalu pasti batasnya. Contoh: 春から夏にかけて花が咲く (Bunga mekar dari musim semi hingga musim panas).",
    tips: "Berbeda dengan 〜から〜まで yang lebih pasti batas awal-akhirnya.",
    example:
      "<ruby>春<rt>はる</rt></ruby>から<ruby>夏<rt>なつ</rt></ruby>にかけて<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>く。",
    trans: "Bunga mekar dari musim semi hingga musim panas.",
  },
  {
    pattern: "〜にわたって",
    meaning: "Selama rentang ~ (luas)",
    structure: "Kata Benda (durasi/cakupan) + にわたって",
    explanation:
      "Menyatakan bahwa suatu hal berlangsung dalam rentang waktu atau cakupan yang luas. Contoh: 3年にわたって工事が続いた (Konstruksi berlangsung selama 3 tahun).",
    tips: "Menekankan durasi/cakupan yang panjang dan berkelanjutan.",
    example:
      "3<ruby>年<rt>ねん</rt></ruby>にわたって<ruby>工事<rt>こうじ</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>いた。",
    trans: "Konstruksi berlangsung selama 3 tahun.",
  },
  {
    pattern: "〜に<ruby>対<rt>たい</rt></ruby>して",
    meaning: "Terhadap ~",
    structure: "Kata Benda + に対して",
    explanation:
      "Menyatakan objek atau sasaran dari suatu sikap, tindakan, atau perasaan. Contoh: 質問に対して丁寧に答える (Menjawab pertanyaan dengan sopan).",
    tips: "Sering dipakai untuk menunjukkan arah suatu sikap/reaksi terhadap sesuatu.",
    example:
      "<ruby>質問<rt>しつもん</rt></ruby>に<ruby>対<rt>たい</rt></ruby>して<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>答<rt>こた</rt></ruby>える。",
    trans: "Menjawab pertanyaan dengan sopan.",
  },
  {
    pattern: "〜に<ruby>反<rt>はん</rt></ruby>して",
    meaning: "Berlawanan dengan ~",
    structure: "Kata Benda + に反して",
    explanation:
      "Menyatakan bahwa hasil/kenyataan berlawanan dengan harapan atau prediksi. Contoh: 予想に反して、試合に負けた (Berlawanan dengan prediksi, kalah dalam pertandingan).",
    tips: "Sering dipakai dengan kata seperti 予想, 期待, 規則.",
    example:
      "<ruby>予想<rt>よそう</rt></ruby>に<ruby>反<rt>はん</rt></ruby>して、<ruby>試合<rt>しあい</rt></ruby>に<ruby>負<rt>ま</rt></ruby>けた。",
    trans: "Berlawanan dengan prediksi, kalah dalam pertandingan.",
  },
  {
    pattern: "〜につき",
    meaning: "Karena ~ / Sehubungan dengan ~",
    structure: "Kata Benda + につき",
    explanation:
      "Menyatakan alasan secara formal, sering dipakai dalam pengumuman resmi atau tanda peringatan. Contoh: 台風接近につき、休校とする (Karena topan mendekat, sekolah diliburkan).",
    tips: "Bahasa formal/tertulis, jarang dipakai dalam percakapan santai.",
    example:
      "<ruby>台風接近<rt>たいふうせっきん</rt></ruby>につき、<ruby>休校<rt>きゅうこう</rt></ruby>とする。",
    trans: "Karena topan mendekat, sekolah diliburkan.",
  },
  {
    pattern: "〜にしては",
    meaning: "Untuk ukuran ~ (tidak sesuai)",
    structure: "Kata Benda/Kata Kerja (bentuk kamus) + にしては",
    explanation:
      "Menyatakan bahwa sesuatu tidak sesuai dengan standar yang diharapkan dari suatu kategori. Contoh: 子供にしては、よく知っている (Untuk ukuran anak-anak, dia tahu banyak).",
    tips: "Menekankan kesenjangan antara ekspektasi dari kategori dengan kenyataan.",
    example:
      "<ruby>子供<rt>こども</rt></ruby>にしては、よく<ruby>知<rt>し</rt></ruby>っている。",
    trans: "Untuk ukuran anak-anak, dia tahu banyak.",
  },
  {
    pattern: "〜にしても",
    meaning: "Sekalipun ~ / Meskipun dianggap ~",
    structure: "Kata Benda/Kata Kerja (bentuk biasa) + にしても",
    explanation:
      "Menyatakan bahwa meski suatu kondisi diterima/dianggap benar, tetap ada hal lain yang perlu diperhatikan. Contoh: 忙しいにしても、連絡ぐらいできるはずだ (Sekalipun sibuk, seharusnya bisa menghubungi).",
    tips: "Mirip dengan 〜としても, sering dipakai untuk memberi kritik ringan.",
    example:
      "<ruby>忙<rt>いそが</rt></ruby>しいにしても、<ruby>連絡<rt>れんらく</rt></ruby>ぐらいできるはずだ。",
    trans: "Sekalipun sibuk, seharusnya bisa menghubungi.",
  },
  {
    pattern: "〜にしろ",
    meaning: "Baik ~ maupun (sama saja)",
    structure: "Kata Benda/Kata Kerja (bentuk biasa) + にしろ〜にしろ",
    explanation:
      "Menyatakan bahwa apa pun pilihannya di antara beberapa opsi, hasil/kesimpulannya tetap sama. Contoh: 行くにしろ行かないにしろ、連絡してください (Baik pergi maupun tidak, tolong kabari saya).",
    tips: "Sering dipakai berpasangan untuk membandingkan dua opsi yang sama-sama berlaku.",
    example:
      "<ruby>行<rt>い</rt></ruby>くにしろ<ruby>行<rt>い</rt></ruby>かないにしろ、<ruby>連絡<rt>れんらく</rt></ruby>してください。",
    trans: "Baik pergi maupun tidak, tolong kabari saya.",
  },
  {
    pattern: "〜にせよ",
    meaning: "Meskipun ~ / Sekalipun ~ (formal)",
    structure: "Kata Benda/Kata Kerja (bentuk biasa) + にせよ",
    explanation:
      "Sinonim formal dari 〜にしろ, menyatakan bahwa apa pun kondisinya, kesimpulan tetap sama. Contoh: いずれにせよ、決定は変わらない (Bagaimanapun juga, keputusannya tidak berubah).",
    tips: "Lebih formal dan sering dipakai dalam tulisan resmi dibanding にしろ.",
    example:
      "いずれにせよ、<ruby>決定<rt>けってい</rt></ruby>は<ruby>変<rt>か</rt></ruby>わらない。",
    trans: "Bagaimanapun juga, keputusannya tidak berubah.",
  },
  {
    pattern: "〜にほかならない",
    meaning: "Tidak lain adalah ~ / Justru itulah ~",
    structure: "Kata Benda + にほかならない",
    explanation:
      "Menyatakan penegasan kuat bahwa sesuatu memang benar-benar merupakan hal yang disebutkan, tidak ada penjelasan lain. Contoh: これは努力の結果にほかならない (Ini tidak lain adalah hasil dari kerja keras).",
    tips: "Ungkapan formal yang menekankan kepastian dan keyakinan pembicara.",
    example:
      "これは<ruby>努力<rt>どりょく</rt></ruby>の<ruby>結果<rt>けっか</rt></ruby>にほかならない。",
    trans: "Ini tidak lain adalah hasil dari kerja keras.",
  },
  {
    pattern: "〜に<ruby>相違<rt>そうい</rt></ruby>ない",
    meaning: "Pasti ~ (yakin sekali)",
    structure: "Kata Benda/Kata Kerja (bentuk biasa) + に相違ない",
    explanation:
      "Menyatakan keyakinan yang sangat kuat, mirip dengan 〜に違いない tetapi lebih formal. Contoh: これは彼の仕業に相違ない (Ini pasti ulah dia).",
    tips: "Sering dipakai dalam tulisan formal seperti laporan atau berita.",
    example:
      "これは<ruby>彼<rt>かれ</rt></ruby>の<ruby>仕業<rt>しわざ</rt></ruby>に<ruby>相違<rt>そうい</rt></ruby>ない。",
    trans: "Ini pasti ulah dia.",
  },
  {
    pattern: "〜に<ruby>越<rt>こ</rt></ruby>したことはない",
    meaning: "Lebih baik ~ (sebaik-baiknya pilihan)",
    structure: "Kata Kerja (bentuk kamus)/Kata Sifat + に越したことはない",
    explanation:
      "Menyatakan bahwa suatu pilihan adalah yang terbaik meski bukan satu-satunya opsi. Contoh: お金は多いに越したことはない (Uang, lebih banyak lebih baik).",
    tips: "Menekankan bahwa opsi tersebut adalah yang ideal, walau bukan keharusan mutlak.",
    example:
      "お<ruby>金<rt>かね</rt></ruby>は<ruby>多<rt>おお</rt></ruby>いに<ruby>越<rt>こ</rt></ruby>したことはない。",
    trans: "Uang, lebih banyak lebih baik.",
  },
  {
    pattern: "〜まみれ",
    meaning: "Berlumuran ~ / Penuh dengan ~ (kotoran)",
    structure: "Kata Benda + まみれ",
    explanation:
      "Menyatakan sesuatu tertutup atau berlumuran sesuatu yang kotor/tidak menyenangkan. Contoh: 泥まみれになって遊んだ (Bermain sampai berlumuran lumpur).",
    tips: "Selalu untuk hal-hal kotor seperti 泥, 汗, 血 — tidak untuk hal bersih.",
    example:
      "<ruby>泥<rt>どろ</rt></ruby>まみれになって<ruby>遊<rt>あそ</rt></ruby>んだ。",
    trans: "Bermain sampai berlumuran lumpur.",
  },
  {
    pattern: "〜だらけ",
    meaning: "Penuh dengan ~ (banyak sekali)",
    structure: "Kata Benda + だらけ",
    explanation:
      "Menyatakan bahwa sesuatu dipenuhi oleh hal yang disebutkan dalam jumlah banyak, biasanya bernuansa negatif. Contoh: 部屋はゴミだらけだ (Kamarnya penuh sampah).",
    tips: "Mirip まみれ tapi だらけ lebih fokus pada 'banyak' bukan 'menempel'.",
    example: "<ruby>部屋<rt>へや</rt></ruby>はゴミだらけだ。",
    trans: "Kamarnya penuh sampah.",
  },
  {
    pattern: "〜<ruby>気味<rt>ぎみ</rt></ruby>",
    meaning: "Agak / Sedikit cenderung ~",
    structure: "Kata Benda/Kata Kerja (bentuk ます) + 気味",
    explanation:
      "Menyatakan kecenderungan ringan terhadap suatu kondisi, biasanya kondisi yang kurang baik. Contoh: 最近、疲れ気味だ (Akhir-akhir ini agak lelah).",
    tips: "Sering dipakai untuk kondisi kesehatan atau perasaan ringan yang belum parah.",
    example:
      "<ruby>最近<rt>さいきん</rt></ruby>、<ruby>疲<rt>つか</rt></ruby>れ<ruby>気味<rt>ぎみ</rt></ruby>だ。",
    trans: "Akhir-akhir ini agak lelah.",
  },
  {
    pattern: "〜<ruby>同然<rt>どうぜん</rt></ruby>",
    meaning: "Sama saja seperti ~",
    structure: "Kata Benda/Kata Kerja (bentuk た) + 同然",
    explanation:
      "Menyatakan bahwa sesuatu praktis sama dengan kondisi yang disebutkan, meski secara teknis berbeda. Contoh: この車はもう古くて、故障したも同然だ (Mobil ini sudah tua, sama saja seperti rusak).",
    tips: "Menekankan kemiripan yang sangat dekat hingga dianggap identik.",
    example:
      "この<ruby>車<rt>くるま</rt></ruby>はもう<ruby>古<rt>ふる</rt></ruby>くて、<ruby>故障<rt>こしょう</rt></ruby>したも<ruby>同然<rt>どうぜん</rt></ruby>だ。",
    trans: "Mobil ini sudah tua, sama saja seperti rusak.",
  },
  {
    pattern: "〜も<ruby>同然<rt>どうぜん</rt></ruby>だ",
    meaning: "Sama saja dengan ~",
    structure: "Kata Benda/Kata Kerja (bentuk た) + も同然だ",
    explanation:
      "Bentuk lengkap dari pola 〜同然, menekankan bahwa dua hal dianggap setara meski berbeda secara formal. Contoh: 彼は家族も同然だ (Dia sudah seperti keluarga sendiri).",
    tips: "Sering dipakai untuk menyatakan kedekatan hubungan atau kemiripan kondisi.",
    example:
      "<ruby>彼<rt>かれ</rt></ruby>は<ruby>家族<rt>かぞく</rt></ruby>も<ruby>同然<rt>どうぜん</rt></ruby>だ。",
    trans: "Dia sudah seperti keluarga sendiri.",
  },
  {
    pattern: "〜もかまわず",
    meaning: "Tanpa peduli ~",
    structure: "Kata Benda (の)/Kata Kerja (bentuk ます) + もかまわず",
    explanation:
      "Menyatakan bahwa seseorang melakukan sesuatu tanpa memedulikan hal yang seharusnya diperhatikan. Contoh: 周りの目もかまわず、大声で笑った (Tanpa peduli pandangan orang sekitar, tertawa keras-keras).",
    tips: "Menekankan sikap tidak peduli/acuh terhadap norma atau situasi sekitar.",
    example:
      "<ruby>周<rt>まわ</rt></ruby>りの<ruby>目<rt>め</rt></ruby>もかまわず、<ruby>大声<rt>おおごえ</rt></ruby>で<ruby>笑<rt>わら</rt></ruby>った。",
    trans: "Tanpa peduli pandangan orang sekitar, tertawa keras-keras.",
  },
  {
    pattern: "〜を<ruby>問<rt>と</rt></ruby>わず",
    meaning: "Tanpa memandang ~ / Terlepas dari ~",
    structure: "Kata Benda + を問わず",
    explanation:
      "Menyatakan bahwa suatu hal berlaku tanpa memandang perbedaan tertentu seperti usia, jenis kelamin, cuaca, dsb. Contoh: 年齢を問わず、参加できる (Bisa ikut serta tanpa memandang usia).",
    tips: "Sering dipakai dalam pengumuman/persyaratan yang bersifat inklusif.",
    example:
      "<ruby>年齢<rt>ねんれい</rt></ruby>を<ruby>問<rt>と</rt></ruby>わず、<ruby>参加<rt>さんか</rt></ruby>できる。",
    trans: "Bisa ikut serta tanpa memandang usia.",
  },
  {
    pattern: "〜をこめて",
    meaning: "Dengan penuh ~ (perasaan)",
    structure: "Kata Benda + をこめて",
    explanation:
      "Menyatakan bahwa suatu tindakan dilakukan dengan menyertakan perasaan tertentu secara penuh. Contoh: 心をこめて手紙を書いた (Menulis surat dengan sepenuh hati).",
    tips: "Sering dipakai dengan kata seperti 心, 愛, 感謝.",
    example:
      "<ruby>心<rt>こころ</rt></ruby>をこめて<ruby>手紙<rt>てがみ</rt></ruby>を<ruby>書<rt>か</rt></ruby>いた。",
    trans: "Menulis surat dengan sepenuh hati.",
  },
  {
    pattern: "〜を<ruby>通<rt>つう</rt></ruby>じて",
    meaning: "Melalui ~ / Sepanjang ~",
    structure: "Kata Benda + を通じて",
    explanation:
      "Menyatakan sarana/perantara suatu hal terjadi, atau rentang waktu yang berkelanjutan. Contoh: 友人を通じて彼女と知り合った (Berkenalan dengannya melalui seorang teman).",
    tips: "Bisa juga berarti 'sepanjang' waktu tertentu, misalnya 一年を通じて (sepanjang tahun).",
    example:
      "<ruby>友人<rt>ゆうじん</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じて<ruby>彼女<rt>かのじょ</rt></ruby>と<ruby>知<rt>し</rt></ruby>り<ruby>合<rt>あ</rt></ruby>った。",
    trans: "Berkenalan dengannya melalui seorang teman.",
  },
  {
    pattern: "〜をきっかけに",
    meaning: "Berawal dari ~ / Dipicu oleh ~",
    structure: "Kata Benda + をきっかけに",
    explanation:
      "Menyatakan bahwa suatu peristiwa menjadi awal mula atau pemicu terjadinya sesuatu yang lain. Contoh: 病気をきっかけに、生活習慣を見直した (Berawal dari sakit, saya mengevaluasi ulang gaya hidup).",
    tips: "Sering dipakai untuk menceritakan titik balik dalam hidup atau peristiwa.",
    example:
      "<ruby>病気<rt>びょうき</rt></ruby>をきっかけに、<ruby>生活習慣<rt>せいかつしゅうかん</rt></ruby>を<ruby>見直<rt>みなお</rt></ruby>した。",
    trans: "Berawal dari sakit, saya mengevaluasi ulang gaya hidup.",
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
  {
    text: "最近、電子書籍を利用する人が増えている。紙の本と違って、何百冊もの本を一つの機械に入れて持ち歩けるので、旅行や通勤のときにとても便利だ。しかし、長時間画面を見ると目が疲れるという人も多い。目的や場面によって、紙の本と電子書籍を使い分けるのがよいだろう。",
    questions: [
      {
        text: "電子書籍の便利な点は何ですか。",
        options: [
          "目が疲れないこと",
          "たくさんの本を持ち運べること",
          "紙の本より安いこと",
          "どこでも買えること",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '何百冊もの本を一つの機械に入れて持ち歩ける' (bisa membawa ratusan buku dalam satu alat), itulah kelebihannya.",
      },
      {
        text: "筆者は電子書籍についてどう考えていますか。",
        options: [
          "紙の本より優れている",
          "使わないほうがいい",
          "場面によって使い分けるとよい",
          "目が疲れるので避けるべきだ",
        ],
        correct: 2,
        explanation:
          "Penulis menyimpulkan '紙の本と電子書籍を使い分けるのがよい' (sebaiknya digunakan bergantian sesuai situasi).",
      },
    ],
  },
  {
    text: "田中さんへ\n\nお疲れ様です。明日の会議ですが、資料の準備が間に合わないため、午後2時から午後4時に変更させていただきたいと思います。ご都合はいかがでしょうか。もし難しいようでしたら、別の日にすることも可能です。お返事をお待ちしております。\n\n山田",
    questions: [
      {
        text: "山田さんはなぜ会議の時間を変えたいのですか。",
        options: [
          "田中さんが忙しいから",
          "資料の準備が間に合わないから",
          "会議室が使えないから",
          "午後2時に予定があるから",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '資料の準備が間に合わないため' (karena persiapan dokumen tidak sempat selesai).",
      },
      {
        text: "田中さんの都合が悪い場合、どうなりますか。",
        options: [
          "会議は中止になる",
          "山田さんが一人で行う",
          "別の日にすることもできる",
          "午前中に行う",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '別の日にすることも可能です' (bisa juga diadakan di hari lain).",
      },
    ],
  },
  {
    text: "私は子どものころ、野菜が大嫌いだった。特にトマトは見るのも嫌だった。しかし、大人になって自分で料理をするようになってから、少しずつ食べられるようになった。自分で育てた野菜を食べたとき、その美味しさに驚いた。今では毎日野菜を食べるのが楽しみになっている。",
    questions: [
      {
        text: "筆者は子どものころ、野菜についてどう思っていましたか。",
        options: [
          "大好きだった",
          "大嫌いだった",
          "どちらでもなかった",
          "少しだけ好きだった",
        ],
        correct: 1,
        explanation:
          "Teks jelas menyebutkan '野菜が大嫌いだった' (sangat membenci sayur).",
      },
      {
        text: "筆者が野菜を食べられるようになったきっかけは何ですか。",
        options: [
          "医者に言われたから",
          "自分で料理をするようになったから",
          "友達に勧められたから",
          "テレビで見たから",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '自分で料理をするようになってから、少しずつ食べられるようになった'.",
      },
    ],
  },
  {
    text: "スーパーのお知らせ\n\n今週の土曜日、午前9時から午後8時まで、感謝セールを行います。食料品は全品10%引き、電気製品は20%引きです。なお、当日は大変混雑が予想されますので、なるべく公共交通機関をご利用ください。駐車場には限りがございます。",
    questions: [
      {
        text: "電気製品はどのくらい安くなりますか。",
        options: ["10%引き", "15%引き", "20%引き", "30%引き"],
        correct: 2,
        explanation: "Teks menyebutkan '電気製品は20%引き'.",
      },
      {
        text: "お知らせは何をお願いしていますか。",
        options: [
          "早く来ること",
          "公共交通機関を使うこと",
          "車で来ること",
          "食料品を買うこと",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan 'なるべく公共交通機関をご利用ください' karena parkir terbatas.",
      },
    ],
  },
  {
    text: "「早起きは三文の徳」という言葉がある。朝早く起きると、健康にいいだけでなく、時間を有効に使えるという意味だ。私も最近、毎朝6時に起きるようにしている。静かな朝の時間に本を読んだり、運動したりすると、一日を気持ちよく始められる。夜遅くまで起きているより、ずっといいと感じている。",
    questions: [
      {
        text: "「早起きは三文の徳」とはどういう意味ですか。",
        options: [
          "早く起きるとお金がもらえる",
          "早く起きるといいことがある",
          "早く寝るほうがいい",
          "朝は本を読むべきだ",
        ],
        correct: 1,
        explanation:
          "Peribahasa itu berarti bangun pagi membawa manfaat (健康にいい、時間を有効に使える).",
      },
      {
        text: "筆者は今、どんな生活をしていますか。",
        options: [
          "夜遅くまで起きている",
          "毎朝6時に起きている",
          "朝は運動をしない",
          "本を読まなくなった",
        ],
        correct: 1,
        explanation: "Teks menyebutkan '毎朝6時に起きるようにしている'.",
      },
    ],
  },
  {
    text: "日本では、多くの会社が4月に新しい社員を迎える。新入社員は最初に研修を受け、会社のルールや仕事のやり方を学ぶ。慣れないうちは失敗することもあるが、先輩に相談しながら少しずつ成長していく。最近は、外国から来て日本の会社で働く人も増えている。",
    questions: [
      {
        text: "新入社員は最初に何をしますか。",
        options: [
          "すぐに仕事を始める",
          "研修を受ける",
          "先輩になる",
          "会社を選ぶ",
        ],
        correct: 1,
        explanation: "Teks menyebutkan '新入社員は最初に研修を受け'.",
      },
      {
        text: "この文章によると、最近増えているのは何ですか。",
        options: [
          "4月に入る会社",
          "失敗する社員",
          "外国から来て働く人",
          "研修の種類",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '外国から来て日本の会社で働く人も増えている'.",
      },
    ],
  },
  {
    text: "図書館利用者へのお願い\n\n館内では他の利用者のご迷惑になりますので、携帯電話での通話はご遠慮ください。また、飲み物は蓋のついたものに限り、持ち込みを許可しています。食べ物の持ち込みは禁止です。ご協力をお願いいたします。",
    questions: [
      {
        text: "図書館で禁止されていることは何ですか。",
        options: [
          "本を読むこと",
          "食べ物を持ち込むこと",
          "蓋つきの飲み物を持ち込むこと",
          "静かに勉強すること",
        ],
        correct: 1,
        explanation: "Teks menyebutkan '食べ物の持ち込みは禁止です'.",
      },
      {
        text: "どんな飲み物なら持ち込めますか。",
        options: [
          "どんな飲み物でも",
          "蓋のついた飲み物",
          "温かい飲み物",
          "水だけ",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '飲み物は蓋のついたものに限り、持ち込みを許可'.",
      },
    ],
  },
  {
    text: "最近、リモートワークをする人が増えてきた。家で働くと、通勤時間がなくなり、自分のペースで仕事ができるという利点がある。一方で、仕事とプライベートの区別がつきにくくなったり、同僚と話す機会が減ったりするという問題もある。会社によっては、週に何日かだけ会社に来る方法を取り入れているところもある。",
    questions: [
      {
        text: "リモートワークの利点は何ですか。",
        options: [
          "同僚とよく話せること",
          "通勤時間がなくなること",
          "仕事が増えること",
          "会社に毎日行けること",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '通勤時間がなくなり、自分のペースで仕事ができる'.",
      },
      {
        text: "リモートワークの問題として挙げられているのは何ですか。",
        options: [
          "給料が下がること",
          "同僚と話す機会が減ること",
          "通勤が大変になること",
          "仕事が簡単になること",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '同僚と話す機会が減ったりするという問題'.",
      },
    ],
  },
  {
    text: "山田さん、こんにちは。\n\n先日は美味しい料理をごちそうしてくださって、ありがとうございました。特に手作りのケーキがとても美味しかったです。今度はぜひ私の家に遊びに来てください。お礼に、私も料理を作ります。都合のいい日を教えてくださいね。\n\n鈴木",
    questions: [
      {
        text: "鈴木さんはなぜお礼を言っていますか。",
        options: [
          "プレゼントをもらったから",
          "料理をごちそうしてもらったから",
          "手伝ってもらったから",
          "本を借りたから",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '美味しい料理をごちそうしてくださって、ありがとうございました'.",
      },
      {
        text: "鈴木さんは山田さんに何をしてほしいと言っていますか。",
        options: [
          "ケーキを作ってほしい",
          "自分の家に来てほしい",
          "料理を教えてほしい",
          "電話してほしい",
        ],
        correct: 1,
        explanation: "Teks menyebutkan '今度はぜひ私の家に遊びに来てください'.",
      },
    ],
  },
  {
    text: "地球の温暖化が世界中で問題になっている。原因の一つは、車や工場から出るガスだと言われている。この問題を解決するために、電気自動車を使ったり、太陽の光を利用した発電を増やしたりする取り組みが進んでいる。一人一人が電気を無駄にしないよう心がけることも大切だ。",
    questions: [
      {
        text: "地球温暖化の原因の一つは何だと言われていますか。",
        options: [
          "電気自動車",
          "太陽の光",
          "車や工場から出るガス",
          "森林の増加",
        ],
        correct: 2,
        explanation:
          "Teks menyebutkan '原因の一つは、車や工場から出るガスだと言われている'.",
      },
      {
        text: "この文章で大切だと言っているのは何ですか。",
        options: [
          "車をたくさん使うこと",
          "電気を無駄にしないこと",
          "工場を増やすこと",
          "ガスを使うこと",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '一人一人が電気を無駄にしないよう心がけることも大切'.",
      },
    ],
  },
  {
    text: "私の趣味は写真を撮ることだ。特に、旅行先で見つけた美しい景色を撮るのが好きだ。写真を撮ると、その時の気持ちや空気まで思い出すことができる。最近は、スマートフォンでも簡単にきれいな写真が撮れるようになったので、ますます楽しくなった。撮った写真を友達と共有するのも楽しみの一つだ。",
    questions: [
      {
        text: "筆者はなぜ写真を撮るのが好きなのですか。",
        options: [
          "お金がもらえるから",
          "その時の気持ちを思い出せるから",
          "有名になれるから",
          "簡単だから",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '写真を撮ると、その時の気持ちや空気まで思い出すことができる'.",
      },
      {
        text: "最近、写真がもっと楽しくなった理由は何ですか。",
        options: [
          "カメラが安くなったから",
          "スマホで簡単に撮れるようになったから",
          "旅行が増えたから",
          "友達が増えたから",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan 'スマートフォンでも簡単にきれいな写真が撮れるようになった'.",
      },
    ],
  },
  {
    text: "アルバイト募集のお知らせ\n\n当店では、一緒に働いてくれるスタッフを募集しています。仕事は、料理を運んだり、レジを担当したりすることです。経験がなくても、先輩が丁寧に教えますので、安心してください。週2日から働けます。興味のある方は、店長までお電話ください。",
    questions: [
      {
        text: "この仕事はどんな内容ですか。",
        options: [
          "料理を作ること",
          "料理を運んだりレジをしたりすること",
          "店を掃除すること",
          "電話に出ること",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '料理を運んだり、レジを担当したりすること'.",
      },
      {
        text: "経験がない人はどうすればいいですか。",
        options: [
          "応募できない",
          "先輩が教えるので心配いらない",
          "自分で勉強する",
          "経験者を探す",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '経験がなくても、先輩が丁寧に教えますので、安心してください'.",
      },
    ],
  },
  {
    text: "日本語を勉強していて、一番難しいと感じるのは漢字だ。数が多いだけでなく、一つの漢字にいくつも読み方があるからだ。しかし、漢字が読めるようになると、新聞や本が読めるようになり、世界が広がる。私は毎日少しずつ覚えるようにしている。急がず、続けることが大切だと思う。",
    questions: [
      {
        text: "筆者が漢字を難しいと感じる理由は何ですか。",
        options: [
          "書くのが難しいから",
          "数が多く、読み方も複数あるから",
          "意味がないから",
          "使わないから",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '数が多いだけでなく、一つの漢字にいくつも読み方があるから'.",
      },
      {
        text: "筆者は漢字の勉強で何が大切だと考えていますか。",
        options: [
          "急いで覚えること",
          "急がず続けること",
          "書かないこと",
          "一日で全部覚えること",
        ],
        correct: 1,
        explanation: "Teks menyebutkan '急がず、続けることが大切だと思う'.",
      },
    ],
  },
  {
    text: "先週、友達と山に登った。天気予報では晴れだったが、途中で急に雨が降り出した。傘を持っていなかったので、木の下で雨がやむのを待った。30分ほどで雨はやみ、その後は美しい景色を楽しむことができた。準備は大切だと改めて感じた一日だった。",
    questions: [
      {
        text: "山でどんなことが起きましたか。",
        options: [
          "道に迷った",
          "急に雨が降り出した",
          "けがをした",
          "友達とけんかした",
        ],
        correct: 1,
        explanation: "Teks menyebutkan '途中で急に雨が降り出した'.",
      },
      {
        text: "筆者はこの日、何を感じましたか。",
        options: ["山は危険だ", "準備は大切だ", "友達は必要ない", "雨は嫌いだ"],
        correct: 1,
        explanation: "Teks menyebutkan '準備は大切だと改めて感じた'.",
      },
    ],
  },
  {
    text: "健康のために運動を始める人は多いが、続けられない人も少なくない。理由は、急に激しい運動をして疲れてしまったり、時間がなかったりするからだ。専門家によると、毎日短い時間でも続けることが一番効果的だという。例えば、エレベーターを使わずに階段を使うだけでも、いい運動になる。",
    questions: [
      {
        text: "運動を続けられない理由として挙げられているのは何ですか。",
        options: [
          "お金がかかるから",
          "急に激しい運動をして疲れるから",
          "場所がないから",
          "友達がいないから",
        ],
        correct: 1,
        explanation:
          "Teks menyebutkan '急に激しい運動をして疲れてしまったり、時間がなかったりするから'.",
      },
      {
        text: "専門家によると、一番効果的なのはどんな方法ですか。",
        options: [
          "毎日短い時間でも続けること",
          "週に一度激しく運動すること",
          "ジムに通うこと",
          "食事を減らすこと",
        ],
        correct: 0,
        explanation:
          "Teks menyebutkan '毎日短い時間でも続けることが一番効果的'.",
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

  const countEl = document.getElementById("vocab-count");
  if (countEl) countEl.innerText = `${filtered.length} kata`;

  const typeLabel = {
    verb: "動詞",
    "adj-i": "イ形容詞",
    "adj-na": "ナ形容詞",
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
    <div class="vocab-card ${
      progress.learnedVocab.includes(v.jp) ? "learned" : ""
    }">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">
        <div>
          <div class="vocab-jp">${v.jp}</div>
          <div class="vocab-reading">${v.reading}</div>
        </div>
        <span style="font-size:0.65rem;padding:0.15rem 0.5rem;border-radius:6px;background:${
          typeColor[v.type] || "#333"
        }22;color:${typeColor[v.type] || "#aaa"};border:1px solid ${
        typeColor[v.type] || "#333"
      }44;white-space:nowrap;flex-shrink:0;">${
        typeLabel[v.type] || v.type
      }</span>
      </div>
      <div class="vocab-meaning">${v.meaning}</div>
      <div class="vocab-example" style="font-size:0.75rem;color:#888;margin-top:0.5rem;">例: ${
        v.example
      }</div>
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
    <div class="kanji-card ${
      progress.learnedKanji.includes(k.char) ? "learned" : ""
    }">
      <div class="kanji-char">${k.char}</div>
      <div class="kanji-reading"><span>On: ${k.on}</span> <span>Kun: ${
        k.kun
      }</span></div>
      <div class="kanji-meaning">${k.meaning}</div>
      ${
        k.explanation
          ? `<div class="kanji-explanation" style="font-size:0.8rem;line-height:1.5;margin-top:0.4rem;">${k.explanation}</div>`
          : ""
      }
      <div class="kanji-examples" style="display:flex;flex-direction:column;gap:0.35rem;margin-top:0.4rem;">
        ${k.examples
          .map(
            (ex) => `
          <div style="display:flex;align-items:baseline;gap:0.4rem;flex-wrap:wrap;">
            <ruby style="font-size:0.95rem;color:var(--text);">${ex.word}<rt style="font-size:0.55em;color:var(--accent3);font-weight:400;">${ex.reading}</rt></ruby>
            <span style="font-size:0.78rem;color:#888;">— ${ex.meaning}</span>
          </div>
        `,
          )
          .join("")}
      </div>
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
    <div class="grammar-card ${
      progress.learnedGrammar.includes(g.pattern) ? "learned" : ""
    }">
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
      <div style="font-size:0.75rem;color:#888;margin-top:0.5rem;">例: ${
        g.example
      } — ${g.trans}</div>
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
  if (type === "vocab" || type === "kanji" || type === "grammar") {
    import("./firebase.config.js")
      .then(({ syncProgressStats }) => syncProgressStats())
      .catch((e) => console.error("Gagal sync statistik:", e));
  }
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
          statusHtml = `<div style="margin-top:0.5rem;padding:0.5rem 0.7rem;border-radius:8px;background:rgba(255,193,7,0.15);border-left:3px solid #ffc107;">⚠️ Belum dijawab. Jawaban yang benar: <strong>${
            q.options[q.correct]
          }</strong></div>`;
        } else if (isCorrect) {
          statusHtml = `<div style="margin-top:0.5rem;padding:0.5rem 0.7rem;border-radius:8px;background:rgba(76,175,80,0.15);border-left:3px solid #4caf50;">✅ Benar!</div>`;
        } else {
          statusHtml = `<div style="margin-top:0.5rem;padding:0.5rem 0.7rem;border-radius:8px;background:rgba(244,67,54,0.15);border-left:3px solid #f44336;">❌ Kurang tepat. Jawaban yang benar: <strong>${
            q.options[q.correct]
          }</strong></div>`;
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
