import { useState } from 'react';
import { Send, Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', course: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Get in <span className="text-[#22C55E]">Touch</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Book your free demo class today. Limited seats available!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
              <p className="text-[#94A3B8] mb-6">
                Reach out to us for any queries or to book a demo class
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-[#22C55E]/20 to-[#1E3A8A]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#22C55E]" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Phone</div>
                  <a href="tel:+919876543210" className="text-[#94A3B8] hover:text-[#22C55E] transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-[#22C55E]/20 to-[#1E3A8A]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#22C55E]" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Email</div>
                  <a href="mailto:anmoldaschemistry@gmail.com" className="text-[#94A3B8] hover:text-[#22C55E] transition-colors">
                    anmoldaschemistry@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-[#22C55E]/20 to-[#1E3A8A]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#22C55E]" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Location</div>
                  <div className="text-[#94A3B8]">
                    Teaching Center, Your City, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-[#22C55E]/20 to-[#1E3A8A]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-[#22C55E]" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Office Hours</div>
                  <div className="text-[#94A3B8]">
                    Mon - Sat: 9:00 AM - 8:00 PM<br />
                    Sunday: By appointment
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-[#334155] rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Book a Demo Class</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0F172A] border border-[#334155] rounded-lg text-white placeholder-[#64748B] focus:outline-none focus:border-[#22C55E] transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0F172A] border border-[#334155] rounded-lg text-white placeholder-[#64748B] focus:outline-none focus:border-[#22C55E] transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0F172A] border border-[#334155] rounded-lg text-white placeholder-[#64748B] focus:outline-none focus:border-[#22C55E] transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-2">
                  Course Interested In *
                </label>
                <select
                  required
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0F172A] border border-[#334155] rounded-lg text-white focus:outline-none focus:border-[#22C55E] transition-colors"
                >
                  <option value="">Select a course</option>
                  <option value="class-7-10">Class 7-10</option>
                  <option value="class-11-12">Class 11-12</option>
                  <option value="jee">JEE Main & Advanced</option>
                  <option value="neet">NEET (MBBS)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0F172A] border border-[#334155] rounded-lg text-white placeholder-[#64748B] focus:outline-none focus:border-[#22C55E] transition-colors resize-none"
                  placeholder="Any specific questions or requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-[#22C55E] text-white rounded-lg hover:bg-[#16A34A] transition-all duration-300 flex items-center justify-center gap-2 font-semibold"
              >
                Book Demo Class
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
