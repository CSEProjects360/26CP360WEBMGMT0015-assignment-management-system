# Presentation Content

## Project

Assignment Management System

## Slide 1: Title

Assignment Management System

Final Year Major Project using HTML + Tailwind, NestJS, SQLite, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Assignment Learners, Assignment Instructors, Assignment Course Batches, Assignment Assessments, and Assignment Fee Ledgers causes delays, duplicate entries, weak reporting, and poor tracking in the assignment domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Assignment Management System centralizes Assignment Learners, Assignment Instructors, Assignment Course Batches, Assignment Assessments, and Assignment Fee Ledgers in one web application with a frontend dashboard, backend REST API, and SQLite storage.

## Slide 6: Technology Stack

Frontend: HTML + Tailwind
Backend: NestJS
Database: SQLite
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the NestJS API. The API validates requests, applies authentication, stores data in SQLite, and exposes Swagger documentation.

## Slide 8: Modules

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

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Assignment Learners, Assignment Instructors, Assignment Course Batches, Assignment Assessments, Assignment Fee Ledgers. Key fields include Assignment Learners with Assignment Learner Code, Assignment Learner Name, Assignment Category, Education Management Owner, Assignment Learner Status, Assignment Roll Number, Assignment Class / Batch, Assignment Guardian Name; Assignment Instructors with Assignment Instructor Code, Assignment Instructor Name, Assignment Category, Education Management Owner, Assignment Instructor Status, Assignment Employee Number, Assignment Subject, Assignment Department; Assignment Course Batches with Assignment CourseBatch Code, Assignment CourseBatch Name, Assignment Category, Education Management Owner, Assignment CourseBatch Status, Assignment Batch Code, Assignment Course Name, Assignment Schedule; Assignment Assessments with Assignment Assessment Code, Assignment Assessment Name, Assignment Category, Education Management Owner, Assignment Assessment Status, Assignment Assessment Number, Assignment Assessment Type, Assignment Marks; Assignment Fee Ledgers with Assignment FeeLedger Code, Assignment FeeLedger Name, Assignment Category, Education Management Owner, Assignment FeeLedger Status, Assignment Receipt Number, Assignment Amount, Assignment Payment Status.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Enroll Learner: Enroll Learner for assignment management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for assignment management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for assignment management with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Assignment Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
