import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  StudentRecord,
  MentorRecord,
  AdmissionsApplicant,
  NewsItem,
  GalleryPhotoRecord,
  EventItem,
  ResourceItem,
} from '../types';
import { MOCK_NEWS, MOCK_RESOURCES, MOCK_EVENTS } from '../data/mockData';

const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-1',
    studentId: 'ET-STEM-2026-001',
    name: 'Abebe Bikila Worku',
    email: 'abebe.b@stem.ethiopianairlines.com',
    phone: '+251 91 123 4567',
    highSchool: 'Menelik II Senior Secondary',
    region: 'Addis Ababa',
    hub: 'Addis Ababa Central Hub',
    program: 'Software Track',
    cohort: 'Cohort 4 (2026)',
    joinedDate: 'Sept 2025',
    status: 'Active',
  },
  {
    id: 'stu-2',
    studentId: 'ET-STEM-2026-002',
    name: 'Tigist Alemu Demisse',
    email: 'tigist.a@stem.ethiopianairlines.com',
    phone: '+251 92 234 5678',
    highSchool: 'Hawassa Comprehensive School',
    region: 'Sidama',
    hub: 'Hawassa Regional STEM Center',
    program: 'Hardware Track',
    cohort: 'Cohort 4 (2026)',
    joinedDate: 'Sept 2025',
    status: 'Active',
  },
  {
    id: 'stu-3',
    studentId: 'ET-STEM-2026-003',
    name: 'Yared Kebede Haile',
    email: 'yared.k@stem.ethiopianairlines.com',
    phone: '+251 93 345 6789',
    highSchool: 'Bishoftu Special STEM High',
    region: 'Oromia',
    hub: 'Bishoftu Aerospace Academy',
    program: 'AI & Data',
    cohort: 'Cohort 4 (2026)',
    joinedDate: 'Sept 2025',
    status: 'Active',
  },
  {
    id: 'stu-4',
    studentId: 'ET-STEM-2025-014',
    name: 'Aster Melaku Tilahun',
    email: 'aster.m@stem.ethiopianairlines.com',
    phone: '+251 94 456 7890',
    highSchool: 'Dire Dawa Secondary School',
    region: 'Dire Dawa',
    hub: 'Dire Dawa Innovation Lab',
    program: 'Robotics',
    cohort: 'Cohort 3 (2025)',
    joinedDate: 'Sept 2024',
    status: 'Graduated',
  },
  {
    id: 'stu-5',
    studentId: 'ET-STEM-2026-005',
    name: 'Henok Solomon Fikru',
    email: 'henok.s@stem.ethiopianairlines.com',
    phone: '+251 95 567 8901',
    highSchool: 'Bahir Dar STEM Secondary',
    region: 'Amhara',
    hub: 'Bahir Dar STEM Hub',
    program: 'Software Track',
    cohort: 'Cohort 4 (2026)',
    joinedDate: 'Sept 2025',
    status: 'Active',
  },
];

const INITIAL_MENTORS: MentorRecord[] = [
  {
    id: 'mtr-1',
    badge: 'ET-MENT-001',
    name: 'Dr. Bethlehem Tadesse',
    email: 'bethlehem.t@ethiopianairlines.com',
    phone: '+251 91 888 7766',
    dept: 'Avionics & Flight Hardware',
    hub: 'Bishoftu Aerospace Academy',
    count: '7 Scholars',
    joinedDate: 'March 2024',
    status: 'Active',
  },
  {
    id: 'mtr-2',
    badge: 'ET-MENT-002',
    name: 'Eng. Dawit Assefa',
    email: 'dawit.a@ethiopianairlines.com',
    phone: '+251 92 777 6655',
    dept: 'Software & Cloud Engineering',
    hub: 'Addis Ababa Central Hub',
    count: '8 Scholars',
    joinedDate: 'Jan 2024',
    status: 'Active',
  },
  {
    id: 'mtr-3',
    badge: 'ET-MENT-003',
    name: 'Eng. Meron Tesfaye',
    email: 'meron.t@ethiopianairlines.com',
    phone: '+251 93 666 5544',
    dept: 'Robotics & Control Systems',
    hub: 'Hawassa Regional STEM Center',
    count: '6 Scholars',
    joinedDate: 'June 2024',
    status: 'Active',
  },
  {
    id: 'mtr-4',
    badge: 'ET-MENT-004',
    name: 'Dr. Kassahun Redda',
    email: 'kassahun.r@ethiopianairlines.com',
    phone: '+251 94 555 4433',
    dept: 'AI & Machine Learning Research',
    hub: 'Addis Ababa Central Hub',
    count: '7 Scholars',
    joinedDate: 'Feb 2025',
    status: 'Active',
  },
];

