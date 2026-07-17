import { 
  ShieldCheck, 
  Lock, 
  Sparkles,
  Download,
  ArrowRight,
  CheckCircle2,
  Calendar,
  FileText,
  BadgePercent
} from "lucide-react";

interface CheckoutSimulatorProps {
  ebookCoverPath: string;
  checkoutUrl?: string;
}

export default function CheckoutSimulator({ ebookCoverPath, checkoutUrl }: CheckoutSimulatorProps) {
  // LINK PADRÃO DA KIWIFY: Substitua aqui ou envie via prop do App.tsx
  const finalCheckoutUrl = checkoutUrl || "https://pay.kiwify.com.br/DP675Us";

  const orderItems = [
    {
      title: "E-book Oficial: Protocolo do Sono Profundo",
      subtitle: "O Método de 7 Passos Fisiológicos Completo",
      originalPrice: "R$ 97,00",
      isBonus: false,
      icon: <FileText size={18} className="text-indigo-400" />
    }
  ];

  return (
    <section id="checkout_section" className="bg-slate-900 py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-950/60 relative scroll-mt-20">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="relative max-w-6xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <BadgePercent size={13} /> OFERTA ESPECIAL DE LANÇAMENTO
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight font-display">
            Sua Oportunidade de Voltar a <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-300">Dormir em Paz</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-light">
            Não tome remédios perigosos que causam dependência. Invista em uma solução biológica definitiva pelo preço de um único lanche de fast-food.
          </p>
        </div>

        {/* Closing Offer Split Box */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-w-5xl mx-auto items-stretch">
          
          {/* Left: Product visual & Guarantee recap */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900/60 p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-slate-800/60 flex flex-col justify-between items-center text-center">
            <div className="space-y-6 w-full max-w-[280px] sm:max-w-[320px] mx-auto">
              {/* Product Cover image */}
              <div className="relative group transition-transform duration-500 hover:scale-[1.03]">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-amber-500 opacity-20 blur-lg group-hover:opacity-35 transition duration-500" />
                <img 
                  src={ebookCoverPath} 
                  alt="Ebook Cover Mockup do Protocolo do Sono Profundo" 
                  className="relative rounded-2xl w-full h-auto object-cover shadow-2xl border border-slate-800/80 pointer-events-none select-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold block">FORMATO</span>
                <span className="text-sm font-semibold text-white block mt-0.5">E-book Digital (PDF)</span>
                <span className="text-[10px] text-slate-500 block mt-1">Download imediato logo após a confirmação</span>
              </div>
            </div>

            {/* Quick trust signal */}
            <div className="mt-8 pt-6 border-t border-slate-900/80 w-full text-left space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                <span>Garantia incondicional de 7 dias</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock size={14} className="text-emerald-400 shrink-0" />
                <span>Processado de forma segura via Kiwify</span>
              </div>
            </div>
          </div>

          {/* Right: Price, Package items & Checkout CTA Button */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-extrabold text-white tracking-tight font-display border-b border-slate-900 pb-4">
                O que você vai receber hoje:
              </h3>

              {/* Items checklist */}
              <div className="space-y-4">
                {orderItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 bg-slate-900/30 border border-slate-900/60 rounded-2xl p-4">
                    <div className="p-2 bg-slate-950 border border-slate-800 rounded-xl shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-extrabold text-white truncate">
                          {item.title}
                        </h4>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] sm:text-xs text-slate-500 line-through font-mono">
                            {item.originalPrice}
                          </span>
                          {item.isBonus && (
                            <span className="text-[9px] font-extrabold text-emerald-400 uppercase tracking-wide bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                              GRÁTIS
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 font-light">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Card & Kiwify CTA */}
            <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-5 sm:p-6 space-y-6">
              <div className="flex flex-col sm:flex-row items-baseline sm:justify-between gap-2">
                <div>
                  <span className="text-xs text-slate-500 font-semibold block uppercase tracking-wider">Preço Original</span>
                  <span className="text-sm text-slate-400 line-through font-mono">R$ 97,00</span>
                </div>
                <div className="sm:text-right">
                  <span className="text-xs text-amber-500 font-extrabold block uppercase tracking-widest animate-pulse">Preço Promocional Exclusivo</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs text-slate-400 font-light">2x de</span>
                    <span className="text-2xl sm:text-4xl font-black text-white font-mono">R$ 19,45</span>
                  </div>
                  <span className="text-xs text-slate-400 block mt-0.5">ou <strong className="text-emerald-400">R$ 37,90 à vista</strong> (sem taxas adicionais)</span>
                </div>
              </div>

              {/* Big CTA Button to user's real Kiwify */}
              <div className="space-y-3">
                <a
                  href={finalCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group flex items-center justify-center gap-2.5 w-full py-4 px-6 text-sm sm:text-base font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 rounded-xl transition-all duration-300 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/25 transform hover:-translate-y-0.5 active:translate-y-0 animate-pulse cursor-pointer text-center"
                >
                  <Sparkles size={18} className="text-amber-950 animate-bounce" />
                  <span>SIM! QUERO ADQUIRIR O PROTOCOLO POR R$ 37,90</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>

                {/* Secure payments footer */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-slate-500 pt-2 border-t border-slate-900/60">
                  <span className="flex items-center gap-1">
                    <Lock size={12} className="text-indigo-400" /> Compra segura processada pela Kiwify
                  </span>
                  <div className="flex gap-2">
                    {/* Pix and credit card logos text */}
                    <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-900">⚡ PIX</span>
                    <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-900">💳 CARTÃO DE CRÉDITO</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* 100% Incondicional Guarantee stamp card */}
        <div className="mt-12 max-w-5xl mx-auto bg-slate-950/40 border border-slate-900 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/5 border border-amber-500/20 text-amber-500">
            <ShieldCheck size={32} />
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-extrabold text-white">Garantia Blindada de Satisfação de 7 Dias</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              Leia o e-book, aplique o método simples de 7 passos. Se nos próximos 7 dias você não sentir uma melhora radical no tempo que leva para adormecer, ou se achar que o conteúdo não agregou valor, basta nos enviar um único e-mail para receber seu reembolso integral. O risco é inteiramente nosso.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
