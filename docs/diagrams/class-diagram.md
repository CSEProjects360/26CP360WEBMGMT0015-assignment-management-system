# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AssignmentLearner {
    +learnerCode
    +name
    +category
    +ownerName
    +status
    +rollNo
  }
  class AssignmentInstructor {
    +instructorCode
    +name
    +category
    +ownerName
    +status
    +employeeNo
  }
  class AssignmentCourseBatch {
    +courseBatchCode
    +name
    +category
    +ownerName
    +status
    +batchCode
  }
  class AssignmentAssessment {
    +assessmentCode
    +name
    +category
    +ownerName
    +status
    +assessmentNo
  }
  class AssignmentFeeLedger {
    +feeLedgerCode
    +name
    +category
    +ownerName
    +status
    +receiptNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AssignmentLearner --> AssignmentInstructor
  AssignmentLearner --> AssignmentCourseBatch
  AssignmentLearner --> AssignmentAssessment
  AssignmentLearner --> AssignmentFeeLedger
  User --> AuditLog
```
