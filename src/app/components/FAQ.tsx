import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is the batch size?",
      answer: "Each batch is limited to 15 students to ensure personal attention and individualized doubt-solving. This small batch size allows for better student-teacher interaction and customized teaching approaches."
    },
    {
      question: "Do you provide study materials?",
      answer: "Yes, comprehensive notes, practice materials, and previous year question papers are provided. All materials are specially curated to cover the complete syllabus for both board exams and competitive exams."
    },
    {
      question: "Are demo classes available?",
      answer: "Yes, students can book a free demo class before enrolling. This allows students to experience the teaching methodology and decide if it's the right fit for them."
    },
    {
      question: "What is the mode of teaching?",
      answer: "We offer both offline and online classes based on student preference. All classes include interactive doubt sessions, regular tests, and personalized performance tracking."
    },
    {
      question: "How long is each batch?",
      answer: "For competitive exam batches, the complete course runs for 1-2 years depending on the student's current level. For Class 11-12, it's aligned with the academic year."
    },
    {
      question: "What is the fee structure?",
      answer: "Fee structure varies based on the course and batch timing. Please contact us for detailed information about fees and available payment plans."
    },
    {
      question: "Do you provide doubt-solving sessions?",
      answer: "Yes, dedicated doubt-solving sessions are conducted regularly. Students can also reach out for individual queries, ensuring no concept remains unclear."
    },
    {
      question: "Are mock tests conducted?",
      answer: "Regular mock tests and chapter-wise tests are conducted to track progress and prepare students for the actual exam pattern and time management."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#1E293B] to-[#0F172A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-[#22C55E]">Questions</span>
          </h2>
          <p className="text-lg text-[#94A3B8]">
            Got questions? We've got answers
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl overflow-hidden hover:border-[#22C55E]/50 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-white pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#22C55E] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-[#94A3B8] leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
