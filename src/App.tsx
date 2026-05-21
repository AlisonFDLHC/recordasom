import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Music,
  Check,
  Play,
  Pause,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Sparkles,
  Clipboard,
  CheckCircle,
  Compass,
  Smile,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Structuring types directly in App.tsx as requested for single-file consistency
interface Track {
  id: string;
  title: string;
  subtitle: string;
  genre: string;
  duration: string;
  lyrics: string[];
}

interface CustomSongConfig {
  genre: string;
  recipientName: string;
  relationship: string;
  keyDetails: string;
  mood: string;
}

const DEMO_TRACKS: Track[] = [
  {
    id: 'track-1',
    title: 'Minha Rainha (Homenagem de Mãe)',
    subtitle: 'Acústico Violão & Voz (Estilo MPB)',
    genre: 'Acústico MPB',
    duration: '2:40',
    lyrics: [
      '[Estrofe 1]',
      'Mãos que trabalham, olhar de calmaria e paz',
      'O seu bolo de domingo que ninguém esquece mais',
      'Nas noites frias de inverno, seu abraço me acolheu',
      'Tudo que sou de mais bonito, sei que foi você quem deu.',
      '',
      '[Refrão]',
      'Mãe, você é uma canção que o céu compôs em Tom de Flor',
      'Seu sacrifício silencioso me ensinou o que é o amor',
      'Obrigado por me guiar, por nunca me deixar só',
      'Te trago guardada no peito, no som da minha voz.',
      '',
      '[Encerramento]',
      'Te amo, minha rainha... essa música é pra você.'
    ]
  },
  {
    id: 'track-2',
    title: 'Eterno Par (História de Casal)',
    subtitle: 'Sertanejo Romântico Acústico',
    genre: 'Sertanejo',
    duration: '3:05',
    lyrics: [
      '[Estrofe 1]',
      'Num domingo de tarde com pipoca e guaraná',
      'Seu riso meio de lado me fez logo apaixonar',
      'Dividindo os mesmos planos sob a luz do entardecer',
      'A vida ficou mais leve depois que encontrei você.',
      '',
      '[Refrão]',
      'E hoje a gente ri lembrando de como começou',
      'Aquele "oi tudo bem" que o destino abençoou',
      'Não troco por nada o aconchego desse nosso lar',
      'Para sempre, minha querida, eu quero te amar.',
      '',
      '[Encerramento]',
      'Nossa história linda virou estrofe de canção.'
    ]
  },
  {
    id: 'track-3',
    title: 'Voo Altivo (A Força de um Sonho)',
    subtitle: 'Pop Moderno Inspirador',
    genre: 'Pop Tradicional',
    duration: '2:50',
    lyrics: [
      '[Estrofe 1]',
      'Aquele violão velhinho encostado no cantinho',
      'E os cadernos de poesia que guardou com carinho',
      'Vencer as tempestades com o peito aberto pro vento',
      'Sua fé inabalável vale mais que qualquer tempo.',
      '',
      '[Refrão]',
      'Siga em frente, guerreiro, o mundo quer te ouvir cantar',
      'Cada lágrima do caminho serviu pra te preparar',
      'Essa melodia é sua, seu selo de vencedor',
      'Escrevendo sua própria história com garra e muito amor.',
      '',
      '[Encerramento]',
      'Seu sonho é música pura... voe sem medo.'
    ]
  }
];

