/* ========================================
   JLPT N1 - Data Lengkap untuk Lulus Ujian
   ======================================== */

// ==================== KOSAKATA N1 ====================
const VOCAB_DATA = [
  // Kata Kerja N1
  {
    jp: "一掃",
    reading: "いっそう",
    meaning: "Memberantas, menghilangkan",
    type: "verb",
    example: "悪習を一掃する。",
    trans: "Memberantas kebiasaan buruk.",
  },
  {
    jp: "営む",
    reading: "いとなむ",
    meaning: "Menjalankan bisnis",
    type: "verb",
    example: "店を営む。",
    trans: "Menjalankan toko.",
  },
  {
    jp: "逸れる",
    reading: "それる",
    meaning: "Menyimpang",
    type: "verb",
    example: "話が逸れる。",
    trans: "Pembicaraan menyimpang.",
  },
  {
    jp: "追及",
    reading: "ついきゅう",
    meaning: "Menyelidiki",
    type: "verb",
    example: "責任を追及する。",
    trans: "Menyelidiki tanggung jawab.",
  },
  {
    jp: "脱出",
    reading: "だっしゅつ",
    meaning: "Melarikan diri",
    type: "verb",
    example: "危機から脱出する。",
    trans: "Melarikan diri dari krisis.",
  },
  {
    jp: "脱却",
    reading: "だっきゃく",
    meaning: "Membebaskan diri",
    type: "verb",
    example: "悪習から脱却する。",
    trans: "Bebas dari kebiasaan buruk.",
  },
  {
    jp: "奪取",
    reading: "だっしゅ",
    meaning: "Perebutan",
    type: "verb",
    example: "主導権を奪取する。",
    trans: "Merebut inisiatif.",
  },
  {
    jp: "値する",
    reading: "あたいする",
    meaning: "Layak",
    type: "verb",
    example: "賞賛に値する。",
    trans: "Layak dipuji.",
  },
  {
    jp: "暖まる",
    reading: "あたたまる",
    meaning: "Menghangat",
    type: "verb",
    example: "心が暖まる。",
    trans: "Hati menghangat.",
  },
  {
    jp: "一丸",
    reading: "いちがん",
    meaning: "Bersatu",
    type: "verb",
    example: "一丸となって戦う。",
    trans: "Bertempur bersatu.",
  },
  {
    jp: "一貫",
    reading: "いっかん",
    meaning: "Konsisten",
    type: "verb",
    example: "一貫した態度。",
    trans: "Sikap konsisten.",
  },
  {
    jp: "一致",
    reading: "いっち",
    meaning: "Kesesuaian",
    type: "verb",
    example: "意見が一致する。",
    trans: "Pendapat cocok.",
  },

  // ── Kata Kerja Tambahan N1 (verbs) ──
  {
    jp: "怠る",
    reading: "おこたる",
    meaning: "Lalai, mengabaikan",
    type: "verb",
    example: "勉強を怠る。",
    trans: "Mengabaikan belajar.",
  },
  {
    jp: "遂げる",
    reading: "とげる",
    meaning: "Menyelesaikan, mencapai",
    type: "verb",
    example: "目標を遂げる。",
    trans: "Memenuhi target.",
  },
  {
    jp: "妨げる",
    reading: "さまたげる",
    meaning: "Menghalangi",
    type: "verb",
    example: "進行を妨げる。",
    trans: "Menghalangi kemajuan.",
  },
  {
    jp: "掲げる",
    reading: "かかげる",
    meaning: "Mengangkat tinggi, mengibarkan",
    type: "verb",
    example: "旗を掲げる。",
    trans: "Mengibarkan bendera.",
  },
  {
    jp: "唱える",
    reading: "となえる",
    meaning: "Mengumandangkan, menyatakan",
    type: "verb",
    example: "新説を唱える。",
    trans: "Mengajukan teori baru.",
  },
  {
    jp: "捉える",
    reading: "とらえる",
    meaning: "Menangkap, memahami",
    type: "verb",
    example: "本質を捉える。",
    trans: "Memahami inti persoalan.",
  },
  {
    jp: "凌ぐ",
    reading: "しのぐ",
    meaning: "Melampaui, bertahan",
    type: "verb",
    example: "困難を凌ぐ。",
    trans: "Bertahan menghadapi kesulitan.",
  },
  {
    jp: "阻む",
    reading: "はばむ",
    meaning: "Mencegah, menghalangi",
    type: "verb",
    example: "計画を阻む。",
    trans: "Mencegah rencana.",
  },
  {
    jp: "促す",
    reading: "うながす",
    meaning: "Mendorong, mempercepat",
    type: "verb",
    example: "行動を促す。",
    trans: "Mendorong untuk bertindak.",
  },
  {
    jp: "培う",
    reading: "つちかう",
    meaning: "Memupuk, mengembangkan",
    type: "verb",
    example: "才能を培う。",
    trans: "Mengembangkan bakat.",
  },
  {
    jp: "施す",
    reading: "ほどこす",
    meaning: "Memberikan, melaksanakan",
    type: "verb",
    example: "教育を施す。",
    trans: "Memberikan pendidikan.",
  },
  {
    jp: "克服する",
    reading: "こくふくする",
    meaning: "Mengatasi, menaklukkan",
    type: "verb",
    example: "困難を克服する。",
    trans: "Mengatasi kesulitan.",
  },
  {
    jp: "把握する",
    reading: "はあくする",
    meaning: "Memahami, menguasai",
    type: "verb",
    example: "状況を把握する。",
    trans: "Memahami situasi.",
  },
  {
    jp: "遂行する",
    reading: "すいこうする",
    meaning: "Melaksanakan, menjalankan",
    type: "verb",
    example: "任務を遂行する。",
    trans: "Melaksanakan tugas.",
  },
  {
    jp: "排除する",
    reading: "はいじょする",
    meaning: "Menghilangkan, menyingkirkan",
    type: "verb",
    example: "危険を排除する。",
    trans: "Menyingkirkan bahaya.",
  },
  {
    jp: "維持する",
    reading: "いじする",
    meaning: "Mempertahankan, menjaga",
    type: "verb",
    example: "品質を維持する。",
    trans: "Mempertahankan kualitas.",
  },
  {
    jp: "超越する",
    reading: "ちょうえつする",
    meaning: "Melampaui, melewati",
    type: "verb",
    example: "限界を超越する。",
    trans: "Melampaui batas.",
  },
  {
    jp: "補う",
    reading: "おぎなう",
    meaning: "Melengkapi, mengisi kekurangan",
    type: "verb",
    example: "不足を補う。",
    trans: "Melengkapi kekurangan.",
  },
  {
    jp: "踏まえる",
    reading: "ふまえる",
    meaning: "Mempertimbangkan, berpijak pada",
    type: "verb",
    example: "現状を踏まえる。",
    trans: "Mempertimbangkan situasi saat ini.",
  },
  {
    jp: "貫く",
    reading: "つらぬく",
    meaning: "Teguh menjalani, mempertahankan",
    type: "verb",
    example: "信念を貫く。",
    trans: "Mempertahankan keyakinan.",
  },
  {
    jp: "見極める",
    reading: "みきわめる",
    meaning: "Memastikan, menentukan dengan tepat",
    type: "verb",
    example: "真偽を見極める。",
    trans: "Memastikan benar-tidaknya.",
  },
  {
    jp: "講じる",
    reading: "こうじる",
    meaning: "Mengambil langkah, mengambil tindakan",
    type: "verb",
    example: "対策を講じる。",
    trans: "Mengambil langkah penanggulangan.",
  },
  {
    jp: "費やす",
    reading: "ついやす",
    meaning: "Menghabiskan, memboroskan",
    type: "verb",
    example: "時間を費やす。",
    trans: "Menghabiskan waktu.",
  },
  {
    jp: "もたらす",
    reading: "もたらす",
    meaning: "Membawa, menghasilkan",
    type: "verb",
    example: "変化をもたらす。",
    trans: "Menghadirkan perubahan.",
  },
  {
    jp: "免れる",
    reading: "まぬがれる",
    meaning: "Lolos, terbebas dari",
    type: "verb",
    example: "責任を免れる。",
    trans: "Lolos dari tanggung jawab.",
  },
  {
    jp: "生じる",
    reading: "しょうじる",
    meaning: "Timbul, muncul",
    type: "verb",
    example: "問題が生じる。",
    trans: "Masalah muncul.",
  },
  {
    jp: "及ぼす",
    reading: "およぼす",
    meaning: "Memberikan pengaruh",
    type: "verb",
    example: "影響を及ぼす。",
    trans: "Memberikan pengaruh.",
  },
  {
    jp: "傾く",
    reading: "かたむく",
    meaning: "Condong, cenderung",
    type: "verb",
    example: "考えが傾く。",
    trans: "Pemikiran condong ke satu arah.",
  },
  {
    jp: "伴う",
    reading: "ともなう",
    meaning: "Menyertai, disertai",
    type: "verb",
    example: "リスクを伴う。",
    trans: "Disertai risiko.",
  },
  {
    jp: "裏付ける",
    reading: "うらづける",
    meaning: "Mendukung dengan bukti, membuktikan",
    type: "verb",
    example: "証拠で裏付ける。",
    trans: "Membuktikan dengan bukti.",
  },
  {
    jp: "揺らぐ",
    reading: "ゆらぐ",
    meaning: "Goyah, menjadi tidak stabil",
    type: "verb",
    example: "信念が揺らぐ。",
    trans: "Keyakinan goyah.",
  },
  {
    jp: "担う",
    reading: "になう",
    meaning: "Menanggung, memikul",
    type: "verb",
    example: "責任を担う。",
    trans: "Memikul tanggung jawab.",
  },
  {
    jp: "拒む",
    reading: "こばむ",
    meaning: "Menolak, menghalangi",
    type: "verb",
    example: "要求を拒む。",
    trans: "Menolak permintaan.",
  },
  {
    jp: "損なう",
    reading: "そこなう",
    meaning: "Merusak, merugikan",
    type: "verb",
    example: "健康を損なう。",
    trans: "Merusak kesehatan.",
  },
  {
    jp: "尽くす",
    reading: "つくす",
    meaning: "Melakukan semaksimal mungkin",
    type: "verb",
    example: "最善を尽くす。",
    trans: "Melakukan yang terbaik.",
  },
  {
    jp: "引き起こす",
    reading: "ひきおこす",
    meaning: "Menimbulkan, menyebabkan",
    type: "verb",
    example: "問題を引き起こす。",
    trans: "Menimbulkan masalah.",
  },
  {
    jp: "見直す",
    reading: "みなおす",
    meaning: "Meninjau kembali, merevisi",
    type: "verb",
    example: "政策を見直す。",
    trans: "Meninjau kembali kebijakan.",
  },
  {
    jp: "際立つ",
    reading: "きわだつ",
    meaning: "Menonjol, tampak jelas",
    type: "verb",
    example: "才能が際立つ。",
    trans: "Bakat menonjol.",
  },
  {
    jp: "乗じる",
    reading: "じょうじる",
    meaning: "Memanfaatkan kesempatan",
    type: "verb",
    example: "機会に乗じる。",
    trans: "Memanfaatkan kesempatan.",
  },
  {
    jp: "遵守する",
    reading: "じゅんしゅする",
    meaning: "Mematuhi, mengikuti aturan",
    type: "verb",
    example: "規則を遵守する。",
    trans: "Mematuhi peraturan.",
  },
  {
    jp: "見なす",
    reading: "みなす",
    meaning: "Menganggap, memperlakukan sebagai",
    type: "verb",
    example: "合格と見なす。",
    trans: "Dianggap lulus.",
  },
  {
    jp: "打ち出す",
    reading: "うちだす",
    meaning: "Mengajukan, mengemukakan",
    type: "verb",
    example: "新方針を打ち出す。",
    trans: "Mengajukan kebijakan baru.",
  },
  {
    jp: "見失う",
    reading: "みうしなう",
    meaning: "Kehilangan, tidak melihat lagi",
    type: "verb",
    example: "目標を見失う。",
    trans: "Kehilangan arah tujuan.",
  },
  {
    jp: "駆使する",
    reading: "くしする",
    meaning: "Menggunakan dengan mahir",
    type: "verb",
    example: "技術を駆使する。",
    trans: "Menggunakan teknologi dengan mahir.",
  },
  {
    jp: "揺さぶる",
    reading: "ゆさぶる",
    meaning: "Mengguncang, menggetarkan",
    type: "verb",
    example: "感情を揺さぶる。",
    trans: "Mengguncang perasaan.",
  },
  {
    jp: "歪む",
    reading: "ゆがむ",
    meaning: "Terdistorsi, menjadi bengkok",
    type: "verb",
    example: "現実が歪む。",
    trans: "Realitas terdistorsi.",
  },
  {
    jp: "凝らす",
    reading: "こらす",
    meaning: "Memusatkan, mencurahkan",
    type: "verb",
    example: "工夫を凝らす。",
    trans: "Bekerja dengan penuh kreativitas.",
  },

  // Kata Sifat い N1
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
    jp: "厳しい",
    reading: "きびしい",
    meaning: "Keras, ketat",
    type: "adj-i",
    example: "厳しい条件。",
    trans: "Kondisi yang ketat.",
  },
  {
    jp: "鋭い",
    reading: "するどい",
    meaning: "Tajam, jeli",
    type: "adj-i",
    example: "鋭い洞察力。",
    trans: "Kemampuan analisis yang tajam.",
  },
  {
    jp: "惜しい",
    reading: "おしい",
    meaning: "Sayang sekali, menyesal",
    type: "adj-i",
    example: "惜しい結果だった。",
    trans: "Hasilnya sangat disayangkan.",
  },
  {
    jp: "乏しい",
    reading: "とぼしい",
    meaning: "Kurang, minim",
    type: "adj-i",
    example: "経験が乏しい。",
    trans: "Kurang pengalaman.",
  },
  {
    jp: "険しい",
    reading: "けわしい",
    meaning: "Curam, terjal",
    type: "adj-i",
    example: "険しい山道。",
    trans: "Jalan gunung yang terjal.",
  },
  {
    jp: "著しい",
    reading: "しるしい",
    meaning: "Mencolok",
    type: "adj-i",
    example: "著しい変化。",
    trans: "Perubahan yang mencolok.",
  },
  {
    jp: "恐ろしい",
    reading: "おそろしい",
    meaning: "Mengerikan, menakutkan",
    type: "adj-i",
    example: "恐ろしい事件。",
    trans: "Kejadian yang mengerikan.",
  },
  {
    jp: "おびただしい",
    reading: "おびただしい",
    meaning: "Sangat banyak, melimpah",
    type: "adj-i",
    example: "おびただしい数の人。",
    trans: "Jumlah orang yang sangat banyak.",
  },
  {
    jp: "甚だしい",
    reading: "はなはだしい",
    meaning: "Sangat parah, ekstrem",
    type: "adj-i",
    example: "甚だしい誤解。",
    trans: "Kesalahpahaman yang sangat parah.",
  },
  {
    jp: "紛らわしい",
    reading: "まぎらわしい",
    meaning: "Membingungkan, mirip",
    type: "adj-i",
    example: "紛らわしい表現。",
    trans: "Ekspresi yang membingungkan.",
  },
  {
    jp: "煩わしい",
    reading: "わずらわしい",
    meaning: "Menyusahkan, merepotkan",
    type: "adj-i",
    example: "煩わしい手続き。",
    trans: "Prosedur yang merepotkan.",
  },
  {
    jp: "まぶしい",
    reading: "まぶしい",
    meaning: "Menyilaukan",
    type: "adj-i",
    example: "まぶしい光。",
    trans: "Cahaya yang menyilaukan.",
  },
  {
    jp: "潔い",
    reading: "いさぎよい",
    meaning: "Jantan, bersikap kesatria",
    type: "adj-i",
    example: "潔い諦め。",
    trans: "Menyerah dengan lapang dada.",
  },
  {
    jp: "慌ただしい",
    reading: "あわただしい",
    meaning: "Tergesa-gesa, sibuk",
    type: "adj-i",
    example: "慌ただしい朝。",
    trans: "Pagi yang tergesa-gesa.",
  },
  {
    jp: "痛ましい",
    reading: "いたましい",
    meaning: "Menyedihkan, memilukan",
    type: "adj-i",
    example: "痛ましい事故。",
    trans: "Kecelakaan yang memilukan.",
  },
  {
    jp: "好ましい",
    reading: "このましい",
    meaning: "Disukai, lebih baik",
    type: "adj-i",
    example: "好ましい結果。",
    trans: "Hasil yang memuaskan.",
  },
  {
    jp: "輝かしい",
    reading: "かがやかしい",
    meaning: "Cemerlang, gemilang",
    type: "adj-i",
    example: "輝かしい未来。",
    trans: "Masa depan yang cemerlang.",
  },
  {
    jp: "羨ましい",
    reading: "うらやましい",
    meaning: "Iri, dengki",
    type: "adj-i",
    example: "羨ましい才能。",
    trans: "Bakat yang membuat iri.",
  },
  {
    jp: "嘆かわしい",
    reading: "なげかわしい",
    meaning: "Menyedihkan, memprihatinkan",
    type: "adj-i",
    example: "嘆かわしい状況。",
    trans: "Situasi yang memprihatinkan.",
  },
  {
    jp: "おかしい",
    reading: "おかしい",
    meaning: "Aneh, lucu, tidak wajar",
    type: "adj-i",
    example: "おかしい話。",
    trans: "Cerita yang aneh.",
  },
  {
    jp: "厚かましい",
    reading: "あつかましい",
    meaning: "Tidak tahu malu, kurang ajar",
    type: "adj-i",
    example: "厚かましい要求。",
    trans: "Permintaan yang kurang ajar.",
  },
  {
    jp: "図々しい",
    reading: "ずうずうしい",
    meaning: "Tidak tahu malu, lancang",
    type: "adj-i",
    example: "図々しい態度。",
    trans: "Sikap yang tidak tahu malu.",
  },
  {
    jp: "すがすがしい",
    reading: "すがすがしい",
    meaning: "Segar, menyegarkan",
    type: "adj-i",
    example: "すがすがしい朝の空気。",
    trans: "Udara pagi yang segar.",
  },

  // Kata Sifat な N1
  {
    jp: "貴重な",
    reading: "きちょうな",
    meaning: "Berharga",
    type: "adj-na",
    example: "貴重な経験。",
    trans: "Pengalaman berharga.",
  },
  {
    jp: "一貫して",
    reading: "いっかんして",
    meaning: "Secara konsisten",
    type: "adj-na",
    example: "一貫して主張する。",
    trans: "Berpendapat secara konsisten.",
  },
  {
    jp: "曖昧な",
    reading: "あいまいな",
    meaning: "Ambigu, tidak jelas",
    type: "adj-na",
    example: "曖昧な返答。",
    trans: "Jawaban yang tidak jelas.",
  },
  {
    jp: "僅かな",
    reading: "わずかな",
    meaning: "Sedikit, segelintir",
    type: "adj-na",
    example: "僅かな希望。",
    trans: "Sedikit harapan.",
  },
  {
    jp: "柔軟な",
    reading: "じゅうなんな",
    meaning: "Fleksibel, lentur",
    type: "adj-na",
    example: "柔軟な対応。",
    trans: "Respons yang fleksibel.",
  },
  {
    jp: "膨大な",
    reading: "ぼうだいな",
    meaning: "Sangat besar, luar biasa banyak",
    type: "adj-na",
    example: "膨大な量のデータ。",
    trans: "Data dalam jumlah yang sangat besar.",
  },
  {
    jp: "莫大な",
    reading: "ばくだいな",
    meaning: "Sangat besar (jumlah/uang)",
    type: "adj-na",
    example: "莫大な費用。",
    trans: "Biaya yang sangat besar.",
  },
  {
    jp: "過剰な",
    reading: "かじょうな",
    meaning: "Berlebihan",
    type: "adj-na",
    example: "過剰な反応。",
    trans: "Reaksi yang berlebihan.",
  },
  {
    jp: "過大な",
    reading: "かだいな",
    meaning: "Terlalu besar, terlalu tinggi",
    type: "adj-na",
    example: "過大な期待。",
    trans: "Harapan yang terlalu tinggi.",
  },
  {
    jp: "過小な",
    reading: "かしょうな",
    meaning: "Terlalu kecil, terlalu rendah",
    type: "adj-na",
    example: "過小な評価。",
    trans: "Penilaian yang terlalu rendah.",
  },
  {
    jp: "適切な",
    reading: "てきせつな",
    meaning: "Tepat, sesuai",
    type: "adj-na",
    example: "適切な対応。",
    trans: "Respons yang tepat.",
  },
  {
    jp: "不適切な",
    reading: "ふてきせつな",
    meaning: "Tidak tepat, tidak sesuai",
    type: "adj-na",
    example: "不適切な発言。",
    trans: "Pernyataan yang tidak sesuai.",
  },
  {
    jp: "顕著な",
    reading: "けんちょな",
    meaning: "Menonjol, nyata",
    type: "adj-na",
    example: "顕著な効果。",
    trans: "Efek yang nyata.",
  },
  {
    jp: "曖昧な",
    reading: "あいまいな",
    meaning: "Tidak jelas, mendua",
    type: "adj-na",
    example: "曖昧な態度。",
    trans: "Sikap yang mendua.",
  },
  {
    jp: "明確な",
    reading: "めいかくな",
    meaning: "Jelas, tegas",
    type: "adj-na",
    example: "明確な方針。",
    trans: "Kebijakan yang jelas.",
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
    jp: "単純な",
    reading: "たんじゅんな",
    meaning: "Sederhana, simpel",
    type: "adj-na",
    example: "単純な構造。",
    trans: "Struktur yang sederhana.",
  },
  {
    jp: "深刻な",
    reading: "しんこくな",
    meaning: "Serius, parah",
    type: "adj-na",
    example: "深刻な問題。",
    trans: "Masalah yang serius.",
  },
  {
    jp: "緊急な",
    reading: "きんきゅうな",
    meaning: "Mendesak, darurat",
    type: "adj-na",
    example: "緊急な対応が必要だ。",
    trans: "Diperlukan respons mendesak.",
  },
  {
    jp: "慎重な",
    reading: "しんちょうな",
    meaning: "Hati-hati, berhati-hati",
    type: "adj-na",
    example: "慎重な判断。",
    trans: "Pertimbangan yang hati-hati.",
  },
  {
    jp: "大胆な",
    reading: "だいたんな",
    meaning: "Berani, nekat",
    type: "adj-na",
    example: "大胆な決断。",
    trans: "Keputusan yang berani.",
  },
  {
    jp: "繊細な",
    reading: "せんさいな",
    meaning: "Halus, sensitif",
    type: "adj-na",
    example: "繊細な感覚。",
    trans: "Kepekaan yang halus.",
  },
  {
    jp: "粗雑な",
    reading: "そざつな",
    meaning: "Kasar, asal-asalan",
    type: "adj-na",
    example: "粗雑な仕事。",
    trans: "Pekerjaan yang asal-asalan.",
  },
  {
    jp: "周到な",
    reading: "しゅうとうな",
    meaning: "Teliti, sangat matang",
    type: "adj-na",
    example: "周到な準備。",
    trans: "Persiapan yang sangat matang.",
  },
  {
    jp: "根本的な",
    reading: "こんぽんてきな",
    meaning: "Mendasar, fundamental",
    type: "adj-na",
    example: "根本的な解決。",
    trans: "Solusi yang mendasar.",
  },
  {
    jp: "抜本的な",
    reading: "ばっぽんてきな",
    meaning: "Radikal, menyeluruh",
    type: "adj-na",
    example: "抜本的な改革。",
    trans: "Reformasi yang menyeluruh.",
  },
  {
    jp: "画期的な",
    reading: "かっきてきな",
    meaning: "Revolusioner, terobosan",
    type: "adj-na",
    example: "画期的な発明。",
    trans: "Penemuan revolusioner.",
  },
  {
    jp: "独自な",
    reading: "どくじな",
    meaning: "Unik, khas",
    type: "adj-na",
    example: "独自な文化。",
    trans: "Budaya yang khas.",
  },
  {
    jp: "多様な",
    reading: "たような",
    meaning: "Beragam, bervariasi",
    type: "adj-na",
    example: "多様な意見。",
    trans: "Pendapat yang beragam.",
  },
  {
    jp: "均一な",
    reading: "きんいつな",
    meaning: "Seragam, rata",
    type: "adj-na",
    example: "均一な品質。",
    trans: "Kualitas yang seragam.",
  },
  {
    jp: "円滑な",
    reading: "えんかつな",
    meaning: "Lancar, mulus",
    type: "adj-na",
    example: "円滑な進行。",
    trans: "Jalannya yang lancar.",
  },
  {
    jp: "迅速な",
    reading: "じんそくな",
    meaning: "Cepat, sigap",
    type: "adj-na",
    example: "迅速な対応。",
    trans: "Respons yang sigap.",
  },
  {
    jp: "緻密な",
    reading: "ちみつな",
    meaning: "Cermat, teliti",
    type: "adj-na",
    example: "緻密な計画。",
    trans: "Rencana yang cermat.",
  },
  {
    jp: "強引な",
    reading: "ごういんな",
    meaning: "Memaksa, agresif",
    type: "adj-na",
    example: "強引な交渉。",
    trans: "Negosiasi yang memaksa.",
  },
  {
    jp: "露骨な",
    reading: "ろこつな",
    meaning: "Terang-terangan, blak-blakan",
    type: "adj-na",
    example: "露骨な批判。",
    trans: "Kritik yang blak-blakan.",
  },
  {
    jp: "卑劣な",
    reading: "ひれつな",
    meaning: "Pengecut, hina",
    type: "adj-na",
    example: "卑劣な行為。",
    trans: "Perbuatan yang hina.",
  },
  {
    jp: "高尚な",
    reading: "こうしょうな",
    meaning: "Luhur, tinggi",
    type: "adj-na",
    example: "高尚な趣味。",
    trans: "Hobi yang bernilai tinggi.",
  },
  {
    jp: "低俗な",
    reading: "ていぞくな",
    meaning: "Rendah, murahan",
    type: "adj-na",
    example: "低俗な番組。",
    trans: "Program yang murahan.",
  },
  {
    jp: "壮大な",
    reading: "そうだいな",
    meaning: "Megah, agung",
    type: "adj-na",
    example: "壮大な計画。",
    trans: "Rencana yang megah.",
  },
  {
    jp: "厳格な",
    reading: "げんかくな",
    meaning: "Ketat, keras",
    type: "adj-na",
    example: "厳格な規則。",
    trans: "Peraturan yang ketat.",
  },
  {
    jp: "寛大な",
    reading: "かんだいな",
    meaning: "Murah hati, toleran",
    type: "adj-na",
    example: "寛大な心。",
    trans: "Hati yang murah hati.",
  },
  {
    jp: "冷静な",
    reading: "れいせいな",
    meaning: "Tenang, kalem",
    type: "adj-na",
    example: "冷静な判断。",
    trans: "Pertimbangan yang tenang.",
  },
  {
    jp: "冷酷な",
    reading: "れいこくな",
    meaning: "Kejam, dingin",
    type: "adj-na",
    example: "冷酷な仕打ち。",
    trans: "Perlakuan yang kejam.",
  },
  {
    jp: "孤独な",
    reading: "こどくな",
    meaning: "Kesepian, sendirian",
    type: "adj-na",
    example: "孤独な生活。",
    trans: "Kehidupan yang kesepian.",
  },
  {
    jp: "有能な",
    reading: "ゆうのうな",
    meaning: "Kompeten, cakap",
    type: "adj-na",
    example: "有能な部下。",
    trans: "Bawahan yang cakap.",
  },
  {
    jp: "無能な",
    reading: "むのうな",
    meaning: "Tidak kompeten, tidak cakap",
    type: "adj-na",
    example: "無能な指導者。",
    trans: "Pemimpin yang tidak kompeten.",
  },
  {
    jp: "著名な",
    reading: "ちょめいな",
    meaning: "Terkenal, ternama",
    type: "adj-na",
    example: "著名な学者。",
    trans: "Ilmuwan yang ternama.",
  },
  {
    jp: "卓越した",
    reading: "たくえつした",
    meaning: "Unggul, luar biasa",
    type: "adj-na",
    example: "卓越した能力。",
    trans: "Kemampuan yang luar biasa.",
  },
  {
    jp: "普遍的な",
    reading: "ふへんてきな",
    meaning: "Universal, umum",
    type: "adj-na",
    example: "普遍的な価値。",
    trans: "Nilai yang universal.",
  },

  // Kata Benda N1
  {
    jp: "一帯",
    reading: "いったい",
    meaning: "Seluruh kawasan",
    type: "noun",
    example: "この一帯。",
    trans: "Seluruh kawasan ini.",
  },
  {
    jp: "一括",
    reading: "いっかつ",
    meaning: "Sekaligus",
    type: "noun",
    example: "一括払い。",
    trans: "Pembayaran sekaligus.",
  },
  {
    jp: "一瞬",
    reading: "いっしゅん",
    meaning: "Sekejap",
    type: "noun",
    example: "一瞬の出来事。",
    trans: "Kejadian sekejap.",
  },
  {
    jp: "退化",
    reading: "たいか",
    meaning: "Degenerasi",
    type: "noun",
    example: "機能が退化する。",
    trans: "Fungsi merosot.",
  },
  {
    jp: "達成",
    reading: "たっせい",
    meaning: "Pencapaian",
    type: "noun",
    example: "目標を達成する。",
    trans: "Mencapai target.",
  },
  {
    jp: "逸話",
    reading: "いつわ",
    meaning: "Anekdot",
    type: "noun",
    example: "面白い逸話。",
    trans: "Anekdot menarik.",
  },
  {
    jp: "所在",
    reading: "しょざい",
    meaning: "Keberadaan",
    type: "noun",
    example: "所在を確認する。",
    trans: "Mengonfirmasi keberadaan.",
  },
  {
    jp: "所有",
    reading: "しょゆう",
    meaning: "Kepemilikan",
    type: "noun",
    example: "土地を所有する。",
    trans: "Memiliki tanah.",
  },
  {
    jp: "自覚",
    reading: "じかく",
    meaning: "Kesadaran diri",
    type: "noun",
    example: "責任を自覚する。",
    trans: "Menyadari tanggung jawab.",
  },
  {
    jp: "自負",
    reading: "じふ",
    meaning: "Kebanggaan diri",
    type: "noun",
    example: "実力を自負する。",
    trans: "Bangga akan kemampuannya.",
  },
  {
    jp: "自慢",
    reading: "じまん",
    meaning: "Kebanggaan",
    type: "noun",
    example: "自慢の料理。",
    trans: "Masakan andalan.",
  },
  {
    jp: "自殺",
    reading: "じさつ",
    meaning: "Bunuh diri",
    type: "noun",
    example: "自殺を図る。",
    trans: "Mencoba bunuh diri.",
    isSensitive: true,
  },
  {
    jp: "自社",
    reading: "じしゃ",
    meaning: "Perusahaan sendiri",
    type: "noun",
    example: "自社製品。",
    trans: "Produk perusahaan sendiri.",
  },
  {
    jp: "自然",
    reading: "しぜん",
    meaning: "Alam",
    type: "noun",
    example: "自然を守る。",
    trans: "Melindungi alam.",
  },
  {
    jp: "自分",
    reading: "じぶん",
    meaning: "Diri sendiri",
    type: "noun",
    example: "自分を信じる。",
    trans: "Percaya pada diri sendiri.",
  },
  {
    jp: "自由",
    reading: "じゆう",
    meaning: "Kebebasan",
    type: "noun",
    example: "自由な時間。",
    trans: "Waktu bebas.",
  },
  {
    jp: "自律",
    reading: "じりつ",
    meaning: "Otonomi",
    type: "noun",
    example: "自律した行動。",
    trans: "Tindakan otonom.",
  },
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

  // ── Kata Benda Tambahan N1 (nouns) ──
  {
    jp: "概念",
    reading: "がいねん",
    meaning: "Konsep, gagasan",
    type: "noun",
    example: "抽象的な概念。",
    trans: "Konsep yang abstrak.",
  },
  {
    jp: "観点",
    reading: "かんてん",
    meaning: "Sudut pandang",
    type: "noun",
    example: "別の観点から見る。",
    trans: "Melihat dari sudut pandang lain.",
  },
  {
    jp: "根拠",
    reading: "こんきょ",
    meaning: "Dasar, alasan yang kuat",
    type: "noun",
    example: "根拠のない主張。",
    trans: "Pernyataan tanpa dasar.",
  },
  {
    jp: "傾向",
    reading: "けいこう",
    meaning: "Kecenderungan, tren",
    type: "noun",
    example: "近年の傾向。",
    trans: "Kecenderungan belakangan ini.",
  },
  {
    jp: "課題",
    reading: "かだい",
    meaning: "Tugas, isu",
    type: "noun",
    example: "重要な課題。",
    trans: "Isu yang penting.",
  },
  {
    jp: "矛盾",
    reading: "むじゅん",
    meaning: "Kontradiksi, pertentangan",
    type: "noun",
    example: "矛盾が生じる。",
    trans: "Kontradiksi muncul.",
  },
  {
    jp: "前提",
    reading: "ぜんてい",
    meaning: "Prasyarat, asumsi awal",
    type: "noun",
    example: "前提条件。",
    trans: "Prasyarat.",
  },
  {
    jp: "妥当性",
    reading: "だとうせい",
    meaning: "Validitas, kesesuaian",
    type: "noun",
    example: "妥当性を検討する。",
    trans: "Mengevaluasi kesesuaian.",
  },
  {
    jp: "論理",
    reading: "ろんり",
    meaning: "Logika",
    type: "noun",
    example: "論理的な思考。",
    trans: "Pemikiran yang logis.",
  },
  {
    jp: "因果",
    reading: "いんが",
    meaning: "Hubungan sebab-akibat",
    type: "noun",
    example: "因果関係。",
    trans: "Hubungan sebab-akibat.",
  },
  {
    jp: "手段",
    reading: "しゅだん",
    meaning: "Cara, sarana",
    type: "noun",
    example: "有効な手段。",
    trans: "Cara yang efektif.",
  },
  {
    jp: "背景",
    reading: "はいけい",
    meaning: "Latar belakang",
    type: "noun",
    example: "歴史的背景。",
    trans: "Latar belakang sejarah.",
  },
  {
    jp: "本質",
    reading: "ほんしつ",
    meaning: "Inti, hakikat",
    type: "noun",
    example: "問題の本質。",
    trans: "Inti dari masalah.",
  },
  {
    jp: "状況",
    reading: "じょうきょう",
    meaning: "Situasi, kondisi",
    type: "noun",
    example: "現在の状況。",
    trans: "Kondisi saat ini.",
  },
  {
    jp: "制度",
    reading: "せいど",
    meaning: "Sistem, lembaga",
    type: "noun",
    example: "社会制度。",
    trans: "Sistem sosial.",
  },
  {
    jp: "政策",
    reading: "せいさく",
    meaning: "Kebijakan",
    type: "noun",
    example: "経済政策。",
    trans: "Kebijakan ekonomi.",
  },
  {
    jp: "権限",
    reading: "けんげん",
    meaning: "Wewenang, kekuasaan",
    type: "noun",
    example: "権限を与える。",
    trans: "Memberikan wewenang.",
  },
  {
    jp: "義務",
    reading: "ぎむ",
    meaning: "Kewajiban",
    type: "noun",
    example: "社会的義務。",
    trans: "Kewajiban sosial.",
  },
  {
    jp: "権利",
    reading: "けんり",
    meaning: "Hak",
    type: "noun",
    example: "基本的権利。",
    trans: "Hak dasar.",
  },
  {
    jp: "責務",
    reading: "せきむ",
    meaning: "Tanggung jawab",
    type: "noun",
    example: "責務を果たす。",
    trans: "Menjalankan tanggung jawab.",
  },
  {
    jp: "格差",
    reading: "かくさ",
    meaning: "Kesenjangan, ketimpangan",
    type: "noun",
    example: "経済的格差。",
    trans: "Kesenjangan ekonomi.",
  },
  {
    jp: "偏見",
    reading: "へんけん",
    meaning: "Prasangka, bias",
    type: "noun",
    example: "偏見を持つ。",
    trans: "Memiliki prasangka.",
  },
  {
    jp: "倫理",
    reading: "りんり",
    meaning: "Etika, moralitas",
    type: "noun",
    example: "倫理的問題。",
    trans: "Masalah etis.",
  },
  {
    jp: "慣習",
    reading: "かんしゅう",
    meaning: "Kebiasaan, tradisi",
    type: "noun",
    example: "社会的慣習。",
    trans: "Kebiasaan sosial.",
  },
  {
    jp: "概要",
    reading: "がいよう",
    meaning: "Ringkasan, gambaran umum",
    type: "noun",
    example: "報告の概要。",
    trans: "Ringkasan laporan.",
  },
  {
    jp: "展望",
    reading: "てんぼう",
    meaning: "Prospek, pandangan ke depan",
    type: "noun",
    example: "将来の展望。",
    trans: "Prospek masa depan.",
  },
  {
    jp: "方針",
    reading: "ほうしん",
    meaning: "Kebijakan, arah",
    type: "noun",
    example: "基本方針。",
    trans: "Kebijakan dasar.",
  },
  {
    jp: "基盤",
    reading: "きばん",
    meaning: "Fondasi, landasan",
    type: "noun",
    example: "経済的基盤。",
    trans: "Fondasi ekonomi.",
  },
  {
    jp: "促進",
    reading: "そくしん",
    meaning: "Promosi, pemajuan",
    type: "noun",
    example: "経済促進。",
    trans: "Promosi ekonomi.",
  },
  {
    jp: "抑制",
    reading: "よくせい",
    meaning: "Pengendalian, pembatasan",
    type: "noun",
    example: "感情の抑制。",
    trans: "Mengendalikan emosi.",
  },
  {
    jp: "均衡",
    reading: "きんこう",
    meaning: "Keseimbangan, ekuilibrium",
    type: "noun",
    example: "均衡を保つ。",
    trans: "Mempertahankan keseimbangan.",
  },
  {
    jp: "摩擦",
    reading: "まさつ",
    meaning: "Gesekan, konflik",
    type: "noun",
    example: "貿易摩擦。",
    trans: "Konflik perdagangan.",
  },
  {
    jp: "妥協",
    reading: "だきょう",
    meaning: "Kompromi",
    type: "noun",
    example: "妥協点を探す。",
    trans: "Mencari kompromi.",
  },
  {
    jp: "葛藤",
    reading: "かっとう",
    meaning: "Konflik batin, pertentangan",
    type: "noun",
    example: "内面の葛藤。",
    trans: "Konflik batin.",
  },
  {
    jp: "転換",
    reading: "てんかん",
    meaning: "Perubahan arah, transisi",
    type: "noun",
    example: "政策の転換。",
    trans: "Perubahan arah kebijakan.",
  },
  {
    jp: "革新",
    reading: "かくしん",
    meaning: "Inovasi, reformasi",
    type: "noun",
    example: "技術革新。",
    trans: "Inovasi teknologi.",
  },
  {
    jp: "普及",
    reading: "ふきゅう",
    meaning: "Penyebaran, popularisasi",
    type: "noun",
    example: "スマホの普及。",
    trans: "Penyebaran smartphone.",
  },
  {
    jp: "縮小",
    reading: "しゅくしょう",
    meaning: "Pengecilan, pengurangan",
    type: "noun",
    example: "規模の縮小。",
    trans: "Pengurangan skala.",
  },
  {
    jp: "拡大",
    reading: "かくだい",
    meaning: "Perluasan, ekspansi",
    type: "noun",
    example: "事業の拡大。",
    trans: "Ekspansi bisnis.",
  },
  {
    jp: "合意",
    reading: "ごうい",
    meaning: "Kesepakatan, konsensus",
    type: "noun",
    example: "合意に達する。",
    trans: "Mencapai kesepakatan.",
  },
  {
    jp: "懸念",
    reading: "けねん",
    meaning: "Kekhawatiran, keprihatinan",
    type: "noun",
    example: "安全への懸念。",
    trans: "Kekhawatiran terhadap keamanan.",
  },
  {
    jp: "貢献",
    reading: "こうけん",
    meaning: "Kontribusi",
    type: "noun",
    example: "社会への貢献。",
    trans: "Kontribusi kepada masyarakat.",
  },
  {
    jp: "障害",
    reading: "しょうがい",
    meaning: "Hambatan, halangan",
    type: "noun",
    example: "障害を乗り越える。",
    trans: "Mengatasi hambatan.",
  },
  {
    jp: "抵抗",
    reading: "ていこう",
    meaning: "Perlawanan, resistensi",
    type: "noun",
    example: "強い抵抗。",
    trans: "Perlawanan yang kuat.",
  },
  {
    jp: "混乱",
    reading: "こんらん",
    meaning: "Kekacauan, kebingungan",
    type: "noun",
    example: "社会の混乱。",
    trans: "Kekacauan sosial.",
  },
  {
    jp: "秩序",
    reading: "ちつじょ",
    meaning: "Ketertiban, tatanan",
    type: "noun",
    example: "社会秩序。",
    trans: "Ketertiban sosial.",
  },
  {
    jp: "危機",
    reading: "きき",
    meaning: "Krisis, bahaya",
    type: "noun",
    example: "経済的危機。",
    trans: "Krisis ekonomi.",
  },
  {
    jp: "需要",
    reading: "じゅよう",
    meaning: "Permintaan, kebutuhan",
    type: "noun",
    example: "需要が増す。",
    trans: "Permintaan meningkat.",
  },
  {
    jp: "供給",
    reading: "きょうきゅう",
    meaning: "Pasokan, penyediaan",
    type: "noun",
    example: "供給が不足する。",
    trans: "Pasokan berkurang.",
  },
  {
    jp: "分析",
    reading: "ぶんせき",
    meaning: "Analisis",
    type: "noun",
    example: "データ分析。",
    trans: "Analisis data.",
  },
  {
    jp: "評価",
    reading: "ひょうか",
    meaning: "Penilaian, evaluasi",
    type: "noun",
    example: "高い評価。",
    trans: "Penilaian yang tinggi.",
  },

  // Kata Keterangan N1
  {
    jp: "一斉に",
    reading: "いっせいに",
    meaning: "Serempak",
    type: "adv",
    example: "一斉に始まる。",
    trans: "Mulai serempak.",
  },
  {
    jp: "一律",
    reading: "いちりつ",
    meaning: "Seragam, sama rata",
    type: "adv",
    example: "一律に扱う。",
    trans: "Memperlakukan sama rata.",
  },
  {
    jp: "陰で",
    reading: "かげで",
    meaning: "Diam-diam",
    type: "adv",
    example: "陰で支える。",
    trans: "Mendukung diam-diam.",
  },
  {
    jp: "一気に",
    reading: "いっきに",
    meaning: "Sekaligus",
    type: "adv",
    example: "一気に飲む。",
    trans: "Minum sekaligus.",
  },
  {
    jp: "一挙",
    reading: "いっきょ",
    meaning: "Sekaligus",
    type: "adv",
    example: "一挙に解決する。",
    trans: "Selesaikan sekaligus.",
  },
  {
    jp: "一層",
    reading: "いっそう",
    meaning: "Lebih",
    type: "adv",
    example: "一層努力する。",
    trans: "Berusaha lebih.",
  },
  {
    jp: "一度に",
    reading: "いちどに",
    meaning: "Sekaligus",
    type: "adv",
    example: "一度に全部食べる。",
    trans: "Makan semuanya sekaligus.",
  },
  {
    jp: "一体",
    reading: "いったい",
    meaning: "Satu kesatuan",
    type: "adv",
    example: "一体となる。",
    trans: "Menjadi satu.",
  },
];

