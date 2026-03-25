# Easy Leave - Leave Management System

A full-stack leave management application built with React (Frontend) and Spring Boot (Backend).

## 🚀 Project Structure

```
easy-leave/
├── backend/                    # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/easyleave/
│   │   │   │   ├── config/         # Configuration files
│   │   │   │   ├── controller/     # REST Controllers
│   │   │   │   ├── dto/            # Data Transfer Objects
│   │   │   │   ├── model/          # JPA Entities
│   │   │   │   ├── repository/     # JPA Repositories
│   │   │   │   ├── security/       # JWT & Security Config
│   │   │   │   └── service/        # Business Logic
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── database/
│   │       └── schema.sql          # Database Schema
│   └── pom.xml
├── src/                        # React Frontend
│   ├── components/             # Reusable Components
│   ├── context/                # React Context (Auth)
│   ├── data/                   # Mock Data
│   ├── pages/                  # Page Components
│   └── services/               # API Services
└── README.md
```

## 📋 Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Manager, Employee)
- Secure password handling with BCrypt

### Leave Management
- Apply for leave with multiple leave types
- Track leave balance
- View leave history
- Manager approval/rejection workflow

### Dashboards
- **Employee Dashboard**: Apply leave, view history, check balance
- **Manager Dashboard**: Approve/reject team requests, view team, apply own leave
- **Admin Dashboard**: View all requests, employees, managers, reports

## 🗃️ Database Schema

### User Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT | Primary Key |
| emp_name | VARCHAR(100) | Employee Name |
| email | VARCHAR(100) | Unique Email |
| password | VARCHAR(255) | BCrypt Hashed |
| role | ENUM | ADMIN, MANAGER, EMPLOYEE |
| manager_id | BIGINT | FK to users.id |
| department | VARCHAR(100) | Department Name |

### Leave Request Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT | Primary Key |
| emp_id | BIGINT | FK to users.id |
| emp_name | VARCHAR(100) | Employee Name |
| start_date | DATE | Leave Start |
| end_date | DATE | Leave End |
| reason | TEXT | Leave Reason |
| leave_type | ENUM | CASUAL, SICK, ANNUAL, etc. |
| applied_date | DATE | Application Date |
| approved_by | BIGINT | Manager ID |
| approved_date | DATE | Approval Date |
| status | ENUM | PENDING, APPROVED, REJECTED |

### Leave Balance Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT | Primary Key |
| emp_id | BIGINT | FK to users.id |
| emp_name | VARCHAR(100) | Employee Name |
| taken_days | INT | Days Used |
| remaining_days | INT | Days Left |
| total_leaves | INT | Total Allocation |

## 🔐 Demo Credentials

### Admin
- **Email:** admin@easyleave.com
- **Password:** admin123

### Managers (5)
| Name | Email | Department |
|------|-------|------------|
| John Smith | john.manager@easyleave.com | Engineering |
| Sarah Johnson | sarah.manager@easyleave.com | Marketing |
| Michael Brown | michael.manager@easyleave.com | Finance |
| Emily Davis | emily.manager@easyleave.com | HR |
| David Wilson | david.manager@easyleave.com | Operations |
- **Password for all:** manager123

### Employees (10)
| Name | Email | Manager |
|------|-------|---------|
| Alice Cooper | alice@easyleave.com | John Smith |
| Bob Martin | bob@easyleave.com | John Smith |
| Charlie White | charlie@easyleave.com | Sarah Johnson |
| Diana Ross | diana@easyleave.com | Sarah Johnson |
| Edward King | edward@easyleave.com | Michael Brown |
| Fiona Green | fiona@easyleave.com | Michael Brown |
| George Hall | george@easyleave.com | Emily Davis |
| Hannah Lee | hannah@easyleave.com | Emily Davis |
| Ivan Moore | ivan@easyleave.com | David Wilson |
| Julia Clark | julia@easyleave.com | David Wilson |
- **Password for all:** emp123

## 🚀 Getting Started

### Frontend (React)
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Backend (Spring Boot)

#### 1. Configure Aiven MySQL
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://YOUR-AIVEN-HOST:PORT/YOUR-DATABASE?ssl-mode=REQUIRED
spring.datasource.username=YOUR-USERNAME
spring.datasource.password=YOUR-PASSWORD
```

#### 2. Run the Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start at `http://localhost:8080`

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/validate` - Validate JWT token

### Leave Management
- `POST /api/leaves/apply` - Apply for leave
- `GET /api/leaves/my-leaves/{empId}` - Get employee leaves
- `GET /api/leaves/balance/{empId}` - Get leave balance
- `GET /api/leaves/all` - Get all leaves (Admin)
- `GET /api/leaves/pending` - Get pending leaves
- `PUT /api/leaves/approve/{leaveId}` - Approve leave
- `PUT /api/leaves/reject/{leaveId}` - Reject leave

### User Management
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

## 📱 Screenshots

### Login Page
- Clean, modern login interface
- Quick login buttons for demo

### Employee Dashboard
- Leave balance overview
- Apply for leave form
- Leave history

### Manager Dashboard
- Team pending requests
- Approve/Reject workflow
- Team member overview

### Admin Dashboard
- System-wide statistics
- All employees/managers view
- Department reports

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite 7
- Tailwind CSS 4
- React Router DOM
- Lucide React Icons
- date-fns

### Backend
- Java 21
- Spring Boot 3.2
- Spring Security
- Spring Data JPA
- JWT (jjwt)
- MySQL (Aiven Cloud)
- Lombok
- Maven

## 📄 License

MIT License - Feel free to use this project for learning or production!
