export default function GraficoNotas({ redacoes }) {
  const corrigidas = redacoes.filter((r) => r.status === "corrigida");

  if (corrigidas.length === 0) return null;

  return (
    <div className="grafico">
      <h2 className="grafico-tit">Notas das corrigidas</h2>

      <div className="barras">
        {corrigidas.map((r) => (
          <div className="barra-wrap" key={r.id}>
            <div
              className="barra"
              style={{ height: (r.nota / 1000) * 120 + "px" }}
            >
              <span className="barra-nota">{r.nota}</span>
            </div>

            <span className="barra-rotulo">{r.tema}</span>
          </div>
        ))}
      </div>
    </div>
  );
}