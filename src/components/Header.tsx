import React from 'react';
import { Bell, User, MessageSquare } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 text-white h-16 flex items-center justify-between px-6 shadow-lg">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold">学籍管理系统</h1>
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="relative hover:bg-gray-700 p-2 rounded-lg transition-colors">
          <MessageSquare size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
        </button>
        
        <button className="relative hover:bg-gray-700 p-2 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">5</span>
        </button>
        
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <User size={20} />
          </div>
          <span className="text-sm">管理员</span>
        </div>
      </div>
    </header>
  );
};

export default Header;