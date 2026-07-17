import { Sparkles, ShieldCheck, Download, Star, CheckCircle } from "lucide-react";

interface HeroProps {
  onScrollToCheckout: () => void;
  ebookCoverPath: string;
  checkoutUrl?: string;
}

export default function Hero({ onScrollToCheckout, ebookCoverPath, checkoutUrl = "https://pay.kiwify.com.br/DP675Us" }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-12 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-900">
      {/* Absolute Ambient Background Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left: Copywriting and CTA */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {/* Pre-headline with pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-800/40 text-indigo-300 text-xs font-semibold tracking-wide uppercase mx-auto lg:mx-0">
            <Sparkles size={14} className="text-amber-400" />
            <span>O CÉREBRO NÃO DESLIGA AO DEITAR?</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Cale a Mente Ansiosa e Durma em{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-violet-400">
              Até 20 Minutos
            </span>{" "}
            Sem Usar Remédios
          </h1>

          {/* Sub-headline */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            Descubra o <strong className="text-white font-semibold">Protocolo do Sono Profundo</strong>: um método fisiológico de 7 passos extremamente prático para quem sofre de insônia noturna provocada por estresse e ansiedade. Dormir bem não é sorte, é biologia.
          </p>

          {/* Fast features checkboxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto lg:mx-0 pt-2 text-left">
            {[
              "Alívio mental com o Despejo Cerebral",
              "Pare de acordar às 3h com o peito acelerado",
              "Sem depender de chás ou comprimidos",
              "Ebook de 30 págs prático e sem enrolação",
            ].map((text, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-300 font-medium">{text}</span>
              </div>
            ))}
          </div>

          {/* CTA & Trust signals */}
          <div className="pt-4 space-y-4 flex flex-col items-center lg:items-start">
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="hero_cta_btn"
              className="w-fit mx-auto lg:mx-0 px-8 py-4 text-base font-bold rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 text-center"
            >
              Quero Dormir em 20 Minutos
            </a>

            {/* Social validation */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-1 text-amber-400 bg-amber-500/5 px-2.5 py-1 rounded-full border border-amber-500/10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-current" />
                ))}
                <span className="font-bold text-slate-200 ml-1">4.9/5</span>
                <span className="text-slate-400 ml-1 font-normal">(1.480+ avaliações)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Download size={14} className="text-indigo-400" />
                <span>Download imediato no formato PDF</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Mockup Image and Trust stats */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="absolute w-[280px] h-[280px] bg-indigo-500/10 rounded-full blur-[60px] pointer-events-none z-0" />
          
          {/* Main Book Mockup Container */}
          <div className="relative group z-10 max-w-[320px] sm:max-w-[360px] w-full transition-transform duration-500 hover:scale-[1.02]">
            {/* Elegant Ambient Border Shadow */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-600 to-amber-500 opacity-20 blur-xl group-hover:opacity-35 transition duration-500" />
            
            {/* The Image */}
            <div className="relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={ebookCoverPath}
                alt="Ebook Cover Mockup do Protocolo do Sono Profundo"
                className="w-full h-auto object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay badges to increase premium perception */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md border border-slate-800 p-3 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold block">FORMATO</span>
                  <span className="text-xs font-semibold text-white block">E-book Digital (PDF)</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">PREÇO ÚNICO</span>
                  <span className="text-xs font-bold text-emerald-400 block">R$ 37,90</span>
                </div>
              </div>
            </div>
          </div>

          {/* Secure Purchase Seals under Mockup */}
          <div className="mt-6 flex items-center justify-center gap-6 text-[11px] text-slate-500 z-10">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-indigo-500" />
              Compra Segura SSL
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <CheckCircle size={14} className="text-indigo-500" />
              Acesso Vitalício
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Star size={14} className="text-indigo-500 fill-indigo-500/20" />
              Garantia de 7 dias
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
