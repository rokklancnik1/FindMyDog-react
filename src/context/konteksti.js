import { createContext, useContext } from "react";

// Pasme in kategorije iz baze (naložijo se enkrat ob zagonu aplikacije)
export const PodatkiContext = createContext(null);

export const usePodatki = () => useContext(PodatkiContext);
