import React, { useState } from 'react';
import { Search, Plus, Download, Upload, CreditCard as Edit, Trash2, MoreHorizontal } from 'lucide-react';
import Breadcrumb from './common/Breadcrumb';
import Table from './common/Table';
import Modal from './common/Modal';
import TeacherForm from './forms/TeacherForm';
import ConfirmDialog from './common/ConfirmDialog';
import { Teacher } from '../types';
import { mockTeachers } from '../data/mockData';

const TeacherManagement: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers);
  const [filteredTeachers, setFilteredTeachers] = useState<Teacher[]>(mockTeachers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; teacher: Teacher | null }>({
    show: false,
    teacher: null,
  });
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterTeachers(term, selectedDepartment, selectedPosition, selectedStatus);
  };

  const handleDepartmentFilter = (department: string) => {
    setSelectedDepartment(department);
    filterTeachers(searchTerm, department, selectedPosition, selectedStatus);
  };

  const handlePositionFilter = (position: string) => {
    setSelectedPosition(position);
    filterTeachers(searchTerm, selectedDepartment, position, selectedStatus);
  };

  const handleStatusFilter = (status: string) => {
    setSelectedStatus(status);
    filterTeachers(searchTerm, selectedDepartment, selectedPosition, status);
  };

  const filterTeachers = (term: string, department: string, position: string, status: string) => {
    let filtered = teachers.filter(teacher =>
      teacher.name.toLowerCase().includes(term.toLowerCase()) ||
      teacher.teacherId.toLowerCase().includes(term.toLowerCase()) ||
      teacher.subjects.some(subject => subject.toLowerCase().includes(term.toLowerCase()))
    );

    if (department) {
      filtered = filtered.filter(teacher => teacher.department === department);
    }

    if (position) {
      filtered = filtered.filter(teacher => teacher.position === position);
    }

    if (status) {
      filtered = filtered.filter(teacher => teacher.status === status);
    }

    setFilteredTeachers(filtered);
  };

  const handleAddTeacher = () => {
    setEditingTeacher(null);
    setIsModalOpen(true);
  };

  const handleEditTeacher = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setIsModalOpen(true);
  };

  const handleDeleteTeacher = (teacher: Teacher) => {
    setDeleteConfirm({ show: true, teacher });
  };

  const confirmDelete = () => {
    if (deleteConfirm.teacher) {
      const updatedTeachers = teachers.filter(t => t.id !== deleteConfirm.teacher!.id);
      setTeachers(updatedTeachers);
      setFilteredTeachers(updatedTeachers);
    }
    setDeleteConfirm({ show: false, teacher: null });
  };

  const handleSaveTeacher = (teacherData: Partial<Teacher>) => {
    if (editingTeacher) {
      const updatedTeachers = teachers.map(t =>
        t.id === editingTeacher.id ? { ...t, ...teacherData } : t
      );
      setTeachers(updatedTeachers);
      setFilteredTeachers(updatedTeachers);
    } else {
      const newTeacher: Teacher = {
        id: Date.now().toString(),
        ...teacherData,
      } as Teacher;
      const updatedTeachers = [...teachers, newTeacher];
      setTeachers(updatedTeachers);
      setFilteredTeachers(updatedTeachers);
    }
    setIsModalOpen(false);
  };

  const columns = [
    {
      header: '教师工号',
      accessor: 'teacherId' as keyof Teacher,
      sortable: true,
    },
    {
      header: '姓名',
      accessor: 'name' as keyof Teacher,
      sortable: true,
    },
    {
      header: '性别',
      accessor: 'gender' as keyof Teacher,
    },
    {
      header: '所属部门',
      accessor: 'department' as keyof Teacher,
      sortable: true,
    },
    {
      header: '职位',
      accessor: 'position' as keyof Teacher,
      sortable: true,
    },
    {
      header: '联系电话',
      accessor: 'phone' as keyof Teacher,
    },
    {
      header: '主授科目',
      accessor: 'subjects' as keyof Teacher,
      render: (value: string[]) => (
        <div className="flex flex-wrap gap-1">
          {value.map((subject, index) => (
            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {subject}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: '状态',
      accessor: 'status' as keyof Teacher,
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === '在职' ? 'bg-green-100 text-green-800' :
          value === '休假' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      header: '操作',
      accessor: 'actions',
      render: (_: any, teacher: Teacher) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleEditTeacher(teacher)}
            className="p-1 text-blue-600 hover:bg-blue-100 rounded"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => handleDeleteTeacher(teacher)}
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

  const departments = ['语文组', '数学组', '英语组', '物理组', '化学组', '生物组', '历史组', '地理组', '政治组', '体育组', '音乐组', '美术组'];
  const positions = ['特级教师', '高级教师', '一级教师', '二级教师', '三级教师', '教师'];
  const statuses = ['在职', '休假', '离职'];

  return (
    <div>
      <Breadcrumb items={[
        { label: '首页', path: '/' },
        { label: '教师信息管理', path: '/teachers' }
      ]} />

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">教师信息管理</h2>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleAddTeacher}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
              >
                <Plus size={16} />
                <span>新增教师</span>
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

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="搜索教师姓名、工号或科目..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedDepartment}
              onChange={(e) => handleDepartmentFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">所有部门</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>

            <select
              value={selectedPosition}
              onChange={(e) => handlePositionFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">所有职位</option>
              {positions.map(pos => (
                <option key={pos} value={pos}>{pos}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => handleStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">所有状态</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>

            <div className="text-sm text-gray-600 flex items-center">
              共 {filteredTeachers.length} 名教师
            </div>
          </div>
        </div>

        <Table
          data={filteredTeachers}
          columns={columns}
          selectedItems={selectedTeachers}
          onSelectionChange={setSelectedTeachers}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTeacher ? '编辑教师信息' : '新增教师'}
      >
        <TeacherForm
          teacher={editingTeacher}
          onSave={handleSaveTeacher}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={deleteConfirm.show}
        title="确认删除"
        message={`确定要删除教师 "${deleteConfirm.teacher?.name}" 吗？此操作无法撤销。`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ show: false, teacher: null })}
      />
    </div>
  );
};

export default TeacherManagement;