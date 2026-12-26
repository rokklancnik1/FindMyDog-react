import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth, usePriljubljene } from "../context/konteksti";

// Srček, ki pasmo doda med priljubljene ali jo odstrani.
// Na kartici je samo ikona, z lastnostjo "napis" pa je navaden gumb z besedilom.
export default function FavoriteButton({ pasma, napis = false }) {
  const { uporabnik, preverjanje } = useAuth();
  const { priljubljene, nalozeno, nastavi } = usePriljubljene();
  const [posiljam, setPosiljam] = useState(false);
  const [napaka, setNapaka] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const izbrana = priljubljene.includes(pasma.id);
  const opis = izbrana ? "Odstrani iz priljubljenih" : "Dodaj med priljubljene";

  const klik = async () => {
    if (preverjanje || posiljam) return;
    // neprijavljenega uporabnika pošljemo na prijavo, po njej se vrne na isto stran
    if (!uporabnik) return navigate("/prijava", { state: { nazaj: pathname } });
    if (!nalozeno) return;

    setPosiljam(true);
    setNapaka("");
    try {
      await nastavi(pasma.id, !izbrana);
    } catch (e) {
      setNapaka(e.message);
    }
    setPosiljam(false);
  };

  return (
    <div className={`favorite${napis ? "" : " favorite--card"}`}>
      <button
        type="button"
        className={`favorite-btn ${napis ? "btn btn--ghost btn--sm" : "favorite-btn--icon"}${izbrana ? " izbrana" : ""}`}
        aria-label={napis ? undefined : `${opis}: ${pasma.naziv}`}
        title={napis ? undefined : opis}
        onClick={klik}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M12 20.5 4.2 12.9a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1z" />
        </svg>
        {napis && opis}
      </button>
      {napaka && <span className="favorite-error" role="alert">{napaka}</span>}
    </div>
  );
}
