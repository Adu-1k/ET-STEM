import { StudentRecord } from '../types';
import { ApiClient } from './api/apiClient';

export const studentService = {
  async getAll(): Promise<StudentRecord[]> {
    try {
      const response = await ApiClient.get<StudentRecord[]>('/students');
      return response.data;
    } catch {
      const saved = localStorage.getItem('et_stem_students');
      return saved ? JSON.parse(saved) : [];
    }
  },

  async create(data: Omit<StudentRecord, 'id' | 'studentId' | 'joinedDate' | 'status'>): Promise<StudentRecord> {
    try {
      const response = await ApiClient.post<StudentRecord>('/students', data);
      return response.data;
    } catch {
      const saved = localStorage.getItem('et_stem_students');
      const students: StudentRecord[] = saved ? JSON.parse(saved) : [];
      const nextNum = students.length + 1;
      const formattedNum = String(nextNum).padStart(3, '0');
      const newStudent: StudentRecord = {
        ...data,
        id: `stu-${Date.now()}`,
        studentId: `ET-STEM-2026-${formattedNum}`,
        joinedDate: 'Aug 2026',
        status: 'Active',
      };
      return newStudent;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await ApiClient.delete(`/students/${id}`);
    } catch {
      // Local fallback handled by state manager
    }
  },
};
