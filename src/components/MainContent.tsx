import React from 'react';
import Dashboard from './Dashboard';
import StudentManagement from './StudentManagement';
import TeacherManagement from './TeacherManagement';
import ClassManagement from './ClassManagement';
import GradeManagement from './GradeManagement';
import AttendanceManagement from './AttendanceManagement';
import SystemSettings from './SystemSettings';
import { MenuItem } from '../types';

interface MainContentProps {
  activeMenu: MenuItem;
}

const MainContent: React.FC<MainContentProps> = ({ activeMenu }) => {
  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <StudentManagement />;
      case 'teachers':
        return <TeacherManagement />;
      case 'classes':
        return <ClassManagement />;
      case 'grades':
        return <GradeManagement />;
      case 'attendance':
        return <AttendanceManagement />;
      case 'settings':
        return <SystemSettings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <main className="flex-1 p-6">
      {renderContent()}
    </main>
  );
};

export default MainContent;