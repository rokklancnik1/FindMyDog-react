// REST API za FindMyDog (Express + SQLite)
import express from "express";
import { napolni } from "./db.js";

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

// neznana pot API-ja
app.use("/api", (_req, res) => res.status(404).json({ napaka: "Pot ne obstaja." }));

// napake, ki jih nismo predvideli
app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ napaka: "Neveljaven JSON." });
  console.error(err);
  res.status(500).json({ napaka: "Napaka na strežniku." });
});

app.listen(PORT, () => console.log(`API teče na http://localhost:${PORT}`));
