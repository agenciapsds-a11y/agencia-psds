import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

const servicos = [
  {
    titulo: "Desenvolvimento Web & Aplicativos",
    descricao:
      "Aplicações web e mobile sob medida, UI/UX premium, landing pages de alta conversão e estruturas completas de e-commerce.",
    entregas: [
      "Web apps e apps mobile personalizados",
      "Design UI/UX com performance e clareza",
      "Landing pages orientadas a conversão",
      "Arquitetura digital pronta para escalar",
    ],
  },
  {
    titulo: "Designer Gráfico & Identidade Visual",
    descricao:
      "Branding completo, logótipos corporativos e artes digitais cinematográficas para marcas que precisam de impacto e memorabilidade.",
    entregas: [
      "Manual de identidade visual",
      "Logótipos e materiais institucionais",
      "Peças promocionais premium",
      "Direção visual consistente para múltiplos canais",
    ],
  },
  {
    titulo: "Marketing Digital & Conteúdo",
    descricao:
      "Gestão estratégica de tráfego pago internacional, redes sociais e criação de conteúdos que geram autoridade e procura real.",
    entregas: [
      "Campanhas Ads com foco em retorno",
      "Gestão estratégica de redes sociais",
      "Conteúdo de posicionamento e vendas",
      "Operação preparada para mercados locais e globais",
    ],
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <main id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.15),transparent_32%),radial-gradient(circle_at_20%_20%,rgba(251,146,60,0.12),transparent_22%)]" />

        <section className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
              Agência Digital Premium · Drop Service
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">
                Soluções digitais de alto nível para negócios que querem crescer com velocidade, imagem premium e execução global.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-300">
                A Agência PSDS conecta estratégia, tecnologia e uma rede especializada de execução para entregar desenvolvimento web, design gráfico e marketing digital com padrão internacional, atendimento local e operação preparada para escalar.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/244952905696"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-4 text-sm font-bold text-slate-950 shadow-[0_18px_50px_rgba(249,115,22,0.24)] transition hover:scale-[1.01]"
              >
                Solicitar Orçamento
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
              >
                Explorar Serviços
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Mercados</p>
                <p className="mt-2 text-2xl font-bold text-white">Angola + Global</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Modelo</p>
                <p className="mt-2 text-2xl font-bold text-white">Execução Especializada</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm text-slate-400">Referência Base</p>
                <p className="mt-2 text-2xl font-bold text-white">AOA</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 shadow-[0_30px_90px_rgba(15,23,42,0.9)]">
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Painel Premium</p>
                  <h2 className="mt-3 text-2xl font-bold text-white">Operação tecnológica com foco em qualidade e confiança</h2>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                  Online 24/7
                </span>
              </div>

              <div className="mt-8 grid gap-4">
                {[
                  "Briefings estratégicos orientados por consultoria",
                  "Fluxo de execução estruturado e supervisionado",
                  "Comunicação multicanal para clientes e freelancers",
                  "Modelo preparado para expansão SaaS e integrações futuras",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">Catálogo de Serviços</p>
              <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                Grid premium com soluções digitais desenhadas para performance, marca e conversão.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-300">
              Cada entrega é estruturada para unir design sofisticado, clareza comercial e execução altamente especializada em ambientes locais e internacionais.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {servicos.map((servico, index) => (
              <article
                key={servico.titulo}
                className="group rounded-[2rem] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-900/70 p-7 shadow-[0_20px_70px_rgba(2,6,23,0.55)] transition hover:-translate-y-1 hover:border-cyan-400/30"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-lg font-bold text-cyan-200">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">
                    Premium
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-bold text-white">{servico.titulo}</h3>
                <p className="mt-4 text-base leading-7 text-slate-300">{servico.descricao}</p>

                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  {servico.entregas.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] border border-amber-300/20 bg-gradient-to-br from-amber-400/10 via-orange-400/10 to-slate-900 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
                Vagas Limitadas para Projetos Diários
              </p>
              <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                Capacidade controlada para manter velocidade, padrão premium e zero pressão operacional.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Para evitar sobrecarga da equipa especializada e proteger a qualidade final de cada entrega, a Agência PSDS opera com um limite rigoroso de vagas por dia. O objetivo é garantir foco, acompanhamento real e uma execução que preserve estratégia, design e performance.
              </p>
            </div>

            <div className="grid gap-5">
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Status Operacional</p>
                    <p className="mt-3 text-2xl font-bold text-white">Reserva confirmada apenas com entrada validada</p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200">
                    Controle em tempo real
                  </span>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {[
                    ["1", "Pedido recebido", "O briefing entra na análise inicial e aguarda confirmação financeira."],
                    ["2", "40% confirmados", "A vaga diária é oficialmente assegurada e fechada para produção."],
                    ["3", "Capacidade cheia", "Novas entradas são automaticamente posicionadas na fila do dia seguinte."],
                  ].map(([numero, titulo, texto]) => (
                    <div key={titulo} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <span className="text-sm font-black text-amber-300">0{numero}</span>
                      <h3 className="mt-3 text-lg font-bold text-white">{titulo}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{texto}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-slate-900 to-slate-950 p-8 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
                  Pagamento Seguro & Flexível
                </p>
                <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                  Modelo internacional de pagamento pensado para confiança, clareza e proteção de ambas as partes.
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
                  Trabalhamos com uma estrutura profissional de entrada entre 30% e 40% para iniciar o projeto, seguida pelo pagamento restante entre 60% e 70% após conclusão, apresentação e aprovação do resultado final. Assim, o cliente avança com segurança e a operação ganha previsibilidade real.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-amber-300/20 bg-amber-400/10 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Fluxo Financeiro</p>
                <div className="mt-5 space-y-4 text-sm leading-7 text-slate-200">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                    <strong className="text-white">Entrada:</strong> 30% a 40% para ativar produção, agenda e operação.
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                    <strong className="text-white">Saldo final:</strong> 60% a 70% após entrega bem-sucedida e aprovação.
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                    <strong className="text-white">Proteção:</strong> dados bancários, links de fatura e referências de transferência são enviados em privado no Live Chat seguro ou no briefing oficial via WhatsApp.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {[
                "Wise",
                "Transferências Bancárias Internacionais",
                "Cartões VISA",
                "BFA",
                "BAI",
              ].map((metodo) => (
                <div key={metodo} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-sm font-semibold text-slate-200">
                  {metodo}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
                Prazos Transparentes
              </p>
              <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                Entregas rápidas, realistas e alinhadas com a complexidade de cada projeto.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Projetos premium standard são entregues num intervalo flexível de <span className="font-bold text-amber-300">8 a 30 dias</span>, dependendo da profundidade técnica, volume criativo e integrações envolvidas. O planeamento é transparente desde o briefing inicial.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[2rem] border border-cyan-400/20 bg-slate-900/80 p-7">
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Produção Standard</p>
                <p className="mt-4 text-4xl font-black text-white">8 a 30 dias</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Ideal para websites completos, branding robusto, estruturas de marketing e experiências digitais com mais camadas estratégicas.
                </p>
              </div>

              <div className="rounded-[2rem] border border-amber-300/20 bg-amber-400/10 p-7">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Execução Expressa</p>
                <p className="mt-4 text-4xl font-black text-white">4 a 5 dias</p>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  Para tarefas fast-track específicas, como design gráfico ou landing pages simples, freelancers especializados podem entregar com alta qualidade em prazo acelerado.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="freelancer" className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
                  Área do Freelancer
                </p>
                <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                  Um portal exclusivo para profissionais externos colaborarem com fluidez, tradução automática e alertas inteligentes.
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-300">
                  Profissionais externos registam-se na plataforma e passam a aceder a um dashboard interno privado, criado para centralizar tarefas, aprovações, mensagens e acompanhamento operacional. O ambiente é desenhado para manter consistência, velocidade e comunicação clara em qualquer mercado.
                </p>
              </div>

              <div className="grid gap-4">
                {[
                  "Registo obrigatório para validar perfil profissional e disponibilidade operacional.",
                  "Chat interno com IA multilíngue e tradução automática em tempo real entre português, inglês e espanhol.",
                  "Motor Omnichannel de notificações que dispara SMS ou WhatsApp para o telemóvel registado quando o freelancer está offline.",
                  "Fluxo pensado para evitar atrasos, reduzir ruído e manter projetos em movimento constante.",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-7 text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
                Atendimento Automatizado & Alertas em Tempo Real
              </p>
              <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                Chat inteligente de receção, respostas imediatas e sinalização instantânea de interações de alto valor.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Assim que um cliente entra no site, o chatbot automatizado envia uma mensagem de boas-vindas e apresenta botões de resposta rápida como <span className="font-semibold text-white">Solicitar Orçamento</span>, <span className="font-semibold text-white">Consultar Preçário</span> e <span className="font-semibold text-white">Consultoria via WhatsApp</span>, garantindo apoio contínuo 24/7.
              </p>
            </div>

            <div className="rounded-[2rem] border border-amber-300/20 bg-amber-400/10 p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Alertas Instantâneos</p>
              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-200">
                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  Interações estratégicas ou de alto valor geram alertas em tempo real diretamente para o telemóvel do proprietário da agência.
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  O sistema reduz tempo de resposta, melhora triagem e protege oportunidades comerciais sensíveis.
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  A experiência é projetada para conversão imediata com suporte humano disponível quando necessário.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="avaliacoes" className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">Avaliações & Reputação</p>
              <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                Prova social com classificação de 5 estrelas, comentários escritos e ciclo automático de recolha de feedback.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-300">
              Quando o administrador marca um projeto como concluído, o sistema dispara automaticamente um pedido por email ou link de chat para que o cliente avalie a experiência da agência.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                nome: "Marta C.",
                empresa: "Muzuri Studio",
                comentario:
                  "A PSDS entregou uma presença digital muito acima do esperado, com comunicação clara, rapidez e acabamento visual premium.",
                logo: "MS",
              },
              {
                nome: "Carlos V.",
                empresa: "NovaTrade Angola",
                comentario:
                  "O fluxo de trabalho é profissional, a equipa responde rápido e a estrutura de pagamento transmite confiança em todas as etapas.",
                logo: "NT",
              },
              {
                nome: "Andrea R.",
                empresa: "Global Shift Media",
                comentario:
                  "A combinação entre estratégia, design e suporte multicanal fez toda a diferença para acelerar o nosso lançamento.",
                logo: "GS",
              },
            ].map((review) => (
              <article key={review.nome} className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-900/70 p-7">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-400/10 text-sm font-black text-amber-300">
                      {review.logo}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{review.nome}</h3>
                      <p className="text-sm text-slate-400">{review.empresa}</p>
                    </div>
                  </div>
                  <div className="flex text-amber-300">★★★★★</div>
                </div>
                <p className="mt-6 text-sm leading-7 text-slate-300">“{review.comentario}”</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
