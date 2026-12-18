function Projects() {
  const projetos = [
    {
      numero: "01",
      titulo: "PontoVital",
      descricao: "Monitorização de rotinas e indicadores de enfermagem em tempo real, com alertas de atraso e API em TypeScript/Node.js.",
      imagem: "./images/projetos/ponto-vital.png",
      tecnologias: "TypeScript · Node.js · PostgreSQL (Neon) · Vercel",
      repositorio: "https://github.com/EnfermagemFlow/Ponto-Vital",
      demo: "https://pontovital.vercel.app/"
    },

    {
      numero: "02",
      titulo: "Vovô Tech",
      descricao: "Portal de proteção digital para idosos com 10 tópicos interativos contra golpes, quizzes com áudio e acessibilidade.",
      imagem: "./images/projetos/vovo-tech.png",
      tecnologias: "React · TypeScript · Vite · Vercel",
      repositorio: "https://github.com/VitorVianaGS/Projeto-Vov-Tech",
      demo: "https://projeto-vov-tech-navy.vercel.app/"
    }

  ];

  const slots = [0, 1, 2];

  return (
    <section id="projetos" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="section-title">Projetos</h2>
          <p className="text-[var(--text-muted)]">Confira os projetos desenvolvidos e os espaços reservados para futuras entregas.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {slots.map((idx) => {
            const p = projetos[idx];
            if (p) {
              return (
                <article key={p.numero} className="glass-panel overflow-hidden flex flex-col">
                  <div className="aspect-video bg-[var(--inner-card-color)] border-b border-[var(--surface-border)] overflow-hidden">
                    <img
                      src={p.imagem}
                      alt={p.titulo}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-[var(--primary-color)] mb-2">PROJETO {p.numero}</p>
                    <h3 className="text-xl font-bold mb-2">{p.titulo}</h3>
                    <p className="text-sm text-[var(--text-muted)] flex-1">{p.descricao}</p>
                    <div className="mt-5 pt-4 border-t border-[var(--surface-border)] text-xs text-[var(--text-muted)] space-y-2">
                      <p>{p.tecnologias}</p>
                      <div className="flex items-center gap-4">
                        <a
                          href={p.repositorio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--primary-color)] hover:underline"
                        >
                          Repositório
                        </a>
                        <span>·</span>
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--primary-color)] hover:underline"
                        >
                          Demonstração
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            const n = idx + 1;
            return (
              <article key={n} className="glass-panel overflow-hidden">
                <div className="aspect-video bg-[var(--inner-card-color)] border-b border-dashed border-[var(--surface-border)] flex flex-col items-center justify-center text-[var(--text-muted)]">
                  <span className="icon-image text-4xl mb-2 text-[var(--primary-color)]"></span>
                  <span className="text-sm">Espaço para imagem do projeto {n}</span>
                  <span className="text-xs mt-1">images/projetos/</span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-[var(--primary-color)] mb-2">PROJETO 0{n}</p>
                  <h3 className="text-xl font-bold mb-2">Título do projeto</h3>
                  <p className="text-sm text-[var(--text-muted)]">Adicione uma descrição breve do problema, da solução desenvolvida e das tecnologias utilizadas.</p>
                  <div className="mt-5 pt-4 border-t border-[var(--surface-border)] text-xs text-[var(--text-muted)]">Tecnologias · Link do repositório · Demonstração</div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
