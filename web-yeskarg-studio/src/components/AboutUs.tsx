import { motion } from "motion/react";
import { ShieldCheck, Target, HeartHandshake, Zap, Users, Trophy, Award, Phone, Mail } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: <Zap className="w-6 h-6 text-blue-400" />,
      title: "Innovación & Velocidad",
      desc: "Implementamos las herramientas y lenguajes más veloces del mercado, asegurando productos ágiles que no pierden conversiones."
    },
    {
      icon: <Target className="w-6 h-6 text-blue-400" />,
      title: "Estrategia Orientada a Ventas",
      desc: "No diseñamos por diseñar. Cada pixel y cada frame que creamos tiene como meta convertir visitantes en leads reales."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-blue-400" />,
      title: "Confianza & Soporte Transparente",
      desc: "Establecemos canales fluidos y reportamos avances semanales detallados para trabajar con total tranquilidad."
    }
  ];

  const stats = [
    { value: "+120", label: "Proyectos Entregados" },
    { value: "3.2x", label: "Retorno de Inversión" },
    { value: "99.4%", label: "Tasa de Satisfacción" },
    { value: "24/7", label: "Soporte Técnico VIP" }
  ];

  return (
    <section id="nosotros" className="py-24 bg-[#050505] border-t border-zinc-900 relative overflow-hidden text-left">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 -left-20 w-[300px] h-[300px] rounded-full bg-brand-blue/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* About Text Left (span 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-blue/10 border border-brand-blue/20 px-3 py-1.5 rounded-sm text-xs font-semibold text-blue-400">
              <Users className="w-3.5 h-3.5" />
              <span className="font-mono uppercase tracking-[0.2em] text-[10px] font-bold">Quiénes Somos</span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              Diseño, código y audiovisual <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-200">sin fronteras</span>
            </h2>

            {/* Core user requested mandate description */}
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-semibold border-l-2 border-brand-blue pl-4">
              "En Yeskarg Studio ayudamos a marcas y emprendedores a destacar en internet mediante diseño web, edición audiovisual y estrategias creativas."
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Fundada bajo la premisa de que tener presencia digital ya no es suficiente, Yeskarg Studio nació como una respuesta de autor a los sitios lentos y plantillas aburridas. Unimos la robustez técnica del desarrollo de software a medida con la sensibilidad del arte gráfico y cinematográfico.
            </p>

            {/* Team Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-[#0a0a0a] border border-zinc-900 rounded-sm p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-white glow-text">{stat.value}</div>
                  <div className="text-[10px] text-zinc-550 font-bold uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Team Values & Contact Right (span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0a0a0a] border border-zinc-900 rounded-sm p-6 sm:p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-blue/10 rounded-full filter blur-md pointer-events-none" />
              
              <h3 className="font-display text-base font-bold text-white uppercase tracking-widest flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Nuestros Pilares</span>
              </h3>

              <div className="space-y-6">
                {values.map((v) => (
                  <div key={v.title} className="flex items-start space-x-3 text-left">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0 mt-0.5 border border-brand-blue/20">
                      {v.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{v.title}</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Support block */}
            <div className="bg-[#050505] border border-brand-blue/20 rounded-sm p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-transparent pointer-events-none" />
              <h3 className="font-display text-base font-bold text-white uppercase tracking-widest flex items-center space-x-2 mb-6">
                <HeartHandshake className="w-5 h-5 text-brand-blue relative z-10" />
                <span className="relative z-10">Contacto y Soporte</span>
              </h3>
              
              <div className="space-y-4 relative z-10">
                <a 
                  href="https://wa.me/5491112345678?text=Hola,%20me%20interesa%20obtener%20informaci%C3%B3n%20sobre%20sus%20servicios." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-left p-3 rounded-sm border border-zinc-900 bg-[#0a0a0a] hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Soporte por WhatsApp</h4>
                    <p className="text-xs text-emerald-400 mt-1 leading-relaxed">Iniciar chat de consulta</p>
                  </div>
                </a>

                <a 
                  href="https://instagram.com/tu_usuario_de_instagram" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-left p-3 rounded-sm border border-zinc-900 bg-[#0a0a0a] hover:border-pink-500/50 hover:bg-pink-500/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center shrink-0 border border-pink-500/20 group-hover:bg-pink-500/20 transition-colors">
                    {/* fallback Lucide Icon for Instagram */}
                    <svg className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Instagram</h4>
                    <p className="text-xs text-pink-400 mt-1 leading-relaxed">@tu_usuario_de_instagram</p>
                  </div>
                </a>

                <a 
                  href="mailto:tu_correo@ejemplo.com" 
                  className="flex items-center space-x-3 text-left p-3 rounded-sm border border-zinc-900 bg-[#0a0a0a] hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                    <Mail className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Correo Electrónico</h4>
                    <p className="text-xs text-blue-400 mt-1 leading-relaxed">tu_correo@ejemplo.com</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
