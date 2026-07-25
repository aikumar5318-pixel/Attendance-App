# Attendance App - API Specification

## Base URL
`http://localhost:5000/api/v1`

## Authentication
All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "teacher|student"
}
```

#### POST /auth/login
Login user
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Classes

#### GET /classes
Get all classes (for teacher)

#### POST /classes
Create a new class
```json
{
  "name": "Class 10-A",
  "section": "A",
  "subject": "Mathematics",
  "schedule": "MWF 10:00-11:00"
}
```

#### GET /classes/:id
Get class details

#### PUT /classes/:id
Update class details

#### DELETE /classes/:id
Delete a class

### Attendance

#### POST /attendance/mark
Mark attendance for a class
```json
{
  "classId": "class123",
  "date": "2024-07-25",
  "attendance": [
    {"studentId": "student1", "status": "present"},
    {"studentId": "student2", "status": "absent"}
  ]
}
```

#### GET /attendance/student/:studentId
Get student's attendance history

#### GET /attendance/class/:classId
Get class attendance report

#### GET /attendance/report
Generate attendance report with filters
```
Parameters:
- startDate: YYYY-MM-DD
- endDate: YYYY-MM-DD
- classId: string
- format: json|csv|pdf
```

### Students

#### GET /students
Get all students in a class

#### POST /students
Add student to class

#### DELETE /students/:id
Remove student from class

### Reports

#### GET /reports/attendance
Generate attendance report

#### GET /reports/statistics
Get attendance statistics
