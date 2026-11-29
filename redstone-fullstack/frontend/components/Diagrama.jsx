import { LEGENDA } from "@/lib/legenda";

const S = 26; // tamanho de cada bloco no SVG

/** Desenha o esquema (lista de linhas com letras) como SVG. */
export default function Diagrama({ mapa }) {
  const cols = Math.max(...mapa.map((l) => l.length));
  const usadas = new Set();
  const blocos = [];
  mapa.forEach((linha, y) => [...linha].forEach((ch, x) => {
    const info = LEGENDA[ch];
    if (info) usadas.add(ch);
    blocos.push(
      <g key={`${x}-${y}`}>
        <rect x={x * S} y={y * S} width={S} height={S} fill={info ? info[1] : "#2a2a2a"} stroke="#000" strokeOpacity=".5" />
        {info && <text x={x * S + S / 2} y={y * S + S / 1.5} fontSize="12" fontWeight="700" textAnchor="middle" fill="#000" fillOpacity=".7">{ch}</text>}
      </g>
    );
  }));
  return (
    <figure className="m-0 bg-[#1e1e1e] rounded-md p-2.5 text-center">
      <svg viewBox={`0 0 ${cols * S} ${mapa.length * S}`} width={Math.min(cols * S, 320)} role="img"
        aria-label="Diagrama esquemático" className="max-w-full h-auto inline-block" style={{ imageRendering: "pixelated" }}>{blocos}</svg>
      <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-1 mt-2 text-[.68rem] text-[#ddd]">
        {[...usadas].map((c) => (
          <span key={c}><i className="inline-block w-2.5 h-2.5 mr-1 align-middle" style={{ background: LEGENDA[c][1] }} />{c} = {LEGENDA[c][0]}</span>
        ))}
      </div>
      <figcaption className="text-amarelo text-xs mt-1.5">Esquema simplificado (vista de cima, fora de escala)</figcaption>
    </figure>
  );
}
