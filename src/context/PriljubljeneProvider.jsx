import { useCallback, useEffect, useState } from "react";
import { api } from "../api";
import { PriljubljeneContext, useAuth } from "./konteksti";

const PRAZNO = [];

export default function PriljubljeneProvider({ children }) {
  const { uporabnik } = useAuth();
  const uporabnikId = uporabnik?.id ?? null;
  // seznam si zapomni, čigav je, da po odjavi ne ostanejo srčki prejšnjega uporabnika
  const [stanje, setStanje] = useState({ uporabnikId: null, ids: PRAZNO, napaka: "" });

  useEffect(() => {
    if (uporabnikId === null) return;
    let preklicano = false;
    api.priljubljene()
      .then((ids) => !preklicano && setStanje({ uporabnikId, ids, napaka: "" }))
      .catch((e) => !preklicano && setStanje({ uporabnikId, ids: PRAZNO, napaka: e.message }));
    return () => {
      preklicano = true;
    };
  }, [uporabnikId]);

  const nalozeno = uporabnikId !== null && stanje.uporabnikId === uporabnikId;

  // Srček spremenimo šele, ko strežnik potrdi, da je sprememba shranjena
  const nastavi = useCallback(async (pasmaId, dodaj) => {
    await (dodaj ? api.dodajPriljubljeno(pasmaId) : api.odstraniPriljubljeno(pasmaId));
    setStanje((s) => {
      const ostale = s.ids.filter((id) => id !== pasmaId);
      return { ...s, ids: dodaj ? [pasmaId, ...ostale] : ostale };
    });
  }, []);

  return (
    <PriljubljeneContext.Provider
      value={{ priljubljene: nalozeno ? stanje.ids : PRAZNO, nalozeno, napaka: nalozeno ? stanje.napaka : "", nastavi }}
    >
      {children}
    </PriljubljeneContext.Provider>
  );
}
