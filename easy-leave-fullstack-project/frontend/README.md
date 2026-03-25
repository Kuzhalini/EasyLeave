# Easy Leave - Frontend (React)

## Overview
This is the frontend application for the Easy Leave Management System built with React, Vite, and Tailwind CSS.

## Features

### User Roles
1. **Admin** - Full system access, can view all requests, employees, managers, and reports
2. **Manager** - Can approve/reject team leave requests, view team members, apply for own leave
3. **Employee** - Can apply for leave and view own leave history

### Functionality
- User Authentication with role-based access
- Leave Application with multiple leave types
- Leave Balance tracking
- Leave History viewing
- Manager approval/rejection workflow
- Real-time date handling
- Responsive design for all devices

## Tech Stack
- React 19
- Vite 7
- Tailwind CSS 4
- React Router DOM
- Lucide React (Icons)
- date-fns (Date formatting)

## Setup

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

## Demo Credentials

### Admin
- Email: admin@easyleave.com
- Password: admin123

### Managers (5)
| Name | Email | Password |
|------|-------|----------|
| John Smith | john.manager@easyleave.com | manager123 |
| Sarah Johnson | sarah.manager@easyleave.com | manager123 |
| Michael Brown | michael.manager@easyleave.com | manager123 |
| Emily Davis | emily.manager@easyleave.com | manager123 |
| David Wilson | david.manager@easyleave.com | manager123 |

### Employees (10)
| Name | Email | Password | Manager |
|------|-------|----------|---------|
| Alice Cooper | alice@easyleave.com | emp123 | John Smith |
| Bob Martin | bob@easyleave.com | emp123 | John Smith |
| Charlie White | charlie@easyleave.com | emp123 | Sarah Johnson |
| Diana Ross | diana@easyleave.com | emp123 | Sarah Johnson |
| Edward King | edward@easyleave.com | emp123 | Michael Brown |
| Fiona Green | fiona@easyleave.com | emp123 | Michael Brown |
| George Hall | george@easyleave.com | emp123 | Emily Davis |
| Hannah Lee | hannah@easyleave.com | emp123 | Emily Davis |
| Ivan Moore | ivan@easyleave.com | emp123 | David Wilson |
| Julia Clark | julia@easyleave.com | emp123 | David Wilson |

## Connecting to Backend

Update the API base URL in `src/services/api.js` to point to your Spring Boot backend:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## Leave Types
- Casual Leave
- Sick Leave
- Annual Leave
- Maternity Leave
- Paternity Leave
- Unpaid Leave

## Database Tables

### User Table
- id, emp_name, email, password, role, manager_id, department

### Leave Request Table
- id, emp_id, emp_name, start_date, end_date, reason, leave_type, applied_date, approved_by, approved_date, status

### Leave Balance Table
- id, emp_id, emp_name, taken_days, remaining_days, total_leaves