const INITIAL_APPLICANTS: AdmissionsApplicant[] = [
  {
    id: 'app-1',
    name: 'Kaleb Girma Tadesse',
    email: 'kaleb.girma@gmail.com',
    phone: '+251 91 999 1122',
    school: 'Menelik II Senior Secondary',
    region: 'Addis Ababa',
    mathScore: '94%',
    physicsScore: '92%',
    cohort: 'Cohort 4 (2026)',
    appliedDate: 'Aug 1, 2026',
    status: 'Under Review',
  },
  {
    id: 'app-2',
    name: 'Saba Hailu Gebre',
    email: 'saba.hailu@gmail.com',
    phone: '+251 92 888 2233',
    school: 'Hawassa Secondary School',
    region: 'Sidama',
    mathScore: '96%',
    physicsScore: '98%',
    cohort: 'Cohort 4 (2026)',
    appliedDate: 'Jul 28, 2026',
    status: 'Accepted',
  },
  {
    id: 'app-3',
    name: 'Robel Solomon Workineh',
    email: 'robel.s@gmail.com',
    phone: '+251 93 777 3344',
    school: 'General Wingate School',
    region: 'Addis Ababa',
    mathScore: '89%',
    physicsScore: '91%',
    cohort: 'Cohort 4 (2026)',
    appliedDate: 'Aug 3, 2026',
    status: 'Under Review',
  },
  {
    id: 'app-4',
    name: 'Frehiwot Belay Abera',
    email: 'frehiwot.b@gmail.com',
    phone: '+251 94 666 4455',
    school: 'Mekelle Special High School',
    region: 'Tigray',
    mathScore: '95%',
    physicsScore: '94%',
    cohort: 'Cohort 4 (2026)',
    appliedDate: 'Aug 4, 2026',
    status: 'Under Review',
  },
];

