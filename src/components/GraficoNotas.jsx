// TODO (passo 2): uma barra por redação corrigida; a altura vem da nota.
export default function GraficoNotas({ redacoes }) {
  // const corrigidas = redacoes.filter((r) => r.status === "corrigida");
  // if (corrigidas.length === 0) return null;

  return (
    <div className="grafico">
      <h2 className="grafico-tit">Notas das corrigidas</h2>
      <div className="barras">
        {/* TODO (passo 2): corrigidas.map(...) -> uma .barra-wrap por redação,
            com a .barra usando style={{ height: (r.nota / 1000) * 120 + "px" }} */}
      </div>
    </div>
  );
}
