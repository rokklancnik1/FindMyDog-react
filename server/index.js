// REST API za FindMyDog (Express + SQLite)
import express from "express";
import db, { napolni, vPasmo } from "./db.js";

// vite.config.js preusmerja /api na ta port
const PORT = Number(process.env.API_PORT ?? 3001);
const app = express();

app.use(express.json({ limit: "100kb" }));
// zahteva brez podatkov JSON naj vrne 400 (manjkajoča polja), ne napake 500
app.use((req, _res, next) => {
  req.body ??= {};
  next();
});

const dodanih = napolni();
if (dodanih) console.log(`Baza je bila prazna, dodanih ${dodanih} pasem.`);

// ---------- kategorije ----------

app.get("/api/kategorije", (_req, res) => {
  res.json(db.prepare("SELECT id, naziv FROM kategorije ORDER BY rowid").all());
});

// ---------- pasme ----------

// GET /api/pasme?iskanje=lab&kategorija=prinasalci&velikost=velik&razvrsti=energija
app.get("/api/pasme", (req, res) => {
  const { iskanje, kategorija, velikost, razvrsti } = req.query;
  const pogoji = [];
  const param = [];

  if (iskanje) {
    pogoji.push("naziv LIKE ?");
    param.push(`%${iskanje}%`);
  }
  if (kategorija) {
    pogoji.push("kategorija_id = ?");
    param.push(kategorija);
  }
  if (velikost === "majhen") pogoji.push("velikost <= 2");
  if (velikost === "srednji") pogoji.push("velikost = 3");
  if (velikost === "velik") pogoji.push("velikost >= 4");

  const vrstni = { energija: "energija DESC, naziv", velikost: "velikost, naziv" }[razvrsti] ?? "naziv";
  const where = pogoji.length ? `WHERE ${pogoji.join(" AND ")}` : "";
  const vrstice = db.prepare(`SELECT * FROM pasme ${where} ORDER BY ${vrstni}`).all(...param);

  // SQLite ne pozna slovenske abecede, zato po imenu uredimo še v JS
  const pasme = vrstice.map(vPasmo);
  if (vrstni === "naziv") pasme.sort((a, b) => a.naziv.localeCompare(b.naziv, "sl"));
  res.json(pasme);
});

app.get("/api/pasme/:id", (req, res) => {
  const v = db.prepare("SELECT * FROM pasme WHERE id = ?").get(req.params.id);
  if (!v) return res.status(404).json({ napaka: "Pasma ne obstaja." });
  res.json(vPasmo(v));
});

// neznana pot API-ja
app.use("/api", (_req, res) => res.status(404).json({ napaka: "Pot ne obstaja." }));

// napake, ki jih nismo predvideli
app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ napaka: "Neveljaven JSON." });
  console.error(err);
  res.status(500).json({ napaka: "Napaka na strežniku." });
});

app.listen(PORT, () => console.log(`API teče na http://localhost:${PORT}`));
