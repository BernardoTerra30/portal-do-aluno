export default function Resumo({ redacoes }) {
  const corrigidas = redacoes.filter((r) => r.status === "corrigida");
  const total = redacoes.length;

  const media =
    corrigidas.length === 0
      ? 0
      : Math.round(
          corrigidas.reduce((soma, r) => soma + r.nota, 0) / corrigidas.length
        );

  return (
    <div className="resumo">
      <div className="stat">
        <span className="num">{total}</span>
        <span className="rot">redações</span>
      </div>

      <div className="stat">
        <span className="num">{corrigidas.length}</span>
        <span className="rot">corrigidas</span>
      </div>

      <div className="stat">
        <span className="num">{media}</span>
        <span className="rot">média</span>
      </div>
    </div>
  );
}