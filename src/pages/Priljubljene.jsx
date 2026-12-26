import { useAuth, usePodatki, usePriljubljene } from "../context/konteksti";
import PageHeader from "../components/PageHeader";
import BreedCard from "../components/BreedCard";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";

export default function Priljubljene() {
  const { pasme } = usePodatki();
  const { uporabnik, preverjanje } = useAuth();
  const { priljubljene, nalozeno, napaka } = usePriljubljene();

  if (preverjanje) return null;

  if (!uporabnik) {
    return (
      <EmptyState naslov="Moje priljubljene pasme" naslovniNivo={1}>
        <p>Za shranjevanje priljubljenih pasem se moraš prijaviti.</p>
        <div className="hero-actions center">
          <Button to="/prijava" state={{ nazaj: "/priljubljene" }}>Prijava</Button>
          <Button to="/registracija" variant="ghost">Registracija</Button>
        </div>
      </EmptyState>
    );
  }

  if (!nalozeno) return <p className="text-center muted" aria-live="polite">Nalagam priljubljene pasme...</p>;

  if (napaka) {
    return (
      <EmptyState naslov="Priljubljenih ni bilo mogoče naložiti" naslovniNivo={1}>
        <p>{napaka}</p>
      </EmptyState>
    );
  }

  // pasma je lahko medtem izbrisana, zato takšne izpustimo
  const izbrane = priljubljene.map((id) => pasme.find((p) => p.id === id)).filter(Boolean);

  if (!izbrane.length) {
    return (
      <EmptyState naslov="Ni še priljubljenih pasem" naslovniNivo={1}>
        <p>Klikni srček na kartici pasme in pasma se bo shranila sem.</p>
        <Button to="/pasme">Poglej pasme</Button>
      </EmptyState>
    );
  }

  return (
    <>
      <PageHeader title="Moje priljubljene pasme">
        <p>Zadnja dodana pasma je prva. Odstraniš jo s klikom na srček.</p>
      </PageHeader>
      <p className="results-count" aria-live="polite">Shranjenih pasem: {izbrane.length}</p>
      <div className="grid grid--4">
        {izbrane.map((p) => (
          <BreedCard key={p.id} pasma={p} />
        ))}
      </div>
    </>
  );
}
