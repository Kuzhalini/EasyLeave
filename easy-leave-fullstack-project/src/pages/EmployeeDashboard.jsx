import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import LeaveRequestForm from '../components/LeaveRequestForm';
import LeaveHistory from '../components/LeaveHistory';
import { 
  getStatistics, 
  getLeaveRequestsByEmployee, 
  getLeaveBalance,
  getUserById 
} from '../services/dataService';
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  XCircle, 
  TrendingUp,
  User
} from 'lucide-react';
import { format } from 'date-fns';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const stats = getStatistics(user.id, user.role);
  const leaves = getLeaveRequestsByEmployee(user.id);
  const balance = getLeaveBalance(user.id);
  const manager = user.managerId ? getUserById(user.managerId) : null;

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const today = new Date();
  const greeting = () => {
    const hour = today.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'apply-leave':
        return <LeaveRequestForm onSuccess={handleRefresh} />;
      
      case 'my-leaves':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">My Leave History</h2>
              <p className="text-sm text-gray-500 mt-1">View all your past and pending leave requests</p>
            </div>
            <div className="p-6">
              <LeaveHistory leaves={leaves} />
            </div>
          </div>
        );
      
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-blue-100">{greeting()},</p>
                  <h1 className="text-2xl font-bold mt-1">{user.empName}!</h1>
                  <p className="text-blue-100 mt-2">
                    Today is {format(today, 'EEEE, MMMM do, yyyy')}
                  </p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <p className="text-sm text-blue-100">Your Manager</p>
                  <p className="font-semibold">{manager?.empName || 'N/A'}</p>
                  <p className="text-sm text-blue-100">{user.department}</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Leave Balance"
                value={stats.leavesRemaining}
                subtitle={`of ${stats.totalLeaves} days`}
                icon={Calendar}
                color="blue"
              />
              <StatCard
                title="Leaves Taken"
                value={stats.leavesTaken}
                subtitle="This year"
                icon={TrendingUp}
                color="indigo"
              />
              <StatCard
                title="Pending"
                value={stats.pendingRequests}
                subtitle="Awaiting approval"
                icon={Clock}
                color="yellow"
              />
              <StatCard
                title="Approved"
                value={stats.approvedRequests}
                subtitle="This year"
                icon={CheckCircle}
                color="green"
              />
            </div>

            {/* Leave Balance Visual */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Leave Balance Overview</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">Used Leaves</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {stats.leavesTaken} / {stats.totalLeaves} days
                    </span>
                  </div>
                  <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(stats.leavesTaken / stats.totalLeaves) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-600 font-medium">
                    ✓ {stats.leavesRemaining} days remaining
                  </span>
                  <span className="text-gray-500">
                    {((stats.leavesRemaining / stats.totalLeaves) * 100).toFixed(0)}% available
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveTab('apply-leave')}
                    className="w-full flex items-center justify-between p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <Calendar className="text-white" size={20} />
                      </div>
                      <div className="ml-3 text-left">
                        <p className="font-medium text-gray-900">Apply for Leave</p>
                        <p className="text-sm text-gray-500">Request time off</p>
                      </div>
                    </div>
                    <span className="text-blue-500 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('my-leaves')}
                    className="w-full flex items-center justify-between p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                        <Clock className="text-white" size={20} />
                      </div>
                      <div className="ml-3 text-left">
                        <p className="font-medium text-gray-900">View History</p>
                        <p className="text-sm text-gray-500">Check past requests</p>
                      </div>
                    </div>
                    <span className="text-green-500 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>

              {/* Recent Leave Requests */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Requests</h3>
                  <button 
                    onClick={() => setActiveTab('my-leaves')}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    View all
                  </button>
                </div>
                <div className="space-y-3">
                  {leaves.slice(0, 3).map((leave) => (
                    <div key={leave.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-3 ${
                          leave.status === 'APPROVED' ? 'bg-green-500' :
                          leave.status === 'REJECTED' ? 'bg-red-500' : 'bg-yellow-500'
                        }`} />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{leave.leaveType} Leave</p>
                          <p className="text-xs text-gray-500">
                            {format(new Date(leave.startDate), 'MMM dd')} - {format(new Date(leave.endDate), 'MMM dd')}
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        leave.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                        leave.status === 'REJECTED' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {leave.status}
                      </span>
                    </div>
                  ))}
                  {leaves.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">No recent requests</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} />
        
        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        <main className="flex-1 p-4 lg:p-8 min-h-[calc(100vh-64px)]">
          <div className="max-w-7xl mx-auto" key={refreshKey}>
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
