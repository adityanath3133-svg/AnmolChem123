import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] border-t border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#22C55E] to-[#1E3A8A] rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Anmol Das Chemistry</span>
            </div>
            <p className="text-[#94A3B8] mb-4 max-w-md">
              Excellence in chemistry education with personalized mentorship for competitive exams. Small batches, proven results, dedicated teaching.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <Phone className="w-4 h-4 text-[#22C55E]" />
                <a href="tel:+919876543210" className="hover:text-[#22C55E] transition-colors">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <Mail className="w-4 h-4 text-[#22C55E]" />
                <a href="mailto:anmoldaschemistry@gmail.com" className="hover:text-[#22C55E] transition-colors">
                  anmoldaschemistry@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <MapPin className="w-4 h-4 text-[#22C55E]" />
                <span>Teaching Center, Your City, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-[#94A3B8] hover:text-[#22C55E] transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('courses')}
                  className="text-[#94A3B8] hover:text-[#22C55E] transition-colors"
                >
                  Courses
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('results')}
                  className="text-[#94A3B8] hover:text-[#22C55E] transition-colors"
                >
                  Results
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-[#94A3B8] hover:text-[#22C55E] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Courses</h3>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>Class 7-10</li>
              <li>Class 11-12</li>
              <li>JEE Main & Advanced</li>
              <li>NEET (MBBS)</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#334155] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#94A3B8] text-sm text-center md:text-left">
              © {currentYear} Anmol Das Chemistry Coaching. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-[#94A3B8]">
              <button className="hover:text-[#22C55E] transition-colors">Privacy Policy</button>
              <button className="hover:text-[#22C55E] transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
