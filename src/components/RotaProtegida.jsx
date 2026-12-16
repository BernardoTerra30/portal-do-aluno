import { Navigate } from "react-router-dom";
import { lerSessao } from "../auth.js";

export default function RotaProtegida({ children }) {
  const sessao = lerSessao();

  if (!sessao) {
    return <Navigate to="/login" />;
  }

  return children;
}