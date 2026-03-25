import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  CalendarPlus, 
  History, 
  Users, 
  ClipboardList,
  BarChart3,
  Settings,
  UserCheck
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen }) => {
  const { user, isAdmin, isManager, isEmployee } = useAuth();

  const getMenuItems = () => {
    const items = [];

    // Common for all
    items.push({
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard
    });

    if (isEmployee) {
      items.push(
        { id: 'apply-leave', label: 'Apply Leave', icon: CalendarPlus },
        { id: 'my-leaves', label: 'My Leaves', icon: History }
      );
    }

    if (isManager) {
      items.push(
        { id: 'apply-leave', label: 'Apply Leave', icon: CalendarPlus },
        { id: 'my-leaves', label: 'My Leaves', icon: History },
        { id: 'team-requests', label: 'Team Requests', icon: ClipboardList },
        { id: 'my-team', label: 'My Team', icon: Users }
      );
    }

    if (isAdmin) {
      items.push(
        { id: 'all-requests', label: 'All Requests', icon: ClipboardList },
        { id: 'all-employees', label: 'All Employees', icon: Users },
        { id: 'managers', label: 'Managers', icon: UserCheck },
        { id: 'reports', label: 'Reports', icon: BarChart3 }
      );
    }

    return items;
  };

  const menuItems = getMenuItems();

  return (
    <aside 
      className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 
        transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        pt-16 lg:pt-0`}
    >
      <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="px-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                >
                  <Icon size={20} className={`mr-3 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Department</p>
            <p className="text-sm font-semibold text-gray-800 mt-1">{user?.department}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
