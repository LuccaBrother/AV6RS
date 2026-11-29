"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sair, useUsuario } from "@/lib/auth";

const PAGINAS = [["/", "Introdução"], ["/basico", "Básico"], ["/intermediario", "Intermediário"],
  ["/avancado", "Avançado"], ["/entretenimento", "Entretenimento"]];

export default function Header() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  const usuario = useUsuario();

  return (
    <header className="sticky top-0 z-50 bg-vermelho text-amarelo border-b-[6px] border-vermelho-2">
      <div className="max-w-[1100px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 !text-amarelo no-underline">
          <img src="/redstone.svg" alt="" width="34" height="34" style={{ imageRendering: "pixelated" }} />
          <span className="font-pixel text-[.8rem] leading-snug">Tutoriais de Redstone no Minecraft</span>
        </Link>
        <button className="md:hidden bg-amarelo text-vermelho border-[3px] border-vermelho-2 text-2xl px-3 rounded-md"
          aria-label="Abrir menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>☰</button>
        <nav aria-label="Principal" className={`${aberto ? "block" : "hidden"} md:block w-full md:w-auto`}>
          <ul className="flex flex-col md:flex-row md:items-center gap-1.5 list-none m-0 p-0">
            {PAGINAS.map(([href, nome]) => (
              <li key={href}>
                <Link href={href} onClick={() => setAberto(false)} aria-current={pathname === href ? "page" : undefined}
                  className={`block px-3.5 py-2 rounded-md border-2 no-underline transition ${pathname === href
                    ? "bg-amarelo !text-vermelho border-vermelho-2"
                    : "!text-amarelo border-transparent hover:bg-vermelho-2 hover:border-amarelo"}`}>{nome}</Link>
              </li>
            ))}
            <li className="md:ml-2 text-sm">
              {usuario ? (
                <button className="btn btn-alt" onClick={sair}>Olá, {usuario.nome.split(" ")[0]} · Sair</button>
              ) : (
                <Link href="/entrar" className="btn btn-alt no-underline inline-block">Entrar</Link>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
