export function Footer() {
  const whatsappUrl = "https://wa.me/244952905696";

  return (
    <footer
      id="contacto"
      className="relative overflow-hidden border-t border-amber-300/20 bg-[#071428] text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.16),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
                Contacto & Conversão
              </p>
              <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
                Pronto para ativar um projeto premium com acompanhamento humano e execução especializada?
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
                Fale com a Agência PSDS a partir de Luanda, Angola, com capacidade de entrega para clientes locais e internacionais. Toda a arquitetura do sistema foi pensada para futuras expansões modulares, gateways avançados de pagamento parcelado e integrações SaaS.
              </p>
            </div>

            <div className="grid gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-4 text-sm font-bold text-slate-950 shadow-[0_18px_50px_rgba(249,115,22,0.25)] transition hover:scale-[1.01]"
              >
                Falar com um Consultor
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-4 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/15"
              >
                Solicitar Orçamento
              </a>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5 text-sm leading-7 text-slate-300">
                <p>
                  <span className="font-semibold text-white">WhatsApp Business:</span> +244 952 905 696
                </p>
                <p>
                  <span className="font-semibold text-white">Base operacional:</span> Luanda, Angola
                </p>
                <p>
                  <span className="font-semibold text-white">Cobertura:</span> entrega local e global
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} Agência PSDS · Prestação de Serviços Drop Service.</p>
          <p>Interface premium em português, referência base em AOA e estrutura preparada para escalabilidade internacional.</p>
        </div>
      </div>
    </footer>
  );
}
