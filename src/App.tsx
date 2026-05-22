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
  url: string;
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
    title: 'Revelação de Amor (O Mistério Revelado)',
    subtitle: 'Acústico Fofo e Emocionante',
    genre: 'Chá Revelação',
    duration: '2:30',
    url: '/track-1.mp3',
    lyrics: [
      '[Início]',
      'Hoje o céu sorri mais forte',
      'Tem amor no coração',
      'Um presente está chegando',
      'Pra mudar nossa canção',
      '',
      '[Verso]',
      'Cada sonho, cada espera',
      'Vira luz e emoção',
      'Um pequeno milagre cresce',
      'Trazendo vida e união',
      '',
      '[Refrão]',
      'Quem será esse anjinho lindo?',
      'Só o tempo vai mostrar',
      'Mas já é muito amado',
      'Antes mesmo de chegar',
      '',
      '[Ponte]',
      'O coração bate acelerado',
      'Chegou a hora de saber',
      'Nos braços dessa família',
      'Um grande amor vai nascer',
      '',
      '[Final]',
      'Helena, esperamos por você',
      'Com carinho e muito amor',
      'Sua chegada é alegria',
      'Nosso mais lindo presente do Senhor.'
    ]
  },
  {
    id: 'track-2',
    title: 'Minha Rainha (Homenagem de Mãe)',
    subtitle: 'Acústico Violão & Voz (Estilo MPB)',
    genre: 'Acústico MPB',
    duration: '2:40',
    url: '/track-2.mp3',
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
    id: 'track-3',
    title: 'Eterno Par (História de Casal)',
    subtitle: 'Sertanejo Romântico Acústico',
    genre: 'Sertanejo',
    duration: '3:05',
    url: '/track-3.mp3',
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
    id: 'track-4',
    title: 'Caminho de Luz (Bênção Especial)',
    subtitle: 'Gospel Acústico e Orquestrado',
    genre: 'Bênçãos',
    duration: '3:00',
    url: '/track-4.mp3',
    lyrics: [
      '[Estrofe 1]',
      'Rafaela, Deus te abençoe',
      'E ilumine o teu caminhar',
      'Que a paz esteja contigo',
      'Em todo tempo e lugar',
      '',
      '[Refrão]',
      'O Senhor é tua força e abrigo',
      'Te sustenta com amor sem fim',
      'Toda bênção do céu repousa',
      'Sobre tua vida, Rafaela, enfim',
      '',
      '[Estrofe 2]',
      'Que teus dias floresçam em graça',
      'E teu coração viva em luz',
      'Com esperança renovada',
      'Nos caminhos de Jesus'
    ]
  }
];

