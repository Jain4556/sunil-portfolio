import { profile } from "./profile";

export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  preview: string;
  alt: string;
  tint: string;
  repo: string;
  demo?: string;
  featured: boolean;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "vibe-code",
    title: "Vibe Code Editor",
    description: "A browser-based editor that uses local AI models to generate, explain and refine code.",
    tech: ["Next.js", "TypeScript", "Ollama"],
    preview: "/projects/vibe.png",
    alt: "Vibe Code Editor’s file explorer and editor displaying a sample JavaScript file",
    tint: "#685785",
    repo: "vibe_editor",
    featured: true,
    highlights: [
      "Built the editing interface with Next.js and TypeScript, with a file explorer and tabs for switching between files.",
      "Integrated Ollama so developers can ask for suggestions and explanations while working in the editor.",
    ],
  },
  {
    slug: "chat-application",
    title: "Real-Time Chat",
    description:
      "A messaging app with instant delivery through Socket.IO and conversation history stored in MongoDB.",
    tech: ["React", "Node.js", "Socket.IO", "MongoDB"],
    preview: "/projects/chat.png",
    alt: "Chatty showing a sample conversation with a contacts sidebar and online indicators",
    tint: "#525a94",
    repo: "fullstack_chat_app",
    demo: "https://fullstack-chat-app-6gt6.onrender.com/",
    featured: true,
    highlights: [
      "Connected the React interface to a Node.js and Express backend using Socket.IO for two-way messaging.",
      "Built REST endpoints for users and messages, added JWT authentication and stored messages in MongoDB Atlas.",
    ],
  },
  {
    slug: "passop",
    title: "PassOP",
    description: "A password manager for adding, editing and organizing website logins in one place.",
    tech: ["React", "Express", "MongoDB"],
    preview: "/projects/passop.png",
    alt: "PassOP’s website, username and password form",
    tint: "#237569",
    repo: "passop_react",
    demo: "https://passop-react.vercel.app/",
    featured: true,
    highlights: [
      "Created a responsive React interface for managing saved login entries.",
      "Implemented create, read, update and delete operations with Express REST endpoints and MongoDB.",
    ],
  },
  {
    slug: "portfolio-website",
    title: "Personal Portfolio",
    description:
      "My home on the web, with project walkthroughs, a downloadable résumé and light and dark themes.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    preview: "/projects/portfolio.png",
    alt: "Sunil Jain’s portfolio homepage in dark mode",
    tint: "#896233",
    repo: "sunil-portfolio",
    demo: profile.site,
    featured: true,
    highlights: [
      "Designed responsive layouts for the project gallery, internship timeline and technical skills.",
      "Added a vector résumé preview and integrated Vercel Web Analytics and Speed Insights.",
    ],
  },
  {
    slug: "dice-game",
    title: "Dice Game",
    description: "Pick a number, roll the die and see how each guess changes your score.",
    tech: ["React", "JavaScript"],
    preview: "/projects/dice.png",
    alt: "Dice Game landing page with a pair of dice and a Play Now button",
    tint: "#616269",
    repo: "dicegame_ph",
    demo: "https://dicegame-ph.vercel.app/",
    featured: false,
    highlights: [
      "Built a number picker and an interactive die in React.",
      "Tracked the player’s guesses and updated the score after each roll.",
    ],
  },
];
