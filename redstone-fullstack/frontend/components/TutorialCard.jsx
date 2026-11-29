"use client";
import Collapsible from "./Collapsible";
import Comentarios from "./Comentarios";
import Diagrama from "./Diagrama";

const COR_DIF = { "Fácil": "!bg-[#b5e48c] !text-[#1b4d0e]", "Médio": "!bg-[#ffd166] !text-[#7a4b00]", "Difícil": "!bg-[#ff8b7a] !text-[#600]" };

export default function TutorialCard({ t, indice, todos, favorito, onFavoritar, logado }) {
  const edicao = t.nota_edicao ? `${t.edicao} (${t.nota_edicao})` : t.edicao;
  return (
    <article className="card bg-branco border-4 border-vermelho rounded-md shadow-bloco overflow-hidden transition-transform" id={`t${t.id}`}>
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-vermelho px-4 py-3">
        <h2 className="!text-amarelo m-0 text-[clamp(.7rem,1.8vw,.95rem)]">{indice}. {t.titulo}</h2>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`badge ${COR_DIF[t.dificuldade]}`}>{t.dificuldade}</span>
          <span className="badge">{edicao}</span>
          {logado && (
            <button className="badge text-base leading-none" aria-pressed={favorito} title={favorito ? "Remover dos favoritos" : "Favoritar"}
              onClick={() => onFavoritar(t.id)}>{favorito ? "★" : "☆"}</button>
          )}
        </div>
      </div>
      <div className="grid gap-4 p-4 md:grid-cols-[minmax(220px,340px)_1fr]">
        <Diagrama mapa={t.mapa} />
        <div>
          <p className="mt-0">{t.descricao}</p>
          <Collapsible titulo="Materiais necessários" todos={todos}>
            <ul className="list-none p-0 m-0 sm:columns-2">
              {t.materiais.map((m) => <li key={m.nome} className="py-0.5 break-inside-avoid"><b className="text-vermelho">{m.quantidade}</b> × {m.nome}</li>)}
            </ul>
          </Collapsible>
          <Collapsible titulo="Passo a passo" todos={todos}>
            <ol className="m-0 pl-5">{t.passos.map((p, i) => <li key={i}>{p}</li>)}</ol>
          </Collapsible>
          <Collapsible titulo="Comentários"><Comentarios tutorialId={t.id} /></Collapsible>
          <p className="bg-bege border-l-[6px] border-vermelho rounded-md px-3.5 py-2.5 mt-3.5 mb-0">
            <strong>Como funciona:</strong> {t.como_funciona}
          </p>
        </div>
      </div>
    </article>
  );
}
