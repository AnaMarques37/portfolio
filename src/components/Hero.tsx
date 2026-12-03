import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import MagneticButton from './MagneticButton';

const HEADLINE_WORDS = [
  { text: 'Desenvolvedora', italic: false },
  { text: 'Full', italic: false },
  { text: 'Stack', italic: false },
  { text: 'Júnior', italic: true },
  { text: '&', italic: false },
  { text: 'Residente', italic: false },
  { text: 'em', italic: false },
  { text: 'Inteligência', italic: true },
  { text: 'Artificial.', italic: true },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [badgeExpanded, setBadgeExpanded] = useState(false);

  // Subtle mouse-driven parallax for the editorial index card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const cardX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const cardY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const gridX = useTransform(smoothX, [-0.5, 0.5], [6, -6]);
  const gridY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.contacts.email}`;
    }
  };

  const scrollToProjects = () => {
    document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 border-b border-[#E5DFD7] overflow-hidden"
    >
      {/* Subtle parallax architectural grid layer */}
      <motion.div
        style={{ x: gridX, y: gridY }}
        className="absolute inset-0 editorial-grid-bg opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top metadata row & Interactive availability badge */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5DFD7]">
          <motion.button
            type="button"
            onClick={() => setBadgeExpanded((prev) => !prev)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FBF9F6] border border-[#E5DFD7] hover:border-[#9E2A47] transition-colors text-left cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9E2A47] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9E2A47]" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-wide text-[#161413]">
              {PROFILE.availabilityBadge}
            </span>
          </motion.button>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73]">
            <span>Portfólio</span>
            <span className="text-[#E5DFD7]">/</span>
            <span>00</span>
          </div>
        </div>

        <AnimatePresence>
          {badgeExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -4 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-3 inline-flex flex-wrap items-center gap-3 px-4 py-2.5 bg-[#F3EFE9] border border-[#E5DFD7] text-xs text-[#57514C]">
                <MapPin className="w-3.5 h-3.5 text-[#9E2A47]" />
                <span>
                  Baseada em <strong className="text-[#161413] font-medium">{PROFILE.location}</strong> — aberta a posições Full Stack Júnior, IA Aplicada e projetos colaborativos.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Name + Kinetic Headline + Summary + Actions */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#9E2A47] mb-5"
            >
              {PROFILE.name}
            </motion.p>

            <h1 className="font-serif text-[2.85rem] sm:text-[4.25rem] lg:text-[5rem] leading-[0.98] tracking-[-0.02em] text-[#161413]">
              {HEADLINE_WORDS.map((word, idx) => (
                <span
                  key={`${word.text}-${idx}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.22em] pb-[0.06em]"
                >
                  <motion.span
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      word.italic ? 'italic text-[#9E2A47]' : ''
                    }`}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-2xl text-base sm:text-[17px] leading-[1.7] text-[#57514C]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Action Bar with Magnetic Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#161413] text-[#FBF9F6] text-sm font-medium hover:bg-[#9E2A47] transition-colors cursor-pointer"
              >
                <span>Explorar projetos</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={handleCopyEmail}
                ariaLabel="Copiar endereço de e-mail"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#FBF9F6] border border-[#161413] text-[#161413] text-sm font-medium hover:border-[#9E2A47] hover:text-[#9E2A47] transition-colors cursor-pointer min-w-[196px] justify-center"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-2 text-[#9E2A47]"
                    >
                      <Check className="w-4 h-4" />
                      <span>Copiado!</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copiar e-mail</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </MagneticButton>

              <div className="flex items-center gap-4 ml-1 sm:ml-3">
                <a
                  href={PROFILE.contacts.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#57514C] hover:text-[#9E2A47] transition-colors border-b border-transparent hover:border-[#9E2A47] pb-0.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.contacts.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#57514C] hover:text-[#9E2A47] transition-colors border-b border-transparent hover:border-[#9E2A47] pb-0.5"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: Parallax Editorial Dossier Card */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: cardX, y: cardY }}
            className="lg:col-span-4 bg-[#FBF9F6] border border-[#E5DFD7] p-6 shadow-[0_12px_40px_rgba(22,20,19,0.04)]"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E5DFD7]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73]">
                Ficha Técnica
              </span>
              <span className="font-mono text-[11px] text-[#9E2A47]">
                DF · BR
              </span>
            </div>

            <dl className="divide-y divide-[#E5DFD7] text-sm">
              <div className="py-3.5 flex flex-col gap-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#837B73]">
                  Atuação Atual
                </dt>
                <dd className="font-medium text-[#161413]">
                  Residente em IA — ELDORADO / UnB
                </dd>
              </div>

              <div className="py-3.5 flex flex-col gap-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#837B73]">
                  Docência
                </dt>
                <dd className="font-medium text-[#161413]">
                  Instrutora de TI — Programadores de Futuro
                </dd>
              </div>

              <div className="py-3.5 flex flex-col gap-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#837B73]">
                  Formação
                </dt>
                <dd className="font-medium text-[#161413]">
                  ADS — Universidade Católica de Brasília
                </dd>
              </div>

              <div className="pt-3.5 flex flex-col gap-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#837B73]">
                  Contato Direto
                </dt>
                <dd className="font-mono text-xs text-[#57514C] break-all">
                  {PROFILE.contacts.email}
                </dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