// ==================== KANJI N1 ====================
const KANJI_DATA = [
  {
    char: "掃",
    on: "ソウ",
    kun: "は",
    meaning: "Menyapu",
    examples: ["一掃 - memberantas"],
  },
  {
    char: "貫",
    on: "カン",
    kun: "つらぬ",
    meaning: "Menembus",
    examples: ["一貫 - konsisten"],
  },
  {
    char: "括",
    on: "カツ",
    kun: "くく",
    meaning: "Mengelompokkan",
    examples: ["一括 - sekaligus"],
  },
  {
    char: "斉",
    on: "セイ",
    kun: "ひと",
    meaning: "Bersamaan",
    examples: ["一斉 - serempak"],
  },
  {
    char: "瞬",
    on: "シュン",
    kun: "またた",
    meaning: "Sekejap",
    examples: ["一瞬 - sekejap"],
  },
  {
    char: "律",
    on: "リツ",
    kun: "",
    meaning: "Hukum",
    examples: ["一律 - seragam"],
  },
  {
    char: "逸",
    on: "イツ",
    kun: "そ",
    meaning: "Menyimpang",
    examples: ["逸れる - menyimpang"],
  },
  {
    char: "営",
    on: "エイ",
    kun: "いとな",
    meaning: "Bisnis",
    examples: ["営む - menjalankan"],
  },
  {
    char: "臆",
    on: "オク",
    kun: "",
    meaning: "Takut",
    examples: ["臆する - takut"],
  },
  {
    char: "追",
    on: "ツイ",
    kun: "お",
    meaning: "Mengejar",
    examples: ["追及 - menyelidiki"],
  },
  {
    char: "脱",
    on: "ダツ",
    kun: "ぬ",
    meaning: "Melepas",
    examples: ["脱出 - melarikan diri"],
  },
  {
    char: "奪",
    on: "ダツ",
    kun: "うば",
    meaning: "Merampas",
    examples: ["奪取 - perebutan"],
  },
  {
    char: "著",
    on: "チョ",
    kun: "いちじる",
    meaning: "Mencolok",
    examples: ["著しい - mencolok"],
  },
  {
    char: "丸",
    on: "ガン",
    kun: "まる",
    meaning: "Bulat",
    examples: ["一丸 - bersatu"],
  },
  {
    char: "気",
    on: "キ",
    kun: "",
    meaning: "Semangat",
    examples: ["一気に - sekaligus"],
  },
  {
    char: "挙",
    on: "キョ",
    kun: "あ",
    meaning: "Mengangkat",
    examples: ["一挙 - sekaligus"],
  },
  {
    char: "筋",
    on: "キン",
    kun: "すじ",
    meaning: "Otot",
    examples: ["一筋 - satu garis"],
  },
  {
    char: "層",
    on: "ソウ",
    kun: "",
    meaning: "Lapisan",
    examples: ["一層 - lebih"],
  },
  {
    char: "体",
    on: "タイ",
    kun: "からだ",
    meaning: "Tubuh",
    examples: ["一体 - satu kesatuan"],
  },
  {
    char: "致",
    on: "チ",
    kun: "いた",
    meaning: "Menimbulkan",
    examples: ["一致 - cocok"],
  },
  {
    char: "手",
    on: "シュ",
    kun: "て",
    meaning: "Tangan",
    examples: ["一手 - satu tangan"],
  },
  {
    char: "度",
    on: "ド",
    kun: "たび",
    meaning: "Kali",
    examples: ["一度に - sekaligus"],
  },
  {
    char: "部",
    on: "ブ",
    kun: "",
    meaning: "Bagian",
    examples: ["一部 - sebagian"],
  },
  {
    char: "望",
    on: "ボウ",
    kun: "のぞ",
    meaning: "Berharap",
    examples: ["一望 - pemandangan"],
  },
  {
    char: "目",
    on: "モク",
    kun: "め",
    meaning: "Mata",
    examples: ["一目 - satu pandang"],
  },
  {
    char: "覧",
    on: "ラン",
    kun: "",
    meaning: "Melihat",
    examples: ["一覧 - daftar"],
  },
  {
    char: "流",
    on: "リュウ",
    kun: "なが",
    meaning: "Mengalir",
    examples: ["一流 - kelas satu"],
  },
  {
    char: "在",
    on: "ザイ",
    kun: "あ",
    meaning: "Keberadaan",
    examples: ["所在 - keberadaan"],
  },
  {
    char: "有",
    on: "ユウ",
    kun: "あ",
    meaning: "Memiliki",
    examples: ["所有 - kepemilikan"],
  },
  {
    char: "覚",
    on: "カク",
    kun: "おぼ",
    meaning: "Ingat",
    examples: ["自覚 - kesadaran"],
  },
  {
    char: "負",
    on: "フ",
    kun: "ま",
    meaning: "Kalah",
    examples: ["自負 - kebanggaan"],
  },
  {
    char: "慢",
    on: "マン",
    kun: "",
    meaning: "Sombong",
    examples: ["自慢 - kebanggaan"],
  },
  {
    char: "殺",
    on: "サツ",
    kun: "ころ",
    meaning: "Membunuh",
    examples: ["自殺 - bunuh diri"],
  },
  {
    char: "社",
    on: "シャ",
    kun: "やしろ",
    meaning: "Perusahaan",
    examples: ["自社 - perusahaan sendiri"],
  },
  {
    char: "然",
    on: "ゼン",
    kun: "",
    meaning: "Alam",
    examples: ["自然 - alam"],
  },
  {
    char: "分",
    on: "ブン",
    kun: "わ",
    meaning: "Bagian",
    examples: ["自分 - diri sendiri"],
  },
  {
    char: "由",
    on: "ユウ",
    kun: "よし",
    meaning: "Sebab",
    examples: ["自由 - kebebasan"],
  },
];

