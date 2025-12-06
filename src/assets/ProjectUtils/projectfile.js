import givaImg from "../ProjectUtils/projectImages/image.png";
import uniodysseyImg from "../ProjectUtils/projectImages/Screenshot 2025-12-04 115105.png";
import shopperImg from "../ProjectUtils/projectImages/Screenshot 2025-12-04 115403.png";
import hiredeskImg from "../ProjectUtils/projectImages/Screenshot 2025-12-04 120117.png";

export const projectDetails = [
  {
    id: 1,
    src: givaImg,
    gitlink: "#", 
    liveLink: "#", 
    title: "Giva Website Clone",
    description:
      "A front-end clone of the Giva website created to practice modern UI layouts, product sections, and responsive design.",
    learnings:
      "Gained hands-on experience with React component structuring, Tailwind styling, and building pixel-perfect layouts.",
    techStack: ["React", "TailwindCSS"], // frontend only
    type: "Frontend Project",
  },
  {
    id: 2,
    src: uniodysseyImg,
    gitlink: "#",
    liveLink: "https://splendorous-gingersnap-b9145d.netlify.app/",
    title: "UniOdyssey Website Clone",
    description:
      "A clean and structured front-end clone of the UniOdyssey landing page, focusing on layout design and styling.",
    learnings:
      "Learned how to organize complex sections, maintain consistent styling, and optimize UI for responsiveness.",
    techStack: ["React", "TailwindCSS"], // frontend only
    type: "Frontend Project",
  },
  {
    id: 3,
    src: shopperImg,
    gitlink: "#",
    liveLink: "#",
    title: "Shopper – Full-Stack E-Commerce Website",
    description:
      "A complete e-commerce application with product listings, cart management, and user flow. Backend handles product APIs and database interactions.",
    learnings:
      "Understood MERN stack workflow, routing, API integration, state management, and connecting multiple pages using shared context.",
    techStack: ["React", "Express", "Mongoose", "TailwindCSS"],
    type: "Full-Stack Project",
  },
  {
    id: 4,
    src: hiredeskImg,
    gitlink: "#",
    liveLink: "#",
    title: "HireDesk – AI Interviewing Companion",
    description:
      "HireDesk is an AI-powered interview assistant that conducts interview sessions, generates questions, and evaluates user responses using Gemini AI.",
    learnings:
      "Learned AI API integration, async data handling, backend-to-AI communication, and designing smooth interview workflows.",
    techStack: ["React", "Express", "Mongoose", "TailwindCSS", "Gemini API"],
    type: "AI-Integrated Project",
  },
];
