import React from 'react';

const stats = [
  { value: '40M+', label: 'Learners worldwide', color: '#0056D2' },
  { value: '350+', label: 'Leading universities & companies', color: '#0F62FE' },
  { value: '7,000+', label: 'Courses & specializations', color: '#0056D2' },
  { value: '91%', label: 'Positive career outcomes', color: '#24A148' },
];

const StatsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F0F7FF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            91% of learners achieved a positive career outcome
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            They reported new job opportunities, increased knowledge, and improved work performance.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-4xl md:text-5xl font-black mb-3" style={{ color: stat.color, fontFamily: 'Montserrat, sans-serif' }}>
                {stat.value}
              </div>
              <p className="text-gray-600 text-sm font-medium leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;