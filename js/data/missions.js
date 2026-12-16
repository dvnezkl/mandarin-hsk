/* =========================================================
   MISI HARIAN — HSK 1 disajikan sebagai masalah nyata
   Isi tetap 100% HSK 3.0 Level 1: 300 kata & 62 poin grammar (55 awal + 7 dari silabus resmi)
   (urutan unit HSK dipertahankan). Setiap misi = 1 hari belajar.
   Alur cerita: kamu "Devin" (戴文), insinyur Indonesia yang mulai
   bekerja dengan tim dari Tiongkok (rekan: 王小月 Wang Xiaoyue).

   Format:
   { id, unit, icon, title, problem, can, words:[hanzi], grammar:[id],
     tasks: [
       ["build", situasi, "token token …", pinyin, arti],     // susun kalimat
       ["reply", situasi, ucapan_lawan, pinyin, arti_ucapan,
                 [ [jawaban_benar, arti], [salah, arti], [salah, arti] ], alasan ]
     ] }
   ========================================================= */
/* Nama Mandarin-mu: Devin → 戴文 Dài Wén (bukan 德文 Déwén, yang berarti "bahasa Jerman") */
HSK.namePy = { "戴文": "Dài Wén", "王小月": "Wáng Xiǎoyuè", "小月": "Xiǎoyuè", "王": "Wáng", "印尼": "Yìnní", "北京": "Běijīng", "雅加达": "Yǎjiādá" };
HSK.names = { "戴文": "Devin (namamu)", "王小月": "Wang Xiaoyue (nama)", "小月": "Xiaoyue (nama depan)", "王": "Wang (marga)", "印尼": "Indonesia", "北京": "Beijing", "雅加达": "Jakarta" };

