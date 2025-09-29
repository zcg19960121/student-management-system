import React from 'react';
import { Users, BookOpen, TrendingUp, Calendar } from 'lucide-react';
import Breadcrumb from './common/Breadcrumb';

const Dashboard: React.FC = () => {
  const stats = [
    { icon: Users, label: '在校学生', value: '2,847', color: 'bg-blue-500' },
    { icon: BookOpen, label: '班级总数', value: '68', color: 'bg-green-500' },
    { icon: TrendingUp, label: '本月考试', value: '12', color: 'bg-purple-500' },
    { icon: Calendar, label: '今日出勤率', value: '96.8%', color: 'bg-orange-500' },
  ];

  return (
    <div>
      <Breadcrumb items={[{ label: '首页', path: '/' }]} />
      
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">工作台</h2>
        <p className="text-gray-600">欢迎使用学籍管理系统</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">最近活动</h3>
          <div className="space-y-3">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              <div>
                <p className="text-sm font-medium">新增学生张三</p>
                <p className="text-xs text-gray-500">2小时前</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              <div>
                <p className="text-sm font-medium">更新班级信息</p>
                <p className="text-xs text-gray-500">4小时前</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
              <div>
                <p className="text-sm font-medium">导入成绩数据</p>
                <p className="text-xs text-gray-500">1天前</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">待办事项</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-sm">审核转学申请</span>
              </div>
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">紧急</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-sm">更新课程安排</span>
              </div>
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">重要</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-sm">生成月度报告</span>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">一般</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;