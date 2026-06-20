import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import BudgetCalculator from "./components/BudgetCalculator";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-200 overflow-x-hidden selection:bg-brand-blue selection:text-white">
      {/* Dynamic Background Noise Accent overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.015] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Primary Sticky Header */}
      <Navbar />

      {/* Main Structural Page Flow */}
      <main className="relative z-10">
        
        {/* Hero Landing */}
        <Hero />

        {/* Agency Services Highlights */}
        <Services />

        {/* Live Budget Price Estimator & CRM Simulation */}
        <BudgetCalculator />

        {/* Agency Team, Goals, Values, Description */}
        <AboutUs />

      </main>

      {/* Modern footer with office coordinates */}
      <Footer />
    </div>
  );
}
