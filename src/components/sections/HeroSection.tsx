import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/animations/ScrollReveal';

// ─── constants ───────────────────────────────────────────────────────────────

const TYPING_FULL_TEXT = 'Hola, soy Ronald Trejo';
const TYPING_SPEED_MS = 65;
const CURSOR_BLINK_MS = 530;

const bio = [
  'Soy un desarrollador full-stack enfocado en la construcción de aplicaciones end-to-end con Laravel, React, Vue y TypeScript. Cuento con experiencia práctica desarrollando módulos completos desde el modelo de datos y APIs REST hasta la UI final, aplicando patrones como Service Layer, Form Requests y Route Model Binding.',
  'Mi perfil se complementa con manejo de MySQL, contenedores Docker y flujo Gitflow con code review.',
  'Actualmente me desempeño como practicante full-stack en el Ministerio del Medio Ambiente, construyendo módulos del Sistema de Compensación de Emisiones bajo metodología Scrum.',
];

const techTags = ['React', 'Laravel', 'Vue', 'TypeScript', 'Docker', 'MySQL', 'React Native', 'FastAPI'];

const stats: { value: string; label: string }[] = [
  { value: '5', label: 'proyectos' },
  { value: '8', label: 'tecnologías' },
  { value: '1', label: 'año de exp.' },
];

// ─── component ───────────────────────────────────────────────────────────────

export default function HeroSection() {
  const [displayText, setDisplayText] = useState('');
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    if (displayText.length >= TYPING_FULL_TEXT.length) return;
    const t = setTimeout(
      () => setDisplayText(TYPING_FULL_TEXT.slice(0, displayText.length + 1)),
      TYPING_SPEED_MS
    );
    return () => clearTimeout(t);
  }, [displayText]);

  useEffect(() => {
    const id = setInterval(() => setCursorOn((v) => !v), CURSOR_BLINK_MS);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-start overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(124,58,237,0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* ── Content ──────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 w-full pt-6 pb-16 flex flex-col items-center text-center gap-6">

        {/* Tagline */}
        <ScrollReveal direction="up" delay={0}>
          <span className="font-mono text-violet-600 dark:text-violet-400 text-sm font-medium tracking-widest select-none">
            // desarrollador full-stack
          </span>
        </ScrollReveal>

        {/* Heading */}
        <ScrollReveal direction="up" delay={0.12}>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.6rem] font-bold leading-tight text-zinc-900 dark:text-[#f0f0f0] tracking-tight">
            {displayText}
            <span
              className="inline-block ml-0.5 text-violet-600 dark:text-violet-400"
              style={{ opacity: cursorOn ? 1 : 0, transition: 'opacity 0.08s' }}
              aria-hidden="true"
            >
              _
            </span>
          </h1>
        </ScrollReveal>

        {/* Foto centrada */}
        <ScrollReveal direction="up" delay={0.25}>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-40 h-40"
          >
            {/* Anillo gradiente giratorio */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full"
              style={{ background: 'conic-gradient(from 0deg, #7c3aed, #a78bfa, #c4b5fd, #7c3aed)' }}
            />
            {/* Foto */}
            <div className="absolute inset-[3px] rounded-full overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}mifoto.webp`}
                alt="Ronald Trejo"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
            {/* Punto disponible */}
            <span
              className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0f0a1e]"
              aria-label="Disponible para proyectos"
            />
          </motion.div>
        </ScrollReveal>

        {/* Disponible label */}
        <ScrollReveal direction="up" delay={0.32}>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <span className="text-xs text-zinc-400 dark:text-[#606070]">Disponible para proyectos</span>
          </div>
        </ScrollReveal>

        {/* Bio */}
        <div className="flex flex-col gap-3 max-w-2xl">
          {bio.map((paragraph, i) => (
            <ScrollReveal key={i} direction="up" delay={0.38 + i * 0.08}>
              <p className="text-zinc-500 dark:text-[#a0a0b0] text-[1rem] leading-relaxed">
                {paragraph}
              </p>
            </ScrollReveal>
          ))}
        </div>

        {/* Tech tags */}
        <ScrollReveal direction="up" delay={0.55}>
          <div className="flex flex-col gap-2 items-center">
            <span className="font-mono text-zinc-400 dark:text-[#606070] text-[11px] uppercase tracking-widest">
              // stack principal
            </span>
            <div className="flex flex-wrap gap-2 justify-center">
              {techTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20 border border-violet-200/80 dark:border-violet-800/50 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* CTA buttons */}
        <ScrollReveal direction="up" delay={0.68}>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => scrollTo('proyectos')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 dark:bg-violet-500 text-white text-sm font-semibold rounded-lg hover:bg-violet-700 dark:hover:bg-violet-600 hover:-translate-y-px transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-600 focus-visible:outline-offset-2"
            >
              Ver proyectos
              <ArrowRight size={15} aria-hidden="true" />
            </button>

            <button
              onClick={() => scrollTo('contacto')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-zinc-800 dark:text-[#f0f0f0] text-sm font-semibold rounded-lg border-2 border-zinc-300 dark:border-[#2a2040] hover:border-violet-600 dark:hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-600 focus-visible:outline-offset-2"
            >
              Contactar
            </button>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal direction="up" delay={0.8}>
          <div className="flex gap-8 sm:gap-14 pt-2 border-t border-zinc-100 dark:border-[#2a2040]">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center gap-0.5 pt-4">
                <span className="font-heading text-2xl font-bold text-violet-600 dark:text-violet-400 leading-none">
                  {value}
                </span>
                <span className="text-xs text-zinc-400 dark:text-[#606070] uppercase tracking-wider leading-none mt-1">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
