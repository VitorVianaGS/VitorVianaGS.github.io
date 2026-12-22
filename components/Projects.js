function Projects() {
  const trackRef = React.useRef(null);
  const projetos = [
    {
      titulo: "PontoVital",
      descricao: "Monitorização de rotinas e indicadores de enfermagem em tempo real, com alertas de atraso e API em TypeScript/Node.js.",
      imagem: "./images/projetos/ponto-vital.png",
      tecnologias: "TypeScript · Node.js · PostgreSQL (Neon) · Vercel",
      repositorio: "https://github.com/EnfermagemFlow/Ponto-Vital",
      demo: "https://pontovital.vercel.app/"
    },
    {
      titulo: "Vovô Tech",
      descricao: "Portal de proteção digital para idosos com 10 tópicos interativos contra golpes, quizzes com áudio e acessibilidade.",
      imagem: "./images/projetos/vovo-tech.png",
      tecnologias: "React · TypeScript · Vite · Vercel",
      repositorio: "https://github.com/VitorVianaGS/Projeto-Vov-Tech",
      demo: "https://projeto-vov-tech-navy.vercel.app/"
    },
    {
      titulo: "Automação de Cadastro",
      descricao: "Automação web em lote a partir de planilhas CSV, migrada de pyautogui para Playwright para rodar de forma estável no Linux, Windows e Mac.",
      imagem: "./images/projetos/automacao-produtos.png",
      tecnologias: "Python · Playwright · Pandas",
      repositorio: "https://github.com/VitorVianaGS/automacoes_python",
      demo: "https://drive.google.com/file/d/1zQvxxehXajLnm64hQwhwZ3UY82ynKZz7/view?usp=sharing"
    }
  ];

  const slide = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <section id="projetos" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="section-title">Projetos</h2>
            <p className="text-[var(--text-muted)]">Projetos publicados em destaque — navegue para ver os próximos.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => slide(-1)} className="btn-outline px-4 py-2 text-sm" aria-label="Projeto anterior">←</button>
            <button type="button" onClick={() => slide(1)} className="btn-outline px-4 py-2 text-sm" aria-label="Próximo projeto">→</button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="grid grid-flow-col auto-cols-[100%] md:auto-cols-[calc(50%-0.75rem)] lg:auto-cols-[calc(33.333%-1rem)] gap-6 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {projetos.map((p) => (
            <article key={p.titulo} className="glass-panel overflow-hidden flex flex-col snap-start">
              <div className="aspect-video bg-[var(--inner-card-color)] border-b border-[var(--surface-border)] overflow-hidden">
                <img src={p.imagem} alt={p.titulo} className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-2">{p.titulo}</h3>
                <p className="text-sm text-[var(--text-muted)] flex-1">{p.descricao}</p>
                <div className="mt-5 pt-4 border-t border-[var(--surface-border)] text-xs text-[var(--text-muted)] space-y-2">
                  <p>{p.tecnologias}</p>
                  <div className="flex items-center gap-4">
                    <a href={p.repositorio} target="_blank" rel="noopener noreferrer" className="text-[var(--primary-color)] hover:underline">Repositório</a>
                    {p.demo && <><span>·</span><a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-[var(--primary-color)] hover:underline">Demonstração</a></>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}