interface DataContextType {
  students: StudentRecord[];
  mentors: MentorRecord[];
  applicants: AdmissionsApplicant[];
  news: NewsItem[];
  events: EventItem[];
  resources: ResourceItem[];
  registerStudent: (student: Omit<StudentRecord, 'id' | 'studentId' | 'joinedDate' | 'status'>) => void;
  updateStudent: (id: string, data: Partial<StudentRecord>) => void;
  deleteStudent: (id: string) => void;
  registerMentor: (mentor: Omit<MentorRecord, 'id' | 'badge' | 'joinedDate' | 'status'>) => void;
  updateMentor: (id: string, data: Partial<MentorRecord>) => void;
  deleteMentor: (id: string) => void;
  updateApplicantStatus: (id: string, status: 'Under Review' | 'Accepted' | 'Rejected') => void;
  addApplicant: (applicant: Omit<AdmissionsApplicant, 'id' | 'appliedDate' | 'status'>) => void;
  addNews: (newsItem: Omit<NewsItem, 'id' | 'publishDate'>) => void;
  deleteNews: (id: string) => void;
  addEvent: (eventItem: Omit<EventItem, 'id' | 'registeredCount'>) => void;
  deleteEvent: (id: string) => void;
  addResource: (resource: Omit<ResourceItem, 'id' | 'dateAdded'>) => void;
  deleteResource: (id: string) => void;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<StudentRecord[]>(() => {
    const saved = localStorage.getItem('et_stem_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [mentors, setMentors] = useState<MentorRecord[]>(() => {
    const saved = localStorage.getItem('et_stem_mentors');
    return saved ? JSON.parse(saved) : INITIAL_MENTORS;
  });

  const [applicants, setApplicants] = useState<AdmissionsApplicant[]>(() => {
    const saved = localStorage.getItem('et_stem_applicants');
    return saved ? JSON.parse(saved) : INITIAL_APPLICANTS;
  });

  const [news, setNews] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem('et_stem_news');
    return saved ? JSON.parse(saved) : MOCK_NEWS;
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem('et_stem_events');
    return saved ? JSON.parse(saved) : MOCK_EVENTS;
  });

  const [resources, setResources] = useState<ResourceItem[]>(() => {
    const saved = localStorage.getItem('et_stem_resources');
    return saved ? JSON.parse(saved) : MOCK_RESOURCES;
  });

  useEffect(() => {
    localStorage.setItem('et_stem_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('et_stem_mentors', JSON.stringify(mentors));
  }, [mentors]);

  useEffect(() => {
    localStorage.setItem('et_stem_applicants', JSON.stringify(applicants));
  }, [applicants]);

  useEffect(() => {
    localStorage.setItem('et_stem_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('et_stem_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('et_stem_resources', JSON.stringify(resources));
  }, [resources]);

  const registerStudent = (data: Omit<StudentRecord, 'id' | 'studentId' | 'joinedDate' | 'status'>) => {
    const nextNum = students.length + 1;
    const formattedNum = String(nextNum).padStart(3, '0');
    const newStudent: StudentRecord = {
      ...data,
      id: `stu-${Date.now()}`,
      studentId: `ET-STEM-2026-${formattedNum}`,
      joinedDate: 'Aug 2026',
      status: 'Active',
    };
    setStudents((prev) => [newStudent, ...prev]);
  };

  const updateStudent = (id: string, data: Partial<StudentRecord>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const registerMentor = (data: Omit<MentorRecord, 'id' | 'badge' | 'joinedDate' | 'status'>) => {
    const nextNum = mentors.length + 1;
    const formattedNum = String(nextNum).padStart(3, '0');
    const newMentor: MentorRecord = {
      ...data,
      id: `mtr-${Date.now()}`,
      badge: `ET-MENT-${formattedNum}`,
      joinedDate: 'Aug 2026',
      status: 'Active',
    };
    setMentors((prev) => [newMentor, ...prev]);
  };

  const updateMentor = (id: string, data: Partial<MentorRecord>) => {
    setMentors((prev) => prev.map((m) => (m.id === id ? { ...m, ...data } : m)));
  };

  const deleteMentor = (id: string) => {
    setMentors((prev) => prev.filter((m) => m.id !== id));
  };

  const updateApplicantStatus = (id: string, status: 'Under Review' | 'Accepted' | 'Rejected') => {
    setApplicants((prev) =>
      prev.map((app) => {
        if (app.id === id) {
          // If accepted, auto-register as student if not already in students list
          if (status === 'Accepted' && app.status !== 'Accepted') {
            registerStudent({
              name: app.name,
              email: app.email,
              phone: app.phone,
              highSchool: app.school,
              region: app.region,
              hub: 'Addis Ababa Central Hub',
              program: 'Software Track',
              cohort: app.cohort || 'Cohort 4 (2026)',
            });
          }
          return { ...app, status };
        }
        return app;
      })
    );
  };

  const addApplicant = (data: Omit<AdmissionsApplicant, 'id' | 'appliedDate' | 'status'>) => {
    const newApp: AdmissionsApplicant = {
      ...data,
      id: `app-${Date.now()}`,
      appliedDate: 'Aug 2026',
      status: 'Under Review',
    };
    setApplicants((prev) => [newApp, ...prev]);
  };

  const addNews = (data: Omit<NewsItem, 'id' | 'publishDate'>) => {
    const newItem: NewsItem = {
      ...data,
      id: `news-${Date.now()}`,
      publishDate: 'August 5, 2026',
    };
    setNews((prev) => [newItem, ...prev]);
  };

  const deleteNews = (id: string) => {
    setNews((prev) => prev.filter((n) => n.id !== id));
  };

  const addEvent = (data: Omit<EventItem, 'id' | 'registeredCount'>) => {
    const newEv: EventItem = {
      ...data,
      id: `ev-${Date.now()}`,
      registeredCount: 0,
    };
    setEvents((prev) => [newEv, ...prev]);
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const addResource = (data: Omit<ResourceItem, 'id' | 'dateAdded'>) => {
    const newRes: ResourceItem = {
      ...data,
      id: `res-${Date.now()}`,
      dateAdded: 'August 2026',
    };
    setResources((prev) => [newRes, ...prev]);
  };

  const deleteResource = (id: string) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        students,
        mentors,
        applicants,
        news,
        events,
        resources,
        registerStudent,
        updateStudent,
        deleteStudent,
        registerMentor,
        updateMentor,
        deleteMentor,
        updateApplicantStatus,
        addApplicant,
        addNews,
        deleteNews,
        addEvent,
        deleteEvent,
        addResource,
        deleteResource,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
