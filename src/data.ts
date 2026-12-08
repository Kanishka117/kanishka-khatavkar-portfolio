// ✏️ EDIT THIS FILE: all site content lives here. Items marked ✏️ are placeholders.
export const profile = {
  name: "Kanishka Khatavkar",
  title: "Software Developer",
  intro:
    "I'm a Computer Science Engineer passionate about building modern applications and solving real-world problems through technology. I enjoy learning new technologies and transforming ideas into practical solutions.",
  about: [
    "I hold a B.Tech in Computer Science and Engineering from Yashoda Technical Campus, Satara, and I build software with Java, Python, SQL and modern web technologies, with a growing focus on machine learning and AI-assisted development.",
    "I have 7 months of professional experience as a Software Developer, plus internships in Java, Python and AI/ML. My work covers implementation, debugging, testing and integrating project modules.",
    "I'm always learning and building projects, from full stack HR systems to ML-driven tools. My goal is a career as a Software Developer, creating practical applications and solving real-world problems.",
  ],
  email: "kanishkakhatavkar117@gmail.com",
  linkedin: "https://www.linkedin.com/in/kanishka-khatavkar-a69375290",
  github: "https://github.com/Kanishka117",
  resume: "/resume.pdf", // ✏️ place your PDF at public/resume.pdf
  photo: "/profile.jpg",
  location: "Satara, Maharashtra, India",
};

export const highlights = [
  { icon: "graduation", label: "Computer Science Engineer", note: "CSE graduate" },
  { icon: "code", label: "Software Developer", note: "Java · Python · Web" },
  { icon: "clock", label: "7 Months Experience", note: "Professional work" },
  { icon: "book", label: "Continuous Learner", note: "Always building" },
];

export const skills = [
  { group: "Programming Languages", icon: "code", items: ["Java", "Python", "SQL", "JavaScript", "TypeScript"] },
  { group: "Frontend", icon: "layout", items: ["HTML", "CSS", "React"] },
  { group: "Backend", icon: "server", items: ["Spring Boot", "REST APIs", "JWT Security"] },
  { group: "Data & Machine Learning", icon: "brain", items: ["Pandas", "Scikit-learn", "Machine Learning", "Data Analysis"] },
  { group: "Database", icon: "database", items: ["MySQL"] },
  { group: "Tools & Core Concepts", icon: "wrench", items: ["VS Code", "Cursor", "Git", "GitHub", "OOP", "Data Structures & Algorithms", "Debugging & Testing"] },
];

export const experience = [
  { role: "Software Developer", company: "Neha Infonet Private Limited", duration: "May 2026 – Present", points: ["Developed 2 full-stack products at the company: Nexora StaffTrack (web HR system + Android app) and an ISP Network Monitoring Portal.", "Built 4 core HR modules (attendance, payroll, leave management, PDF/Excel reports) on REST APIs with JWT security.", "Used AI-assisted development tools to speed up implementation, debugging, testing and module integration."], tech: ["Java", "Spring Boot", "MySQL", "React", "TypeScript", "REST APIs", "JWT"] },
  { role: "AI-ML Intern", company: "Eduskills · Remote", duration: "Jul 2025 – Sep 2025", points: ["Worked on machine-learning model-building tasks using Python, Pandas and Scikit-learn.", "Analyzed relevant factors and explored ways to improve model performance."], tech: ["Python", "Pandas", "Scikit-learn"] },
  { role: "Java Developer Intern", company: "InternPe · Remote", duration: "Feb 2025 – Mar 2025", points: ["Applied Object-Oriented Programming concepts to build reusable components and improve project structure.", "Performed debugging and testing to reduce module-execution issues."], tech: ["Java", "OOP"] },
  { role: "Python Developer Intern", company: "Cognifyz Technologies · Remote", duration: "Jul 2024 – Aug 2024", points: ["Developed 5+ Python automation scripts for basic data-handling tasks.", "Helped debug and improve code."], tech: ["Python"] },
];

export const projects = [
  { title: "Nexora StaffTrack: Employee Management System & Mobile App", description: "A full-stack HR management system with attendance, payroll, leave management and PDF/Excel reports, plus an Android employee app built on REST APIs.", tech: ["Java", "Spring Boot", "MySQL", "JWT", "Bootstrap", "React Native", "TypeScript", "Kotlin"], github: "", image: "", company: true }, // ✏️
  { title: "AI-Powered Educational Career Guidance System", description: "An AI-based educational platform designed to help students with career guidance, course recommendations, internship suggestions and mock tests with performance tracking.", tech: ["Python", "Streamlit", "AI", "Machine Learning", "SQL"], github: "", image: "", company: false }, // ✏️
  { title: "ISP Network Monitoring Portal", description: "A web-based ISP management portal designed to monitor network traffic, manage users and provide security-related monitoring features.", tech: ["React", "TypeScript", "Java", "Spring Boot", "MySQL"], github: "", image: "", company: true }, // ✏️
  { title: "AI-Powered Personal Finance Tracker", description: "A finance-tracking application that analyzes spending patterns, categorizes expenses and suggests budgeting improvements using machine learning and API integrations.", tech: ["Python", "Flask", "Machine Learning", "APIs"], github: "", image: "", company: false }, // ✏️
  { title: "Suicide Rate Prediction Using Machine Learning", description: "ML models (Regression, Decision Trees and Random Forest) that predict suicide rates from demographic, economic and mental-health factors. Random Forest outperformed the traditional methods tested.", tech: ["Python", "Scikit-learn", "Pandas", "Random Forest"], github: "https://github.com/Kanishka117/Suicide-Rate-Prediction-", image: "", company: false }, // ✏️
];

export const education = [
  { degree: "B.Tech in Computer Science and Engineering", college: "Yashoda Technical Campus, Satara", detail: "DBATU University · CGPA: 7.2", duration: "2022 – 2026" },
  { degree: "HSC (12th)", college: "Yashwantrao Chavan Institute of Science, Satara", detail: "64.83%", duration: "2021 – 2022" },
  { degree: "SSC (10th)", college: "Sadhana Madhyamik Vidyalaya, Satara", detail: "93%", duration: "2020" },
];

export const certifications = [
  { title: "Java Full Stack Development with Project", issuer: "EduSkills Academy", date: "Mar 2026", link: "" },
  { title: "Python & SQL for Data Science", issuer: "Scaler", date: "Apr 2024 – May 2024", link: "" },
  { title: "Core Java Programming", issuer: "Suryoday Computer Institute, Satara", date: "May 2023 – Nov 2023", link: "" },
];

export const nav = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Certifications", "Contact"];

