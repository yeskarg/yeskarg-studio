import { Globe, Video, Instagram, Twitter, Linkedin, Sparkles, Phone, Mail, MessageSquare, ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] border-t border-zinc-900 py-16 text-left relative overflow-hidden">
      {/* Decorative ambient dots */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#0055FF]/5 rounded-full filter blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Info (span 5) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-baseline space-x-1.5">
              <span className="font-display text-2xl font-extrabold text-white tracking-tight">
                YESK<span className="text-[#0055FF]">ARG</span>
              </span>
              <span className="font-sans text-xs font-medium tracking-widest text-zinc-400 uppercase">
                Studio
              </span>
            </div>
            
            <p className="text-zinc-404 text-xs sm:text-sm leading-relaxed max-w-sm">
              Agencia digital premium de diseño web, desarrollo de tiendas online e integraciones de automatización y marketing de alto estándar.
            </p>

            {/* Social items */}
            <div className="flex space-x-3 pt-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-550 self-center mr-2">SÍGUENOS:</span>
              <a
                href="https://wa.me/5491112345678?text=Hola,%20me%20interesa%20obtener%20informaci%C3%B3n%20sobre%20sus%20servicios."
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-[#0a0a0a] border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all"
                aria-label="Contactar por WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/tu_usuario_de_instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-[#0a0a0a] border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-pink-400 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all"
                aria-label="Ir a Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="mailto:tu_correo@ejemplo.com"
                className="w-8 h-8 rounded-sm bg-[#0a0a0a] border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
                aria-label="Enviar Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links column (span 3) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-widest text-white uppercase">Mapa de sitio</h4>
            <div className="grid grid-cols-1 gap-2 text-xs">
              <a href="#inicio" className="text-zinc-400 hover:text-white transition-colors">Inicio // Landing</a>
              <a href="#servicios" className="text-zinc-400 hover:text-white transition-colors">Servicios Disponibles</a>
              <a href="#nosotros" className="text-zinc-400 hover:text-white transition-colors">Nosotros y Equipo</a>
              <a href="#calculadora" className="text-zinc-400 hover:text-white transition-colors">Cotizador Inteligente</a>
            </div>
          </div>

          {/* Quick legal stats (span 4) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-white uppercase">Oficina Online & Consultas</h4>
            <div className="space-y-3 text-xs text-zinc-400">
              <p className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-[#0055FF] shrink-0" />
                <span>Agencia 100% Remota // Presencia Global</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#0055FF] shrink-0" />
                <a href="mailto:tu_correo@ejemplo.com" className="hover:text-white transition-colors">tu_correo@ejemplo.com</a>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#0055FF] shrink-0" />
                <a href="https://wa.me/5491112345678?text=Hola,%20me%20interesa%20obtener%20informaci%C3%B3n%20sobre%20sus%20servicios." target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">+54 9 11 1234-5678 (WhatsApp)</a>
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center space-x-1.5 bg-[#0a0a0a] px-3 py-1.5 rounded-sm text-[10px] font-mono text-emerald-400 border border-zinc-900">
                  <span className="w-1.5 h-1.5 rounded-sm bg-emerald-500 animate-pulse" />
                  <span>Soporte Online Disponible</span>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="mt-12 pt-8 border-t border-zinc-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-zinc-500 font-medium font-mono uppercase tracking-wide">
            &copy; {currentYear} Yeskarg Studio. Todos los derechos reservados. Diseñado por y para mentes creativas e innovadoras.
          </p>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleScrollTop}
              className="inline-flex items-center space-x-1 text-[10px] font-mono font-bold text-zinc-400 hover:text-white transition-colors"
              aria-label="Volver arriba de la página web"
            >
              <span>VOLVER ARRIBA</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
