import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { X, Newspaper, CheckCircle2, Upload } from 'lucide-react';

interface PublishNewsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PublishNewsModal: React.FC<PublishNewsModalProps> = ({ isOpen, onClose }) => {
  const { addNews } = useData();

  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    category: 'Innovation' as const,
    author: 'ET STEM Office',
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=800',
    featured: true,
    content: '',
  });

  const [uploadedFileName, setUploadedFileName] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.summary) return;

    addNews(formData);
    setSuccessMsg(`Announcement "${formData.title}" published successfully!`);

    setTimeout(() => {
      setSuccessMsg('');
      setFormData({
        title: '',
        summary: '',
        category: 'Innovation',
        author: 'ET STEM Office',
        image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=800',
        featured: true,
        content: '',
      });
      setUploadedFileName('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-100 relative animate-in fade-in zoom-in-95 duration-200 my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0B6B3A] flex items-center justify-center shrink-0">
            <Newspaper className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Publish News & Press Announcement</h3>
            <p className="text-xs text-slate-500">Post update for students, mentors, and the public</p>
          </div>
        </div>

        {successMsg ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#0B6B3A] mx-auto animate-bounce" />
            <p className="text-sm font-bold text-slate-900">{successMsg}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Headline Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Cohort 4 Scholars Complete Microchip Tuning Lab"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
                >
                  <option value="Innovation">Innovation</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Achievement">Achievement</option>
                  <option value="Aviation Tech">Aviation Tech</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Author / Office</label>
                <input
                  type="text"
                  placeholder="ET STEM Office"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Summary Lead *</label>
              <textarea
                required
                rows={2}
                placeholder="Brief summary sentence explaining the news article..."
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Full Article Content</label>
              <textarea
                rows={3}
                placeholder="Detailed article body text..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
              />
            </div>

            {/* Simulated File / Image Upload */}
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Featured Image / Attachment</label>
              <div className="border border-dashed border-slate-300 rounded-lg p-3 text-center bg-slate-50 relative hover:bg-slate-100 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Upload className="w-5 h-5 text-[#0B6B3A] mx-auto mb-1" />
                <span className="text-[11px] font-semibold text-slate-600 block">
                  {uploadedFileName ? `Attached: ${uploadedFileName}` : 'Click or Drag & Drop Photo / Document'}
                </span>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-end space-x-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-bold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#0B6B3A] text-white font-bold rounded-lg hover:bg-[#08522C] shadow-xs"
              >
                Publish Announcement
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
