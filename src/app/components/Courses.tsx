import { BookOpen, Atom, Beaker, Microscope } from 'lucide-react';

export function Courses() {
  const courses = [
    {
      icon: BookOpen,
      name: "Class 7–10",
      description: "Strong foundation in chemistry concepts with focus on CBSE/ICSE curriculum.",
      highlights: ["Conceptual clarity", "Regular tests", "Interactive sessions"]
    },
    {
      icon: Atom,
      name: "Class 11–12",
      description: "Board + competitive exam preparation with comprehensive coverage.",
      highlights: ["Board exam focus", "JEE/NEET foundation", "Problem-solving skills"]
    },
    {
      icon: Beaker,
      name: "JEE Main & Advanced",
      description: "Complete chemistry preparation for IIT JEE aspirants.",
      highlights: ["Advanced problem solving", "Previous year papers", "Mock tests"]
    },
    {
      icon: Microscope,
      name: "NEET (MBBS)",
      description: "Focused chemistry coaching for medical entrance aspirants.",
      highlights: ["NCERT mastery", "Medical exam pattern", "Quick revision techniques"]
    }
  ];

  return (
    <section id="courses" className="py-20 bg-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Courses <span className="text-[#22C55E]">Offered</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Comprehensive chemistry coaching for every level and competitive exam
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-[#0F172A] to-[#1E293B] border border-[#334155] rounded-2xl hover:border-[#22C55E]/50 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#22C55E] to-[#1E3A8A] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">{course.name}</h3>
                    <p className="text-[#94A3B8] mb-4 leading-relaxed">{course.description}</p>
                    <ul className="space-y-2">
                      {course.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-2 text-[#94A3B8]">
                          <div className="w-1.5 h-1.5 bg-[#22C55E] rounded-full"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
