import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { TRAJECTORY } from '@/data/portfolio';

type FilterType = 'Tudo' | 'Experiência' | 'Formação';

const TABS: FilterType[] = ['Tudo', 'Experiência', 'Formação'];

export default function Trajectory() {
  const [activeTab, setActiveTab] = useState<FilterType>('Tudo');
  const [expandedId, setExpandedId] = useState<string | null>(TRAJECTORY[0].id);

  const filteredItems =
    activeTab === 'Tudo'
      ? TRAJECTORY
      : TRAJECTORY.filter((item) => item.type === activeTab);

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="trajetoria"
      className="py-20 sm:py-28 border-b border-[#E5DFD7] scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#E5DFD7]"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#9E2A47] mb-3">
              <span>01</span>
              <span className="h-[1px] w-6 bg-[#9E2A47]" />
              <span>Trajetória</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.03] tracking-tight text-[#161413]">
              Experiência prática &amp;{' '}
              <span className="italic text-[#9E2A47]">formação técnica</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Filtrar trajetória"
              className="inline-flex p-1 bg-[#F3EFE9] border border-[#E5DFD7]"
            >
              {TABS.map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTab(tab);
                      const firstMatch =
                        tab === 'Tudo'
                          ? TRAJECTORY[0]
                          : TRAJECTORY.find((i) => i.type === tab);
                      if (firstMatch) setExpandedId(firstMatch.id);
                    }}
                    className={`relative px-3.5 sm:px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[#FBF9F6]'
                        : 'text-[#57514C] hover:text-[#161413]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="trajectory-tab-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-[#161413] -z-0"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Interactive Timeline Accordion */}
        <div className="mt-2 divide-y divide-[#E5DFD7]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isOpen = expandedId === item.id;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-7 sm:py-8 text-left grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start cursor-pointer"
                  >
                    {/* Period & Type */}
                    <div className="md:col-span-3 flex md:flex-col justify-between md:justify-start gap-2">
                      <span className="font-mono text-xs text-[#9E2A47] tracking-wide">
                        {item.period}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#837B73]">
                        {item.index} · {item.type}
                      </span>
                    </div>

                    {/* Role & Organization */}
                    <div className="md:col-span-8">
                      <h3 className="font-serif text-2xl sm:text-[1.85rem] leading-tight text-[#161413] group-hover:text-[#9E2A47] transition-colors">
                        {item.role}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base font-medium text-[#57514C]">
                        {item.organization}
                      </p>
                      <p className="mt-2.5 text-sm text-[#57514C] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    {/* Expand Indicator */}
                    <div className="md:col-span-1 flex md:justify-end items-center pt-1">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 border transition-colors ${
                          isOpen
                            ? 'bg-[#9E2A47] border-[#9E2A47] text-[#FBF9F6]'
                            : 'bg-[#FBF9F6] border-[#E5DFD7] text-[#161413] group-hover:border-[#9E2A47]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.22 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 md:pl-[25%] md:pr-[8.33%]">
                          <div className="p-5 sm:p-6 bg-[#F3EFE9]/70 border border-[#E5DFD7]">
                            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#837B73] mb-3">
                              Atividades &amp; Foco — {item.location}
                            </div>
                            <ul className="space-y-2.5 text-sm text-[#161413] leading-relaxed">
                              {item.details.map((detail, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <span className="mt-2 h-1.5 w-1.5 bg-[#9E2A47] shrink-0" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-5 pt-4 border-t border-[#E5DFD7] flex flex-wrap gap-2">
                              {item.focusTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-1 bg-[#FBF9F6] border border-[#E5DFD7] font-mono text-[11px] text-[#57514C]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
