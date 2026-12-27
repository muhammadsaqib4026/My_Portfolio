/* ==========================================================================
   Portfolio Data — Single Source of Truth
   Genuine personal info, education, skills, completed & upcoming projects.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Saqib",
    email: "muhammadsaqib4026@gmail.com",
    whatsappDisplay: "+92 321 1616603",
    whatsappUrl: "https://wa.me/923211616603",
    location: "Wah Cantt, Pakistan",
    github: "https://github.com/muhammadsaqib4026",
    linkedin: "https://linkedin.com/in/muhammad-saqib-5b1970345",
    availability: "Winter 2027 (after 16th Jan) · Remote / On-site / Hybrid",
    photoUrl: "assets/profile%20pic.jpeg",
    cvUrl: "assets/Muhammad_Saqib_Full_Stack_Developer_Intern_Resume.pdf",
  },

  education: {
    degree: "BS Software Engineering",
    university: "COMSATS University Islamabad, Wah Campus",
    period: "Sep 2024 – June 2028",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Databases",
      "Software Requirement Engineering",
      "Software Design & Architecture",
      "Web Technologies",
      "Operating Systems",
    ],
  },

  skills: [
    {
      category: "Frontend Development",
      items: [
        { name: "HTML5", tier: "strong" },
        { name: "CSS3", tier: "strong" },
        { name: "JavaScript", tier: "strong" },
        { name: "Responsive Design", tier: "strong" },
        { name: "Bootstrap", tier: "familiar" },
        { name: "React", tier: "familiar" },
      ],
    },
    {
      category: "Backend Development",
      items: [
        { name: "Python", tier: "strong" },
        { name: "Flask", tier: "strong" },
        { name: "Express.js", tier: "strong" },
        { name: "REST APIs", tier: "working" },
        { name: "Authentication", tier: "working" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "PostgreSQL", tier: "strong" },
        { name: "SQL", tier: "strong" },
        { name: "SQLite", tier: "strong" },
        { name: "MongoDB", tier: "strong" },
        { name: "SQLAlchemy", tier: "working" },
      ],
    },
    {
      category: "Programming Languages",
      items: [
        { name: "Python", tier: "strong" },
        { name: "JavaScript", tier: "strong" },
        { name: "C++", tier: "strong" },
        { name: "Java", tier: "familiar" },
        { name: "8086 Assembly", tier: "working" },
      ],
    },
    {
      category: "Tools & Platforms",
      items: [
        { name: "Git", tier: "strong" },
        { name: "GitHub", tier: "strong" },
        { name: "VS Code", tier: "strong" },
        { name: "Jupyter Notebook", tier: "strong" },
        { name: "Postman", tier: "working" },
        { name: "Figma", tier: "working" },
        { name: "Vercel", tier: "working" },
      ],
    },
    {
      category: "Additional Skills (Data & AI)",
      items: [
        { name: "Python Data Analysis", tier: "strong" },
        { name: "Pandas", tier: "strong" },
        { name: "NumPy", tier: "strong" },
        { name: "EDA", tier: "strong" },
        { name: "Basic ML", tier: "working" },
        { name: "Power BI", tier: "familiar" },
      ],
    },
  ],

  projects: [
    {
      id: "spendwise",
      number: "PROJECT 01",
      title: "SpendWise",
      subtitle: "Personal Finance Management Application",
      featured: true,
      previewType: "dashboard",
      image: "assets/image.png",
      imageAlt:
        "SpendWise personal finance dashboard displaying net balance, income, expenses, net savings, and savings rate",
      shortDesc:
        "A full-stack personal finance management application designed to help users manage transactions, track budgets, and monitor their financial activities through a centralized dashboard.",
      featuresHeading: "Key Features",
      features: [
        "User authentication",
        "Transaction management",
        "Budget management",
        "Financial dashboard",
        "PostgreSQL database integration",
        "Secure password handling",
        "Automated testing",
      ],
      note: "Flagship full-stack application deployed on Vercel with source code available on GitHub.",
      stack: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/muhammadsaqib4026/SpendWise",
      liveUrl: "https://spend-wise-rosy-ten.vercel.app",
    },
    {
      id: "ecommerce-store",
      number: "PROJECT 02",
      title: "E-Commerce Store",
      subtitle: "Full Stack E-Commerce Application",
      featured: false,
      previewType: "ecommerce",
      shortDesc:
        "A full-stack e-commerce application concept focused on online product browsing, shopping cart management, user authentication, and order processing.",
      featuresHeading: "Core Scope",
      features: [
        "Product listings",
        "Product details",
        "Shopping cart",
        "User registration and login",
        "Order processing",
        "Database management for products, users, and orders",
      ],
      note: "Application concept demonstrating frontend architecture, backend integration, database modeling, and end-to-end e-commerce workflows.",
      stack: ["HTML", "CSS", "JavaScript", "Python/Django or Node.js/Express.js"],
      githubUrl: "",
      liveUrl: "",
    },
    {
      id: "social-media-platform",
      number: "PROJECT 03",
      title: "Social Media Platform",
      subtitle: "Social Networking Application",
      featured: false,
      previewType: "social",
      shortDesc:
        "A social networking application concept designed to support user profiles, content sharing, and interaction between users.",
      featuresHeading: "Core Scope",
      features: [
        "User profiles",
        "Posts and comments",
        "Like functionality",
        "Follow and unfollow system",
        "User authentication",
        "Database management for social interactions",
      ],
      note: "Application concept focused on relational data structures, user interactions, backend APIs, and frontend integration.",
      stack: ["HTML", "CSS", "JavaScript", "Django or Express.js"],
      githubUrl: "",
      liveUrl: "",
    },
    {
      id: "project-management-tool",
      number: "PROJECT 04",
      title: "Collaborative Project Management Tool",
      subtitle: "Team Project and Task Management Platform",
      featured: false,
      previewType: "kanban",
      shortDesc:
        "A collaborative project management application concept inspired by Trello and Asana, focused on organizing team projects, assigning tasks, and coordinating collaborative work.",
      featuresHeading: "Core Scope",
      features: [
        "Group project creation",
        "Project boards",
        "Task cards",
        "Task assignment",
        "Comments and communication",
        "User authentication",
        "Task and project management",
        "Potential extensions: notifications and real-time updates",
      ],
      note: "Application concept demonstrating structured database relationships, authentication, and collaborative team workflows.",
      stack: ["HTML", "CSS", "JavaScript", "Backend Framework", "Database"],
      githubUrl: "",
      liveUrl: "",
    },
    {
      id: "realtime-collab-app",
      number: "PROJECT 05",
      title: "Real-Time Communication App",
      subtitle: "Video Conferencing and Collaboration Platform",
      featured: false,
      previewType: "realtime",
      shortDesc:
        "A real-time communication and collaboration application concept focused on video conferencing, screen sharing, and interactive collaboration.",
      featuresHeading: "Core Scope",
      features: [
        "Multi-user video calling",
        "Screen sharing",
        "File sharing",
        "Collaborative whiteboard",
        "User authentication",
        "Real-time communication",
        "Backend architecture for data and session management",
      ],
      note: "Application concept exploring real-time communication protocols, media streaming, and interactive team collaboration.",
      stack: ["HTML", "CSS", "JavaScript", "WebRTC", "Socket.io or Firebase"],
      githubUrl: "",
      liveUrl: "",
    },
  ],

  experience: [
    {
      date: "Internship",
      title: "Data Analysis Intern",
      org: "CodeAlpha",
      type: "Internship",
      description:
        "Performed data cleaning, exploratory data analysis, and insight reporting using Python, Pandas, NumPy, and Jupyter Notebook.",
    },
    {
      date: "Competition",
      title: "1st Prize — Data Analysis Challenge",
      org: "4.0 Code War · HITECH University Taxila",
      type: "Award",
      description:
        "Won first prize in the Data Analysis Challenge by analyzing data, surfacing actionable insights, and presenting findings under competition constraints.",
    },
    {
      date: "2026",
      title: "AI Hackathon Leadership",
      org: "Tech Fusion 2026",
      type: "Leadership",
      description:
        "Led coordination and organization for the AI Hackathon track at Tech Fusion 2026.",
    },
    {
      date: "Campus",
      title: "University Society & Event Management",
      org: "COMSATS University Islamabad, Wah Campus",
      type: "Leadership",
      description:
        "Contributed to student society initiatives, technical events, logistics, and peer coordination.",
    },
  ],

  certifications: [
    {
      title: "Coursera Courses & Certifications",
      issuer: "Coursera",
      date: "Verified links to be added",
      url: "",
    },
  ],
};
