import React from 'react';
import { Link } from 'react-router-dom';
import { NewsItem } from '../../types';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface NewsCardProps {
  item: NewsItem;
}

export const NewsCard: React.FC<NewsCardProps> = ({ item }) => {
  return (
    <article className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:border-[#0B6B3A]/40 transition-all flex flex-col group">
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-[#0B6B3A] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
          {item.category}
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center space-x-3 text-xs text-slate-400 mb-2">
            <span className="flex items-center space-x-1">
              <Calendar className="w-3 h-3 text-[#C89B3C]" />
              <span>{item.publishDate}</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1 truncate">
              <User className="w-3 h-3 text-[#0B6B3A]" />
              <span className="truncate">{item.author}</span>
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0B6B3A] transition-colors leading-snug line-clamp-2">
            {item.title}
          </h3>
          <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
            {item.summary}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
          <Link
            to="/news"
            className="inline-flex items-center space-x-1.5 font-semibold text-[#0B6B3A] hover:text-[#08522C]"
          >
            <span>Read Full Announcement</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
