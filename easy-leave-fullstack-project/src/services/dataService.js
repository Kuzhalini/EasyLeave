// Data Service - Simulates API calls with localStorage persistence
import { users, leaveBalances, leaveRequests as initialLeaveRequests } from '../data/mockData';

// Initialize localStorage with mock data if not present
const initializeData = () => {
  if (!localStorage.getItem('leaveRequests')) {
    localStorage.setItem('leaveRequests', JSON.stringify(initialLeaveRequests));
  }
  if (!localStorage.getItem('leaveBalances')) {
    localStorage.setItem('leaveBalances', JSON.stringify(leaveBalances));
  }
};

initializeData();

// Helper to get current date
const getCurrentDate = () => new Date().toISOString().split('T')[0];

// Leave Requests
export const getLeaveRequests = () => {
  const data = localStorage.getItem('leaveRequests');
  return data ? JSON.parse(data) : [];
};

export const getLeaveRequestsByEmployee = (empId) => {
  const requests = getLeaveRequests();
  return requests.filter(r => r.empId === empId).sort((a, b) => 
    new Date(b.appliedDate) - new Date(a.appliedDate)
  );
};

export const getLeaveRequestsByManager = (managerId) => {
  const employeeIds = users.filter(u => u.managerId === managerId).map(u => u.id);
  const requests = getLeaveRequests();
  return requests.filter(r => employeeIds.includes(r.empId)).sort((a, b) => 
    new Date(b.appliedDate) - new Date(a.appliedDate)
  );
};

export const getPendingLeaveRequests = () => {
  const requests = getLeaveRequests();
  return requests.filter(r => r.status === 'PENDING');
};

export const getAllLeaveRequests = () => {
  return getLeaveRequests().sort((a, b) => 
    new Date(b.appliedDate) - new Date(a.appliedDate)
  );
};

export const createLeaveRequest = (request) => {
  const requests = getLeaveRequests();
  const newRequest = {
    ...request,
    id: requests.length > 0 ? Math.max(...requests.map(r => r.id)) + 1 : 1,
    appliedDate: getCurrentDate(),
    approvedBy: null,
    approvedDate: null,
    status: 'PENDING'
  };
  requests.push(newRequest);
  localStorage.setItem('leaveRequests', JSON.stringify(requests));
  return newRequest;
};

export const updateLeaveRequest = (id, updates) => {
  const requests = getLeaveRequests();
  const index = requests.findIndex(r => r.id === id);
  if (index !== -1) {
    requests[index] = { ...requests[index], ...updates };
    localStorage.setItem('leaveRequests', JSON.stringify(requests));
    return requests[index];
  }
  return null;
};

export const approveLeave = (leaveId, managerId) => {
  const request = updateLeaveRequest(leaveId, {
    status: 'APPROVED',
    approvedBy: managerId,
    approvedDate: getCurrentDate()
  });
  
  if (request) {
    // Update leave balance
    const startDate = new Date(request.startDate);
    const endDate = new Date(request.endDate);
    const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
    
    const balances = getLeaveBalances();
    const balanceIndex = balances.findIndex(b => b.empId === request.empId);
    if (balanceIndex !== -1) {
      balances[balanceIndex].takenDays += days;
      balances[balanceIndex].remainingDays -= days;
      localStorage.setItem('leaveBalances', JSON.stringify(balances));
    }
  }
  
  return request;
};

export const rejectLeave = (leaveId, managerId) => {
  return updateLeaveRequest(leaveId, {
    status: 'REJECTED',
    approvedBy: managerId,
    approvedDate: getCurrentDate()
  });
};

// Leave Balances
export const getLeaveBalances = () => {
  const data = localStorage.getItem('leaveBalances');
  return data ? JSON.parse(data) : [];
};

export const getLeaveBalance = (empId) => {
  const balances = getLeaveBalances();
  return balances.find(b => b.empId === empId);
};

// Users
export const getUsers = () => users;

export const getUserById = (id) => users.find(u => u.id === id);

export const getEmployeesByManager = (managerId) => {
  return users.filter(u => u.managerId === managerId);
};

export const getManagers = () => users.filter(u => u.role === 'MANAGER');

export const getEmployees = () => users.filter(u => u.role === 'EMPLOYEE');

// Statistics
export const getStatistics = (userId, role) => {
  const requests = getLeaveRequests();
  const balances = getLeaveBalances();
  
  if (role === 'ADMIN') {
    return {
      totalEmployees: users.filter(u => u.role === 'EMPLOYEE').length,
      totalManagers: users.filter(u => u.role === 'MANAGER').length,
      pendingRequests: requests.filter(r => r.status === 'PENDING').length,
      approvedRequests: requests.filter(r => r.status === 'APPROVED').length,
      rejectedRequests: requests.filter(r => r.status === 'REJECTED').length,
      totalRequests: requests.length
    };
  }
  
  if (role === 'MANAGER') {
    const employeeIds = users.filter(u => u.managerId === userId).map(u => u.id);
    const teamRequests = requests.filter(r => employeeIds.includes(r.empId));
    const myBalance = balances.find(b => b.empId === userId);
    
    return {
      teamSize: employeeIds.length,
      pendingRequests: teamRequests.filter(r => r.status === 'PENDING').length,
      approvedRequests: teamRequests.filter(r => r.status === 'APPROVED').length,
      myLeavesTaken: myBalance?.takenDays || 0,
      myLeavesRemaining: myBalance?.remainingDays || 0
    };
  }
  
  // Employee
  const myRequests = requests.filter(r => r.empId === userId);
  const myBalance = balances.find(b => b.empId === userId);
  
  return {
    totalRequests: myRequests.length,
    pendingRequests: myRequests.filter(r => r.status === 'PENDING').length,
    approvedRequests: myRequests.filter(r => r.status === 'APPROVED').length,
    rejectedRequests: myRequests.filter(r => r.status === 'REJECTED').length,
    leavesTaken: myBalance?.takenDays || 0,
    leavesRemaining: myBalance?.remainingDays || 0,
    totalLeaves: myBalance?.totalLeaves || 24
  };
};
