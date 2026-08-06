export type UserRole = 'guest' | 'student' | 'mentor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  region?: string;
  hubLocation?: string;
  enrolledProgram?: string;
  studentId?: string;
  badgeNumber?: string;
  phone?: string;
  bio?: string;
  joinedDate: string;
}

export interface Program {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  description: string;
  duration?: string;
  eligibility?: string;
  hubLocations?: string[];
  enrolledStudents?: number;
  capacity?: number;
  featured?: boolean;
  image: string;
  outcomes: string[];
}

export interface CourseModule {
  id: string;
  programId: string;
  title: string;
  code: string;
  instructor: string;
  progress: number; // percentage for student
  totalLessons: number;
  completedLessons: number;
  nextSession: string;
  status: 'Active' | 'Upcoming' | 'Completed';
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'PDF Guide' | 'Video Lecture' | 'Cad Schematic' | 'Dataset' | 'Code Lab';
  category: string;
  author: string;
  dateAdded: string;
  fileSize: string;
  url: string;
}

export interface Assignment {
  id: string;
  courseTitle: string;
  title: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Graded' | 'Overdue';
  score?: string;
  maxScore: string;
  feedback?: string;
}

export interface GradeItem {
  id: string;
  courseCode: string;
  courseName: string;
  grade: string;
  score: number;
  credits: number;
  semester: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Hackathon' | 'Workshop' | 'Exhibition' | 'Guest Lecture' | 'Flight Simulator Lab';
  organizer: string;
  registeredCount: number;
  isVirtual: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issueDate: string;
  certificateId: string;
  issuer: string;
  gradeAchieved: string;
  downloadUrl: string;
}

export interface MessageItem {
  id: string;
  senderName: string;
  senderRole: string;
  senderAvatar?: string;
  subject: string;
  snippet: string;
  timestamp: string;
  read: boolean;
  priority: 'High' | 'Normal' | 'Urgent';
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: 'Innovation' | 'Admissions' | 'Partnership' | 'Achievement' | 'Aviation Tech';
  publishDate: string;
  author: string;
  image: string;
  featured: boolean;
  content: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  schoolOrOrg: string;
  batchYear: string;
  avatar?: string;
}

export interface Partner {
  id: string;
  name: string;
  category: string;
  logoText: string;
  website: string;
}

export interface StatItem {
  label: string;
  value: string;
  change?: string;
  iconName: string;
}

export interface StudentRecord {
  id: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  highSchool: string;
  region: string;
  hub: string;
  program: string;
  cohort: string;
  joinedDate: string;
  status: 'Active' | 'Graduated' | 'On Leave';
}

export interface MentorRecord {
  id: string;
  badge: string;
  name: string;
  email: string;
  phone: string;
  dept: string;
  hub: string;
  count: string;
  joinedDate: string;
  status: 'Active' | 'On Leave';
}

export interface AdmissionsApplicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  school: string;
  region: string;
  mathScore: string;
  physicsScore: string;
  cohort: string;
  appliedDate: string;
  status: 'Under Review' | 'Accepted' | 'Rejected';
}

export interface GalleryPhotoRecord {
  id: string;
  title: string;
  cohort: string;
  year: string;
  category: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
