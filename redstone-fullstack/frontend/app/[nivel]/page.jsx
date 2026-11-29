import { notFound } from "next/navigation";
import TutorialLista from "@/components/TutorialLista";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

// Uma única rota atende /basico, /intermediario, /avancado e /entretenimento.
export default async function PaginaNivel({ params }) {
  let dados;
  try {
    dados = await api(`/niveis/${params.nivel}/tutoriais`);
  } catch (e) {
    if (e.status === 404) notFound();
    throw e;
  }
  const { nivel, tutoriais } = dados;
  return (
    <main className={`min-h-[70vh] ${nivel.slug === "entretenimento" ? "fun" : ""}`}>
      <div className="container-rs">
        <section className="hero"><h1>{nivel.nome}</h1><p>{nivel.introducao}</p></section>
        <TutorialLista tutoriais={tutoriais} />
      </div>
    </main>
  );
}
