import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { salvarSessao } from "../auth.js";
import "../estilo.css";

const API = "http://localhost:3001";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(null);
  const navegar = useNavigate();

  async function entrar(e) {
    e.preventDefault();
    setErro(null);

    const resp = await fetch(API + "/usuarios");
    const usuarios = await resp.json();

    const usuario = usuarios.find(
      (u) => u.email === email && u.senha === senha
    );

    if (!usuario) {
      setErro("E-mail ou senha incorretos.");
      return;
    }

    salvarSessao({
      token: "tok_" + usuario.id,
      nome: usuario.nome
    });

    navegar("/");
  }

  return (
    <div className="login">
      <h1>Portal do Aluno</h1>
      <p className="login-sub">Entre para ver suas redações</p>

      <form onSubmit={entrar}>
        <input
          className="busca"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-mail"
        />

        <input
          className="busca"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Senha"
        />

        <button className="btn btn-bloco" type="submit">
          Entrar
        </button>
      </form>

      {erro && <p className="erro">{erro}</p>}

      <p className="login-dica">Teste: aluno@portal.com / 1234</p>
    </div>
  );
}