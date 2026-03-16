import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';

const HERO_IMG = 'https://hstengineer.lon1.digitaloceanspaces.com/generated_projects/ai-generated/771805e5-da15-444d-b51a-361a82a56ac8/hero_d353e691.png';

const HeroSection: React.FC = () => {
  const [search, setSearch] = useState('');

  return (
    <section
      className="relative w-full min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url('${HERO_IMG}')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-[#0056D2]/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex flex-col justify-center pt-28 pb-20">
        <div className="fade-in-up max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-200 rounded-full px-4 py-1.5 text-xs font-semibold mb-6 backdrop-blur-sm">
            🎉 40% off 3 months of Coursera Plus — offer ends soon!
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white drop-shadow-2xl tracking-tight leading-[1.05] mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Learn without<br />limits
          </h1>

          <p className="text-lg md:text-xl text-white/85 mb-8 max-w-xl leading-relaxed drop-shadow-lg">
            Join 40+ million learners. Start, switch, or advance your career with courses from Google, IBM, Microsoft, and 350+ top universities.
          </p>

          <div className="flex w-full max-w-2xl bg-white rounded-full shadow-2xl overflow-hidden mb-8 border border-white/20">
            <Search size={18} className="ml-5 text-gray-400 self-center flex-shrink-0" />
            <input
              className="flex-1 px-4 py-4 text-gray-800 outline-none text-sm font-medium"
              placeholder="What do you want to learn?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-[#0056D2] text-white px-7 py-4 text-sm font-bold hover:bg-[#0D47A1] transition-colors">
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 px-7 py-3.5 bg-[#0056D2] text-white font-bold rounded-lg hover:bg-[#0D47A1] transition-all hover:shadow-2xl hover:scale-105 text-sm">
              Join for Free <ArrowRight size={16} />
            </button>
            <button className="px-7 py-3.5 bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-all text-sm">
              Try Coursera for Business
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-14">
          {[
            { icon: '🎓', label: 'Launch a new career' },
            { icon: '💼', label: 'Try Coursera for Business' },
            { icon: '🏛️', label: 'Earn a degree' },
          ].map(item => (
            <button key={item.label} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-white/20 transition-all">
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;