export default function App() {
  // Audio Player State
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(20);
  const [currentTime, setCurrentTime] = useState(32);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const activeTrack = DEMO_TRACKS[currentTrackIndex];
  const totalSeconds = 160; // simulated track length defaults

  // Step-by-step Interactive Song Draft Generator
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [draftGenerated, setDraftGenerated] = useState(false);
  const [orderFinalized, setOrderFinalized] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);
  const [faqOpenIdx, setFaqOpenIdx] = useState<number | null>(null);

  const [config, setConfig] = useState<CustomSongConfig>({
    genre: 'Acústico Violão & Voz (Suave)',
    recipientName: '',
    relationship: 'Esposa/Marido',
    keyDetails: '',
    mood: 'Emocionante e Doce'
  });

  const [customLyrics, setCustomLyrics] = useState<string[]>([]);

  // Smooth scroll
  const configuratorRef = useRef<HTMLDivElement | null>(null);

  const scrollToConfigurator = () => {
    setIsConfiguring(true);
    setTimeout(() => {
      configuratorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Simulated player tick
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalSeconds) {
            setIsPlaying(false);
            setProgress(0);
            return 0;
          }
          const next = prev + 1;
          setProgress((next / totalSeconds) * 100);
          return next;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSelectTrack = (idx: number) => {
    setCurrentTrackIndex(idx);
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
  };

  // Generate simple customized preset lyrics
  const handleGenerateDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingDraft(true);
    setTimeout(() => {
      const name = config.recipientName || 'Pessoa Especial';
      const details = config.keyDetails || 'nossas memórias doces';
      const generated = [
        `[Estilo: ${config.genre}]`,
        `[Tom: ${config.mood}]`,
        '',
        '[Estrofe 1]',
        `O sol que nasce traz de volta o seu riso sereno`,
        `Para mim, querido(a) ${name}, o mundo perto de você é pequeno`,
        `Lembrando daquele detalhe que marcou nossa união:`,
        `"${details}", gravado com tinta eterna no coração.`,
        '',
        '[Refrão]',
        `Olha para mim, ${name}, e escuta essa doce canção`,
        `Feita sob medida pra expressar minha imensa gratidão`,
        `Seja no ritmo calmo ou na batida perfeita,`,
        `Nossa amizade e amor é a obra prima mais bem feita.`,
        '',
        '[Encerramento]',
        `Para sempre, seu doce carinho guardado em formato de melodia...`
      ];
      setCustomLyrics(generated);
      setLoadingDraft(false);
      setDraftGenerated(true);
    }, 1800);
  };

  const copyPixCode = () => {
    navigator.clipboard.writeText('00020126360014BR.GOV.BCB.PIX011400000000000000520400005303986540529.905802BR5920SuaHistoriaEmMusica6009Sao_Paulo62070503***6304EDFD');
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const contactWhatsApp = () => {
    const text = `Olá! Quero fazer o pedido da minha música personalizada por apenas R$ 29,90!
- Nome do Homenageado: ${config.recipientName || 'Não informado'}
- Grau de Parentesco: ${config.relationship || 'Não informado'}
- Ritmo Desejado: ${config.genre || 'Não de definido'}
- Detalhes da História: ${config.keyDetails || 'Não informado'}

Gostaria de prosseguir com a criação da música!`;
    window.open(`https://api.whatsapp.com/send?phone=5519989011308&text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-800 font-sans selection:bg-rose-200 selection:text-stone-900 overflow-x-hidden antialiased">
      
      {/* 1. TOPO */}
      <header className="border-b border-stone-200/60 bg-white/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500/20" />
            <span className="font-serif font-bold text-lg text-stone-900 tracking-tight">
              Recordasom
            </span>
          </div>
          <button
            onClick={() => {
              const text = encodeURIComponent('Olá! Gostaria de tirar dúvidas sobre a criação da música personalizada.');
              window.open(`https://api.whatsapp.com/send?phone=5519989011308&text=${text}`, '_blank');
            }}
            className="text-xs font-semibold px-4 py-2 bg-stone-100/90 hover:bg-stone-200/90 text-stone-700 rounded-full transition-all flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600/10" />
            <span>Falar no WhatsApp</span>
          </button>
        </div>
      </header>

      {/* 2. HERO SECTION (Dobra Principal) */}
      <section className="relative pt-12 pb-20 px-6 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Memory badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-100 rounded-full text-xs font-medium text-rose-700 tracking-wide mb-6">
          <Sparkles className="w-3.5 h-3.5 text-rose-500" />
          <span>O presente mais inesquecível de todos</span>
        </div>

        {/* Playfair Display elegant serif headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-[1.20]">
          Transforme suas melhores memórias em uma{' '}
          <span className="text-rose-600 underline decoration-rose-250 italic">
            música de verdade
          </span>
          .
        </h1>

        <p className="max-w-xl mt-5 text-sm sm:text-base text-stone-650 leading-relaxed font-normal">
          Diga o que você sente, escolha o estilo de ritmo favorito (<span className="font-medium text-stone-850">Sertanejo, MPB, Pop, Acústico...</span>) e nós criamos uma canção exclusiva para emocionar quem você ama. Entregue direto no seu WhatsApp.
        </p>

        {/* Fixed pricing banner */}
        <div className="mt-8 p-3 px-6 bg-amber-50/50 border border-amber-200/60 rounded-2xl flex flex-col sm:flex-row items-center gap-1 sm:gap-3 transition-shadow shadow-sm">
          <span className="text-xs text-stone-500 uppercase font-mono tracking-wider">Valor fixo e sem taxas escondidas</span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] line-through text-stone-400">De R$ 120,00</span>
            <span className="text-stone-900 font-serif font-bold text-xl">Apenas R$ 29,90 por música</span>
          </div>
        </div>

        {/* Girassol Yellow Action button */}
        <div className="mt-8 w-full max-w-sm">
          <button
            onClick={scrollToConfigurator}
            className="w-full py-4.5 bg-amber-400 hover:bg-amber-500 hover:scale-[1.01] text-stone-900 font-bold text-base rounded-full shadow-warm shadow-amber-300/40 cursor-pointer flex items-center justify-center gap-2.5 transition-all duration-300"
          >
            <Heart className="w-4 h-4 fill-stone-900 text-stone-900" />
            <span>Criar Música Agora</span>
          </button>
          <p className="text-[10px] text-stone-400 font-mono mt-2 bg-stone-100/50 py-1.5 px-3 rounded-lg inline-block">
            ⏱️ Sem complicação • Pronto em até 24 Horas
          </p>
        </div>
      </section>

      {/* 3. SEÇÃO DE EXEMPLOS (Grid + Audio Player) */}
      <section id="exemplos-secao" className="py-16 px-6 bg-[#FAF6F0] border-y border-stone-200/40">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-950 tracking-tight">
              Quais histórias podemos cantar hoje?
            </h2>
            <p className="text-xs md:text-sm text-stone-500 max-w-md mx-auto">
              Veja as formas preferidas no qual milhares de pessoas comuns presenteiam quem amam.
            </p>
          </div>

          {/* Clean 3 white cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-stone-200/50 shadow-warm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-lg">💖</span>
                <h3 className="font-serif font-bold text-stone-900 text-base">Para o Seu Amor</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Perfeito para aniversários de namoro, casamento ou para arrancar um beijo doce do parceiro recontando fatos reais de vocês.
                </p>
              </div>
              <span className="text-[10.5px] font-mono text-stone-400">Doce e carinhoso</span>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200/50 shadow-warm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-lg">👩‍👦</span>
                <h3 className="font-serif font-bold text-stone-900 text-base">Para a Família</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Emocione mães, pais e avós com datas marcantes, nomes reais e apelidos inesquecíveis em formato de uma melodia tocante.
                </p>
              </div>
              <span className="text-[10.5px] font-mono text-stone-400">Focado em emocionar</span>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200/50 shadow-warm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-lg">⭐</span>
                <h3 className="font-serif font-bold text-stone-900 text-base">Seu Próprio Sonho</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Sabe aquela letra guardada na sua gaveta, ou poema que você sempre quis cantarolar? Veja no seu ritmo e estilo preferido.
                </p>
              </div>
              <span className="text-[10.5px] font-mono text-stone-400">Identidade única</span>
            </div>
          </div>

          {/* Single Minimal Layout Player */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200 max-w-2xl mx-auto shadow-warm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mb-1">Demonstração de Homenagem</span>
                <h4 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                  {activeTrack.title}
                </h4>
                <p className="text-xs text-zinc-500">{activeTrack.subtitle}</p>
              </div>

              {/* Grid Selector Tabs */}
              <div className="flex gap-1.5 overflow-x-auto py-1">
                {DEMO_TRACKS.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => handleSelectTrack(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-serif border whitespace-nowrap cursor-pointer transition-all ${
                      idx === currentTrackIndex
                        ? 'bg-rose-550 bg-rose-50 border-rose-200 text-rose-700 font-bold'
                        : 'bg-stone-50 border-stone-150 text-stone-605 hover:bg-stone-100'
                    }`}
                  >
                    {t.genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick waveform representation */}
            <div className="bg-[#FAF8F5] p-4 rounded-xl flex items-center justify-between gap-2 border border-stone-100/60">
              {/* Play Pause trigger */}
              <button
                onClick={togglePlayPause}
                className="w-11 h-11 shrink-0 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-md shadow-rose-200 cursor-pointer transition-all hover:scale-105"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white translate-x-0.5" />}
              </button>

              {/* Progress track */}
              <div className="flex-1 space-y-1 px-2">
                <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden relative cursor-pointer">
                  <div
                    className="bg-rose-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-stone-400">
                  <span>
                    {Math.floor(currentTime / 60)}:{(currentTime % 60) < 10 ? '0' : ''}{currentTime % 60}
                  </span>
                  <span>{activeTrack.duration}</span>
                </div>
              </div>

              {/* Animated waveform indicators if playing */}
              {isPlaying ? (
                <div className="flex items-end gap-1.5 h-8 w-11 shrink-0 justify-center">
                  <div className="w-1 bg-rose-500/80 wave-bar h-6" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1 bg-rose-500/80 wave-bar h-8" style={{ animationDelay: '0.3s' }}></div>
                  <div className="w-1 bg-rose-500/80 wave-bar h-4" style={{ animationDelay: '0.5s' }}></div>
                  <div className="w-1 bg-rose-500/80 wave-bar h-7" style={{ animationDelay: '0.2s' }}></div>
                </div>
              ) : (
                <div className="flex items-end gap-1.5 h-8 w-11 shrink-0 justify-center opacity-45">
                  <div className="w-1 bg-stone-300 h-3"></div>
                  <div className="w-1 bg-stone-300 h-5"></div>
                  <div className="w-1 bg-stone-300 h-2"></div>
                  <div className="w-1 bg-stone-300 h-4"></div>
                </div>
              )}
            </div>

            {/* Simulated lyrics panel inside single player */}
            <div className="bg-stone-50 border border-stone-200/50 rounded-xl p-4 text-center max-h-36 overflow-y-auto">
              <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block mb-1">Letra da Canção</span>
              {activeTrack.lyrics.filter(l => !l.startsWith('[')).map((line, idx) => (
                <p key={idx} className="text-xs text-stone-600 my-1 font-serif leading-relaxed italic">
                  {line || '...'}
                </p>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* DETAILED DYNAMIC CREATION CONFIGURATOR (Collapsible under Hero, keeping page layout tidy) */}
      <AnimatePresence>
        {isConfiguring && (
          <motion.section
            ref={configuratorRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="py-12 bg-white border-b border-stone-200 px-6"
          >
            <div className="max-w-xl mx-auto bg-[#FDFBF7] border border-stone-200 rounded-3xl p-6 md:p-8 shadow-warm">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500/10" />
                <h3 className="font-serif font-bold text-xl text-stone-900">Formulário do Seu Pedido</h3>
              </div>
              <p className="text-xs text-stone-500 mb-6 leading-relaxed">
                Preencha os dados abaixo com carinho. Ao clicar no botão, você será direcionado para o nosso WhatsApp para finalizar o seu pedido e agilizar a criação da sua música profissional de verdade!
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  contactWhatsApp();
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase mb-1.5 font-mono">
                      Nome do Homenageado
                    </label>
                    <input
                      type="text"
                      required
                      value={config.recipientName}
                      onChange={(e) => setConfig({ ...config, recipientName: e.target.value })}
                      placeholder="Ex: Mãe Maria, Juliana, Lucas..."
                      className="w-full bg-white border border-stone-200 rounded-lg p-2.5 text-xs text-stone-700 focus:outline-none focus:border-rose-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase mb-1.5 font-mono">
                      Grau de Parentesco / Relação
                    </label>
                    <select
                      value={config.relationship}
                      onChange={(e) => setConfig({ ...config, relationship: e.target.value })}
                      className="w-full bg-white border border-stone-200 rounded-lg p-2.5 text-xs text-stone-700 focus:outline-none focus:border-rose-400"
                    >
                      <option value="Mãe">Mãe / Madrasta</option>
                      <option value="Pai">Pai / Padrasto</option>
                      <option value="Esposa / Esposo">Esposa ou Esposo</option>
                      <option value="Namorada / Namorado">Namorada ou Namorado</option>
                      <option value="Filha / Filho">Filha ou Filho</option>
                      <option value="Irmã / Irmão">Irmã ou Irmão</option>
                      <option value="Avó / Avô">Avó ou Avô</option>
                      <option value="Melhor Amiga / Amigo">Melhor Amiga ou Amigo</option>
                      <option value="Outro grau de parentesco">Outro parentesco</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1.5 font-mono">
                    Ritmo/Estilo Musical Preferido
                  </label>
                  <select
                    value={config.genre}
                    onChange={(e) => setConfig({ ...config, genre: e.target.value })}
                    className="w-full bg-white border border-stone-200 rounded-lg p-2.5 text-xs text-stone-700 focus:outline-none focus:border-rose-400"
                  >
                    <option value="Acústico Violão & Voz (Suave)">Acústico Violão & Voz (Suave)</option>
                    <option value="Sertanejo Romântico">Sertanejo Romântico</option>
                    <option value="Sertanejo Universitário / Modão">Sertanejo Universitário / Modão</option>
                    <option value="MPB Tradicional e Doce">MPB Tradicional e Doce</option>
                    <option value="Pop Romântico Moderno">Pop Romântico Moderno</option>
                    <option value="Rock Acústico / Voz e Violão Elétrico">Rock Acústico / Voz e Violão Elétrico</option>
                    <option value="Gospel / Religioso">Gospel / Religioso</option>
                    <option value="Samba ou Pagode Acústico">Samba ou Pagode Acústico</option>
                    <option value="Samba ou Pagode Animado">Samba ou Pagode Animado</option>
                    <option value="Brega / Arrocha Romântico">Brega / Arrocha Romântico</option>
                    <option value="Rap / Hip-Hop Poético">Rap / Hip-Hop Poético</option>
                    <option value="Infantil / Cantiga de Ninar">Infantil / Cantiga de Ninar</option>
                    <option value="Forró / Baião Tradicional">Forró / Baião Tradicional</option>
                    <option value="Outro Ritmo Especial">Outro Ritmo Personalizado</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1.5 font-mono">
                    Explicação dos Detalhes, Lembranças e Histórias
                  </label>
                  <textarea
                    required
                    value={config.keyDetails}
                    onChange={(e) => setConfig({ ...config, keyDetails: e.target.value })}
                    rows={4}
                    placeholder="Conte um pouco da história, apelidos internos carinhosos, momentos especiais divididos, ou uma memória marcante que gostaria muito de colocar na letra da música de vocês..."
                    className="w-full bg-white border border-stone-200 rounded-lg p-3 text-xs text-stone-700 focus:outline-none focus:border-rose-400 leading-relaxed"
                  />
                  <p className="text-[10px] text-stone-400 mt-1">
                    Fique tranquilo! Você também poderá ajustar todos os mínimos detalhes diretamente conosco em nossa conversa no WhatsApp.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-serif font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5 fill-white text-emerald-650" />
                    <span>Enviar Pedido Direto no WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* 4. CARD DE OFERTA / RODAPÉ INTEGRADO */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center space-y-12">
        <div id="oferta" className="bg-[#FAF6F0] border-2 border-stone-200/80 rounded-3xl p-8 md:p-12 shadow-warm space-y-6 max-w-2xl mx-auto">
          <span className="text-[10px] font-mono tracking-widest text-rose-600 font-bold uppercase bg-rose-50 py-1.5 px-4 rounded-full">
            🎁 PREÇO FIXO IRRESISTÍVEL
          </span>

          <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 leading-tight">
            Sua Canção Personalizada por Apenas
          </h3>

          {/* Pricing showcase */}
          <div className="space-y-2">
            <span className="text-xl md:text-2xl font-serif font-medium text-stone-400 line-through">R$ 120,00</span>
            <div className="text-rose-600 text-5xl md:text-6xl font-serif font-black tracking-tight">
              R$ 29,90 <span className="text-stone-500 font-sans text-xs font-light tracking-normal">Único</span>
            </div>
            <p className="text-xs text-stone-500 italic max-w-xs mx-auto">
              Sem assinaturas mensais ou taxas. Você paga uma única vez e garante uma surpresa que dura para sempre.
            </p>
          </div>

          {/* Three bullet points */}
          <div className="border-t border-stone-200 pt-6 max-w-sm mx-auto space-y-3 font-sans text-xs text-left text-stone-650">
            <div className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3px]" />
              <span>Letra completa com nomes, apelidos e detalhes reais.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3px]" />
              <span>Você escolhe o ritmo do presenteado (Sertanejo, MPB, Pop...).</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3px]" />
              <span>Entrega do arquivo MP3 HD direto no seu WhatsApp.</span>
            </div>
          </div>

          {/* Encomendar final purchase hook */}
          <div className="pt-2">
            <button
              onClick={scrollToConfigurator}
              className="w-full max-w-xs mx-auto py-4.5 bg-amber-400 hover:bg-amber-500 text-stone-900 font-bold text-sm tracking-wide rounded-full shadow-warm flex items-center justify-center gap-2.5 hover:scale-[1.01] transition-all cursor-pointer"
            >
              <span>Encomendar Minha Música</span>
            </button>
            <p className="text-[10px] text-stone-400 text-center mt-2.5 font-mono">
              🔒 Compra segura via chave PIX autorizada
            </p>
          </div>
        </div>

        {/* Dynamic Compact Accordion FAQs */}
        <div id="perguntas-frequentes" className="max-w-xl mx-auto space-y-3 pt-6 text-left">
          <h4 className="font-serif font-bold text-lg text-stone-900 text-center mb-6">Ficou com alguma dúvida?</h4>
          
          {[
            {
              q: 'Preciso entender de composição musical?',
              a: 'De jeito nenhum! Você só precisa nos contar a ideia ou nomes básicos na tela de rascunho anterior. Deixe toda a melodia e cantoria de estúdio profissional com nossos modelos altamente carinhosos.'
            },
            {
              q: 'Como vou receber minha música?',
              a: 'A música personalizada é enviada pronta diretamente ao seu celular via WhatsApp em formato MP3 HD de alta definição, perfeitamente compatível com stories do Instagram, com aparelhos de som de casamento ou fones de ouvido.'
            },
            {
              q: 'E se eu quiser alterar o ritmo?',
              a: 'Sem problemas. No momento em que você fecha seu rascunho conosco pelo WhatsApp, você pode escolher se quer um Sertanejo tradicional, Pop Romântico moderno, MPB Acústico ou Cantiga carinhosa. Além disso, a pessoa pode solicitar até 3 alterações na música para garantir que fique exatamente como desejado.'
            }
          ].map((item, idx) => {
            const isOpen = faqOpenIdx === idx;
            return (
              <div key={idx} className="bg-white border border-stone-200 rounded-xl overflow-hidden transition-all shadow-sm">
                <button
                  type="button"
                  onClick={() => setFaqOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left p-4 flex items-center justify-between text-xs sm:text-sm font-serif font-bold text-stone-800 hover:text-stone-950 transition-colors"
                >
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-rose-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="p-4 bg-[#FDFBF7] border-t border-stone-150 text-xs text-stone-600 leading-relaxed font-normal">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 bg-white py-12 text-center text-[11px] font-mono text-stone-400 space-y-4">
        <div className="max-w-4xl mx-auto px-6 space-y-3">
          <div className="flex items-center justify-center gap-1.5 font-serif font-bold text-xs text-stone-800">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/10" />
            <span>Recordasom</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed text-[10px]">
            As melodias, timbres instrumentais e letras iniciais são auxiliadas por tecnologias de Inteligência Artificial de alta emoção para entregar presentes que trazem lágrimas sinceras ao coração.
          </p>
          <div className="pt-3 border-t border-stone-100 max-w-xs mx-auto text-[10px] text-stone-400 uppercase tracking-widest">
            <span>© 2026 Recordasom. Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
