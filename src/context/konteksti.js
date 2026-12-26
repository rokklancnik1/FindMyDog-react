import { createContext, useContext } from "react";

// Pasme in kategorije iz baze (naložijo se enkrat ob zagonu aplikacije)
export const PodatkiContext = createContext(null);
// Prijavljeni uporabnik
export const AuthContext = createContext(null);
// Priljubljene pasme prijavljenega uporabnika
export const PriljubljeneContext = createContext(null);

export const usePodatki = () => useContext(PodatkiContext);
export const useAuth = () => useContext(AuthContext);
export const usePriljubljene = () => useContext(PriljubljeneContext);
