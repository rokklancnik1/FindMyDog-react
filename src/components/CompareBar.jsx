import { useLocation } from "react-router";
import { usePrimerjava } from "../context/konteksti";
import Button from "./Button";

// Na teh straneh vrstice ne pokažemo: na prvi je že cela primerjava, pri kvizu bi samo motila
const SKRIJ_NA = ["/primerjava", "/kviz"];

// Vrstica na dnu zaslona z izbranimi pasmami in gumbom, ki odpre primerjavo
export default function CompareBar() {
  const { izbrane, najvec, odstrani, pocisti } = usePrimerjava();
  const { pathname } = useLocation();

  if (!izbrane.length || SKRIJ_NA.includes(pathname)) return null;

  return (
    <section className="compare-bar" aria-label="Izbrane pasme za primerjavo">
      <div className="container compare-bar-inner">
        <p>Za primerjavo: {izbrane.length} od {najvec}</p>
        <ul className="tags">
          {izbrane.map((p) => (
            <li key={p.id} className="tag">
              <span title={p.naziv}>{p.naziv}</span>
              <button type="button" aria-label={`Odstrani ${p.naziv} iz primerjave`} onClick={() => odstrani(p.id)}>
                ×
              </button>
            </li>
          ))}
        </ul>
        <div className="compare-bar-actions">
          <Button variant="link" size="sm" onClick={pocisti}>Počisti</Button>
          {izbrane.length > 1 ? (
            <Button to="/primerjava" size="sm">Primerjaj</Button>
          ) : (
            <span className="muted">Izberi še eno pasmo</span>
          )}
        </div>
      </div>
    </section>
  );
}
