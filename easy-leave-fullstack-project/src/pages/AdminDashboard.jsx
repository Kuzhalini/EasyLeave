import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import LeaveRequestsTable from '../components/LeaveRequestsTable';
import { 
  getStatistics, 
  getAllLeaveRequests,
  getUsers,
  getManagers,
  getEmployees,
  getLeaveBalances,
  getLeaveBalance,
  getEmployeesByManager
} from '../services/dataService';
import { 
  Users, 
  UserCheck,
  Clock, 
  CheckCircle, 
  XCircle,
  Calendar,
  BarChart3,
  Building2
} from 'lucide-react';
import { format } from 'date-fns';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const stats = getStatistics(user.id, user.role);
  const allRequests = getAllLeaveRequests();
  const allUsers = getUsers();
  const managers = getManagers();
  const employees = getEmployees();
  const leaveBalances = getLeaveBalances();
  
  const pendingRequests = allRequests.filter(r => r.status === 'PENDING');
  const today = new Date();

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const getDepartmentStats = () => {
    const departments = {};
    allUsers.forEach(u => {
      if (u.department && u.role !== 'ADMIN') {
        if (!departments[u.department]) {
          departments[u.department] = { employees: 0, managers: 0, totalLeavesTaken: 0 };
        }
        if (u.role === 'MANAGER') {
          departments[u.department].managers++;
        } else {
          departments[u.department].employees++;
        }
        const balance = leaveBalances.find(b => b.empId === u.id);
        if (balance) {
          departments[u.department].totalLeavesTaken += balance.takenDays;
        }
      }
    });
    return departments;
  };

  const departmentStats = getDepartmentStats();

  const renderContent = () => {
    switch (activeTab) {
      case 'all-requests':
        return (
          <div className="space-y-6">
            {/* Pending Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-yellow-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Pending Leave Requests</h2>
                    <p className="text-sm text-gray-500 mt-1">
                      {pendingRequests.length} request{pendingRequests.length !== 1 ? 's' : ''} awaiting approval
                    </p>
                  </div>
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {pendingRequests.length}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <LeaveRequestsTable 
                  requests={pendingRequests}
                  onUpdate={handleRefresh}
                  showActions={true}
                  managerId={user.id}
                />
              </div>
            </div>

            {/* All Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">All Leave Requests</h2>
                <p className="text-sm text-gray-500 mt-1">Complete history of all leave requests</p>
              </div>
              <div className="p-6">
                <LeaveRequestsTable 
                  requests={allRequests}
                  onUpdate={handleRefresh}
                  showActions={false}
                />
              </div>
            </div>
          </div>
        );
      
      case 'all-employees':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">All Employees</h2>
              <p className="text-sm text-gray-500 mt-1">{employees.length} employees</p>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Manager</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leave Balance</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leaves Taken</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {employees.map((emp) => {
                      const balance = getLeaveBalance(emp.id);
                      const manager = allUsers.find(u => u.id === emp.managerId);
                      
                      return (
                        <tr key={emp.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-medium">
                                {emp.empName.charAt(0)}
                              </div>
                              <div className="ml-3">
                                <p className="font-medium text-gray-900">{emp.empName}</p>
                                <p className="text-sm text-gray-500">{emp.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-600">{emp.department}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{manager?.empName || 'N/A'}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center">
                              <div className="w-24 h-2 bg-gray-200 rounded-full mr-2">
                                <div 
                                  className="h-full bg-green-500 rounded-full"
                                  style={{ width: `${((balance?.remainingDays || 0) / (balance?.totalLeaves || 24)) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium">{balance?.remainingDays || 0}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-600">{balance?.takenDays || 0} days</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      
      case 'managers':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">All Managers</h2>
              <p className="text-sm text-gray-500 mt-1">{managers.length} managers</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {managers.map((manager) => {
                  const balance = getLeaveBalance(manager.id);
                  const teamMembers = getEmployeesByManager(manager.id);
                  const teamRequests = allRequests.filter(r => teamMembers.map(t => t.id).includes(r.empId));
                  const pendingCount = teamRequests.filter(r => r.status === 'PENDING').length;
                  
                  return (
                    <div key={manager.id} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center">
                          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-semibold">
                            {manager.empName.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <h3 className="font-semibold text-gray-900 text-lg">{manager.empName}</h3>
                            <p className="text-sm text-gray-500">{manager.department}</p>
                            <p className="text-xs text-gray-400">{manager.email}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-5 pt-5 border-t border-blue-200 grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-blue-600">{teamMembers.length}</p>
                          <p className="text-xs text-gray-500">Team Size</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
                          <p className="text-xs text-gray-500">Pending</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-green-600">{balance?.remainingDays || 0}</p>
                          <p className="text-xs text-gray-500">Leave Bal.</p>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <p className="text-xs text-gray-500 mb-2">Team Members:</p>
                        <div className="flex flex-wrap gap-1">
                          {teamMembers.slice(0, 4).map((member) => (
                            <span key={member.id} className="px-2 py-1 bg-white rounded text-xs text-gray-600">
                              {member.empName.split(' ')[0]}
                            </span>
                          ))}
                          {teamMembers.length > 4 && (
                            <span className="px-2 py-1 bg-blue-100 rounded text-xs text-blue-600">
                              +{teamMembers.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      
      case 'reports':
        return (
          <div className="space-y-6">
            {/* Department Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Department Overview</h2>
                <p className="text-sm text-gray-500 mt-1">Leave statistics by department</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(departmentStats).map(([dept, data]) => (
                    <div key={dept} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <Building2 className="text-blue-500 mr-2" size={20} />
                          <h3 className="font-semibold text-gray-900">{dept}</h3>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Employees</span>
                          <span className="font-medium">{data.employees}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Managers</span>
                          <span className="font-medium">{data.managers}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Total Leaves Taken</span>
                          <span className="font-medium">{data.totalLeavesTaken} days</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Leave Status Distribution */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Leave Request Distribution</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-yellow-50 rounded-xl border border-yellow-100">
                    <Clock className="mx-auto text-yellow-600 mb-3" size={40} />
                    <p className="text-3xl font-bold text-yellow-600">{stats.pendingRequests}</p>
                    <p className="text-gray-600 mt-1">Pending</p>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-xl border border-green-100">
                    <CheckCircle className="mx-auto text-green-600 mb-3" size={40} />
                    <p className="text-3xl font-bold text-green-600">{stats.approvedRequests}</p>
                    <p className="text-gray-600 mt-1">Approved</p>
                  </div>
                  <div className="text-center p-6 bg-red-50 rounded-xl border border-red-100">
                    <XCircle className="mx-auto text-red-600 mb-3" size={40} />
                    <p className="text-3xl font-bold text-red-600">{stats.rejectedRequests}</p>
                    <p className="text-gray-600 mt-1">Rejected</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-purple-100">Welcome back,</p>
                  <h1 className="text-2xl font-bold mt-1">{user.empName}!</h1>
                  <p className="text-purple-100 mt-2">
                    {format(today, 'EEEE, MMMM do, yyyy')}
                  </p>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="inline-flex items-center bg-white/20 rounded-lg px-4 py-2">
                    <UserCheck className="mr-2" size={20} />
                    <span>Administrator</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Total Employees"
                value={stats.totalEmployees}
                icon={Users}
                color="blue"
              />
              <StatCard
                title="Total Managers"
                value={stats.totalManagers}
                icon={UserCheck}
                color="indigo"
              />
              <StatCard
                title="Pending Requests"
                value={stats.pendingRequests}
                icon={Clock}
                color="yellow"
              />
              <StatCard
                title="Total Requests"
                value={stats.totalRequests}
                icon={Calendar}
                color="purple"
              />
            </div>

            {/* Quick Actions & Pending */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pending Approvals */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Pending Requests</h3>
                  <button
                    onClick={() => setActiveTab('all-requests')}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    View all →
                  </button>
                </div>
                
                {pendingRequests.length > 0 ? (
                  <div className="space-y-3">
                    {pendingRequests.slice(0, 4).map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-white font-medium">
                            {request.empName.charAt(0)}
                          </div>
                          <div className="ml-3">
                            <p className="font-medium text-gray-900">{request.empName}</p>
                            <p className="text-sm text-gray-500">
                              {request.leaveType} • {format(new Date(request.appliedDate), 'MMM dd')}
                            </p>
                          </div>
                        </div>
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                          PENDING
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="mx-auto text-green-500 mb-2" size={40} />
                    <p className="text-gray-600">All caught up!</p>
                  </div>
                )}
              </div>

              {/* Department Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Department Summary</h3>
                  <button
                    onClick={() => setActiveTab('reports')}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    View reports →
                  </button>
                </div>
                <div className="space-y-4">
                  {Object.entries(departmentStats).slice(0, 4).map(([dept, data]) => (
                    <div key={dept} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Building2 className="text-gray-400 mr-3" size={18} />
                        <span className="font-medium text-gray-900">{dept}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-gray-500">{data.employees + data.managers} members</span>
                        <span className="text-blue-600">{data.totalLeavesTaken} days used</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Manager Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Manager Overview</h3>
                <button
                  onClick={() => setActiveTab('managers')}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  View all →
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {managers.map((manager) => {
                  const teamSize = getEmployeesByManager(manager.id).length;
                  return (
                    <div key={manager.id} className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="w-12 h-12 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                        {manager.empName.charAt(0)}
                      </div>
                      <p className="mt-2 text-sm font-medium text-gray-900 truncate">{manager.empName.split(' ')[0]}</p>
                      <p className="text-xs text-gray-500">{teamSize} reports</p>
                    </div>
                  );
                })}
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

export default AdminDashboard;
