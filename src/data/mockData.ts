import { Student, Class, Grade, AttendanceRecord, Teacher } from '../types';

export const mockStudents: Student[] = [
  {
    id: '1',
    studentId: '2024001',
    name: '张三',
    gender: '男',
    birthDate: '2010-05-15',
    class: '1班',
    grade: '六年级',
    phone: '13812345678',
    email: 'zhangsan@example.com',
    address: '北京市朝阳区建国路1号',
    enrollmentDate: '2018-09-01',
    status: '在读'
  },
  {
    id: '2',
    studentId: '2024002',
    name: '李四',
    gender: '女',
    birthDate: '2010-08-22',
    class: '1班',
    grade: '六年级',
    phone: '13987654321',
    email: 'lisi@example.com',
    address: '北京市海淀区中关村大街2号',
    enrollmentDate: '2018-09-01',
    status: '在读'
  },
  {
    id: '3',
    studentId: '2024003',
    name: '王五',
    gender: '男',
    birthDate: '2011-03-10',
    class: '2班',
    grade: '五年级',
    phone: '13555666777',
    email: 'wangwu@example.com',
    address: '北京市东城区王府井大街3号',
    enrollmentDate: '2019-09-01',
    status: '在读'
  },
  {
    id: '4',
    studentId: '2024004',
    name: '赵六',
    gender: '女',
    birthDate: '2011-11-05',
    class: '2班',
    grade: '五年级',
    phone: '13666777888',
    email: 'zhaoliu@example.com',
    address: '北京市西城区西单北大街4号',
    enrollmentDate: '2019-09-01',
    status: '休学'
  },
  {
    id: '5',
    studentId: '2024005',
    name: '孙七',
    gender: '男',
    birthDate: '2012-07-18',
    class: '1班',
    grade: '四年级',
    phone: '13777888999',
    email: 'sunqi@example.com',
    address: '北京市丰台区南三环西路5号',
    enrollmentDate: '2020-09-01',
    status: '在读'
  }
];

export const mockClasses: Class[] = [
  {
    id: '1',
    name: '六年级1班',
    grade: '六年级',
    teacherId: 'T001',
    teacherName: '张老师',
    studentCount: 45,
    room: 'A101'
  },
  {
    id: '2',
    name: '六年级2班',
    grade: '六年级',
    teacherId: 'T002',
    teacherName: '李老师',
    studentCount: 43,
    room: 'A102'
  },
  {
    id: '3',
    name: '五年级1班',
    grade: '五年级',
    teacherId: 'T003',
    teacherName: '王老师',
    studentCount: 42,
    room: 'B101'
  },
  {
    id: '4',
    name: '五年级2班',
    grade: '五年级',
    teacherId: 'T004',
    teacherName: '刘老师',
    studentCount: 44,
    room: 'B102'
  },
  {
    id: '5',
    name: '四年级1班',
    grade: '四年级',
    teacherId: 'T005',
    teacherName: '陈老师',
    studentCount: 40,
    room: 'C101'
  },
  {
    id: '6',
    name: '四年级2班',
    grade: '四年级',
    teacherId: 'T006',
    teacherName: '周老师',
    studentCount: 41,
    room: 'C102'
  }
];

export const mockGrades: Grade[] = [
  {
    id: '1',
    studentId: '2024001',
    studentName: '张三',
    subject: '数学',
    score: 95,
    examType: '期中考试',
    examDate: '2024-05-15',
    semester: '2024-2025第一学期'
  },
  {
    id: '2',
    studentId: '2024001',
    studentName: '张三',
    subject: '语文',
    score: 88,
    examType: '期中考试',
    examDate: '2024-05-16',
    semester: '2024-2025第一学期'
  },
  {
    id: '3',
    studentId: '2024002',
    studentName: '李四',
    subject: '数学',
    score: 92,
    examType: '期中考试',
    examDate: '2024-05-15',
    semester: '2024-2025第一学期'
  },
  {
    id: '4',
    studentId: '2024002',
    studentName: '李四',
    subject: '英语',
    score: 96,
    examType: '期中考试',
    examDate: '2024-05-17',
    semester: '2024-2025第一学期'
  },
  {
    id: '5',
    studentId: '2024003',
    studentName: '王五',
    subject: '数学',
    score: 78,
    examType: '期中考试',
    examDate: '2024-05-15',
    semester: '2024-2025第一学期'
  },
  {
    id: '6',
    studentId: '2024003',
    studentName: '王五',
    subject: '语文',
    score: 85,
    examType: '期中考试',
    examDate: '2024-05-16',
    semester: '2024-2025第一学期'
  }
];

