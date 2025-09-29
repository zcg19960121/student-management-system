import React, { useState } from 'react';
import { Calendar, Search, Plus, Users, TrendingUp } from 'lucide-react';
import Breadcrumb from './common/Breadcrumb';
import Table from './common/Table';
import { AttendanceRecord } from '../types';
import { mockAttendance } from '../data/mockData';

const AttendanceManagement: React.FC = () => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance);
  const [selectedDate, setSelectedDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAttendance = attendance.filter(record =>
    (selectedDate === '' || record.date === selectedDate) &&
    (record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
     record.studentId.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case '出勤': return 'bg-green-100 text-green-800';
      case '迟到': return 'bg-yellow-100 text-yellow-800';
      case '早退': return 'bg-orange-100 text-orange-800';
      case '缺勤': return 'bg-red-100 text-red-800';
      case '请假': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const attendanceStats = {
    total: filteredAttendance.length,
    present: filteredAttendance.filter(r => r.status === '出勤').length,
    late: filteredAttendance.filter(r => r.status === '迟到').length,
    absent: filteredAttendance.filter(r => r.status === '缺勤').length,
    leave: filteredAttendance.filter(r => r.status === '请假').length,
  };

  const attendanceRate = attendanceStats.total > 0 
    ? ((attendanceStats.present + attendanceStats.late) / attendanceStats.total * 100).toFixed(1)
    : '0';

  const columns = [
    {
      header: '学号',
      accessor: 'studentId' as keyof AttendanceRecord,
      sortable: true,
    },
    {
      header: '姓名',
      accessor: 'studentName' as keyof AttendanceRecord,
      sortable: true,
    },
    {
      header: '日期',
      accessor: 'date' as keyof AttendanceRecord,
      sortable: true,
    },
    {
      header: '考勤状态',
      accessor: 'status' as keyof AttendanceRecord,
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
          {value}
        </span>
      ),
    },
    {
      header: '备注',
      accessor: 'remark' as keyof AttendanceRecord,
      render: (value: string | undefined) => value || '-',
    },
  ];

  return (
    <div>
      <Breadcrumb items={[
        { label: '首页', path: '/' },
        { label: '考勤管理', path: '/attendance' }
      ]} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">总人数</p>
              <p className="text-xl font-bold">{attendanceStats.total}</p>
            </div>
            <Users className="text-blue-500" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">出勤率</p>
              <p className="text-xl font-bold text-green-600">{attendanceRate}%</p>
            </div>
            <TrendingUp className="text-green-500" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">迟到人数</p>
              <p className="text-xl font-bold text-yellow-600">{attendanceStats.late}</p>
            </div>
            <Calendar className="text-yellow-500" size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">缺勤人数</p>
              <p className="text-xl font-bold text-red-600">{attendanceStats.absent}</p>
            </div>
            <Calendar className="text-red-500" size={24} />
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">考勤记录</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors">
              <Plus size={16} />
              <span>录入考勤</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <div className="text-sm text-gray-600 flex items-center">
              共 {filteredAttendance.length} 条记录
            </div>
          </div>
        </div>

        <Table 
          data={filteredAttendance}
          columns={columns}
        />
      </div>
    </div>
  );
};

export default AttendanceManagement;