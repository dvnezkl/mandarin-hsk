/* =========================================================
   HSK 1 (standar HSK 3.0, 300 kata) — Unit 9–15
   ========================================================= */
window.HSK = window.HSK || {};
HSK.units = HSK.units || [];

HSK.units.push(
/* ---------------------------------------------------- UNIT 9 */
{
  id: "h1u09", level: 1, no: 9, icon: "📍",
  title: "Tempat & Posisi",
  goal: "Mengatakan di mana sesuatu berada dan di mana kita melakukan kegiatan.",
  words: [
    ["在","zài","berada di; sedang","v"],
    ["这里","zhè lǐ","di sini","pron"],
    ["这儿","zhèr","di sini (lisan)","pron"],
    ["那里","nà li","di sana","pron"],
    ["那儿","nàr","di sana (lisan)","pron"],
    ["哪里","nǎ lǐ","di mana","qw"],
    ["哪儿","nǎr","di mana (lisan)","qw"],
    ["这边","zhè biān","sebelah sini","pron"],
    ["那边","nà bian","sebelah sana","pron"],
    ["上","shàng","atas; naik","n"],
    ["下","xià","bawah; turun","n"],
    ["前","qián","depan","n"],
    ["后","hòu","belakang; sesudah","n"],
    ["里","lǐ","dalam","n"],
    ["外","wài","luar","n"],
    ["边","biān","sisi; tepi","n"],
    ["外边","wài bian","di luar","n"],
    ["住","zhù","tinggal; menginap","v"],
    ["这个","zhè ge","yang ini","pron"],
    ["那个","nà ge","yang itu","pron"],
    ["哪些","nǎ xiē","yang mana saja","qw"],
    ["这些","zhè xiē","ini semua","pron"],
    ["那些","nà xiē","itu semua","pron"]
  ],
  grammar: [
    { id: "g-zai-loc", title: "在 sebagai kata kerja: \"berada di\"",
      formula: "S + 在 + Tempat",
      explain: "在 = berada di. Tidak perlu 是. Negasinya 不在. Tanya lokasi: …在哪儿？",
      examples: [
        ["我 在 家 。","Wǒ zài jiā.","Saya di rumah."],
        ["老师 不 在 学校 。","Lǎoshī bú zài xuéxiào.","Guru tidak di sekolah."],
        ["你 在 哪儿 ？","Nǐ zài nǎr?","Kamu di mana?"]
      ],
      mistakes: [["我是在家。","我在家。","在 sudah kata kerja."]],
      quiz: [
        ["妈妈 ___ 超市。",["在","是","有"],"S + 在 + Tempat."],
        ["\"Kamu di mana?\" =",["你在哪儿？","你哪儿在？","你是哪儿吗？"],"Kata tanya di tempat jawaban."]
      ] },
    { id: "g-fangwei", title: "Kata posisi: N + 上/下/里/外/前/后",
      formula: "N + 上/下/里/外/前/后(边)",
      explain: "Urutan TERBALIK dari bahasa Indonesia: \"di atas meja\" = 桌子上 (meja-atas). Pikirkan seperti koordinat relatif: objek acuan dulu, baru arah. Gabungkan dengan 在: 书在桌子上.",
      examples: [
        ["书 在 桌子 上 。","Shū zài zhuōzi shang.","Buku ada di atas meja."],
        ["猫 在 椅子 下 。","Māo zài yǐzi xià.","Kucing ada di bawah kursi."],
        ["他 在 学校 外边 。","Tā zài xuéxiào wàibian.","Dia di luar sekolah."]
      ],
      mistakes: [["在上桌子","在桌子上","Benda acuan dulu, baru posisi."]],
      quiz: [
        ["\"di dalam rumah\" =",["家里","里家","在里家"],"N + 里."],
        ["手机在桌子 ___。(di atas)",["上","下","前"],"上 = atas."]
      ] },
    { id: "g-zai-v", title: "在 + Tempat + V — melakukan sesuatu DI suatu tempat",
      formula: "S + 在 + Tempat + V + O",
      explain: "Tempat kegiatan diletakkan SEBELUM kata kerja (bukan di akhir). Jika ada waktu juga: S + Waktu + 在 + Tempat + V. Pengecualian: 住在 (tinggal di) — 在 setelah 住.",
      examples: [
        ["我 在 家 吃 饭 。","Wǒ zài jiā chī fàn.","Saya makan di rumah."],
        ["他 明天 在 学校 上课 。","Tā míngtiān zài xuéxiào shàngkè.","Besok dia sekolah (ikut kelas) di sekolah."],
        ["我 住 在 北京 。","Wǒ zhù zài Běijīng.","Saya tinggal di Beijing."]
      ],
      mistakes: [["我吃饭在家。","我在家吃饭。","Tempat sebelum kata kerja."]],
      quiz: [
        ["Urutan benar:",["我在超市买东西。","我买东西在超市。","在我超市买东西。"],"S + 在 + Tempat + V."],
        ["\"Saya tinggal di Jakarta\" =",["我住在雅加达。","我在住雅加达。","我雅加达住。"],"住在 + Tempat."]
      ] },
    { id: "g-cunxian", title: "Tempat + 有/是 + benda — apa yang ada di sana",
      formula: "Tempat + 有 + Num + MW + N   |   Tempat + 是 + N",
      explain: "Silabus HSK 1 memuat kalimat keberadaan dalam dua bentuk: Tempat + 是 + benda (#54) dan Tempat + 有 + jumlah + benda (#55). Tempat berada di AWAL kalimat. Dengan 有: di tempat itu ada (sejumlah) benda. Dengan 是: benda yang ada di tempat itu adalah …",
      examples: [
        ["桌子 上 有 一 本 书 。", "Zhuōzi shang yǒu yì běn shū.", "Di atas meja ada sebuah buku."],
        ["家 里 有 三 个 人 。", "Jiā li yǒu sān ge rén.", "Di rumah ada tiga orang."],
        ["椅子 上 是 我 的 书 。", "Yǐzi shang shì wǒ de shū.", "Yang di atas kursi itu bukuku."]
      ],
      mistakes: [],
      quiz: [
        ["“Di atas meja ada sebuah buku” =", ["桌子上有一本书。", "一本书有桌子上。", "有桌子上一本书。"], "Tempat di depan, lalu 有."],
        ["Di kalimat keberadaan, tempat diletakkan…", ["di awal kalimat", "di akhir kalimat", "setelah 有"], "Tempat + 有/是 + benda."]
      ] }
  ],
  dialogue: {
    title: "Di mana ponselku?",
    lines: [
      ["A","我的手机在哪儿？","Wǒ de shǒujī zài nǎr?","Ponselku di mana?"],
      ["B","在桌子上吗？","Zài zhuōzi shang ma?","Di atas meja?"],
      ["A","不在。","Bú zài.","Tidak ada."],
      ["B","你看，在椅子下边！","Nǐ kàn, zài yǐzi xiàbian!","Lihat, di bawah kursi!"],
      ["A","谢谢！你现在住在哪儿？","Xièxie! Nǐ xiànzài zhù zài nǎr?","Terima kasih! Kamu sekarang tinggal di mana?"],
      ["B","我住在学校里，我在这儿学习汉语。","Wǒ zhù zài xuéxiào li, wǒ zài zhèr xuéxí Hànyǔ.","Aku tinggal di dalam (asrama) sekolah, aku belajar bahasa Mandarin di sini."]
    ],
    questions: [
      ["Ponsel A ditemukan di…",["bawah kursi","atas meja","dalam tas"]],
      ["B tinggal di…",["dalam sekolah","luar kota","rumah orang tua"]],
      ["Apa yang B pelajari di sana?",["Bahasa Mandarin","Matematika","Bahasa Inggris"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 10 */
{
  id: "h1u10", level: 1, no: 10, icon: "🏫",
  title: "Sekolah & Belajar",
  goal: "Membicarakan sekolah, pelajaran, dan kegiatan belajar.",
  words: [
    ["学","xué","belajar","v"],
    ["学习","xué xí","belajar; mempelajari","v"],
    ["学校","xué xiào","sekolah","n"],
    ["大学","dà xué","universitas","n"],
    ["大学生","dà xué shēng","mahasiswa","n"],
    ["小学","xiǎo xué","sekolah dasar","n"],
    ["小学生","xiǎo xué shēng","murid SD","n"],
    ["中学","zhōng xué","sekolah menengah","n"],
    ["中学生","zhōng xué shēng","murid sekolah menengah","n"],
    ["上学","shàng xué","pergi sekolah; bersekolah","v"],
    ["上课","shàng kè","masuk kelas; kelas dimulai","v"],
    ["下课","xià kè","kelas selesai","v"],
    ["课","kè","pelajaran; kelas","n"],
    ["书","shū","buku","n"],
    ["读","dú","membaca (keras); bersekolah","v"],
    ["读书","dú shū","membaca buku; belajar","v"],
    ["写","xiě","menulis","v"],
    ["字","zì","huruf; karakter","n"],
    ["汉字","Hàn zì","karakter Han (hanzi)","n"],
    ["问","wèn","bertanya","v"],
    ["问题","wèn tí","pertanyaan; masalah","n"],
    ["大","dà","besar; tua (umur)","adj"],
    ["小","xiǎo","kecil; muda","adj"]
  ],
  grammar: [
    { id: "g-vo", title: "Kata kerja + objek bawaan (离合词)",
      formula: "V·O  (上课, 读书, 睡觉, 起床)",
      explain: "Banyak kata kerja Mandarin sudah berisi objek: 上课 = naik-kelas, 睡觉 = tidur-tidur. Jangan tambahkan objek lain di belakangnya. Keterangan diletakkan di tengah atau di depan: 上两节课, 在学校上课.",
      examples: [
        ["我们 八 点 上课 。","Wǒmen bā diǎn shàngkè.","Kami masuk kelas jam 8."],
        ["他 在 图书馆 读书 。","Tā zài túshūguǎn dúshū.","Dia membaca di perpustakaan."],
        ["几 点 下课 ？","Jǐ diǎn xiàkè?","Jam berapa kelas selesai?"]
      ],
      mistakes: [["我上课汉语。","我上汉语课。","Objek tambahan masuk ke tengah: 上 + 汉语 + 课."]],
      quiz: [
        ["\"masuk kelas Mandarin\" =",["上汉语课","上课汉语","汉语上课"],"上 + X + 课."],
        ["Kelas selesai =",["下课","上课","课下"],"下课."]
      ] },
    { id: "g-wen", title: "问 + orang + hal",
      formula: "S + 问 + Orang + (Hal)",
      explain: "问 dapat memiliki dua objek: orang yang ditanya, lalu isi pertanyaan. 我问你一个问题 = Saya tanya kamu satu pertanyaan. Untuk sopan: 请问… (Permisi, mau tanya…).",
      examples: [
        ["我 问 老师 一 个 问题 。","Wǒ wèn lǎoshī yí ge wèntí.","Saya bertanya satu pertanyaan kepada guru."],
        ["请问 ， 学校 在 哪儿 ？","Qǐngwèn, xuéxiào zài nǎr?","Permisi, sekolahnya di mana?"],
        ["你 问 他 吧 。","Nǐ wèn tā ba.","Tanya dia saja."]
      ],
      mistakes: [["我问问题老师。","我问老师问题。","Orang dulu, lalu hal."]],
      quiz: [
        ["Urutan benar:",["我问你一个问题。","我问一个问题你。","我你问一个问题。"],"问 + Orang + Hal."],
        ["Pembuka sopan untuk bertanya:",["请问","谢谢","再见"],"请问."]
      ] },
    { id: "g-adj-de", title: "Adj + 的 + N — kata sifat menjelaskan benda",
      formula: "(很) Adj + 的 + N",
      explain: "Kata sifat diletakkan SEBELUM kata benda (kebalikan bahasa Indonesia: \"sekolah besar\" = 大学校/很大的学校). Kata sifat satu suku kata langsung menempel (小书); bila memakai 很, tambahkan 的.",
      examples: [
        ["很 大 的 学校","hěn dà de xuéxiào","sekolah yang sangat besar"],
        ["小 狗","xiǎo gǒu","anjing kecil"],
        ["很 好 的 老师","hěn hǎo de lǎoshī","guru yang sangat baik"]
      ],
      mistakes: [["学校很大的","很大的学校","Sifat di DEPAN benda."]],
      quiz: [
        ["\"buku yang bagus sekali\" =",["很好的书","书很好的","的很好书"],"很 + Adj + 的 + N."],
        ["\"kucing kecil\" =",["小猫","猫小","猫的小"],"Adj satu suku kata + N."]
      ] }
  ],
  dialogue: {
    title: "Kehidupan kampus",
    lines: [
      ["A","你是大学生吗？","Nǐ shì dàxuéshēng ma?","Kamu mahasiswa?"],
      ["B","是，我在北京大学学习汉语。","Shì, wǒ zài Běijīng Dàxué xuéxí Hànyǔ.","Ya, aku belajar bahasa Mandarin di Universitas Peking."],
      ["A","你们几点上课？","Nǐmen jǐ diǎn shàngkè?","Kalian masuk kelas jam berapa?"],
      ["B","上午八点上课，十二点下课。","Shàngwǔ bā diǎn shàngkè, shí'èr diǎn xiàkè.","Masuk jam 8 pagi, selesai jam 12."],
      ["A","汉字难吗？","Hànzì nán ma?","Hanzi sulit?"],
      ["B","有的很难。我每天写汉字，有问题就问老师。","Yǒude hěn nán. Wǒ měitiān xiě Hànzì, yǒu wèntí jiù wèn lǎoshī.","Sebagian sulit. Aku menulis hanzi setiap hari, kalau ada pertanyaan langsung tanya guru."]
    ],
    questions: [
      ["B belajar di…",["Universitas Peking","SD","sekolah menengah"]],
      ["Kelas B selesai jam…",["12:00","8:00","10:00"]],
      ["Apa yang B lakukan bila ada pertanyaan?",["Bertanya pada guru","Membaca buku","Bertanya pada teman"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 11 */
{
  id: "h1u11", level: 1, no: 11, icon: "🚕",
  title: "Transportasi & Bepergian",
  goal: "Mengatakan pergi ke mana dengan apa, dan kegiatan yang sudah selesai dengan 了.",
  words: [
    ["去","qù","pergi","v"],
    ["来","lái","datang","v"],
    ["回","huí","kembali; pulang","v"],
    ["到","dào","tiba; sampai","v"],
    ["坐","zuò","duduk; naik (kendaraan)","v"],
    ["开","kāi","membuka; mengemudi","v"],
    ["开车","kāi chē","menyetir mobil","v"],
    ["车","chē","mobil; kendaraan","n"],
    ["出租车","chū zū chē","taksi","n"],
    ["火车","huǒ chē","kereta api","n"],
    ["飞机","fēi jī","pesawat terbang","n"],
    ["怎么","zěn me","bagaimana (cara); kok","qw"],
    ["了","le","partikel: sudah terjadi / perubahan","part"],
    ["找","zhǎo","mencari","v"],
    ["一下","yí xià","sebentar; sekali coba","num"],
    ["见","jiàn","melihat; bertemu","v"]
  ],
  grammar: [
    { id: "g-qulai", title: "去 / 来 / 回 + Tempat",
      formula: "S + 去/来/回 + Tempat",
      explain: "Kata kerja arah langsung diikuti tempat — tanpa kata depan \"ke\". 去 = menjauh dari pembicara, 来 = mendekat ke pembicara, 回 = kembali ke asal (回家 = pulang).",
      examples: [
        ["我 去 超市 。","Wǒ qù chāoshì.","Saya pergi ke supermarket."],
        ["你 来 我 家 吧 。","Nǐ lái wǒ jiā ba.","Datanglah ke rumahku."],
        ["他 回 中国 了 。","Tā huí Zhōngguó le.","Dia sudah pulang ke Tiongkok."]
      ],
      mistakes: [["我去到学校。(maksud: pergi ke)","我去学校。","Tidak perlu kata \"ke\"."]],
      quiz: [
        ["Pulang ke rumah =",["回家","去回家","来家回"],"回 + 家."],
        ["(kamu di rumahku) 你 ___ 我家吧！",["来","去","回"],"Mendekat pembicara → 来."]
      ] },
    { id: "g-zuo", title: "Kata kerja berantai: 坐 + kendaraan + 去 + tempat",
      formula: "S + 坐 + Kendaraan + 去 + Tempat",
      explain: "Mandarin merangkai kata kerja sesuai urutan kejadian (seperti pipeline): naik taksi → pergi ke bandara. Tanya caranya dengan 怎么去？",
      examples: [
        ["我 坐 出租车 去 学校 。","Wǒ zuò chūzūchē qù xuéxiào.","Saya naik taksi ke sekolah."],
        ["他 坐 飞机 去 北京 。","Tā zuò fēijī qù Běijīng.","Dia naik pesawat ke Beijing."],
        ["我 开车 去 公司 。","Wǒ kāichē qù gōngsī.","Saya menyetir ke kantor."]
      ],
      mistakes: [["我去学校坐出租车。","我坐出租车去学校。","Cara (naik apa) sebelum tujuan."]],
      quiz: [
        ["Urutan benar:",["我坐火车去上海。","我去上海坐火车。","坐火车我上海去。"],"Cara → tujuan."],
        ["Naik pesawat =",["坐飞机","开飞机","上飞机去"],"坐 + kendaraan."]
      ] },
    { id: "g-zenme", title: "怎么 + V — \"bagaimana caranya\"",
      formula: "S + 怎么 + V ?",
      explain: "怎么 sebelum kata kerja menanyakan cara/metode. 怎么去？(Pergi naik apa/bagaimana?), 这个字怎么写？(Karakter ini ditulis bagaimana?).",
      examples: [
        ["你 怎么 去 机场 ？","Nǐ zěnme qù jīchǎng?","Kamu ke bandara naik apa?"],
        ["这 个 字 怎么 读 ？","Zhè ge zì zěnme dú?","Karakter ini dibaca bagaimana?"],
        ["汉语 怎么 说 ？","Hànyǔ zěnme shuō?","Dalam bahasa Mandarin bilangnya bagaimana?"]
      ],
      mistakes: [["你去怎么？","你怎么去？","怎么 sebelum kata kerja."]],
      quiz: [
        ["这个字 ___ 写？",["怎么","什么","哪"],"Cara → 怎么."],
        ["\"Kamu pulang naik apa?\" =",["你怎么回家？","你回家怎么？","你什么回家？"],"怎么 + V."]
      ] },
    { id: "g-le", title: "了 — kejadian sudah terjadi / perubahan",
      formula: "S + V + (O) + 了   |   negasi: 没 + V",
      explain: "了 menandai aksi yang SUDAH selesai (bukan \"tense lampau\" — bisa juga untuk masa depan yang selesai). Negasinya 没(有) + V TANPA 了. Pertanyaan: …了吗？ / …了没有？",
      examples: [
        ["我 到 了 。","Wǒ dào le.","Saya sudah sampai."],
        ["他 去 北京 了 。","Tā qù Běijīng le.","Dia sudah pergi ke Beijing."],
        ["我 没 吃 饭 。","Wǒ méi chī fàn.","Saya belum/tidak makan."]
      ],
      mistakes: [["我没吃饭了。","我没吃饭。","Negasi 没 tidak memakai 了."]],
      quiz: [
        ["(sudah sampai) 飞机到 ___。",["了","吗","吧"],"Selesai → 了."],
        ["Negasi dari 我去了:",["我没去。","我不去了吗。","我没去了。"],"没 + V, tanpa 了."]
      ] },
    { id: "g-yixia", title: "V + 一下 — melunakkan perintah",
      formula: "V + 一下",
      explain: "一下 = \"sebentar / coba\". Membuat permintaan terdengar ringan: 等一下 (tunggu sebentar), 看一下 (lihat sebentar).",
      examples: [
        ["请 等 一下 。","Qǐng děng yíxià.","Tolong tunggu sebentar."],
        ["我 看 一下 。","Wǒ kàn yíxià.","Saya lihat sebentar."],
        ["你 找 一下 老师 。","Nǐ zhǎo yíxià lǎoshī.","Coba kamu cari guru."]
      ],
      mistakes: [["一下看","看一下","一下 setelah kata kerja."]],
      quiz: [
        ["请等 ___。",["一下","一点儿","一些"],"V + 一下."],
        ["Fungsi 一下:",["melunakkan permintaan","menunjukkan masa lalu","negasi"],"Melunakkan."]
      ] },
    { id: "g-liandong", title: "去/来 + Tempat + V — pergi untuk melakukan sesuatu",
      formula: "S + 去/来 + Tempat + V + O",
      explain: "Silabus HSK 1 memuat kalimat dengan dua kata kerja berurutan dalam dua bentuk: tindakan kedua adalah TUJUAN tindakan pertama (#56) — pola ini; dan tindakan pertama adalah CARA melakukan tindakan kedua (#57) — pola 坐 + kendaraan. Kedua tindakan disebut sesuai urutan terjadinya.",
      examples: [
        ["我 去 商店 买 东西 。", "Wǒ qù shāngdiàn mǎi dōngxi.", "Saya pergi ke toko untuk belanja."],
        ["他 来 中国 学习 汉语 。", "Tā lái Zhōngguó xuéxí Hànyǔ.", "Dia datang ke Tiongkok untuk belajar bahasa Mandarin."],
        ["我们 去 饭店 吃 饭 。", "Wǒmen qù fàndiàn chī fàn.", "Kami pergi ke restoran untuk makan."]
      ],
      mistakes: [],
      quiz: [
        ["“Saya ke toko untuk belanja” =", ["我去商店买东西。", "我买东西去商店。", "我商店去买东西。"], "去 + tempat dulu, lalu tujuannya."],
        ["Di 我去饭店吃饭, kata kerja 吃 menunjukkan…", ["tujuan", "cara", "waktu"], "Silabus #56: tindakan kedua = tujuan."]
      ] }
  ],
  dialogue: {
    title: "Menjemput di stasiun",
    lines: [
      ["A","喂，你到了吗？","Wéi, nǐ dào le ma?","Halo, kamu sudah sampai?"],
      ["B","到了！我在火车站外边。","Dào le! Wǒ zài huǒchēzhàn wàibian.","Sudah! Aku di luar stasiun kereta."],
      ["A","你等一下，我开车去找你。","Nǐ děng yíxià, wǒ kāichē qù zhǎo nǐ.","Tunggu sebentar, aku menyetir ke sana mencarimu."],
      ["B","不用，我坐出租车去你家吧。","Búyòng, wǒ zuò chūzūchē qù nǐ jiā ba.","Tidak usah, aku naik taksi ke rumahmu saja."],
      ["A","好，你知道怎么来吗？","Hǎo, nǐ zhīdào zěnme lái ma?","Oke, kamu tahu cara datang ke sini?"],
      ["B","知道。一会儿见！","Zhīdào. Yíhuìr jiàn!","Tahu. Sampai jumpa sebentar lagi!"]
    ],
    questions: [
      ["B sekarang berada di…",["luar stasiun kereta","bandara","rumah A"]],
      ["Akhirnya B ke rumah A dengan…",["taksi","mobil A","kereta"]],
      ["Apakah B sudah sampai di kota itu?",["Sudah","Belum","Tidak jelas"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 12 */
{
  id: "h1u12", level: 1, no: 12, icon: "🎬",
  title: "Hobi & Hiburan",
  goal: "Mengungkapkan hal yang disukai dan memberi pendapat.",
  words: [
    ["喜欢","xǐ huan","suka","v"],
    ["看","kàn","melihat; menonton; membaca","v"],
    ["看见","kàn jiàn","melihat (terlihat)","v"],
    ["听","tīng","mendengarkan","v"],
    ["听见","tīng jiàn","mendengar (terdengar)","v"],
    ["唱","chàng","menyanyi","v"],
    ["歌","gē","lagu","n"],
    ["玩","wán","bermain","v"],
    ["好玩儿","hǎo wánr","seru; menyenangkan","adj"],
    ["电影","diàn yǐng","film","n"],
    ["电影院","diàn yǐng yuàn","bioskop","n"],
    ["电视","diàn shì","televisi","n"],
    ["好看","hǎo kàn","bagus (dilihat); cantik","adj"],
    ["好听","hǎo tīng","merdu; enak didengar","adj"],
    ["狗","gǒu","anjing","n"],
    ["猫","māo","kucing","n"],
    ["只","zhī","satuan hewan","mw"],
    ["觉得","jué de","merasa; berpendapat","v"],
    ["真","zhēn","sungguh; benar-benar","adv"],
    ["非常","fēi cháng","sangat; amat","adv"]
  ],
  grammar: [
    { id: "g-xihuan", title: "喜欢 + V/N",
      formula: "S + 喜欢 + (V) + O",
      explain: "喜欢 bisa diikuti kata benda (喜欢猫) atau kegiatan (喜欢看电影). Bisa diperkuat: 很喜欢, 非常喜欢. Negasi: 不喜欢.",
      examples: [
        ["我 喜欢 猫 。","Wǒ xǐhuan māo.","Saya suka kucing."],
        ["他 很 喜欢 唱 歌 。","Tā hěn xǐhuan chàng gē.","Dia sangat suka menyanyi."],
        ["你 喜欢 看 什么 电影 ？","Nǐ xǐhuan kàn shénme diànyǐng?","Kamu suka nonton film apa?"]
      ],
      mistakes: [["我喜欢很猫。","我很喜欢猫。","很 sebelum 喜欢."]],
      quiz: [
        ["我 ___ 喜欢听歌。(sangat)",["很","是","真的是"],"很 + 喜欢."],
        ["\"Saya tidak suka anjing\" =",["我不喜欢狗。","我没喜欢狗。","我喜欢不狗。"],"不 + 喜欢."]
      ] },
    { id: "g-jian", title: "看 vs 看见 — aksi vs hasil",
      formula: "V + 见 = V + (berhasil ditangkap)",
      explain: "看 = aksi melihat/menonton (proses). 看见 = berhasil terlihat (hasil). Sama: 听 (mendengarkan) vs 听见 (terdengar). Ini contoh pertama \"komplemen hasil\" — V + hasil.",
      examples: [
        ["我 在 看 电视 。","Wǒ zài kàn diànshì.","Saya sedang menonton TV."],
        ["你 看见 我 的 猫 了 吗 ？","Nǐ kànjiàn wǒ de māo le ma?","Kamu melihat kucingku?"],
        ["我 没 听见 。","Wǒ méi tīngjiàn.","Saya tidak mendengar."]
      ],
      mistakes: [["我看了，但是没看。","我看了，但是没看见。","Aksi vs hasil berbeda."]],
      quiz: [
        ["Kamu lihat (menemukan) ponselku? 你 ___ 我的手机了吗？",["看见","看","听"],"Hasil → 看见."],
        ["(maaf, tidak terdengar) 对不起，我没 ___。",["听见","听","看"],"Hasil mendengar → 听见."]
      ] },
    { id: "g-zhen", title: "Penguat kata sifat: 真 / 非常 / 很",
      formula: "真/非常/很 + Adj",
      explain: "Tingkat intensitas (rendah → tinggi): 很 (netral) < 真 (sungguh — emosional, ekspresi spontan) < 非常 (sangat). 觉得 + kalimat = \"menurut saya…\".",
      examples: [
        ["这 个 电影 真 好看 ！","Zhè ge diànyǐng zhēn hǎokàn!","Film ini benar-benar bagus!"],
        ["她 唱 歌 非常 好听 。","Tā chàng gē fēicháng hǎotīng.","Nyanyiannya sangat merdu."],
        ["我 觉得 很 好玩儿 。","Wǒ juéde hěn hǎowánr.","Menurutku seru."]
      ],
      mistakes: [["真是好看。(maksud: sungguh bagus)","真好看。","真 langsung + Adj."]],
      quiz: [
        ["这只猫 ___ 漂亮！",["真","是","在"],"真 + Adj."],
        ["\"Menurut saya, film ini bagus\" =",["我觉得这个电影很好看。","我这个电影觉得好看很。","觉得我电影好看。"],"S + 觉得 + kalimat."]
      ] }
  ],
  dialogue: {
    title: "Akhir pekan",
    lines: [
      ["A","星期天你喜欢做什么？","Xīngqītiān nǐ xǐhuan zuò shénme?","Hari Minggu kamu suka melakukan apa?"],
      ["B","我喜欢去电影院看电影。","Wǒ xǐhuan qù diànyǐngyuàn kàn diànyǐng.","Aku suka ke bioskop nonton film."],
      ["A","我喜欢在家听歌，也喜欢跟我的狗玩儿。","Wǒ xǐhuan zài jiā tīng gē, yě xǐhuan gēn wǒ de gǒu wánr.","Aku suka dengar lagu di rumah, juga suka bermain dengan anjingku."],
      ["B","你有几只狗？","Nǐ yǒu jǐ zhī gǒu?","Kamu punya berapa anjing?"],
      ["A","两只，它们非常好玩儿！","Liǎng zhī, tāmen fēicháng hǎowánr!","Dua ekor, mereka seru sekali!"],
      ["B","真好！我觉得猫也很好。","Zhēn hǎo! Wǒ juéde māo yě hěn hǎo.","Asyik! Menurutku kucing juga bagus."]
    ],
    questions: [
      ["Hobi B adalah…",["menonton film di bioskop","bermain dengan anjing","menyanyi"]],
      ["A punya berapa anjing?",["2","1","3"]],
      ["Menurut B, kucing…",["juga bagus","tidak lucu","lebih seru dari anjing"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 13 */
{
  id: "h1u13", level: 1, no: 13, icon: "📱",
  title: "Telepon & Kemampuan",
  goal: "Menelepon, menyatakan bisa/boleh, dan kegiatan yang sedang berlangsung.",
  words: [
    ["电话","diàn huà","telepon","n"],
    ["打电话","dǎ diàn huà","menelepon","v"],
    ["手机","shǒu jī","ponsel","n"],
    ["电脑","diàn nǎo","komputer","n"],
    ["给","gěi","memberi; untuk/kepada","v"],
    ["说","shuō","berkata; berbicara","v"],
    ["说话","shuō huà","berbicara","v"],
    ["知道","zhī dào","tahu","v"],
    ["会","huì","bisa (hasil belajar); akan","v"],
    ["能","néng","bisa (mampu/kondisi)","v"],
    ["可以","kě yǐ","boleh; bisa (izin)","v"],
    ["正在","zhèng zài","sedang","adv"]
  ],
  grammar: [
    { id: "g-modal", title: "Tiga \"bisa\": 会 / 能 / 可以",
      formula: "S + 会/能/可以 + V",
      explain: "Pohon keputusan: Keterampilan hasil belajar? → 会 (会说汉语). Kemampuan/kondisi fisik saat ini? → 能 (我今天能来). Izin/boleh? → 可以 (这儿可以坐吗？). Negasi: 不会 / 不能 / 不可以.",
      examples: [
        ["我 会 说 汉语 。","Wǒ huì shuō Hànyǔ.","Saya bisa berbahasa Mandarin."],
        ["明天 我 不 能 来 。","Míngtiān wǒ bù néng lái.","Besok saya tidak bisa datang."],
        ["我 可以 坐 这儿 吗 ？","Wǒ kěyǐ zuò zhèr ma?","Bolehkah saya duduk di sini?"]
      ],
      mistakes: [["我能说汉语。(maksud: keterampilan)","我会说汉语。","Keterampilan bahasa → 会."]],
      quiz: [
        ["他 ___ 开车。(sudah belajar)",["会","可以","正在"],"Keterampilan → 会."],
        ["这儿 ___ 打电话吗？(izin)",["可以","会","了"],"Izin → 可以."]
      ] },
    { id: "g-gei", title: "给 + orang + V — melakukan untuk/kepada",
      formula: "S + 给 + Orang + V + (O)",
      explain: "给 sebagai kata depan berarti \"kepada/untuk\" dan diletakkan SEBELUM kata kerja: 给妈妈打电话 (menelepon ibu). Sebagai kata kerja: 给我一本书 (berikan saya sebuah buku).",
      examples: [
        ["我 给 妈妈 打 电话 。","Wǒ gěi māma dǎ diànhuà.","Saya menelepon ibu."],
        ["请 给 我 一 杯 水 。","Qǐng gěi wǒ yì bēi shuǐ.","Tolong beri saya segelas air."],
        ["他 给 我 写 了 一 个 字 。","Tā gěi wǒ xiě le yí ge zì.","Dia menuliskan satu karakter untukku."]
      ],
      mistakes: [["我打电话给妈妈。(kurang alami)","我给妈妈打电话。","给 + orang sebelum kata kerja."]],
      quiz: [
        ["Urutan benar:",["我给你打电话。","我打电话你给。","给我打你电话。"],"给 + Orang + V."],
        ["请 ___ 我一个苹果。",["给","在","和"],"给 = memberi."]
      ] },
    { id: "g-zhengzai", title: "正在 + V (+ 呢) — sedang berlangsung",
      formula: "S + (正)在 + V + O + (呢)",
      explain: "正在 / 在 di depan kata kerja = sedang (progressive). 呢 di akhir boleh ditambahkan untuk nuansa \"lagi…\". Jawaban singkat: 我在吃饭呢.",
      examples: [
        ["我 正在 打 电话 。","Wǒ zhèngzài dǎ diànhuà.","Saya sedang menelepon."],
        ["他 在 看 电视 呢 。","Tā zài kàn diànshì ne.","Dia lagi nonton TV."],
        ["你 在 做 什么 ？","Nǐ zài zuò shénme?","Kamu sedang apa?"]
      ],
      mistakes: [["我吃饭正在。","我正在吃饭。","正在 sebelum kata kerja."]],
      quiz: [
        ["妈妈 ___ 做饭呢。",["正在","了","会"],"Sedang → 正在."],
        ["\"Kamu sedang apa?\" =",["你在做什么？","你做什么了在？","你正在吗？"],"在 + V + 什么."]
      ] }
  ],
  dialogue: {
    title: "Telepon dari ibu",
    lines: [
      ["妈妈","喂，你在做什么呢？","Wéi, nǐ zài zuò shénme ne?","Halo, kamu lagi apa?"],
      ["儿子","我正在用电脑学习汉语。","Wǒ zhèngzài yòng diànnǎo xuéxí Hànyǔ.","Aku sedang belajar bahasa Mandarin pakai komputer."],
      ["妈妈","你会说汉语了吗？","Nǐ huì shuō Hànyǔ le ma?","Kamu sudah bisa bicara Mandarin?"],
      ["儿子","会说一点儿。我能用汉语打电话了！","Huì shuō yìdiǎnr. Wǒ néng yòng Hànyǔ dǎ diànhuà le!","Bisa sedikit. Aku sudah bisa menelepon dalam bahasa Mandarin!"],
      ["妈妈","真好！明天给我打电话吧。","Zhēn hǎo! Míngtiān gěi wǒ dǎ diànhuà ba.","Hebat! Besok telepon Ibu, ya."],
      ["儿子","好的，可以！","Hǎo de, kěyǐ!","Baik, bisa!"]
    ],
    questions: [
      ["Anak itu sedang…",["belajar Mandarin dengan komputer","menonton TV","makan"]],
      ["Seberapa bisa anak itu berbahasa Mandarin?",["sedikit","sangat lancar","belum bisa sama sekali"]],
      ["Ibu meminta anaknya…",["menelepon besok","datang ke rumah","menulis surat"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 14 */
{
  id: "h1u14", level: 1, no: 14, icon: "🌦️",
  title: "Cuaca & Kesehatan",
  goal: "Membicarakan cuaca, kondisi badan, dan pergi berobat.",
  words: [
    ["天气","tiān qì","cuaca","n"],
    ["冷","lěng","dingin","adj"],
    ["热","rè","panas","adj"],
    ["下雨","xià yǔ","hujan (turun hujan)","v"],
    ["雨","yǔ","hujan","n"],
    ["雪","xuě","salju","n"],
    ["怎么样","zěn me yàng","bagaimana (keadaan)","qw"],
    ["有点儿","yǒu diǎnr","agak; sedikit","adv"],
    ["一点儿","yì diǎnr","sedikit","num"],
    ["病","bìng","penyakit; sakit","n"],
    ["生病","shēng bìng","jatuh sakit","v"],
    ["看病","kàn bìng","berobat; memeriksa pasien","v"],
    ["医生","yī shēng","dokter","n"],
    ["医院","yī yuàn","rumah sakit","n"]
  ],
  grammar: [
    { id: "g-youdian", title: "有点儿 + Adj  vs  Adj + 一点儿",
      formula: "有点儿 + Adj (keluhan)  |  Adj + 一点儿 (perbandingan/permintaan)",
      explain: "Posisi menentukan makna! 有点儿 SEBELUM kata sifat = \"agak…\" (biasanya keluhan): 有点儿冷. 一点儿 SESUDAH kata sifat = \"sedikit lebih…\" (meminta/membandingkan): 便宜一点儿.",
      examples: [
        ["今天 有点儿 冷 。","Jīntiān yǒudiǎnr lěng.","Hari ini agak dingin."],
        ["便宜 一点儿 吧 ！","Piányi yìdiǎnr ba!","Lebih murah sedikit dong!"],
        ["我 有点儿 不 舒服 。","Wǒ yǒudiǎnr bù shūfu.","Saya agak tidak enak badan."]
      ],
      mistakes: [["今天冷一点儿。(maksud: agak dingin)","今天有点儿冷。","Keluhan → 有点儿 + Adj."]],
      quiz: [
        ["这个菜 ___ 贵。(agak, mengeluh)",["有点儿","一点儿","一些"],"有点儿 + Adj."],
        ["Minta lebih murah: 便宜 ___ 吧。",["一点儿","有点儿","太"],"Adj + 一点儿."]
      ] },
    { id: "g-zenmeyang", title: "…怎么样？ — menanyakan keadaan/pendapat",
      formula: "N + 怎么样 ?",
      explain: "怎么样 di akhir menanyakan kondisi atau meminta pendapat: 天气怎么样？(Cuacanya bagaimana?). Juga untuk mengusulkan: 我们去看电影，怎么样？(…bagaimana?).",
      examples: [
        ["明天 天气 怎么样 ？","Míngtiān tiānqì zěnmeyàng?","Cuaca besok bagaimana?"],
        ["你 身体 怎么样 ？","Nǐ shēntǐ zěnmeyàng?","Kesehatanmu bagaimana?"],
        ["我们 去 医院 ， 怎么样 ？","Wǒmen qù yīyuàn, zěnmeyàng?","Kita ke rumah sakit, bagaimana?"]
      ],
      mistakes: [["天气怎么样吗？","天气怎么样？","Kata tanya tidak perlu 吗."]],
      quiz: [
        ["那个电影 ___？(bagaimana)",["怎么样","怎么","什么"],"Kondisi/pendapat → 怎么样."],
        ["怎么 vs 怎么样: \"cara\" memakai…",["怎么","怎么样","什么"],"怎么 + V = cara."]
      ] },
    { id: "g-le-change", title: "了 di akhir kalimat = keadaan BERUBAH",
      formula: "Kalimat + 了 (situasi baru)",
      explain: "了 di akhir kalimat juga menandai perubahan keadaan: 下雨了 (sekarang mulai hujan), 我生病了 (saya jatuh sakit), 我二十岁了 (sekarang sudah 20). Bandingkan dengan 天气很冷 (fakta, tanpa perubahan).",
      examples: [
        ["下 雨 了 ！","Xià yǔ le!","Hujan turun! (tadi belum)"],
        ["天气 冷 了 。","Tiānqì lěng le.","Cuaca jadi dingin."],
        ["他 生病 了 ， 去 医院 看病 。","Tā shēngbìng le, qù yīyuàn kànbìng.","Dia jatuh sakit, pergi berobat ke rumah sakit."]
      ],
      mistakes: [["下雪。(maksud: salju mulai turun)","下雪了。","Perubahan → tambahkan 了."]],
      quiz: [
        ["(tadi cerah, sekarang hujan) 下雨 ___！",["了","吗","的"],"Perubahan → 了."],
        ["\"Dia jatuh sakit\" =",["他生病了。","他是病。","他病有。"],"生病 + 了."]
      ] }
  ],
  dialogue: {
    title: "Tidak enak badan",
    lines: [
      ["A","今天天气怎么样？","Jīntiān tiānqì zěnmeyàng?","Cuaca hari ini bagaimana?"],
      ["B","下雨了，有点儿冷。","Xià yǔ le, yǒudiǎnr lěng.","Hujan, agak dingin."],
      ["A","你怎么了？","Nǐ zěnme le?","Kamu kenapa?"],
      ["B","我生病了，有点儿热。","Wǒ shēngbìng le, yǒudiǎnr rè.","Aku sakit, badanku agak panas."],
      ["A","我们去医院看病吧。","Wǒmen qù yīyuàn kànbìng ba.","Ayo kita ke rumah sakit berobat."],
      ["B","好，医生几点上班？","Hǎo, yīshēng jǐ diǎn shàngbān?","Oke, dokternya mulai kerja jam berapa?"]
    ],
    questions: [
      ["Cuaca hari ini…",["hujan dan agak dingin","panas","bersalju"]],
      ["Apa masalah B?",["B sakit (demam)","B lapar","B terlambat"]],
      ["Mereka memutuskan pergi ke…",["rumah sakit","sekolah","supermarket"]]
    ]
  }
},
/* ---------------------------------------------------- UNIT 15 */
{
  id: "h1u15", level: 1, no: 15, icon: "🏠",
  title: "Rumah, Pakaian & Kerja",
  goal: "Mendeskripsikan rumah dan pakaian, membuat larangan, dan bertanya A-tidak-A.",
  words: [
    ["房间","fáng jiān","kamar; ruangan","n"],
    ["桌子","zhuō zi","meja","n"],
    ["椅子","yǐ zi","kursi","n"],
    ["衣服","yī fu","pakaian; baju","n"],
    ["穿","chuān","memakai (pakaian)","v"],
    ["漂亮","piào liang","cantik; indah","adj"],
    ["新","xīn","baru","adj"],
    ["公司","gōng sī","perusahaan; kantor","n"],
    ["工作","gōng zuò","bekerja; pekerjaan","v"],
    ["还","hái","masih; juga; lagi","adv"],
    ["对","duì","benar; terhadap","adj"],
    ["不要","bú yào","jangan","adv"]
  ],
  grammar: [
    { id: "g-anota", title: "Pertanyaan A-tidak-A",
      formula: "V/Adj + 不 + V/Adj ?",
      explain: "Alternatif dari 吗: ulangi kata kerja/sifat dengan 不 di tengah. 是不是 = apakah iya?, 好不好 = baik tidak?, 去不去 = pergi tidak? Jangan digabung dengan 吗. Untuk 有: 有没有.",
      examples: [
        ["你 是 不 是 老师 ？","Nǐ shì bu shì lǎoshī?","Kamu guru atau bukan?"],
        ["这 件 衣服 漂亮 不 漂亮 ？","Zhè jiàn yīfu piàoliang bu piàoliang?","Baju ini cantik tidak?"],
        ["你 有 没有 时间 ？","Nǐ yǒu méiyǒu shíjiān?","Kamu ada waktu tidak?"]
      ],
      mistakes: [["你是不是老师吗？","你是不是老师？","A-tidak-A sudah pertanyaan; jangan + 吗."]],
      quiz: [
        ["你去 ___ 去？",["不","没","吗"],"V + 不 + V."],
        ["Bentuk A-tidak-A untuk 有:",["有没有","有不有","有吗有"],"有 → 有没有."]
      ] },
    { id: "g-buyao", title: "Larangan dengan 不要",
      formula: "(你) + 不要 + V",
      explain: "不要 + kata kerja = \"jangan …\". Lebih lembut: 请不要… Bandingkan: 不想 = tidak ingin; 不要 (+benda) = tidak mau.",
      examples: [
        ["不要 说话 ！","Búyào shuōhuà!","Jangan bicara!"],
        ["请 不要 在 这儿 打 电话 。","Qǐng búyào zài zhèr dǎ diànhuà.","Mohon jangan menelepon di sini."],
        ["你 不要 穿 这 件 衣服 。","Nǐ búyào chuān zhè jiàn yīfu.","Jangan pakai baju ini."]
      ],
      mistakes: [["不说话要！","不要说话！","不要 sebelum kata kerja."]],
      quiz: [
        ["\"Jangan tidur!\" =",["不要睡觉！","睡觉不要！","没要睡觉！"],"不要 + V."],
        ["请 ___ 在房间里吃东西。",["不要","不想","没有"],"Larangan → 不要."]
      ] },
    { id: "g-hai", title: "还 — masih / juga / selain itu",
      formula: "S + 还 + V/Adj",
      explain: "还 = masih (keadaan berlanjut): 他还在公司. Juga \"selain itu, masih ada\": 我还要一杯茶 (saya mau satu gelas teh lagi). Seperti adverbia lain, posisinya sebelum kata kerja.",
      examples: [
        ["他 还 在 公司 工作 。","Tā hái zài gōngsī gōngzuò.","Dia masih bekerja di kantor."],
        ["我 还 要 一 个 包子 。","Wǒ hái yào yí ge bāozi.","Saya mau satu bakpao lagi."],
        ["你 还 有 问题 吗 ？","Nǐ hái yǒu wèntí ma?","Kamu masih ada pertanyaan?"]
      ],
      mistakes: [["还他在工作。","他还在工作。","还 setelah subjek."]],
      quiz: [
        ["十点了，爸爸 ___ 在上班。(masih)",["还","再","也"],"Masih → 还."],
        ["\"Kamu masih ada pertanyaan?\" =",["你还有问题吗？","还你有问题吗？","你有还问题吗？"],"S + 还 + V."]
      ] },
    { id: "g-dui", title: "对 — benar / \"kan?\"",
      formula: "…，对不对？  |  对！",
      explain: "对 = benar. 对不对？ di akhir kalimat = \"…kan? betul tidak?\" (seperti tag question). Jawaban singkat: 对 (betul) / 不对 (salah).",
      examples: [
        ["你 是 印尼 人 ， 对 不 对 ？","Nǐ shì Yìnní rén, duì bu duì?","Kamu orang Indonesia, kan?"],
        ["对 ， 我 是 。","Duì, wǒ shì.","Betul, saya (orang Indonesia)."],
        ["这 个 字 写 得 不 对 。","Zhè ge zì xiě de bú duì.","Karakter ini ditulis tidak benar."]
      ],
      mistakes: [["对吗不对？","对不对？","Pola A-tidak-A: 对不对."]],
      quiz: [
        ["Jawaban \"betul\" =",["对","是吗","好吗"],"对 = benar."],
        ["他是医生，___？(kan?)",["对不对","对吗不","不对吗对"],"Tag question → 对不对."]
      ] },
    { id: "g-he-dui", title: "和 / 对 sebagai kata depan — dengan & kepada",
      formula: "S + 和 + Orang + V   |   S + 对 + Orang + Adj",
      explain: "Silabus HSK 1 membedakan 和 sebagai kata depan yang menunjuk pihak sasaran (#22) dari 和 sebagai kata sambung “dan” (#23). 对 juga tercantum sebagai kata depan (#22). Kata depan + orang diletakkan SEBELUM kata kerja atau kata sifat. CC-CEDICT: 和 = with; 对 = towards; to treat (sb a certain way). Berbeda dengan 对 “benar”.",
      examples: [
        ["大家 对 我 很 好 。", "Dàjiā duì wǒ hěn hǎo.", "Semua orang baik kepadaku."],
        ["老师 对 学生 很 好 。", "Lǎoshī duì xuésheng hěn hǎo.", "Guru baik kepada murid."],
        ["我 想 和 你 说话 。", "Wǒ xiǎng hé nǐ shuōhuà.", "Saya ingin bicara denganmu."]
      ],
      mistakes: [],
      quiz: [
        ["“Dia baik kepadaku” =", ["他对我很好。", "他很好对我。", "他我对很好。"], "对 + orang sebelum kata sifat."],
        ["Di 我想和你说话, 和 berarti…", ["dengan", "dan", "benar"], "和 sebagai kata depan = dengan."]
      ] },
    { id: "g-fuju", title: "Kalimat majemuk: …，也… / …，还…",
      formula: "Klausa 1 ， (S) + 也/还 + V …",
      explain: "Silabus HSK 1 memuat kalimat majemuk tanpa kata penghubung (#59) — dua klausa cukup dipisah koma — dan kalimat majemuk setara dengan …，也… (#60) dan …，还… (#61). 也 dan 还 diletakkan SEBELUM kata kerja di klausa kedua.",
      examples: [
        ["我 是 学生 ， 他 也 是 学生 。", "Wǒ shì xuésheng, tā yě shì xuésheng.", "Saya pelajar, dia juga pelajar."],
        ["我 会 说 汉语 ， 还 会 写 汉字 。", "Wǒ huì shuō Hànyǔ, hái huì xiě Hànzì.", "Saya bisa berbahasa Mandarin, juga bisa menulis hanzi."],
        ["今天 很 冷 ， 我 不 去 学校 。", "Jīntiān hěn lěng, wǒ bú qù xuéxiào.", "Hari ini dingin, saya tidak pergi ke sekolah."]
      ],
      mistakes: [],
      quiz: [
        ["我是学生，他 ___ 是学生。", ["也", "吗", "呢"], "…，也… = juga."],
        ["Di 我会说汉语，还会写汉字, 还 diletakkan…", ["sebelum kata kerja 会", "di akhir kalimat", "sebelum 我"], "也/还 + kata kerja di klausa kedua."]
      ] }
  ],
  dialogue: {
    title: "Kamar baru",
    lines: [
      ["A","这是你的新房间吗？真漂亮！","Zhè shì nǐ de xīn fángjiān ma? Zhēn piàoliang!","Ini kamar barumu? Cantik sekali!"],
      ["B","对！桌子和椅子都是新的。","Duì! Zhuōzi hé yǐzi dōu shì xīn de.","Betul! Meja dan kursinya semua baru."],
      ["A","你还在那个公司工作吗？","Nǐ hái zài nà ge gōngsī gōngzuò ma?","Kamu masih bekerja di perusahaan itu?"],
      ["B","还在。明天我穿这件新衣服上班，好看不好看？","Hái zài. Míngtiān wǒ chuān zhè jiàn xīn yīfu shàngbān, hǎokàn bu hǎokàn?","Masih. Besok aku pakai baju baru ini ke kantor, bagus tidak?"],
      ["A","很好看！不要穿那件旧的了。","Hěn hǎokàn! Búyào chuān nà jiàn jiù de le.","Bagus sekali! Jangan pakai yang lama itu lagi."]
    ],
    questions: [
      ["Apa yang baru di kamar B?",["meja dan kursi","TV","komputer"]],
      ["Apakah B masih bekerja di perusahaan yang sama?",["Ya, masih","Tidak","Baru mulai"]],
      ["Saran A adalah…",["memakai baju baru, jangan yang lama","membeli baju baru","tidak usah kerja"]]
    ]
  }
}
);
