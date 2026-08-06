import React from 'react';
import { MOCK_MESSAGES } from '../../data/mockData';
import { MessageSquare, Send } from 'lucide-react';

export const StudentMessages: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Mentor & Directorate Messages</h1>
          <p className="text-xs text-slate-500">Direct communication with faculty mentors and competition coordinators</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs divide-y divide-slate-100">
        {MOCK_MESSAGES.map((msg) => (
          <div key={msg.id} className={`p-4 hover:bg-slate-50 transition-colors ${!msg.read ? 'bg-emerald-50/30' : ''}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-full bg-[#0B6B3A] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {msg.senderName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-bold text-slate-900">{msg.senderName}</h4>
                    <span className="text-[10px] text-slate-400">({msg.senderRole})</span>
                  </div>
                  <h5 className="text-xs font-semibold text-[#0B6B3A] mt-0.5">{msg.subject}</h5>
                  <p className="text-xs text-slate-600 mt-1">{msg.snippet}</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 font-medium shrink-0">{msg.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