export const mockAttendance: AttendanceRecord[] = [
  {
    id: '1',
    studentId: '2024001',
    studentName: '张三',
    date: '2024-12-20',
    status: '出勤'
  },
  {
    id: '2',
    studentId: '2024002',
    studentName: '李四',
    date: '2024-12-20',
    status: '出勤'
  },
  {
    id: '3',
    studentId: '2024003',
    studentName: '王五',
    date: '2024-12-20',
    status: '迟到',
    remark: '交通拥堵'
  },
  {
    id: '4',
    studentId: '2024004',
    studentName: '赵六',
    date: '2024-12-20',
    status: '请假',
    remark: '身体不适'
  },
  {
    id: '5',
    studentId: '2024005',
    studentName: '孙七',
    date: '2024-12-20',
    status: '出勤'
  },
  {
    id: '6',
    studentId: '2024001',
    studentName: '张三',
    date: '2024-12-19',
    status: '出勤'
  },
  {
    id: '7',
    studentId: '2024002',
    studentName: '李四',
    date: '2024-12-19',
    status: '早退',
    remark: '家庭紧急事务'
  },
  {
    id: '8',
    studentId: '2024003',
    studentName: '王五',
    date: '2024-12-19',
    status: '缺勤'
  }
];

export const mockTeachers: Teacher[] = [
  {
    id: '1',
    teacherId: 'T001',
    name: '张老师',
    gender: '男',
    birthDate: '1980-03-15',
    department: '数学组',
    position: '高级教师',
    phone: '13800138001',
    email: 'zhang.teacher@example.com',
    address: '北京市朝阳区建国路100号',
    hireDate: '2005-09-01',
    education: '本科',
    major: '数学教育',
    experience: 19,
    salary: 12000,
    status: '在职',
    subjects: ['数学', '奥数']
  },
  {
    id: '2',
    teacherId: 'T002',
    name: '李老师',
    gender: '女',
    birthDate: '1982-07-22',
    department: '语文组',
    position: '一级教师',
    phone: '13800138002',
    email: 'li.teacher@example.com',
    address: '北京市海淀区中关村大街200号',
    hireDate: '2008-08-15',
    education: '硕士',
    major: '汉语言文学',
    experience: 16,
    salary: 11000,
    status: '在职',
    subjects: ['语文', '写作']
  },
  {
    id: '3',
    teacherId: 'T003',
    name: '王老师',
    gender: '男',
    birthDate: '1978-11-10',
    department: '英语组',
    position: '特级教师',
    phone: '13800138003',
    email: 'wang.teacher@example.com',
    address: '北京市东城区王府井大街300号',
    hireDate: '2003-03-01',
    education: '硕士',
    major: '英语教育',
    experience: 21,
    salary: 15000,
    status: '在职',
    subjects: ['英语', '口语']
  },
  {
    id: '4',
    teacherId: 'T004',
    name: '刘老师',
    gender: '女',
    birthDate: '1985-05-18',
    department: '物理组',
    position: '二级教师',
    phone: '13800138004',
    email: 'liu.teacher@example.com',
    address: '北京市西城区西单北大街400号',
    hireDate: '2010-09-01',
    education: '本科',
    major: '物理学',
    experience: 14,
    salary: 9000,
    status: '在职',
    subjects: ['物理', '科学']
  },
  {
    id: '5',
    teacherId: 'T005',
    name: '陈老师',
    gender: '女',
    birthDate: '1988-09-05',
    department: '化学组',
    position: '一级教师',
    phone: '13800138005',
    email: 'chen.teacher@example.com',
    address: '北京市丰台区南三环西路500号',
    hireDate: '2012-07-15',
    education: '硕士',
    major: '化学教育',
    experience: 12,
    salary: 10000,
    status: '休假',
    subjects: ['化学', '生物']
  }
];