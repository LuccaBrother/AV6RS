"use client";
import { useEffect, useState } from "react";

/** Bloco que expande/recolhe. `todos` = {aberto, v} permite "Expandir tudo". */
export default function Collapsible({ titulo, todos, children }) {
  const [aberto, setAberto] = useState(false);
  useEffect(() => { if (todos?.v) setAberto(todos.aberto); }, [todos]);
  return (
    <div className="mt-2.5">
      <button className="btn btn-alt w-full text-left flex justify-between" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
        <span>{titulo}</span><span>{aberto ? "▲" : "▼"}</span>
      </button>
      {aberto && <div className="p-2.5">{children}</div>}
    </div>
  );
}
