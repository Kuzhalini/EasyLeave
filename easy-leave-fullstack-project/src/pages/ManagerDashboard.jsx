import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import LeaveRequestForm from '../components/LeaveRequestForm';
import LeaveHistory from '../components/LeaveHistory';
import LeaveRequestsTable from '../components/LeaveRequestsTable';
import { 
  getStatistics, 
  getLeaveRequestsByEmployee,
  getLeaveRequestsByManager,
  getEmployeesByManager,
  getLeaveBalance
} from '../services/dataService';
import { 
  Users, 
  Clock, 
  CheckCircle, 
  Calendar,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { format } from 'date-fns';

const ManagerDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const stats = getStatistics(user.id, user.role);
  const myLeaves = getLeaveRequestsByEmployee(user.id);
  const teamRequests = getLeaveRequestsByManager(user.id);
  const myTeam = getEmployeesByManager(user.id);
  const myBalance = getLeaveBalance(user.id);

  const pendingTeamRequests = teamRequests.filter(r => r.status === 'PENDING');
  const today = new Date();

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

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
              <p className="text-sm text-gray-500 mt-1">View your past and pending leave requests</p>
            </div>
            <div className="p-6">
              <LeaveHistory leaves={myLeaves} />
            </div>
          </div>
        );
      
      case 'team-requests':
        return (
          <div className="space-y-6">
            {/* Pending Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-yellow-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Pending Approvals</h2>
                    <p className="text-sm text-gray-500 mt-1">
                      {pendingTeamRequests.length} request{pendingTeamRequests.length !== 1 ? 's' : ''} awaiting your action
                    </p>
                  </div>
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {pendingTeamRequests.length}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <LeaveRequestsTable 
                  requests={pendingTeamRequests} 
                  onUpdate={handleRefresh}
                  showActions={true}
                  managerId={user.id}
                />
              </div>
            </div>

            {/* All Team Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">All Team Leave Requests</h2>
                <p className="text-sm text-gray-500 mt-1">Complete history of your team's leave requests</p>
              </div>
              <div className="p-6">
                <LeaveRequestsTable 
                  requests={teamRequests}
                  onUpdate={handleRefresh}
                  showActions={false}
                  managerId={user.id}
                />
              </div>
            </div>
          </div>
        );
      
      case 'my-team':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">My Team</h2>
              <p className="text-sm text-gray-500 mt-1">{myTeam.length} team members</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myTeam.map((member) => {
                  const memberBalance = getLeaveBalance(member.id);
                  const memberRequests = teamRequests.filter(r => r.empId === member.id);
                  const pendingCount = memberRequests.filter(r => r.status === 'PENDING').length;
                  
                  return (
                    <div key={member.id} className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-lg font-semibold">
                            {member.empName.charAt(0)}
                          </div>
                          <div className="ml-3">
                            <h3 className="font-semibold text-gray-900">{member.empName}</h3>
                            <p className="text-sm text-gray-500">{member.department}</p>
                          </div>
                        </div>
                        {pendingCount > 0 && (
                          <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">
                            {pendingCount} pending
                          </span>
                        )}
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Leave Balance</span>
                          <span className="font-medium text-gray-900">
                            {memberBalance?.remainingDays || 0} / {memberBalance?.totalLeaves || 24} days
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full mt-2">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${((memberBalance?.takenDays || 0) / (memberBalance?.totalLeaves || 24)) * 100}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Used: {memberBalance?.takenDays || 0} days
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {myTeam.length === 0 && (
                <div className="text-center py-12">
                  <Users className="mx-auto text-gray-400 mb-3" size={48} />
                  <h3 className="text-lg font-medium text-gray-900">No team members</h3>
                  <p className="text-gray-500 mt-1">You don't have any employees reporting to you</p>
                </div>
              )}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-blue-100">{greeting()},</p>
                  <h1 className="text-2xl font-bold mt-1">{user.empName}!</h1>
                  <p className="text-blue-100 mt-2">
                    {format(today, 'EEEE, MMMM do, yyyy')}
                  </p>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="inline-flex items-center bg-white/20 rounded-lg px-4 py-2">
                    <UserCheck className="mr-2" size={20} />
                    <span>Manager • {user.department}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Team Size"
                value={stats.teamSize}
                subtitle="Direct reports"
                icon={Users}
                color="blue"
              />
              <StatCard
                title="Pending Requests"
                value={stats.pendingRequests}
                subtitle="Awaiting approval"
                icon={Clock}
                color="yellow"
              />
              <StatCard
                title="My Leave Balance"
                value={stats.myLeavesRemaining}
                subtitle="Days remaining"
                icon={Calendar}
                color="green"
              />
              <StatCard
                title="Team Approved"
                value={stats.approvedRequests}
                subtitle="This year"
                icon={CheckCircle}
                color="indigo"
              />
            </div>

            {/* Action Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pending Approvals */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Pending Approvals</h3>
                  <span className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
                    {pendingTeamRequests.length}
                  </span>
                </div>
                
                {pendingTeamRequests.length > 0 ? (
                  <div className="space-y-3">
                    {pendingTeamRequests.slice(0, 3).map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-white font-medium">
                            {request.empName.charAt(0)}
                          </div>
                          <div className="ml-3">
                            <p className="font-medium text-gray-900">{request.empName}</p>
                            <p className="text-sm text-gray-500">
                              {request.leaveType} • {format(new Date(request.startDate), 'MMM dd')} - {format(new Date(request.endDate), 'MMM dd')}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button
                      onClick={() => setActiveTab('team-requests')}
                      className="w-full py-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View all requests →
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="mx-auto text-green-500 mb-2" size={40} />
                    <p className="text-gray-600">All caught up!</p>
                    <p className="text-sm text-gray-500">No pending requests</p>
                  </div>
                )}
              </div>

              {/* My Leave Balance */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">My Leave Balance</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-bold text-blue-600">{myBalance?.remainingDays || 0}</p>
                      <p className="text-sm text-gray-500">days remaining</p>
                    </div>
                    <div className="w-24 h-24 relative">
                      <svg className="w-24 h-24 transform -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="#e5e7eb"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="#3b82f6"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${((myBalance?.remainingDays || 0) / (myBalance?.totalLeaves || 24)) * 251} 251`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {Math.round(((myBalance?.remainingDays || 0) / (myBalance?.totalLeaves || 24)) * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Total Allocation</span>
                      <span className="font-medium">{myBalance?.totalLeaves || 24} days</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Used</span>
                      <span className="font-medium">{myBalance?.takenDays || 0} days</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setActiveTab('apply-leave')}
                    className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Apply for Leave
                  </button>
                </div>
              </div>
            </div>

            {/* Team Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Team Overview</h3>
                <button
                  onClick={() => setActiveTab('my-team')}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  View all →
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {myTeam.slice(0, 5).map((member) => (
                  <div key={member.id} className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 mx-auto bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-medium">
                      {member.empName.charAt(0)}
                    </div>
                    <p className="mt-2 text-sm font-medium text-gray-900 truncate">{member.empName.split(' ')[0]}</p>
                  </div>
                ))}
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

export default ManagerDashboard;
