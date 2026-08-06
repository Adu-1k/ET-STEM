import { MentorRecord } from '../types';
import { ApiClient } from './api/apiClient';

export const mentorService = {
  async getAll(): Promise<MentorRecord[]> {
    try {
      const response = await ApiClient.get<MentorRecord[]>('/mentors');
      return response.data;
    } catch {
      const saved = localStorage.getItem('et_stem_mentors');
      return saved ? JSON.parse(saved) : [];
    }
  },

  async create(data: Omit<MentorRecord, 'id' | 'badge' | 'joinedDate' | 'status'>): Promise<MentorRecord> {
    try {
      const response = await ApiClient.post<MentorRecord>('/mentors', data);
      return response.data;
    } catch {
      const saved = localStorage.getItem('et_stem_mentors');
      const mentors: MentorRecord[] = saved ? JSON.parse(saved) : [];
      const nextNum = mentors.length + 1;
      const formattedNum = String(nextNum).padStart(3, '0');
      const newMentor: MentorRecord = {
        ...data,
        id: `mtr-${Date.now()}`,
        badge: `ET-MENT-${formattedNum}`,
        joinedDate: 'Aug 2026',
        status: 'Active',
      };
      return newMentor;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await ApiClient.delete(`/mentors/${id}`);
    } catch {
      // Local fallback handled by state manager
    }
  },
};
