// Cliente HTTP da API Flask. No servidor usa API_URL; no navegador, NEXT_PUBLIC_API_URL.
const BASE = typeof window === "undefined"
  ? process.env.API_URL || "http://localhost:5000/api"
  : process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function api(caminho, { method = "GET", body, token } = {}) {
  const res = await fetch(BASE + caminho, {
    method,
    cache: "no-store",
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return null;
  const dados = await res.json().catch(() => ({}));
  if (!res.ok) {
    const erro = new Error(dados.erro || "Erro ao falar com o servidor");
    erro.status = res.status;
    throw erro;
  }
  return dados;
}
