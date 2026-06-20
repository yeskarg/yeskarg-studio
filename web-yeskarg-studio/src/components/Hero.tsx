import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, Code, Play, ShoppingBag, Eye, Star } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"web" | "video" | "ecommerce">("web");
  const [visitorCount, setVisitorCount] = useState(1480);

  // Dynamic ticking stats simulator
  useEffect(() => {
    const timer = setInterval(() => {
      setVisitorCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden dark-grid-bg"
    >
      {/* Absolute glow elements behind */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full radial-bg opacity-75 pointer-events-none filter blur-[80px]" />
      <div className="absolute top-1/2 -right-20 w-[300px] h-[300px] rounded-full bg-brand-blue/10 pointer-events-none filter blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Left Column (span 7) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Animated Innovation Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-start items-center space-x-2 bg-[#0055FF]/10 border border-[#0055FF]/30 px-3 py-1.5 rounded-sm text-xs font-semibold text-blue-400"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span className="font-mono tracking-[0.2em] uppercase text-[10px] font-bold">Estudio Boutique Digital Premium</span>
            </motion.div>

            {/* Glowing Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95]"
            >
              Impulsamos tu <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055FF] to-blue-200">
                presencia digital
              </span>
            </motion.h1>

            {/* Creative Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-zinc-400 text-lg md:text-xl font-normal leading-relaxed max-w-xl"
            >
              Creamos páginas web, contenido audiovisual y experiencias digitales que hacen crecer tu negocio con innovación y diseño premium.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2"
            >
              <a
                href="#calculadora"
                className="inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-white bg-[#0055FF] hover:bg-blue-700 rounded-sm transition-all duration-300 hover:scale-[1.03] text-center glow-button"
              >
                Solicitar presupuesto
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </a>
            </motion.div>

            {/* Realtime dynamic marketing simulation ticker */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-6 border-t border-zinc-900 flex flex-wrap items-center gap-y-3 gap-x-8"
            >
              <div className="flex items-center space-x-2">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono text-zinc-500">
                  <strong className="text-white font-mono">{visitorCount}</strong> leads cotizando hoy
                </span>
              </div>
              <div className="flex items-center space-x-1.5 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <div className="flex space-x-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-zinc-400">
                  Rating 5.0/5.0 Clientes Felices
                </span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Agency Mockup Platform Right Column (span 5) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none rounded-lg bg-[#0a0a0a] border border-zinc-800 p-4 shadow-2xl overflow-hidden"
            >
              {/* Browser header dots */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                </div>
                <div className="text-[10px] font-mono text-zinc-500 bg-[#050505] px-3 py-1 rounded-sm border border-zinc-900">
                  yeskarg-console // digital-flow
                </div>
              </div>

              {/* Console Tabs */}
              <div className="flex space-x-2 mb-4 bg-[#050505] p-1 rounded-sm border border-zinc-900">
                <button
                  onClick={() => setActiveTab("web")}
                  className={`flex-1 py-1.5 px-2 rounded-sm text-xs font-bold transition-all uppercase tracking-wider ${
                    activeTab === "web"
                      ? "bg-[#0055FF] text-white shadow-sm"
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-1"><Code className="w-3 h-3" /> <span className="hidden sm:inline">Desarrollo Web</span></span>
                </button>
                <button
                  onClick={() => setActiveTab("video")}
                  className={`flex-1 py-1.5 px-2 rounded-sm text-xs font-bold transition-all uppercase tracking-wider ${
                    activeTab === "video"
                      ? "bg-[#0055FF] text-white shadow-sm"
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-1"><Play className="w-3 h-3" /> <span className="hidden sm:inline">Edición Video</span></span>
                </button>
                <button
                  onClick={() => setActiveTab("ecommerce")}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold flex items-center justify-center space-x-1 transition-all ${
                    activeTab === "ecommerce"
                      ? "bg-brand-blue text-white shadow-sm"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">E-commerce</span>
                </button>
              </div>

              {/* Content Panel Box */}
              <div className="min-h-[220px] bg-[#050505] rounded-lg border border-zinc-900 p-4 transition-all duration-300">
                {activeTab === "web" && (
                  <div className="space-y-3 font-mono text-xs">
                    <div className="text-zinc-500 flex justify-between">
                      <span>⚡ lighthouse-score.sh</span>
                      <span className="text-emerald-400 font-bold">PASS 99/100</span>
                    </div>
                    <div className="bg-[#0a0a0a] p-3 rounded-sm border border-zinc-800/80 font-mono text-left overflow-x-auto text-[11px] text-zinc-300 space-y-1">
                      <p><span className="text-pink-500">import</span> React, &#123; useState &#125; <span className="text-pink-500">from</span> <span className="text-emerald-400">'react'</span>;</p>
                      <p><span className="text-pink-500">import</span> &#123; motion &#125; <span className="text-pink-500">from</span> <span className="text-emerald-400">'motion/react'</span>;</p>
                      <p className="text-blue-400">// Generar conversión masiva</p>
                      <p><span className="text-violet-400">export default function</span> <span className="text-amber-300">ConvertirLead</span>() &#123;</p>
                      <p className="pl-4">const [status, setStatus] = useState('active');</p>
                      <p className="pl-4 text-emerald-400">return &lt;div className="glow-border"&gt;🚀&lt;/div&gt;</p>
                      <p>&#125;</p>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] text-zinc-650 font-medium">Total Bundle Size: 24kB</span>
                      <span className="text-[10px] text-[#0055FF] font-semibold">SSR Ready // SEO Optimized</span>
                    </div>
                  </div>
                )}

                {activeTab === "video" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                      <span>🎬 video-renderer-v2.exe</span>
                      <span className="text-[#0055FF] font-semibold">1080p Cine LUTs</span>
                    </div>
                    {/* Simulated Timeline */}
                    <div className="space-y-2">
                      {/* Audio track */}
                      <div className="bg-[#0a0a0a] p-2 rounded-sm border border-zinc-800/80 space-y-1.5 text-left">
                        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                          <span>Video Track: Hook Cine (3s)</span>
                          <span className="text-emerald-400">00:00:03</span>
                        </div>
                        <div className="h-6 w-full bg-[#0055FF]/10 rounded-sm relative overflow-hidden border border-[#0055FF]/20">
                          <div className="absolute top-0 bottom-0 left-0 w-3/4 bg-[#0055FF]/20" />
                          <div className="absolute top-0 bottom-0 left-[75%] w-[1px] bg-white animate-pulse" />
                          <div className="flex items-center justify-between px-2 h-full relative z-10 text-[9px] font-mono text-white">
                            <span>Dynamic Zoom // FX Sound ⚡</span>
                            <span>Keyframes</span>
                          </div>
                        </div>
                      </div>

                      {/* Subtitle Track */}
                      <div className="bg-[#0a0a0a] p-2 rounded-sm border border-zinc-900 space-y-1.5 text-left">
                        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                          <span>Subtitles Track (Retención Máxima)</span>
                          <span className="text-amber-400">Auto Hooks</span>
                        </div>
                        <div className="bg-[#ffaa00]/5 p-2 rounded border border-[#ffa200]/25 text-center">
                          <p className="text-amber-400 font-bold text-xs">"¡Acelera tus VENTAS digitales!"</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "ecommerce" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                      <span>🛒 checkout-simulator.js</span>
                      <span className="text-emerald-400 font-bold">STABLE CONNECTION</span>
                    </div>
                    
                    <div className="bg-[#0a0a0a] p-3 rounded-sm border border-zinc-805 text-left space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-white">Apple Watch Luxury (Gold Edition)</span>
                        <span className="text-xs text-emerald-400 font-bold">$799.00 USD</span>
                      </div>
                      <div className="h-1 w-full bg-zinc-850 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full w-full" />
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-zinc-500">
                        <span>Pago validado con Stripe</span>
                        <span className="text-emerald-405 bg-emerald-500/10 px-2 py-0.5 rounded text-[9px] font-bold">Automático</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <div className="flex-1 bg-[#0a0a0a] border border-[#1f1f23] p-2 rounded-sm text-center">
                        <p className="text-[10px] text-zinc-500 font-mono">Tasa Conversión</p>
                        <p className="text-sm font-bold text-white font-mono">+34.8%</p>
                      </div>
                      <div className="flex-1 bg-[#0a0a0a] border border-[#1f1f23] p-2 rounded-sm text-center">
                        <p className="text-[10px] text-zinc-500 font-mono">Carritos Recuperados</p>
                        <p className="text-sm font-bold text-white font-mono">4,120</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom taglines in the console mockup */}
              <div className="mt-4 flex items-center justify-between border-t border-zinc-900 pt-3">
                <span className="text-[10px] text-zinc-600">⚡ Yeskarg Studio DevTools</span>
                <span className="text-[10px] text-[#0055FF] hover:underline cursor-pointer flex items-center" onClick={() => window.location.hash = "#contacto"}>
                  Solicitar demo <ArrowUpRight className="w-3 h-3 ml-0.5" />
                </span>
              </div>
            </motion.div>

            {/* Glowing corner background assets inside right column */}
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-brand-blue/20 rounded-full filter blur-xl pointer-events-none" />
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-blue-500/10 rounded-full filter blur-xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
