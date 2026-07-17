export const personalInfo = {
  name: "Hamdi Zeramdini",
  role: "Full Stack Developer",
  location: "Sayada, Monastir, Tunisia",
  email: "zeramdinihamdi1@gmail.com",
  phone: "+216 96 03 13 19",
  github: "https://github.com/hamdizer",
  linkedin: "https://www.linkedin.com/in/hamdi-zeramdini-385a84200/",
  tagline:
    "I build fast, reliable web apps — from patient records to real estate dashboards — and ship features that move the numbers that matter.",
  summary:
    "Full Stack Developer with experience building scalable, responsive, and high-performance web applications across healthcare, real estate, SaaS, and training platforms. Generated measurable business value by lowering support response time by 40%, boosting user satisfaction by 30%, and strengthening booking accuracy by 35%. Proficient in React, TypeScript, Redux, Next.js, Node.js, Express.js, MongoDB, and modern frontend architecture.",
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type LanguageStat = {
  name: string;
  level: string;
  dots: number;
};

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type ProjectTypes = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  projectLink?: string;
  githubLink?: string;
  status: string;
};

export const skills = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "Redux",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material-UI",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "GraphQL", "REST API", "Java"],
  },
  { category: "Data", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { category: "Tooling", items: ["Git", "Docker", "Cypress"] },
];

export const experience = [
  {
    company: "Creo",
    role: "Full Stack Developer",
    location: "Sousse, Tunisia",
    period: "Jul 2025 - Jan 2026",
    summary:
      "Worked on real estate, gaming, and healthcare platforms while contributing to frontend and backend development initiatives.",
    highlights: [
      "Engineered a complaints management module across frontend and backend services, shortening issue resolution time by 35% and strengthening tracking efficiency by 40%.",
      "Created analytics and reporting dashboards that accelerated operational decision-making speed by 30% across internal teams.",
      "Incorporated map-driven unit management capabilities, amplifying data precision by 45% and improving operational visibility.",
      "Connected WebSocket-powered real-time communication features for a live quiz platform, decreasing response latency by 70%.",
      "Built CRUD functionality for appointments, partners, devices, and job management in a medical platform, decreasing administrative workload by 50%.",
      "Grew doctor profile functionality with specialties, schedules, and contact info, heightening profile completeness by 50%.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "WebSocket",
      "REST API",
      "Tailwind CSS",
      "Docker",
      "NestJS",
      "Prisma ORM",
      "PostgreSQL",
      "Next.js",
    ],
  },
  {
    company: "Eggmed",
    role: "Full Stack JS Developer",
    location: "Dover, United States",
    period: "Oct 2024 - May 2025",
    summary:
      "Contributed to practice and patient management software used by healthcare professionals and administrative teams.",
    highlights: [
      "Revamped the chatbot interface and connected backend APIs for real-time communication, cutting support response time by 40%.",
      "Built a billing configuration interface that shortened setup duration by 30% while lowering user input mistakes by 25%.",
      "Presented a responsive booking configuration system that strengthened booking accuracy by 35%.",
      "Modernized scheduling and calendar workflows, lowering booking errors by 45% across appointment management.",
      "Extended Cypress automated testing coverage, decreasing manual QA efforts by 40% across application workflows.",
      "Implemented a real-time diagnosis editing interface, reducing synchronization delays by 50% during live updates.",
    ],
    stack: [
      "React",
      "Node.js",
      "TypeScript",
      "Cypress",
      "GraphQL",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Next.js",
      "Material-UI",
    ],
  },
  {
    company: "Areen Cubs",
    role: "Freelance Frontend Developer",
    location: "Ksibet el Mediouni, Tunisia",
    period: "May 2024 - Oct 2024",
    summary:
      "Built a large-scale training platform focused on usability, responsiveness, and scalable frontend architecture.",
    highlights: [
      "Designed a training module using React, Redux, JavaScript, Bootstrap, and AWS SDK.",
      "Optimized Redux state management architecture, reinforcing performance, scalability, and long-term stability.",
      "Distributed new platform capabilities that boosted user engagement by 25% during the training program lifecycle.",
      "Coordinated cross-functional delivery, achieving 90% on-time milestone completion.",
    ],
    stack: ["React", "Redux", "JavaScript", "TypeScript", "AWS SDK", "Styled Components"],
  },
  {
    company: "Artiweb",
    role: "Freelance Frontend Developer",
    location: "Monastir, Tunisia",
    period: "Jan 2024 - May 2024",
    summary:
      "Enhanced web application functionality, user engagement, and frontend performance across multiple client-facing projects.",
    highlights: [
      "Produced a browser-based application using React and TypeScript, boosting user engagement metrics by 20%.",
      "Fixed and upgraded a shipyard management platform using React, Redux, TypeScript, and Bootstrap.",
      "Collaborated with stakeholders and dev teams to achieve 90% on-time project delivery across major releases.",
      "Lowered application crash frequency by 30% through debugging and performance improvements.",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux",
      "RTK Query",
      "JavaScript",
      "Styled Components",
      "Bootstrap",
    ],
  },
  {
    company: "Sastec Group",
    role: "Frontend Developer",
    location: "Sousse, Tunisia",
    period: "Nov 2022 - May 2023",
    summary:
      "Maintained and tuned enterprise frontend applications using React, Vue.js, and Next.js.",
    highlights: [
      "Fine-tuned frontend functionality, reducing bug resolution turnaround from two days to six hours.",
      "Established a user management module using React and TypeScript, elevating administrative productivity by 40%.",
      "Embedded React modules into AngularJS applications, reinforcing frontend modularity and maintainability by 30%.",
      "Addressed platform performance bottlenecks, lowering application crash rates by 30%.",
    ],
    stack: [
      "React",
      "Vue.js",
      "Next.js",
      "TypeScript",
      "AngularJS",
      "REST API",
      "GraphQL",
      "Docker",
      "Material-UI",
    ],
  },
];

export const projects: ProjectTypes[] = [
  {
    id: 1,
    title: "Personality Quiz App",
    description:
      "An interactive personality quiz web app built to guide users through questions and show instant results. The project is available live on Vercel and its source code is hosted on GitHub.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "NestJS",
      "Prisma",
      "PostgreSQL",
    ],
    imageUrl: "/assets/images/personality_quiz_app.png",
    projectLink: "https://personality-quiz-app-kappa.vercel.app/",
    githubLink: "https://github.com/hamdizer/personality-quiz-app",
    status: "recent",
  },
  {
    id: 2,
    title: "Chatbot LLM Integration",
    description:
      "A conversational AI experience that integrates an LLM-powered chatbot into a modern web interface for interactive user support and engagement.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "OpenAI"],
    imageUrl: "/assets/images/chatbot.png",
    projectLink: "https://chatbot-llm-intgration.vercel.app/",
    githubLink: "https://github.com/hamdizer/Chatbot-LLM_intgration",
    status: "recent",
  },
  {
    id: 3,
    title: "Flight Search Engine",
    description:
      "A flight search experience designed to help users quickly find and compare available travel options with a polished, responsive interface.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    imageUrl: "/assets/images/flight_search_app.png",
    projectLink: "https://flight-search-engine-tau.vercel.app/",
    githubLink: "https://github.com/hamdizer/flight-search-engine",
    status: "recent",
  },
  {
    id: 4,
    title: "Healthcare Dashboard",
    description:
      "A healthcare dashboard project focused on presenting key data and insights in a clean, user-friendly interface for monitoring and decision-making.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    projectLink: "https://healthcare-dashbord.vercel.app/",
    imageUrl: "/assets/images/healthcare_dashboard.png",
    githubLink: "https://github.com/hamdizer/healthcare-dashbord",
    status: "recent",
  },
  {
    id: 5,
    title: "Calculator App",
    description:
      "A simple and responsive calculator app built as a polished frontend project with a clean interface and quick interaction flow.",
    technologies: ["Next.js", "TypeScript", "React", "CSS"],
        imageUrl: "/assets/images/Calculator.png",
    projectLink: "https://calculator-indol-delta-96.vercel.app/",
    githubLink: "https://github.com/hamdizer/calculator",
    status: "recent",
  },
  {
    id: 6,
    title: "EDL Frontend",
    description:
      "A frontend interface project focused on delivering a clean, user-friendly experience for the EDL platform.",
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    imageUrl: "/assets/images/EDL.png",
    projectLink: "https://edl-frontend-55dv-qd1cvdlho-hamdi-zeramdinis-projects.vercel.app/",
    githubLink: "https://github.com/hamdizer/edl-frontend",
    status: "recent",
  },
];

export const education = [
  {
    school: "Faculty of Science of Tunis",
    degree: "Master of Engineering in Software Engineering",
    period: "2020 - 2022",
  },
  {
    school: "National School of Computer Science",
    degree: "Master of Science, Computer Science",
    period: "2019 - 2020",
  },
  {
    school: "Higher Institute of Informatics and Mathematics of Monastir",
    degree: "Bachelor's Degree, Computer Science",
    period: "2015 - 2019",
  },
];

export const languages = [
  { name: "English", level: "B2 (EF SET)", dots: 4 },
  { name: "French", level: "B2 (TCF TP)", dots: 4 },
  { name: "Arabic", level: "Native", dots: 5 },
];
