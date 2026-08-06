import React from 'react';
import { useData, useModal } from '../../hooks';
import { Plus, Newspaper, Trash2 } from 'lucide-react';
import { PublishNewsModal } from '../../components/admin/PublishNewsModal';

export const AdminNews: React.FC = () => {
  const { news, deleteNews } = useData();
  const newsModal = useModal(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Newsroom & Press Release Management</h1>
          <p className="text-xs text-slate-500">Publish public announcements, achievements, and media statements</p>
        </div>
        <button
          onClick={newsModal.openModal}
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#0B6B3A] text-white text-xs font-bold rounded-lg hover:bg-[#08522C] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>+ Publish Announcement</span>
        </button>
      </div>

      <div className="space-y-3">
        {news.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs hover:border-emerald-200 transition-colors"
          >
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#0B6B3A] flex items-center justify-center shrink-0 mt-0.5">
                <Newspaper className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#C89B3C] uppercase text-[10px] tracking-wider bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                    {item.category}
                  </span>
                  <span className="text-slate-400 text-[10px]">{item.publishDate}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                <p className="text-slate-500 text-[11px] line-clamp-2">{item.summary}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => deleteNews(item.id)}
                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors flex items-center space-x-1"
                title="Delete News Article"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-[11px] font-semibold">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <PublishNewsModal isOpen={newsModal.isOpen} onClose={newsModal.closeModal} />
    </div>
  );
};
