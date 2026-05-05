import { GraduationCap, ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0F172A]">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3A8A]/20 border border-[#1E3A8A]/30 rounded-full mb-8">
          <GraduationCap className="w-5 h-5 text-[#22C55E]" />
          <span className="text-[#94A3B8] text-sm">5+ Years of Teaching Excellence</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Crack JEE & NEET with<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C55E] to-[#1E3A8A]">
            Personalized Chemistry Mentorship
          </span>
        </h1>

        <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto mb-10">
          Small batches. Proven results. Individual attention that actually makes a difference.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection('contact')}
            className="group px-8 py-4 bg-[#22C55E] text-white rounded-lg hover:bg-[#16A34A] transition-all duration-300 flex items-center gap-2 shadow-lg shadow-[#22C55E]/20"
          >
            Book a Free Demo Class
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('results')}
            className="px-8 py-4 bg-transparent border-2 border-[#1E3A8A] text-white rounded-lg hover:bg-[#1E3A8A]/20 transition-all duration-300"
          >
            View Results
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl">
            <div className="text-4xl font-bold text-[#22C55E] mb-2">15</div>
            <div className="text-[#94A3B8]">Students per Batch</div>
          </div>
          <div className="p-6 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl">
            <div className="text-4xl font-bold text-[#22C55E] mb-2">AIR 55</div>
            <div className="text-[#94A3B8]">JEE Advanced Rank</div>
          </div>
          <div className="p-6 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl">
            <div className="text-4xl font-bold text-[#22C55E] mb-2">Top 1000</div>
            <div className="text-[#94A3B8]">Rankers Every Year</div>
          </div>
        </div>
      </div>
    </section>
  );
}
