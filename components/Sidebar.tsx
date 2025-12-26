
import React from 'react';
import { ViewState } from '../types';
import { Icons } from '../constants';

interface SidebarProps {
  activeView: ViewState;
  onViewChange: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: ViewState.DOCUMENTATION, label: '文案策划书', icon: Icons.Table },
    { id: ViewState.ONBOARDING, label: '引导弹窗预览', icon: Icons.AI },
    { id: ViewState.EMPTY_STATE, label: '空状态预览', icon: Icons.Info },
    { id: ViewState.ERROR_STATE, label: '报错提示预览', icon: Icons.Meeting },
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#DEE0E3] hidden md:flex flex-col">
      <div className="p-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeView === item.id
                ? 'bg-[#EBF2FF] text-[#3370FF]'
                : 'text-[#646A73] hover:bg-[#F5F6F7]'
            }`}
          >
            <item.icon />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-auto p-4 border-t border-[#DEE0E3]">
        <div className="flex items-center space-x-2 text-xs text-[#8F959E]">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>UX Writer 工作空间</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
