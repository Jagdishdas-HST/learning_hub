import React from 'react';
import { Twitter, Linkedin, Youtube, Instagram, Facebook } from 'lucide-react';

const footerLinks = {
  Skills: ['Artificial Intelligence (AI)', 'Cybersecurity', 'English Speaking', 'Generative AI (GenAI)', 'Microsoft Excel', 'Project Management', 'Python'],
  'Certificates & Programs': ['Google Cybersecurity Certificate', 'Google UX Design Certificate', 'IBM Data Analyst Certificate', 'Machine Learning Certificate', 'Microsoft Power BI Data Analyst', 'UI/UX Design Certificate'],
  'Industries & Careers': ['Business', 'Computer Science', 'Engineering', 'Finance', 'Healthcare', 'Human Resources', 'Information Technology', 'Marketing'],
  'Career Resources': ['How Does Cryptocurrency Work?', 'How to Learn AI', 'Popular Cybersecurity Certifications', 'Preparing for PMP Certification', 'Signs You Will Get the Job', 'What Is Artificial Intelligence?'],
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-black text-gray-900 mb-4 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-gray-600 text-sm hover:text-[#0056D2] transition-colors hover:underline">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="text-2xl font-black text-[#0056D2]" style={{ fontFamily: 'Montserrat, sans-serif' }}>coursera</span>
            <p className="text-xs text-gray-400">© 2026 Coursera Inc. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-3">
            {[Facebook, Linkedin, Twitter, Youtube, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-[#0056D2] hover:text-white transition-all duration-200">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;