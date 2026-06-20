import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES_DATA } from "../data";
import { Service } from "../types";
import {
  Globe,
  ShoppingCart,
  Video,
  Camera,
  Layers,
  ArrowRight,
  TrendingUp,
  Settings,
  Sparkles,
  X,
  CheckCircle2,
  Instagram
} from "lucide-react";

// Helper function to map dynamic icon names to Lucide Icon components
function getIconComponent(name: string) {
  switch (name) {
    case "Globe":
      return <Globe className="w-6 h-6 text-blue-400" />;
    case "ShoppingCart":
      return <ShoppingCart className="w-6 h-6 text-blue-400" />;
    case "Video":
      return <Video className="w-6 h-6 text-blue-400" />;
    case "Camera":
      return <Camera className="w-6 h-6 text-blue-400" />;
    case "Instagram":
      return <Instagram className="w-6 h-6 text-blue-400" />;
    default:
      return <Layers className="w-6 h-6 text-blue-400" />;
  }
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="servicios" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] rounded-full radial-bg opacity-30 pointer-events-none filter blur-[120px]" />
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full radial-bg opacity-30 pointer-events-none filter blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#0055FF]/10 border border-[#0055FF]/20 px-3 py-1.5 rounded-sm text-xs font-semibold text-blue-400 mb-4">
            <Sparkles className="w-3 h-3" />
            <span className="font-mono uppercase tracking-[0.2em] text-[10px] font-bold">Nuestros Servicios</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Impulsamos tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055FF] to-blue-200">presencia digital</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Creamos páginas web, contenido audiovisual y experiencias digitales que hacen crecer tu negocio con innovación y diseño premium.
          </p>
        </div>

        {/* Services Grid with 5 boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-lg bg-[#0a0a0a] border border-zinc-900 p-8 hover:bg-[#080808] hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon & Badge row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-md bg-[#0055FF]/10 border border-[#0055FF]/20 flex items-center justify-center group-hover:bg-[#0055FF] group-hover:border-transparent transition-all duration-300">
                    <span className="group-hover:text-white transition-colors">
                      {getIconComponent(service.iconName)}
                    </span>
                  </div>
                  {service.badge && (
                    <span className="text-[10px] font-mono tracking-widest font-bold text-blue-405 bg-[#0055FF]/10 px-2.5 py-1 rounded-sm border border-[#0055FF]/20 uppercase">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Info */}
                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-[#0055FF] transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>

              {/* Bottom Interactive Trigger Area */}
              <div className="pt-4 border-t border-zinc-900 flex items-center justify-between mt-auto">
                {/* Tech Pills preview */}
                <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                  {service.techStack.slice(0, 2).map((tech) => (
                    <span key={tech} className="text-[10px] font-mono text-zinc-500 bg-[#050505] border border-zinc-900 px-2 py-0.5 rounded-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <button
                  onClick={() => setSelectedService(service)}
                  className="p-2 rounded-sm bg-[#0055FF]/10 text-[#0055FF] group-hover:bg-[#0055FF] group-hover:text-white transition-all duration-200"
                  aria-label={`Ver detalles de ${service.title}`}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Call-to-action */}
        <div className="mt-16 bg-[#0a0a0a] border border-zinc-900 rounded-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-sm bg-[#0055FF]/10 flex items-center justify-center border border-[#0055FF]/20">
              <TrendingUp className="w-6 h-6 text-[#0055FF]" />
            </div>
            <div>
              <h4 className="font-display text-lg font-bold text-white">¿No encuentras el servicio exacto?</h4>
              <p className="text-zinc-400 text-sm">Discutamos una solución a la medida con integraciones personalizadas.</p>
            </div>
          </div>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white bg-[#0055FF] hover:bg-blue-700 rounded-sm transition-all duration-200 shrink-0"
          >
            Preguntar al equipo
          </a>
        </div>
      </div>

      {/* Expanded Service Detail Modal / Drawer overlay */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-[#050505]/90 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-2xl bg-[#0a0a0a] border border-zinc-800 rounded-sm p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-sm text-zinc-400 hover:text-white hover:bg-[#121212] border border-zinc-900 transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Head Info */}
              <div className="flex items-start space-x-4 mb-6 pt-2">
                <div className="w-14 h-14 rounded-sm bg-[#0055FF]/10 border border-[#0055FF]/30 flex items-center justify-center shrink-0">
                  {getIconComponent(selectedService.iconName)}
                </div>
                <div className="text-left">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#0055FF] font-bold px-2.5 py-1 rounded-sm bg-[#0055FF]/15 border border-[#0055FF]/30">
                    DETALLES S-0{selectedService.id === "web" ? "1" : selectedService.id === "ecommerce" ? "2" : selectedService.id === "video" ? "3" : selectedService.id === "foto" ? "4" : "5"}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-2">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Desc */}
              <div className="text-left space-y-6">
                <div>
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {selectedService.fullDesc || selectedService.shortDesc}
                  </p>
                </div>

                {/* Results Stat Box */}
                <div className="bg-[#050505] border border-zinc-900 rounded-sm p-4 flex items-center space-x-4">
                  <div className="text-3xl font-mono font-bold text-blue-405 glow-text shrink-0">
                    {selectedService.resultsStat || "100%"}
                  </div>
                  <div className="text-xs text-zinc-400 font-medium font-sans">
                    {selectedService.resultsLabel || "Rendimiento y conversión superior garantizados por Yeskarg."}
                  </div>
                </div>

                {/* Features (What is included) */}
                <div>
                  <h4 className="font-display text-xs uppercase tracking-widest text-white font-bold mb-3 flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2" />
                    Qué incluye este servicio:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedService.features.map((feature) => (
                      <li key={feature} className="flex items-start text-xs text-zinc-300">
                        <span className="text-[#0055FF] mr-2 font-bold select-none">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="font-display text-xs uppercase tracking-widest text-zinc-550 font-bold mb-3 flex items-center">
                    <Settings className="w-4 h-4 text-zinc-500 mr-2 animate-spin-slow" />
                    Stack Tecnológico / Herramientas De Autor:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedService.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono font-bold text-white bg-[#050505] border border-zinc-900 px-3 py-1 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer buttons inside the modal */}
                <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="text-[10px] text-zinc-500 font-medium font-mono leading-relaxed">
                    * Soporte premium garantizado por 30 días post-entrega.
                  </div>
                  <div className="flex space-x-3 justify-end">
                    <button
                      onClick={() => setSelectedService(null)}
                      className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
                    >
                      Cerrar
                    </button>
                    <a
                      href="#calculadora"
                      onClick={() => setSelectedService(null)}
                      className="inline-flex items-center justify-center px-5 py-3 text-xs font-bold uppercase tracking-widest text-white bg-[#0055FF] hover:bg-blue-700 rounded-sm transition-colors text-center font-sans"
                    >
                      Cotizar ahora
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
