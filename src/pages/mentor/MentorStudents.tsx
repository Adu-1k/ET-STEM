import React from 'react';
import { DataTable } from '../../components/common/DataTable';
import { GraduationCap, Mail, Phone, CheckCircle } from 'lucide-react';

interface StudentRecord {
  id: string;
  name: string;
  studentId: string;
  hub: string;
  program: string;
  gpa: string;
  attendance: string;
}

export const MentorStudents: React.FC = () => {
  const students: StudentRecord[] = [
    { id: '1', name: 'Abebe Bikila Worku', studentId: 'EAL-STEM-8921', hub: 'Addis Ababa Central Hub', program: 'Avionics & Satellite Eng.', gpa: '3.92', attendance: '98%' },
    { id: '2', name: 'Tigist Alemu Demisse', studentId: 'EAL-STEM-8922', hub: 'Dire Dawa Aviation Hub', program: 'Autonomous Robotics', gpa: '3.88', attendance: '95%' },
    { id: '3', name: 'Yared Kebede Haile', studentId: 'EAL-STEM-8923', hub: 'Bishoftu Aerospace Academy', program: 'Aviation AI & Analytics', gpa: '3.95', attendance: '100%' },
    { id: '4', name: 'Makeda Tadesse Gebre', studentId: 'EAL-STEM-8924', hub: 'Hawassa Regional Hub', program: 'Aerodynamics Fundamentals', gpa: '3.75', attendance: '92%' },
    { id: '5', name: 'Dawit Solomon Assefa', studentId: 'EAL-STEM-8925', hub: 'Bahir Dar Innovation Hub', program: 'Autonomous Robotics', gpa: '3.82', attendance: '96%' },
  ];

  const columns = [
    { header: 'Student ID', accessorKey: 'studentId' as keyof StudentRecord },
    { header: 'Scholar Name', accessorKey: 'name' as keyof StudentRecord },
    { header: 'Enrolled Program', accessorKey: 'program' as keyof StudentRecord },
    { header: 'Regional Hub', accessorKey: 'hub' as keyof StudentRecord },
    { header: 'GPA', accessorKey: 'gpa' as keyof StudentRecord },
    { header: 'Attendance', accessorKey: 'attendance' as keyof StudentRecord },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">Student Roster & Cohort Management</h1>
        <p className="text-xs text-slate-500">View performance, attendance, and project benchmarks for assigned scholars</p>
      </div>

      <DataTable
        title="Active Assigned Scholars"
        subtitle="Filter by student ID, regional hub, or program track"
        data={students}
        columns={columns}
      />
    </div>
  );
};
