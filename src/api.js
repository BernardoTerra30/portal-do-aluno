import dados from "../db.json";

export const API =
  import.meta.env.VITE_API_URL || "http://localhost:3001";

async function buscarDados(colecao) {
  try {
    const resposta = await fetch(API + "/" + colecao, {
      signal: AbortSignal.timeout(5000),
    });

    if (!resposta.ok) {
      throw new Error("Falha na API");
    }

    const itens = await resposta.json();

    if (!Array.isArray(itens)) {
      throw new Error("Resposta inválida");
    }

    return { itens, reserva: false };
  } catch (erro) {
    if (!import.meta.env.PROD) throw erro;

    return {
      itens: dados[colecao],
      reserva: true,
    };
  }
}

export function buscarUsuarios() {
  return buscarDados("usuarios");
}

export function buscarRedacoes() {
  return buscarDados("redacoes");
}