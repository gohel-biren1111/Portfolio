// Mock Data for Biren Gohel Portfolio

export const personalInfo = {
  name: "Biren Gohel",
  title: "Frontend Developer",
  email: "biren.gohel@example.com",
  location: "Mumbai, India",
  bio: [
    "I'm a passionate Frontend Developer with 5+ years of experience crafting beautiful, responsive, and user-friendly web applications. My expertise lies in building modern web experiences using React, Next.js, and cutting-edge frontend technologies.",
    "I specialize in transforming complex problems into simple, elegant interfaces. With a keen eye for design and a strong foundation in JavaScript, I create seamless digital experiences that users love.",
    "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community."
  ],
  stats: {
    experience: "5+",
    experienceLabel: "Years Experience",
    projects: "50+",
    projectsLabel: "Projects Completed",
    clients: "30+",
    clientsLabel: "Happy Clients"
  },
  social: {
    github: "https://github.com/birengohel",
    linkedin: "https://linkedin.com/in/birengohel",
    twitter: "https://twitter.com/birengohel",
    email: "biren.gohel@example.com"
  },
  resume: "/resume.pdf"
};

export const skills = {
  frontend: [
    { name: "React", level: 95, icon: "react" },
    { name: "Next.js", level: 90, icon: "nextjs" },
    { name: "JavaScript", level: 95, icon: "javascript" },
    { name: "TypeScript", level: 85, icon: "typescript" },
    { name: "HTML5", level: 98, icon: "html" },
    { name: "CSS3/SCSS", level: 95, icon: "css" },
    { name: "Tailwind CSS", level: 90, icon: "tailwind" },
    { name: "Redux", level: 85, icon: "redux" },
    { name: "Framer Motion", level: 80, icon: "framer" }
  ],
  backend: [
    { name: "Node.js", level: 75, icon: "nodejs" },
    { name: "Express", level: 70, icon: "express" },
    { name: "MongoDB", level: 65, icon: "mongodb" },
    { name: "REST APIs", level: 80, icon: "api" },
    { name: "Firebase", level: 70, icon: "firebase" }
  ],
  tools: [
    { name: "Git", level: 90, icon: "git" },
    { name: "GitHub", level: 90, icon: "github" },
    { name: "VS Code", level: 95, icon: "vscode" },
    { name: "Figma", level: 75, icon: "figma" },
    { name: "Webpack", level: 70, icon: "webpack" },
    { name: "Vite", level: 80, icon: "vite" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A fully responsive e-commerce platform with shopping cart, payment integration, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
    category: "Web",
    tags: ["React", "Next.js", "Stripe", "MongoDB"],
    liveUrl: "https://ecommerce-demo.vercel.app",
    githubUrl: "https://github.com/birengohel/ecommerce-platform",
    featured: true
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
    category: "Web",
    tags: ["React", "Redux", "Firebase", "Framer Motion"],
    liveUrl: "https://taskmanager-demo.vercel.app",
    githubUrl: "https://github.com/birengohel/task-manager",
    featured: true
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Modern, animated portfolio website with smooth transitions, dark mode, and interactive elements.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    category: "UI",
    tags: ["Next.js", "SCSS", "Framer Motion", "TypeScript"],
    liveUrl: "https://portfolio-demo.vercel.app",
    githubUrl: "https://github.com/birengohel/portfolio",
    featured: true
  },
  {
    id: 4,
    title: "Weather Dashboard",
    description: "Real-time weather dashboard with location-based forecasts, interactive maps, and beautiful data visualizations.",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop",
    category: "Web",
    tags: ["React", "OpenWeather API", "Chart.js", "CSS3"],
    liveUrl: "https://weather-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/birengohel/weather-dashboard",
    featured: false
  },
  {
    id: 5,
    title: "Animated Landing Page",
    description: "High-performance landing page with scroll-triggered animations, parallax effects, and stunning visual design.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
    category: "Animation",
    tags: ["React", "Framer Motion", "GSAP", "Tailwind CSS"],
    liveUrl: "https://animated-landing-demo.vercel.app",
    githubUrl: "https://github.com/birengohel/animated-landing",
    featured: false
  },
  {
    id: 6,
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media management with real-time metrics, charts, and performance insights.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    category: "UI",
    tags: ["React", "Redux Toolkit", "D3.js", "Material-UI"],
    liveUrl: "https://social-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/birengohel/social-dashboard",
    featured: false
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    text: "Biren is an exceptional developer who consistently delivers high-quality work. His attention to detail and ability to translate design concepts into beautiful, functional interfaces is outstanding."
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO at StartupXYZ",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    text: "Working with Biren was a game-changer for our project. He brought fresh ideas, solved complex problems efficiently, and delivered beyond our expectations. Highly recommended!"
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "UI/UX Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    text: "Biren's ability to bring designs to life is incredible. He understands the nuances of good UX and implements pixel-perfect interfaces with smooth animations."
  }
];
