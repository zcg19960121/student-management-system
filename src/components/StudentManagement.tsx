import React, { useState } from 'react';
import { Search, Plus, Download, Upload, CreditCard as Edit, Trash2, MoreHorizontal } from 'lucide-react';
import Breadcrumb from './common/Breadcrumb';
import Table from './common/Table';
import Modal from './common/Modal';
import StudentForm from './forms/StudentForm';
import ConfirmDialog from './common/ConfirmDialog';
import { Student } from '../types';
import { mockStudents } from '../data/mockData';

const StudentManagement: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>(mockStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; student: Student | null }>({
    show: false,
    student: null,
  });
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterStudents(term, selectedGrade, selectedClass);
  };

  const handleGradeFilter = (grade: string) => {
    setSelectedGrade(grade);
    filterStudents(searchTerm, grade, selectedClass);
  };

  const handleClassFilter = (className: string) => {
    setSelectedClass(className);
    filterStudents(searchTerm, selectedGrade, className);
  };

  const filterStudents = (term: string, grade: string, className: string) => {
    let filtered = students.filter(student => 
      student.name.toLowerCase().includes(term.toLowerCase()) ||
      student.studentId.toLowerCase().includes(term.toLowerCase())
    );

    if (grade) {
      filtered = filtered.filter(student => student.grade === grade);
    }

    if (className) {
      filtered = filtered.filter(student => student.class === className);
    }

    setFilteredStudents(filtered);
  };

  const handleAddStudent = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const handleDeleteStudent = (student: Student) => {
    setDeleteConfirm({ show: true, student });
  };

  const confirmDelete = () => {
    if (deleteConfirm.student) {
      const updatedStudents = students.filter(s => s.id !== deleteConfirm.student!.id);
      setStudents(updatedStudents);
      setFilteredStudents(updatedStudents);
    }
    setDeleteConfirm({ show: false, student: null });
  };

  const handleSaveStudent = (studentData: Partial<Student>) => {
    if (editingStudent) {
      const updatedStudents = students.map(s => 
        s.id === editingStudent.id ? { ...s, ...studentData } : s
      );
      setStudents(updatedStudents);
      setFilteredStudents(updatedStudents);
    } else {
      const newStudent: Student = {
        id: Date.now().toString(),
        ...studentData,
      } as Student;
      const updatedStudents = [...students, newStudent];
      setStudents(updatedStudents);
      setFilteredStudents(updatedStudents);
    }
    setIsModalOpen(false);
  };

  const columns = [
    {
      header: '学号',
      accessor: 'studentId' as keyof Student,
      sortable: true,
    },
    {
      header: '姓名',
      accessor: 'name' as keyof Student,
      sortable: true,
    },
    {
      header: '性别',
      accessor: 'gender' as keyof Student,
    },
    {
      header: '年级',
      accessor: 'grade' as keyof Student,
      sortable: true,
    },
    {
      header: '班级',
      accessor: 'class' as keyof Student,
      sortable: true,
    },
    {
      header: '联系电话',
      accessor: 'phone' as keyof Student,
    },
    {
      header: '状态',
      accessor: 'status' as keyof Student,
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === '在读' ? 'bg-green-100 text-green-800' :
          value === '休学' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      header: '操作',
      accessor: 'actions',
      render: (_: any, student: Student) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleEditStudent(student)}
            className="p-1 text-blue-600 hover:bg-blue-100 rounded"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => handleDeleteStudent(student)}
            className="p-1 text-red-600 hover:bg-red-100 rounded"
          >
            <Trash2 size={16} />
          </button>
          <button className="p-1 text-gray-600 hover:bg-gray-100 rounded">
            <MoreHorizontal size={16} />
          </button>
        </div>
      ),
    },
  ];

  const grades = ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'];
  const classes = ['1班', '2班', '3班', '4班', '5班'];

  return (
    <div>
      <Breadcrumb items={[
        { label: '首页', path: '/' },
        { label: '学生信息管理', path: '/students' }
      ]} />
      
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">学生信息管理</h2>
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleAddStudent}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
              >
                <Plus size={16} />
                <span>新增学生</span>
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors">
                <Upload size={16} />
                <span>批量导入</span>
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors">
                <Download size={16} />
                <span>导出</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="搜索学生姓名或学号..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedGrade}
              onChange={(e) => handleGradeFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">所有年级</option>
              {grades.map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>

            <select
              value={selectedClass}
              onChange={(e) => handleClassFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">所有班级</option>
              {classes.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>

            <div className="text-sm text-gray-600 flex items-center">
              共 {filteredStudents.length} 名学生
            </div>
          </div>
        </div>

        <Table 
          data={filteredStudents}
          columns={columns}
          selectedItems={selectedStudents}
          onSelectionChange={setSelectedStudents}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingStudent ? '编辑学生信息' : '新增学生'}
      >
        <StudentForm
          student={editingStudent}
          onSave={handleSaveStudent}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={deleteConfirm.show}
        title="确认删除"
        message={`确定要删除学生 "${deleteConfirm.student?.name}" 吗？此操作无法撤销。`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ show: false, student: null })}
      />
    </div>
  );
};

export default StudentManagement;