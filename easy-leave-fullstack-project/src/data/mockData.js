// Mock data simulating database - Hardcoded 10 Employees and 5 Managers
// Today's date reference for real-time simulation

const today = new Date();
const formatDate = (date) => date.toISOString().split('T')[0];

// Helper to generate dates
const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

// Users Table - 1 Admin, 5 Managers, 10 Employees
export const users = [
  // Admin
  {
    id: 1,
    empName: "Super Admin",
    email: "admin@easyleave.com",
    password: "admin123",
    role: "ADMIN",
    managerId: null,
    department: "Administration"
  },
  // Managers (5) - They don't have a manager_id as they're independent
  {
    id: 2,
    empName: "John Smith",
    email: "john.manager@easyleave.com",
    password: "manager123",
    role: "MANAGER",
    managerId: null,
    department: "Engineering"
  },
  {
    id: 3,
    empName: "Sarah Johnson",
    email: "sarah.manager@easyleave.com",
    password: "manager123",
    role: "MANAGER",
    managerId: null,
    department: "Marketing"
  },
  {
    id: 4,
    empName: "Michael Brown",
    email: "michael.manager@easyleave.com",
    password: "manager123",
    role: "MANAGER",
    managerId: null,
    department: "Finance"
  },
  {
    id: 5,
    empName: "Emily Davis",
    email: "emily.manager@easyleave.com",
    password: "manager123",
    role: "MANAGER",
    managerId: null,
    department: "HR"
  },
  {
    id: 6,
    empName: "David Wilson",
    email: "david.manager@easyleave.com",
    password: "manager123",
    role: "MANAGER",
    managerId: null,
    department: "Operations"
  },
  // Employees (10) - Each reports to a manager
  {
    id: 7,
    empName: "Alice Cooper",
    email: "alice@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 2, // Reports to John Smith
    department: "Engineering"
  },
  {
    id: 8,
    empName: "Bob Martin",
    email: "bob@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 2, // Reports to John Smith
    department: "Engineering"
  },
  {
    id: 9,
    empName: "Charlie White",
    email: "charlie@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 3, // Reports to Sarah Johnson
    department: "Marketing"
  },
  {
    id: 10,
    empName: "Diana Ross",
    email: "diana@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 3, // Reports to Sarah Johnson
    department: "Marketing"
  },
  {
    id: 11,
    empName: "Edward King",
    email: "edward@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 4, // Reports to Michael Brown
    department: "Finance"
  },
  {
    id: 12,
    empName: "Fiona Green",
    email: "fiona@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 4, // Reports to Michael Brown
    department: "Finance"
  },
  {
    id: 13,
    empName: "George Hall",
    email: "george@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 5, // Reports to Emily Davis
    department: "HR"
  },
  {
    id: 14,
    empName: "Hannah Lee",
    email: "hannah@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 5, // Reports to Emily Davis
    department: "HR"
  },
  {
    id: 15,
    empName: "Ivan Moore",
    email: "ivan@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 6, // Reports to David Wilson
    department: "Operations"
  },
  {
    id: 16,
    empName: "Julia Clark",
    email: "julia@easyleave.com",
    password: "emp123",
    role: "EMPLOYEE",
    managerId: 6, // Reports to David Wilson
    department: "Operations"
  }
];

// Leave Balance Table
export const leaveBalances = [
  // Managers
  { id: 1, empId: 2, empName: "John Smith", takenDays: 3, remainingDays: 21, totalLeaves: 24 },
  { id: 2, empId: 3, empName: "Sarah Johnson", takenDays: 2, remainingDays: 22, totalLeaves: 24 },
  { id: 3, empId: 4, empName: "Michael Brown", takenDays: 5, remainingDays: 19, totalLeaves: 24 },
  { id: 4, empId: 5, empName: "Emily Davis", takenDays: 1, remainingDays: 23, totalLeaves: 24 },
  { id: 5, empId: 6, empName: "David Wilson", takenDays: 4, remainingDays: 20, totalLeaves: 24 },
  // Employees
  { id: 6, empId: 7, empName: "Alice Cooper", takenDays: 5, remainingDays: 19, totalLeaves: 24 },
  { id: 7, empId: 8, empName: "Bob Martin", takenDays: 3, remainingDays: 21, totalLeaves: 24 },
  { id: 8, empId: 9, empName: "Charlie White", takenDays: 7, remainingDays: 17, totalLeaves: 24 },
  { id: 9, empId: 10, empName: "Diana Ross", takenDays: 2, remainingDays: 22, totalLeaves: 24 },
  { id: 10, empId: 11, empName: "Edward King", takenDays: 4, remainingDays: 20, totalLeaves: 24 },
  { id: 11, empId: 12, empName: "Fiona Green", takenDays: 6, remainingDays: 18, totalLeaves: 24 },
  { id: 12, empId: 13, empName: "George Hall", takenDays: 1, remainingDays: 23, totalLeaves: 24 },
  { id: 13, empId: 14, empName: "Hannah Lee", takenDays: 8, remainingDays: 16, totalLeaves: 24 },
  { id: 14, empId: 15, empName: "Ivan Moore", takenDays: 3, remainingDays: 21, totalLeaves: 24 },
  { id: 15, empId: 16, empName: "Julia Clark", takenDays: 5, remainingDays: 19, totalLeaves: 24 }
];

