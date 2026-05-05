import { Quote, Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      achievement: "AIR 247, JEE Advanced",
      text: "The personal attention and clarity in concepts helped me improve drastically. Anmol sir's teaching method made complex topics easy to understand.",
      rating: 5
    },
    {
      name: "Priya Patel",
      achievement: "AIR 589, JEE Advanced",
      text: "Best chemistry teacher for competitive exams. The small batch size ensured I could clear all my doubts immediately. Highly recommended!",
      rating: 5
    },
    {
      name: "Arjun Kumar",
      achievement: "Selected in AIIMS Delhi",
      text: "The structured approach and regular tests kept me on track. Sir's dedication to each student's success is unmatched.",
      rating: 5
    },
    {
      name: "Sneha Reddy",
      achievement: "98% in Class 12 Boards",
      text: "Started from Class 11 and the foundation was so strong that both boards and competitive exams became manageable. Thank you sir!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            What <span className="text-[#22C55E]">Students Say</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Success stories from students who achieved their dreams
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-[#334155] rounded-2xl hover:border-[#22C55E]/50 transition-all duration-300 relative overflow-hidden group"
            >
              <Quote className="absolute top-4 right-4 w-16 h-16 text-[#22C55E]/10 group-hover:text-[#22C55E]/20 transition-colors" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#22C55E] text-[#22C55E]" />
                ))}
              </div>

              <p className="text-[#94A3B8] text-lg mb-6 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>

              <div className="border-t border-[#334155] pt-4">
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-[#22C55E]">{testimonial.achievement}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
