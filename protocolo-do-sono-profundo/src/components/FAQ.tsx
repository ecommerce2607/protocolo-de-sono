import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: "Como vou receber o Protocolo do Sono Profundo?",
      answer: "Imediatamente após a confirmação do pagamento, você receberá um link de download no seu e-mail cadastrado. Se fizer a simulação acima, os links de download também aparecerão na mesma hora na sua tela para testes imediatos! O formato é PDF digital, ideal para ler em celulares, tablets, computadores ou leitores digitais."
    },
    {
      id: 2,
      question: "Funciona mesmo para quem tem ansiedade grave e mente agitada?",
      answer: "Sim, absolutamente! Na verdade, o protocolo foi desenhado especificamente para pessoas com mentes hiperativas. Ao contrário de chás que tentam apagar o cérebro quimicamente, as técnicas como o Despejo Cerebral desarmam o gatilho de alerta do córtex pré-frontal, e os ritmos de respiração ativam o nervo vago, forçando o corpo a relaxar fisicamente."
    },
    {
      id: 3,
      question: "Se eu não ver resultados, como peço meu dinheiro de volta?",
      answer: "Nós oferecemos uma Garantia Incondicional de 7 Dias. Se você aplicar o método e achar que suas noites de sono não melhoraram, ou se simplesmente não gostar do design dos PDFs, basta enviar um e-mail para suporte@protocolodosono.com e nós reembolsaremos 100% do seu dinheiro, sem burocracias, formulários longos ou ligações chatas."
    },
    {
      id: 4,
      question: "Como vou ler o Protocolo do Sono Profundo?",
      answer: "O livro digital foi planejado especificamente para ser prático e de leitura rápida (30 páginas), direto ao ponto, com foco em ações imediatas que você pode colocar em prática hoje mesmo ao anoitecer."
    },
    {
      id: 5,
      question: "O pagamento na plataforma é seguro?",
      answer: "Sim, 100% seguro. O processamento da transação utiliza criptografia SSL de 256 bits (o mesmo nível de segurança digital dos principais bancos comerciais do Brasil e do mundo). Seus dados financeiros são totalmente confidenciais e protegidos."
    },
    {
      id: 6,
      question: "Posso imprimir o material se preferir?",
      answer: "Sim, com certeza! O E-book principal de 30 páginas foi diagramado profissionalmente no formato padrão A4 com alta resolução, pronto para impressão em qualquer impressora comum."
    }
  ];

  const toggleItem = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-900 relative">
      <div className="absolute top-1/2 right-10 w-[200px] h-[200px] bg-indigo-500/5 rounded-full blur-[70px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-widest">DÚVIDAS FREQUENTES</h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Respostas Para Suas Perguntas (FAQ)
          </p>
          <p className="text-slate-400 text-sm">
            Tem alguma dúvida sobre o método ou o acesso aos materiais? Encontre o seu esclarecimento abaixo:
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div 
                key={item.id}
                className="bg-slate-900/40 border border-slate-900 rounded-2xl overflow-hidden transition-colors duration-300 hover:border-slate-800"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 text-white font-bold text-sm sm:text-base cursor-pointer focus:outline-none"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle size={16} className="text-indigo-400 shrink-0" />
                    {item.question}
                  </span>
                  <div className="p-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-850">
                    {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-900/60 bg-slate-950/20">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Micro help note */}
        <div className="mt-10 text-center text-xs text-slate-500">
          Ainda ficou com alguma dúvida sobre o Protocolo do Sono? Envie uma mensagem para nossa equipe de atendimento em{" "}
          <a href="mailto:suporte@protocolodosono.com" className="text-indigo-400 hover:underline">
            suporte@protocolodosono.com
          </a>
        </div>

      </div>
    </section>
  );
}
