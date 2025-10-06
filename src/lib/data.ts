import { Code, Server, BrainCircuit, Palette, Linkedin, Github, Mail } from 'lucide-react';

export const profileData = {
  name: 'Alex Doe',
  title: 'Full-Stack Developer & AI Enthusiast',
  summary:
    'A highly skilled Full-Stack Developer with 5 years of experience in creating robust and scalable web applications. Proficient in a wide range of technologies, from front-end frameworks like React to back-end services with Node.js. Passionate about leveraging AI to build innovative solutions.',
  profilePictureId: 'profile',
};

export const skillsData = [
  {
    category: 'Frontend',
    icon: Code,
    skills: [
      { name: 'HTML & CSS', level: 95, description: 'Responsive and semantic web development.' },
      { name: 'JavaScript & TypeScript', level: 90, description: 'Modern ES6+ features and strong typing.' },
      { name: 'React & Next.js', level: 92, description: 'Component-based architecture and SSR.' },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js & Express', level: 88, description: 'Building RESTful APIs and microservices.' },
      { name: 'Python & Django', level: 80, description: 'Rapid development of backend systems.' },
      { name: 'Databases (SQL & NoSQL)', level: 85, description: 'PostgreSQL, MongoDB, and Firebase.' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: BrainCircuit,
    skills: [
      { name: 'GenAI & LLMs', level: 75, description: 'Working with models like Gemini and prompt engineering.' },
      { name: 'TensorFlow & PyTorch', level: 70, description: 'Building and training custom models.' },
    ],
  },
  {
    category: 'Tools & Design',
    icon: Palette,
    skills: [
      { name: 'Git & GitHub', level: 98, description: 'Version control and collaborative development.' },
      { name: 'Docker', level: 80, description: 'Containerization for consistent environments.' },
      { name: 'Figma', level: 75, description: 'UI/UX design and prototyping.' },
    ],
  },
];

export const projectsData = [
  {
    id: 'project-1',
    title: 'AI-Powered Analytics Dashboard',
    description: 'A web application that uses machine learning to predict sales trends. Built with Next.js, Chart.js, and a Python backend.',
    link: '#',
    github: '#',
  },
  {
    id: 'project-2',
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with user authentication, product management, and a Stripe-integrated checkout process.',
    link: '#',
    github: '#',
  },
  {
    id: 'project-3',
    title: 'Task Management App',
    description: 'A cross-platform mobile app for organizing tasks and collaborating with teams, built using React Native and Firebase.',
    link: '#',
    github: '#',
  },
];

export const educationData = [
  {
    institution: 'University of Technology',
    degree: 'M.S. in Computer Science',
    years: '2016 - 2018',
  },
  {
    institution: 'State University',
    degree: 'B.S. in Software Engineering',
    years: '2012 - 2016',
  },
];

export const contactData = {
  email: 'alex.doe@example.com',
  socials: [
    { name: 'LinkedIn', url: '#', icon: Linkedin },
    { name: 'GitHub', url: '#', icon: Github },
    { name: 'Email', url: 'mailto:alex.doe@example.com', icon: Mail },
  ],
};