// ==================== GRAMMAR N1 ====================
const GRAMMAR_DATA = [
  {
    pattern: "〜あっての",
    meaning: "Karena adanya ~",
    example: "家族あっての私です。",
    trans: "Saya ada karena keluarga.",
  },
  {
    pattern: "〜いかんで",
    meaning: "Tergantung pada ~",
    example: "結果いかんで判断する。",
    trans: "Menilai tergantung hasil.",
  },
  {
    pattern: "〜うえで",
    meaning: "Setelah ~",
    example: "確認したうえで送信する。",
    trans: "Kirim setelah konfirmasi.",
  },
  {
    pattern: "〜うえに",
    meaning: "Selain itu",
    example: "遅れたうえに、忘れ物もした。",
    trans: "Selain terlambat, juga lupa barang.",
  },
  {
    pattern: "〜おかげで",
    meaning: "Berkat ~",
    example: "先生のおかげで合格した。",
    trans: "Berkat guru, lulus.",
  },
  {
    pattern: "〜かぎり",
    meaning: "Selama ~",
    example: "元気なかぎり頑張る。",
    trans: "Berusaha selama sehat.",
  },
  {
    pattern: "〜がたい",
    meaning: "Sulit untuk ~",
    example: "信じがたい話。",
    trans: "Cerita sulit dipercaya.",
  },
  {
    pattern: "〜かと思うと",
    meaning: "Setelah ~ ternyata",
    example: "寝たかと思うと起きた。",
    trans: "Baru tidur sudah bangun.",
  },
  {
    pattern: "〜かねない",
    meaning: "Mungkin terjadi",
    example: "事故を起こしかねない。",
    trans: "Mungkin menyebabkan kecelakaan.",
  },
  {
    pattern: "〜かねる",
    meaning: "Tidak bisa ~",
    example: "承諾しかねる。",
    trans: "Tidak bisa menyetujui.",
  },
  {
    pattern: "〜からこそ",
    meaning: "Justru karena",
    example: "努力したからこそ成功した。",
    trans: "Justru karena usaha, sukses.",
  },
  {
    pattern: "〜からして",
    meaning: "Bahkan dari ~",
    example: "態度からして怪しい。",
    trans: "Bahkan dari sikapnya mencurigakan.",
  },
  {
    pattern: "〜きる",
    meaning: "Selesai ~",
    example: "食べきる。",
    trans: "Menghabiskan makanan.",
  },
  {
    pattern: "〜ぐらいなら",
    meaning: "Lebih baik ~ dari pada",
    example: "死ぬぐらいなら負けない。",
    trans: "Lebih baik tidak kalah dari pada mati.",
  },
  {
    pattern: "〜げ",
    meaning: "Sepertinya ~",
    example: "悲しげな顔。",
    trans: "Wajah sepertinya sedih.",
  },
  {
    pattern: "〜こそ",
    meaning: "Justru ~",
    example: "これこそチャンスだ。",
    trans: "Ini justru kesempatan.",
  },
  {
    pattern: "〜ことから",
    meaning: "Karena ~",
    example: "名前が似ていることから間違えた。",
    trans: "Salah karena nama mirip.",
  },
  {
    pattern: "〜ことだから",
    meaning: "Karena biasanya ~",
    example: "彼のことだから大丈夫。",
    trans: "Karena biasanya dia, pasti ok.",
  },
  {
    pattern: "〜ことに",
    meaning: "Hal yang ~",
    example: "驚いたことに、彼が来た。",
    trans: "Yang mengejutkan, dia datang.",
  },
  {
    pattern: "〜さい",
    meaning: "Pada saat ~",
    example: "今回の際には注意する。",
    trans: "Hati-hati saat kali ini.",
  },
  {
    pattern: "〜さえ〜ば",
    meaning: "Asalkan ~",
    example: "時間さえあればできる。",
    trans: "Asal ada waktu, bisa.",
  },
  {
    pattern: "〜ずにはいられない",
    meaning: "Tidak bisa tidak ~",
    example: "笑わずにはいられない。",
    trans: "Tidak bisa tidak tertawa.",
  },
  {
    pattern: "〜せいで",
    meaning: "Akibat ~",
    example: "雨のせいで遅れた。",
    trans: "Terlambat akibat hujan.",
  },
  {
    pattern: "〜そばから",
    meaning: "Begitu ~ langsung",
    example: "覚えるそばから忘れる。",
    trans: "Begitu hafal langsung lupa.",
  },
  {
    pattern: "〜たとえ〜ても",
    meaning: "Meskipun ~",
    example: "たとえ雨が降っても行く。",
    trans: "Meskipun hujan, tetap pergi.",
  },
  {
    pattern: "〜つつ",
    meaning: "Sambil ~",
    example: "歩きつつ考える。",
    trans: "Berpikir sambil berjalan.",
  },
  {
    pattern: "〜であれ",
    meaning: "Meskipun ~",
    example: "誰であれ関係ない。",
    trans: "Siapa pun tidak peduli.",
  },
  {
    pattern: "〜ということだ",
    meaning: "Artinya ~",
    example: "つまり失敗したということだ。",
    trans: "Artinya gagal.",
  },
  {
    pattern: "〜とは限らない",
    meaning: "Belum tentu ~",
    example: "高いとは限らない。",
    trans: "Belum tentu mahal.",
  },
  {
    pattern: "〜に限って",
    meaning: "Khusus ~",
    example: "今日に限って遅刻した。",
    trans: "Khusus hari ini terlambat.",
  },
  {
    pattern: "〜に違いない",
    meaning: "Pasti ~",
    example: "彼は来るに違いない。",
    trans: "Dia pasti datang.",
  },
];

