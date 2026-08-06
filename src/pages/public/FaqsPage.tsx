import React, { useState } from 'react';
import { MOCK_FAQS } from '../../data/mockData';
import { ChevronDown, ChevronUp, Search, HelpCircle } from 'lucide-react';

export const FaqsPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(MOCK_FAQS.map((f) => f.category)))];

  const filteredFaqs = MOCK_FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10 py-6">
      {/* Banner */}
      <div className="bg-[#0B6B3A] text-white py-14 px-4 sm:px-6 lg:px-8 rounded-b-2xl shadow-sm">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] bg-white/10 px-3 py-1 rounded-md border border-white/20 inline-block">
            Help & Information
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-emerald-100 max-w-3xl mt-3 leading-relaxed">
            Everything you need to know about scholar eligibility, 100% tuition funding, technical curriculum, lab equipment, and program scheduling.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Search & Category Filter Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions or keywords (e.g. eligibility, laptops, schedule, curriculum)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] focus:bg-white transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0B6B3A] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion List */}
        {filteredFaqs.length > 0 ? (
          <div className="space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs transition-all">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between font-bold text-slate-900 text-xs sm:text-sm hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3 pr-4">
                      <span className="text-[10px] font-extrabold px-2 py-0.5 bg-amber-50 text-[#C89B3C] border border-amber-200 rounded shrink-0">
                        {faq.category}
                      </span>
                      <span>{faq.question}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#0B6B3A] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500 space-y-2">
            <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs font-semibold">No questions matched your search query.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-xs text-[#0B6B3A] font-bold underline hover:text-emerald-700"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
