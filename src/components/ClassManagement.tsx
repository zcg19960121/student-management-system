import React, { useState } from 'react';
import { Search, Plus, CreditCard as Edit, Trash2, Users } from 'lucide-react';
import Breadcrumb from './common/Breadcrumb';
import { Class } from '../types';
import { mockClasses } from '../data/mockData';

const ClassManagement: React.FC = () => {
  const [classes, setClasses] = useState<Class[]>(mockClasses);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClasses = classes.filter(cls =>
    cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.teacherName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Breadcrumb items={[
        { label: '首页', path: '/' },
        { label: '班级管理', path: '/classes' }
      ]} />
      
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">班级管理</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors">
              <Plus size={16} />
              <span>新增班级</span>
            </button>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索班级或班主任..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredClasses.map((cls) => (
            <div key={cls.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{cls.name}</h3>
                <div className="flex items-center space-x-1">
                  <button className="p-1 text-blue-600 hover:bg-blue-100 rounded">
                    <Edit size={16} />
                  </button>
                  <button className="p-1 text-red-600 hover:bg-red-100 rounded">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">年级:</span>
                  <span className="font-medium">{cls.grade}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">班主任:</span>
                  <span className="font-medium">{cls.teacherName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">教室:</span>
                  <span className="font-medium">{cls.room}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">学生人数:</span>
                  <span className="font-medium text-blue-600 flex items-center">
                    <Users size={14} className="mr-1" />
                    {cls.studentCount}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100">
                <button className="w-full text-blue-600 hover:bg-blue-50 py-2 rounded-lg transition-colors text-sm">
                  查看学生名单
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassManagement;