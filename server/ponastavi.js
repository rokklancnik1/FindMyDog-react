// Ponastavi pasme in kategorije na začetne podatke (npm run db:reset).
import { napolni } from "./db.js";

const n = napolni({ prisilno: true });
console.log(`Baza ponastavljena: ${n} pasem.`);
