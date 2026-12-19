// Mengambil ZpandaLV.lua dari repo GitHub PRIVATE memakai token (GITHUB_TOKEN),
// lalu menyajikannya sebagai teks. Link raw GitHub tidak bisa dibuka orang lain.
const REPO = "xiomiaw/C";
const FILE = "ZpandaLV.lua";
const BRANCH = "main";

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  try {
    const token = process.env.GITHUB_TOKEN;
    if (!token) throw new Error("GITHUB_TOKEN belum diatur");
    const r = await fetch(
      `https://api.github.com/repos/${REPO}/contents/${FILE}?ref=${BRANCH}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.raw+json",
          "User-Agent": "zpanda-loader",
          "X-GitHub-Api-Version": "2022-11-28",
        },
      }
    );
    if (!r.ok) throw new Error("GitHub membalas " + r.status);
    const isi = await r.text();
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=600");
    res.status(200).send(isi);
  } catch (e) {
    console.error("[z.js]", e.message);
    res.status(502).send("-- gagal memuat script, coba lagi nanti");
  }
};
