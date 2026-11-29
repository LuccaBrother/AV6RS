"use client";
import { useEffect, useState } from "react";

export const getToken = () => (typeof window === "undefined" ? null : localStorage.getItem("rs_token"));

export function salvarSessao(token, usuario) {
  localStorage.setItem("rs_token", token);
  localStorage.setItem("rs_user", JSON.stringify(usuario));
  window.dispatchEvent(new Event("rs-auth"));
}

export function sair() {
  localStorage.removeItem("rs_token");
  localStorage.removeItem("rs_user");
  window.dispatchEvent(new Event("rs-auth"));
}

/** Retorna o usuário logado (ou null) e se atualiza quando a sessão muda. */
export function useUsuario() {
  const [usuario, setUsuario] = useState(null);
  useEffect(() => {
    const ler = () => {
      try { setUsuario(JSON.parse(localStorage.getItem("rs_user"))); } catch { setUsuario(null); }
    };
    ler();
    window.addEventListener("rs-auth", ler);
    return () => window.removeEventListener("rs-auth", ler);
  }, []);
  return usuario;
}