// Leave Requests Table
export const leaveRequests = [
  {
    id: 1,
    empId: 7,
    empName: "Alice Cooper",
    startDate: formatDate(addDays(today, -10)),
    endDate: formatDate(addDays(today, -8)),
    reason: "Family vacation - visiting relatives",
    leaveType: "CASUAL",
    appliedDate: formatDate(addDays(today, -15)),
    approvedBy: 2,
    approvedDate: formatDate(addDays(today, -12)),
    status: "APPROVED"
  },
  {
    id: 2,
    empId: 8,
    empName: "Bob Martin",
    startDate: formatDate(addDays(today, 5)),
    endDate: formatDate(addDays(today, 7)),
    reason: "Personal work - house shifting",
    leaveType: "CASUAL",
    appliedDate: formatDate(today),
    approvedBy: null,
    approvedDate: null,
    status: "PENDING"
  },
  {
    id: 3,
    empId: 9,
    empName: "Charlie White",
    startDate: formatDate(addDays(today, -5)),
    endDate: formatDate(addDays(today, -3)),
    reason: "Medical checkup and treatment",
    leaveType: "SICK",
    appliedDate: formatDate(addDays(today, -7)),
    approvedBy: 3,
    approvedDate: formatDate(addDays(today, -6)),
    status: "APPROVED"
  },
  {
    id: 4,
    empId: 11,
    empName: "Edward King",
    startDate: formatDate(addDays(today, 10)),
    endDate: formatDate(addDays(today, 15)),
    reason: "Annual vacation to Europe",
    leaveType: "ANNUAL",
    appliedDate: formatDate(addDays(today, -2)),
    approvedBy: null,
    approvedDate: null,
    status: "PENDING"
  },
  {
    id: 5,
    empId: 13,
    empName: "George Hall",
    startDate: formatDate(addDays(today, -20)),
    endDate: formatDate(addDays(today, -18)),
    reason: "Wedding ceremony",
    leaveType: "CASUAL",
    appliedDate: formatDate(addDays(today, -25)),
    approvedBy: 5,
    approvedDate: formatDate(addDays(today, -23)),
    status: "APPROVED"
  },
  {
    id: 6,
    empId: 15,
    empName: "Ivan Moore",
    startDate: formatDate(addDays(today, 3)),
    endDate: formatDate(addDays(today, 4)),
    reason: "Doctor appointment",
    leaveType: "SICK",
    appliedDate: formatDate(addDays(today, -1)),
    approvedBy: null,
    approvedDate: null,
    status: "PENDING"
  },
  {
    id: 7,
    empId: 10,
    empName: "Diana Ross",
    startDate: formatDate(addDays(today, -30)),
    endDate: formatDate(addDays(today, -28)),
    reason: "Personal emergency",
    leaveType: "CASUAL",
    appliedDate: formatDate(addDays(today, -32)),
    approvedBy: 3,
    approvedDate: formatDate(addDays(today, -31)),
    status: "REJECTED"
  },
  {
    id: 8,
    empId: 14,
    empName: "Hannah Lee",
    startDate: formatDate(addDays(today, 8)),
    endDate: formatDate(addDays(today, 12)),
    reason: "Family function",
    leaveType: "CASUAL",
    appliedDate: formatDate(today),
    approvedBy: null,
    approvedDate: null,
    status: "PENDING"
  }
];

// Leave Types
export const leaveTypes = [
  { value: "CASUAL", label: "Casual Leave" },
  { value: "SICK", label: "Sick Leave" },
  { value: "ANNUAL", label: "Annual Leave" },
  { value: "MATERNITY", label: "Maternity Leave" },
  { value: "PATERNITY", label: "Paternity Leave" },
  { value: "UNPAID", label: "Unpaid Leave" }
];

// Helper functions
export const getManagerName = (managerId) => {
  const manager = users.find(u => u.id === managerId);
  return manager ? manager.empName : "N/A";
};

export const getEmployeesByManager = (managerId) => {
  return users.filter(u => u.managerId === managerId);
};

export const getDepartments = () => {
  return [...new Set(users.map(u => u.department))];
};