HSK.missions = [
  /* ---------------- Unit 1 ---------------- */
  { id: "m01", unit: "h1u01", icon: "📞", title: "Panggilan video pertama",
    problem: "Besok pagi kamu ikut video call pertama dengan tim dari Tiongkok. Kamu harus membuka panggilan dengan sopan, menanyakan kabar, berterima kasih, lalu menutup panggilan.",
    can: "Menyapa dengan sopan, menanyakan kabar, berterima kasih, dan pamit.",
    words: ["你好", "你", "您", "我", "好", "吗", "谢谢", "不客气", "再见", "喂"], grammar: ["g-ma", "g-wei"],
    tasks: [
      ["build", "Panggilan tersambung. Buka dengan sopan (pakai 您): “Halo, apa kabar Bapak/Ibu!”", "喂 ， 您 好 ！", "Wéi, nín hǎo!", "Halo, apa kabar (sopan)!"],
      ["build", "Tanyakan kabar rekanmu.", "你 好 吗 ？", "Nǐ hǎo ma?", "Apa kabarmu?"],
      ["build", "Rekanmu sudah membantu. Ucapkan terima kasih dengan sopan.", "谢谢 您 ！", "Xièxie nín!", "Terima kasih (kepada Anda)!"],
      ["reply", "Kamu berterima kasih, lalu rekanmu menjawab:", "不客气！", "Bú kèqi!", "Sama-sama!",
        [["再见！", "Sampai jumpa!"], ["谢谢！", "Terima kasih!"], ["喂？", "Halo? (telepon)"]], "Setelah “sama-sama”, percakapan selesai, jadi tinggal pamit."],
      ["build", "Tutup panggilan.", "好 ， 再见 ！", "Hǎo, zàijiàn!", "Baik, sampai jumpa!"]
    ] },
  { id: "m02", unit: "h1u01", icon: "🧑‍🤝‍🧑", title: "Siapa adalah siapa?",
    problem: "Di layar ada beberapa orang. Kamu perlu memperkenalkan diri, menunjuk siapa adalah siapa, dan menyapa seluruh tim sekaligus.",
    can: "Memakai kata ganti (saya, dia, mereka) dan kalimat “A adalah B” dengan 是.",
    words: ["他", "她", "它", "们", "我们", "你们", "他们", "她们", "它们", "是"], grammar: ["g-shi", "g-men"],
    tasks: [
      ["build", "Perkenalkan dirimu: “Saya Devin.”", "我 是 戴文 。", "Wǒ shì Dài Wén.", "Saya Devin."],
      ["build", "Sapa seluruh tim sekaligus.", "你们 好 ！", "Nǐmen hǎo!", "Halo semuanya!"],
      ["build", "Tunjuk rekan perempuan: “Dia Wang Xiaoyue.”", "她 是 王小月 。", "Tā shì Wáng Xiǎoyuè.", "Dia (perempuan) Wang Xiaoyue."],
      ["reply", "Seseorang memastikan namamu:", "你是戴文吗？", "Nǐ shì Dài Wén ma?", "Kamu Devin?",
        [["是，我是戴文。", "Ya, saya Devin."], ["她是王小月。", "Dia Wang Xiaoyue."], ["你们好！", "Halo semuanya!"]], "Pertanyaan dengan 吗 dijawab 是 (ya) lalu ulangi kalimatnya."]
    ] },
  { id: "m03", unit: "h1u01", icon: "🙏", title: "Salah panggil nama",
    problem: "Kamu salah mengira orang dan salah memanggil nama. Kamu harus minta maaf, mengoreksi dengan “bukan”, dan bertanya dengan sopan.",
    can: "Minta maaf, menanggapi permintaan maaf, dan menyangkal dengan 不.",
    words: ["不", "对不起", "没关系", "没事", "请", "请问"], grammar: ["g-bu"],
    tasks: [
      ["build", "Kamu tidak yakin siapa yang bicara. Tanya dengan sopan: “Permisi, apakah Anda Wang Xiaoyue?”", "请问 ， 您 是 王小月 吗 ？", "Qǐngwèn, nín shì Wáng Xiǎoyuè ma?", "Permisi, apakah Anda Wang Xiaoyue?"],
      ["reply", "Seseorang mengira kamu orang lain:", "你是王小月吗？", "Nǐ shì Wáng Xiǎoyuè ma?", "Kamu Wang Xiaoyue?",
        [["不是，我是戴文。", "Bukan, saya Devin."], ["是，我是王小月。", "Ya, saya Wang Xiaoyue."], ["没关系。", "Tidak apa-apa."]], "Kamu Devin, jadi jawab 不是 (bukan) lalu sebut namamu."],
      ["build", "Koreksi: “Saya bukan Wang Xiaoyue, saya Devin.”", "我 不 是 王小月 ， 我 是 戴文 。", "Wǒ bú shì Wáng Xiǎoyuè, wǒ shì Dài Wén.", "Saya bukan Wang Xiaoyue, saya Devin."],
      ["reply", "Orang itu sadar salah dan berkata:", "对不起！", "Duìbuqǐ!", "Maaf!",
        [["没关系。", "Tidak apa-apa."], ["谢谢。", "Terima kasih."], ["你好吗？", "Apa kabar?"]], "Jawaban untuk 对不起 adalah 没关系 / 没事."],
      ["build", "Persilakan dia bicara: “Silakan, Bu.” (sopan)", "您 请 ！", "Nín qǐng!", "Silakan (Anda)!"]
    ] },

  /* ---------------- Unit 2 ---------------- */
  { id: "m04", unit: "h1u02", icon: "🪪", title: "Rapat perkenalan proyek",
    problem: "Rapat perkenalan proyek dimulai. Kamu perlu menyapa semua peserta, menanyakan nama orang baru, menyebut namamu, dan bertanya “dia siapa?”.",
    can: "Bertanya & menyebut nama dengan 叫, dan memakai kata tanya 什么 / 谁.",
    words: ["叫", "名字", "什么", "谁", "先生", "女士", "大家"], grammar: ["g-jiao", "g-qw"],
    tasks: [
      ["build", "Sapa semua peserta rapat.", "大家 好 ！", "Dàjiā hǎo!", "Halo semuanya!"],
      ["build", "Tanyakan nama rekan baru.", "你 叫 什么 名字 ？", "Nǐ jiào shénme míngzi?", "Siapa namamu?"],
      ["reply", "Seorang manajer bertanya kepadamu:", "您叫什么名字？", "Nín jiào shénme míngzi?", "Siapa nama Anda?",
        [["我叫戴文。", "Nama saya Devin."], ["我是谁？", "Saya siapa?"], ["大家好！", "Halo semuanya!"]], "Pola jawaban: 我 + 叫 + nama."],
      ["build", "Ada orang yang belum kamu kenal. Tanya: “Dia siapa?”", "他 是 谁 ？", "Tā shì shéi?", "Dia siapa?"],
      ["build", "Sapa manajer laki-laki dengan sopan: “Halo, Pak Wang!”", "王 先生 ， 您 好 ！", "Wáng xiānsheng, nín hǎo!", "Pak Wang, halo!"]
    ] },
  { id: "m05", unit: "h1u02", icon: "🌏", title: "Dari negara mana?",
    problem: "Rekan baru penasaran asalmu. Jelaskan bahwa kamu orang Indonesia, tanyakan balik asalnya, lalu tanyakan nama Mandarin-nya.",
    can: "Menyebut & menanyakan asal negara, dan bertanya balik dengan 呢.",
    words: ["人", "中国", "国", "哪", "哪个", "汉语", "中文", "呢"], grammar: ["g-ne"],
    tasks: [
      ["reply", "Rekan baru bertanya:", "你是哪国人？", "Nǐ shì nǎ guó rén?", "Kamu orang negara mana?",
        [["我是印尼人。", "Saya orang Indonesia."], ["我叫戴文。", "Nama saya Devin."], ["我是中国。", "Saya Tiongkok. (salah: kurang 人)"]], "Negara + 人 = orang dari negara itu."],
      ["build", "Jawab lalu tanya balik secara singkat: “Saya orang Indonesia, kamu?”", "我 是 印尼 人 ， 你 呢 ？", "Wǒ shì Yìnní rén, nǐ ne?", "Saya orang Indonesia, kalau kamu?"],
      ["build", "Tanyakan asal Bu Wang dengan sopan.", "请问 ， 您 是 哪 国 人 ？", "Qǐngwèn, nín shì nǎ guó rén?", "Permisi, Anda orang negara mana?"],
      ["reply", "Bu Wang menjawab dan bertanya balik:", "我是中国人，你呢？", "Wǒ shì Zhōngguó rén, nǐ ne?", "Saya orang Tiongkok, kalau kamu?",
        [["我是印尼人。", "Saya orang Indonesia."], ["我不是中国。", "Saya bukan Tiongkok."], ["你好吗？", "Apa kabar?"]], "呢 artinya “kalau kamu?”, jadi jawab pertanyaan yang sama untuk dirimu."],
      ["build", "Tanyakan nama Mandarin-nya: “Nama Mandarinmu apa?”", "你 叫 什么 中文 名字 ？", "Nǐ jiào shénme Zhōngwén míngzi?", "Nama Mandarinmu apa?"]
    ] },
  { id: "m06", unit: "h1u02", icon: "🤝", title: "Perkenalkan temanmu",
    problem: "Kamu membawa teman ke acara kantor. Perkenalkan dia, jelaskan kalian sama-sama orang Indonesia, dan ucapkan senang berkenalan.",
    can: "Memperkenalkan orang lain, memakai 也 (juga) & 都 (semua), dan 很 + kata sifat.",
    words: ["老师", "学生", "同学", "朋友", "认识", "高兴", "也", "都", "很"], grammar: ["g-yedou"],
    tasks: [
      ["build", "Perkenalkan: “Dia temanku.”", "他 是 我 朋友 。", "Tā shì wǒ péngyou.", "Dia temanku."],
      ["build", "“Kami semua orang Indonesia.”", "我们 都 是 印尼 人 。", "Wǒmen dōu shì Yìnní rén.", "Kami semua orang Indonesia."],
      ["build", "“Dia juga guru.”", "她 也 是 老师 。", "Tā yě shì lǎoshī.", "Dia juga guru."],
      ["reply", "Rekan Tiongkok berkata:", "认识你很高兴！", "Rènshi nǐ hěn gāoxìng!", "Senang berkenalan denganmu!",
        [["认识你我也很高兴！", "Saya juga senang berkenalan denganmu!"], ["没关系。", "Tidak apa-apa."], ["再见！", "Sampai jumpa!"]], "Balas dengan kalimat yang sama + 也 (juga)."],
      ["build", "Tutup perkenalan: “Senang berkenalan dengan kalian!”", "认识 你们 很 高兴 ！", "Rènshi nǐmen hěn gāoxìng!", "Senang berkenalan dengan kalian!"]
    ] },

  /* ---------------- Unit 3 ---------------- */
  { id: "m07", unit: "h1u03", icon: "🔢", title: "Menyebut angka",
    problem: "Rekanmu menyebutkan nomor ruang rapat dan kode akses lewat telepon. Kamu harus bisa memahami dan menyusun angka 0–99.",
    can: "Membaca & menyusun angka 0–99 dengan rumus a × 十 + b.",
    words: ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"], grammar: ["g-num"],
    tasks: [
      ["build", "Susun angka 99.", "九 十 九", "jiǔshíjiǔ", "99 (9 × 10 + 9)"],
      ["build", "Susun angka 25.", "二 十 五", "èrshíwǔ", "25 (2 × 10 + 5)"],
      ["reply", "Rekanmu menyebut nomor ruang rapat:", "五四八", "wǔ sì bā", "lima-empat-delapan",
        [["548", ""], ["584", ""], ["458", ""]], "Nomor ruangan/telepon dibaca digit per digit."],
      ["build", "Susun angka 70.", "七 十", "qīshí", "70 (7 × 10)"],
      ["reply", "Kode aksesnya:", "零六一", "líng liù yī", "nol-enam-satu",
        [["061", ""], ["016", ""], ["601", ""]], "零 = 0, 六 = 6, 一 = 1."]
    ] },
  { id: "m08", unit: "h1u03", icon: "🎂", title: "Anak rekan ikut video call",
    problem: "Anak rekanmu tiba-tiba muncul di video call. Tanyakan umurnya, jawab umurmu, dan sebutkan jumlah teman Tiongkok-mu dengan kata satuan yang benar.",
    can: "Menyebut umur dengan 岁 (tanpa 是), memakai kata satuan 个, dan membedakan 两 vs 二.",
    words: ["几", "岁", "个", "两", "第"], grammar: ["g-sui", "g-mw", "g-liang", "g-di"],
    tasks: [
      ["build", "Tanyakan umur anak itu.", "你 几 岁 ？", "Nǐ jǐ suì?", "Kamu umur berapa?"],
      ["reply", "Anak itu bertanya balik kepadamu:", "你几岁？", "Nǐ jǐ suì?", "Kamu umur berapa?",
        [["我三十岁。", "Saya 30 tahun."], ["我是三十。", "Saya adalah tiga puluh. (salah)"], ["三十个岁。", "Tiga puluh buah tahun. (salah)"]], "Umur: S + angka + 岁, tanpa 是 dan tanpa 个."],
      ["build", "Sebutkan: “dua teman Tiongkok”.", "两 个 中国 朋友", "liǎng ge Zhōngguó péngyou", "dua (orang) teman Tiongkok"],
      ["build", "“Yang kedua adalah Wang Xiaoyue.”", "第 二 个 是 王小月 。", "Dì èr ge shì Wáng Xiǎoyuè.", "Yang kedua adalah Wang Xiaoyue."],
      ["build", "“Dia delapan tahun.”", "她 八 岁 。", "Tā bā suì.", "Dia (perempuan) delapan tahun."],
      ["build", "Kamu yang pertama masuk panggilan: “Saya yang pertama!”", "我 是 第 一 个 ！", "Wǒ shì dì yī ge!", "Saya yang pertama!"]
    ] },
  { id: "m09", unit: "h1u03", icon: "📊", title: "Data tim proyek",
    problem: "Kamu menyiapkan laporan ukuran tim. Tanyakan jumlah orang di tim Tiongkok, pahami angka ratusan–ribuan, dan sebutkan proporsinya.",
    can: "Bertanya jumlah dengan 多少 / 几, angka ratusan & ribuan, dan 一半 (separuh).",
    words: ["多少", "百", "千", "半", "一半", "有"], grammar: ["g-jiduoshao"],
    tasks: [
      ["build", "Tanya: “Tim kalian ada berapa orang?”", "你们 有 多少 人 ？", "Nǐmen yǒu duōshao rén?", "Kalian ada berapa orang?"],
      ["reply", "Rekanmu menyebut jumlah pelajar di kampus mitra:", "我们有一千五百个学生。", "Wǒmen yǒu yìqiān wǔbǎi ge xuésheng.", "Kami punya 1.500 pelajar.",
        [["1.500 pelajar", ""], ["15.000 pelajar", ""], ["150 pelajar", ""]], "一千 = 1.000, 五百 = 500."],
      ["build", "“Separuhnya orang Tiongkok.”", "一半 是 中国 人 。", "Yíbàn shì Zhōngguó rén.", "Separuhnya orang Tiongkok."],
      ["build", "Susun angka 305.", "三 百 零 五", "sānbǎi líng wǔ", "305 (nol di tengah wajib dibaca 零)"],
      ["build", "Tanya: “Kamu punya berapa teman?” (jumlah kecil)", "你 有 几 个 朋友 ？", "Nǐ yǒu jǐ ge péngyou?", "Kamu punya berapa teman?"]
    ] },

  /* ---------------- Unit 4 ---------------- */
  { id: "m10", unit: "h1u04", icon: "🖼️", title: "Foto keluarga saat makan siang",
    problem: "Rekan Tiongkok memperlihatkan foto keluarganya, lalu bertanya tentang keluargamu. Jelaskan berapa orang dan siapa saja.",
    can: "Menyebut jumlah & anggota keluarga dengan 几口人 dan menghubungkan kata benda dengan 和.",
    words: ["家", "家人", "爸爸", "妈妈", "哥哥", "姐姐", "弟弟", "妹妹", "口", "和"], grammar: ["g-kou", "g-he"],
    tasks: [
      ["reply", "Rekanmu bertanya:", "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Keluargamu ada berapa orang?",
        [["我家有四口人。", "Keluargaku ada empat orang."], ["我家有四个人口。", "(salah susunan)"], ["我有四家。", "Saya punya empat rumah."]], "Pola: 家 + 有 + angka + 口 + 人."],
      ["build", "“Ayah, ibu, kakak perempuan, dan saya.”", "爸爸 、 妈妈 、 姐姐 和 我 。", "Bàba, māma, jiějie hé wǒ.", "Ayah, ibu, kakak perempuan, dan saya."],
      ["build", "Tanya balik: “Keluargamu ada berapa orang?”", "你 家 有 几 口 人 ？", "Nǐ jiā yǒu jǐ kǒu rén?", "Keluargamu ada berapa orang?"],
      ["build", "“Kakak laki-laki dan adik laki-laki saya semuanya guru.”", "我 哥哥 和 弟弟 都 是 老师 。", "Wǒ gēge hé dìdi dōu shì lǎoshī.", "Kakak dan adik laki-lakiku semuanya guru."],
      ["build", "“Adik perempuannya juga pelajar.”", "他 妹妹 也 是 学生 。", "Tā mèimei yě shì xuésheng.", "Adik perempuannya juga pelajar."]
    ] },
  { id: "m11", unit: "h1u04", icon: "👶", title: "Punya anak?",
    problem: "Obrolan berlanjut: rekanmu bertanya apakah kamu punya anak dan saudara. Jawab dengan 有 / 没有 (bukan 不有!).",
    can: "Menyatakan punya / tidak punya dengan 有 / 没有.",
    words: ["没有", "儿子", "女儿", "孩子", "小朋友", "男", "女"], grammar: ["g-you"],
    tasks: [
      ["reply", "Rekanmu bertanya:", "你有孩子吗？", "Nǐ yǒu háizi ma?", "Kamu punya anak?",
        [["没有。", "Tidak punya."], ["不有。", "(salah: 有 dinegasikan dengan 没)"], ["我没是孩子。", "(salah)"]], "Negasi 有 selalu 没有, tidak pernah 不有."],
      ["build", "“Dia punya satu putra dan satu putri.”", "她 有 一 个 儿子 和 一 个 女儿 。", "Tā yǒu yí ge érzi hé yí ge nǚ'ér.", "Dia punya satu anak laki-laki dan satu anak perempuan."],
      ["build", "“Saya tidak punya adik laki-laki.”", "我 没有 弟弟 。", "Wǒ méiyǒu dìdi.", "Saya tidak punya adik laki-laki."],
      ["build", "Tanya: “Kamu punya anak?”", "你 有 孩子 吗 ？", "Nǐ yǒu háizi ma?", "Kamu punya anak?"],
      ["build", "Sapa anak kecil itu: “Halo, adik kecil!”", "小朋友 ， 你 好 ！", "Xiǎopéngyou, nǐ hǎo!", "Adik kecil, halo!"]
    ] },
  { id: "m12", unit: "h1u04", icon: "❤️", title: "Milik siapa?",
    problem: "Kamu menunjukkan foto pasangan & temanmu. Jelaskan hubungan dan kepemilikan dengan 的.",
    can: "Menyatakan kepemilikan dengan 的 (pemilik + 的 + benda).",
    words: ["的", "爱", "男朋友", "女朋友"], grammar: ["g-de"],
    tasks: [
      ["build", "“Dia pacarku.” (perempuan)", "她 是 我 的 女朋友 。", "Tā shì wǒ de nǚpéngyou.", "Dia pacarku."],
      ["build", "“Saya sayang keluarga saya!”", "我 爱 我 的 家 ！", "Wǒ ài wǒ de jiā!", "Aku sayang keluargaku!"],
      ["reply", "Rekanmu bertanya:", "你有女朋友吗？", "Nǐ yǒu nǚpéngyou ma?", "Kamu punya pacar?",
        [["没有。", "Tidak punya."], ["不有。", "(salah)"], ["我是女朋友。", "Saya adalah pacar."]], "Lagi-lagi: negasi 有 = 没有."],
      ["build", "“Teman sekelasnya orang Tiongkok.”", "他 的 同学 是 中国 人 。", "Tā de tóngxué shì Zhōngguó rén.", "Teman sekelasnya orang Tiongkok."],
      ["build", "Kenalkan dua rekan lelaki: “Mereka teman kita.”", "他们 是 我们 的 朋友 。", "Tāmen shì wǒmen de péngyou.", "Mereka teman kita."]
    ] },

  /* ---------------- Unit 5 ---------------- */
  { id: "m13", unit: "h1u05", icon: "📅", title: "Menjadwalkan kunjungan",
    problem: "Tim Tiongkok ingin menjadwalkan kunjungan ke Jakarta. Kamu harus menyebut dan menanyakan tanggal dengan urutan Mandarin: tahun → bulan → tanggal.",
    can: "Menyebut & menanyakan tanggal (besar → kecil) dan kata waktu 今天/明天/昨天/今年.",
    words: ["年", "月", "日", "号", "今天", "明天", "昨天", "今年", "明年", "去年"], grammar: ["g-date"],
    tasks: [
      ["build", "Tanya: “Hari ini tanggal berapa?”", "今天 几 月 几 号 ？", "Jīntiān jǐ yuè jǐ hào?", "Hari ini tanggal berapa (bulan berapa, tanggal berapa)?"],
      ["build", "“Hari ini tanggal 11 Desember.”", "今天 十二 月 十一 号 。", "Jīntiān shí'èr yuè shíyī hào.", "Hari ini 11 Desember."],
      ["reply", "Rekanmu menyebut tanggal kunjungan:", "二零二六年三月五号", "èr líng èr liù nián sān yuè wǔ hào", "tahun 2026, bulan 3, tanggal 5",
        [["5 Maret 2026", ""], ["3 Mei 2026", ""], ["26 Maret 2005", ""]], "Urutan Mandarin: tahun → bulan → tanggal (seperti format ISO YYYY-MM-DD)."],
      ["build", "“Tahun lalu saya berumur 30.”", "我 去年 三十 岁 。", "Wǒ qùnián sānshí suì.", "Tahun lalu saya 30 tahun."]
    ] },
  { id: "m14", unit: "h1u05", icon: "🗓️", title: "Hari apa kamu senggang?",
    problem: "Kamu perlu mencari hari yang cocok untuk rapat. Tanyakan hari dan kapan rekanmu punya waktu, lalu sebut harimu (keterangan waktu SEBELUM kata kerja).",
    can: "Menyebut hari (星期 + angka) dan meletakkan keterangan waktu sebelum kata kerja.",
    words: ["星期", "星期日", "星期天", "天", "时候", "时间"], grammar: ["g-xingqi", "g-timepos"],
    tasks: [
      ["build", "Tanya: “Besok hari apa?”", "明天 星期 几 ？", "Míngtiān xīngqī jǐ?", "Besok hari apa?"],
      ["reply", "Rekanmu menjawab:", "今天星期五。", "Jīntiān xīngqī wǔ.", "Hari ini hari Jumat.",
        [["Jumat", ""], ["Kamis", ""], ["Minggu", ""]], "星期一 = Senin … 星期五 = Jumat (hitung dari Senin)."],
      ["build", "Tanya: “Kapan kamu punya waktu?”", "你 什么 时候 有 时间 ？", "Nǐ shénme shíhou yǒu shíjiān?", "Kapan kamu punya waktu?"],
      ["build", "“Hari Senin saya punya waktu.”", "我 星期 一 有 时间 。", "Wǒ xīngqī yī yǒu shíjiān.", "Hari Senin saya ada waktu."],
      ["build", "“Hari Minggu saya tidak punya waktu.”", "我 星期天 没有 时间 。", "Wǒ xīngqītiān méiyǒu shíjiān.", "Hari Minggu saya tidak ada waktu."]
    ] },
  { id: "m15", unit: "h1u05", icon: "⏰", title: "Jam berapa rapatnya?",
    problem: "Rapat sudah dijadwalkan. Sekarang tentukan jamnya, pahami jam yang disebut rekanmu, dan jelaskan durasi.",
    can: "Menyebut jam (点 / 分 / 半) dan durasi (小时 / 分钟).",
    words: ["现在", "点", "分", "分钟", "小时"], grammar: ["g-clock"],
    tasks: [
      ["build", "Tanya: “Sekarang jam berapa?”", "现在 几 点 ？", "Xiànzài jǐ diǎn?", "Sekarang jam berapa?"],
      ["reply", "Rekanmu menjawab:", "现在七点半。", "Xiànzài qī diǎn bàn.", "Sekarang jam setengah delapan (7.30).",
        [["07.30", ""], ["07.15", ""], ["08.30", ""]], "七点半 = jam 7 lewat setengah = 07.30."],
      ["build", "“Saya ada waktu jam 2 lewat 10.”", "我 两 点 十 分 有 时间 。", "Wǒ liǎng diǎn shí fēn yǒu shíjiān.", "Saya ada waktu jam 02.10."],
      ["build", "Jelaskan konversi: “Satu jam adalah enam puluh menit.”", "一 个 小时 是 六十 分钟 。", "Yí ge xiǎoshí shì liùshí fēnzhōng.", "Satu jam adalah 60 menit."],
      ["build", "“Sekarang jam 3 lewat 5 menit.”", "现在 三 点 五 分 。", "Xiànzài sān diǎn wǔ fēn.", "Sekarang jam 03.05."]
    ] },

  /* ---------------- Unit 6 ---------------- */
  { id: "m16", unit: "h1u06", icon: "🌅", title: "Jadwal harianmu",
    problem: "Beijing lebih cepat 1 jam dari Jakarta. Jelaskan jadwal harianmu supaya tim tahu kapan bisa menghubungimu.",
    can: "Menceritakan rutinitas: subjek + waktu + kegiatan.",
    words: ["早上", "上午", "中午", "下午", "晚上", "起床", "睡觉", "休息"], grammar: ["g-routine"],
    tasks: [
      ["build", "“Saya bangun jam 6 pagi.”", "我 早上 六 点 起床 。", "Wǒ zǎoshang liù diǎn qǐchuáng.", "Saya bangun jam 6 pagi."],
      ["build", "“Saya tidur jam 11 malam.”", "我 晚上 十一 点 睡觉 。", "Wǒ wǎnshang shíyī diǎn shuìjiào.", "Saya tidur jam 11 malam."],
      ["reply", "Rekanmu bertanya:", "你几点起床？", "Nǐ jǐ diǎn qǐchuáng?", "Kamu bangun jam berapa?",
        [["我早上六点起床。", "Saya bangun jam 6 pagi."], ["我起床早上六点。", "(salah: waktu harus sebelum kata kerja)"], ["六点我是起床。", "(salah: tidak pakai 是)"]], "Rumus: S + waktu + V."],
      ["build", "Tanya: “Siang hari kamu istirahat?”", "你 中午 休息 吗 ？", "Nǐ zhōngwǔ xiūxi ma?", "Kamu istirahat siang?"],
      ["build", "“Sore hari saya ada waktu.”", "我 下午 有 时间 。", "Wǒ xiàwǔ yǒu shíjiān.", "Sore hari saya ada waktu."]
    ] },
  { id: "m17", unit: "h1u06", icon: "💼", title: "Sibuk sekali!",
    problem: "Minggu ini sangat sibuk. Beri tahu rekanmu bahwa kamu sibuk, jam berapa berangkat dan pulang kerja.",
    can: "Memakai kata sifat sebagai predikat (S + 很 + Adj) dan kata 上班 / 下班.",
    words: ["上班", "下班", "忙", "白天", "早", "晚", "睡"], grammar: ["g-hen"],
    tasks: [
      ["build", "“Hari ini saya sibuk sekali.”", "今天 我 很 忙 。", "Jīntiān wǒ hěn máng.", "Hari ini saya sangat sibuk."],
      ["build", "“Saya berangkat kerja jam 8 pagi.”", "我 上午 八 点 上班 。", "Wǒ shàngwǔ bā diǎn shàngbān.", "Saya mulai kerja jam 8 pagi."],
      ["reply", "Rekanmu bertanya:", "你忙吗？", "Nǐ máng ma?", "Kamu sibuk?",
        [["我很忙。", "Saya sangat sibuk."], ["我是忙。", "(salah: kata sifat tanpa 是)"], ["我忙很。", "(salah urutan)"]], "Kata sifat tidak memakai 是: S + 很 + Adj."],
      ["build", "Tanya: “Kamu pulang kerja jam berapa?”", "你 几 点 下班 ？", "Nǐ jǐ diǎn xiàbān?", "Kamu pulang kerja jam berapa?"]
    ] },
  { id: "m18", unit: "h1u06", icon: "🔁", title: "Nanti dilanjutkan lagi",
    problem: "Kamu lelah dan perlu menunda pekerjaan. Katakan kamu istirahat dulu lalu lanjut lagi, dan tutup percakapan dengan “sampai besok”.",
    can: "Memakai 再 untuk “lagi / nanti” dan menanyakan kegiatan dengan 做.",
    words: ["再", "做", "事"], grammar: ["g-zai"],
    tasks: [
      ["build", "“Saya istirahat dulu, nanti dikerjakan lagi.”", "我 休息 ， 再 做 。", "Wǒ xiūxi, zài zuò.", "Saya istirahat dulu, lalu kerjakan lagi."],
      ["build", "Tanya: “Hari ini kamu mengerjakan apa?”", "你 今天 做 什么 ？", "Nǐ jīntiān zuò shénme?", "Hari ini kamu mengerjakan apa?"],
      ["reply", "Rekanmu bertanya:", "你有事吗？", "Nǐ yǒu shì ma?", "Kamu ada urusan?",
        [["没事，谢谢！", "Tidak ada apa-apa, terima kasih!"], ["我不事。", "(salah)"], ["我很事。", "(salah)"]], "没事 = tidak ada urusan / tidak apa-apa."],
      ["build", "“Sampai besok!”", "明天 再见 ！", "Míngtiān zàijiàn!", "Sampai jumpa besok!"]
    ] },

  /* ---------------- Unit 7 ---------------- */
  { id: "m19", unit: "h1u07", icon: "🍳", title: "Sarapan di hotel Beijing",
    problem: "Hari pertama di Beijing, kamu sarapan di hotel. Pelayan bertanya mau makan & minum apa. Pesan dan tolak yang tidak kamu mau.",
    can: "Menyatakan keinginan dengan 想 (ingin) + kata kerja.",
    words: ["吃", "喝", "早饭", "牛奶", "鸡蛋", "面包", "水", "茶", "想"], grammar: ["g-xiang-yao"],
    tasks: [
      ["reply", "Pelayan bertanya:", "你想喝什么？", "Nǐ xiǎng hē shénme?", "Kamu ingin minum apa?",
        [["我想喝茶。", "Saya ingin minum teh."], ["我喝想茶。", "(salah urutan)"], ["我是茶。", "Saya adalah teh."]], "Pola: S + 想 + V + O."],
      ["build", "“Saya ingin makan roti dan telur.”", "我 想 吃 面包 和 鸡蛋 。", "Wǒ xiǎng chī miànbāo hé jīdàn.", "Saya ingin makan roti dan telur."],
      ["build", "“Saya tidak ingin minum susu.”", "我 不 想 喝 牛奶 。", "Wǒ bù xiǎng hē niúnǎi.", "Saya tidak ingin minum susu."],
      ["build", "Tanya rekanmu: “Kamu ingin minum apa?”", "你 想 喝 什么 ？", "Nǐ xiǎng hē shénme?", "Kamu ingin minum apa?"],
      ["build", "“Sarapan saya minum air.”", "早饭 我 喝 水 。", "Zǎofàn wǒ hē shuǐ.", "Saat sarapan saya minum air."]
    ] },
  { id: "m20", unit: "h1u07", icon: "🥟", title: "Mentraktir tim di restoran",
    problem: "Kamu mentraktir tim makan malam di restoran Tiongkok. Pesan makanan dengan 要 dan ajak semua orang dengan 吧.",
    can: "Memesan dengan 要 dan mengajak / menyarankan dengan 吧.",
    words: ["要", "饭", "米饭", "菜", "饺子", "包子", "面条儿", "杯子", "饭店", "吧"], grammar: ["g-ba", "g-bei"],
    tasks: [
      ["reply", "Pelayan bertanya:", "你们要吃什么？", "Nǐmen yào chī shénme?", "Kalian mau makan apa?",
        [["我要饺子和米饭。", "Saya mau pangsit dan nasi."], ["我吃要饺子。", "(salah urutan)"], ["我们是饺子。", "Kami adalah pangsit."]], "Pola memesan: 我 + 要 + makanan."],
      ["build", "“Ayo kita makan pangsit!”", "我们 吃 饺子 吧 ！", "Wǒmen chī jiǎozi ba!", "Ayo kita makan pangsit!"],
      ["build", "“Saya mau dua bakpao.”", "我 要 两 个 包子 。", "Wǒ yào liǎng ge bāozi.", "Saya pesan dua bakpao."],
      ["build", "Sarankan: “Kamu minum teh saja.”", "你 喝 茶 吧 。", "Nǐ hē chá ba.", "Kamu minum teh saja."],
      ["build", "“Saya mau mi.”", "我 要 面条儿 。", "Wǒ yào miàntiáor.", "Saya pesan mi."]
    ] },
  { id: "m21", unit: "h1u07", icon: "🍎", title: "Memuji masakan",
    problem: "Rekanmu memasak makan malam untukmu. Puji masakannya dan ceritakan kebiasaan makanmu.",
    can: "Memakai 好 + V (好吃 = enak) dan kata waktu makan (午饭, 晚饭).",
    words: ["午饭", "晚饭", "做饭", "好吃", "苹果", "水果"], grammar: ["g-hao-v"],
    tasks: [
      ["build", "“Pangsitnya enak sekali!”", "饺子 很 好吃 ！", "Jiǎozi hěn hǎochī!", "Pangsitnya sangat enak!"],
      ["reply", "Rekanmu bertanya:", "中国菜好吃吗？", "Zhōngguó cài hǎochī ma?", "Masakan Tiongkok enak?",
        [["很好吃！", "Sangat enak!"], ["很吃好！", "(salah)"], ["好吃很！", "(salah urutan)"]], "很 selalu di depan kata sifat: 很 + 好吃."],
      ["build", "“Malam ini saya yang masak.”", "今天 晚上 我 做饭 。", "Jīntiān wǎnshang wǒ zuòfàn.", "Malam ini saya memasak."],
      ["build", "“Makan siang saya makan apel.”", "午饭 我 吃 苹果 。", "Wǔfàn wǒ chī píngguǒ.", "Makan siang saya makan apel."],
      ["build", "Ajak: “Ayo makan malam!”", "我们 吃 晚饭 吧 ！", "Wǒmen chī wǎnfàn ba!", "Ayo kita makan malam!"]
    ] },

  /* ---------------- Unit 8 ---------------- */
  { id: "m22", unit: "h1u08", icon: "💰", title: "Berapa harganya?",
    problem: "Di pasar oleh-oleh, kamu ingin membeli buah. Tanyakan harga dan tunjuk barang yang kamu mau.",
    can: "Menanyakan harga (多少钱) dan menunjuk dengan 这 / 那 + kata satuan.",
    words: ["买", "钱", "块", "元", "多", "少", "这", "那"], grammar: ["g-price", "g-zhena"],
    tasks: [
      ["build", "Tanya: “Ini berapa harganya?”", "这 个 多少 钱 ？", "Zhè ge duōshao qián?", "Ini berapa harganya?"],
      ["reply", "Penjual menjawab:", "十五块。", "Shíwǔ kuài.", "Lima belas yuan.",
        [["15 yuan", ""], ["50 yuan", ""], ["5 yuan", ""]], "十五 = 15, 块 = yuan (lisan)."],
      ["build", "“Saya ingin beli yang itu.”", "我 想 买 那 个 。", "Wǒ xiǎng mǎi nà ge.", "Saya ingin beli yang itu."],
      ["build", "Tanya: “Apel ini berapa?”", "这 个 苹果 多少 钱 ？", "Zhè ge píngguǒ duōshao qián?", "Apel ini berapa harganya?"],
      ["build", "“Saya tidak punya banyak uang.”", "我 没有 很 多 钱 。", "Wǒ méiyǒu hěn duō qián.", "Saya tidak punya banyak uang."]
    ] },
  { id: "m23", unit: "h1u08", icon: "🏷️", title: "Mahal! Waktunya menawar",
    problem: "Harganya terlalu mahal. Protes dengan sopan, pahami klaim penjual, dan tanyakan apa yang dia jual.",
    can: "Memakai 太 + Adj + 了 (terlalu…!) dan kata 贵 / 便宜.",
    words: ["贵", "便宜", "太", "了", "卖", "东西"], grammar: ["g-tai"],
    tasks: [
      ["build", "“Terlalu mahal!”", "太 贵 了 ！", "Tài guì le!", "Terlalu mahal!"],
      ["reply", "Penjual berkata:", "这个很便宜！", "Zhè ge hěn piányi!", "Ini murah sekali!",
        [["不便宜，太贵了！", "Tidak murah, terlalu mahal!"], ["太便宜了吗？", "(tidak nyambung)"], ["我是便宜。", "Saya murah."]], "Bantah dengan 不 + Adj lalu 太…了."],
      ["build", "Tanya: “Dia jual barang apa?”", "他 卖 什么 东西 ？", "Tā mài shénme dōngxi?", "Dia jual barang apa?"],
      ["build", "“Ini tidak terlalu mahal.”", "这 个 不 太 贵 。", "Zhè ge bú tài guì.", "Ini tidak terlalu mahal."],
      ["build", "“Bagus sekali!”", "太 好 了 ！", "Tài hǎo le!", "Bagus sekali!"]
    ] },
  { id: "m24", unit: "h1u08", icon: "🛒", title: "Belanja di supermarket",
    problem: "Kamu belanja kebutuhan apartemen di supermarket dan toko buku. Sebutkan barang yang mau dibeli dengan kata satuan yang tepat.",
    can: "Memakai 一些 / 有的 / 有些 dan kata satuan 本 (buku) & 件 (pakaian/urusan).",
    words: ["商店", "超市", "店", "书店", "本", "件", "些", "一些", "有的", "有些", "书"], grammar: ["g-yixie"],
    tasks: [
      ["build", "“Saya ingin beli beberapa buah.”", "我 想 买 一些 水果 。", "Wǒ xiǎng mǎi yìxiē shuǐguǒ.", "Saya ingin beli beberapa buah."],
      ["build", "“Buku ini bagus.”", "这 本 书 很 好 。", "Zhè běn shū hěn hǎo.", "Buku ini bagus."],
      ["build", "“Sebagian barang mahal.”", "有的 东西 很 贵 。", "Yǒude dōngxi hěn guì.", "Sebagian barang mahal."],
      ["reply", "Teman berkomentar di supermarket:", "有些东西很贵。", "Yǒuxiē dōngxi hěn guì.", "Sebagian barang mahal.",
        [["Sebagian barang mahal.", ""], ["Semua barang murah.", ""], ["Barang ini sangat murah.", ""]], "有些 = sebagian / beberapa."],
      ["build", "“Saya ingin beli dua buku.”", "我 想 买 两 本 书 。", "Wǒ xiǎng mǎi liǎng běn shū.", "Saya ingin beli dua buku."]
    ] },

  /* ---------------- Unit 9 ---------------- */
  { id: "m25", unit: "h1u09", icon: "📍", title: "Tersesat & menelepon",
    problem: "Kamu tersesat di Beijing dan menelepon rekanmu. Katakan di mana kamu, tanya di mana dia, dan cari tahu apakah Pak Wang ada.",
    can: "Memakai 在 + tempat (berada di) dan kata tempat 这儿 / 那儿 / 哪儿.",
    words: ["在", "这儿", "那儿", "哪儿", "这里", "那里", "哪里"], grammar: ["g-zai-loc"],
    tasks: [
      ["build", "Tanya: “Kamu di mana?”", "你 在 哪儿 ？", "Nǐ zài nǎr?", "Kamu di mana?"],
      ["build", "“Saya di sini.”", "我 在 这儿 。", "Wǒ zài zhèr.", "Saya di sini."],
      ["reply", "Resepsionis bertanya:", "王老师在吗？", "Wáng lǎoshī zài ma?", "Apakah Guru Wang ada?",
        [["他不在。", "Dia tidak ada."], ["他不是。", "Dia bukan."], ["他没有。", "Dia tidak punya."]], "在 juga berarti “ada (di tempat)”; negasinya 不在."],
      ["build", "Tanya: “Hotelnya di mana?”", "饭店 在 哪里 ？", "Fàndiàn zài nǎlǐ?", "Hotelnya di mana?"],
      ["build", "“Teman saya di sana.”", "我 朋友 在 那儿 。", "Wǒ péngyou zài nàr.", "Teman saya di sana."]
    ] },
  { id: "m26", unit: "h1u09", icon: "📱", title: "Di mana ponselku?",
    problem: "Kamu tidak menemukan barang di kantor. Jelaskan posisi benda dengan kata posisi (atas, bawah, depan, belakang, luar).",
    can: "Menyebut posisi: benda + 在 + tempat + 上/下/前/后/里/外.",
    words: ["上", "下", "前", "后", "里", "外", "边", "外边", "这边", "那边", "桌子", "椅子"], grammar: ["g-fangwei", "g-cunxian"],
    tasks: [
      ["build", "“Bukunya di atas meja.”", "书 在 桌子 上 。", "Shū zài zhuōzi shang.", "Bukunya di atas meja."],
      ["build", "“Gelasnya di bawah kursi.”", "杯子 在 椅子 下 。", "Bēizi zài yǐzi xià.", "Gelasnya di bawah kursi."],
      ["reply", "Kamu bertanya, rekanmu menjawab:", "超市在饭店后边。", "Chāoshì zài fàndiàn hòubian.", "Supermarketnya di belakang hotel.",
        [["Supermarket di belakang hotel.", ""], ["Hotel di belakang supermarket.", ""], ["Supermarket di depan hotel.", ""]], "Rumus: A 在 B + posisi = A berada di posisi B."],
      ["build", "“Dia di luar.”", "他 在 外边 。", "Tā zài wàibian.", "Dia di luar."],
      ["build", "“Teh ada di sebelah sini.”", "茶 在 这边 。", "Chá zài zhèbian.", "Tehnya di sebelah sini."],
      ["build", "Jelaskan isi meja: “Di atas meja ada sebuah buku.”", "桌子 上 有 一 本 书 。", "Zhuōzi shang yǒu yì běn shū.", "Di atas meja ada sebuah buku."]
    ] },
  { id: "m27", unit: "h1u09", icon: "🏠", title: "Kamu tinggal di mana?",
    problem: "Rekan baru bertanya tempat tinggalmu dan barang milikmu. Jelaskan di mana kamu tinggal dan melakukan kegiatan.",
    can: "Memakai 在 + tempat + kata kerja (melakukan sesuatu di suatu tempat) dan 这些 / 那些.",
    words: ["住", "这个", "那个", "哪些", "这些", "那些"], grammar: ["g-zai-v"],
    tasks: [
      ["reply", "Rekan baru bertanya:", "你住在哪儿？", "Nǐ zhù zài nǎr?", "Kamu tinggal di mana?",
        [["我住在雅加达。", "Saya tinggal di Jakarta."], ["我在住雅加达。", "(salah urutan)"], ["我是住雅加达。", "(salah)"]], "Pola: 住 + 在 + tempat."],
      ["build", "“Saya makan di rumah.”", "我 在 家 吃 饭 。", "Wǒ zài jiā chī fàn.", "Saya makan di rumah."],
      ["build", "“Ini semua milik saya.”", "这些 是 我 的 。", "Zhèxiē shì wǒ de.", "Ini semua milik saya."],
      ["build", "Tanya: “Yang mana saja punyamu?”", "哪些 是 你 的 ？", "Nǎxiē shì nǐ de?", "Yang mana saja punyamu?"],
      ["build", "“Yang itu punya dia.”", "那个 是 他 的 。", "Nàge shì tā de.", "Yang itu punya dia."]
    ] },

  /* ---------------- Unit 10 ---------------- */
  { id: "m28", unit: "h1u10", icon: "🏫", title: "Daftar kursus Mandarin",
    problem: "Kantor menawarimu kursus Mandarin. Tanyakan jadwal kelas dan jelaskan di mana kamu belajar.",
    can: "Memakai 学习 / 上课 / 下课 dan kata kerja + objek bawaan.",
    words: ["学", "学习", "学校", "上课", "下课", "课", "上学"], grammar: ["g-vo"],
    tasks: [
      ["build", "“Saya belajar bahasa Mandarin.”", "我 学习 汉语 。", "Wǒ xuéxí Hànyǔ.", "Saya belajar bahasa Mandarin."],
      ["build", "Tanya: “Jam berapa kelas dimulai?”", "几 点 上课 ？", "Jǐ diǎn shàngkè?", "Kelasnya mulai jam berapa?"],
      ["reply", "Kamu bertanya ke staf kursus:", "你们几点下课？", "Nǐmen jǐ diǎn xiàkè?", "Kelas kalian selesai jam berapa?",
        [["十二点下课。", "Selesai jam 12."], ["下课十二点。", "(salah: waktu sebelum kata kerja)"], ["十二点是下课。", "(salah)"]], "Waktu selalu di depan kata kerja."],
      ["build", "“Saya belajar bahasa Mandarin di sekolah.”", "我 在 学校 学习 汉语 。", "Wǒ zài xuéxiào xuéxí Hànyǔ.", "Saya belajar Mandarin di sekolah."],
      ["build", "“Hari ini tidak ada kelas.”", "今天 没有 课 。", "Jīntiān méiyǒu kè.", "Hari ini tidak ada kelas."]
    ] },
  { id: "m29", unit: "h1u10", icon: "✏️", title: "Bertanya kepada guru",
    problem: "Di kelas ada hanzi yang tidak kamu tahu cara membacanya. Bertanyalah kepada guru dengan pola yang benar.",
    can: "Memakai 问 + orang + hal, dan 怎么 + kata kerja (bagaimana caranya).",
    words: ["问", "问题", "读", "写", "字", "汉字", "怎么"], grammar: ["g-wen"],
    tasks: [
      ["build", "“Saya bertanya satu pertanyaan kepada guru.”", "我 问 老师 一 个 问题 。", "Wǒ wèn lǎoshī yí ge wèntí.", "Saya bertanya satu pertanyaan kepada guru."],
      ["build", "Tanya: “Huruf ini dibaca bagaimana?”", "这 个 字 怎么 读 ？", "Zhè ge zì zěnme dú?", "Huruf ini dibaca bagaimana?"],
      ["build", "Tanya: “Permisi, sekolahnya di mana?”", "请问 ， 学校 在 哪儿 ？", "Qǐngwèn, xuéxiào zài nǎr?", "Permisi, sekolahnya di mana?"],
      ["reply", "Teman sekelas berkata:", "老师，我有一个问题。", "Lǎoshī, wǒ yǒu yí ge wèntí.", "Guru, saya punya satu pertanyaan.",
        [["Guru, saya punya satu pertanyaan.", ""], ["Guru, saya punya satu huruf.", ""], ["Guru, saya bertanya satu orang.", ""]], "问题 = pertanyaan / masalah."],
      ["build", "Tanya: “Hanzi ini ditulis bagaimana?”", "这 个 汉字 怎么 写 ？", "Zhè ge Hànzì zěnme xiě?", "Hanzi ini ditulis bagaimana?"]
    ] },
  { id: "m30", unit: "h1u10", icon: "🎓", title: "Besar atau kecil",
    problem: "Rekanmu bercerita tentang sekolah anak-anaknya. Deskripsikan sekolah dan orang dengan kata sifat + 的.",
    can: "Menjelaskan benda dengan Adj + 的 + N, dan jenjang sekolah (小学 / 中学 / 大学).",
    words: ["大", "小", "大学", "大学生", "小学", "小学生", "中学", "中学生", "读书"], grammar: ["g-adj-de"],
    tasks: [
      ["build", "“Sekolah yang sangat besar.”", "很 大 的 学校", "hěn dà de xuéxiào", "sekolah yang sangat besar"],
      ["build", "“Adik laki-laki saya murid SD.”", "我 弟弟 是 小学生 。", "Wǒ dìdi shì xiǎoxuéshēng.", "Adik laki-laki saya murid SD."],
      ["reply", "Rekanmu bertanya:", "你是大学生吗？", "Nǐ shì dàxuéshēng ma?", "Kamu mahasiswa?",
        [["不是，我是老师。", "Bukan, saya guru."], ["不，我没大学生。", "(salah)"], ["是大学生我。", "(salah urutan)"]], "Pertanyaan 是…吗 dijawab 是 / 不是."],
      ["build", "“Dia guru yang sangat baik.”", "她 是 很 好 的 老师 。", "Tā shì hěn hǎo de lǎoshī.", "Dia guru yang sangat baik."],
      ["build", "“Kakak perempuan saya kuliah di universitas.”", "我 姐姐 在 大学 读书 。", "Wǒ jiějie zài dàxué dúshū.", "Kakak perempuan saya kuliah di universitas."]
    ] },

  /* ---------------- Unit 11 ---------------- */
  { id: "m31", unit: "h1u11", icon: "🧳", title: "Kabar perjalanan dinas",
    problem: "Kamu berangkat dinas ke Tiongkok. Beri kabar ke tim kapan pergi dan kapan sampai, undang rekan, dan cari Pak Wang sebentar.",
    can: "Memakai 去 / 来 / 回 + tempat, 了 (sudah terjadi), dan V + 一下.",
    words: ["去", "来", "回", "到", "见", "找", "一下"], grammar: ["g-qulai", "g-le", "g-yixia"],
    tasks: [
      ["build", "“Besok saya pergi ke Tiongkok.”", "我 明天 去 中国 。", "Wǒ míngtiān qù Zhōngguó.", "Besok saya pergi ke Tiongkok."],
      ["build", "Kabari tim: “Saya sudah sampai!”", "我 到 了 ！", "Wǒ dào le!", "Saya sudah sampai!"],
      ["build", "Undang: “Datanglah ke rumahku!”", "你 来 我 家 吧 ！", "Nǐ lái wǒ jiā ba!", "Datanglah ke rumahku!"],
      ["reply", "Rekanmu bertanya:", "你什么时候回印尼？", "Nǐ shénme shíhou huí Yìnní?", "Kapan kamu pulang ke Indonesia?",
        [["我星期五回印尼。", "Saya pulang ke Indonesia hari Jumat."], ["我回印尼星期五。", "(salah: waktu sebelum kata kerja)"], ["星期五我是回。", "(salah)"]], "S + waktu + 回 + tempat."],
      ["build", "“Saya cari Pak Wang sebentar.”", "我 找 一下 王 老师 。", "Wǒ zhǎo yíxià Wáng lǎoshī.", "Saya cari Guru Wang sebentar."]
    ] },
  { id: "m32", unit: "h1u11", icon: "🚕", title: "Naik apa ke sana?",
    problem: "Di Beijing kamu harus berpindah tempat. Jelaskan naik kendaraan apa dan tanyakan caranya ke suatu tempat.",
    can: "Kata kerja berantai: 坐 + kendaraan + 去 + tempat, dan 怎么 + 去.",
    words: ["坐", "开", "开车", "车", "出租车", "火车", "飞机"], grammar: ["g-zuo", "g-zenme", "g-liandong"],
    tasks: [
      ["reply", "Rekanmu bertanya:", "你怎么去北京？", "Nǐ zěnme qù Běijīng?", "Kamu ke Beijing naik apa?",
        [["我坐飞机去北京。", "Saya naik pesawat ke Beijing."], ["我坐去北京飞机。", "(salah urutan)"], ["我飞机坐去北京。", "(salah urutan)"]], "Urutan berantai: 坐 + kendaraan + 去 + tempat."],
      ["build", "“Saya naik taksi ke hotel.”", "我 坐 出租车 去 饭店 。", "Wǒ zuò chūzūchē qù fàndiàn.", "Saya naik taksi ke hotel."],
      ["build", "Tanya: “Bagaimana caramu ke sekolah?”", "你 怎么 去 学校 ？", "Nǐ zěnme qù xuéxiào?", "Kamu ke sekolah naik apa / bagaimana?"],
      ["build", "“Dia menyetir ke supermarket.”", "他 开车 去 超市 。", "Tā kāichē qù chāoshì.", "Dia menyetir ke supermarket."],
      ["build", "“Saya naik kereta pulang.”", "我 坐 火车 回 家 。", "Wǒ zuò huǒchē huí jiā.", "Saya naik kereta pulang ke rumah."],
      ["build", "Jelaskan tujuanmu: “Saya pergi ke toko untuk belanja.”", "我 去 商店 买 东西 。", "Wǒ qù shāngdiàn mǎi dōngxi.", "Saya pergi ke toko untuk belanja."]
    ] },

  /* ---------------- Unit 12 ---------------- */
  { id: "m33", unit: "h1u12", icon: "🎬", title: "Rencana akhir pekan",
    problem: "Rekanmu mengajakmu keluar akhir pekan. Ceritakan apa yang kamu suka dan ajak dia ke bioskop.",
    can: "Memakai 喜欢 + kata kerja / kata benda.",
    words: ["喜欢", "看", "电影", "电影院", "电视", "听", "唱", "歌"], grammar: ["g-xihuan"],
    tasks: [
      ["reply", "Rekanmu bertanya:", "你喜欢做什么？", "Nǐ xǐhuan zuò shénme?", "Kamu suka melakukan apa?",
        [["我喜欢看电影。", "Saya suka menonton film."], ["我看喜欢电影。", "(salah urutan)"], ["我是喜欢电影。", "(salah)"]], "Pola: S + 喜欢 + V + O."],
      ["build", "“Dia sangat suka menyanyi.”", "他 很 喜欢 唱 歌 。", "Tā hěn xǐhuan chàng gē.", "Dia sangat suka menyanyi."],
      ["build", "Tanya: “Kamu suka nonton film apa?”", "你 喜欢 看 什么 电影 ？", "Nǐ xǐhuan kàn shénme diànyǐng?", "Kamu suka menonton film apa?"],
      ["build", "Ajak: “Hari Minggu kita ke bioskop yuk!”", "星期天 我们 去 电影院 吧 ！", "Xīngqītiān wǒmen qù diànyǐngyuàn ba!", "Hari Minggu ayo kita ke bioskop!"],
      ["build", "“Malam hari saya mendengarkan lagu.”", "我 晚上 听 歌 。", "Wǒ wǎnshang tīng gē.", "Malam hari saya mendengarkan lagu."]
    ] },
  { id: "m34", unit: "h1u12", icon: "🐱", title: "Kucing yang hilang",
    problem: "Kucing tetanggamu hilang di sekitar apartemen. Ceritakan hewan peliharaanmu dan tanyakan apakah orang melihat kucingnya.",
    can: "Kata satuan hewan 只, dan membedakan 看 (melihat) vs 看见 (terlihat).",
    words: ["狗", "猫", "只", "玩", "好玩儿", "看见", "听见"], grammar: ["g-jian"],
    tasks: [
      ["build", "“Saya punya dua kucing.”", "我 有 两 只 猫 。", "Wǒ yǒu liǎng zhī māo.", "Saya punya dua ekor kucing."],
      ["build", "Tanya: “Kamu melihat kucingku?”", "你 看见 我 的 猫 了 吗 ？", "Nǐ kànjiàn wǒ de māo le ma?", "Kamu lihat kucingku?"],
      ["reply", "Tetangga bertanya:", "你听见了吗？", "Nǐ tīngjiàn le ma?", "Kamu dengar?",
        [["我没听见。", "Saya tidak dengar."], ["我不听见。", "(salah: hasil dinegasikan dengan 没)"], ["我听没见。", "(salah)"]], "V + 见 adalah hasil; negasinya 没 + V见."],
      ["build", "“Anjingnya seru sekali.”", "狗 很 好玩儿 。", "Gǒu hěn hǎowánr.", "Anjingnya sangat seru."]
    ] },
  { id: "m35", unit: "h1u12", icon: "⭐", title: "Memberi pendapat",
    problem: "Setelah menonton film bersama, rekanmu meminta pendapatmu. Sampaikan pendapat dengan penguat yang tepat.",
    can: "Memakai 觉得 (berpendapat) dan penguat 真 / 非常 / 很.",
    words: ["好看", "好听", "觉得", "真", "非常"], grammar: ["g-zhen"],
    tasks: [
      ["build", "“Film ini benar-benar bagus!”", "这 个 电影 真 好看 ！", "Zhè ge diànyǐng zhēn hǎokàn!", "Film ini benar-benar bagus!"],
      ["build", "“Menurutku dia menyanyi sangat merdu.”", "我 觉得 他 唱 歌 非常 好听 。", "Wǒ juéde tā chàng gē fēicháng hǎotīng.", "Menurutku dia menyanyi sangat merdu."],
      ["reply", "Rekanmu bertanya:", "这个电影好看吗？", "Zhè ge diànyǐng hǎokàn ma?", "Film ini bagus?",
        [["非常好看！", "Sangat bagus!"], ["好看非常！", "(salah urutan)"], ["很好看吗！", "(tidak nyambung)"]], "Penguat selalu di depan kata sifat."],
      ["build", "“Menurutku kucing juga bagus.”", "我 觉得 猫 也 很 好 。", "Wǒ juéde māo yě hěn hǎo.", "Menurutku kucing juga bagus."],
      ["build", "“Lagu ini enak didengar.”", "这 个 歌 很 好听 。", "Zhè ge gē hěn hǎotīng.", "Lagu ini merdu."]
    ] },

  /* ---------------- Unit 13 ---------------- */
  { id: "m36", unit: "h1u13", icon: "🗣️", title: "Bisa bahasa Mandarin?",
    problem: "Klien baru bertanya apakah kamu bisa bahasa Mandarin. Jawab dengan “bisa” yang tepat, minta izin, dan katakan kamu tidak bisa datang besok.",
    can: "Membedakan tiga “bisa”: 会 (keahlian), 能 (mampu/kondisi), 可以 (izin).",
    words: ["会", "能", "可以", "说", "说话", "知道"], grammar: ["g-modal"],
    tasks: [
      ["build", "“Saya bisa berbicara bahasa Mandarin.”", "我 会 说 汉语 。", "Wǒ huì shuō Hànyǔ.", "Saya bisa berbicara bahasa Mandarin."],
      ["build", "“Besok saya tidak bisa datang.”", "明天 我 不 能 来 。", "Míngtiān wǒ bù néng lái.", "Besok saya tidak bisa datang."],
      ["build", "Minta izin: “Boleh saya duduk di sini?”", "我 可以 坐 这儿 吗 ？", "Wǒ kěyǐ zuò zhèr ma?", "Boleh saya duduk di sini?"],
      ["reply", "Klien bertanya:", "你知道王老师在哪儿吗？", "Nǐ zhīdao Wáng lǎoshī zài nǎr ma?", "Kamu tahu Guru Wang di mana?",
        [["不知道。", "Tidak tahu."], ["不会。", "Tidak bisa (keahlian)."], ["不可以。", "Tidak boleh."]], "知道 = tahu; dijawab 知道 / 不知道."],
      ["build", "Minta izin bicara di rapat: “Boleh saya bicara?”", "我 可以 说话 吗 ？", "Wǒ kěyǐ shuōhuà ma?", "Boleh saya bicara?"]
    ] },
  { id: "m37", unit: "h1u13", icon: "☎️", title: "Telepon dari kantor",
    problem: "Kantor meneleponmu saat kamu sibuk. Jelaskan apa yang sedang kamu lakukan dan untuk siapa kamu melakukannya.",
    can: "Memakai 给 + orang + V, dan 正在 + V (sedang).",
    words: ["电话", "打电话", "手机", "电脑", "给", "正在"], grammar: ["g-gei", "g-zhengzai"],
    tasks: [
      ["build", "“Saya menelepon ibu.”", "我 给 妈妈 打电话 。", "Wǒ gěi māma dǎ diànhuà.", "Saya menelepon ibu."],
      ["reply", "Atasanmu bertanya lewat telepon:", "你在做什么呢？", "Nǐ zài zuò shénme ne?", "Kamu sedang apa?",
        [["我正在打电话。", "Saya sedang menelepon."], ["我打电话正在。", "(salah urutan)"], ["正在我打电话。", "(salah urutan)"]], "正在 diletakkan tepat sebelum kata kerja."],
      ["build", "“Tolong beri saya satu gelas.”", "请 给 我 一 个 杯子 。", "Qǐng gěi wǒ yí ge bēizi.", "Tolong beri saya satu gelas."],
      ["build", "“Dia sedang menonton TV.”", "他 正在 看 电视 。", "Tā zhèngzài kàn diànshì.", "Dia sedang menonton TV."],
      ["build", "“Ponsel saya di atas komputer.”", "我 的 手机 在 电脑 上 。", "Wǒ de shǒujī zài diànnǎo shang.", "Ponsel saya di atas komputer."]
    ] },

  /* ---------------- Unit 14 ---------------- */
  { id: "m38", unit: "h1u14", icon: "❄️", title: "Cuaca Beijing di bulan Desember",
    problem: "Sebelum berangkat ke Beijing bulan Desember, kamu perlu tahu cuacanya untuk menyiapkan pakaian. Tanyakan dan bandingkan dengan Jakarta.",
    can: "Menanyakan keadaan dengan 怎么样 dan mengeluh dengan 有点儿 + Adj.",
    words: ["天气", "冷", "热", "下雨", "雨", "雪", "怎么样", "有点儿"], grammar: ["g-zenmeyang", "g-youdian"],
    tasks: [
      ["build", "Tanya: “Cuaca besok bagaimana?”", "明天 天气 怎么样 ？", "Míngtiān tiānqì zěnmeyàng?", "Cuaca besok bagaimana?"],
      ["reply", "Rekanmu di Beijing berkata:", "北京今天有点儿冷。", "Běijīng jīntiān yǒudiǎnr lěng.", "Beijing hari ini agak dingin.",
        [["Beijing hari ini agak dingin.", ""], ["Beijing hari ini sangat panas.", ""], ["Beijing hari ini sedikit hujan.", ""]], "有点儿 + Adj = agak … (biasanya keluhan)."],
      ["build", "“Jakarta sangat panas.”", "雅加达 很 热 。", "Yǎjiādá hěn rè.", "Jakarta sangat panas."],
      ["build", "Tanya: “Di Beijing turun salju?”", "北京 下 雪 吗 ？", "Běijīng xià xuě ma?", "Apakah di Beijing turun salju?"],
      ["build", "“Hari ini agak dingin.”", "今天 有点儿 冷 。", "Jīntiān yǒudiǎnr lěng.", "Hari ini agak dingin."]
    ] },
  { id: "m39", unit: "h1u14", icon: "🏥", title: "Tidak enak badan",
    problem: "Setelah kehujanan, kamu tidak enak badan. Katakan kamu sakit, jelaskan keluhanmu, dan ajak ke rumah sakit.",
    can: "Memakai 了 di akhir kalimat untuk keadaan yang berubah, dan kata 生病 / 看病 / 医院.",
    words: ["病", "生病", "看病", "医生", "医院", "一点儿"], grammar: ["g-le-change"],
    tasks: [
      ["build", "“Saya sakit.” (baru saja jadi sakit)", "我 生病 了 。", "Wǒ shēngbìng le.", "Saya jatuh sakit."],
      ["build", "Ajak: “Ayo ke rumah sakit periksa.”", "我们 去 医院 看病 吧 。", "Wǒmen qù yīyuàn kànbìng ba.", "Ayo kita ke rumah sakit berobat."],
      ["reply", "Rekanmu khawatir dan bertanya:", "你怎么了？", "Nǐ zěnme le?", "Kamu kenapa?",
        [["我有点儿冷。", "Saya agak kedinginan."], ["我冷有点儿。", "(salah urutan)"], ["我一点儿冷。", "(salah: 一点儿 di belakang Adj)"]], "Keluhan: 有点儿 + Adj."],
      ["build", "“Hujan!” (keadaan berubah, tadi tidak hujan)", "下雨 了 ！", "Xià yǔ le!", "Hujan turun!"],
      ["build", "Beri tahu dokter: “Saya sudah agak membaik.”", "我 好 一点儿 了 。", "Wǒ hǎo yìdiǎnr le.", "Saya sudah agak membaik."]
    ] },

  /* ---------------- Unit 15 ---------------- */
  { id: "m40", unit: "h1u15", icon: "👔", title: "Kamar baru & baju acara",
    problem: "Kamu pindah ke apartemen sementara di Beijing. Tunjukkan kamarmu dan minta pendapat soal baju untuk acara kantor.",
    can: "Bertanya dengan pola A-tidak-A dan melarang dengan 不要.",
    words: ["房间", "衣服", "穿", "漂亮", "新", "不要"], grammar: ["g-anota", "g-buyao"],
    tasks: [
      ["build", "Tanya: “Baju ini cantik tidak?”", "这 件 衣服 漂亮 不 漂亮 ？", "Zhè jiàn yīfu piàoliang bu piàoliang?", "Baju ini cantik atau tidak?"],
      ["build", "“Jangan pakai baju itu.”", "不要 穿 那 件 衣服 。", "Búyào chuān nà jiàn yīfu.", "Jangan pakai baju itu."],
      ["build", "“Kamarmu cantik sekali!”", "你 的 房间 很 漂亮 ！", "Nǐ de fángjiān hěn piàoliang!", "Kamarmu sangat cantik!"],
      ["reply", "Seseorang bertanya:", "你是不是老师？", "Nǐ shì bu shì lǎoshī?", "Kamu guru atau bukan?",
        [["不是。", "Bukan."], ["没是。", "(salah)"], ["不不是。", "(salah)"]], "Pertanyaan A-tidak-A dijawab dengan A atau 不A."],
      ["build", "“Ini baju baru saya.”", "这 是 我 的 新 衣服 。", "Zhè shì wǒ de xīn yīfu.", "Ini baju baru saya."]
    ] },
  { id: "m41", unit: "h1u15", icon: "🏁", title: "Misi akhir: hari kerja pertama",
    problem: "Hari pertama bekerja di kantor Beijing! Jelaskan pekerjaanmu, pastikan informasi dengan 对不对, dan tutup hari dengan perpisahan yang hangat.",
    can: "Memakai 还 (masih / lagi) dan 对 (benar / “kan?”).",
    words: ["公司", "工作", "还", "对"], grammar: ["g-hai", "g-dui", "g-he-dui", "g-fuju"],
    tasks: [
      ["build", "“Saya bekerja di perusahaan Tiongkok.”", "我 在 中国 公司 工作 。", "Wǒ zài Zhōngguó gōngsī gōngzuò.", "Saya bekerja di perusahaan Tiongkok."],
      ["build", "“Dia masih di kantor.”", "他 还 在 公司 。", "Tā hái zài gōngsī.", "Dia masih di kantor."],
      ["reply", "Rekan baru memastikan:", "你是印尼人，对不对？", "Nǐ shì Yìnní rén, duì bu duì?", "Kamu orang Indonesia, kan?",
        [["对，我是印尼人。", "Benar, saya orang Indonesia."], ["对不对，我是。", "(salah)"], ["不对，我是印尼人。", "(kontradiktif)"]], "对 = benar; 对不对 = “benar tidak? / kan?”."],
      ["build", "Pastikan data rekan barumu: “Kamu orang Tiongkok, kan?”", "你 是 中国 人 ， 对 不 对 ？", "Nǐ shì Zhōngguó rén, duì bu duì?", "Kamu orang Tiongkok, kan?"],
      ["build", "Tanya: “Kamu masih punya pertanyaan?”", "你 还 有 问题 吗 ？", "Nǐ hái yǒu wèntí ma?", "Kamu masih ada pertanyaan?"],
      ["build", "Tutup hari: “Senang berkenalan dengan kalian, sampai besok!”", "认识 你们 很 高兴 ， 明天 见 ！", "Rènshi nǐmen hěn gāoxìng, míngtiān jiàn!", "Senang berkenalan dengan kalian, sampai besok!"],
      ["build", "Ceritakan hari pertamamu: “Semua orang baik kepadaku.”", "大家 对 我 很 好 。", "Dàjiā duì wǒ hěn hǎo.", "Semua orang baik kepadaku."],
      ["build", "Perkenalkan kemampuanmu: “Saya bisa berbahasa Mandarin, juga bisa menulis hanzi.”", "我 会 说 汉语 ， 还 会 写 汉字 。", "Wǒ huì shuō Hànyǔ, hái huì xiě Hànzì.", "Saya bisa berbahasa Mandarin, juga bisa menulis hanzi."]
    ] }
];
