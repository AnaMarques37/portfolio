import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/portfolio';

type FilterCategory = 'Todos' | ProjectCategory;

const CATEGORIES: FilterCategory[] = [
  'Todos',
  'IA & Dados',
  'Full Stack',
  'Front-end',
];

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(y, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={{ y: -4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      className="group relative bg-[#FBF9F6] border border-[#E5DFD7] hover:border-[#9E2A47] transition-colors p-6 sm:p-8 flex flex-col justify-between cursor-pointer shadow-[0_2px_12px_rgba(22,20,19,0.02)] hover:shadow-[0_18px_40px_rgba(22,20,19,0.07)]"
    >
      <div>
        {/* Card Top Meta */}
        <div className="flex items-center justify-between pb-5 border-b border-[#E5DFD7]">
          <span className="font-mono text-xs text-[#9E2A47] tracking-wider">
            {project.index}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57514C] px-2.5 py-1 bg-[#F3EFE9] border border-[#E5DFD7]">
            {project.tagLabel}
          </span>
        </div>

        {/* Title & Summary */}
        <div className="mt-6">
          <h3 className="font-serif text-2xl sm:text-[2rem] leading-[1.1] text-[#161413] group-hover:text-[#9E2A47] transition-colors break-words">
            {project.title}
          </h3>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#837B73]">
            {project.subtitle}
          </p>
          <p className="mt-4 text-sm sm:text-[15px] leading-[1.68] text-[#57514C]">
            {project.summary}
          </p>
        </div>
      </div>

      {/* Stack + Reveal Button */}
      <div className="mt-8 pt-5 border-t border-[#E5DFD7]">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 bg-[#FBF9F6] border border-[#E5DFD7] font-mono text-[11px] text-[#57514C]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <motion.span
            initial={false}
            animate={{
              x: isHovered ? 0 : -4,
              opacity: isHovered ? 1 : 0.72,
            }}
            transition={{ duration: 0.22 }}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#9E2A47] font-medium"
          >
            <span>Ver detalhes</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.span>

          <span className="font-mono text-[11px] text-[#837B73]">
            GitHub ↗
          </span>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Todos');

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projetos"
      className="py-20 sm:py-28 border-b border-[#E5DFD7] scroll-mt-20 bg-[#F3EFE9]/35"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#E5DFD7]"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#9E2A47] mb-3">
              <span>02</span>
              <span className="h-[1px] w-6 bg-[#9E2A47]" />
              <span>Projetos</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.03] tracking-tight text-[#161413]">
              Seleção de{' '}
              <span className="italic text-[#9E2A47]">implementações</span>
            </h2>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Filtrar projetos por categoria"
              className="inline-flex flex-wrap gap-1 p-1 bg-[#FBF9F6] border border-[#E5DFD7]"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3 sm:px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[#FBF9F6]'
                        : 'text-[#57514C] hover:text-[#161413]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-[#9E2A47]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
