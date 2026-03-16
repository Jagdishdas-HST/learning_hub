import React from 'react';

const partners = [
  { name: 'Google', color: '#4285F4' },
  { name: 'IBM', color: '#1F70C1' },
  { name: 'Microsoft', color: '#00A4EF' },
  { name: 'Stanford', color: '#8C1515' },
  { name: 'OpenAI', color: '#10A37F' },
  { name: 'DeepLearning.AI', color: '#E44D26' },
  { name: 'University of Michigan', color: '#00274C' },
  { name: 'Meta', color: '#1877F2' },
  { name: 'Anthropic', color: '#C96442' },
  { name: 'University of Pennsylvania', color: '#011F5B' },
];

const LogoMarquee: React.FC = () => {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-14 bg-[#F8F9FA] border-y border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-gray-600 text-sm font-semibold tracking-wide uppercase">
          Learn from 350+ leading universities and companies
        </p>
      </div>
      <div className="relative flex overflow-hidden">
        <div className="flex gap-10 animate-marquee whitespace-nowrap">
          {doubled.map((p, i) => (
            <div key={i} className="flex items-center gap-2.5 px-6 py-3 bg-white rounded-xl shadow-sm border border-gray-100 flex-shrink-0">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-black"
                style={{ backgroundColor: p.color }}>
                {p.name[0]}
              </div>
              <span className="text-sm font-bold text-gray-700 whitespace-nowrap">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;