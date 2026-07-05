export function Header() {
  const whatsappUrl = "https://wa.me/244952905696";

  return (
    <header className="relative overflow-hidden border-b border-amber-400/20 bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.15),transparent_28%),radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_32%)]" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-4 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-4 text-sm text-slate-300 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-cyan-200">
              Luanda, Angola · Entrega Global
            </span>
            <span className="text-slate-400">
              Soluções digitais premium para marcas locais e internacionais.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Idioma
              </span>
              <div className="flex items-center gap-2 text-xs font-medium text-white">
                <span className="rounded-full bg-cyan-400/20 px-2 py-1 text-cyan-200">PT</span>
                <span>EN</span>
                <span>ES</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Moeda
              </span>
              <div className="flex items-center gap-2 text-xs font-medium text-white">
                <span className="rounded-full bg-amber-400/20 px-2 py-1 text-amber-200">AOA</span>
                <span>USD</span>
                <span>EUR</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <a href="#inicio" className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-lg font-black text-cyan-200 shadow-[0_0_35px_rgba(34,211,238,0.18)]">
              PS
            </div>
            <div>
              <p className="text-lg font-black tracking-[0.18em] text-white">Agência PSDS</p>
              <p className="text-sm text-slate-400">Prestação de Serviços Drop Service</p>
            </div>
          </a>

          <nav className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
            <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-300">
              <a href="#inicio" className="transition hover:text-cyan-300">Início</a>
              <a href="#servicos" className="transition hover:text-cyan-300">Serviços</a>
              <a href="#avaliacoes" className="transition hover:text-cyan-300">Avaliações</a>
              <a href="#contacto" className="transition hover:text-cyan-300">Contacto</a>
            </div>

            <a
              href="#freelancer"
              className="inline-flex items-center justify-center rounded-full border border-amber-300/40 bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_40px_rgba(249,115,22,0.28)] transition hover:scale-[1.01]"
            >
              Área do Freelancer
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/15"
            >
              Falar com um Consultor
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
