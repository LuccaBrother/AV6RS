"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getToken, useUsuario } from "@/lib/auth";
import TutorialCard from "./TutorialCard";

export default function TutorialLista({ tutoriais }) {
  const usuario = useUsuario();
  const [todos, setTodos] = useState({ aberto: false, v: 0 });
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    if (!usuario) { setFavoritos([]); return; }
    api("/favoritos", { token: getToken() }).then(setFavoritos).catch(() => setFavoritos([]));
  }, [usuario]);

  async function favoritar(id) {
    const { favorito } = await api(`/tutoriais/${id}/favorito`, { method: "POST", token: getToken() });
    setFavoritos((f) => (favorito ? [...f, id] : f.filter((x) => x !== id)));
  }

  return (
    <>
      <div className="flex justify-end gap-2 mb-2">
        <button className="btn" onClick={() => setTodos({ aberto: true, v: todos.v + 1 })}>Expandir tudo</button>
        <button className="btn btn-alt" onClick={() => setTodos({ aberto: false, v: todos.v + 1 })}>Recolher tudo</button>
      </div>
      <div className="grid gap-6">
        {tutoriais.map((t, i) => (
          <TutorialCard key={t.id} t={t} indice={i + 1} todos={todos} logado={!!usuario}
            favorito={favoritos.includes(t.id)} onFavoritar={favoritar} />
        ))}
      </div>
    </>
  );
}
