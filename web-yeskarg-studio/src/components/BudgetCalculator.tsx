import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calculator, Check, AlertCircle, Cpu, Mail, CheckCircle2, RefreshCw, Send, Sparkles } from "lucide-react";

export default function BudgetCalculator() {
  const [service, setService] = useState<string>("web");
  const [delivery, setDelivery] = useState<"standard" | "express">("standard");
  
  // Lead info
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  
  // Interactive marketing automation simulator states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [complete, setComplete] = useState(false);

  // Price matrices
  const BasePrices: Record<string, number> = {
    web: 599,
    ecommerce: 899,
    video: 349,
    foto: 249,
    redes: 449
  };

  // Calculated Dynamic total
  const [priceTotal, setPriceTotal] = useState(0);

  useEffect(() => {
    let base = BasePrices[service] || 500;

    // Delivery modifier
    if (delivery === "express") {
      base = Math.round(base * 1.3); // 30% rush fee
    }

    setPriceTotal(base);
  }, [service, delivery]);

  // Run lead automation sync simulation
  const startAutomationFlow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Por favor introduce tu nombre y correo electrónico.");
      return;
    }

    setIsSubmitting(true);
    setComplete(false);
    setStepIndex(0);
    setSimulationLogs(["Iniciando servidores seguros..."]);

    const steps = [
      { msg: "⚡ Procesando solicitud de presupuesto...", duration: 1000 },
      { msg: "📂 Registrando nuevo cliente: status = En Negociación.", duration: 1200 },
      { msg: `📧 Preparando información para ${email}.`, duration: 1400 },
      { msg: "🎉 Cotización generada correctamente.", duration: 1000 }
    ];

    let currentStep = 0;
    const runStep = () => {
      if (currentStep < steps.length) {
        setTimeout(() => {
          setSimulationLogs((prev) => [...prev, steps[currentStep].msg]);
          setStepIndex(currentStep + 1);
          currentStep++;
          runStep();
        }, steps[currentStep].duration);
      } else {
        setTimeout(() => {
          setIsSubmitting(false);
          setComplete(true);
        }, 800);
      }
    };

    runStep();
  };

  const resetCalculator = () => {
    setName("");
    setEmail("");
    setNotes("");
    setComplete(false);
    setStepIndex(-1);
    setSimulationLogs([]);
  };

  return (
    <section id="calculadora" className="py-24 bg-[#050505] border-t border-zinc-900 relative overflow-hidden text-left">
      {/* Visual glowing particles */}
      <div className="absolute top-[20%] left-[80%] w-[350px] h-[350px] bg-[#0055FF]/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[85%] w-[300px] h-[300px] bg-sky-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#0055FF]/10 border border-[#0055FF]/20 px-3 py-1.5 rounded-sm text-xs font-semibold text-blue-400 mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span className="font-mono uppercase tracking-[0.2em] text-[10px] font-bold">Cotizador</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Calcula tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-200">presupuesto</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Elige los servicios que deseas para tu negocio. Obtén una estimación instantánea y envíanos tu solicitud.
          </p>
        </div>

        {/* Dynamic Calculator Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Box Left Side (span 7) */}
          <div className="lg:col-span-7 bg-[#0a0a0a] border border-zinc-900 rounded-sm p-6 sm:p-8">
            
            {/* 1. Select Service */}
            <div className="mb-6">
              <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3">
                1. Qué servicio necesitas?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: "web", label: "Diseño Web" },
                  { id: "ecommerce", label: "Tienda Online" },
                  { id: "video", label: "Edición de Videos" },
                  { id: "foto", label: "Edición de Fotos" },
                  { id: "redes", label: "Redes & Ads" }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setService(opt.id)}
                    className={`p-3 rounded-sm border text-left transition-all duration-200 flex flex-col justify-center h-16 ${
                      service === opt.id
                        ? "bg-[#0055FF]/10 border-[#0055FF] text-white"
                        : "bg-[#050505] border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-800"
                    }`}
                  >
                    <span className="text-sm font-bold block">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Delivery velocity */}
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
                2. Plazo de Entrega Requerido
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() => setDelivery("standard")}
                  className={`flex-1 p-3 rounded-sm border transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 ${
                    delivery === "standard"
                      ? "bg-[#0055FF]/10 border-[#0055FF] text-white"
                      : "bg-[#050505] border-zinc-900 text-zinc-400"
                  }`}
                >
                  <span>Cronograma Estándar</span>
                  <span className="text-[10px] text-zinc-550 font-mono tracking-normal lowercase">(Sin cargo extra)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDelivery("express")}
                  className={`flex-1 p-3 rounded-sm border transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 ${
                    delivery === "express"
                      ? "bg-[#0055FF]/10 border-[#0055FF] text-white animate-pulse"
                      : "bg-[#050505] border-zinc-900 text-zinc-400"
                  }`}
                >
                  <span>⚡ Entrega Urgente</span>
                </button>
              </div>
            </div>

          </div>

          {/* Pricing Summary Right Side (span 5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Instant Budget Summatic Card */}
            <div className="bg-[#0a0a0a] border border-zinc-900 rounded-sm p-6 sm:p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#0055FF]/10 rounded-full filter blur-xl pointer-events-none" />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5 text-[#0055FF]" />
                  <span className="text-[10px] font-mono text-zinc-400 tracking-wider">VALOR APROXIMADO</span>
                </div>
                <span className="text-[9px] uppercase tracking-widest font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-sm">
                  Instantáneo
                </span>
              </div>

              {/* Huge Price Metric */}
              <div className="mb-6 text-left border-b border-zinc-900 pb-6">
                <span className="text-[10px] font-mono text-zinc-550 block uppercase tracking-widest">Desde</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl sm:text-5xl font-extrabold font-mono text-white tracking-tight glow-text leading-none">
                    ${priceTotal.toLocaleString()}
                  </span>
                  <span className="text-xs font-mono text-[#0055FF] font-black uppercase">USD</span>
                </div>
              </div>

              {/* Lead details acquisition trigger */}
              <AnimatePresence mode="wait">
                {!isSubmitting && !complete ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={startAutomationFlow}
                    className="space-y-4 text-left"
                  >
                    <p className="text-xs font-bold text-zinc-300">
                      Completa tus datos para enviarte una propuesta detallada:
                    </p>
                    <div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nombre completo"
                        className="w-full bg-[#050505] border border-zinc-900 rounded-sm px-4 py-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#0055FF] transition-colors"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Correo electrónico"
                        className="w-full bg-[#050505] border border-zinc-900 rounded-sm px-4 py-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#0055FF] transition-colors"
                      />
                    </div>
                    <div>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={2}
                        placeholder="Detalles sobre tu proyecto..."
                        className="w-full bg-[#050505] border border-zinc-900 rounded-sm p-4 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#0055FF] transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center p-4 text-xs font-bold uppercase tracking-widest text-white bg-[#0055FF] hover:bg-blue-700 rounded-sm transition-all focus:outline-none glow-button"
                    >
                      <Send className="w-3.5 h-3.5 mr-2" />
                      <span>Enviar Solicitud</span>
                    </button>
                  </motion.form>
                ) : isSubmitting ? (
                  /* Live Sim Ticker inside budget summary card */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 text-left border border-zinc-900 p-4 rounded-sm bg-[#050505] min-h-[220px] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center space-x-2 mb-2 text-blue-400">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-brand-blue" />
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0055FF]">Procesando Solicitud</span>
                      </div>
                      
                      {/* Interactive log sequence */}
                      <div className="space-y-1.5 max-h-[140px] overflow-hidden">
                        {simulationLogs.map((log, i) => (
                          <motion.p
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            key={i}
                            className="text-[10px] font-mono leading-relaxed"
                          >
                            <span className="text-emerald-400 font-bold mr-1">&gt;</span>
                            <span className={i === simulationLogs.length - 1 ? "text-white font-semibold" : "text-zinc-500"}>
                              {log}
                            </span>
                          </motion.p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* Success simulated email presentation */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-left space-y-4"
                  >
                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-sm p-4 flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-405 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">¡Solicitud Enviada!</h4>
                        <p className="text-[11px] text-zinc-350 mt-1 leading-relaxed">
                          La propuesta referencial fue armada. Nos comunicaremos a <strong>{email}</strong> pronto.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={resetCalculator}
                      className="w-full text-center px-4 py-2.5 rounded-sm border border-zinc-900 text-[10px] uppercase tracking-wider font-mono font-bold text-zinc-500 hover:text-white hover:bg-[#121212] transition-all"
                    >
                      Volver a Cotizar
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
