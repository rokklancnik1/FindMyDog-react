import { useState } from "react";
import { Link } from "react-router";
import { usePodatki, usePrimerjava } from "../context/konteksti";
import { oznakeLastnosti } from "../data/kategorije";
import { preberiOdgovore, razvrstiPasme } from "../utils/ujemanje";
import PageHeader from "../components/PageHeader";
import BreedImage from "../components/BreedImage";
import MatchRing from "../components/MatchRing";
import StatBar from "../components/StatBar";
import SelectField from "../components/SelectField";
import Button from "../components/Button";
import FormMessage from "../components/FormMessage";

// Obrazec, s katerim v primerjavo dodamo še eno pasmo
function DodajPasmo() {
  const { pasme } = usePodatki();
  const { jeIzbrana, dodaj } = usePrimerjava();
  const [izbor, setIzbor] = useState("");

  const naVoljo = pasme
    .filter((p) => !jeIzbrana(p.id))
    .sort((a, b) => a.naziv.localeCompare(b.naziv, "sl"));

  const oddaj = (e) => {
    e.preventDefault();
    const pasma = naVoljo.find((p) => p.id === izbor);
    if (pasma) dodaj(pasma);
    setIzbor("");
  };

  return (
    <form className="compare-add" onSubmit={oddaj}>
      <SelectField
        id="dodaj-v-primerjavo"
        label="Dodaj pasmo v primerjavo"
        placeholder="Izberi pasmo"
        options={naVoljo.map((p) => ({ value: p.id, label: p.naziv }))}
        value={izbor}
        onChange={(e) => setIzbor(e.target.value)}
      />
      <Button type="submit" disabled={!izbor}>Dodaj</Button>
    </form>
  );
}

export default function Primerjava() {
  const { kategorije } = usePodatki();
  const { izbrane, najvec, polno, odstrani, pocisti } = usePrimerjava();
  const [samoRazlike, setSamoRazlike] = useState(false);

  const odgovori = preberiOdgovore();
  const ujemanja = odgovori ? razvrstiPasme(odgovori, izbrane) : [];

  // Vsaka vrstica tabele ima oznako in po eno vrednost za vsako izbrano pasmo.
  // Vrstice z "ocena: true" se izrišejo kot stolpec na lestvici 1–5.
  const vrstice = [
    { oznaka: "Kategorija", vrednosti: izbrane.map((p) => kategorije.find((k) => k.id === p.kategorija)?.naziv) },
    { oznaka: "Izvor", vrednosti: izbrane.map((p) => p.izvor) },
    { oznaka: "Teža", vrednosti: izbrane.map((p) => p.teza) },
    { oznaka: "Življenjska doba", vrednosti: izbrane.map((p) => p.zivljenjskaDoba || "ni podatka") },
    { oznaka: "Velikost", ocena: true, vrednosti: izbrane.map((p) => p.lastnosti.velikost) },
    ...Object.entries(oznakeLastnosti).map(([kljuc, oznaka]) => ({
      oznaka,
      ocena: true,
      vrednosti: izbrane.map((p) => p.lastnosti[kljuc]),
    })),
  ];

  const dovolj = izbrane.length >= 2;
  // vrstica je različna, če se vsaj ena vrednost ne ujema s prvo
  const seRazlikuje = (v) => v.vrednosti.some((x) => x !== v.vrednosti[0]);
  const prikazane = dovolj && samoRazlike ? vrstice.filter(seRazlikuje) : vrstice;

  return (
    <>
      <PageHeader title="Primerjava pasem">
        <p>Izberi 2 ali {najvec} pasme in poglej njihove lastnosti eno ob drugi.</p>
      </PageHeader>

      {!polno && <DodajPasmo />}

      {izbrane.length === 0 && (
        <p className="text-center muted">
          Pasme lahko izbereš tudi na <Link to="/pasme">seznamu pasem</Link>, kjer na kartici označiš »Primerjaj«.
        </p>
      )}
      {izbrane.length === 1 && <FormMessage>Za primerjavo dodaj še vsaj eno pasmo.</FormMessage>}

      {izbrane.length > 0 && (
        <>
          <div className="list-top">
            {dovolj && (
              <label className="checkbox">
                <input type="checkbox" checked={samoRazlike} onChange={(e) => setSamoRazlike(e.target.checked)} />
                Pokaži samo razlike
              </label>
            )}
            <Button variant="link" onClick={pocisti}>Počisti primerjavo</Button>
          </div>

          {/* na ozkem zaslonu se tabela pomika vodoravno, stolpec z oznakami pa ostane na mestu */}
          <div className="compare" role="region" aria-label="Tabela s primerjavo pasem" tabIndex={0}>
            <table style={{ "--pasem": izbrane.length }}>
              <thead>
                <tr>
                  <td />
                  {izbrane.map((p) => (
                    <td key={p.id}>
                      <div className="compare-img">
                        <BreedImage src={p.slika} alt={`Pasma ${p.naziv}`} eager />
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="compare-names">
                  <th scope="col"><span className="visually-hidden">Lastnost</span></th>
                  {izbrane.map((p) => (
                    <th key={p.id} scope="col">
                      <Link to={`/pasme/${p.id}`}>{p.naziv}</Link>
                      <Button variant="link" size="sm" aria-label={`Odstrani ${p.naziv} iz primerjave`} onClick={() => odstrani(p.id)}>
                        Odstrani
                      </Button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {odgovori && (
                  <tr>
                    <th scope="row">Ujemanje s kvizom</th>
                    {izbrane.map((p) => (
                      <td key={p.id}>
                        <MatchRing odstotek={ujemanja.find((u) => u.pasma.id === p.id).odstotek} size="sm" />
                      </td>
                    ))}
                  </tr>
                )}
                {prikazane.map((v) => (
                  <tr key={v.oznaka}>
                    <th scope="row">{v.oznaka}</th>
                    {izbrane.map((p, i) => (
                      <td key={p.id}>
                        {v.ocena ? <StatBar oznaka={v.oznaka} vrednost={v.vrednosti[i]} skrijOznako /> : v.vrednosti[i]}
                      </td>
                    ))}
                  </tr>
                ))}
                {prikazane.length === 0 && (
                  <tr>
                    <th scope="row">Razlike</th>
                    <td colSpan={izbrane.length}>Izbrane pasme se v teh podatkih ne razlikujejo.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
