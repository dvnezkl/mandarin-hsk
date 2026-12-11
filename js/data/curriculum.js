/* =========================================================
   Peta kurikulum: Fase 0 (fondasi) + jenjang HSK 3.0
   Sumber angka: silabus HSK 3.0 (dirilis Nov 2025, ujian reguler
   pertama 13 Des 2026). Jam belajar = perkiraan kasar.
   ========================================================= */
window.HSK = window.HSK || {};

HSK.skills = [
  { id: "vocab",     name: "Kosakata",  short: "Kosakata",  icon: "🃏" },
  { id: "grammar",   name: "Grammar",   short: "Grammar",   icon: "🧩" },
  { id: "reading",   name: "Membaca",   short: "Membaca",   icon: "📖" },
  { id: "listening", name: "Mendengar", short: "Mendengar", icon: "🎧" },
  { id: "speaking",  name: "Berbicara", short: "Berbicara", icon: "🗣️" },
  { id: "writing",   name: "Menulis",   short: "Menulis",   icon: "✍️" }
];

HSK.levels = [
  { level: 1, cumWords: 300,  newWords: 300,  hours: 90,  status: "ready",
    exam: "Tertulis ±40 mnt — mendengar, membaca, menulis. Tanpa tes lisan.",
    can: "Perkenalan diri, angka, waktu, keluarga, belanja, makanan — kalimat sederhana sehari-hari." },
  { level: 2, cumWords: 500,  newWords: 200,  hours: 90,  status: "next",
    exam: "Tertulis ±60 mnt. Tanpa tes lisan.",
    can: "Percakapan rutin: arah jalan, rencana, perbandingan sederhana, pengalaman (过)." },
  { level: 3, cumWords: 1000, newWords: 500,  hours: 200, status: "later",
    exam: "Tertulis ±83 mnt + tes LISAN ±15 mnt (wajib mulai HSK 3).",
    can: "Bercerita tentang pengalaman, alasan & pendapat; komplemen arah/hasil; 把 dan 被 dasar." },
  { level: 4, cumWords: 2000, newWords: 1000, hours: 350, status: "later",
    exam: "Tertulis ±85 mnt + lisan ±20 mnt.",
    can: "Diskusi topik umum dengan penutur asli; membaca artikel sederhana." },
  { level: 5, cumWords: 3600, newWords: 1600, hours: 500, status: "later",
    exam: "Tertulis ±110 mnt + lisan ±23 mnt.",
    can: "Membaca koran/majalah, menonton drama, presentasi kerja." },
  { level: 6, cumWords: 5400, newWords: 1800, hours: 700, status: "later",
    exam: "Tertulis ±125 mnt + lisan ±23 mnt.",
    can: "Memahami & mengekspresikan informasi kompleks secara lancar." },
  { level: "7–9", cumWords: 11000, newWords: 5600, hours: 1500, status: "later",
    exam: "Satu ujian gabungan tingkat lanjut (termasuk terjemahan).",
    can: "Tingkat akademik/profesional." }
];

/* Fase 0 — fondasi sebelum HSK 1. Setiap pelajaran ada di Lab Pinyin. */
HSK.phase0 = [
  { id: "p0-tones",   icon: "🎵", title: "4 Nada + Nada Netral", anchor: "tones",
    goal: "Mengenali dan mengucapkan nada 1–4 dan nada netral. Lulus kuis nada ≥ 80%." },
  { id: "p0-initials",icon: "🔤", title: "Inisial (声母)", anchor: "initials",
    goal: "Mengenal 21 bunyi awal, terutama pasangan sulit: zh/ch/sh/r, z/c/s, j/q/x." },
  { id: "p0-finals",  icon: "🔡", title: "Final (韵母)", anchor: "finals",
    goal: "Mengenal 36 bunyi akhir, termasuk ü, -n vs -ng, dan aturan penulisan y/w." },
  { id: "p0-sandhi",  icon: "🔁", title: "Perubahan Nada (变调)", anchor: "sandhi",
    goal: "Aturan 3-3 → 2-3, perubahan 不 dan 一." },
  { id: "p0-hanzi",   icon: "🖌️", title: "Dasar Hanzi: Goresan & Radikal", anchor: "hanzi",
    goal: "8 goresan dasar, 7 aturan urutan goresan, 20 radikal umum." }
];

