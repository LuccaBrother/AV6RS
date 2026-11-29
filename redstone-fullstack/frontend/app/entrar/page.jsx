"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";
import { salvarSessao } from "@/lib/auth";

export default function Entrar() {
  const router = useRouter();
  const [cadastro, setCadastro] = useState(false);
  const [f, setF] = useState({ nome: "", email: "", senha: "" });
  const [erro, setErro] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    try {
      const r = await api(cadastro ? "/auth/registro" : "/auth/login", { method: "POST", body: f });
      salvarSessao(r.token, r.usuario);
      router.push("/");
    } catch (err) { setErro(err.message); }
  }

  return (
    <main className="container-rs max-w-md">
      <section className="hero"><h1>{cadastro ? "Criar conta" : "Entrar"}</h1></section>
      <form onSubmit={enviar} className="panel flex flex-col gap-3">
        {cadastro && <input className="input" placeholder="Nome" value={f.nome} onChange={set("nome")} required />}
        <input className="input" type="email" placeholder="E-mail" value={f.email} onChange={set("email")} required />
        <input className="input" type="password" placeholder="Senha (mín. 6 caracteres)" value={f.senha} onChange={set("senha")} required />
        {erro && <p className="text-vermelho font-bold m-0">{erro}</p>}
        <button className="btn">{cadastro ? "Cadastrar" : "Entrar"}</button>
        <button type="button" className="underline text-vermelho font-bold" onClick={() => setCadastro(!cadastro)}>
          {cadastro ? "Já tenho conta" : "Criar uma conta"}
        </button>
      </form>
    </main>
  );
}
