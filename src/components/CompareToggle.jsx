import { usePrimerjava } from "../context/konteksti";

// Kljukica, ki pasmo doda v primerjavo ali jo odstrani
export default function CompareToggle({ pasma }) {
  const { najvec, polno, jeIzbrana, dodaj, odstrani } = usePrimerjava();
  const izbrana = jeIzbrana(pasma.id);
  const onemogoceno = polno && !izbrana;

  return (
    <label className="compare-toggle" title={onemogoceno ? `Primerjaš lahko največ ${najvec} pasme` : undefined}>
      <input
        type="checkbox"
        checked={izbrana}
        disabled={onemogoceno}
        onChange={() => (izbrana ? odstrani(pasma.id) : dodaj(pasma))}
      />
      <span>
        Primerjaj<span className="visually-hidden"> pasmo {pasma.naziv}</span>
      </span>
    </label>
  );
}