/* Kontur nada (skala Chao 1–5) — dipakai grafik & Tone Scope */
HSK.tones = [
  { n: 1, name: "Nada 1 — datar tinggi", chao: [5,5],   mark: "ā", tip: "Tahan tinggi & datar, seperti nada \"ting\" yang panjang.", color: "t1" },
  { n: 2, name: "Nada 2 — naik",         chao: [3,5],   mark: "á", tip: "Naik seperti bertanya \"Hah?\"", color: "t2" },
  { n: 3, name: "Nada 3 — turun-naik",   chao: [2,1,4], mark: "ǎ", tip: "Turun rendah lalu naik. Dalam ucapan cepat sering hanya rendah (半三声).", color: "t3" },
  { n: 4, name: "Nada 4 — turun tajam",  chao: [5,1],   mark: "à", tip: "Jatuh tegas seperti memberi perintah \"Stop!\"", color: "t4" },
  { n: 5, name: "Nada netral — ringan",  chao: [3,3],   mark: "a", tip: "Pendek & ringan, tingginya mengikuti suku kata sebelumnya.", color: "t5" }
];

/* Set contoh nada: suku kata yang sama, 4 nada, arti berbeda */
HSK.toneSets = [
  { base: "ma",  chars: ["妈","麻","马","骂"], py: ["mā","má","mǎ","mà"], mean: ["ibu","rami","kuda","memarahi"] },
  { base: "ba",  chars: ["八","拔","把","爸"], py: ["bā","bá","bǎ","bà"], mean: ["delapan","mencabut","pegang","ayah"] },
  { base: "yi",  chars: ["一","姨","椅","意"], py: ["yī","yí","yǐ","yì"], mean: ["satu","bibi","kursi","makna"] },
  { base: "shi", chars: ["诗","十","使","是"], py: ["shī","shí","shǐ","shì"], mean: ["puisi","sepuluh","membuat","adalah"] },
  { base: "tang",chars: ["汤","糖","躺","烫"], py: ["tāng","táng","tǎng","tàng"], mean: ["sup","gula","berbaring","panas sekali"] },
  { base: "wen", chars: ["温","文","稳","问"], py: ["wēn","wén","wěn","wèn"], mean: ["hangat","tulisan","stabil","bertanya"] }
];

HSK.initials = [
  { p: "b", ex: "爸", py: "bà", tip: "seperti p tanpa hembusan (\"p\" dalam \"sapu\")" },
  { p: "p", ex: "怕", py: "pà", tip: "p dengan hembusan udara kuat" },
  { p: "m", ex: "妈", py: "mā", tip: "seperti m" },
  { p: "f", ex: "飞", py: "fēi", tip: "seperti f" },
  { p: "d", ex: "大", py: "dà", tip: "t tanpa hembusan" },
  { p: "t", ex: "他", py: "tā", tip: "t dengan hembusan" },
  { p: "n", ex: "你", py: "nǐ", tip: "seperti n" },
  { p: "l", ex: "来", py: "lái", tip: "seperti l" },
  { p: "g", ex: "哥", py: "gē", tip: "k tanpa hembusan" },
  { p: "k", ex: "看", py: "kàn", tip: "k dengan hembusan" },
  { p: "h", ex: "好", py: "hǎo", tip: "h serak dari tenggorokan (seperti \"kh\")" },
  { p: "j", ex: "鸡", py: "jī", tip: "seperti \"j\" tipis, lidah di belakang gigi bawah" },
  { p: "q", ex: "七", py: "qī", tip: "seperti \"c\" (cinta) dengan hembusan" },
  { p: "x", ex: "西", py: "xī", tip: "antara \"s\" dan \"sy\"" },
  { p: "zh", ex: "中", py: "zhōng", tip: "\"j\" dengan ujung lidah digulung ke atas" },
  { p: "ch", ex: "吃", py: "chī", tip: "\"c\" digulung + hembusan" },
  { p: "sh", ex: "是", py: "shì", tip: "\"sy\" digulung" },
  { p: "r", ex: "人", py: "rén", tip: "seperti \"r\" Inggris lembut / \"zh\" Prancis" },
  { p: "z", ex: "字", py: "zì", tip: "seperti \"ds\" (tanpa hembusan)" },
  { p: "c", ex: "菜", py: "cài", tip: "seperti \"ts\" + hembusan" },
  { p: "s", ex: "四", py: "sì", tip: "seperti s" }
];

