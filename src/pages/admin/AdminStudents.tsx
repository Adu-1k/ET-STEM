import React from 'react';
import { useData, useModal } from '../../hooks';
import { DataTable, Column } from '../../components/common/DataTable';
import { StudentRecord } from '../../types';
import { UserPlus } from 'lucide-react';
import { RegisterStudentModal } from '../../components/admin/RegisterStudentModal';

export const AdminStudents: React.FC = () => {
  const { students } = useData();
  const registerModal = useModal(false);

  const columns: Column<StudentRecord>[] = [
    { header: 'Student ID', accessorKey: 'studentId' },
    { header: 'Full Name', accessorKey: 'name' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Regional Hub', accessorKey: 'hub' },
    { header: 'Enrolled Track', accessorKey: 'program' },
    { header: 'Cohort', accessorKey: 'cohort' },
    { header: 'Status', accessorKey: 'status' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">National High School Scholar Directory</h1>
          <p className="text-xs text-slate-500">Comprehensive database of all active high school scholars across Ethiopia ({students.length} Total)</p>
        </div>
        <button
          onClick={registerModal.openModal}
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#0B6B3A] text-white text-xs font-bold rounded-lg hover:bg-[#08522C] shadow-xs transition-colors shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Register New Scholar</span>
        </button>
      </div>

      <DataTable title="Enrolled Scholars Directory" data={students} columns={columns} />

      <RegisterStudentModal isOpen={registerModal.isOpen} onClose={registerModal.closeModal} />
    </div>
  );
};