// ==================== LATIHAN MEMBACA ====================
const READING_DATA = [
  {
    title: "テクノロジーと人間関係",
    text: "現代社会では、テクノロジーの発展が人間関係に大きな影響を与えています。SNSの普及により、遠くにいる人とも簡単に繋がれるようになりました。しかしその一方で、対面でのコミュニケーションが減少しているという問題もあります。",
    questions: [
      {
        text: "テクノロジーの発展によるプラスの影響は何ですか？",
        options: [
          "対面コミュニケーションの増加",
          "遠くの人と繋がれる",
          "仕事の効率低下",
          "プライバシーの保護",
        ],
        correct: 1,
      },
      {
        text: "この文章で指摘されている問題点は何ですか？",
        options: [
          "SNSの使い方が難しい",
          "対面コミュニケーションの減少",
          "テクノロジーが高価",
          "情報が多すぎる",
        ],
        correct: 1,
      },
    ],
  },
  {
    title: "環境問題と経済成長",
    text: "環境保護と経済成長は、しばしば相反する目標とされてきました。しかし、近年では再生可能エネルギー技術の発展により、両立が可能になりつつあります。企業の社会的責任も問われています。",
    questions: [
      {
        text: "この文章の内容と合っているものは？",
        options: [
          "環境保護と経済成長は両立不可能",
          "再生可能エネルギーが解決策の一つ",
          "企業の責任は問われていない",
          "技術の発展は必要ない",
        ],
        correct: 1,
      },
    ],
  },
  {
    title: "グローバル化と文化",
    text: "グローバル化が進む現代、異なる文化を理解することの重要性が増しています。国際ビジネスでは、相手の文化を尊重することが成功の鍵となります。また、自国の文化を発信することも大切です。",
    questions: [
      {
        text: "国際ビジネスで成功する鍵は何ですか？",
        options: [
          "英語が話せること",
          "相手の文化を尊重すること",
          "多くの国に行くこと",
          "最新技術を使うこと",
        ],
        correct: 1,
      },
    ],
  },
];

