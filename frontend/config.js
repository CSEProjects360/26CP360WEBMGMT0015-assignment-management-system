window.PROJECT_CONFIG = {
  "projectName": "assignment-management-system",
  "displayName": "Assignment Management",
  "shortDescription": "Assignment Management for education management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready assignment management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Academic Admin",
    "Teacher",
    "Student Coordinator",
    "Account Clerk"
  ],
  "useCases": [
    "Manage assignment learners for Assignment Management",
    "Track assignment instructors and operational ownership",
    "Run enroll learner workflow",
    "Generate assignment reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "GraduationCap",
    "heroTitle": "Assignment Management Workspace",
    "heroSubtitle": "Assignment Management workspace for assignment learners, assignment instructors, assignment course batches, assignment assessments, guided workflows, reports, and audit history.",
    "vectorTitle": "Assignment Management vector dashboard",
    "vectorMotifs": [
      "Assignment Learners",
      "Assignment Instructors",
      "Assignment Course Batches",
      "Assignment Assessments",
      "Assignment Fee Ledgers"
    ],
    "badge": "Academic Major Project",
    "vectorStyle": "education-vector"
  },
  "sidebarGroups": [
    {
      "group": "Academic Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "GraduationCap",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Assignment Learners",
          "icon": "UsersRound",
          "route": "/assignment-learners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Assignment Instructors",
          "icon": "UserRoundCheck",
          "route": "/assignment-instructors",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Assignment Course Batches",
          "icon": "BookOpen",
          "route": "/assignment-course-batches",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Assignment Assessments",
          "icon": "ClipboardCheck",
          "route": "/assignment-assessments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Assignment Fee Ledgers",
          "icon": "Receipt",
          "route": "/assignment-fee-ledgers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Enroll Learner",
          "icon": "ClipboardCheck",
          "route": "/assignment-workflows/enroll-learner",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Attendance",
          "icon": "ClipboardCheck",
          "route": "/assignment-workflows/record-attendance",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Publish Academic Report",
          "icon": "ClipboardCheck",
          "route": "/assignment-workflows/publish-academic-report",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileBarChart",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AssignmentLearner",
      "plural": "Assignment Learners",
      "route": "/assignment-learners",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Assignment Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Assignment Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Assignment Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Assignment Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Assignment Learners",
        "createAction": "Add Assignment Learner",
        "intro": "Assignment Management uses assignment learners to handle assignment operations with domain-specific tracking.",
        "searchPlaceholder": "Search assignment learners by code, name, category, owner, or status...",
        "emptyState": "No assignment learners have been added yet.",
        "successMessage": "Assignment Learner saved successfully.",
        "validationMessage": "Please enter valid assignment learners details."
      },
      "seed": [
        {
          "learnerCode": "AL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Assignment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "rollNo": "AL-2026-0001",
          "className": "Class 8-A",
          "guardianName": "Aarav Sharma",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0002",
          "name": "Diya Patel",
          "category": "Assignment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "rollNo": "AL-2026-0002",
          "className": "Class 9-B",
          "guardianName": "Diya Patel",
          "title": "Assignment Scholarship Review List"
        },
        {
          "learnerCode": "AL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Assignment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "rollNo": "AL-2026-0003",
          "className": "Batch 2026",
          "guardianName": "Rohan Mehta",
          "title": "Assignment Certificate Issue Queue"
        },
        {
          "learnerCode": "AL-2026-0004",
          "name": "Ananya Rao",
          "category": "Assignment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "rollNo": "AL-2026-0004",
          "className": "Grade 10-C",
          "guardianName": "Ananya Rao",
          "title": "Assignment Class 10 Science Batch"
        },
        {
          "learnerCode": "AL-2026-0005",
          "name": "Kabir Singh",
          "category": "Assignment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "rollNo": "AL-2026-0005",
          "className": "Class 8-A",
          "guardianName": "Kabir Singh",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0006",
          "name": "Isha Nair",
          "category": "Assignment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "rollNo": "AL-2026-0006",
          "className": "Class 9-B",
          "guardianName": "Isha Nair",
          "title": "Assignment Scholarship Review List"
        },
        {
          "learnerCode": "AL-2026-0007",
          "name": "Arjun Verma",
          "category": "Assignment Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "rollNo": "AL-2026-0007",
          "className": "Batch 2026",
          "guardianName": "Arjun Verma",
          "title": "Assignment Certificate Issue Queue"
        },
        {
          "learnerCode": "AL-2026-0008",
          "name": "Meera Iyer",
          "category": "Assignment Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "rollNo": "AL-2026-0008",
          "className": "Grade 10-C",
          "guardianName": "Meera Iyer",
          "title": "Assignment Class 10 Science Batch"
        },
        {
          "learnerCode": "AL-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Assignment Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "rollNo": "AL-2026-0009",
          "className": "Class 8-A",
          "guardianName": "Vivaan Joshi",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0010",
          "name": "Sara Khan",
          "category": "Assignment Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "rollNo": "AL-2026-0010",
          "className": "Class 9-B",
          "guardianName": "Sara Khan",
          "title": "Assignment Scholarship Review List"
        }
      ]
    },
    {
      "name": "AssignmentInstructor",
      "plural": "Assignment Instructors",
      "route": "/assignment-instructors",
      "icon": "UserRoundCheck",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Assignment Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Assignment Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Assignment Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Assignment Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Assignment Instructors",
        "createAction": "Manage Assignment Instructor",
        "intro": "Assignment Management uses assignment instructors to handle assignment operations with domain-specific tracking.",
        "searchPlaceholder": "Search assignment instructors by code, name, category, owner, or status...",
        "emptyState": "No assignment instructors have been added yet.",
        "successMessage": "Assignment Instructor saved successfully.",
        "validationMessage": "Please enter valid assignment instructors details."
      },
      "seed": [
        {
          "instructorCode": "AI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Assignment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "employeeNo": "AI-2026-0001",
          "subject": "Northstar Operations Assignment Instructor",
          "department": "Assignment Operations",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "instructorCode": "AI-2026-0002",
          "name": "Diya Patel",
          "category": "Assignment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "employeeNo": "AI-2026-0002",
          "subject": "Greenfield Services Assignment Instructor",
          "department": "Assignment Service",
          "title": "Assignment Scholarship Review List"
        },
        {
          "instructorCode": "AI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Assignment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "employeeNo": "AI-2026-0003",
          "subject": "BluePeak Solutions Assignment Instructor",
          "department": "Assignment Review",
          "title": "Assignment Certificate Issue Queue"
        },
        {
          "instructorCode": "AI-2026-0004",
          "name": "Ananya Rao",
          "category": "Assignment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "employeeNo": "AI-2026-0004",
          "subject": "MetroCare Group Assignment Instructor",
          "department": "Assignment Support",
          "title": "Assignment Class 10 Science Batch"
        },
        {
          "instructorCode": "AI-2026-0005",
          "name": "Kabir Singh",
          "category": "Assignment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "employeeNo": "AI-2026-0005",
          "subject": "Sunrise Associates Assignment Instructor",
          "department": "Assignment Operations",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "instructorCode": "AI-2026-0006",
          "name": "Isha Nair",
          "category": "Assignment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "employeeNo": "AI-2026-0006",
          "subject": "Vertex Admin Office Assignment Instructor",
          "department": "Assignment Service",
          "title": "Assignment Scholarship Review List"
        }
      ]
    },
    {
      "name": "AssignmentCourseBatch",
      "plural": "Assignment Course Batches",
      "route": "/assignment-course-batches",
      "icon": "BookOpen",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Assignment CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Assignment Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Assignment Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Assignment Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Assignment Course Batches",
        "createAction": "Manage Assignment CourseBatch",
        "intro": "Assignment Management uses assignment course batches to handle assignment operations with domain-specific tracking.",
        "searchPlaceholder": "Search assignment course batches by code, name, category, owner, or status...",
        "emptyState": "No assignment course batches have been added yet.",
        "successMessage": "Assignment Course Batch saved successfully.",
        "validationMessage": "Please enter valid assignment course batches details."
      },
      "seed": [
        {
          "courseBatchCode": "ACB-2026-0001",
          "name": "Class 8-A",
          "category": "Assignment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "batchCode": "ACB-2026-0001",
          "courseName": "Aarav Sharma",
          "schedule": "Northstar Operations Assignment Course Batche 1",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "courseBatchCode": "ACB-2026-0002",
          "name": "Class 9-B",
          "category": "Assignment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "batchCode": "ACB-2026-0002",
          "courseName": "Diya Patel",
          "schedule": "Greenfield Services Assignment Course Batche 2",
          "title": "Assignment Scholarship Review List"
        },
        {
          "courseBatchCode": "ACB-2026-0003",
          "name": "Batch 2026",
          "category": "Assignment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "batchCode": "ACB-2026-0003",
          "courseName": "Rohan Mehta",
          "schedule": "BluePeak Solutions Assignment Course Batche 3",
          "title": "Assignment Certificate Issue Queue"
        },
        {
          "courseBatchCode": "ACB-2026-0004",
          "name": "Grade 10-C",
          "category": "Assignment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "batchCode": "ACB-2026-0004",
          "courseName": "Ananya Rao",
          "schedule": "MetroCare Group Assignment Course Batche 4",
          "title": "Assignment Class 10 Science Batch"
        },
        {
          "courseBatchCode": "ACB-2026-0005",
          "name": "Class 8-A",
          "category": "Assignment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "batchCode": "ACB-2026-0005",
          "courseName": "Kabir Singh",
          "schedule": "Sunrise Associates Assignment Course Batche 5",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "courseBatchCode": "ACB-2026-0006",
          "name": "Class 9-B",
          "category": "Assignment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "batchCode": "ACB-2026-0006",
          "courseName": "Isha Nair",
          "schedule": "Vertex Admin Office Assignment Course Batche 6",
          "title": "Assignment Scholarship Review List"
        }
      ]
    },
    {
      "name": "AssignmentAssessment",
      "plural": "Assignment Assessments",
      "route": "/assignment-assessments",
      "icon": "ClipboardCheck",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Assignment Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Assignment Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Assignment Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Assignment Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Assignment Assessments",
        "createAction": "Manage Assignment Assessment",
        "intro": "Assignment Management uses assignment assessments to handle assignment operations with domain-specific tracking.",
        "searchPlaceholder": "Search assignment assessments by code, name, category, owner, or status...",
        "emptyState": "No assignment assessments have been added yet.",
        "successMessage": "Assignment Assessment saved successfully.",
        "validationMessage": "Please enter valid assignment assessments details."
      },
      "seed": [
        {
          "assessmentCode": "AA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Assignment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "assessmentNo": "AA-2026-0001",
          "assessmentType": "Assignment Operations",
          "marks": "Northstar Operations Assignment Assessment 1",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "assessmentCode": "AA-2026-0002",
          "name": "Diya Patel",
          "category": "Assignment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "assessmentNo": "AA-2026-0002",
          "assessmentType": "Assignment Service",
          "marks": "Greenfield Services Assignment Assessment 2",
          "title": "Assignment Scholarship Review List"
        },
        {
          "assessmentCode": "AA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Assignment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "assessmentNo": "AA-2026-0003",
          "assessmentType": "Assignment Review",
          "marks": "BluePeak Solutions Assignment Assessment 3",
          "title": "Assignment Certificate Issue Queue"
        },
        {
          "assessmentCode": "AA-2026-0004",
          "name": "Ananya Rao",
          "category": "Assignment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "assessmentNo": "AA-2026-0004",
          "assessmentType": "Assignment Support",
          "marks": "MetroCare Group Assignment Assessment 4",
          "title": "Assignment Class 10 Science Batch"
        },
        {
          "assessmentCode": "AA-2026-0005",
          "name": "Kabir Singh",
          "category": "Assignment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "assessmentNo": "AA-2026-0005",
          "assessmentType": "Assignment Operations",
          "marks": "Sunrise Associates Assignment Assessment 5",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "assessmentCode": "AA-2026-0006",
          "name": "Isha Nair",
          "category": "Assignment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "assessmentNo": "AA-2026-0006",
          "assessmentType": "Assignment Service",
          "marks": "Vertex Admin Office Assignment Assessment 6",
          "title": "Assignment Scholarship Review List"
        }
      ]
    },
    {
      "name": "AssignmentFeeLedger",
      "plural": "Assignment Fee Ledgers",
      "route": "/assignment-fee-ledgers",
      "icon": "Receipt",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Assignment FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Assignment Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Assignment Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Assignment Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Assignment Fee Ledgers",
        "createAction": "Manage Assignment FeeLedger",
        "intro": "Assignment Management uses assignment fee ledgers to handle assignment operations with domain-specific tracking.",
        "searchPlaceholder": "Search assignment fee ledgers by code, name, category, owner, or status...",
        "emptyState": "No assignment fee ledgers have been added yet.",
        "successMessage": "Assignment Fee Ledger saved successfully.",
        "validationMessage": "Please enter valid assignment fee ledgers details."
      },
      "seed": [
        {
          "feeLedgerCode": "AFL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Assignment Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "receiptNo": "AFL-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AFL-2026-0002",
          "name": "Diya Patel",
          "category": "Assignment Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "receiptNo": "AFL-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Assignment Scholarship Review List"
        },
        {
          "feeLedgerCode": "AFL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Assignment Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "receiptNo": "AFL-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Assignment Certificate Issue Queue"
        },
        {
          "feeLedgerCode": "AFL-2026-0004",
          "name": "Ananya Rao",
          "category": "Assignment Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "receiptNo": "AFL-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Assignment Class 10 Science Batch"
        },
        {
          "feeLedgerCode": "AFL-2026-0005",
          "name": "Kabir Singh",
          "category": "Assignment Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "receiptNo": "AFL-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Assignment Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AFL-2026-0006",
          "name": "Isha Nair",
          "category": "Assignment Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "receiptNo": "AFL-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Assignment Scholarship Review List"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "EnrollLearner",
      "label": "Enroll Learner",
      "description": "Enroll Learner for assignment management with clear steps, ownership, and audit-ready status updates.",
      "route": "/assignment-workflows/enroll-learner",
      "steps": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "actions": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "serviceMethod": "enrollLearner",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordAttendance",
      "label": "Record Attendance",
      "description": "Record Attendance for assignment management with clear steps, ownership, and audit-ready status updates.",
      "route": "/assignment-workflows/record-attendance",
      "steps": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "actions": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "serviceMethod": "recordAttendance",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "PublishAcademicReport",
      "label": "Publish Academic Report",
      "description": "Publish Academic Report for assignment management with clear steps, ownership, and audit-ready status updates.",
      "route": "/assignment-workflows/publish-academic-report",
      "steps": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "actions": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "serviceMethod": "publishAcademicReport",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "education-assignment",
    "sidebarTitle": "Assignment Management for education management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "assignment-management-system",
    "displayName": "Assignment Management",
    "domain": "education-assignment",
    "designTemplateId": "education-sidebar-ops",
    "designTemplateName": "Assignment Management Sidebar Ops",
    "style": "education-major-project",
    "styleDescription": "Assignment Management layout with education-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#2563eb",
      "accent": "#f59e0b",
      "background": "#f8fafc",
      "surface": "#ffffff",
      "muted": "#dbeafe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "education-vector",
    "vectorFamily": "education-assignment",
    "illustration": {
      "title": "Assignment Management visual",
      "motifs": [
        "Assignment Learners",
        "Assignment Instructors",
        "Assignment Course Batches",
        "Assignment Assessments"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Assignment Management Command Center",
  "dashboardIntro": "Assignment Management shows assignment learners, assignment instructors, assignment course batches, assignment assessments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Assignment Management Workflow Board",
  "tableSearchPlaceholder": "Search assignment learners, assignment instructors, assignment course batches...",
  "emptyState": "No assignment learners found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "GraduationCap",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-learners",
      "label": "Assignment Learners",
      "icon": "UsersRound",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-instructors",
      "label": "Assignment Instructors",
      "icon": "UserRoundCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-course-batches",
      "label": "Assignment Course Batches",
      "icon": "BookOpen",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-assessments",
      "label": "Assignment Assessments",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-fee-ledgers",
      "label": "Assignment Fee Ledgers",
      "icon": "Receipt",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-workflows/enroll-learner",
      "label": "Enroll Learner",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-workflows/record-attendance",
      "label": "Record Attendance",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/assignment-workflows/publish-academic-report",
      "label": "Publish Academic Report",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileBarChart",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AssignmentLearner",
      "title": "Total Learners",
      "helper": "count metric from AssignmentLearner",
      "sourceEntity": "AssignmentLearner",
      "metric": "count",
      "value": "39"
    },
    {
      "key": "domain:AssignmentInstructor",
      "title": "Active Instructors",
      "helper": "pendingCount metric from AssignmentInstructor",
      "sourceEntity": "AssignmentInstructor",
      "metric": "pendingCount",
      "value": "30"
    },
    {
      "key": "domain:AssignmentCourseBatch",
      "title": "Open Assessments",
      "helper": "sumValue metric from AssignmentCourseBatch",
      "sourceEntity": "AssignmentCourseBatch",
      "metric": "sumValue",
      "value": "14"
    },
    {
      "key": "domain:AssignmentAssessment",
      "title": "Pending Fees",
      "helper": "todayCount metric from AssignmentAssessment",
      "sourceEntity": "AssignmentAssessment",
      "metric": "todayCount",
      "value": "34"
    }
  ],
  "domainModules": [
    {
      "title": "Assignment Learners",
      "description": "Assignment Learners module with Assignment Learner Code, Assignment Learner Name, Assignment Category, Education Management Owner.",
      "metric": "17",
      "tone": "blue"
    },
    {
      "title": "Assignment Instructors",
      "description": "Assignment Instructors module with Assignment Instructor Code, Assignment Instructor Name, Assignment Category, Education Management Owner.",
      "metric": "31",
      "tone": "emerald"
    },
    {
      "title": "Assignment Course Batches",
      "description": "Assignment Course Batches module with Assignment CourseBatch Code, Assignment CourseBatch Name, Assignment Category, Education Management Owner.",
      "metric": "39",
      "tone": "amber"
    },
    {
      "title": "Assignment Assessments",
      "description": "Assignment Assessments module with Assignment Assessment Code, Assignment Assessment Name, Assignment Category, Education Management Owner.",
      "metric": "10",
      "tone": "rose"
    },
    {
      "title": "Assignment Fee Ledgers",
      "description": "Assignment Fee Ledgers module with Assignment FeeLedger Code, Assignment FeeLedger Name, Assignment Category, Education Management Owner.",
      "metric": "13",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Verify Admission Details",
    "Assign Batch",
    "Collect Documents",
    "Confirm Enrollment"
  ],
  "quickActions": [
    "Enroll Learner",
    "Record Attendance",
    "Publish Academic Report"
  ],
  "insightPanels": [
    {
      "title": "Enroll Learner",
      "value": "11",
      "description": "Enroll Learner for assignment management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Attendance",
      "value": "21",
      "description": "Record Attendance for assignment management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Publish Academic Report",
      "value": "18",
      "description": "Publish Academic Report for assignment management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "learnerCode",
      "label": "Assignment Learner Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Assignment Learner Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Assignment Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Education Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Assignment Learner Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "rollNo",
      "label": "Assignment Roll Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "className",
      "label": "Assignment Class / Batch",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "guardianName",
      "label": "Assignment Guardian Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AssignmentLearner",
    "title": "Assignment Learners",
    "route": "/assignment-learners",
    "createAction": "Add Assignment Learner",
    "intro": "Assignment Management uses assignment learners to handle assignment operations with domain-specific tracking.",
    "searchPlaceholder": "Search assignment learners by code, name, category, owner, or status...",
    "emptyState": "No assignment learners have been added yet.",
    "fields": [
      {
        "name": "learnerCode",
        "label": "Assignment Learner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Assignment Learner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Assignment Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Assignment Learner Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "rollNo",
        "label": "Assignment Roll Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "className",
        "label": "Assignment Class / Batch",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guardianName",
        "label": "Assignment Guardian Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "learnerCode",
        "label": "Assignment Learner Code"
      },
      {
        "key": "name",
        "label": "Assignment Learner Name"
      },
      {
        "key": "category",
        "label": "Assignment Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Assignment Learner Status"
      },
      {
        "key": "rollNo",
        "label": "Assignment Roll Number"
      },
      {
        "key": "className",
        "label": "Assignment Class / Batch"
      },
      {
        "key": "guardianName",
        "label": "Assignment Guardian Name"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AssignmentInstructor",
    "title": "Assignment Instructors",
    "route": "/assignment-instructors",
    "createAction": "Manage Assignment Instructor",
    "intro": "Assignment Management uses assignment instructors to handle assignment operations with domain-specific tracking.",
    "searchPlaceholder": "Search assignment instructors by code, name, category, owner, or status...",
    "emptyState": "No assignment instructors have been added yet.",
    "fields": [
      {
        "name": "instructorCode",
        "label": "Assignment Instructor Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Assignment Instructor Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Assignment Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Assignment Instructor Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "employeeNo",
        "label": "Assignment Employee Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "subject",
        "label": "Assignment Subject",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "Assignment Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "instructorCode",
        "label": "Assignment Instructor Code"
      },
      {
        "key": "name",
        "label": "Assignment Instructor Name"
      },
      {
        "key": "category",
        "label": "Assignment Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Assignment Instructor Status"
      },
      {
        "key": "employeeNo",
        "label": "Assignment Employee Number"
      },
      {
        "key": "subject",
        "label": "Assignment Subject"
      },
      {
        "key": "department",
        "label": "Assignment Department"
      }
    ]
  },
  "entityPages": {
    "AssignmentLearner": {
      "entityName": "AssignmentLearner",
      "title": "Assignment Learners",
      "route": "/assignment-learners",
      "createAction": "Add Assignment Learner",
      "intro": "Assignment Management uses assignment learners to handle assignment operations with domain-specific tracking.",
      "searchPlaceholder": "Search assignment learners by code, name, category, owner, or status...",
      "emptyState": "No assignment learners have been added yet.",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Assignment Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Assignment Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Assignment Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Assignment Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "learnerCode",
          "label": "Assignment Learner Code"
        },
        {
          "key": "name",
          "label": "Assignment Learner Name"
        },
        {
          "key": "category",
          "label": "Assignment Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Assignment Learner Status"
        },
        {
          "key": "rollNo",
          "label": "Assignment Roll Number"
        },
        {
          "key": "className",
          "label": "Assignment Class / Batch"
        },
        {
          "key": "guardianName",
          "label": "Assignment Guardian Name"
        }
      ]
    },
    "AssignmentInstructor": {
      "entityName": "AssignmentInstructor",
      "title": "Assignment Instructors",
      "route": "/assignment-instructors",
      "createAction": "Manage Assignment Instructor",
      "intro": "Assignment Management uses assignment instructors to handle assignment operations with domain-specific tracking.",
      "searchPlaceholder": "Search assignment instructors by code, name, category, owner, or status...",
      "emptyState": "No assignment instructors have been added yet.",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Assignment Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Assignment Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Assignment Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Assignment Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "instructorCode",
          "label": "Assignment Instructor Code"
        },
        {
          "key": "name",
          "label": "Assignment Instructor Name"
        },
        {
          "key": "category",
          "label": "Assignment Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Assignment Instructor Status"
        },
        {
          "key": "employeeNo",
          "label": "Assignment Employee Number"
        },
        {
          "key": "subject",
          "label": "Assignment Subject"
        },
        {
          "key": "department",
          "label": "Assignment Department"
        }
      ]
    },
    "AssignmentCourseBatch": {
      "entityName": "AssignmentCourseBatch",
      "title": "Assignment Course Batches",
      "route": "/assignment-course-batches",
      "createAction": "Manage Assignment CourseBatch",
      "intro": "Assignment Management uses assignment course batches to handle assignment operations with domain-specific tracking.",
      "searchPlaceholder": "Search assignment course batches by code, name, category, owner, or status...",
      "emptyState": "No assignment course batches have been added yet.",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Assignment CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Assignment Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Assignment Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Assignment Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "courseBatchCode",
          "label": "Assignment CourseBatch Code"
        },
        {
          "key": "name",
          "label": "Assignment CourseBatch Name"
        },
        {
          "key": "category",
          "label": "Assignment Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Assignment CourseBatch Status"
        },
        {
          "key": "batchCode",
          "label": "Assignment Batch Code"
        },
        {
          "key": "courseName",
          "label": "Assignment Course Name"
        },
        {
          "key": "schedule",
          "label": "Assignment Schedule"
        }
      ]
    },
    "AssignmentAssessment": {
      "entityName": "AssignmentAssessment",
      "title": "Assignment Assessments",
      "route": "/assignment-assessments",
      "createAction": "Manage Assignment Assessment",
      "intro": "Assignment Management uses assignment assessments to handle assignment operations with domain-specific tracking.",
      "searchPlaceholder": "Search assignment assessments by code, name, category, owner, or status...",
      "emptyState": "No assignment assessments have been added yet.",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Assignment Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Assignment Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Assignment Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Assignment Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "assessmentCode",
          "label": "Assignment Assessment Code"
        },
        {
          "key": "name",
          "label": "Assignment Assessment Name"
        },
        {
          "key": "category",
          "label": "Assignment Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Assignment Assessment Status"
        },
        {
          "key": "assessmentNo",
          "label": "Assignment Assessment Number"
        },
        {
          "key": "assessmentType",
          "label": "Assignment Assessment Type"
        },
        {
          "key": "marks",
          "label": "Assignment Marks"
        }
      ]
    },
    "AssignmentFeeLedger": {
      "entityName": "AssignmentFeeLedger",
      "title": "Assignment Fee Ledgers",
      "route": "/assignment-fee-ledgers",
      "createAction": "Manage Assignment FeeLedger",
      "intro": "Assignment Management uses assignment fee ledgers to handle assignment operations with domain-specific tracking.",
      "searchPlaceholder": "Search assignment fee ledgers by code, name, category, owner, or status...",
      "emptyState": "No assignment fee ledgers have been added yet.",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Assignment FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Assignment FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Assignment Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Assignment FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Assignment Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Assignment Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Assignment Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "feeLedgerCode",
          "label": "Assignment FeeLedger Code"
        },
        {
          "key": "name",
          "label": "Assignment FeeLedger Name"
        },
        {
          "key": "category",
          "label": "Assignment Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Assignment FeeLedger Status"
        },
        {
          "key": "receiptNo",
          "label": "Assignment Receipt Number"
        },
        {
          "key": "amount",
          "label": "Assignment Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Assignment Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready assignment management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage assignment learners for Assignment Management, Track assignment instructors and operational ownership, Run enroll learner workflow, Generate assignment reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Assignment Management domain modelling, Education Management CRUD and dashboard design, Assignment workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Assignment Management needs a focused system for assignment learners, assignment instructors, assignment course batches, assignment assessments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Assignment Management domain modelling",
      "Education Management CRUD and dashboard design",
      "Assignment workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
