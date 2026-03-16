import React, { useState } from 'react';
import CourseCard, { Course } from './CourseCard';
import { ArrowRight } from 'lucide-react';

const IMG1 = 'https://hstengineer.lon1.digitaloceanspaces.com/generated_projects/ai-generated/771805e5-da15-444d-b51a-361a82a56ac8/product_a215d197.png';
const IMG2 = 'https://hstengineer.lon1.digitaloceanspaces.com/generated_projects/ai-generated/771805e5-da15-444d-b51a-361a82a56ac8/product_15eadf0e.png';
const IMG3 = 'https://hstengineer.lon1.digitaloceanspaces.com/generated_projects/ai-generated/771805e5-da15-444d-b51a-361a82a56ac8/product_36c972a9.png';

const tabs: { label: string; courses: Course[] }[] = [
  {
    label: 'Most popular',
    courses: [
      { id:'1', title:'Google Data Analytics', provider:'Google', providerColor:'#4285F4', type:'Professional Certificate', rating:4.8, image: IMG2 },
      { id:'2', title:'Foundations: Data, Data, Everywhere', provider:'Google', providerColor:'#4285F4', type:'Course', rating:4.8, bgGradient:'linear-gradient(135deg,#4285F4,#1967D2)' },
      { id:'3', title:'Python for Everybody', provider:'University of Michigan', providerColor:'#00274C', type:'Specialization', rating:4.8, bgGradient:'linear-gradient(135deg,#00274C,#1F70C1)' },
      { id:'4', title:'Google Project Management', provider:'Google', providerColor:'#4285F4', type:'Professional Certificate', rating:4.8, image: IMG1 },
      { id:'5', title:'Microsoft Power BI Data Analyst', provider:'Microsoft', providerColor:'#00A4EF', type:'Professional Certificate', rating:4.6, bgGradient:'linear-gradient(135deg,#00A4EF,#0078D4)' },
      { id:'6', title:'Intuit Academy Bookkeeping', provider:'Intuit', providerColor:'#356AE6', type:'Professional Certificate', rating:4.6, bgGradient:'linear-gradient(135deg,#356AE6,#1CB0F6)' },
    ],
  },
  {
    label: 'Weekly spotlight',
    courses: [
      { id:'7', title:'Google AI Essentials', provider:'Google', providerColor:'#4285F4', type:'Course', rating:4.8, image: IMG3 },
      { id:'8', title:'CompTIA Security+ Prep', provider:'CompTIA', providerColor:'#E44D26', type:'Specialization', rating:4.6, bgGradient:'linear-gradient(135deg,#E44D26,#FF6B35)' },
      { id:'9', title:'AWS Cloud Solutions Architect', provider:'Amazon Web Services', providerColor:'#FF9900', type:'Professional Certificate', rating:4.8, bgGradient:'linear-gradient(135deg,#FF9900,#FF6600)' },
      { id:'10', title:'PMP Certification', provider:'Pearson', providerColor:'#0076A8', type:'Specialization', rating:4.6, bgGradient:'linear-gradient(135deg,#0076A8,#00A8CC)' },
      { id:'11', title:'CISSP Security Professional', provider:'ISC²', providerColor:'#004B8D', type:'Specialization', rating:4.8, image: IMG1 },
      { id:'12', title:'Google Prompting Essentials', provider:'Google', providerColor:'#4285F4', type:'Specialization', rating:4.8, bgGradient:'linear-gradient(135deg,#34A853,#0F9D58)' },
    ],
  },
  {
    label: 'In-demand AI skills',
    courses: [
      { id:'13', title:'Google AI', provider:'Google', providerColor:'#4285F4', type:'Professional Certificate', rating:4.8, image: IMG3 },
      { id:'14', title:'Generative AI for Everyone', provider:'DeepLearning.AI', providerColor:'#E44D26', type:'Course', rating:4.8, bgGradient:'linear-gradient(135deg,#E44D26,#C73E1D)' },
      { id:'15', title:'Machine Learning Specialization', provider:'Stanford University', providerColor:'#8C1515', type:'Specialization', rating:4.9, image: IMG2 },
      { id:'16', title:'AI For Business', provider:'University of Pennsylvania', providerColor:'#011F5B', type:'Course', rating:4.7, bgGradient:'linear-gradient(135deg,#011F5B,#003399)' },
      { id:'17', title:'Natural Language Processing', provider:'DeepLearning.AI', providerColor:'#E44D26', type:'Specialization', rating:4.8, bgGradient:'linear-gradient(135deg,#10A37F,#0D8A6A)' },
      { id:'18', title:'AI Ethics & Society', provider:'University of Michigan', providerColor:'#00274C', type:'Course', rating:4.7, bgGradient:'linear-gradient(135deg,#6B46C1,#553C9A)' },
    ],
  },
];

const TrendingCourses: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Trending courses
          </h2>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-[#0056D2] hover:text-[#0D47A1] transition-colors">
            Explore all <ArrowRight size={15} />
          </button>
        </div>

        <div className="flex gap-1 border-b border-gray-200 mb-8">
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
                activeTab === i
                  ? 'border-[#0056D2] text-[#0056D2]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {tabs[activeTab].courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingCourses;