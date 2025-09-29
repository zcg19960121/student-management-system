import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import { MenuItem } from './types';

function App() {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
        <MainContent activeMenu={activeMenu} />
      </div>
    </div>
  );
}

export default App;