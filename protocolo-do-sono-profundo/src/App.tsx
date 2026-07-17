import Header from "./components/Header";
import Hero from "./components/Hero";
import PainPoints from "./components/PainPoints";
import Testimonials from "./components/Testimonials";
import CheckoutSimulator from "./components/CheckoutSimulator";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import { Sparkles, ShieldCheck, Moon } from "lucide-react";

export default function App() {
  // CORREÇÃO DEFINITIVA: As imagens agora puxam da pasta "public" com a barra "/"
  const ebookCoverPath = "/ebook_sono.png";
  const peacefulSleepPath = "/peaceful_sleep_desire_1784248796021.jpg";

  const handleScrollToCheckout = () => {
    const el = document.getElementById("checkout_section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // INSIRA SEU LINK DE CHECKOUT DA KIWIFY AQUI:
  const kiwifyCheckoutUrl = "https://pay.kiwify.com.br/DP675Us"; // Substitua pelo seu link de vendas real

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans overflow-x-hidden antialiased selection:bg-indigo-500 selection:text-white">
      {/* Header and Countdown */}
      <Header onScrollToCheckout={handleScrollToCheckout} checkoutUrl={kiwifyCheckoutUrl} />

      {/* Main Hero Banner with Copywriting and Mockup */}
      <Hero onScrollToCheckout={handleScrollToCheckout} ebookCoverPath={ebookCoverPath} checkoutUrl={kiwifyCheckoutUrl} />

      {/* Emotional Pain Points Contrast Section */}
      <PainPoints />

      {/* Mid-Funnel Desire Lifestyle Transition Banner */}
      <section className="relative overflow-hidden py-24 sm:py-32 border-b border-slate-900">
        <div className="absolute inset-0 z-0">
          <img
            src={peacefulSleepPath}
            alt="Pessoa dormindo pacificamente - Estado de desejo"
            className="w-full h-full object-cover opacity-25 filter brightness-[0.7] contrast-[1.1]"
            referrerPolicy="no-referrer"
          />
          {/* Indigo color grading overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-indigo-950/40 to-slate-950" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-800/40 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} /> IMAGINE A SENSAÇÃO AMANHÃ DE MANHÃ...
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl mx-auto font-serif">
            Acordar Inteiro. Sem Ansiedade. Sem cansaço.
          </h2>
          <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto font-light leading-relaxed">
            Seu despertador toca às 7h, e pela primeira vez in anos, você não sente raiva. Sua cabeça está limpa, seu corpo está leve e você tem energia total para trabalhar, se divertir e viver ao máximo. Dormir bem muda tudo.
          </p>
          <div className="pt-4">
            <a
              href={kiwifyCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl shadow-xl shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-center"
            >
              Eu Quero Ter Noites Assim
            </a>
          </div>
        </div>
      </section>

      {/* Verified Customer Reviews & Sleep Score improvement cards */}
      <Testimonials />

      {/* The Guarantee Seal of Trust */}
      <section className="bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-900">
        <div className="max-w-4xl mx-auto bg-slate-900/40 border border-slate-900 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center gap-8 shadow-xl">
          {/* Custom Guarantee Stamp */}
          <div className="relative shrink-0 flex items-center justify-center w-36 h-36 rounded-full border-4 border-amber-500/20 bg-slate-950">
            <div className="absolute inset-2 rounded-full border-2 border-dashed border-amber-500/30" />
            <div className="text-center space-y-1 z-10">
              <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block leading-none">SATISFAÇÃO</span>
              <span className="text-3xl font-mono font-black text-white block leading-none">100%</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block leading-none">GARANTIDA</span>
            </div>
            {/* Round seal detail */}
            <div className="absolute top-1 right-2 text-amber-500">
              <Moon size={16} />
            </div>
          </div>

          <div className="space-y-4 text-center md:text-left">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block">COMPROMISSO BLINDADO</span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Garantia de Satisfação Incondicional de 7 Dias
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              O risco está totalmente nas nossas costas. Nós temos tanta certeza de que o método de 7 passos vai silenciar sua mente que oferecemos essa garantia inabalável: se em até 7 dias após a leitura você achar que o protocolo não ajudou a adormecer em até 20 minutos, ou se você simplesmente se arrepender da compra, nós devolvemos cada centavo pago. Sem perguntas chateadoras. Basta enviar um e-mail.
            </p>
          </div>
        </div>
      </section>

      {/* Complete Interactive Checkout & Order-Bump Simulator */}
      <CheckoutSimulator ebookCoverPath={ebookCoverPath} checkoutUrl={kiwifyCheckoutUrl} />

      {/* FAQ Accordion Section */}
      <FAQ />

      {/* Footer with legal disclaimers and certificates */}
      <Footer />
    </div>
  );
}