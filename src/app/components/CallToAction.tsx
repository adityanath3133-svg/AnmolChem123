import { Sparkles, ArrowRight } from 'lucide-react';

export function CallToAction() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#1E3A8A] via-[#1E3A8A]/90 to-[#22C55E]/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-[#22C55E]" />
          <span className="text-white text-sm">Limited Seats Available</span>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to Excel in<br />Chemistry?
        </h2>

        <p className="text-xl text-white/90 mb-4 max-w-2xl mx-auto">
          Batch size capped at 15 students for maximum attention.
        </p>

        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Join the next batch and experience personalized mentorship that gets results. Don't miss your chance to learn from a proven mentor.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToContact}
            className="group px-8 py-4 bg-[#22C55E] text-white rounded-lg hover:bg-[#16A34A] transition-all duration-300 flex items-center gap-2 font-semibold shadow-lg shadow-[#22C55E]/30"
          >
            Book Demo Class Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={scrollToContact}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-lg hover:bg-white/20 transition-all duration-300 font-semibold"
          >
            Contact Now
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20">
          <p className="text-white/70 text-sm">
            Still have questions? Check out our FAQ section or contact us directly
          </p>
        </div>
      </div>
    </section>
  );
}
