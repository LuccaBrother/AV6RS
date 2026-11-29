"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [mostrar, setMostrar] = useState(false);
  useEffect(() => {
    const f = () => setMostrar(window.scrollY > 400);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <footer className="bg-cinza text-amarelo text-center text-sm px-4 py-5">
        <p className="my-1">Projeto educativo, sem vínculo oficial com Mojang ou Microsoft.</p>
        <p className="my-1">“Minecraft” é marca da Mojang Studios.</p>
      </footer>
      <button aria-label="Voltar ao topo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-4 bottom-4 w-[46px] h-[46px] rounded-md border-[3px] border-vermelho-2 bg-vermelho text-amarelo text-xl transition hover:bg-vermelho-2 ${mostrar ? "opacity-100" : "opacity-0 pointer-events-none"}`}>↑</button>
    </>
  );
}
