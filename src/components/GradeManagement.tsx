import React, { useState } from 'react';
import { Search, Plus, Download, Upload, TrendingUp } from 'lucide-react';
import Breadcrumb from './common/Breadcrumb';
import Table from './common/Table';
import { Grade } from '../types';
import { mockGrades } from '../data/mockData';

const GradeManagement: React.FC = () => {
  const [grades, setGrades] = useState<Grade[]>(mockGrades);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');

  const filteredGrades = grades.filter(grade =>
    (grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
     grade.studentId.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (selectedSubject === '' || grade.subject === selectedSubject) &&
    (selectedSemester === '' || grade.semester === selectedSemester)
  );

  const subjects = ['数学', '语文', '英语', '物理', '化学', '生物', '历史', '地理'];
  const semesters = ['2023-2024第一学期', '2023-2024第二学期', '2024-2025第一学期'];

  const columns = [
    {
      header: '学号',
      accessor: 'studentId' as keyof Grade,
      sortable: true,
    },
    {
      header: '姓名',
      accessor: 'studentName' as keyof Grade,
      sortable: true,
    },
    {
      header: '科目',
      accessor: 'subject' as keyof Grade,
      sortable: true,
    },
    {
      header: '成绩',
      accessor: 'score' as keyof Grade,
      sortable: true,
      render: (value: number) => (
        <span className={`font-semibold ${
          value >= 90 ? 'text-green-600' :
          value >= 80 ? 'text-blue-600' :
          value >= 70 ? 'text-yellow-600' :
          value >= 60 ? 'text-orange-600' :
          'text-red-600'
        }`}>
          {value}分
        </span>
      ),
    },
    {
      header: '考试类型',
      accessor: 'examType' as keyof Grade,
    },
    {
      header: '考试日期',
      accessor: 'examDate' as keyof Grade,
      sortable: true,
    },
    {
      header: '学期',
      accessor: 'semester' as keyof Grade,
    },
  ];

  return (
    <div>
      <Breadcrumb items={[
        { label: '首页', path: '/' },
        { label: '成绩管理', path: '/grades' }
      ]} />
      
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">成绩管理</h2>
            <div className="flex items-center space-x-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors">
                <Plus size={16} />
                <span>录入成绩</span>
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors">
                <Upload size={16} />
                <span>批量导入</span>
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors">
                <Download size={16} />
                <span>导出成绩单</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="搜索学生..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">所有科目</option>
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>

            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">所有学期</option>
              {semesters.map(semester => (
                <option key={semester} value={semester}>{semester}</option>
              ))}
            </select>

            <div className="flex items-center text-sm text-gray-600">
              <TrendingUp size={16} className="mr-2" />
              平均分: {(filteredGrades.reduce((sum, g) => sum + g.score, 0) / filteredGrades.length || 0).toFixed(1)}
            </div>
          </div>
        </div>

        <Table 
          data={filteredGrades}
          columns={columns}
        />
      </div>
    </div>
  );
};

export default GradeManagement;