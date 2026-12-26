import { Routes, Route } from "react-router";
import Layout from "./layouts/Layout";
import Domov from "./pages/Domov";
import Pasme from "./pages/Pasme";
import PasmaPodrobnosti from "./pages/PasmaPodrobnosti";
import Kviz from "./pages/Kviz";
import Rezultati from "./pages/Rezultati";
import NeObstaja from "./pages/NeObstaja";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Domov />} />
        <Route path="pasme" element={<Pasme />} />
        <Route path="pasme/:id" element={<PasmaPodrobnosti />} />
        <Route path="kviz" element={<Kviz />} />
        <Route path="rezultati" element={<Rezultati />} />
        <Route path="*" element={<NeObstaja />} />
      </Route>
    </Routes>
  );
}
