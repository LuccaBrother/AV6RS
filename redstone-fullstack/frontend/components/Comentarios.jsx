"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getToken, useUsuario } from "@/lib/auth";

export default function Comentarios({ tutorialId }) {
  const usuario = useUsuario();
  const [lista, setLista] = useState([]);
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    api(`/tutoriais/${tutorialId}/comentarios`).then(setLista).catch(() => setErro("Não foi possível carregar os comentários."));
  }, [tutorialId]);

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    try {
      const c = await api(`/tutoriais/${tutorialId}/comentarios`, { method: "POST", body: { texto }, token: getToken() });
      setLista([c, ...lista]);
      setTexto("");
    } catch (err) { setErro(err.message); }
  }

  async function remover(id) {
    try {
      await api(`/comentarios/${id}`, { method: "DELETE", token: getToken() });
      setLista(lista.filter((c) => c.id !== id));
    } catch (err) { setErro(err.message); }
  }

  return (
    <div>
      {usuario ? (
        <form onSubmit={enviar} className="flex flex-col gap-2 mb-3">
          <textarea className="input" rows={2} maxLength={1000} placeholder="Escreva um comentário…" value={texto} onChange={(e) => setTexto(e.target.value)} />
          <button className="btn self-end" disabled={!texto.trim()}>Comentar</button>
        </form>
      ) : (
        <p className="mb-3"><Link href="/entrar">Entre</Link> para comentar.</p>
      )}
      {erro && <p className="text-vermelho font-bold">{erro}</p>}
      {lista.length === 0 && !erro && <p>Seja o primeiro a comentar!</p>}
      <ul className="list-none p-0 m-0 space-y-2">
        {lista.map((c) => (
          <li key={c.id} className="bg-bege border-l-[6px] border-vermelho rounded-md px-3 py-2">
            <strong>{c.autor}</strong> <small>· {new Date(c.criado_em).toLocaleDateString("pt-BR")}</small>
            {usuario?.id === c.usuario_id && <button className="ml-2 text-sm underline text-vermelho" onClick={() => remover(c.id)}>remover</button>}
            <p className="m-0">{c.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
