import { useState } from "react";
import { PrimerjavaContext, usePodatki } from "./konteksti";

const KLJUC = "findmydog-primerjava";
const NAJVEC = 3;

function preberiIzbiro() {
  try {
    const ids = JSON.parse(localStorage.getItem(KLJUC));
    return Array.isArray(ids) ? ids.slice(0, NAJVEC) : [];
  } catch {
    return [];
  }
}

// Pasme, izbrane za primerjavo. Shranjene so v brskalniku, zato prijava ni potrebna.
export default function PrimerjavaProvider({ children }) {
  const { pasme } = usePodatki();
  const [ids, setIds] = useState(preberiIzbiro);

  // pasma je lahko medtem izbrisana iz baze, zato takšne izpustimo
  const izbrane = ids.map((id) => pasme.find((p) => p.id === id)).filter(Boolean);
  const polno = izbrane.length >= NAJVEC;

  const shrani = (nove) => {
    const noviIds = nove.map((p) => p.id);
    localStorage.setItem(KLJUC, JSON.stringify(noviIds));
    setIds(noviIds);
  };

  const jeIzbrana = (id) => izbrane.some((p) => p.id === id);
  const dodaj = (pasma) => {
    if (!polno && !jeIzbrana(pasma.id)) shrani([...izbrane, pasma]);
  };
  const odstrani = (id) => shrani(izbrane.filter((p) => p.id !== id));
  const pocisti = () => shrani([]);

  return (
    <PrimerjavaContext.Provider value={{ izbrane, najvec: NAJVEC, polno, jeIzbrana, dodaj, odstrani, pocisti }}>
      {children}
    </PrimerjavaContext.Provider>
  );
}
