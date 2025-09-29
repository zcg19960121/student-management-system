export type MenuItem = 'dashboard' | 'students' | 'teachers' | 'classes' | 'grades' | 'attendance' | 'settings';

export interface Student {
  id: string;
  studentId: string;
  name: string;
  gender: '男' | '女';
  birthDate: string;
  class: string;
  grade: string;
  phone: string;
  email: string;
  address: string;
  enrollmentDate: string;
  status: '在读' | '休学' | '退学';
}

export interface Class {
  id: string;
  name: string;
  grade: string;
  teacherId: string;
  teacherName: string;
  studentCount: number;
  room: string;
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  score: number;
  examType: string;
  examDate: string;
  semester: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: '出勤' | '迟到' | '早退' | '缺勤' | '请假';
  remark?: string;
}

export interface Teacher {
  id: string;
  teacherId: string;
  name: string;
  gender: '男' | '女';
  birthDate: string;
  department: string;
  position: string;
  phone: string;
  email: string;
  address: string;
  hireDate: string;
  education: string;
  major: string;
  experience: number;
  salary: number;
  status: '在职' | '离职' | '休假';
  subjects: string[];
}