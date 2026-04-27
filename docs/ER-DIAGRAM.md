# ER Diagram

This ER diagram describes the main database relationships for Assignment Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Assignment Learners, Assignment Instructors, Assignment Course Batches, Assignment Assessments, Assignment Fee Ledgers. Key fields include Assignment Learners with Assignment Learner Code, Assignment Learner Name, Assignment Category, Education Management Owner, Assignment Learner Status, Assignment Roll Number, Assignment Class / Batch, Assignment Guardian Name; Assignment Instructors with Assignment Instructor Code, Assignment Instructor Name, Assignment Category, Education Management Owner, Assignment Instructor Status, Assignment Employee Number, Assignment Subject, Assignment Department; Assignment Course Batches with Assignment CourseBatch Code, Assignment CourseBatch Name, Assignment Category, Education Management Owner, Assignment CourseBatch Status, Assignment Batch Code, Assignment Course Name, Assignment Schedule; Assignment Assessments with Assignment Assessment Code, Assignment Assessment Name, Assignment Category, Education Management Owner, Assignment Assessment Status, Assignment Assessment Number, Assignment Assessment Type, Assignment Marks; Assignment Fee Ledgers with Assignment FeeLedger Code, Assignment FeeLedger Name, Assignment Category, Education Management Owner, Assignment FeeLedger Status, Assignment Receipt Number, Assignment Amount, Assignment Payment Status.

## Entity Field Summary

- Assignment Learners: Assignment Learner Code, Assignment Learner Name, Assignment Category, Education Management Owner, Assignment Learner Status, Assignment Roll Number, Assignment Class / Batch, Assignment Guardian Name
- Assignment Instructors: Assignment Instructor Code, Assignment Instructor Name, Assignment Category, Education Management Owner, Assignment Instructor Status, Assignment Employee Number, Assignment Subject, Assignment Department
- Assignment Course Batches: Assignment CourseBatch Code, Assignment CourseBatch Name, Assignment Category, Education Management Owner, Assignment CourseBatch Status, Assignment Batch Code, Assignment Course Name, Assignment Schedule
- Assignment Assessments: Assignment Assessment Code, Assignment Assessment Name, Assignment Category, Education Management Owner, Assignment Assessment Status, Assignment Assessment Number, Assignment Assessment Type, Assignment Marks
- Assignment Fee Ledgers: Assignment FeeLedger Code, Assignment FeeLedger Name, Assignment Category, Education Management Owner, Assignment FeeLedger Status, Assignment Receipt Number, Assignment Amount, Assignment Payment Status
