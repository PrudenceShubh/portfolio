import givaImg from "../ProjectUtils/projectImages/image.png";
import uniodysseyImg from "../ProjectUtils/projectImages/Screenshot 2025-12-04 115105.png";
import shopperImg from "../ProjectUtils/projectImages/Screenshot 2025-12-04 115403.png";
import hiredeskImg from "../ProjectUtils/projectImages/Screenshot 2025-12-04 120117.png";
import codingweb from "./projectImages/Screenshot 2026-01-21 173402.png"
import portfolio from "./projectImages/Screenshot 2026-01-21 173636.png"

export const projectDetails = [
  {
  id: 1,
  src: portfolio, // add your portfolio screenshot image
  gitlink: "https://github.com/PrudenceShubh/portfolio.git", 
  liveLink: "https://portfolioweb-five-sandy.vercel.app/",
  title: "Personal Portfolio Website",
  description:
    "A personal portfolio website to showcase my projects, technical skills, and experience as a web developer in a clean and professional manner.",
  learnings:
    "Learned how to structure a real-world React application, design responsive layouts, improve UI/UX, and deploy a production-ready website using Vercel.",
  techStack: [
    "React",
    "JavaScript",
    "CSS",
    "Vercel"
  ],
  type: "Frontend Project",
},
  {
  id: 2,
  src: codingweb, // add your project image here
  gitlink: "https://github.com/PrudenceShubh/leetcodeprotoapp.git", 
  liveLink: "https://leetcodeprotoapp.vercel.app", 
  title: "Online Coding Platform",
  description:
    "A web-based coding platform that allows users to write, compile, and run code online in multiple programming languages using a clean and interactive editor.",
  learnings:
    "Learned how to integrate Monaco Editor, execute code using the Piston API, manage real-time inputs and outputs, and build a scalable React-based application.",
  techStack: [
    "React",
    "Monaco Editor",
    "Piston API",
    "JavaScript",
    "CSS"
  ],
  type: "Full Stack Project",
},

  {
    id: 3,
    src: givaImg,
    gitlink: "https://github.com/PrudenceShubh/Giva-clone.git", 
    liveLink: "https://givaweb.vercel.app/", 
    title: "Giva Website Clone",
    description:
      "A front-end clone of the Giva website created to practice modern UI layouts, product sections, and responsive design.",
    learnings:
      "Gained hands-on experience with React component structuring, Tailwind styling, and building pixel-perfect layouts.",
    techStack: ["React", "TailwindCSS"], // frontend only
    type: "Frontend Project",
  },
  {
    id: 4,
    src: uniodysseyImg,
    gitlink: "#",
    liveLink: "https://splendorous-gingersnap-b9145d.netlify.app/",
    title: "UniOdyssey Website Clone --working",
    description:
      "A clean and structured front-end clone of the UniOdyssey landing page, focusing on layout design and styling.",
    learnings:
      "Learned how to organize complex sections, maintain consistent styling, and optimize UI for responsiveness.",
    techStack: ["React", "TailwindCSS"], // frontend only
    type: "Frontend Project",
  },
  {
    id: 5,
    src: shopperImg,
    gitlink: "#",
    liveLink: "#",
    title: "Shopper – Full-Stack E-Commerce Website --working",
    description:
      "A complete e-commerce application with product listings, cart management, and user flow. Backend handles product APIs and database interactions.",
    learnings:
      "Understood MERN stack workflow, routing, API integration, state management, and connecting multiple pages using shared context.",
    techStack: ["React", "Express", "Mongoose", "TailwindCSS"],
    type: "Full-Stack Project",
  },
  {
    id: 6,
    src: hiredeskImg,
    gitlink: "https://github.com/PrudenceShubh/Hiredesk.git",
    liveLink: "#",
    title: "HireDesk – AI Interviewing Companion --working",
    description:
      "HireDesk is an AI-powered interview assistant that conducts interview sessions, generates questions, and evaluates user responses using Gemini AI.",
    learnings:
      "Learned AI API integration, async data handling, backend-to-AI communication, and designing smooth interview workflows.",
    techStack: ["React", "Express", "Mongoose", "TailwindCSS", "Gemini API"],
    type: "AI-Integrated Project",
  },
];
