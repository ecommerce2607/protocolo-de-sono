import { AlertTriangle, Sparkles, XCircle, CheckCircle, HeartCrack, Smile } from "lucide-react";

export default function PainPoints() {
  return (
    <section className="bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-900 relative">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center space-y-4 mb-16">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
          Você se identifica com esse cenário?
        </h2>
        <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Por que a maioria dos chás, suplementos e truques de meditação <span className="text-red-400">falham com você?</span>
        </p>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed">
          Se você deita exausto mas a sua mente começa a repassar conversas, tarefas pendentes ou medos do futuro, o seu problema não é falta de sono. É um estado de <strong className="text-indigo-300 font-medium">hiperalerta físico</strong>. Remédios criam dependência, e truques simples não desarmam esse gatilho biológico.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Pain Loop Card */}
        <div className="bg-slate-900/50 border border-red-950/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-red-900/40 transition-colors duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <HeartCrack size={100} className="text-red-500" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-red-950/50 text-red-400 border border-red-900/30">
                <AlertTriangle size={18} />
              </div>
              <h3 className="font-bold text-lg text-red-200">
                O Ciclo Vicioso da Insônia
              </h3>
            </div>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-red-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">Deitar exausto(a), mas ativo(a)</strong>
                  Você quer dormir, mas o cérebro acelera, revisitando listas e problemas.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-red-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">Ansiedade física silenciosa</strong>
                  Seu coração pulsa mais forte, as pernas ficam inquietas e a respiração fica curta.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-red-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">O desespero das 3:00 da manhã</strong>
                  Acordar assustado, olhar para o relógio e fazer contas matemáticas de quantas horas restam de sono.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle size={16} className="text-red-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">O dia seguinte em modo "zumbi"</strong>
                  Acordar mais cansado do que quando deitou, com dor de cabeça e falta de concentração.
                </div>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800/40 text-xs text-red-300 bg-red-950/20 p-3 rounded-lg border border-red-900/20">
            ⚠️ <strong>O perigo oculto:</strong> Chás e calmantes apenas maquiam os sintomas, sem desarmar a tensão mental acumulada.
          </div>
        </div>

        {/* Protocol Solution Card */}
        <div className="bg-gradient-to-b from-indigo-950/40 to-slate-900 border border-indigo-900/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-800/50 transition-colors duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Smile size={100} className="text-indigo-400" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-indigo-950/50 text-indigo-400 border border-indigo-800/30">
                <Sparkles size={18} className="text-amber-400" />
              </div>
              <h3 className="font-bold text-lg text-indigo-200">
                A Noite no Protocolo do Sono Profundo
              </h3>
            </div>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <CheckCircle size={16} className="text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">Despejo Cerebral Imediato</strong>
                  Você "esvazia" o lixo mental em um papel em 3 minutos antes de encostar no travesseiro.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle size={16} className="text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">Ativação do Nervo Vago</strong>
                  Técnicas de respiração e regulação de temperatura que ordenam ao corpo "Desligue".
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle size={16} className="text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">Adormecer natural e rápido</strong>
                  Seu corpo escorrega para o sono profundo em até 20 minutos de forma suave.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle size={16} className="text-emerald-400 mt-1 shrink-0" />
                <div>
                  <strong className="text-white font-semibold block">Despertar Regenerador às 7h</strong>
                  Acordar revigorado, de bom humor, com clareza mental e energia total para prosperar.
                </div>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800/40 text-xs text-indigo-300 bg-indigo-950/20 p-3 rounded-lg border border-indigo-900/30">
            ✅ <strong>A diferença:</strong> Um método fisiológico testado que acalma o sistema nervoso simpático imediatamente.
          </div>
        </div>
      </div>
    </section>
  );
}
