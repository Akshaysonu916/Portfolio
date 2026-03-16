import {
  Code2,
  Terminal,
  Database,
  Globe,
  Cpu,
  MessageSquare,
  User,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Briefcase,
  GraduationCap
} from 'lucide-react';

import profileImage from './assets/profile.jpg';

export const personalInfo = {
  name: "Akshay Aneesh",
  profileImage: profileImage,
  title: "Python Django Developer | Full Stack Web Developer",
  bio: [
    "I am a B.Tech student and passionate Python Django developer with experience building full-stack web applications. I enjoy developing scalable backend systems, integrating AI features, and designing user-friendly web platforms.",
    "I have built several real-world projects including a social media platform, an AI-powered recruitment system, and an alumni networking platform using Django, WebSockets, and modern web technologies.",
    "I am constantly learning new technologies and improving my skills in backend development, AI integration, and system design."
  ],
  email: "akshayaneesh916@gmail.com",
  github: "https://github.com/Akshaysonu916",
  linkedin: "https://www.linkedin.com/in/akshay-aneesh-781a80255",
  location: "Kerala, India"
};

export const skills = {
  programming: [
    { name: "Python", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 }
  ],
  frameworks: [
    { name: "Django", level: 92 },
    { name: "Django Channels", level: 80 },
    { name: "AJAX", level: 85 },
    { name: "Tailwind CSS", level: 88 }
  ],
  tools: [
    { name: "Git & GitHub", level: 85 },
    { name: "WebSockets", level: 75 },
    { name: "REST APIs", level: 88 },
    { name: "SQLite", level: 90 }
  ],
  ai: [
    { name: "Machine Learning Basics", level: 70 },
    { name: "NLP", level: 75 },
    { name: "Scikit-Learn", level: 65 }
  ],
  soft: [
    { name: "Problem Solving", level: 95 },
    { name: "Communication", level: 90 },
    { name: "Team Collaboration", level: 92 },
    { name: "Continuous Learning", level: 98 }
  ]
};

export const experience = [
  {
    id: 1,
    type: "work",
    title: "Python Django Intern",
    organization: "Bridgeon",
    duration: "3 Weeks",
    description: "Developed backend features using Django. Worked on database models and views. Assisted in building dynamic web applications.",
    icon: Briefcase
  },
  {
    id: 2,
    type: "education",
    title: "Bachelor of Technology (B.Tech)",
    organization: "institute of engineering and technology calicut university",
    duration: "Present",
    description: "Specialization: Information Technology",
    icon: GraduationCap
  }
];

export const projects = [
  {
    id: 1,
    title: "Hirenix – AI Powered Recruitment System",
    description: "An AI-driven recruitment platform that automates candidate screening and evaluation. Uses an ATS resume parser to extract data and compares it with job requirements using NLP and cosine similarity. Features a 3-level hiring pipeline including MCQ assessment, AI voice interview, and HR scheduling.",
    techStack: ["Python", "Django", "Machine Learning", "NLP", "Scikit", "SQLite", "JS"],
    link: "https://github.com/YaduKrishna7/hirenix_final.git",
    icon: Cpu
  },
  {
    id: 2,
    title: "Alumni Hub – Alumni Networking Platform",
    description: "A networking platform connecting alumni and students. Features role-based dashboards for Admin, Alumni, and Students with connection requests, messaging, and job post capabilities.",
    techStack: ["Python", "Django", "SQLite", "JavaScript", "AJAX"],
    link: "https://github.com/Akshaysonu916/alumni-hub.git",
    icon: Globe
  },
  {
    id: 3,
    title: "Social Media Platform",
    description: "A social media web application supporting real-time messaging, stories with 24h expiration, post sharing, likes, media sharing, voice notes in chat, and toast notifications.",
    techStack: ["Python", "Django", "Channels", "WebSockets", "AJAX"],
    link: "https://github.com/Akshaysonu916/Social-Media.git",
    icon: MessageSquare
  },
  {
    id: 4,
    title: "Marvel vs DC Web Project",
    description: "A themed web application showcasing characters from Marvel and DC universes with interactive UI elements and responsive design.",
    techStack: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/Akshaysonu916/Marvel-vs-DC",
    icon: Code2
  }
];
