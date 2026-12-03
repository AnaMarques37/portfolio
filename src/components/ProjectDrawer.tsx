import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';
import MagneticButton from './MagneticButton';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161413]/45"
          />

          {/* Side Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 w-full max-w-xl bg-[#FBF9F6] border-l border-[#E5DFD7] h-full overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Drawer Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-5 bg-[#FBF9F6]/95 border-b border-[#E5DFD7]">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#9E2A47]">
                  <span>Projeto {project.index}</span>
                  <span className="text-[#E5DFD7]">/</span>
                  <span className="text-[#57514C]">{project.tagLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar detalhes do projeto"
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#E5DFD7] text-[#161413] hover:border-[#9E2A47] hover:text-[#9E2A47] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <h3
                    id="project-drawer-title"
                    className="font-serif text-3xl sm:text-4xl leading-[1.08] text-[#161413] break-words"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#57514C]">
                    {project.subtitle}
                  </p>
                </div>

                <div className="p-5 bg-[#F3EFE9] border border-[#E5DFD7]">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E2A47] mb-2.5">
                    Problema resolvido
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[#161413]">
                    {project.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73] mb-3.5">
                    Arquitetura &amp; Implementação
                  </h4>
                  <ul className="space-y-3">
                    {project.architecture.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#57514C]"
                      >
                        <span className="font-mono text-[11px] text-[#9E2A47] mt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73] mb-3">
                    Tecnologias utilizadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-[#FBF9F6] border border-[#E5DFD7] font-mono text-xs text-[#161413]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="px-6 sm:px-8 py-5 border-t border-[#E5DFD7] bg-[#F3EFE9]/60 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-[#837B73]">
                Código-fonte disponível no GitHub
              </span>

              <MagneticButton
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#161413] text-[#FBF9F6] text-xs sm:text-sm font-medium hover:bg-[#9E2A47] transition-colors"
              >
                <span>Abrir repositório</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
