import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { salvarSessao } from "../auth.js";
import { buscarUsuarios } from "../api.js";
import "../estilo.css";


export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(null);
  const [entrando, setEntrando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const navegar = useNavigate();

  async function entrar(e) {
    e.preventDefault();

    if (entrando) return;

    setErro(null);
    setEntrando(true);

    try {
      const { itens } = await buscarUsuarios();

      const usuario = itens.find(
        (u) =>
          u.email === email.trim().toLowerCase() &&
          u.senha === senha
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
    } catch {
      setErro("Não foi possível entrar. Tente novamente.");
    } finally {
      setEntrando(false);
    }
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
          aria-label="E-mail"
          autoComplete="username"
          required
        />

        <div className="campo-senha">
          <input
            className="busca"
            type={mostrarSenha ? "text" : "password"}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Senha"
            aria-label="Senha"
            autoComplete="current-password"
            required
          />

          <button
            type="button"
            className="btn-senha"
            onClick={() => setMostrarSenha(!mostrarSenha)}
            aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
            title={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
              {mostrarSenha && <path d="M3 3l18 18" />}
            </svg>
          </button>
        </div>

        <button
          className="btn btn-bloco"
          type="submit"
          disabled={entrando}
        >
          {entrando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}

      <p className="login-dica">
        Teste: aluno@portal.com / 1234
      </p>
    </div>
  );
}