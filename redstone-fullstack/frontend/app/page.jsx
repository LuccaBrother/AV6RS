import Link from "next/link";
import { api } from "@/lib/api";

export const dynamic = "force-dynamic";

const USOS = [["Decorações", "Fontes, letreiros animados, lareiras falsas."], ["Iluminação", "Lâmpadas de redstone controladas por sensores de luz."],
  ["Segurança", "Fios-armadilha, alarmes, portas camufladas e cofres."], ["Elevadores", "Pistões, água ou colunas de bolhas."],
  ["Portas automáticas", "Placas de pressão, pistões e sensores."], ["Minigames", "Corridas, alvos, labirintos e jogos de reflexo."]];

export default async function Introducao() {
  const [termos, componentes, portas] = await Promise.all([api("/termos"), api("/componentes"), api("/portas-logicas")]);
  const ancoras = [["o-que-e", "O que é"], ["vocabulario", "Vocabulário"], ["componentes", "Componentes"], ["logica", "Lógica"], ["encontrar", "Encontrar"], ["usos", "Usos"], ["edicoes", "Java x Bedrock"]];

  return (
    <main className="container-rs">
      <section className="hero"><h1>Introdução à Redstone</h1><p>Tudo o que você precisa saber antes de construir seu primeiro circuito.</p></section>

      <nav className="flex flex-wrap justify-center gap-2 my-4" aria-label="Neste conteúdo">
        {ancoras.map(([id, nome]) => (
          <a key={id} href={`#${id}`} className="bg-bege px-3 py-1 rounded-full border-2 border-vermelho no-underline transition hover:!bg-vermelho hover:!text-amarelo">{nome}</a>
        ))}
      </nav>

      <section id="o-que-e" className="panel centrado">
        <h2>O que é Redstone?</h2>
        <p>A <strong>Redstone</strong> é o “sistema elétrico” do Minecraft. O pó de redstone transmite um <strong>sinal</strong> com intensidade de 0 a 15; cada bloco de pó que o sinal atravessa reduz a intensidade em 1, então um fio comum alcança até 15 blocos. Repetidores renovam o sinal para ir mais longe.</p>
        <p>Um circuito tem <strong>entrada</strong> (alavanca, botão, placa de pressão, sensor), <strong>transmissão</strong> (pó, repetidores, comparadores) e <strong>saída</strong> (pistão, lâmpada, porta, dispensador, bloco musical). A unidade de tempo é o <em>redstone tick</em>: 0,1 segundo (2 ticks de jogo).</p>
        <p>Ela é essencial para <strong>automação</strong>: farms que trabalham sozinhas, portas, sistemas de armazenamento, transporte e até computadores dentro do jogo.</p>
        <p><strong>Aplicações práticas:</strong> porta automática, farm de trigo, elevador, classificador de itens, alarme de segurança, letreiro luminoso.</p>
      </section>

      <section id="vocabulario" className="panel centrado">
        <h2>Vocabulário do Minecraft</h2>
        <dl className="grid md:grid-cols-[max-content_1fr] gap-x-4 gap-y-1.5 max-w-[850px] mx-auto">
          {termos.map((t) => (
            <div key={t.id} className="contents"><dt className="font-extrabold text-vermelho">{t.termo}</dt><dd className="m-0 mb-1.5 md:mb-0">{t.definicao}</dd></div>
          ))}
        </dl>
      </section>

      <section id="componentes" className="panel centrado">
        <h2>Blocos e componentes de Redstone</h2>
        <div className="overflow-x-auto">
          <table className="tabela">
            <thead><tr><th>Componente</th><th>Função</th><th>Analogia digital</th></tr></thead>
            <tbody>{componentes.map((c) => <tr key={c.id}><td>{c.nome}</td><td>{c.funcao}</td><td>{c.analogia}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="logica" className="panel centrado">
        <h2>Conceitos de lógica</h2>
        <p>Qualquer circuito digital pode ser montado com portas lógicas. A Redstone permite o mesmo:</p>
        <div className="grade !text-left">
          {portas.map((p) => <article key={p.id}><h3>{p.nome}</h3><p>{p.descricao}</p><code>{p.formula}</code></article>)}
        </div>
      </section>

      <section id="encontrar" className="panel centrado">
        <h2>Como encontrar Redstone</h2>
        <ul className="max-w-[800px] mx-auto">
          <li><strong>Camadas:</strong> desde a versão 1.18, o minério gera entre Y = -64 e Y = 15, e é mais comum perto de Y = -59 (nas profundezas). Minério de redstone profundo é de “ardósia” (deepslate).</li>
          <li><strong>Ferramenta:</strong> picareta de ferro ou melhor. Cada minério solta 4 a 5 pós; Fortuna aumenta o rendimento; Toque Suave solta o bloco inteiro.</li>
          <li><strong>Outras fontes:</strong> bruxas (drop), troca com aldeões clérigos, baús de estruturas (minas abandonadas, templos, etc.). 9 pós formam um bloco de redstone, e vice-versa.</li>
        </ul>
      </section>

      <section id="usos" className="panel centrado">
        <h2>Usos alternativos</h2>
        <div className="grade !text-left">{USOS.map(([n, d]) => <article key={n}><h3>{n}</h3><p>{d}</p></article>)}</div>
      </section>

      <section id="edicoes" className="panel warn centrado">
        <h2>Java x Bedrock</h2>
        <p>As mecânicas de Redstone <strong>não são idênticas</strong>. Principais diferenças:</p>
        <ul className="max-w-[800px] mx-auto">
          <li><strong>Quasi-conectividade:</strong> existe na Java (pistões e dispensadores reagem a energia no bloco acima); não existe na Bedrock.</li>
          <li><strong>Ordem de atualização:</strong> na Java é previsível, na Bedrock é aleatória; circuitos que dependem de tempo exato podem falhar.</li>
          <li><strong>Farms de mobs e de aldeões:</strong> regras de spawn e de comportamento diferem; muitos designs funcionam em apenas uma edição.</li>
        </ul>
        <p>Cada tutorial do site indica a edição compatível. Se não houver indicação, <em>teste no seu mundo</em> antes de investir recursos. Pronto para começar? <Link href="/basico">Vá para o Básico</Link>.</p>
      </section>
    </main>
  );
}
