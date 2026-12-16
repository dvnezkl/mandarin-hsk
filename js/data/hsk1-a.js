/* =========================================================
   HSK 1 (standar HSK 3.0, 300 kata) — Unit 1–8
   Format kata  : [hanzi, pinyin (spasi per suku kata), arti (ID), jenis kata]
   Format contoh: [hanzi bertoken (dipisah spasi), pinyin, arti]
   Format kuis  : [soal, [jawaban BENAR, salah, salah], penjelasan]
   Format salah : [kalimat salah, kalimat benar, alasan]
   ========================================================= */
window.HSK = window.HSK || {};
HSK.units = HSK.units || [];

HSK.units.push(
/* ---------------------------------------------------- UNIT 1 */
{
  id: "h1u01", level: 1, no: 1, icon: "👋",
  title: "Halo! Salam & Kata Ganti",
  goal: "Menyapa, berterima kasih, minta maaf, dan menjawab ya/tidak dengan 是 / 不 / 吗.",
  words: [
    ["你好","nǐ hǎo","halo; apa kabar","frasa"],
    ["你","nǐ","kamu","pron"],
    ["您","nín","Anda (sopan)","pron"],
    ["我","wǒ","saya; aku","pron"],
    ["他","tā","dia (laki-laki)","pron"],
    ["她","tā","dia (perempuan)","pron"],
    ["它","tā","ia (benda/hewan)","pron"],
    ["们","men","penanda jamak (untuk orang)","part"],
    ["我们","wǒ men","kami; kita","pron"],
    ["你们","nǐ men","kalian","pron"],
    ["他们","tā men","mereka (laki-laki/campuran)","pron"],
    ["她们","tā men","mereka (perempuan)","pron"],
    ["它们","tā men","mereka (benda/hewan)","pron"],
    ["谢谢","xiè xie","terima kasih","v"],
    ["不客气","bú kè qi","sama-sama","frasa"],
    ["对不起","duì bu qǐ","maaf","frasa"],
    ["没关系","méi guān xi","tidak apa-apa","frasa"],
    ["没事","méi shì","tidak masalah; tidak apa-apa","frasa"],
    ["再见","zài jiàn","sampai jumpa","frasa"],
    ["请","qǐng","silakan; tolong; mengundang","v"],
    ["请问","qǐng wèn","permisi, boleh tanya…","frasa"],
    ["喂","wéi","halo (di telepon)","int"],
    ["好","hǎo","baik; bagus","adj"],
    ["是","shì","adalah; ya","v"],
    ["不","bù","tidak; bukan","adv"],
    ["吗","ma","partikel tanya ya/tidak","part"]
  ],
  grammar: [
    { id: "g-shi", title: "Kalimat 是 — \"A adalah B\"",
      formula: "S + 是 + N",
      explain: "是 menghubungkan dua kata benda (seperti \"=\" dalam persamaan). Kata kerja Mandarin tidak berubah bentuk: tidak ada konjugasi, tidak ada tenses.",
      examples: [
        ["我 是 学生 。","Wǒ shì xuésheng.","Saya (adalah) pelajar."],
        ["他 是 老师 。","Tā shì lǎoshī.","Dia (adalah) guru."],
        ["我们 是 朋友 。","Wǒmen shì péngyou.","Kami (adalah) teman."]
      ],
      mistakes: [["我是很好。","我很好。","是 hanya untuk kata benda, BUKAN untuk kata sifat."]],
      quiz: [
        ["我 ___ 学生。",["是","吗","不"],"S + 是 + N"],
        ["她 ___ 老师。",["是","们","好"],"是 menghubungkan subjek dengan kata benda."]
      ] },
    { id: "g-ma", title: "Pertanyaan ya/tidak dengan 吗",
      formula: "Kalimat + 吗 ?",
      explain: "Ubah kalimat pernyataan menjadi pertanyaan cukup dengan menambah 吗 di akhir. Urutan kata TIDAK berubah. Jawab dengan mengulang kata kerjanya (是 / 不是).",
      examples: [
        ["你 是 学生 吗 ？","Nǐ shì xuésheng ma?","Apakah kamu pelajar?"],
        ["你 好 吗 ？","Nǐ hǎo ma?","Apa kabarmu? (Kamu baik?)"],
        ["他 是 老师 吗 ？","Tā shì lǎoshī ma?","Apakah dia guru?"]
      ],
      mistakes: [["吗你是学生？","你是学生吗？","吗 selalu di AKHIR kalimat."]],
      quiz: [
        ["你是老师 ___？",["吗","不","是"],"吗 di akhir = pertanyaan ya/tidak."],
        ["Jawaban singkat untuk 你是学生吗? (ya):",["是。","吗。","好的吗。"],"Ulangi kata kerjanya: 是."]
      ] },
    { id: "g-bu", title: "Negasi dengan 不",
      formula: "S + 不 + V/Adj",
      explain: "不 diletakkan TEPAT sebelum kata kerja/sifat untuk menegasikan. Nada 不 (bù) berubah menjadi bú bila diikuti nada 4: 不是 = bú shì.",
      examples: [
        ["我 不 是 老师 。","Wǒ bú shì lǎoshī.","Saya bukan guru."],
        ["她 不 是 中国 人 。","Tā bú shì Zhōngguó rén.","Dia bukan orang Tiongkok."],
        ["不 客气 。","Bú kèqi.","Sama-sama."]
      ],
      mistakes: [["我是不老师。","我不是老师。","不 harus SEBELUM kata kerja 是."]],
      quiz: [
        ["我 ___ 是学生。(bukan)",["不","吗","们"],"不 sebelum kata kerja."],
        ["Pinyin yang benar untuk 不是:",["bú shì","bù shì","bǔ shì"],"不 + nada 4 → bú."]
      ] },
    { id: "g-men", title: "Kata ganti & jamak 们",
      formula: "Pron + 们 = jamak",
      explain: "我/你/他 + 们 = kami/kalian/mereka. Ketiga \"tā\" (他/她/它) diucapkan sama, hanya tulisannya berbeda. 您 adalah \"kamu\" yang sopan — tidak dipakai dengan 们 dalam percakapan biasa.",
      examples: [
        ["你们 好 ！","Nǐmen hǎo!","Halo, kalian!"],
        ["他们 是 学生 。","Tāmen shì xuésheng.","Mereka pelajar."],
        ["您 好 ！","Nín hǎo!","Halo (sopan)!"]
      ],
      mistakes: [["我们们是朋友。","我们是朋友。","们 cukup sekali."]],
      quiz: [
        ["\"Kalian\" dalam Mandarin:",["你们","我们","他们"],"你 + 们."],
        ["Sapaan sopan untuk guru/orang tua:",["您好","你们好","它好"],"您 = Anda."]
      ] },
    { id: "g-wei", title: "喂 & kalimat tanpa subjek",
      formula: "喂！   |   谢谢！   |   再见！",
      explain: "Silabus HSK 1 memuat 喂 sebagai kata seru (#27) dan kalimat tanpa pola subjek–predikat (#45). Artinya satu kata atau frasa saja bisa menjadi kalimat utuh, misalnya salam, terima kasih, atau 喂 saat mengangkat telepon (CC-CEDICT: 喂 wéi = hello, when answering the phone).",
      examples: [
        ["喂 ， 你好 ！", "Wéi, nǐ hǎo!", "Halo (di telepon), halo!"],
        ["谢谢 ！", "Xièxie!", "Terima kasih!"],
        ["再见 ！", "Zàijiàn!", "Sampai jumpa!"]
      ],
      mistakes: [],
      quiz: [
        ["Mengangkat telepon: ___ ，你好！", ["喂", "吗", "呢"], "喂 = halo saat menjawab telepon."],
        ["“谢谢！” adalah…", ["kalimat utuh tanpa subjek", "kalimat yang salah", "pertanyaan"], "Satu kata pun bisa jadi kalimat (silabus #45)."]
      ] }
  ],
  dialogue: {
    title: "Pertemuan pertama di kampus",
    lines: [
      ["A","你好！","Nǐ hǎo!","Halo!"],
      ["B","你好！你是学生吗？","Nǐ hǎo! Nǐ shì xuésheng ma?","Halo! Kamu pelajar?"],
      ["A","是，我是学生。你呢？","Shì, wǒ shì xuésheng. Nǐ ne?","Ya, saya pelajar. Kamu?"],
      ["B","我不是学生，我是老师。","Wǒ bú shì xuésheng, wǒ shì lǎoshī.","Saya bukan pelajar, saya guru."],
      ["A","对不起！老师好！","Duìbuqǐ! Lǎoshī hǎo!","Maaf! Selamat pagi, Pak/Bu Guru!"],
      ["B","没关系。再见！","Méi guānxi. Zàijiàn!","Tidak apa-apa. Sampai jumpa!"]
    ],
    questions: [
      ["A adalah…",["pelajar","guru","dokter"]],
      ["B adalah…",["guru","pelajar","teman A"]],
      ["Mengapa A berkata 对不起?",["Karena salah mengira B pelajar","Karena terlambat","Karena lupa nama B"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 2 */
{
  id: "h1u02", level: 1, no: 2, icon: "🪪",
  title: "Nama, Negara & Kenalan",
  goal: "Menanyakan dan menyebut nama, asal negara, dan memperkenalkan teman.",
  words: [
    ["叫","jiào","bernama; memanggil","v"],
    ["名字","míng zi","nama","n"],
    ["什么","shén me","apa","qw"],
    ["谁","shéi","siapa","qw"],
    ["人","rén","orang","n"],
    ["中国","Zhōng guó","Tiongkok","n"],
    ["国","guó","negara","n"],
    ["汉语","Hàn yǔ","bahasa Mandarin","n"],
    ["中文","Zhōng wén","bahasa Tionghoa (tulis/umum)","n"],
    ["老师","lǎo shī","guru","n"],
    ["学生","xué sheng","pelajar; murid","n"],
    ["同学","tóng xué","teman sekelas","n"],
    ["朋友","péng you","teman","n"],
    ["认识","rèn shi","kenal; mengenal","v"],
    ["高兴","gāo xìng","senang; gembira","adj"],
    ["呢","ne","partikel: \"…bagaimana dengan?\"","part"],
    ["也","yě","juga","adv"],
    ["都","dōu","semua; sama-sama","adv"],
    ["先生","xiān sheng","Tuan; Bapak","n"],
    ["女士","nǚ shì","Nyonya; Ibu","n"],
    ["哪","nǎ","yang mana","qw"],
    ["哪个","nǎ ge","yang mana (satu)","qw"],
    ["大家","dà jiā","semua orang; kalian semua","pron"]
  ],
  grammar: [
    { id: "g-jiao", title: "Menyebut nama dengan 叫",
      formula: "S + 叫 + Nama",
      explain: "叫 = \"bernama\". Untuk bertanya: 你叫什么名字？ (Kamu bernama apa?). Kata tanya diletakkan di posisi jawaban.",
      examples: [
        ["我 叫 大卫 。","Wǒ jiào Dàwèi.","Nama saya David."],
        ["你 叫 什么 名字 ？","Nǐ jiào shénme míngzi?","Siapa namamu?"],
        ["她 叫 王 小月 。","Tā jiào Wáng Xiǎoyuè.","Namanya Wang Xiaoyue."]
      ],
      mistakes: [["你名字是什么？","你叫什么名字？","Bentuk alami: 叫 + 什么名字."]],
      quiz: [
        ["你 ___ 什么名字？",["叫","是","吗"],"叫 + 名字."],
        ["Urutan benar:",["我叫安娜。","叫我安娜是。","安娜我叫。"],"S + 叫 + Nama."]
      ] },
    { id: "g-qw", title: "Kata tanya TETAP di tempat jawaban",
      formula: "S + V + 什么/谁/哪 ?",
      explain: "Berbeda dengan bahasa Inggris, kata tanya Mandarin tidak dipindah ke depan. Ganti saja bagian yang ingin ditanyakan dengan 什么 (apa), 谁 (siapa), 哪 (mana). Jangan pakai 吗 bersama kata tanya!",
      examples: [
        ["他 是 谁 ？","Tā shì shéi?","Dia siapa?"],
        ["你 是 哪 国 人 ？","Nǐ shì nǎ guó rén?","Kamu orang negara mana?"],
        ["这 是 什么 ？","Zhè shì shénme?","Ini apa?"]
      ],
      mistakes: [["你是哪国人吗？","你是哪国人？","Kata tanya + 吗 = ganda. Pilih salah satu."]],
      quiz: [
        ["你是 ___ 国人？",["哪","吗","呢"],"哪国 = negara mana."],
        ["他是 ___？ (siapa)",["谁","什么","哪"],"谁 = siapa."]
      ] },
    { id: "g-ne", title: "Bertanya balik dengan 呢",
      formula: "N + 呢 ?",
      explain: "Setelah menjawab, tanyakan balik topik yang sama dengan \"Kamu + 呢?\" = \"Kalau kamu?\" Sangat hemat kata.",
      examples: [
        ["我 是 印尼 人 ， 你 呢 ？","Wǒ shì Yìnní rén, nǐ ne?","Saya orang Indonesia, kalau kamu?"],
        ["我 很 好 ， 你 呢 ？","Wǒ hěn hǎo, nǐ ne?","Saya baik, kamu?"],
        ["老师 呢 ？","Lǎoshī ne?","Gurunya mana? / Kalau guru?"]
      ],
      mistakes: [["你吗？","你呢？","Untuk tanya balik pakai 呢, bukan 吗."]],
      quiz: [
        ["我叫小明，你 ___？",["呢","吗","们"],"Tanya balik = 呢."],
        ["Arti 你呢？",["Kalau kamu?","Kamu siapa?","Kamu di mana?"],"呢 = tanya balik."]
      ] },
    { id: "g-yedou", title: "也 dan 都 — selalu SEBELUM kata kerja",
      formula: "S + 也/都 + V",
      explain: "也 (juga) dan 都 (semua) adalah adverbia: posisinya setelah subjek, sebelum kata kerja. Jika dipakai bersamaan: 也都. Jangan taruh di awal kalimat seperti \"juga\" dalam bahasa Indonesia.",
      examples: [
        ["我 也 是 学生 。","Wǒ yě shì xuésheng.","Saya juga pelajar."],
        ["我们 都 是 老师 。","Wǒmen dōu shì lǎoshī.","Kami semua guru."],
        ["他们 也 都 是 中国 人 。","Tāmen yě dōu shì Zhōngguó rén.","Mereka juga semuanya orang Tiongkok."]
      ],
      mistakes: [["也我是学生。","我也是学生。","也 sesudah subjek, sebelum kata kerja."]],
      quiz: [
        ["我 ___ 是学生。(juga)",["也","都","呢"],"也 = juga."],
        ["Urutan benar:",["我们都是朋友。","都我们是朋友。","我们是都朋友。"],"S + 都 + V."]
      ] }
  ],
  dialogue: {
    title: "Kenalan di kelas Mandarin",
    lines: [
      ["王老师","大家好！我姓王。你叫什么名字？","Dàjiā hǎo! Wǒ xìng Wáng. Nǐ jiào shénme míngzi?","Halo semua! Marga saya Wang. Siapa namamu?"],
      ["戴文","老师好！我叫戴文。","Lǎoshī hǎo! Wǒ jiào Dài Wén.","Halo, Bu Guru! Nama saya Devin."],
      ["王老师","你是哪国人？","Nǐ shì nǎ guó rén?","Kamu orang negara mana?"],
      ["戴文","我是印尼人。","Wǒ shì Yìnní rén.","Saya orang Indonesia."],
      ["王老师","他是谁？","Tā shì shéi?","Dia siapa?"],
      ["戴文","他是我同学，他也是印尼人。","Tā shì wǒ tóngxué, tā yě shì Yìnní rén.","Dia teman sekelas saya, dia juga orang Indonesia."],
      ["王老师","认识你们很高兴！","Rènshi nǐmen hěn gāoxìng!","Senang berkenalan dengan kalian!"]
    ],
    questions: [
      ["Nama pelajar itu…",["Devin","Wang","David"]],
      ["Devin berasal dari…",["Indonesia","Tiongkok","Malaysia"]],
      ["Teman sekelas Devin berasal dari…",["Indonesia juga","Tiongkok","tidak disebutkan"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 3 */
{
  id: "h1u03", level: 1, no: 3, icon: "🔢",
  title: "Angka, Umur & Kata Satuan",
  goal: "Menghitung 0–9999, menyebut umur, dan memakai kata satuan 个.",
  words: [
    ["零","líng","nol","num"],
    ["一","yī","satu","num"],
    ["二","èr","dua (angka)","num"],
    ["三","sān","tiga","num"],
    ["四","sì","empat","num"],
    ["五","wǔ","lima","num"],
    ["六","liù","enam","num"],
    ["七","qī","tujuh","num"],
    ["八","bā","delapan","num"],
    ["九","jiǔ","sembilan","num"],
    ["十","shí","sepuluh","num"],
    ["百","bǎi","ratus","num"],
    ["千","qiān","ribu","num"],
    ["两","liǎng","dua (untuk jumlah benda)","num"],
    ["几","jǐ","berapa (kecil, <10); beberapa","qw"],
    ["多少","duō shao","berapa (jumlah besar/umum)","qw"],
    ["岁","suì","tahun (umur)","mw"],
    ["第","dì","ke- (urutan)","part"],
    ["个","gè","kata satuan umum (buah/orang)","mw"],
    ["半","bàn","setengah","num"],
    ["一半","yí bàn","separuh","n"]
  ],
  grammar: [
    { id: "g-num", title: "Sistem angka = rumus perkalian",
      formula: "a × 十 + b",
      explain: "Angka Mandarin murni sistem desimal: 35 = 三十五 (3×10 + 5). 200 = 两百, 1.050 = 一千零五十 (nol di tengah dibaca 零). Tidak ada kata khusus seperti \"sebelas\" atau \"belasan\".",
      examples: [
        ["十一","shíyī","11 (10+1)"],
        ["九十九","jiǔshíjiǔ","99 (9×10+9)"],
        ["三百零五","sānbǎi líng wǔ","305"]
      ],
      mistakes: [["一十二 (untuk 12)","十二","Angka 10–19 cukup 十 + satuan."]],
      quiz: [
        ["47 =",["四十七","七十四","四七"],"4×10 + 7."],
        ["108 =",["一百零八","一百八","一零八"],"Nol di tengah dibaca 零."]
      ] },
    { id: "g-mw", title: "Kata satuan: Angka + MW + N",
      formula: "Num + MW + N",
      explain: "Seperti \"tiga BUAH apel\", Mandarin WAJIB memakai kata satuan antara angka dan benda. 个 adalah satuan paling umum (untuk orang & banyak benda). Satuan lain: 本 (buku), 杯 (gelas), 件 (pakaian), 口 (anggota keluarga), 只 (hewan).",
      examples: [
        ["三 个 人","sān ge rén","tiga orang"],
        ["一 个 朋友","yí ge péngyou","seorang teman"],
        ["几 个 学生 ？","jǐ ge xuésheng?","berapa pelajar?"]
      ],
      mistakes: [["三人学生","三个学生","Antara angka dan benda harus ada kata satuan."]],
      quiz: [
        ["五 ___ 学生",["个","是","的"],"Num + 个 + N."],
        ["\"dua orang\" =",["两个人","二个人","两人个"],"Untuk jumlah pakai 两."]
      ] },
    { id: "g-liang", title: "两 vs 二",
      formula: "两 + MW + N   |   二 = angka",
      explain: "二 dipakai saat MENGHITUNG/menyebut angka (1, 2, 3…, 12 = 十二, 第二). 两 dipakai untuk JUMLAH benda sebelum kata satuan (两个人).",
      examples: [
        ["两 个 朋友","liǎng ge péngyou","dua teman"],
        ["十二","shí'èr","dua belas"],
        ["第二","dì-èr","kedua"]
      ],
      mistakes: [["二个苹果","两个苹果","Sebelum kata satuan pakai 两."]],
      quiz: [
        ["___ 个老师 (dua guru)",["两","二","第二"],"Jumlah → 两."],
        ["\"yang kedua\" =",["第二","第两","两第"],"Urutan → 第 + 二."]
      ] },
    { id: "g-jiduoshao", title: "几 vs 多少 — dua alat ukur",
      formula: "几 + MW (≈<10)   |   多少 (+N)",
      explain: "几 untuk jumlah yang diperkirakan kecil (<10) dan wajib diikuti kata satuan. 多少 untuk jumlah besar/tidak tahu, kata satuan boleh dilewati. Umur anak: 你几岁？ Umur dewasa: 你多大？",
      examples: [
        ["你 几 岁 ？","Nǐ jǐ suì?","Kamu umur berapa? (anak)"],
        ["你们 班 有 多少 学生 ？","Nǐmen bān yǒu duōshao xuésheng?","Kelasmu ada berapa pelajar?"],
        ["你 有 几 个 朋友 ？","Nǐ yǒu jǐ ge péngyou?","Kamu punya berapa teman?"]
      ],
      mistakes: [["几学生？","几个学生？","几 harus diikuti kata satuan."]],
      quiz: [
        ["学校有 ___ 学生？(ribuan)",["多少","几","第"],"Jumlah besar → 多少."],
        ["小朋友，你 ___ 岁？",["几","多少个","第"],"Anak kecil → 几岁."]
      ] },
    { id: "g-sui", title: "Menyebut umur tanpa 是",
      formula: "S + Num + 岁",
      explain: "Umur langsung disebut tanpa kata kerja: 我二十五岁. Kalimat seperti ini (predikat angka/waktu/harga) tidak butuh 是. Negasinya baru memakai 不是.",
      examples: [
        ["我 二十五 岁 。","Wǒ èrshíwǔ suì.","Saya 25 tahun."],
        ["她 八 岁 。","Tā bā suì.","Dia 8 tahun."],
        ["他 不 是 三十 岁 。","Tā bú shì sānshí suì.","Dia bukan 30 tahun."]
      ],
      mistakes: [["我是二十岁。","我二十岁。","Umur langsung tanpa 是 (dalam kalimat positif)."]],
      quiz: [
        ["\"Saya 30 tahun\" =",["我三十岁。","我是三十。","我三十个岁。"],"S + Num + 岁."],
        ["岁 adalah kata untuk…",["umur","jam","hari"],"岁 = tahun umur."]
      ] },
    { id: "g-di", title: "Awalan 第 — angka urutan",
      formula: "第 + Angka (+ MW + N)",
      explain: "Silabus HSK 1 mencantumkan 第 dan 小 sebagai awalan (#1), serta cara menyebut urutan: 第 + angka (#68). 第 + angka = urutan: 一 satu → 第一 pertama (CC-CEDICT: prefix indicating ordinal number). Tabel silabus tidak memberi contoh untuk awalan 小.",
      examples: [
        ["我 是 第 一 个 。", "Wǒ shì dì yī ge.", "Saya yang pertama."],
        ["她 是 第 二 个 学生 。", "Tā shì dì èr ge xuésheng.", "Dia murid yang kedua."],
        ["第 三 个 是 谁 ？", "Dì sān ge shì shéi?", "Yang ketiga siapa?"]
      ],
      mistakes: [],
      quiz: [
        ["“Yang kedua” =", ["第二个", "二第个", "两个"], "第 + angka + kata satuan."],
        ["Awalan untuk angka urutan:", ["第", "几", "两"], "第一, 第二, 第三 …"]
      ] }
  ],
  dialogue: {
    title: "Berapa umurmu?",
    lines: [
      ["小明","你好！你几岁？","Nǐ hǎo! Nǐ jǐ suì?","Halo! Kamu umur berapa?"],
      ["丽丽","我八岁。你呢？","Wǒ bā suì. Nǐ ne?","Aku 8 tahun. Kamu?"],
      ["小明","我也八岁！你们班有多少学生？","Wǒ yě bā suì! Nǐmen bān yǒu duōshao xuésheng?","Aku juga 8 tahun! Kelasmu ada berapa murid?"],
      ["丽丽","三十个。一半是男生。","Sānshí ge. Yíbàn shì nánshēng.","Tiga puluh. Separuhnya laki-laki."],
      ["小明","我们班有二十五个学生。","Wǒmen bān yǒu èrshíwǔ ge xuésheng.","Kelasku ada 25 murid."]
    ],
    questions: [
      ["Umur Lili adalah…",["8 tahun","10 tahun","25 tahun"]],
      ["Kelas Lili ada berapa murid?",["30","25","15"]],
      ["Berapa murid laki-laki di kelas Lili?",["15 (separuh)","30","8"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 4 */
{
  id: "h1u04", level: 1, no: 4, icon: "👨‍👩‍👧",
  title: "Keluarga",
  goal: "Menceritakan anggota keluarga, kepemilikan dengan 的, dan 有/没有.",
  words: [
    ["家","jiā","rumah; keluarga","n"],
    ["家人","jiā rén","anggota keluarga","n"],
    ["爸爸","bà ba","ayah","n"],
    ["妈妈","mā ma","ibu","n"],
    ["哥哥","gē ge","kakak laki-laki","n"],
    ["姐姐","jiě jie","kakak perempuan","n"],
    ["弟弟","dì di","adik laki-laki","n"],
    ["妹妹","mèi mei","adik perempuan","n"],
    ["儿子","ér zi","anak laki-laki","n"],
    ["女儿","nǚ ér","anak perempuan","n"],
    ["孩子","hái zi","anak","n"],
    ["小朋友","xiǎo péng yǒu","anak kecil (sapaan)","n"],
    ["男","nán","laki-laki","adj"],
    ["女","nǚ","perempuan","adj"],
    ["男朋友","nán péng you","pacar (laki-laki)","n"],
    ["女朋友","nǚ péng you","pacar (perempuan)","n"],
    ["有","yǒu","punya; ada","v"],
    ["没有","méi yǒu","tidak punya; tidak ada","v"],
    ["口","kǒu","mulut; satuan anggota keluarga","mw"],
    ["爱","ài","cinta; sayang; suka","v"],
    ["和","hé","dan (kata benda)","conj"],
    ["的","de","partikel kepemilikan (\"-nya\")","part"]
  ],
  grammar: [
    { id: "g-you", title: "有 / 没有 — punya & ada",
      formula: "S + 有/没有 + O",
      explain: "有 = punya/ada. Negasinya SELALU 没有 (bukan 不有). Ini satu-satunya kata kerja yang dinegasikan dengan 没 dalam pola dasar.",
      examples: [
        ["我 有 一 个 哥哥 。","Wǒ yǒu yí ge gēge.","Saya punya seorang kakak laki-laki."],
        ["她 没有 妹妹 。","Tā méiyǒu mèimei.","Dia tidak punya adik perempuan."],
        ["你 有 男朋友 吗 ？","Nǐ yǒu nánpéngyou ma?","Kamu punya pacar?"]
      ],
      mistakes: [["我不有弟弟。","我没有弟弟。","Negasi 有 = 没有."]],
      quiz: [
        ["我 ___ 姐姐。(tidak punya)",["没有","不有","不是"],"有 → 没有."],
        ["你 ___ 几个孩子？",["有","是","在"],"有 = punya."]
      ] },
    { id: "g-de", title: "Kepemilikan dengan 的",
      formula: "Pemilik + 的 + Benda",
      explain: "的 ≈ \"punya/-nya\" tetapi urutannya TERBALIK dari bahasa Indonesia: 我的书 = buku saya. Untuk keluarga & hubungan dekat, 的 biasanya dihilangkan: 我妈妈, 我朋友.",
      examples: [
        ["这 是 我 的 书 。","Zhè shì wǒ de shū.","Ini buku saya."],
        ["我 妈妈 是 老师 。","Wǒ māma shì lǎoshī.","Ibu saya guru."],
        ["老师 的 名字","lǎoshī de míngzi","nama guru"]
      ],
      mistakes: [["书的我","我的书","Pemilik di DEPAN, benda di belakang."]],
      quiz: [
        ["\"teman saya\" =",["我的朋友","朋友的我","的我朋友"],"Pemilik + 的 + benda."],
        ["Yang paling alami untuk \"ayah saya\":",["我爸爸","爸爸我","爸爸的我"],"Keluarga dekat: 的 boleh hilang."]
      ] },
    { id: "g-he", title: "和 hanya untuk menghubungkan kata benda",
      formula: "N1 + 和 + N2",
      explain: "和 = \"dan\", tetapi HANYA untuk kata benda/kata ganti. Untuk menghubungkan dua kalimat/kata kerja, Mandarin tidak memakai 和 (cukup koma atau 也).",
      examples: [
        ["爸爸 和 妈妈","bàba hé māma","ayah dan ibu"],
        ["我 和 他 都 是 学生 。","Wǒ hé tā dōu shì xuésheng.","Saya dan dia sama-sama pelajar."],
        ["我 有 一 个 哥哥 和 一 个 妹妹 。","Wǒ yǒu yí ge gēge hé yí ge mèimei.","Saya punya seorang kakak laki-laki dan seorang adik perempuan."]
      ],
      mistakes: [["我吃饭和喝茶。","我吃饭，也喝茶。","和 tidak menghubungkan dua kata kerja."]],
      quiz: [
        ["哥哥 ___ 姐姐",["和","也","都"],"N + 和 + N."],
        ["Mana yang SALAH?",["我唱歌和看书。","我和你。","爸爸和妈妈。"],"和 tidak untuk dua kegiatan."]
      ] },
    { id: "g-kou", title: "Jumlah anggota keluarga: 几口人",
      formula: "家 + 有 + Num + 口 + 人",
      explain: "Untuk keluarga dipakai satuan khusus 口 (mulut — \"mulut yang diberi makan\"). Pola tanya: 你家有几口人？",
      examples: [
        ["你 家 有 几 口 人 ？","Nǐ jiā yǒu jǐ kǒu rén?","Keluargamu ada berapa orang?"],
        ["我 家 有 五 口 人 。","Wǒ jiā yǒu wǔ kǒu rén.","Keluarga saya ada lima orang."],
        ["爸爸 、 妈妈 、 哥哥 和 我 。","Bàba, māma, gēge hé wǒ.","Ayah, ibu, kakak laki-laki, dan saya."]
      ],
      mistakes: [["我家有四个口人。","我家有四口人。","口 sudah satuan; jangan tambah 个."]],
      quiz: [
        ["我家有三 ___ 人。",["口","本","岁"],"Satuan keluarga = 口."],
        ["你家有 ___ 口人？",["几","什么","谁"],"Tanya jumlah kecil → 几."]
      ] }
  ],
  dialogue: {
    title: "Foto keluarga",
    lines: [
      ["小月","这是你的家人吗？","Zhè shì nǐ de jiārén ma?","Ini keluargamu?"],
      ["戴文","是。我家有五口人：爸爸、妈妈、姐姐、弟弟和我。","Shì. Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, jiějie, dìdi hé wǒ.","Ya. Keluargaku lima orang: ayah, ibu, kakak perempuan, adik laki-laki, dan aku."],
      ["小月","你姐姐有孩子吗？","Nǐ jiějie yǒu háizi ma?","Kakakmu punya anak?"],
      ["戴文","有，她有一个女儿。","Yǒu, tā yǒu yí ge nǚ'ér.","Punya, dia punya satu anak perempuan."],
      ["小月","你有女朋友吗？","Nǐ yǒu nǚpéngyou ma?","Kamu punya pacar?"],
      ["戴文","没有。我爱我的家！","Méiyǒu. Wǒ ài wǒ de jiā!","Tidak. Aku sayang keluargaku!"]
    ],
    questions: [
      ["Keluarga Devin ada berapa orang?",["5","4","6"]],
      ["Kakak perempuan Devin punya…",["satu anak perempuan","satu anak laki-laki","tidak punya anak"]],
      ["Apakah Devin punya pacar?",["Tidak","Ya","Tidak disebutkan"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 5 */
{
  id: "h1u05", level: 1, no: 5, icon: "📅",
  title: "Waktu & Tanggal",
  goal: "Menyebut tanggal, hari, jam, dan menempatkan keterangan waktu dengan benar.",
  words: [
    ["年","nián","tahun","n"],
    ["月","yuè","bulan","n"],
    ["日","rì","tanggal; hari; matahari","n"],
    ["号","hào","tanggal (lisan); nomor","n"],
    ["星期","xīng qī","minggu; hari (dalam seminggu)","n"],
    ["星期日","xīng qī rì","hari Minggu","n"],
    ["星期天","xīng qī tiān","hari Minggu (lisan)","n"],
    ["天","tiān","hari; langit","n"],
    ["今天","jīn tiān","hari ini","n"],
    ["明天","míng tiān","besok","n"],
    ["昨天","zuó tiān","kemarin","n"],
    ["今年","jīn nián","tahun ini","n"],
    ["明年","míng nián","tahun depan","n"],
    ["去年","qù nián","tahun lalu","n"],
    ["现在","xiàn zài","sekarang","n"],
    ["时候","shí hou","waktu; saat","n"],
    ["时间","shí jiān","waktu (durasi)","n"],
    ["点","diǎn","jam (pukul); titik","mw"],
    ["分","fēn","menit; sen","mw"],
    ["分钟","fēn zhōng","menit (durasi)","n"],
    ["小时","xiǎo shí","jam (durasi)","n"]
  ],
  grammar: [
    { id: "g-date", title: "Tanggal: dari BESAR ke KECIL",
      formula: "年 → 月 → 日/号 → 星期",
      explain: "Seperti format ISO 8601 (YYYY-MM-DD): tahun → bulan → tanggal → hari. Tahun dibaca digit per digit: 2026 = 二零二六年. Bulan = angka + 月 (三月 = Maret).",
      examples: [
        ["二零二六 年 十二 月 十一 号","èr líng èr liù nián shí'èr yuè shíyī hào","11 Desember 2026"],
        ["今天 几 月 几 号 ？","Jīntiān jǐ yuè jǐ hào?","Hari ini tanggal berapa?"],
        ["明天 星期 几 ？","Míngtiān xīngqī jǐ?","Besok hari apa?"]
      ],
      mistakes: [["十一号十二月","十二月十一号","Bulan dulu, baru tanggal."]],
      quiz: [
        ["\"5 Maret\" =",["三月五号","五号三月","五月三号"],"月 dulu, lalu 号."],
        ["Tahun 2025 dibaca:",["二零二五年","两千二十五年","二十二五年"],"Digit per digit."]
      ] },
    { id: "g-xingqi", title: "Hari dalam seminggu = 星期 + angka",
      formula: "星期 + 一…六 / 日(天)",
      explain: "Senin = 星期一 (hari-1), Selasa = 星期二, … Sabtu = 星期六. Minggu adalah pengecualian: 星期日 / 星期天. Untuk bertanya: 星期几?",
      examples: [
        ["今天 星期 一 。","Jīntiān xīngqī yī.","Hari ini Senin."],
        ["昨天 星期 天 。","Zuótiān xīngqī tiān.","Kemarin hari Minggu."],
        ["星期 五 我 不 上班 。","Xīngqī wǔ wǒ bú shàngbān.","Hari Jumat saya tidak bekerja."]
      ],
      mistakes: [["星期七","星期日 / 星期天","Tidak ada 星期七."]],
      quiz: [
        ["Rabu =",["星期三","星期四","三星期"],"Rabu = hari ke-3."],
        ["Minggu =",["星期天","星期七","星期零"],"Pengecualian: 天/日."]
      ] },
    { id: "g-clock", title: "Jam: Num + 点 + Num + 分",
      formula: "Num + 点 (+ Num + 分 / 半)",
      explain: "8:00 = 八点, 8:30 = 八点半 / 八点三十分, 8:05 = 八点零五分. 2:00 = 两点 (bukan 二点). Tanya: 现在几点？",
      examples: [
        ["现在 几 点 ？","Xiànzài jǐ diǎn?","Sekarang jam berapa?"],
        ["现在 七 点 半 。","Xiànzài qī diǎn bàn.","Sekarang jam setengah delapan (7:30)."],
        ["两 点 十 分","liǎng diǎn shí fēn","jam 2:10"]
      ],
      mistakes: [["二点","两点","Jam 2 = 两点."]],
      quiz: [
        ["9:30 =",["九点半","半九点","九半点"],"Jam + 点 + 半."],
        ["2:00 =",["两点","二点","第二点"],"两点."]
      ] },
    { id: "g-timepos", title: "Posisi keterangan waktu: SEBELUM kata kerja",
      formula: "S + Waktu + V + O   (atau Waktu + S + V + O)",
      explain: "Aturan besi: waktu KAPAN selalu sebelum kata kerja — tidak boleh di akhir kalimat seperti dalam bahasa Indonesia/Inggris. Bayangkan seperti timestamp yang ditulis di depan log.",
      examples: [
        ["我 明天 去 学校 。","Wǒ míngtiān qù xuéxiào.","Saya besok pergi ke sekolah."],
        ["今天 我 很 忙 。","Jīntiān wǒ hěn máng.","Hari ini saya sibuk."],
        ["你 什么 时候 有 时间 ？","Nǐ shénme shíhou yǒu shíjiān?","Kapan kamu ada waktu?"]
      ],
      mistakes: [["我去学校明天。","我明天去学校。","Waktu tidak boleh di akhir."]],
      quiz: [
        ["Urutan benar:",["我今天上班。","我上班今天。","上班我今天。"],"S + Waktu + V."],
        ["\"kapan\" =",["什么时候","几点钟吗","什么时间吗"],"什么时候 = kapan."]
      ] }
  ],
  dialogue: {
    title: "Ulang tahun",
    lines: [
      ["A","今天几月几号？","Jīntiān jǐ yuè jǐ hào?","Hari ini tanggal berapa?"],
      ["B","今天十二月十一号，星期五。","Jīntiān shí'èr yuè shíyī hào, xīngqīwǔ.","Hari ini 11 Desember, Jumat."],
      ["A","明天是我妈妈的生日！","Míngtiān shì wǒ māma de shēngrì!","Besok ulang tahun ibuku!"],
      ["B","现在几点？","Xiànzài jǐ diǎn?","Sekarang jam berapa?"],
      ["A","现在三点半。","Xiànzài sān diǎn bàn.","Sekarang jam setengah empat."],
      ["B","我们四点去买东西吧。","Wǒmen sì diǎn qù mǎi dōngxi ba.","Ayo kita pergi belanja jam empat."]
    ],
    questions: [
      ["Hari ini hari apa?",["Jumat","Sabtu","Minggu"]],
      ["Kapan ulang tahun ibu A?",["Besok, 12 Desember","Hari ini","Kemarin"]],
      ["Jam berapa mereka akan pergi belanja?",["4:00","3:30","5:00"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 6 */
{
  id: "h1u06", level: 1, no: 6, icon: "⏰",
  title: "Rutinitas Harian",
  goal: "Menceritakan kegiatan sehari-hari dan memakai kata sifat dengan 很.",
  words: [
    ["早上","zǎo shang","pagi hari","n"],
    ["上午","shàng wǔ","pagi–siang (sebelum jam 12)","n"],
    ["中午","zhōng wǔ","tengah hari","n"],
    ["下午","xià wǔ","sore (setelah jam 12)","n"],
    ["晚上","wǎn shang","malam","n"],
    ["白天","bái tiān","siang hari","n"],
    ["早","zǎo","pagi; awal; cepat","adj"],
    ["晚","wǎn","malam; terlambat","adj"],
    ["起床","qǐ chuáng","bangun tidur","v"],
    ["睡","shuì","tidur","v"],
    ["睡觉","shuì jiào","tidur","v"],
    ["上班","shàng bān","berangkat/masuk kerja","v"],
    ["下班","xià bān","pulang kerja","v"],
    ["休息","xiū xi","istirahat","v"],
    ["忙","máng","sibuk","adj"],
    ["很","hěn","sangat (penghubung kata sifat)","adv"],
    ["再","zài","lagi (yang akan datang)","adv"],
    ["做","zuò","melakukan; membuat","v"],
    ["事","shì","hal; urusan","n"]
  ],
  grammar: [
    { id: "g-hen", title: "Kata sifat sebagai predikat: S + 很 + Adj",
      formula: "S + 很 + Adj",
      explain: "Kata sifat sudah berfungsi seperti kata kerja, jadi TIDAK memakai 是. 很 biasanya wajib sebagai \"lem\" (artinya lemah, tidak selalu \"sangat\"). Tanpa 很 kalimat terdengar seperti perbandingan.",
      examples: [
        ["我 很 忙 。","Wǒ hěn máng.","Saya sibuk."],
        ["今天 很 好 。","Jīntiān hěn hǎo.","Hari ini bagus."],
        ["他 不 忙 。","Tā bù máng.","Dia tidak sibuk."]
      ],
      mistakes: [["我是忙。","我很忙。","Kata sifat tidak memakai 是."]],
      quiz: [
        ["我妈妈 ___ 忙。",["很","是","有"],"S + 很 + Adj."],
        ["Negasi dari 我很忙:",["我不忙。","我不很忙是。","我没忙。"],"不 + Adj (很 hilang)."]
      ] },
    { id: "g-routine", title: "Urutan rutinitas: S + Waktu + V",
      formula: "S + Waktu + V (+ O)",
      explain: "Menerapkan aturan posisi waktu pada jadwal harian. Keterangan waktu yang lebih besar di depan: 每天早上七点 (setiap hari, pagi, jam 7).",
      examples: [
        ["我 早上 七 点 起床 。","Wǒ zǎoshang qī diǎn qǐchuáng.","Saya bangun jam 7 pagi."],
        ["他 下午 五 点 下班 。","Tā xiàwǔ wǔ diǎn xiàbān.","Dia pulang kerja jam 5 sore."],
        ["我 晚上 十一 点 睡觉 。","Wǒ wǎnshang shíyī diǎn shuìjiào.","Saya tidur jam 11 malam."]
      ],
      mistakes: [["我七点早上起床。","我早上七点起床。","Waktu besar → kecil: 早上 dulu, baru 七点."]],
      quiz: [
        ["Urutan benar:",["我晚上十点睡觉。","我十点晚上睡觉。","我睡觉晚上十点。"],"Besar → kecil, sebelum V."],
        ["Pulang kerja =",["下班","上班","上课"],"下 = turun/selesai."]
      ] },
    { id: "g-zai", title: "再 = \"lagi\" untuk hal yang AKAN datang",
      formula: "再 + V",
      explain: "再 menunjukkan pengulangan yang belum terjadi (masa depan). 再见 = \"lihat lagi\" = sampai jumpa. 明天再说 = besok dibicarakan lagi.",
      examples: [
        ["明天 再 见 ！","Míngtiān zài jiàn!","Sampai jumpa besok!"],
        ["请 再 说 一 遍 。","Qǐng zài shuō yí biàn.","Tolong ulangi sekali lagi."],
        ["我 休息 一下 ， 再 做 。","Wǒ xiūxi yíxià, zài zuò.","Saya istirahat sebentar, lalu kerjakan lagi."]
      ],
      mistakes: [["再我说。","我再说。","再 adalah adverbia: setelah subjek, sebelum V."]],
      quiz: [
        ["明天 ___ 见！",["再","也","都"],"再见 = jumpa lagi."],
        ["再 dipakai untuk…",["pengulangan di masa depan","masa lalu","negasi"],"Masa depan."]
      ] }
  ],
  dialogue: {
    title: "Hari yang sibuk",
    lines: [
      ["A","你每天几点起床？","Nǐ měitiān jǐ diǎn qǐchuáng?","Kamu bangun jam berapa setiap hari?"],
      ["B","我早上六点起床，七点半上班。","Wǒ zǎoshang liù diǎn qǐchuáng, qī diǎn bàn shàngbān.","Aku bangun jam 6 pagi, berangkat kerja jam 7:30."],
      ["A","你几点下班？","Nǐ jǐ diǎn xiàbān?","Jam berapa pulang kerja?"],
      ["B","下午六点。我很忙。","Xiàwǔ liù diǎn. Wǒ hěn máng.","Jam 6 sore. Aku sibuk sekali."],
      ["A","中午你休息吗？","Zhōngwǔ nǐ xiūxi ma?","Siang hari kamu istirahat?"],
      ["B","休息一个小时。晚上十点睡觉。","Xiūxi yí ge xiǎoshí. Wǎnshang shí diǎn shuìjiào.","Istirahat satu jam. Malam jam 10 tidur."]
    ],
    questions: [
      ["B bangun jam berapa?",["6:00","7:30","10:00"]],
      ["B pulang kerja jam berapa?",["18:00","17:00","12:00"]],
      ["Berapa lama B istirahat siang?",["1 jam","30 menit","2 jam"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 7 */
{
  id: "h1u07", level: 1, no: 7, icon: "🥟",
  title: "Makanan & Minuman",
  goal: "Memesan makanan, menyatakan keinginan dengan 想/要, dan mengajak dengan 吧.",
  words: [
    ["吃","chī","makan","v"],
    ["喝","hē","minum","v"],
    ["饭","fàn","nasi; makanan","n"],
    ["米饭","mǐ fàn","nasi putih","n"],
    ["菜","cài","sayur; masakan/lauk","n"],
    ["茶","chá","teh","n"],
    ["水","shuǐ","air","n"],
    ["牛奶","niú nǎi","susu sapi","n"],
    ["鸡蛋","jī dàn","telur ayam","n"],
    ["面包","miàn bāo","roti","n"],
    ["面条儿","miàn tiáor","mi","n"],
    ["包子","bāo zi","bakpao","n"],
    ["饺子","jiǎo zi","pangsit/jiaozi","n"],
    ["苹果","píng guǒ","apel","n"],
    ["水果","shuǐ guǒ","buah-buahan","n"],
    ["早饭","zǎo fàn","sarapan","n"],
    ["午饭","wǔ fàn","makan siang","n"],
    ["晚饭","wǎn fàn","makan malam","n"],
    ["做饭","zuò fàn","memasak","v"],
    ["好吃","hǎo chī","enak","adj"],
    ["杯子","bēi zi","gelas; cangkir","n"],
    ["饭店","fàn diàn","restoran; hotel","n"],
    ["想","xiǎng","ingin; berpikir; rindu","v"],
    ["要","yào","mau; perlu; memesan","v"],
    ["吧","ba","partikel ajakan/dugaan","part"]
  ],
  grammar: [
    { id: "g-xiang-yao", title: "想 vs 要 — tingkat keinginan",
      formula: "S + 想/要 + V/N",
      explain: "想 + V = ingin (lebih halus, keinginan). 要 + V/N = mau/akan (lebih tegas, rencana pasti). Saat memesan di restoran gunakan 要: 我要一杯茶. Negasi \"tidak ingin\" = 不想 (不要 berarti \"jangan\").",
      examples: [
        ["我 想 喝 茶 。","Wǒ xiǎng hē chá.","Saya ingin minum teh."],
        ["我 要 一 杯 水 。","Wǒ yào yì bēi shuǐ.","Saya mau segelas air."],
        ["我 不 想 吃 饭 。","Wǒ bù xiǎng chī fàn.","Saya tidak ingin makan."]
      ],
      mistakes: [["我不要吃。(maksud: tidak ingin)","我不想吃。","不要 = jangan; tidak ingin = 不想."]],
      quiz: [
        ["(memesan) 我 ___ 两个包子。",["要","想是","吧"],"Memesan → 要."],
        ["\"Saya tidak ingin minum susu.\"",["我不想喝牛奶。","我不要喝牛奶吗。","我没想喝牛奶。"],"不想 + V."]
      ] },
    { id: "g-ba", title: "Mengajak / menyarankan dengan 吧",
      formula: "Kalimat + 吧",
      explain: "吧 di akhir kalimat melunakkan nada: \"yuk / ayo / ya?\". 我们吃饭吧 = Yuk kita makan. Juga untuk dugaan: 你是学生吧？ = Kamu pelajar, kan?",
      examples: [
        ["我们 吃 饺子 吧 ！","Wǒmen chī jiǎozi ba!","Yuk kita makan jiaozi!"],
        ["你 喝 茶 吧 。","Nǐ hē chá ba.","Minum teh saja ya."],
        ["你 是 老师 吧 ？","Nǐ shì lǎoshī ba?","Anda guru, kan?"]
      ],
      mistakes: [["吧我们走。","我们走吧。","吧 di akhir kalimat."]],
      quiz: [
        ["我们去饭店 ___！(ayo)",["吧","吗","呢"],"Ajakan → 吧."],
        ["你是中国人 ___？(…kan?)",["吧","也","都"],"Dugaan → 吧."]
      ] },
    { id: "g-hao-v", title: "好 + V = kata sifat \"enak di-…\"",
      formula: "好 + V → Adj",
      explain: "Rumus pembentuk kata: 好 + 吃 = enak dimakan; 好 + 喝 = enak diminum; 好 + 看 = enak dilihat (cantik/bagus); 好 + 听 = enak didengar. Negasinya 不好吃.",
      examples: [
        ["饺子 很 好吃 。","Jiǎozi hěn hǎochī.","Jiaozi enak."],
        ["这 个 茶 不 好喝 。","Zhè ge chá bù hǎohē.","Teh ini tidak enak."],
        ["中国 菜 很 好吃 。","Zhōngguó cài hěn hǎochī.","Masakan Tiongkok enak."]
      ],
      mistakes: [["这个菜是好吃。","这个菜很好吃。","Kata sifat pakai 很, bukan 是."]],
      quiz: [
        ["Minuman yang enak = 很好 ___",["喝","吃","听"],"好喝 untuk minuman."],
        ["面条儿 ___ 好吃。",["很","是","有"],"S + 很 + Adj."]
      ] },
    { id: "g-bei", title: "杯 — wadah dipakai sebagai kata satuan",
      formula: "Angka + 杯 + Minuman",
      explain: "Silabus HSK 1 menggolongkan 杯 sebagai kata satuan pinjaman (#13): nama wadah dipinjam menjadi kata satuan (CC-CEDICT: 杯 = cup; classifier for certain containers of liquids). 杯子 = gelas (bendanya), 一杯水 = segelas air (jumlahnya).",
      examples: [
        ["一 杯 水", "yì bēi shuǐ", "segelas air"],
        ["我 要 两 杯 茶 。", "Wǒ yào liǎng bēi chá.", "Saya mau dua gelas teh."],
        ["我 想 喝 一 杯 牛奶 。", "Wǒ xiǎng hē yì bēi niúnǎi.", "Saya ingin minum segelas susu."]
      ],
      mistakes: [],
      quiz: [
        ["“Segelas teh” =", ["一杯茶", "一个杯茶", "一茶杯"], "Angka + 杯 + minuman."],
        ["“Dua gelas air” =", ["两杯水", "二杯水", "两水杯"], "两 dipakai sebelum kata satuan."]
      ] }
  ],
  dialogue: {
    title: "Di restoran",
    lines: [
      ["服务员","你好！你们要吃什么？","Nǐ hǎo! Nǐmen yào chī shénme?","Halo! Kalian mau makan apa?"],
      ["A","我要一碗面条儿和两个包子。","Wǒ yào yì wǎn miàntiáor hé liǎng ge bāozi.","Saya mau semangkuk mi dan dua bakpao."],
      ["B","我想吃饺子。","Wǒ xiǎng chī jiǎozi.","Saya ingin makan jiaozi."],
      ["服务员","你们喝什么？","Nǐmen hē shénme?","Minum apa?"],
      ["A","我们要两杯茶吧。","Wǒmen yào liǎng bēi chá ba.","Kami pesan dua gelas teh saja."],
      ["B","这儿的饺子很好吃！","Zhèr de jiǎozi hěn hǎochī!","Jiaozi di sini enak sekali!"]
    ],
    questions: [
      ["A memesan…",["mi dan dua bakpao","jiaozi","nasi dan telur"]],
      ["Mereka minum…",["dua gelas teh","susu","air putih"]],
      ["Bagaimana jiaozi di sana menurut B?",["Enak","Mahal","Tidak enak"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 8 */
{
  id: "h1u08", level: 1, no: 8, icon: "🛒",
  title: "Belanja & Uang",
  goal: "Menanyakan harga, menyebut uang, dan memakai 这/那 + kata satuan.",
  words: [
    ["买","mǎi","membeli","v"],
    ["卖","mài","menjual","v"],
    ["钱","qián","uang","n"],
    ["块","kuài","yuan (lisan); potong","mw"],
    ["元","yuán","yuan (tulisan)","mw"],
    ["贵","guì","mahal","adj"],
    ["便宜","pián yi","murah","adj"],
    ["东西","dōng xi","barang","n"],
    ["商店","shāng diàn","toko","n"],
    ["超市","chāo shì","supermarket","n"],
    ["店","diàn","toko; kedai","n"],
    ["书店","shū diàn","toko buku","n"],
    ["多","duō","banyak","adj"],
    ["少","shǎo","sedikit","adj"],
    ["本","běn","satuan buku","mw"],
    ["件","jiàn","satuan pakaian/urusan","mw"],
    ["些","xiē","beberapa (satuan jamak)","mw"],
    ["一些","yì xiē","beberapa; sedikit","num"],
    ["有的","yǒu de","sebagian; ada yang","pron"],
    ["有些","yǒu xiē","sebagian; agak","pron"],
    ["这","zhè","ini","pron"],
    ["那","nà","itu","pron"],
    ["太","tài","terlalu","adv"]
  ],
  grammar: [
    { id: "g-zhena", title: "Penunjuk: 这/那 + (Num) + MW + N",
      formula: "这/那 + MW + N",
      explain: "Seperti angka, 这 (ini) dan 那 (itu) juga butuh kata satuan sebelum benda: 这本书 (buku ini), 那件衣服 (baju itu). Urutan lengkap: 这 + 两 + 本 + 书.",
      examples: [
        ["这 本 书 很 好 。","Zhè běn shū hěn hǎo.","Buku ini bagus."],
        ["那 件 衣服 很 贵 。","Nà jiàn yīfu hěn guì.","Baju itu mahal."],
        ["这 两 个 苹果","zhè liǎng ge píngguǒ","dua apel ini"]
      ],
      mistakes: [["这书","这本书","Tambahkan kata satuan."]],
      quiz: [
        ["那 ___ 书 (buku itu)",["本","件","口"],"Buku → 本."],
        ["\"dua baju ini\" =",["这两件衣服","两这件衣服","这件两衣服"],"这 + Num + MW + N."]
      ] },
    { id: "g-price", title: "Menanyakan harga: 多少钱？",
      formula: "N + 多少钱 ?   →   Num + 块(钱)",
      explain: "Harga ditanya dengan 多少钱 (berapa uang). Lisan memakai 块, tulisan memakai 元. Seperti umur, harga tidak memakai 是: 这个十块.",
      examples: [
        ["这 个 多少 钱 ？","Zhè ge duōshao qián?","Ini berapa harganya?"],
        ["十五 块 。","Shíwǔ kuài.","15 yuan."],
        ["一 斤 苹果 八 块 钱 。","Yì jīn píngguǒ bā kuài qián.","Sekati apel 8 yuan."]
      ],
      mistakes: [["这个是多少钱？","这个多少钱？","Harga tanpa 是."]],
      quiz: [
        ["这本书 ___ 钱？",["多少","几","什么"],"多少钱."],
        ["Lisan: 20 yuan =",["二十块","二十元钱块","两十块"],"块 untuk lisan."]
      ] },
    { id: "g-tai", title: "太 + Adj + 了 — \"terlalu…!\"",
      formula: "太 + Adj + 了",
      explain: "Pola tetap untuk berlebihan/seru: 太贵了！(Mahal banget!). 了 di sini bukan penanda lampau — hanya penekanan. Negasi lembut: 不太 + Adj (tidak terlalu).",
      examples: [
        ["太 贵 了 ！","Tài guì le!","Terlalu mahal!"],
        ["太 好 了 ！","Tài hǎo le!","Bagus sekali!"],
        ["这 个 不 太 贵 。","Zhè ge bú tài guì.","Ini tidak terlalu mahal."]
      ],
      mistakes: [["太贵！","太贵了！","Pasangkan 太 dengan 了."]],
      quiz: [
        ["太便宜 ___！",["了","吗","的"],"太…了."],
        ["\"tidak terlalu mahal\" =",["不太贵","太不贵了","没太贵"],"不太 + Adj."]
      ] },
    { id: "g-yixie", title: "一些 / 有的 — sebagian & beberapa",
      formula: "一些 + N   |   有的 + N + V",
      explain: "一些 = beberapa (jumlah tak tentu). 有的 = sebagian (dari kelompok), biasanya di posisi subjek: 有的贵，有的便宜 (ada yang mahal, ada yang murah).",
      examples: [
        ["我 想 买 一些 水果 。","Wǒ xiǎng mǎi yìxiē shuǐguǒ.","Saya ingin membeli beberapa buah."],
        ["有的 东西 很 贵 。","Yǒude dōngxi hěn guì.","Sebagian barang mahal."],
        ["有的 人 喜欢 ， 有的 人 不 喜欢 。","Yǒude rén xǐhuan, yǒude rén bù xǐhuan.","Ada yang suka, ada yang tidak."]
      ],
      mistakes: [["我买有的水果。","我买一些水果。","有的 dipakai sebagai subjek/topik."]],
      quiz: [
        ["我要买 ___ 东西。",["一些","有的","几"],"Jumlah tak tentu → 一些."],
        ["___ 贵，___ 便宜。",["有的 / 有的","一些 / 一些","这 / 吗"],"Ada yang… ada yang…"]
      ] }
  ],
  dialogue: {
    title: "Belanja di pasar",
    lines: [
      ["A","你好，这个苹果多少钱？","Nǐ hǎo, zhè ge píngguǒ duōshao qián?","Halo, apel ini berapa?"],
      ["卖东西的","一个三块。","Yí ge sān kuài.","Satu buah 3 yuan."],
      ["A","太贵了！便宜一点儿吧。","Tài guì le! Piányi yìdiǎnr ba.","Terlalu mahal! Murahkan sedikit, ya."],
      ["卖东西的","两个五块，怎么样？","Liǎng ge wǔ kuài, zěnmeyàng?","Dua buah 5 yuan, bagaimana?"],
      ["A","好，我要四个。","Hǎo, wǒ yào sì ge.","Oke, saya mau empat."],
      ["卖东西的","一共十块。","Yígòng shí kuài.","Totalnya 10 yuan."]
    ],
    questions: [
      ["Harga awal satu apel…",["3 yuan","5 yuan","10 yuan"]],
      ["A membeli berapa apel?",["4","2","10"]],
      ["Total yang dibayar A…",["10 yuan","12 yuan","5 yuan"]]
    ]
  }
}
);
