import React from 'react';
import { useData, useModal } from '../../hooks';
import { DataTable, Column } from '../../components/common/DataTable';
import { MentorRecord } from '../../types';
import { UserCheck } from 'lucide-react';
import { RegisterMentorModal } from '../../components/admin/RegisterMentorModal';

export const AdminMentors: React.FC = () => {
  const { mentors } = useData();
  const registerModal = useModal(false);

  const columns: Column<MentorRecord>[] = [
    { header: 'Badge Number', accessorKey: 'badge' },
    { header: 'Faculty Mentor Name', accessorKey: 'name' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Corporate Specialization', accessorKey: 'dept' },
    { header: 'Assigned STEM Hub', accessorKey: 'hub' },
    { header: 'Scholars Mentored', accessorKey: 'count' },
    { header: 'Status', accessorKey: 'status' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Faculty & Mentor Registry</h1>
          <p className="text-xs text-slate-500">Ethiopian Airlines aerospace engineers and university faculty instructing STEM tracks ({mentors.length} Total)</p>
        </div>
        <button
          onClick={registerModal.openModal}
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#C89B3C] text-slate-900 text-xs font-bold rounded-lg hover:bg-[#b08732] shadow-xs transition-colors shrink-0"
        >
          <UserCheck className="w-4 h-4" />
          <span>+ Register New Mentor</span>
        </button>
      </div>

      <DataTable title="Faculty & Mentor Directory" data={mentors} columns={columns} />

      <RegisterMentorModal isOpen={registerModal.isOpen} onClose={registerModal.closeModal} />
    </div>
  );
};
