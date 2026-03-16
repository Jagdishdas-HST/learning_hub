import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Is Coursera accredited, and are Coursera certificates recognized by employers?',
    a: 'Coursera partners with top universities and companies to offer courses and certificates. While Coursera itself is not a degree-granting institution, many employer surveys show that professional certificates from companies like Google, IBM, and Meta are highly regarded in hiring decisions.',
  },
  {
    q: 'Is a Coursera certificate worth it?',
    a: 'Yes! Coursera certificates demonstrate job-relevant skills to potential employers. Many learners report landing jobs or promotions after completing Coursera programs, particularly the Professional Certificate series from Google, IBM, and Meta.',
  },
  {
    q: 'What is Coursera Plus, and is it worth it?',
    a: 'Coursera Plus is a subscription that gives you unlimited access to 7,000+ courses, projects, and certificate programs. For learners planning to take multiple courses, it can be a great value compared to paying per course.',
  },
  {
    q: 'Does Coursera offer free online courses?',
    a: 'Yes! Coursera offers a free audit option for most courses, allowing you to access course materials at no cost. You only need to pay if you want a certificate or graded assignments.',
  },
  {
    q: 'What are the most popular courses on Coursera?',
    a: 'The most popular courses include Google Data Analytics, Machine Learning Specialization by Andrew Ng, IBM Data Science Professional Certificate, and Python for Everybody by the University of Michigan.',
  },
  {
    q: 'How can Coursera help me get a job or advance my career?',
    a: 'Coursera offers career-focused Professional Certificate programs designed to prepare you for in-demand roles in 3–6 months. Many programs include interview prep, resume building, and direct connections to hiring employers.',
  },
  {
    q: 'What is Coursera for Business, and how much does it cost?',
    a: 'Coursera for Business is a learning platform for teams and organizations, offering curated content, skill analytics, and managed learning programs. Pricing is based on team size — contact Coursera for enterprise pricing.',
  },
];

const FAQSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F8F9FA]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-gray-200 rounded-xl px-6 shadow-sm">
              <AccordionTrigger className="text-sm font-semibold text-gray-900 text-left hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;