// ==================== STORAGE ====================
let progress = JSON.parse(localStorage.getItem("n1_progress")) || {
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
      if (btn.dataset.tab === "reading") renderReading();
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
const TYPE_LABELS = {
  verb: { si: "Kata Kerja", jp: "動詞", color: "#f72585" },
  "adj-i": { si: "Kata Sifat い", jp: "形容詞", color: "#4cc9f0" },
  "adj-na": { si: "Kata Sifat な", jp: "形容動詞", color: "#7209b7" },
  noun: { si: "Kata Benda", jp: "名詞", color: "#06d6a0" },
  adv: { si: "Kata Keterangan", jp: "副詞", color: "#ffd166" },
};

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

  // Update count badge
  const countEl = document.getElementById("vocab-count");
  if (countEl) countEl.innerText = `${filtered.length} kata`;

  container.innerHTML = filtered
    .map((v) => {
      const tinfo = TYPE_LABELS[v.type] || {
        si: v.type,
        jp: "",
        color: "#888",
      };
      const learned = progress.learnedVocab.includes(v.jp);
      return `
    <div class="vocab-card ${learned ? "learned" : ""}">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.35rem;">
        <div class="vocab-jp">${v.jp}</div>
        <span style="font-size:0.68rem;padding:0.15rem 0.55rem;border-radius:12px;border:1px solid ${tinfo.color};color:${tinfo.color};white-space:nowrap;">${tinfo.si} ${tinfo.jp}</span>
      </div>
      <div class="vocab-reading">${v.reading}</div>
      <div class="vocab-meaning">${v.meaning}</div>
      <div class="vocab-example" style="font-size:0.75rem;color:#888;margin-top:0.5rem;">例: ${v.example}</div>
      <button class="btn-learn" onclick="toggleLearn('vocab','${v.jp.replace(/'/g, "\\'")}')">
        ${learned ? "✓ Sudah" : "+ Tandai"}
      </button>
    </div>`;
    })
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
      <div style="font-size:0.7rem;color:#888;">${k.examples.join(", ")}</div>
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
  const countEl = document.getElementById("bunpou-count");
  if (countEl) countEl.innerText = `${filtered.length} pola`;
}

function toggleLearn(type, id) {
  let arr;
  if (type === "vocab") arr = progress.learnedVocab;
  else if (type === "kanji") arr = progress.learnedKanji;
  else arr = progress.learnedGrammar;

  const idx = arr.indexOf(id);
  if (idx === -1) arr.push(id);
  else arr.splice(idx, 1);

  localStorage.setItem("n1_progress", JSON.stringify(progress));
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
      <h3 class="reading-title">${reading.title}</h3>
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
