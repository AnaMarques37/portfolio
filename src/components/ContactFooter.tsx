import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import MagneticButton from './MagneticButton';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.contacts.email}`;
    }
  };

  return (
    <footer id="contato" className="py-20 sm:py-28 scroll-mt-20 bg-[#FBF9F6]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-16 border-b border-[#E5DFD7]"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#9E2A47] mb-3">
              <span>04</span>
              <span className="h-[1px] w-6 bg-[#9E2A47]" />
              <span>Contato</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.02] tracking-tight text-[#161413]">
              Vamos conversar sobre{' '}
              <span className="italic text-[#9E2A47]">
                software &amp; IA aplicada
              </span>
              .
            </h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#57514C]">
              Disponível para oportunidades como Desenvolvedora Full Stack
              Júnior, projetos em Inteligência Artificial e colaborações
              técnicas em Brasília ou remoto.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={handleCopyEmail}
                ariaLabel="Copiar endereço de e-mail"
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#161413] text-[#FBF9F6] text-sm font-medium hover:bg-[#9E2A47] transition-colors cursor-pointer min-w-[230px] justify-center"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied-footer"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Copiado!</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy-footer"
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

              <a
                href={`mailto:${PROFILE.contacts.email}`}
                className="inline-flex items-center gap-2 px-5 py-4 border border-[#E5DFD7] text-sm text-[#161413] hover:border-[#9E2A47] hover:text-[#9E2A47] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="font-mono text-xs">{PROFILE.contacts.email}</span>
              </a>
            </div>
          </div>

          {/* Direct Links Column */}
          <div className="lg:col-span-5 bg-[#F3EFE9]/70 border border-[#E5DFD7] divide-y divide-[#E5DFD7]">
            <a
              href={PROFILE.contacts.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-5 sm:p-6 group hover:bg-[#FBF9F6] transition-colors"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73] block">
                  Rede Profissional
                </span>
                <span className="font-serif text-2xl text-[#161413] group-hover:text-[#9E2A47] transition-colors">
                  LinkedIn
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#57514C] group-hover:text-[#9E2A47] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <a
              href={PROFILE.contacts.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-5 sm:p-6 group hover:bg-[#FBF9F6] transition-colors"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73] block">
                  Repositórios
                </span>
                <span className="font-serif text-2xl text-[#161413] group-hover:text-[#9E2A47] transition-colors">
                  GitHub — @AnaMarques37
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#57514C] group-hover:text-[#9E2A47] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <div className="p-5 sm:p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73] block">
                Localização
              </span>
              <span className="font-serif text-2xl text-[#161413]">
                {PROFILE.location}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#837B73]">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Brasília, DF — Desenvolvido em React, Tailwind CSS &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
}
