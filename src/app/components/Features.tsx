import { Users, Heart, Trophy, Star } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Users,
      title: "Small Batch Size (15 Students)",
      description: "Ensures every student gets individual attention and personalized guidance for maximum growth."
    },
    {
      icon: Heart,
      title: "Personal Mentorship",
      description: "Dedicated doubt-solving sessions and continuous performance tracking to keep you on the right path."
    },
    {
      icon: Trophy,
      title: "Consistent Results",
      description: "Multiple top 1000 rankers every year, proving our effective teaching methodology."
    },
    {
      icon: Star,
      title: "Proven Excellence",
      description: "Students achieving top ranks including AIR 55 in JEE Advanced and multiple selections in top IITs."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-[#22C55E]">This Coaching?</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Experience the difference of personalized teaching with proven results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl hover:border-[#22C55E]/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#22C55E]/20 to-[#1E3A8A]/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-[#22C55E]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-[#94A3B8] leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
