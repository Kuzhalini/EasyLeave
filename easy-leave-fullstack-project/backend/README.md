# Easy Leave - Backend (Spring Boot)

## Requirements
- Java 21
- Maven 3.9+
- MySQL (Aiven Cloud)

## Setup

### 1. Configure Aiven MySQL Connection
Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://YOUR-AIVEN-HOST:PORT/YOUR-DATABASE?ssl-mode=REQUIRED
spring.datasource.username=YOUR-USERNAME
spring.datasource.password=YOUR-PASSWORD
```

### 2. Build and Run

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The server will start at `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with email/password
- `GET /api/auth/validate` - Validate JWT token

### Leave Management
- `POST /api/leaves/apply` - Apply for leave
- `GET /api/leaves/my-leaves/{empId}` - Get employee's leaves
- `GET /api/leaves/balance/{empId}` - Get leave balance
- `GET /api/leaves/all` - Get all leaves (Admin)
- `GET /api/leaves/pending` - Get pending leaves
- `GET /api/leaves/manager/{managerId}` - Get manager's employees leaves
- `PUT /api/leaves/approve/{leaveId}` - Approve leave
- `PUT /api/leaves/reject/{leaveId}` - Reject leave

### User Management
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

## Default Credentials

### Admin
- Email: admin@easyleave.com
- Password: admin123

### Managers (5)
- john.manager@easyleave.com / manager123
- sarah.manager@easyleave.com / manager123
- michael.manager@easyleave.com / manager123
- emily.manager@easyleave.com / manager123
- david.manager@easyleave.com / manager123

### Employees (10)
- alice@easyleave.com / emp123
- bob@easyleave.com / emp123
- charlie@easyleave.com / emp123
- diana@easyleave.com / emp123
- edward@easyleave.com / emp123
- fiona@easyleave.com / emp123
- george@easyleave.com / emp123
- hannah@easyleave.com / emp123
- ivan@easyleave.com / emp123
- julia@easyleave.com / emp123
