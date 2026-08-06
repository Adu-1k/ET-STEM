import React from 'react';
import { MOCK_MESSAGES } from '../../data/mockData';
import { MessageSquare, Send } from 'lucide-react';

export const MentorMessages: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Scholar Communications & Q&A</h1>
          <p className="text-xs text-slate-500">Answer student questions regarding microcontroller labs and drone flight code</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs divide-y divide-slate-100">
        {MOCK_MESSAGES.map((msg) => (
          <div key={msg.id} className="p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{msg.senderName}</h4>
                <p className="text-xs font-semibold text-[#0B6B3A]">{msg.subject}</p>
                <p className="text-xs text-slate-600 mt-1">{msg.snippet}</p>
              </div>
              <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
