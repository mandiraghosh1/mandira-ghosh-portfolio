
export interface Project {
  slug: string;
  image: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  technologies: string[];
  role: string;
  highlights: string[];
  featured: boolean;
  achievements?: string[];
}

export const projects: Project[] = [
  {
    slug: "claimai",
    image: "claimai-demo.png",
    title: "ClaimAI",
    shortDescription:
      "AI-powered R&D tax claim platform with responsive interfaces and automated report-generation workflows.",
    description:
      "ClaimAI – ResearchQX is an AI-powered R&D tax claim platform. I contributed to its frontend development by building responsive interfaces, reusable React components, and API-integrated features supporting automated report-generation workflows powered by specialized AI agents.",
    category: "AI Platform",
    technologies: [
      "React.js",
      "Material UI",
      "Tailwind CSS",
      "REST APIs",
      "Vitest",
      "React Testing Library",
    ],
    role: "Frontend Developer",
    highlights: [
      "Built responsive frontend interfaces using React.js, Material UI, and Tailwind CSS.",
      "Created reusable React components to support consistent UI development.",
      "Integrated RESTful APIs for automated report-generation workflows powered by specialized AI agents.",
      "Implemented responsive layouts and application features in collaboration with product and design stakeholders.",
      "Wrote and maintained unit tests using Vitest and React Testing Library to support frontend reliability and maintainability.",
    ],
    featured: true,
  },

  {
    slug: "apna-ai",
    image: "apna-ai-demo.png",
    title: "Apna AI",
    shortDescription:
      "Multilingual, multi-agent LLM chatbot application developed with a Next.js and React frontend.",
    description:
      "Apna AI is a multilingual chatbot application built around a multi-agent LLM architecture. I led frontend development using Next.js and React.js, focusing on reusable conversational interfaces, multilingual workflows, and responsive, low-latency user interactions.",
    category: "Generative AI",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "REST APIs",
      "Reusable Components",
      "Responsive UI",
    ],
    role: "Frontend Lead",
    highlights: [
      "Led frontend development of a multilingual, multi-agent LLM chatbot application using Next.js and React.js.",
      "Designed reusable component architecture for conversational interfaces and multilingual workflows.",
      "Optimized rendering and component behavior to support responsive, low-latency user interactions.",
      "Collaborated with cross-functional teams to develop, enhance, debug, and optimize AI-powered frontend features.",
    ],
    featured: true,
  },

  {
    slug: "fundsdb",
    image: "fundsdb-demo.png",
    title: "FundsDB",
    shortDescription:
      "Migration of a Bubble.io no-code MVP to a scalable frontend architecture using Next.js.",
    description:
      "FundsDB involved migrating an existing Bubble.io no-code MVP to a scalable frontend architecture using Next.js and modern React practices. My work focused on reusable components, backend REST API integration, frontend architecture, and application performance and data-handling improvements.",
    category: "Web Application",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Bubble.io",
      "REST APIs",
      "Reusable Components",
    ],
    role: "Frontend Developer",
    highlights: [
      "Migrated a Bubble.io no-code MVP to a scalable frontend architecture using Next.js and modern React practices.",
      "Developed reusable React and Next.js components.",
      "Integrated frontend features with backend REST APIs.",
      "Worked on frontend architecture and application optimization.",
      "Contributed to improvements in application and data-handling workflows.",
    ],
    achievements: [
      "Improved frontend performance by 60% through architecture and optimization work.",
      "Improved data-processing accuracy to 99.9% through application and data-handling improvements.",
    ],
    featured: true,
  },

  {
    slug: "fundsdb-admin-dashboard",
    image: "fundsdb-admin-demo.png",
    title: "FundsDB Admin Dashboard",
    shortDescription:
      "Administrative dashboard developed using Remix and React-based architecture with REST API integration.",
    description:
      "The FundsDB Admin Dashboard is an administrative interface developed as part of the FundsDB ecosystem. I led frontend development using Remix and React-based architecture, focusing on reusable UI components, REST API integration, responsive interfaces, and usability improvements.",
    category: "Admin Dashboard",
    technologies: [
      "Remix",
      "React.js",
      "JavaScript",
      "REST APIs",
      "Reusable Components",
      "Responsive UI",
    ],
    role: "Frontend Lead",
    highlights: [
      "Led frontend development of an administrative dashboard using Remix and React-based architecture.",
      "Developed reusable UI components.",
      "Integrated REST APIs for data retrieval and application workflows.",
      "Supported responsive interface implementation, troubleshooting, and usability improvements.",
    ],
    featured: true,
  },
];
