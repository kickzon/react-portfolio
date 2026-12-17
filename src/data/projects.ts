export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: "react-portfolio",
    title: "React Portfolio",
    description:
      "En responsiv portfolio byggd med React och TypeScript. Portfolion presenterar mig, mina kunskaper och ett urval av projekt. Besökaren kan navigera mellan flera sidor, filtrera projekt efter teknik och använda ett validerat kontaktformulär.",
    technologies: [
      "React",
      "TypeScript",
      "React Router",
      "CSS Modules",
      "Vite",
    ],
    image: "/images/projects/react-portfolio.png",
    githubUrl: "https://github.com/kickzon/react-portfolio",
    liveUrl: "https://react-portfolio-drab-mu.vercel.app/",
  },
  {
    id: "bokmarkt",
    title: "Bokmärkt",
    description:
      "En fullstack-applikation för att upptäcka böcker, dela recensioner och administrera användare och innehåll.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "Express",
      "MongoDB",
      "Mongoose",
      "CSS",
    ],
    image: "/images/projects/bokmarkt-logo.png",
    githubUrl: "https://github.com/kickzon/api-assignment-2",
    liveUrl: "https://api-assignment-2-three.vercel.app/",
  },
  {
    id: "inte-pank",
    title: "Inte Pank",
    description:
      "En responsiv budgetapp där användaren kan registrera inkomster och utgifter, följa sitt saldo och sätta sparmål.",
    technologies: ["TypeScript", "HTML", "CSS", "Vite"],
    image: "/images/projects/inte-pank.png",
    githubUrl: "https://github.com/kickzon/inte-pank",
    liveUrl: "https://inte-pank.vercel.app/",
  },
  {
    id: "soundshelf",
    title: "SoundShelf",
    description:
      "En musiklogg där du kan samla album, följa vad du lyssnar på och ge betyg och skriva anteckningar. Du kan lägga till, redigera och ta bort album samt filtrera samlingen efter lyssningsstatus. Ditt filterval sparas även när du laddar om sidan.",
    technologies: ["React", "TypeScript", "Vite", "React Router", "CSS"],
    image: "/images/projects/soundshelf.png",
    githubUrl: "",
    liveUrl:
      "https://react-assignment-2-questlog-8ehkg9ri6-kickzon.vercel.app/",
  },
  {
    id: "receptsokaren",
    title: "Receptsökaren",
    description:
      "En responsiv webbapp där användaren kan söka efter recept och ingredienser.",
    technologies: ["React", "API", "CSS"],
    image: "/images/projects/receptsokaren.jpg",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "cafewebbplats",
    title: "Caféwebbplats",
    description:
      "En tillgänglig och responsiv webbplats för ett fiktivt lokalt café.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/images/projects/cafewebbplats.jpg",
    githubUrl: "",
    liveUrl: "",
  },
];

export default projects;
