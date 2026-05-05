import { Award, Target, Users, TrendingUp } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Meet Your Mentor – <span className="text-[#22C55E]">Anmol Das</span>
            </h2>
            <p className="text-lg text-[#94A3B8] mb-8 leading-relaxed">
              With over 5 years of teaching experience, Anmol Das focuses on building strong conceptual clarity and problem-solving skills. His teaching approach emphasizes personal attention and consistent performance improvement for every student.
            </p>
            <p className="text-lg text-[#94A3B8] mb-8 leading-relaxed">
              Specializing in chemistry for competitive exams, Anmol has helped numerous students achieve their dreams of cracking JEE and NEET with top ranks.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 text-[#22C55E] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-white font-semibold">5+ Years</div>
                  <div className="text-sm text-[#94A3B8]">Teaching Experience</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-6 h-6 text-[#22C55E] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-white font-semibold">100+ Students</div>
                  <div className="text-sm text-[#94A3B8]">Taught Successfully</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 p-8 bg-gradient-to-br from-[#1E3A8A]/30 to-[#22C55E]/20 backdrop-blur-sm border border-[#334155] rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-[#0F172A]/80 rounded-xl border border-[#1E3A8A]/30">
                  <Target className="w-8 h-8 text-[#22C55E] mb-4" />
                  <h3 className="text-white font-semibold mb-2">Focused Approach</h3>
                  <p className="text-sm text-[#94A3B8]">Personalized attention for each student's needs</p>
                </div>
                <div className="p-6 bg-[#0F172A]/80 rounded-xl border border-[#1E3A8A]/30">
                  <TrendingUp className="w-8 h-8 text-[#22C55E] mb-4" />
                  <h3 className="text-white font-semibold mb-2">Proven Results</h3>
                  <p className="text-sm text-[#94A3B8]">Consistent top rankers year after year</p>
                </div>
                <div className="p-6 bg-[#0F172A]/80 rounded-xl border border-[#1E3A8A]/30 col-span-2">
                  <Award className="w-8 h-8 text-[#22C55E] mb-4" />
                  <h3 className="text-white font-semibold mb-2">Comprehensive Coverage</h3>
                  <p className="text-sm text-[#94A3B8]">From Class 7 to JEE Advanced & NEET preparation</p>
                </div>
              </div>
            </div>
            <div className="absolute top-4 right-4 w-72 h-72 bg-[#22C55E]/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-4 left-4 w-72 h-72 bg-[#1E3A8A]/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
