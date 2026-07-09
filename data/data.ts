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

// Real, publicly listed repositories from https://github.com/hamdizer
export const projects = [
  {
    title: "React E-commerce Product",
    description:
      "A product-catalog e-commerce interface built with React and TypeScript, covering listing, filtering, and detail views for a storefront experience.",
    stack: ["React", "TypeScript"],
    github: "https://github.com/hamdizer/react_ecommerce_product",
    status: "Featured",
  },
  {
    title: "Article Management (MERN)",
    description:
      "A full MERN-stack application for creating, managing, and organizing articles, covering CRUD flows across a MongoDB, Express, React, and Node pipeline.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "https://github.com/hamdizer/Article_Management_Mern",
    status: "Featured",
  },
  {
    title: "React UI",
    description:
      "A collection of reusable React UI components and patterns, built as a foundation for faster interface development across projects.",
    stack: ["React", "JavaScript"],
    github: "https://github.com/hamdizer/React-ui",
    status: "Library",
  },
  {
    title: "React Generic Form",
    description:
      "A configurable, schema-driven form component for React that generates form fields, validation, and layout from a single config object.",
    stack: ["React", "JavaScript"],
    github: "https://github.com/hamdizer/react_generic_form",
    status: "Library",
  },
  {
    title: "React Journey Planning",
    description:
      "A journey/trip planning interface built with React, exploring route and itinerary organization on the frontend.",
    stack: ["React", "JavaScript"],
    github: "https://github.com/hamdizer/react_journey_planning",
    status: "Experiment",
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
