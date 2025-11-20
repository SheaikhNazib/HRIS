# HRIS Backend (NestJS)

A fully functional NestJS backend implementation based on the provided ERD diagram for Human Resources Information System.

## Features

- **Flexible Database Support**: Works with PostgreSQL, MySQL, and other TypeORM-supported databases
- **Complete Entity Relations**: All entities from ERD with proper relationships
- **RESTful APIs**: CRUD operations for employees, departments, and attendance
- **TypeScript**: Fully typed with strict type checking
- **Data Validation**: Input validation using class-validator
- **Auto-generated Documentation**: API endpoints with proper decorators

## Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Database Setup:**
   - Copy `.env.example` to `.env`
   - Configure your database credentials:
```env
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=hris_db
```

3. **Run the application:**
```bash
npm run start:dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Employees
- `GET /employees` - List all employees
- `POST /employees` - Create new employee
- `GET /employees/:id` - Get employee by ID
- `PATCH /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee

### Departments
- `GET /departments` - List all departments
- `POST /departments` - Create new department
- `GET /departments/:id` - Get department by ID
- `PATCH /departments/:id` - Update department
- `DELETE /departments/:id` - Delete department

### Attendance
- `GET /attendance/daily` - List all daily attendance records
- `GET /attendance/employee/:id` - Get attendance by employee
- `GET /attendance/logs` - List all attendance logs
- `POST /attendance/log` - Create attendance log entry

## Database Entities

The system implements all entities from the ERD:
- Employees with positions and relationships
- Departments and designations
- Attendance tracking (daily records and logs)
- Leave management (types and requests)
- Asset management
- Employee documents
- Shifts and payroll (structure ready)

## Architecture

- **Modular Design**: Each feature in separate modules
- **Repository Pattern**: TypeORM repositories for data access
- **DTOs**: Request/response validation with class-validator
- **Flexible Configuration**: Environment-based database configuration
- **Scalable Structure**: Easy to extend with additional modules

## Development

```bash
# Development mode with hot reload
npm run start:dev

# Build for production
npm run build

# Start production server
npm start
```