export default function App() {
  // Audio Player State
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeTrack = DEMO_TRACKS[currentTrackIndex];

  const parseDurationToSeconds = (durStr: string): number => {
    const parts = durStr.split(':');
    if (parts.length === 2) {
      return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }
    return 160;
  };

  // Sync state with HTML5 Audio events and track swaps
  useEffect(() => {
    // Lazy setup of the single persistent Audio element
    if (!audioRef.current) {
      audioRef.current = new Audio(activeTrack.url);
    } else {
      audioRef.current.pause();
      audioRef.current.src = activeTrack.url;
      audioRef.current.load();
    }

    const audio = audioRef.current;

    // Reset positions on track swap
    setProgress(0);
    setCurrentTime(0);

    const handleTimeUpdate = () => {
      const current = Math.floor(audio.currentTime);
      const total = audio.duration || parseDurationToSeconds(activeTrack.duration);
      setCurrentTime(current);
      setProgress((audio.currentTime / total) * 100);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    const handleLoadedMetadata = () => {
      const current = Math.floor(audio.currentTime);
      const total = audio.duration || parseDurationToSeconds(activeTrack.duration);
      setProgress((audio.currentTime / total) * 100);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.pause();
    };
  }, [currentTrackIndex]);

  // Sync Pause/Play triggers on click
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.log('Playback prevented or file not uploaded yet:', err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Step-by-step Interactive Song Draft Generator
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [faqOpenIdx, setFaqOpenIdx] = useState<number | null>(null);

  const [config, setConfig] = useState<CustomSongConfig>({
    genre: 'Acústico Violão & Voz (Suave)',
    recipientName: '',
    relationship: 'Mãe',
    keyDetails: '',
    mood: 'Emocionante e Doce'
  });

  // Smooth scroll
  const configuratorRef = useRef<HTMLDivElement | null>(null);

  const scrollToConfigurator = () => {
    setIsConfiguring(true);
    setTimeout(() => {
      configuratorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSelectTrack = (idx: number) => {
    setIsPlaying(false);
    setCurrentTrackIndex(idx);
    setProgress(0);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      const total = audioRef.current.duration || parseDurationToSeconds(activeTrack.duration);
      setProgress((newTime / total) * 100);
    }
  };

  const contactWhatsApp = () => {
    const text = `Olá! Quero fazer o pedido da minha música personalizada por apenas R$ 29,90!
- Nome do Homenageado: ${config.recipientName || 'Não informado'}
- Grau de Parentesco: ${config.relationship || 'Não informado'}
- Ritmo Desejado: ${config.genre || 'Não definido'}
- Detalhes da História: "${config.keyDetails || 'Não informado'}"

Gostaria de prosseguir com a criação da música!`;
    window.open(`https://api.whatsapp.com/send?phone=5519989011308&text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-body font-sans selection:bg-rose-200 selection:text-brand-title overflow-x-hidden antialiased">
      
      {/* 1. TOPO (HEADER) */}
      <header className="border-b border-stone-200/80 bg-white/95 backdrop-blur-md sticky top-0 z-40 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-600 fill-rose-650/10" />
            <span className="font-serif font-bold text-lg text-brand-title tracking-tight">
              Recordasom
            </span>
          </div>
          <button
            onClick={() => {
              const text = encodeURIComponent('Olá! Gostaria de tirar dúvidas sobre a criação da música personalizada.');
              window.open(`https://api.whatsapp.com/send?phone=5519989011308&text=${text}`, '_blank');
            }}
            className="text-xs sm:text-sm font-bold px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-brand-body rounded-full border border-stone-300 transition-all flex items-center gap-1.5 cursor-pointer touch-manipulation"
          >
            <MessageCircle className="w-4 h-4 text-emerald-800 fill-emerald-800/10" />
            <span>Falar no WhatsApp</span>
          </button>
        </div>
      </header>

      {/* 2. HERO SECTION (Dobra Principal) */}
      <section className="relative pt-12 pb-16 px-6 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Memory badge */}
        <div className="inline-flex items-center gap-1.5 px-4.5 py-1.5 bg-rose-100 border border-rose-200 rounded-full text-xs sm:text-sm font-semibold text-rose-800 tracking-wide mb-6">
          <Sparkles className="w-4 h-4 text-rose-600 animate-pulse" />
          <span>O presente mais emocionante de todos</span>
        </div>

        {/* Playfair Display elegant serif headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-bold text-brand-title tracking-tight leading-[1.20]">
          Transforme suas melhores memórias em uma{' '}
          <span className="text-rose-600 underline decoration-rose-350 italic">
            música de verdade
          </span>
          .
        </h1>

        <p className="max-w-xl mt-5 text-sm sm:text-base text-brand-body leading-relaxed font-normal">
          Diga o que você sente, escolha o ritmo favorito (<span className="font-bold text-brand-title">Sertanejo, MPB, Pop, Acústico...</span>) e nós criamos uma canção profissional de estúdio para emocionar quem você ama. Entregue direto no seu WhatsApp em até 24h.
        </p>

        {/* Fixed pricing banner */}
        <div className="mt-8 p-5 px-6 bg-brand-card-bg border-2 border-brand-gold/40 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 max-w-sm sm:max-w-md mx-auto transition-shadow shadow-sm">
          <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-brand-secondary bg-white px-3 py-1.5 rounded-full border border-stone-200">
            Valor fixo e sem taxas extras
          </span>
          <span className="text-sm font-bold line-through text-brand-muted font-mono leading-none">
            De R$ 120,00
          </span>
          <span className="text-rose-700 font-serif font-black text-xl sm:text-2xl leading-none">
            Apenas R$ 29,90 por música
          </span>
        </div>

        {/* Centralizade Action Button (Otimizado para Celular) */}
        <div className="mt-8 w-full max-w-sm flex flex-col items-center">
          <button
            onClick={scrollToConfigurator}
            className="w-full h-14 bg-brand-gold hover:bg-brand-gold-hover text-brand-title font-black text-base sm:text-lg rounded-full shadow-warm shadow-brand-gold/20 cursor-pointer flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] duration-200"
            id="btn-hero-cta"
          >
            <Heart className="w-5 h-5 fill-brand-title text-brand-title" />
            <span>CRIAR MÚSICA AGORA</span>
          </button>
          
          <p className="text-xs sm:text-sm font-bold text-brand-secondary font-sans mt-3 bg-stone-100 py-2 px-4 rounded-xl inline-block border border-stone-200">
            ⏱️ Sem complicação • Pronta em menos de 24 Horas
          </p>
        </div>
      </section>

      {/* 3. SEÇÃO DE EXEMPLOS (Grid + Audio Player) */}
      <section id="exemplos-secao" className="py-16 px-6 bg-brand-card-bg border-y border-stone-200">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-title tracking-tight">
              Quais histórias podemos cantar hoje?
            </h2>
            <p className="text-sm text-brand-secondary max-w-md mx-auto font-medium">
              Homenagens completas com passagens reais da sua vida e sentimento verdadeiro.
            </p>
          </div>

          {/* Clean 3 white cards grid optimized for high-contrast contours for old eyes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border-2 border-stone-300 shadow-warm flex flex-col items-center text-center justify-between space-y-4 shadow-warm-hover transition-all duration-300">
              <div className="space-y-2 flex flex-col items-center">
                <span className="text-xl">💖</span>
                <h3 className="font-serif font-bold text-brand-title text-base">Para o Seu Amor</h3>
                <p className="text-sm text-brand-body leading-relaxed font-normal">
                  Perfeito para aniversários de namoro, casamento ou para arrancar lágrimas sinceras de carinho recontando histórias reais de vocês.
                </p>
              </div>
              <span className="text-xs font-bold font-mono text-brand-secondary bg-stone-100/90 py-1 px-2.5 rounded inline-block">
                Arranjo Doce & Romântico
              </span>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-stone-300 shadow-warm flex flex-col items-center text-center justify-between space-y-4 shadow-warm-hover transition-all duration-300">
              <div className="space-y-2 flex flex-col items-center">
                <span className="text-xl">👩‍👦</span>
                <h3 className="font-serif font-bold text-brand-title text-base">Para a Família</h3>
                <p className="text-sm text-brand-body leading-relaxed font-normal">
                  Emocione mães, pais e avós com datas marcantes, nomes reais e apelidos carinhosos em formato de uma melodia tocante.
                </p>
              </div>
              <span className="text-xs font-bold font-mono text-brand-secondary bg-stone-100/90 py-1 px-2.5 rounded inline-block">
                Arranjo Emocionante
              </span>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-stone-300 shadow-warm flex flex-col items-center text-center justify-between space-y-4 shadow-warm-hover transition-all duration-300">
              <div className="space-y-2 flex flex-col items-center">
                <span className="text-xl">⭐</span>
                <h3 className="font-serif font-bold text-brand-title text-base">Seu Próprio Sonho</h3>
                <p className="text-sm text-brand-body leading-relaxed font-normal">
                  Sabe aquela letra guardada na sua gaveta, ou poema que você sempre quis cantarolar? Dê uma voz de verdade a ela.
                </p>
              </div>
              <span className="text-xs font-bold font-mono text-brand-secondary bg-stone-100/90 py-1 px-2.5 rounded inline-block">
                Ritmo Personalizado
              </span>
            </div>
          </div>

          {/* Single Minimal Layout Player with double visual borders */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-stone-300 max-w-2xl mx-auto shadow-warm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold font-mono text-brand-secondary uppercase tracking-widest block mb-1">
                  Ouça um exemplo de Homenagem
                </span>
                <h4 className="font-serif font-bold text-brand-title text-lg flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                  {activeTrack.title}
                </h4>
                <p className="text-xs sm:text-sm font-bold text-brand-secondary">{activeTrack.subtitle}</p>
              </div>
            </div>

            {/* Quick waveform representation */}
            <div className="bg-brand-bg p-5 rounded-xl flex items-center justify-between gap-3 border-2 border-stone-200">
              {/* Play Pause trigger - enlarged for cozy finger tapping */}
              <button
                onClick={togglePlayPause}
                className="w-14 h-14 shrink-0 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-md shadow-rose-200 cursor-pointer transition-all hover:scale-105 active:scale-95"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white translate-x-0.5" />}
              </button>

              {/* Progress track */}
              <div className="flex-1 space-y-1.5 px-2">
                <input
                  type="range"
                  min={0}
                  max={parseDurationToSeconds(activeTrack.duration)}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full accent-rose-600 h-1.5 bg-stone-200 rounded-full cursor-pointer appearance-none focus:outline-none"
                  style={{
                    background: `linear-gradient(to right, #e11d48 0%, #e11d48 ${progress}%, #e7e5e4 ${progress}%, #e7e5e4 100%)`
                  }}
                />
                <div className="flex justify-between items-center text-xs font-bold font-mono text-brand-secondary">
                  <span>
                    {Math.floor(currentTime / 60)}:{(currentTime % 60) < 10 ? '0' : ''}{currentTime % 60}
                  </span>
                  <span>{activeTrack.duration}</span>
                </div>
              </div>

              {/* Animated waveform indicators if playing */}
              {isPlaying ? (
                <div className="flex items-end gap-1.5 h-8 w-11 shrink-0 justify-center">
                  <div className="w-1 bg-rose-600 wave-bar h-6" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1 bg-rose-600 wave-bar h-8" style={{ animationDelay: '0.3s' }}></div>
                  <div className="w-1 bg-rose-600 wave-bar h-4" style={{ animationDelay: '0.5s' }}></div>
                  <div className="w-1 bg-rose-600 wave-bar h-7" style={{ animationDelay: '0.2s' }}></div>
                </div>
              ) : (
                <div className="flex items-end gap-1.5 h-8 w-11 shrink-0 justify-center opacity-70">
                  <div className="w-1 bg-stone-400 h-3"></div>
                  <div className="w-1 bg-stone-400 h-5"></div>
                  <div className="w-1 bg-stone-400 h-2"></div>
                  <div className="w-1 bg-stone-400 h-4"></div>
                </div>
              )}
            </div>

            {/* Lyrics display inside single player - higher contrast text */}
            <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-4.5 text-center max-h-36 overflow-y-auto">
              <span className="text-xs font-bold font-mono text-brand-secondary uppercase tracking-widest block mb-1">
                Trecho da Letra Demonstração
              </span>
              {activeTrack.lyrics.filter(l => !l.startsWith('[')).map((line, idx) => (
                <p key={idx} className="text-sm font-semibold text-brand-body my-1.5 font-serif leading-relaxed italic">
                  {line || '...'}
                </p>
              ))}
            </div>

            {/* Select de genero abaixo da letra ao final do container, verticalmente */}
            <div className="pt-3 border-t border-stone-200 flex flex-col gap-2">
              <label htmlFor="player-genre-select-react" className="text-xs font-extrabold font-mono text-brand-secondary uppercase tracking-widest text-left">
                Escolha o Ritmo de Exemplo:
              </label>
              <select
                id="player-genre-select-react"
                value={currentTrackIndex}
                onChange={(e) => handleSelectTrack(Number(e.target.value))}
                className="w-full bg-stone-50 border-2 border-stone-300 text-brand-title font-serif font-bold rounded-xl p-3.5 text-sm focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 cursor-pointer transition-all"
              >
                {DEMO_TRACKS.map((t, idx) => (
                  <option key={t.id} value={idx}>
                    {t.genre} — {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

        </div>
      </section>

      {/* DETAILED DYNAMIC CREATION CONFIGURATOR (Collapsible under Hero) */}
      <AnimatePresence>
        {isConfiguring && (
          <motion.section
            ref={configuratorRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="py-14 sm:py-20 bg-white border-b border-stone-200 px-4 sm:px-6"
          >
            <div className="max-w-2xl mx-auto bg-brand-bg border-2 border-stone-300 rounded-[2rem] p-6 xs:p-8 sm:p-12 md:p-14 shadow-warm">
              <div className="flex items-center gap-3 mb-5 border-b border-stone-200/60 pb-4">
                <Heart className="w-6 h-6 text-rose-600 fill-rose-650/10" />
                <h3 className="font-serif font-black text-xl sm:text-2xl text-brand-title">Formulário do Seu Pedido</h3>
              </div>
              
              <p className="text-sm sm:text-base text-brand-body mb-8 leading-relaxed font-semibold">
                Preencha os dados abaixo com carinho. Ao clicar no botão, você será direcionado para o nosso WhatsApp para finalizar o seu pedido e agilizar a criação da sua música profissional de verdade!
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  contactWhatsApp();
                }}
                className="space-y-7 sm:space-y-9"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-5">
                  <div className="space-y-2">
                    <label className="block text-sm sm:text-base font-extrabold text-brand-title uppercase font-mono tracking-wide">
                      Nome do Homenageado
                    </label>
                    <input
                      type="text"
                      required
                      value={config.recipientName}
                      onChange={(e) => setConfig({ ...config, recipientName: e.target.value })}
                      placeholder="Ex: Mãe Maria, Juliana..."
                      className="w-full bg-white border-2 border-stone-400 focus:border-brand-gold rounded-xl p-4 text-base text-brand-title placeholder-stone-500 focus:outline-none focus:ring-4 focus:ring-brand-gold/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm sm:text-base font-extrabold text-brand-title uppercase font-mono tracking-wide">
                      Grau de Parentesco / Relação
                    </label>
                    <select
                      value={config.relationship}
                      onChange={(e) => setConfig({ ...config, relationship: e.target.value })}
                      className="w-full bg-white border-2 border-stone-400 focus:border-brand-gold rounded-xl p-4 text-base text-brand-title focus:outline-none focus:ring-4 focus:ring-brand-gold/10 cursor-pointer"
                    >
                      <option value="Mãe">Mãe / Madrasta</option>
                      <option value="Pai">Pai / Padrasto</option>
                      <option value="Esposa / Esposo">Esposa ou Esposo</option>
                      <option value="Namorada / Namorado">Namorada ou Namorado</option>
                      <option value="Filha / Filho">Filha ou Filho</option>
                      <option value="Futuro Bebê (Chá Revelação)">Filho/Filha (Futuro Bebê - Chá Revelação)</option>
                      <option value="Irmã / Irmão">Irmã ou Irmão</option>
                      <option value="Avó / Avô">Avó ou Avô</option>
                      <option value="Melhor Amiga / Amigo">Melhor Amiga ou Amigo</option>
                      <option value="Outro grau de parentesco">Outro parentesco</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm sm:text-base font-extrabold text-brand-title uppercase font-mono tracking-wide">
                    Ritmo/Estilo Musical Preferido
                  </label>
                  <select
                    value={config.genre}
                    onChange={(e) => setConfig({ ...config, genre: e.target.value })}
                    className="w-full bg-white border-2 border-stone-400 focus:border-brand-gold rounded-xl p-4 text-base text-brand-title focus:outline-none focus:ring-4 focus:ring-brand-gold/10 cursor-pointer"
                  >
                    <option value="Acústico Violão & Voz (Suave)">Acústico Violão & Voz (Suave)</option>
                    <option value="Chá Revelação / Bebê Especial">Chá Revelação / Bebê Especial</option>
                    <option value="Sertanejo Romântico">Sertanejo Romântico</option>
                    <option value="Sertanejo Universitário / Modão">Sertanejo Universitário / Modão</option>
                    <option value="MPB Tradicional e Doce">MPB Tradicional e Doce</option>
                    <option value="Pop Romântico Moderno">Pop Romântico Moderno</option>
                    <option value="Rock Acústico / Voz e Violão Elétrico">Rock Acústico / Voz e Violão Elétrico</option>
                    <option value="Gospel / Religioso">Gospel / Religioso</option>
                    <option value="Bênçãos / Religioso Especial">Bênçãos para alguém (Religioso)</option>
                    <option value="Samba ou Pagode Acústico">Samba ou Pagode Acústico</option>
                    <option value="Brega / Arrocha Romântico">Brega / Arrocha Romântico</option>
                    <option value="Rap / Hip-Hop Poético">Rap / Hip-Hop Poético</option>
                    <option value="Infantil / Cantiga de Ninar">Infantil / Cantiga de Ninar</option>
                    <option value="Forró / Baião Tradicional">Forró / Baião Tradicional</option>
                    <option value="Outro Ritmo Especial">Outro Ritmo Personalizado</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm sm:text-base font-extrabold text-brand-title uppercase font-mono tracking-wide">
                    Explicação dos Detalhes, Lembranças e Histórias
                  </label>
                  <textarea
                    required
                    value={config.keyDetails}
                    onChange={(e) => setConfig({ ...config, keyDetails: e.target.value })}
                    rows={5}
                    placeholder="Escreva brevemente o nome das pessoas, apelidos, momentos especiais ou detalhes importantes da história de vocês..."
                    className="w-full bg-white border-2 border-stone-400 focus:border-brand-gold rounded-xl p-4 text-base text-brand-title placeholder-stone-550 focus:outline-none focus:ring-4 focus:ring-brand-gold/10 leading-relaxed"
                  />
                  
                  <div className="mt-3 p-3 bg-stone-100 rounded-xl border border-stone-200 text-xs sm:text-sm font-bold text-brand-secondary flex items-start gap-2">
                    <Info className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                    <span>Fique tranquilo! Você também poderá ajustar todos os mínimos detalhes diretamente conosco em nossa conversa no WhatsApp.</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full h-16 bg-brand-emerald hover:bg-emerald-800 text-white font-sans font-black tracking-wide uppercase rounded-full text-base sm:text-lg transition-all shadow-lg flex items-center justify-center cursor-pointer active:scale-[0.98] border-2 border-emerald-950/10"
                  >
                    <span>ENVIAR PEDIDO DIRETO NO WHATSAPP</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* 4. CARD DE OFERTA / RODAPÉ INTEGRADO */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center space-y-12">
        {/* Border 4 dashed making it look incredibly distinct */}
        <div id="oferta" className="bg-white border-4 border-dashed border-brand-gold rounded-3xl p-8 md:p-12 shadow-warm space-y-6 max-w-xl mx-auto">
          <span className="text-xs font-mono font-black tracking-widest text-rose-700 bg-rose-100 py-1.5 px-4 rounded-full border border-rose-200">
            🎁 PREÇO FIXO PROMOCIONAL
          </span>

          <h3 className="text-2xl md:text-3xl font-serif font-black text-brand-title leading-tight">
            Sua Canção Personalizada por Apenas
          </h3>

          {/* Pricing showcase */}
          <div className="space-y-1">
            <span className="text-lg md:text-xl font-serif font-black text-brand-muted line-through decoration-rose-600 decoration-2">
              R$ 120,00
            </span>
            <div className="text-rose-700 text-5xl md:text-6xl font-serif font-black tracking-tight flex items-center justify-center gap-1">
              R$ 29,90 
              <span className="text-brand-secondary font-sans text-xs font-black tracking-normal uppercase bg-stone-100 px-2 py-1 rounded border border-stone-200">
                Único
              </span>
            </div>
            <p className="text-sm font-bold text-brand-body italic max-w-xs mx-auto">
              Sem assinaturas mensais ou taxas. Você paga uma única vez e garante uma surpresa que dura para sempre.
            </p>
          </div>

          {/* Bullet points benefits list with AAA contrast emerald indicators */}
          <div className="border-t border-stone-300 pt-6 max-w-sm mx-auto space-y-3 font-sans text-sm text-left text-brand-body font-bold">
            <div className="flex items-center gap-2.5">
              <Check className="w-5 h-5 text-brand-emerald shrink-0 stroke-[3px]" />
              <span>Letra cheia de nomes, apelidos e detalhes reais.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Check className="w-5 h-5 text-brand-emerald shrink-0 stroke-[3px]" />
              <span>Você escolhe o ritmo favorito do presenteado.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Check className="w-5 h-5 text-brand-emerald shrink-0 stroke-[3px]" />
              <span>Entrega do arquivo MP3 HD direto no celular.</span>
            </div>
          </div>

          {/* Centered final order direct button hook */}
          <div className="pt-3 flex flex-col items-center">
            <button
              onClick={scrollToConfigurator}
              className="w-full max-w-xs h-14 bg-brand-gold hover:bg-brand-gold-hover text-brand-title font-black text-base rounded-full shadow-warm flex items-center justify-center gap-2.5 hover:scale-[1.01] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>ENCOMENDAR MINHA MÚSICA</span>
            </button>
            <p className="text-xs text-brand-secondary text-center mt-3 font-mono font-bold">
              🔒 Compra protegida via PIX oficial Recordasom
            </p>
          </div>
        </div>

        {/* Dynamic Compact Accordion FAQs */}
        <div id="perguntas-frequentes" className="max-w-xl mx-auto space-y-3 pt-6 text-left">
          <h4 className="font-serif font-bold text-lg text-brand-title text-center mb-6">Ficou com alguma dúvida?</h4>
          
          {[
            {
              q: 'Preciso entender de composição musical?',
              a: 'De jeito nenhum! Você só precisa nos contar a ideia ou nomes básicos em nosso formulário. Deixe toda a criação, melodia e gravação profissional com nossa equipe de estúdio.'
            },
            {
              q: 'Como vou receber minha música?',
              a: 'A música personalizada é enviada perfeitamente no seu celular via WhatsApp em formato de áudio MP3 de alta definição, perfeito para ouvir ou compartilhar nas suas redes sociais.'
            },
            {
              q: 'E se eu quiser alterar o ritmo?',
              a: 'Sem problemas. No momento em que você fecha seu rascunho com a gente pelo WhatsApp, você define o ritmo (Sertanejo, MPB, Pop, Acústico, Melódico). Para garantir que fique exatamente do seu agrado, você tem direito a até 3 alterações livres na canção entregue!'
            }
          ].map((item, idx) => {
            const isOpen = faqOpenIdx === idx;
            return (
              <div key={idx} className="bg-white border-2 border-stone-300 rounded-xl overflow-hidden transition-all shadow-sm">
                <button
                  type="button"
                  onClick={() => setFaqOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left p-4 pr-3 flex items-center justify-between text-sm font-serif font-black text-brand-title hover:text-stone-900 transition-colors"
                >
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-rose-600 shrink-0 stroke-[2.5px]" /> : <ChevronDown className="w-5 h-5 text-stone-500 shrink-0 stroke-[2.5px]" />}
                </button>
                {isOpen && (
                  <div className="p-4 bg-brand-card-bg border-t-2 border-stone-250 text-sm text-brand-body leading-relaxed font-semibold">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 bg-white py-12 text-center text-xs font-mono text-brand-secondary space-y-4">
        <div className="max-w-4xl mx-auto px-6 space-y-3">
          <div className="flex items-center justify-center gap-1.5 font-serif font-bold text-sm text-brand-title">
            <Heart className="w-4 h-4 text-rose-600 fill-rose-650/10" />
            <span>Recordasom</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed text-xs">
            As melodias, timbres instrumentais e letras de apoio são criados com auxílio de inteligência artificial de alta união emocional para entregar presentes sinceros que emocionam quem você ama.
          </p>
          <div className="pt-3 border-t border-stone-100 max-w-xs mx-auto text-xs text-stone-400 font-bold uppercase tracking-widest">
            <span>© 2026 Recordasom. Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
