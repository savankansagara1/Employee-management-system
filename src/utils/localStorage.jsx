/* localStorage.clear();
 */
const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "e@e.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Sales Report",
        description: "Complete and submit the monthly sales report.",
        date: "2025-09-02",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Client Follow-up",
        description: "Call the pending clients for feedback.",
        date: "2025-09-03",
        category: "Communication",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Update CRM",
        description: "Update customer data in CRM system.",
        date: "2025-09-05",
        category: "Data Entry",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 1 },
  },
  {
    id: 2,
    firstName: "Ishita",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Fix UI Bugs",
        description: "Resolve UI bugs reported by QA team.",
        date: "2025-09-01",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Deploy Update",
        description: "Deploy the new feature update to staging server.",
        date: "2025-09-04",
        category: "Deployment",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Team Meeting",
        description: "Weekly sync-up with the project team.",
        date: "2025-09-02",
        category: "Meetings",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Prepare Presentation",
        description: "Prepare project progress presentation for manager.",
        date: "2025-09-03",
        category: "Documentation",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Code Review",
        description: "Review pull requests from junior developers.",
        date: "2025-09-05",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
  },
  {
    id: 4,
    firstName: "Priya",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Database Backup",
        description: "Run scheduled backup of company database.",
        date: "2025-09-01",
        category: "Maintenance",
        active: false,
        newTask: true,
        completed: true,
        failed: false,
      },
      {
        title: "Security Audit",
        description: "Check and fix server security vulnerabilities.",
        date: "2025-09-06",
        category: "Security",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
  },
  {
    id: 5,
    firstName: "Kunal",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Social Media Posts",
        description: "Schedule posts for social media campaigns.",
        date: "2025-09-02",
        category: "Marketing",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Email Campaign",
        description: "Design and send email campaign to clients.",
        date: "2025-09-04",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Market Research",
        description: "Collect competitor analysis data.",
        date: "2025-09-05",
        category: "Research",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
    taskCount: { active: 1, newTask: 2, completed: 1, failed: 0 },
  },
];

const admin = [
  {
    id: 1,
    firstName: "Rajesh",
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employees, admin };
};
