import React from 'react';
import { DataTable } from '../../components/common/DataTable';

export const AdminUsers: React.FC = () => {
  const users = [
    { id: '1', name: 'Abebe Bikila Worku', email: 'abebe.b@stem.ethiopianairlines.com', role: 'Student', status: 'Active', date: 'Sept 2025' },
    { id: '2', name: 'Dr. Bethlehem Tadesse', email: 'bethlehem.t@ethiopianairlines.com', role: 'Mentor', status: 'Active', date: 'March 2024' },
    { id: '3', name: 'Eng. Solomon Haile', email: 'solomon.h@ethiopianairlines.com', role: 'Admin', status: 'Active', date: 'Jan 2024' },
  ];

  const columns = [
    { header: 'Full Name', accessorKey: 'name' as const },
    { header: 'Email Address', accessorKey: 'email' as const },
    { header: 'Platform Role', accessorKey: 'role' as const },
    { header: 'Account Status', accessorKey: 'status' as const },
    { header: 'Joined Date', accessorKey: 'date' as const },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">All Platform Accounts</h1>
        <p className="text-xs text-slate-500">Manage security permissions and user access for students, faculty, and admins</p>
      </div>

      <DataTable
        title="User Access Registry"
        data={users}
        columns={columns}
      />
    </div>
  );
};