HSK.finals = [
  { p: "a", ex: "啊", py: "a" }, { p: "o", ex: "我", py: "wǒ" }, { p: "e", ex: "饿", py: "è", tip: "bukan \"e\" Indonesia — seperti \"ə\" ditarik ke belakang" },
  { p: "i", ex: "一", py: "yī", tip: "setelah z/c/s/zh/ch/sh/r berbunyi seperti \"ɨ\" (dengung)" },
  { p: "u", ex: "五", py: "wǔ" }, { p: "ü", ex: "鱼", py: "yú", tip: "ucapkan \"i\" sambil membulatkan bibir. Setelah j/q/x/y ditulis u" },
  { p: "ai", ex: "爱", py: "ài" }, { p: "ei", ex: "飞", py: "fēi" }, { p: "ao", ex: "好", py: "hǎo" }, { p: "ou", ex: "口", py: "kǒu" },
  { p: "an", ex: "安", py: "ān" }, { p: "en", ex: "门", py: "mén" }, { p: "ang", ex: "忙", py: "máng" }, { p: "eng", ex: "冷", py: "lěng" },
  { p: "ong", ex: "中", py: "zhōng" }, { p: "er", ex: "二", py: "èr" },
  { p: "ia", ex: "家", py: "jiā" }, { p: "ie", ex: "写", py: "xiě" }, { p: "iao", ex: "小", py: "xiǎo" }, { p: "iu", ex: "九", py: "jiǔ", tip: "singkatan dari iou" },
  { p: "ian", ex: "天", py: "tiān", tip: "dibaca \"iɛn\" (mirip \"yen\")" }, { p: "in", ex: "今", py: "jīn" }, { p: "iang", ex: "想", py: "xiǎng" }, { p: "ing", ex: "星", py: "xīng" }, { p: "iong", ex: "熊", py: "xióng" },
  { p: "ua", ex: "花", py: "huā" }, { p: "uo", ex: "多", py: "duō" }, { p: "uai", ex: "快", py: "kuài" }, { p: "ui", ex: "对", py: "duì", tip: "singkatan dari uei" },
  { p: "uan", ex: "晚", py: "wǎn" }, { p: "un", ex: "问", py: "wèn", tip: "singkatan dari uen" }, { p: "uang", ex: "王", py: "wáng" }, { p: "ueng", ex: "翁", py: "wēng" },
  { p: "üe", ex: "月", py: "yuè" }, { p: "üan", ex: "远", py: "yuǎn" }, { p: "ün", ex: "云", py: "yún" }
];

/* Tabel suku kata (tanpa nada) per inisial — untuk tabel referensi */
HSK.syllables = {
  "∅": "a o e ai ei ao ou an en ang eng er yi ya ye yao you yan yin yang ying yong wu wa wo wai wei wan wen wang weng yu yue yuan yun",
  b: "ba bo bai bei bao ban ben bang beng bi bie biao bian bin bing bu",
  p: "pa po pai pei pao pou pan pen pang peng pi pie piao pian pin ping pu",
  m: "ma mo me mai mei mao mou man men mang meng mi mie miao miu mian min ming mu",
  f: "fa fo fei fou fan fen fang feng fu",
  d: "da de dai dei dao dou dan den dang deng dong di die diao diu dian ding du duo dui duan dun",
  t: "ta te tai tao tou tan tang teng tong ti tie tiao tian ting tu tuo tui tuan tun",
  n: "na ne nai nei nao nou nan nen nang neng nong ni nie niao niu nian nin niang ning nu nuo nuan nü nüe",
  l: "la le lai lei lao lou lan lang leng long li lia lie liao liu lian lin liang ling lu luo luan lun lü lüe",
  g: "ga ge gai gei gao gou gan gen gang geng gong gu gua guo guai gui guan gun guang",
  k: "ka ke kai kei kao kou kan ken kang keng kong ku kua kuo kuai kui kuan kun kuang",
  h: "ha he hai hei hao hou han hen hang heng hong hu hua huo huai hui huan hun huang",
  j: "ji jia jie jiao jiu jian jin jiang jing jiong ju jue juan jun",
  q: "qi qia qie qiao qiu qian qin qiang qing qiong qu que quan qun",
  x: "xi xia xie xiao xiu xian xin xiang xing xiong xu xue xuan xun",
  zh: "zha zhe zhi zhai zhei zhao zhou zhan zhen zhang zheng zhong zhu zhua zhuo zhuai zhui zhuan zhun zhuang",
  ch: "cha che chi chai chao chou chan chen chang cheng chong chu chua chuo chuai chui chuan chun chuang",
  sh: "sha she shi shai shei shao shou shan shen shang sheng shu shua shuo shuai shui shuan shun shuang",
  r: "re ri rao rou ran ren rang reng rong ru rua ruo rui ruan run",
  z: "za ze zi zai zei zao zou zan zen zang zeng zong zu zuo zui zuan zun",
  c: "ca ce ci cai cao cou can cen cang ceng cong cu cuo cui cuan cun",
  s: "sa se si sai sao sou san sen sang seng song su suo sui suan sun"
};

