import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, STACK_GROUPS, type ProjectItem } from '@/data/portfolio';

interface StackProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function Stack({ onSelectProject }: StackProps) {
  const [selectedTech, setSelectedTech] = useState<string>('Python');
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const activeTechName = hoveredTech ?? selectedTech;

  const activeTechObj = STACK_GROUPS.flatMap((g) => g.technologies).find(
    (t) => t.name === activeTechName
  );

  const relatedProjects = activeTechObj
    ? PROJECTS.filter((p) => activeTechObj.relatedProjectIds.includes(p.id))
    : [];

  return (
    <section
      id="stack"
      className="py-20 sm:py-28 border-b border-[#E5DFD7] scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pb-12 border-b border-[#E5DFD7]"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#9E2A47] mb-3">
            <span>03</span>
            <span className="h-[1px] w-6 bg-[#9E2A47]" />
            <span>Stack Técnica</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h2 className="lg:col-span-7 font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.03] tracking-tight text-[#161413]">
              Ferramentas conectadas aos{' '}
              <span className="italic text-[#9E2A47]">projetos reais</span>
            </h2>
            <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#57514C] leading-relaxed">
              Passe o mouse ou selecione uma tecnologia para visualizar os
              projetos em que ela foi aplicada.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 4 Grouped Stack Areas */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {STACK_GROUPS.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-6 bg-[#FBF9F6] border border-[#E5DFD7]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#E5DFD7]">
                  <h3 className="font-serif text-2xl text-[#161413]">
                    {group.area}
                  </h3>
                  <span className="font-mono text-[11px] text-[#837B73]">
                    {group.index}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#57514C]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.technologies.map((tech) => {
                    const isActive = activeTechName === tech.name;
                    return (
                      <button
                        key={tech.name}
                        type="button"
                        onMouseEnter={() => setHoveredTech(tech.name)}
                        onMouseLeave={() => setHoveredTech(null)}
                        onClick={() => setSelectedTech(tech.name)}
                        className={`relative px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                          isActive
                            ? 'text-[#FBF9F6] border-[#9E2A47]'
                            : 'text-[#161413] bg-[#F3EFE9]/60 border-[#E5DFD7] hover:border-[#9E2A47]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-tech-chip"
                            transition={{
                              type: 'spring',
                              stiffness: 400,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-[#9E2A47]"
                          />
                        )}
                        <span className="relative z-10">{tech.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Live Connected Projects Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 bg-[#F3EFE9]/70 border border-[#E5DFD7] p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5DFD7]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73] block">
                  Projetos relacionados
                </span>
                <h3 className="font-serif text-3xl text-[#161413] mt-1">
                  {activeTechName}
                </h3>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 bg-[#FBF9F6] border border-[#E5DFD7] text-[#9E2A47]">
                {relatedProjects.length}{' '}
                {relatedProjects.length === 1 ? 'projeto' : 'projetos'}
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <AnimatePresence mode="popLayout">
                {relatedProjects.map((project) => (
                  <motion.button
                    key={`${activeTechName}-${project.id}`}
                    layout
                    type="button"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.22 }}
                    onClick={() => onSelectProject(project)}
                    className="w-full text-left p-4 bg-[#FBF9F6] border border-[#E5DFD7] hover:border-[#9E2A47] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E2A47]">
                          {project.index} · {project.tagLabel}
                        </span>
                        <h4 className="font-serif text-xl text-[#161413] group-hover:text-[#9E2A47] transition-colors mt-0.5 break-words">
                          {project.title}
                        </h4>
                        <p className="text-xs text-[#57514C] mt-1 line-clamp-2">
                          {project.summary}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#837B73] group-hover:text-[#9E2A47] shrink-0 mt-1 transition-colors" />
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
