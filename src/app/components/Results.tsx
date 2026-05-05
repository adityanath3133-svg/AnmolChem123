import { Trophy, TrendingUp, Award, Medal } from 'lucide-react';

export function Results() {
  const achievements = [
    {
      icon: Trophy,
      title: "AIR 55",
      subtitle: "JEE Advanced",
      description: "Highest rank achieved by our student"
    },
    {
      icon: Medal,
      title: "Top 1000",
      subtitle: "Every Year",
      description: "Multiple rankers consistently"
    },
    {
      icon: Award,
      title: "100%",
      subtitle: "Selection Rate",
      description: "For dedicated students in target exams"
    },
    {
      icon: TrendingUp,
      title: "90%+",
      subtitle: "Score Improvement",
      description: "Average improvement in chemistry marks"
    }
  ];

  const topRanks = [
    "AIR 55 - JEE Advanced 2024",
    "AIR 247 - JEE Advanced 2023",
    "AIR 589 - JEE Advanced 2023",
    "AIR 891 - JEE Advanced 2022",
    "Multiple students in Top 1000 - JEE Main",
    "Numerous NEET selections in premier medical colleges"
  ];

  return (
    <section id="results" className="py-20 bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Proven <span className="text-[#22C55E]">Results</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Our students consistently achieve top ranks in competitive exams
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-[#1E3A8A]/20 to-[#22C55E]/10 backdrop-blur-sm border border-[#334155] rounded-xl text-center hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#22C55E] to-[#1E3A8A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{achievement.title}</div>
                <div className="text-[#22C55E] font-semibold mb-2">{achievement.subtitle}</div>
                <div className="text-sm text-[#94A3B8]">{achievement.description}</div>
              </div>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Top Achievers</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {topRanks.map((rank, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-[#0F172A]/50 rounded-lg border border-[#1E3A8A]/30"
              >
                <div className="w-8 h-8 bg-[#22C55E]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#22C55E] font-bold text-sm">{index + 1}</span>
                </div>
                <span className="text-[#94A3B8]">{rank}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
