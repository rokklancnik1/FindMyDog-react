import { Routes, Route } from "react-router";
import Layout from "./layouts/Layout";
import Domov from "./pages/Domov";
import NeObstaja from "./pages/NeObstaja";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Domov />} />
        <Route path="*" element={<NeObstaja />} />
      </Route>
    </Routes>
  );
}
