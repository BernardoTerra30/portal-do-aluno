import { Routes, Route } from "react-router-dom";
import Login from "./paginas/Login.jsx";
import Portal from "./paginas/Portal.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Portal />} />
    </Routes>
  );
}