import { Routes, Route } from "react-router-dom";
import Login from "./paginas/Login.jsx";
import Portal from "./paginas/Portal.jsx";
import RotaProtegida from "./components/RotaProtegida.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <RotaProtegida>
            <Portal />
          </RotaProtegida>
        }
      />
    </Routes>
  );
}