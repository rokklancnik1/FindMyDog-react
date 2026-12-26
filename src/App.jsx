import { Routes, Route } from "react-router";
import Layout from "./layouts/Layout";
import NeObstaja from "./pages/NeObstaja";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="*" element={<NeObstaja />} />
      </Route>
    </Routes>
  );
}
