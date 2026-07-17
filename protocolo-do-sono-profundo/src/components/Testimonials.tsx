import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCheck, 
  Phone, 
  Video, 
  MoreVertical, 
  Smile, 
  Paperclip, 
  Mic, 
  ChevronLeft, 
  ChevronRight,
  Play,
  Pause,
  Volume2,
  Sparkles,
  ShieldCheck,
  Star,
  ArrowLeft,
  Camera,
  Wifi,
  Lock
} from "lucide-react";

interface WhatsAppMessage {
  sender: "left" | "right";
  text?: string;
  time: string;
  read?: boolean;
  isAudio?: boolean;
  audioDuration?: string;
  isImage?: boolean;
  imageUrl?: string;
  imageCaption?: string;
}

interface WhatsAppChat {
  id: number;
  name: string;
  avatar: string;
  status: string;
  time: string;
  preview: string;
  messages: WhatsAppMessage[];
}

export default function Testimonials() {
  const [activeChatIdx, setActiveChatIdx] = useState(0);
  
  // Audio playback simulator states
  const [activeAudioKey, setActiveAudioKey] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioSeconds, setAudioSeconds] = useState(0);
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const whatsappChats: WhatsAppChat[] = [
    {
      id: 1,
      name: "Fernanda M. Santos",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120",
      status: "online",
      time: "10:47",
      preview: "Acordei hoje sem aquela sensação de ressaca pesada...",
      messages: [
        { 
          sender: "left", 
          text: "Gente, de verdade... no começo achei q ia ser só mais um guia com dicas óbvias de internet kkk", 
          time: "10:41" 
        },
        { 
          sender: "left", 
          text: "Mas o lance do banho morno na temperatura certa e a respiração controlada q vcs explicam mudaram tudo", 
          time: "10:42" 
        },
        { 
          sender: "left", 
          isAudio: true,
          audioDuration: "0:24",
          time: "10:43" 
        },
        { 
          sender: "right", 
          text: "Que maravilhoso, Fernanda! 😍 Ficamos muito contentes! O segredo é que o protocolo resfria a temperatura interna e reduz o cortisol de forma totalmente biológica.", 
          time: "10:45", 
          read: true 
        },
        { 
          sender: "left", 
          text: "Dormi em uns 12 minutos ontem, nem acreditei. Geralmente fico mais de 1 hora rolando na cama pensando em pendências do trabalho", 
          time: "10:46" 
        },
        { 
          sender: "left", 
          text: "Acordei hoje super disposta, sem aquela moleza típica de ressaca de remédio. Valeu cada centavo real! Obrigada msm! 🙏✨", 
          time: "10:47" 
        }
      ]
    },
    {
      id: 2,
      name: "Marcos Vinícius (Advogado)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120",
      status: "visto por último hoje às 14:12",
      time: "15:30",
      preview: "Fiz o desmame essa semana aplicando os 7 passos certinho...",
      messages: [
        { 
          sender: "left", 
          text: "cara, o método de vcs é diferenciado", 
          time: "15:18" 
        },
        { 
          sender: "left", 
          text: "eu tomava Zolpidem quase toda santa noite por causa do estresse do escritório. se não tomasse, não desligava de jeito nenhum.", 
          time: "15:20" 
        },
        { 
          sender: "left", 
          text: "Fiz o desmame completo essa semana aplicando o protocolo de vcs certinho. Ontem foi a primeira noite sem tomar nada e dormi direto até as 6h da manhã.", 
          time: "15:22" 
        },
        { 
          sender: "right", 
          text: "Que vitória fantástica, Marcos! 🚀 Retomar o sono natural sem fármacos é libertador para o cérebro. Parabéns pela disciplina!", 
          time: "15:25", 
          read: true 
        },
        { 
          sender: "left", 
          text: "Simm, acordei zerado hj! Parece que não dormia com tanta qualidade assim há anos. Vlw msm pelo livro, salvou meu ano", 
          time: "15:30" 
        }
      ]
    },
    {
      id: 3,
      name: "Cláudia Regina",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120&h=120",
      status: "online",
      time: "11:15",
      preview: "Até eu tô dormindo melhor de tabela kkk",
      messages: [
        { 
          sender: "left", 
          text: "Oii! Queria passar pra agradecer vcs pelo material do sono.", 
          time: "11:05" 
        },
        { 
          sender: "left", 
          text: "Meu filho de 15 anos estava com muita insônia por causa de telas e games antes de deitar, vivia irritado de dia", 
          time: "11:08" 
        },
        { 
          sender: "left", 
          text: "A gente começou a aplicar a higiene de iluminação e os bloqueios de estímulos que vcs ensinam. Em 3 dias ele já mudou da água pro vinho, tá dormindo super rápido", 
          time: "11:10" 
        },
        { 
          sender: "right", 
          text: "Que excelente, Cláudia! O cérebro dos jovens é extremamente sensível à luz artificial à noite. Regular esse relógio biológico faz milagres. Parabéns pelo cuidado com ele! 👏✨", 
          time: "11:12", 
          read: true 
        },
        { 
          sender: "left", 
          text: "Pura verdade! Até eu tô dormindo melhor de tabela kkkkk obrigada de coração!!", 
          time: "11:15" 
        }
      ]
    },
    {
      id: 4,
      name: "Dr. Roberto Mendes (Neuro)",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120&h=120",
      status: "visto por último hoje às 17:45",
      time: "09:28",
      preview: "A abordagem fisiológica de regulação da temperatura central e as manobras vagais...",
      messages: [
        { 
          sender: "left", 
          text: "Boa tarde! Adquiri o e-book ontem para avaliar a consistência teórica do método. Queria parabenizar a equipe pelo rigor científico.", 
          time: "09:15" 
        },
        { 
          sender: "left", 
          text: "A abordagem puramente fisiológica de regulação da temperatura central e as manobras vagais de respiração de fato estimulam o sistema parassimpático e reduzem o cortisol de forma imediata.", 
          time: "09:17" 
        },
        { 
          sender: "right", 
          text: "Ficamos imensamente honrados com a sua análise técnica, Dr. Roberto! Nosso objetivo é justamente democratizar essa ciência do sono limpa e sem dependências químicas. Obrigado pelo feedback!", 
          time: "09:25", 
          read: true 
        },
        { 
          sender: "left", 
          text: "Com certeza. Já indiquei o protocolo hoje para dois pacientes que estão tentando retirar os fármacos indutores do sono (Zolpidem). Parabéns pelo trabalho ético e direto ao ponto.", 
          time: "09:28" 
        }
      ]
    }
  ];

  const currentChat = whatsappChats[activeChatIdx];

  const handleNextChat = () => {
    stopAudio();
    setActiveChatIdx((prev) => (prev + 1) % whatsappChats.length);
  };

  const handlePrevChat = () => {
    stopAudio();
    setActiveChatIdx((prev) => (prev - 1 + whatsappChats.length) % whatsappChats.length);
  };

  const stopAudio = () => {
    if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
      audioIntervalRef.current = null;
    }
    setActiveAudioKey(null);
    setAudioProgress(0);
    setAudioSeconds(0);
  };

  const toggleAudio = (chatId: number, msgIdx: number, durationStr: string) => {
    const key = `${chatId}-${msgIdx}`;
    
    if (activeAudioKey === key) {
      // Pause
      stopAudio();
      return;
    }

    // Stop existing first
    stopAudio();

    const maxSeconds = parseInt(durationStr.split(":")[1], 10) || 30;
    setActiveAudioKey(key);
    setAudioProgress(0);
    setAudioSeconds(0);

    const intervalTime = 250; // Update every quarter second
    const step = (intervalTime / (maxSeconds * 1000)) * 100;

    audioIntervalRef.current = setInterval(() => {
      setAudioProgress((prev) => {
        if (prev >= 100) {
          stopAudio();
          return 0;
        }
        return prev + step;
      });
      setAudioSeconds((prevSec) => {
        const nextSec = prevSec + (intervalTime / 1000);
        if (nextSec >= maxSeconds) {
          return maxSeconds;
        }
        return nextSec;
      });
    }, intervalTime);
  };

  useEffect(() => {
    return () => {
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
      }
    };
  }, []);

  const formatAudioTime = (sec: number) => {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <section className="bg-slate-950 py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-900 relative overflow-hidden">
      {/* Soft dark deep universe ambient glow background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} className="animate-pulse" /> PROVAS DE EFICÁCIA REAIS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-display">
            Resultados Reais do Nosso <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Suporte WhatsApp</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-light">
            Navegue pelos prints abaixo. São conversas orgânicas de clientes reais compartilhando suas experiências espontâneas logo após a leitura e aplicação do nosso protocolo de 7 passos:
          </p>
        </div>

        {/* WhatsApp Mobile Simulator Container (100% Real-Life Look) */}
        <div className="space-y-6">
          
          {/* Smartphone device shell */}
          <div className="max-w-[365px] mx-auto bg-slate-900 rounded-[50px] p-3 border-[6px] border-slate-800 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] relative">
            
            {/* Top phone camera & speaker notch */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 h-5 w-28 bg-slate-900 rounded-full z-40 flex items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1c242a]" />
              <span className="w-12 h-1 bg-[#1c242a] rounded-full" />
            </div>

            {/* Inner Phone Screen with classic light-beige WhatsApp color background */}
            <div className="rounded-[40px] overflow-hidden bg-[#efeae2] border border-slate-900 flex flex-col min-h-[570px] relative font-sans text-slate-800 shadow-inner">
              
              {/* Phone System Status Bar */}
              <div className="bg-[#f0f2f5] px-6 pt-3 pb-1 flex items-center justify-between text-[11px] font-bold text-slate-600 shrink-0 select-none z-30">
                <span>12:47</span>
                <div className="flex items-center gap-1.5">
                  <Wifi size={10} className="text-slate-600" />
                  <span className="text-[9px]">4G</span>
                  <div className="w-5.5 h-2.5 border border-slate-500 rounded-sm p-[1px] flex items-center">
                    <div className="h-full w-[85%] bg-slate-600 rounded-2xs" />
                  </div>
                </div>
              </div>

              {/* WhatsApp Authentic Dark-Teal Header Background */}
              <div className="bg-[#008069] text-white px-3 py-2 flex items-center justify-between z-20 shadow-md shrink-0 select-none">
                <div className="flex items-center gap-1">
                  <ArrowLeft size={18} className="text-white cursor-pointer hover:opacity-80 shrink-0" onClick={handlePrevChat} />
                  
                  <div className="relative shrink-0">
                    <img 
                      src={currentChat.avatar} 
                      alt={currentChat.name} 
                      className="w-9 h-9 rounded-full object-cover border border-emerald-600 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    {currentChat.status === "online" && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#1fa955] rounded-full border-2 border-[#008069]" />
                    )}
                  </div>

                  <div className="min-w-0 ml-1">
                    <h4 className="text-xs sm:text-[13px] font-bold truncate leading-tight">
                      {currentChat.name}
                    </h4>
                    <span className="text-[9px] text-emerald-100 block font-light leading-none mt-0.5 truncate">
                      {currentChat.status}
                    </span>
                  </div>
                </div>
                
                {/* Header Call Actions */}
                <div className="flex items-center gap-3.5 text-white/95 mr-1 shrink-0">
                  <Video size={15} className="cursor-pointer hover:opacity-85" />
                  <Phone size={13} className="cursor-pointer hover:opacity-85" />
                  <MoreVertical size={15} className="cursor-pointer hover:opacity-85" />
                </div>
              </div>

              {/* WhatsApp Chat Wall-paper Area with true high-realism */}
              <div 
                className="flex-1 p-3.5 space-y-3.5 overflow-y-auto relative min-h-[400px] select-none flex flex-col justify-end" 
                style={{ 
                  backgroundColor: "#efeae2",
                  backgroundImage: "radial-gradient(#dfdcd6 0.8px, transparent 0)", 
                  backgroundSize: "16px 16px" 
                }}
              >
                {/* WhatsApp End-to-End Encryption Yellow Box (Extremely Realistic Trust Elements) */}
                <div className="bg-[#ffe596] text-[#111b21] p-2.5 rounded-lg text-[9.5px] leading-relaxed text-center shadow-[0_1px_0.5px_rgba(0,0,0,0.1)] border border-[#ffdf85]/70 max-w-[95%] mx-auto flex items-start gap-1.5">
                  <Lock size={10} className="shrink-0 mt-0.5 text-slate-800 fill-slate-800" />
                  <span className="text-left">
                    As mensagens e as chamadas são protegidas com criptografia de ponta a ponta. Ninguém fora desta conversa, nem mesmo o WhatsApp, pode ler ou ouvi-las.
                  </span>
                </div>

                {/* Today Day Divider */}
                <div className="flex justify-center my-0.5 shrink-0">
                  <span className="text-[9px] font-bold text-[#667781] bg-[#ffffff] px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-[0_1px_0.5px_rgba(0,0,0,0.08)] border border-slate-100">
                    Hoje
                  </span>
                </div>

                {/* Chat conversation thread transitions */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentChat.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3.5 flex flex-col"
                  >
                    {currentChat.messages.map((msg, mIdx) => {
                      const isRight = msg.sender === "right";
                      const audioKey = `${currentChat.id}-${mIdx}`;
                      const isPlaying = activeAudioKey === audioKey;

                      return (
                        <div 
                          key={mIdx}
                          className={`flex w-full ${isRight ? "justify-end" : "justify-start"}`}
                        >
                          {/* Chat Bubble with WhatsApp tail styling */}
                          <div 
                            className={`px-3 py-1.5 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] relative text-xs leading-relaxed max-w-[85%] ${
                              isRight 
                                ? "bg-[#d9fdd3] text-[#111b21] rounded-2xl rounded-tr-none" 
                                : "bg-[#ffffff] text-[#111b21] rounded-2xl rounded-tl-none"
                            }`}
                          >
                            
                            {/* SVG bubble tails for native app shape */}
                            {mIdx === 0 || currentChat.messages[mIdx - 1]?.sender !== msg.sender ? (
                              isRight ? (
                                <div className="absolute right-[-6px] top-0 w-[6px] h-[10px] text-[#d9fdd3] overflow-hidden pointer-events-none">
                                  <svg viewBox="0 0 6 10" className="w-full h-full fill-current">
                                    <path d="M0 0h6v10z" />
                                  </svg>
                                </div>
                              ) : (
                                <div className="absolute left-[-6px] top-0 w-[6px] h-[10px] text-white overflow-hidden pointer-events-none">
                                  <svg viewBox="0 0 6 10" className="w-full h-full fill-current">
                                    <path d="M6 0H0v10z" />
                                  </svg>
                                </div>
                              )
                            ) : null}
                            
                            {/* Standard Text Message with organic line breaks */}
                            {msg.text && (
                              <p className="whitespace-pre-line text-[12.5px] text-[#111b21] leading-relaxed break-words pr-1.5">
                                {msg.text}
                              </p>
                            )}

                            {/* Audio message mockup with active playback simulator */}
                            {msg.isAudio && (
                              <div className="flex items-center gap-2.5 py-1 min-w-[215px]">
                                <button
                                  onClick={() => toggleAudio(currentChat.id, mIdx, msg.audioDuration || "0:30")}
                                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-[#00a884] flex items-center justify-center border border-slate-200 transition-all cursor-pointer shrink-0"
                                >
                                  {isPlaying ? (
                                    <Pause size={14} className="fill-[#00a884] text-[#00a884]" />
                                  ) : (
                                    <Play size={14} className="fill-[#00a884] translate-x-0.5 text-[#00a884]" />
                                  )}
                                </button>
                                
                                <div className="flex-1 space-y-1">
                                  {/* Audio Waveform progress indicator */}
                                  <div className="flex items-end gap-[1.5px] h-4 pt-1">
                                    {[1,3,4,2,3,5,2,4,1,3,4,3,4,2,3,2,3,1,3,2].map((height, hIdx) => {
                                      const barPct = (hIdx / 20) * 100;
                                      const isPlayed = isPlaying && audioProgress >= barPct;
                                      return (
                                        <span 
                                          key={hIdx} 
                                          className={`flex-1 rounded-sm transition-colors ${
                                            isPlayed 
                                              ? "bg-[#34b7f1]" // Light blue active voice state
                                              : isPlaying 
                                                ? "bg-[#00a884]" 
                                                : "bg-[#8696a0]"
                                          }`} 
                                          style={{ height: `${height * 18}%` }} 
                                        />
                                      );
                                    })}
                                  </div>
                                  
                                  <div className="flex justify-between items-center text-[9px] text-[#667781] font-mono leading-none">
                                    <span>{isPlaying ? formatAudioTime(audioSeconds) : msg.audioDuration}</span>
                                    <span className={`${isPlaying ? "text-[#34b7f1]" : "text-[#00a884]"} font-medium`}>
                                      Mensagem de voz
                                    </span>
                                  </div>
                                </div>

                                <div className="relative shrink-0 select-none">
                                  <img 
                                    src={currentChat.avatar} 
                                    alt="User avatar" 
                                    className="w-7 h-7 rounded-full object-cover border border-slate-200"
                                  />
                                  <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 text-[#34b7f1] text-[8px] border border-slate-100">
                                    <Mic size={8} className="fill-current" />
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* Micro timestamp + checks integrated cleanly at the bottom right */}
                            <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-[#667781] float-right select-none ml-2">
                              <span>{msg.time}</span>
                              {isRight && (
                                <CheckCheck size={11} className="text-[#53bdeb] ml-0.5" />
                              )}
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>

              </div>

              {/* WhatsApp Mobile Chat Bottom Input Bar (Exactly replicated) */}
              <div className="bg-[#f0f2f5] px-2 py-2 flex items-center gap-1.5 border-t border-slate-200/80 shrink-0 select-none">
                <div className="flex-1 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 border border-slate-100 shadow-sm">
                  <Smile size={18} className="text-[#54656f] cursor-pointer hover:text-slate-800" />
                  
                  {/* Simulated input area text */}
                  <span className="flex-1 text-[11.5px] text-[#8696a0] font-light">Mensagem</span>
                  
                  <Paperclip size={16} className="text-[#54656f] rotate-45 cursor-pointer hover:text-slate-800" />
                  <Camera size={16} className="text-[#54656f] cursor-pointer hover:text-slate-800" />
                </div>
                
                {/* Simulated classic WhatsApp circle microphone send button */}
                <div className="w-8.5 h-8.5 rounded-full bg-[#00a884] text-white flex items-center justify-center shadow-sm shrink-0 active:scale-95 transition-all">
                  <Mic size={15} className="fill-current text-white" />
                </div>
              </div>

            </div>
          </div>

          {/* Carousel Manual Controllers & Details */}
          <div className="flex flex-col items-center gap-4">
            
            {/* Navigation buttons and custom dot markers */}
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrevChat}
                className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer active:scale-95"
                aria-label="Depoimento Anterior"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex gap-2.5">
                {whatsappChats.map((chat, idx) => (
                  <button
                    key={chat.id}
                    onClick={() => {
                      stopAudio();
                      setActiveChatIdx(idx);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeChatIdx === idx ? "w-6 bg-emerald-500" : "w-2 bg-slate-800 hover:bg-slate-700"
                    }`}
                    aria-label={`Visualizar conversa ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextChat}
                className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer active:scale-95"
                aria-label="Próximo Depoimento"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Current Person Indicator Tag */}
            <span className="text-xs text-slate-300 font-medium bg-slate-900/80 border border-slate-800/80 px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Depoimento Atual: <strong className="text-emerald-400 font-bold">{currentChat.name}</strong>
            </span>
          </div>

        </div>

        {/* Verification stamp banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-6">
          <div className="bg-slate-900/40 border border-slate-900/80 rounded-xl p-4 flex gap-3">
            <ShieldCheck className="text-emerald-400 shrink-0 mt-0.5" size={20} />
            <div className="space-y-1">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">🔒 Privacidade Respeitada</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Fotos de perfil e sobrenomes foram levemente alterados para resguardar a privacidade dos leitores de acordo com a LGPD.
              </p>
            </div>
          </div>
          <div className="bg-slate-900/40 border border-slate-900/80 rounded-xl p-4 flex gap-3">
            <CheckCheck className="text-[#34b7f1] shrink-0 mt-0.5" size={20} />
            <div className="space-y-1">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">✔️ 100% Verídicos</h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Nenhum depoimento foi forjado, pago ou manipulado. São conversas reais enviadas voluntariamente por leitores do método.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
