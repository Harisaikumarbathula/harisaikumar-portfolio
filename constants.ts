import { 
    Github, 
    Linkedin, 
    Mail, 
    Phone, 
    MapPin, 
    ExternalLink, 
    Code, 
    Database, 
    Layout, 
    Terminal,
    BookOpen,
    Award
  } from 'lucide-react';
  
  export const PROFILE = {
    name: "BATHULA HARISAIKUMAR",
    role: "Computer Science Engineer (AI & ML)",
    location: "Vijayawada, Andhra Pradesh, India",
    email: "bathulaharisaikumar55@gmail.com",
    phone: "+91 8374106720",
    linkedin: "https://www.linkedin.com/in/harisaikumarbathula/",
    github: "https://github.com/Harisaikumarbathula",
    summary: "Computer Science Engineer specializing in AI and ML with a strong foundation in software and web development. Passionate about building data-driven and innovative solutions to solve real-world problems. Seeking opportunities to contribute to challenging projects while enhancing software and web development skills."
  };
  
  export const SKILLS = {
    languages: ["Python", "HTML", "CSS", "JavaScript (Basics)", "MySQL"],
    frameworks: ["Bootstrap"],
    operatingSystems: ["Windows"],
    tools: ["VS Code", "PyCharm", "GitHub", "MS Word", "PowerPoint"],
    softSkills: ["Teamwork", "Versatility", "Innovative Thinking", "Time Management"]
  };
  
  export const EDUCATION = [
    {
      institution: "Amrita Sai Institute of Science & Technology",
      degree: "B.Tech CSE (AI & ML)",
      duration: "Nov 2021 – April 2025",
      score: "CGPA: 8.53"
    },
    {
      institution: "Sri Chaitanya Junior College",
      degree: "Intermediate (MPC)",
      duration: "June 2019 – March 2021",
      score: "Marks: 923"
    },
    {
      institution: "S.K.P.V.V Hindu High School",
      degree: "SSC",
      duration: "June 2018 – May 2019",
      score: "GPA: 9.3"
    }
  ];
  
  export const PROJECTS = [
    {
      title: "STOCK-PRICE-FORECASTING (Django + ML)",
      tech: ["Python", "Django", "yfinance", "scikit-learn", "pandas", "numpy", "Plotly"],
      description: "Developed Django web app for real-time stock visualization. Integrated Yahoo Finance API using yfinance. Created interactive charts using Plotly. Used Linear Regression model for forecasting. User-friendly search and prediction interface.",
      link: "https://github.com/Harisaikumarbathula/STOCK-PRICE-PREDICTION-USING-DJANGO",
      isLive: false
    },
    {
      title: "TASK-MANAGER APP (Flask + MySQL)",
      tech: ["Flask", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap", "Flask-CORS"],
      description: "A full-stack task management web app providing real-time CRUD operations using Flask and MySQL. Features: RESTful API endpoints, Caching using Flask-Caching, Filter tasks by completion status, Responsive UI built with Bootstrap, Database-managed tasks with timestamps.",
      link: "https://github.com/Harisaikumarbathula/TASK_MANAGER",
      isLive: false
    },
    {
      title: "ECOMMERCE SHOPPING WEBSITE",
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Font Awesome"],
      description: "A complete shopping website with multi-category products, shopping cart, favorites, order history, and account features. Features: Browsing for men, women, kids, skincare, Wishlist/favorites, Shopping cart, Order & address management, Fully responsive UI.",
      link: "https://harisaikumarbathula.github.io/ECOMMERCE-SHOPPING-WEBSITE/",
      isLive: true
    }
  ];
  
  export const CERTIFICATIONS = [
    {
      title: "Python for Data Science",
      issuer: "NPTEL",
      link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL22CS74S2363069009024479"
    },
    {
      title: "SQL and Relational Databases",
      issuer: "IBM",
      link: "https://courses.cognitiveclass.ai/certificates/5d84165f588644879f56d455dab3d334"
    },
    {
      title: "Data Analytics Virtual Internship",
      issuer: "Accenture",
      link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_P7WCj7jb4EKqsLNNW_1721629344531_completion_certificate.pdf"
    }
  ];