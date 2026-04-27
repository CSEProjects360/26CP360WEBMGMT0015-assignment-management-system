# Synopsis

## Project Title

Assignment Management System

## Project Category

Management

## Synopsis

Assignment Management System is a web-based management system designed to help users manage Assignment Learners, Assignment Instructors, Assignment Course Batches, Assignment Assessments, and Assignment Fee Ledgers through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the assignment domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Enroll Learner: Enroll Learner for assignment management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for assignment management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for assignment management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Assignment Learners
- Assignment Instructors
- Assignment Course Batches
- Assignment Assessments
- Assignment Fee Ledgers
- Enroll Learner
- Record Attendance
- Publish Academic Report
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: NestJS
- Database: SQLite
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Assignment Learners: Assignment Learner Code, Assignment Learner Name, Assignment Category, Education Management Owner, Assignment Learner Status, Assignment Roll Number, Assignment Class / Batch, Assignment Guardian Name
- Assignment Instructors: Assignment Instructor Code, Assignment Instructor Name, Assignment Category, Education Management Owner, Assignment Instructor Status, Assignment Employee Number, Assignment Subject, Assignment Department
- Assignment Course Batches: Assignment CourseBatch Code, Assignment CourseBatch Name, Assignment Category, Education Management Owner, Assignment CourseBatch Status, Assignment Batch Code, Assignment Course Name, Assignment Schedule
- Assignment Assessments: Assignment Assessment Code, Assignment Assessment Name, Assignment Category, Education Management Owner, Assignment Assessment Status, Assignment Assessment Number, Assignment Assessment Type, Assignment Marks
- Assignment Fee Ledgers: Assignment FeeLedger Code, Assignment FeeLedger Name, Assignment Category, Education Management Owner, Assignment FeeLedger Status, Assignment Receipt Number, Assignment Amount, Assignment Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
