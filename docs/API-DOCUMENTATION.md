# API Documentation

The backend exposes REST APIs for Assignment Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AssignmentLearner` | List Assignment Learners |
| POST | `/api/domain/AssignmentLearner` | Create Assignment Learners entry |
| GET | `/api/domain/AssignmentInstructor` | List Assignment Instructors |
| POST | `/api/domain/AssignmentInstructor` | Create Assignment Instructors entry |
| GET | `/api/domain/AssignmentCourseBatch` | List Assignment Course Batches |
| POST | `/api/domain/AssignmentCourseBatch` | Create Assignment Course Batches entry |
| GET | `/api/domain/AssignmentAssessment` | List Assignment Assessments |
| POST | `/api/domain/AssignmentAssessment` | Create Assignment Assessments entry |
| GET | `/api/domain/AssignmentFeeLedger` | List Assignment Fee Ledgers |
| POST | `/api/domain/AssignmentFeeLedger` | Create Assignment Fee Ledgers entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
