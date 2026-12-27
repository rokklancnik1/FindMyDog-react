import { createContext, useContext } from "react";

// Pasme in kategorije iz baze (naložijo se enkrat ob zagonu aplikacije)
export const PodatkiContext = createContext(null);
// Prijavljeni uporabnik
export const AuthContext = createContext(null);
// Priljubljene pasme prijavljenega uporabnika
export const PriljubljeneContext = createContext(null);
// Pasme, izbrane za primerjavo
export const PrimerjavaContext = createContext(null);

export const usePodatki = () => useContext(PodatkiContext);
export const useAuth = () => useContext(AuthContext);
export const usePriljubljene = () => useContext(PriljubljeneContext);
export const usePrimerjava = () => useContext(PrimerjavaContext);
