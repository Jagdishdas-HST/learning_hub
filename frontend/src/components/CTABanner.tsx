import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';

const CTABanner: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0056D2 0%, #0F62FE 50%, #003A8C 100%)' }}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-2 text-xs font-bold mb-6 uppercase tracking-wider">
          <Zap size={12} /> Limited time offer — 40% off Coursera Plus
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Ready to launch<br />your next chapter?
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
          Get full access to 7,000+ world-class courses, hands-on projects, and job-ready certificates — all in one subscription.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="flex items-center gap-2 px-8 py-4 bg-white text-[#0056D2] font-black rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 text-sm">
            Start Learning for Free <ArrowRight size={16} />
          </button>
          <button className="px-8 py-4 bg-white/10 border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/20 transition-all text-sm">
            Explore Coursera Plus
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;