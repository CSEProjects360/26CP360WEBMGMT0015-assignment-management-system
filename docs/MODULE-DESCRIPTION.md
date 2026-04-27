# Module Description

Assignment Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Assignment Learners, Assignment Instructors, Assignment Course Batches, Assignment Assessments, and Assignment Fee Ledgers statistics, insight panels, and domain workflow status.
- Assignment Learners: Manages assignment learners with assignment learner code, assignment learner name, assignment category, education management owner, assignment learner status, assignment roll number, assignment class / batch, assignment guardian name.
- Assignment Instructors: Manages assignment instructors with assignment instructor code, assignment instructor name, assignment category, education management owner, assignment instructor status, assignment employee number, assignment subject, assignment department.
- Assignment Course Batches: Manages assignment course batches with assignment coursebatch code, assignment coursebatch name, assignment category, education management owner, assignment coursebatch status, assignment batch code, assignment course name, assignment schedule.
- Assignment Assessments: Manages assignment assessments with assignment assessment code, assignment assessment name, assignment category, education management owner, assignment assessment status, assignment assessment number, assignment assessment type, assignment marks.
- Assignment Fee Ledgers: Manages assignment fee ledgers with assignment feeledger code, assignment feeledger name, assignment category, education management owner, assignment feeledger status, assignment receipt number, assignment amount, assignment payment status.
- Enroll Learner: Supports workflow steps such as Verify Admission Details, Assign Batch, Collect Documents, Confirm Enrollment.
- Record Attendance: Supports workflow steps such as Select Batch, Mark Present Learners, Review Absentees, Save Attendance.
- Publish Academic Report: Supports workflow steps such as Collect Assessments, Calculate Result, Review Performance, Publish Report.
- Reports: Provides summary views for Assignment Learners, Assignment Instructors, Assignment Course Batches, Assignment Assessments, and Assignment Fee Ledgers and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Learners
- Active Instructors
- Open Assessments
- Pending Fees

## Unique Domain Features

- Enroll Learner: Enroll Learner for assignment management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for assignment management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for assignment management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Enroll Learner, Record Attendance, Publish Academic Report
