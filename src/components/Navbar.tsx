import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Stack' },
  { id: 'contato', label: 'Contato' },
] as const;

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);

      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Discreet top reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#9E2A47] origin-left z-50 pointer-events-none"
        aria-hidden="true"
      />

      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Navegação principal"
          className={`mx-auto max-w-5xl pointer-events-auto flex items-center justify-between px-3 sm:px-5 py-2.5 transition-all duration-300 border ${
            isScrolled
              ? 'bg-[#FBF9F6]/95 border-[#E5DFD7] shadow-[0_8px_30px_rgba(22,20,19,0.06)]'
              : 'bg-[#FBF9F6]/80 border-[#E5DFD7]/70'
          }`}
        >
          <button
            type="button"
            onClick={() => scrollTo('inicio')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E2A47] font-medium">
              ABM
            </span>
            <span className="hidden sm:inline-block h-3 w-[1px] bg-[#E5DFD7]" />
            <span className="hidden sm:inline-block text-xs font-medium tracking-tight text-[#161413] group-hover:text-[#9E2A47] transition-colors">
              Ana Beatriz Marques
            </span>
          </button>

          <ul className="flex items-center gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`relative px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#161413]'
                        : 'text-[#57514C] hover:text-[#161413]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-[#F3EFE9] border border-[#E5DFD7] -z-10"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute bottom-0 left-2.5 right-2.5 h-[1.5px] bg-[#9E2A47]"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </header>
    </>
  );
}
