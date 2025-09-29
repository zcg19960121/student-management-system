import React from 'react';
import {
  Home,
  Users,
  UserCheck,
  BookOpen,
  TrendingUp,
  Calendar,
  Settings,
  ChevronRight
} from 'lucide-react';
import { MenuItem } from '../types';

interface SidebarProps {
  activeMenu: MenuItem;
  onMenuChange: (menu: MenuItem) => void;
}

const menuItems = [
  { key: 'dashboard' as MenuItem, icon: Home, label: '首页/工作台' },
  { key: 'students' as MenuItem, icon: Users, label: '学生信息管理' },
  { key: 'teachers' as MenuItem, icon: UserCheck, label: '教师信息管理' },
  { key: 'classes' as MenuItem, icon: BookOpen, label: '班级管理' },
  { key: 'grades' as MenuItem, icon: TrendingUp, label: '成绩管理' },
  { key: 'attendance' as MenuItem, icon: Calendar, label: '考勤管理' },
  { key: 'settings' as MenuItem, icon: Settings, label: '系统设置' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeMenu, onMenuChange }) => {
  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen">
      <nav className="mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeMenu === item.key;
          
          return (
            <button
              key={item.key}
              onClick={() => onMenuChange(item.key)}
              className={`w-full flex items-center justify-between px-6 py-3 text-left hover:bg-blue-600 transition-colors ${
                isActive ? 'bg-blue-600 border-r-4 border-blue-400' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
              {isActive && <ChevronRight size={16} />}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;