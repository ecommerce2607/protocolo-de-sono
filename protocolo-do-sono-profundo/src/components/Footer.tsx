import { ShieldAlert, ShieldCheck, Heart, Moon } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-900">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Top: Badges and Certificates */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center border-b border-slate-900 pb-10 text-xs text-center text-slate-500">
          <div className="flex flex-col items-center gap-2">
            <div className="p-3.5 rounded-full bg-slate-900 text-indigo-400 border border-slate-850">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-300">Ambiente 100% Criptografado</p>
              <p className="text-[10px] text-slate-600">Certificado SSL Seguro</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="p-3.5 rounded-full bg-slate-900 text-amber-500 border border-slate-850">
              <Moon size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-300">Acesso Vitalício Garantido</p>
              <p className="text-[10px] text-slate-600">Sem mensalidades ou assinaturas</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="p-3.5 rounded-full bg-slate-900 text-emerald-400 border border-slate-850">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-300">Garantia de Satisfação</p>
              <p className="text-[10px] text-slate-600">7 dias para testar sem compromisso</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="p-3.5 rounded-full bg-slate-900 text-violet-400 border border-slate-850">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-300">Suporte Dedicado Premium</p>
              <p className="text-[10px] text-slate-600">suporte@protocolodosono.com</p>
            </div>
          </div>
        </div>

        {/* Middle: Brand and Disclaimer */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 text-xs text-slate-500 leading-relaxed">
          <div className="max-w-md space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-md">
                <Moon size={14} />
              </div>
              <span className="font-bold text-sm text-white">Protocolo do Sono Profundo™</span>
            </div>
            <p>
              Este produto digital não substitui o diagnóstico ou tratamento médico especializado de distúrbios crônicos do sono ou patologias neurológicas. As técnicas fisiológicas e cognitivas ensinadas baseiam-se em métodos de respiração parassimpática e relaxamento terapêutico reconhecidos. Seus resultados podem variar de acordo com o metabolismo e estilo de vida individual de cada leitor.
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-bold text-slate-300 uppercase tracking-wider text-[10px]">Links Importantes</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="#termos" onClick={(e) => { e.preventDefault(); alert("Simulação de Termos de Uso"); }} className="hover:text-white transition-colors">Termos de Serviço</a>
              <a href="#privacidade" onClick={(e) => { e.preventDefault(); alert("Simulação de Políticas de Privacidade"); }} className="hover:text-white transition-colors">Políticas de Privacidade</a>
              <a href="#suporte" onClick={(e) => { e.preventDefault(); alert("Contato Suporte: suporte@protocolodosono.com"); }} className="hover:text-white transition-colors">Falar com o Suporte</a>
            </div>
            <p className="text-[10px] text-slate-600">
              Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Uma vez que você deixar o Facebook, a responsabilidade não é deles e sim do nosso site.
            </p>
          </div>
        </div>

        {/* Bottom: Copyright */}
        <div className="pt-6 border-t border-slate-900 text-[11px] text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {currentYear} Protocolo do Sono Profundo. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1">
            Desenvolvido com <Heart size={10} className="text-red-500 fill-current" /> para devolver suas noites perfeitas de sono.
          </p>
        </div>

      </div>
    </footer>
  );
}
