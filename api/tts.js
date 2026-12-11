/* Vercel Function: audio Mandarin online (cadangan bila browser tidak punya suara zh-CN).
   GET /api/tts?q=你好  ->  audio/mpeg
   Hanya menerima teks yang berisi hanzi (maks. 200 karakter) agar tidak disalahgunakan.
   Sumber audio: layanan TTS Google Translate (tidak resmi; bisa berubah sewaktu-waktu). */
module.exports = async (req, res) => {
  const q = String((req.query && req.query.q) || "").replace(/\s+/g, "").slice(0, 200);
  if (!q || !/[㐀-鿿]/.test(q)) {
    res.statusCode = 400;
    return res.end("q harus berisi hanzi");
  }
  const url = "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=" + encodeURIComponent(q);
  try {
    const up = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0", Referer: "https://translate.google.com/" } });
    if (!up.ok) {
      res.statusCode = 502;
      return res.end("upstream " + up.status);
    }
    const buf = Buffer.from(await up.arrayBuffer());
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "public, max-age=31536000, s-maxage=31536000, immutable");
    res.end(buf);
  } catch (e) {
    res.statusCode = 502;
    res.end("upstream error");
  }
};
