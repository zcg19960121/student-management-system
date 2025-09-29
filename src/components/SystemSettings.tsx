import React from 'react';
import { Settings, User, Shield, Database, Bell } from 'lucide-react';
import Breadcrumb from './common/Breadcrumb';

const SystemSettings: React.FC = () => {
  return (
    <div>
      <Breadcrumb items={[
        { label: '首页', path: '/' },
        { label: '系统设置', path: '/settings' }
      ]} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <User className="text-blue-500 mr-3" size={24} />
            <h3 className="text-lg font-semibold">用户管理</h3>
          </div>
          <p className="text-gray-600 mb-4">管理系统用户和权限设置</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            管理用户
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Shield className="text-green-500 mr-3" size={24} />
            <h3 className="text-lg font-semibold">权限配置</h3>
          </div>
          <p className="text-gray-600 mb-4">设置用户角色和访问权限</p>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            权限设置
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Database className="text-purple-500 mr-3" size={24} />
            <h3 className="text-lg font-semibold">数据备份</h3>
          </div>
          <p className="text-gray-600 mb-4">系统数据备份和恢复管理</p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            备份管理
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Bell className="text-yellow-500 mr-3" size={24} />
            <h3 className="text-lg font-semibold">通知设置</h3>
          </div>
          <p className="text-gray-600 mb-4">配置系统通知和消息推送</p>
          <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors">
            通知配置
          </button>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <Settings className="text-gray-500 mr-3" size={24} />
          <h3 className="text-lg font-semibold">基本设置</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              系统名称
            </label>
            <input
              type="text"
              value="学籍管理系统"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              学校名称
            </label>
            <input
              type="text"
              placeholder="请输入学校名称"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              联系电话
            </label>
            <input
              type="tel"
              placeholder="请输入联系电话"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              学校地址
            </label>
            <textarea
              rows={3}
              placeholder="请输入学校地址"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="emailNotifications"
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="emailNotifications" className="ml-2 text-sm text-gray-700">
              启用邮件通知
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="autoBackup"
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="autoBackup" className="ml-2 text-sm text-gray-700">
              启用自动备份
            </label>
          </div>

          <div className="pt-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors mr-3">
              保存设置
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              重置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;