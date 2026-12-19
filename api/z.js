const SUMBER = "https://raw.githubusercontent.com/xiomiaw/C/refs/heads/main/ZpandaLV.lua";

module.exports = async (req, res) => {
  try {
    const r = await fetch(SUMBER);
    if (!r.ok) throw new Error("GitHub membalas " + r.status);
    const isi = await r.text();
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=600");
    res.status(200).send(isi);
  } catch (e) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.status(502).send("-- gagal memuat script: " + e.message);
  }
};
