import { useState, useEffect } from "react";
import { Moon, Clock, ShieldCheck } from "lucide-react";

interface HeaderProps {
  onScrollToCheckout: () => void;
  checkoutUrl?: string;
}

export default function Header({ onScrollToCheckout, checkoutUrl = "https://pay.kiwify.com.br/DP675Us" }: HeaderProps) {
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59); // 14:59 initial

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 14 * 60 + 59));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Promo Bar */}
      <div className="bg-indigo-950 text-indigo-200 text-xs py-2 px-4 border-b border-indigo-900/40 text-center flex flex-col sm:flex-row items-center justify-center gap-2">
        <span className="flex items-center gap-1 font-medium text-amber-400">
          <Clock size={13} className="animate-pulse" /> ATENÇÃO:
        </span>
        <span>Preço promocional temporário disponível por apenas mais</span>
        <span className="font-mono font-bold text-white bg-indigo-900 px-2 py-0.5 rounded shadow-inner border border-indigo-700/50">
          {formatTime(timeLeft)}
        </span>
        <span className="hidden sm:inline">•</span>
        <span className="flex items-center gap-1">
          <ShieldCheck size={13} className="text-emerald-400" /> Acesso imediato & vitalício
        </span>
      </div>

      {/* Main Navbar */}
      <div className="bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-lg shadow-indigo-500/10">
              <Moon size={20} className="fill-white/10" />
            </div>
            <div>
              <div className="font-bold text-base sm:text-lg tracking-tight text-white leading-none">
                Protocolo do Sono
              </div>
              <span className="text-[10px] tracking-widest text-indigo-400 font-semibold uppercase leading-none block mt-1">
                Método de 7 Passos
              </span>
            </div>
          </div>

          {/* Right side info and CTA */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs text-slate-400">Garantia total de</span>
              <span className="text-xs font-semibold text-emerald-400">7 dias incondicionais</span>
            </div>
            
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="header_cta_btn"
              className="inline-block px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 transition-all duration-300 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] cursor-pointer text-center"
            >
              Garantir Minhas Noites de Sono
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
