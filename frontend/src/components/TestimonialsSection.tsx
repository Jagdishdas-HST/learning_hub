import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah W.',
    role: 'Data Analyst',
    avatar: 'https://i.pravatar.cc/64?img=1',
    quote: "Coursera's reputation for high-quality content, paired with its flexible structure, made it possible for me to dive into data analytics while managing family, health, and everyday life.",
  },
  {
    name: 'Noeris B.',
    role: 'Software Engineer',
    avatar: 'https://i.pravatar.cc/64?img=5',
    quote: "Coursera rebuilt my confidence and showed me I could dream bigger. It wasn't just about gaining knowledge — it was about believing in my potential again.",
  },
  {
    name: 'Abdullahi M.',
    role: 'Team Lead',
    avatar: 'https://i.pravatar.cc/64?img=8',
    quote: "I now feel more prepared to take on leadership roles and have already started mentoring some of my colleagues.",
  },
  {
    name: 'Anas A.',
    role: 'Research Scientist',
    avatar: 'https://i.pravatar.cc/64?img=12',
    quote: "Learning with Coursera has expanded my professional expertise by giving me access to cutting-edge research, practical tools, and global perspectives.",
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-12 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Why people choose Coursera
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-[#F8F9FA] border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <Quote size={28} className="text-[#0056D2] mb-4 opacity-60" />
              <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;