import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Video, Globe, Award } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Calcular Presupuesto", href: "#calculadora" },
    { name: "Nosotros", href: "#nosotros" }
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505]/95 backdrop-blur-md border-b border-zinc-850 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#inicio" className="flex items-center h-10 relative group">
            <div className={`flex items-baseline space-x-1.5 transition-all duration-500 transform origin-left absolute left-0 ${scrolled ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'}`}>
              <span className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                YESK<span className="text-[#0055FF]">ARG</span>
              </span>
              <span className="font-sans text-xs md:text-sm font-medium tracking-widest text-zinc-400 uppercase">
                Studio
              </span>
            </div>
            
            <div className={`flex items-center justify-center w-9 h-9 border border-white bg-black transition-all duration-500 transform origin-left absolute left-0 ${!scrolled ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'}`}>
              <span className="font-display text-base font-extrabold tracking-tight text-white">Y</span>
              <span className="font-display text-base font-extrabold tracking-tight text-[#0055FF]">S</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-bold text-zinc-400 hover:text-white transition-colors duration-200 relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0055FF] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA & Contact Button Desktop */}
          <div className="hidden md:flex items-center space-x-5">
            <a
              href="#calculadora"
              className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold uppercase tracking-widest text-white bg-[#0055FF] rounded-sm transition-all duration-300 hover:bg-blue-700 hover:scale-[1.03] active:scale-[0.98] glow-button"
            >
              <span>Presupuesto</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:flex-none md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-[#0a0a0a] border border-zinc-800 focus:outline-none transition-all"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-zinc-800 bg-[#050505]/98 backdrop-blur-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 rounded-md text-sm font-bold uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-[#0a0a0a] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-zinc-850 flex flex-col space-y-3 px-3">
                <a
                  href="#calculadora"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center w-full px-5 py-3 text-xs font-bold uppercase tracking-widest text-white bg-[#0055FF] rounded-sm text-center hover:bg-blue-700 glow-button transition-all"
                >
                  <span>Presupuesto</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
