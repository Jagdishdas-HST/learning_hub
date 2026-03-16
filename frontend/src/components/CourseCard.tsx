import React from 'react';
import { Star } from 'lucide-react';

export interface Course {
  id: string;
  title: string;
  provider: string;
  providerColor: string;
  type: string;
  rating: number;
  image?: string;
  bgGradient?: string;
}

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
      <div className="h-36 overflow-hidden">
        {course.image ? (
          <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full" style={{ background: course.bgGradient || 'linear-gradient(135deg, #0056D2, #0F62FE)' }} />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-black flex-shrink-0"
            style={{ backgroundColor: course.providerColor }}>
            {course.provider[0]}
          </div>
          <span className="text-xs font-semibold text-gray-500 truncate">{course.provider}</span>
        </div>
        <h3 className="text-sm font-bold text-gray-900 leading-tight mb-2 line-clamp-2">{course.title}</h3>
        <p className="text-xs text-gray-500 mb-2">{course.type}</p>
        <div className="flex items-center gap-1">
          <Star size={12} className="fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-bold text-gray-800">{course.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;