/* Perubahan nada */
HSK.sandhi = [
  { rule: "3 + 3 → 2 + 3", desc: "Dua nada 3 berurutan: yang pertama berubah menjadi nada 2. Tulisan pinyin tetap nada 3.",
    ex: [["你好","nǐ hǎo","→ ní hǎo"],["很好","hěn hǎo","→ hén hǎo"],["可以","kě yǐ","→ ké yǐ"]] },
  { rule: "不 + nada 4 → bú", desc: "不 (bù) menjadi bú sebelum nada 4.",
    ex: [["不是","bù shì","→ bú shì"],["不要","bù yào","→ bú yào"],["不客气","bù kèqi","→ bú kèqi"]] },
  { rule: "一 + nada 4 → yí", desc: "一 (yī) menjadi yí sebelum nada 4 (termasuk 个 yang aslinya nada 4).",
    ex: [["一个","yī gè","→ yí ge"],["一下","yī xià","→ yí xià"],["一半","yī bàn","→ yí bàn"]] },
  { rule: "一 + nada 1/2/3 → yì", desc: "一 menjadi yì sebelum nada 1, 2, atau 3. Saat berdiri sendiri/menghitung tetap yī.",
    ex: [["一些","yī xiē","→ yì xiē"],["一点儿","yī diǎnr","→ yì diǎnr"],["一杯","yī bēi","→ yì bēi"]] }
];

/* Goresan dasar & radikal */
HSK.strokes = [
  { name: "横 héng", desc: "horizontal, kiri → kanan", path: "M10 30 L50 30" },
  { name: "竖 shù",  desc: "vertikal, atas → bawah",   path: "M30 8 L30 52" },
  { name: "撇 piě",  desc: "menyapu ke kiri bawah",    path: "M42 10 Q36 36 12 50" },
  { name: "捺 nà",   desc: "menyapu ke kanan bawah",   path: "M14 12 Q30 36 50 48" },
  { name: "点 diǎn", desc: "titik",                    path: "M26 22 L34 34" },
  { name: "提 tí",   desc: "naik ke kanan atas",       path: "M14 44 L46 22" },
  { name: "折 zhé",  desc: "belokan",                  path: "M12 14 L46 14 L46 48" },
  { name: "钩 gōu",  desc: "kait",                     path: "M30 8 L30 46 L20 38" }
];
HSK.strokeRules = [
  ["Atas → bawah", "三 : 一 → 二 → 三"],
  ["Kiri → kanan", "川 : 丿 → 丨 → 丨"],
  ["Horizontal sebelum vertikal", "十 : 一 → 丨"],
  ["Sapuan kiri sebelum sapuan kanan", "人 : 丿 → ㇏"],
  ["Luar → dalam", "月 : bingkai dulu, isi kemudian"],
  ["Dalam → tutup (masuk lalu kunci pintu)", "国 : 冂 → 玉 → 一 penutup"],
  ["Tengah sebelum sisi (simetris)", "小 : 亅 → 八"]
];
HSK.radicals = [
  ["亻","rén","orang","你 他 们 住 休"],
  ["口","kǒu","mulut","吃 喝 吗 叫 唱"],
  ["女","nǚ","perempuan","她 妈 姐 妹 好"],
  ["氵","shuǐ","air","汉 没 漂 汤"],
  ["讠","yán","bicara","说 请 认 识 谁 语"],
  ["扌","shǒu","tangan","打 找 把"],
  ["木","mù","pohon/kayu","椅 桌 校 果"],
  ["日","rì","matahari/hari","明 时 星 昨 早"],
  ["月","yuè","bulan/daging","朋 服 脑"],
  ["心 / 忄","xīn","hati/perasaan","想 忙 您 意"],
  ["艹","cǎo","rumput/tanaman","菜 茶 苹"],
  ["宀","mián","atap","家 字 客 室"],
  ["钅","jīn","logam/emas","钱 钟"],
  ["饣","shí","makanan","饭 饺 饿"],
  ["纟","sī","sutra/benang","给 红"],
  ["辶","chuò","berjalan","这 还 进 远"],
  ["土","tǔ","tanah","在 坐 地"],
  ["火 / 灬","huǒ","api","热 点 照"],
  ["门","mén","pintu","们 问 间"],
  ["车","chē","kendaraan","车 输"]
];
