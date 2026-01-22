"use client"

import Link from "next/link"
import { Code2, Database, Globe, Layout, Server } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

/* =========================
   SKILL TOOLTIP TEXT
========================= */
const skillTooltips: Record<string, string> = {
  // Frontend
  "HTML/CSS": "I learned HTML and CSS to structure web pages and style them with clean, responsive layouts.",
  JavaScript: "I use JavaScript to add interactivity, logic, and dynamic behavior to web applications.",
  Bootstrap: "I use Bootstrap to quickly build responsive and consistent UI components.",
  "Tailwind CSS": "I use Tailwind CSS to design modern UIs efficiently using utility-first styling.",
  React: "I use React to build reusable components and dynamic single-page applications.",
  "Material UI": "I use Material UI to build clean, accessible interfaces with pre-built React components.",
  "Next.js": "I use Next.js for server-side rendering, routing, and building production-ready React apps.",
  TypeScript: "I use TypeScript to write safer, more maintainable code with static type checking.",
  Parallax: "I use parallax effects to create visually engaging scrolling experiences.",
  "Particle.js": "I use Particle.js to add interactive and animated background effects to websites.",

  // Backend
  "Node.js": "I use Node.js to run JavaScript on the server and build scalable backend services.",
  Express: "I use Express.js to create a solid backend with APIs, routing, and middleware handling.",
  "REST APIs": "I design REST APIs to enable smooth communication between frontend and backend systems.",
  "socket.io":"I use socket io for building real-time web apps, enabling fast, two-way communication (client-to-server & server-to-client)",

  // Database
  MongoDB: "I use MongoDB to store and manage data in a flexible, document-based database.",
  MySQL: "I use MySQL for structured, relational data storage with SQL queries.",
  Supabase: "I use Supabase for backend services like authentication, databases, and storage.",

  // DevOps & Tools
  Git: "I use Git for version control and managing code changes efficiently.",
  Github: "I use GitHub to host repositories, collaborate, and manage projects.",
  Vercel: "I use Vercel to deploy and host frontend applications seamlessly.",
  Render: "I use Render to deploy and manage backend services and APIs.",
  Linux: "I use Linux for development, servers, and command-line workflows.",
  Figma: "I use Figma to design UI layouts and collaborate on design ideas.",
  Notion: "I use Notion to organize tasks, notes, and project documentation.",

  // Competitive Programming
  C: "I use C to understand low-level programming and core computer science concepts.",
  "C++": "I use C++ for competitive programming and efficient algorithm implementation.",
  Java: "I use Java for object-oriented programming and problem-solving.",
  Algorithms: "I study algorithms to solve problems efficiently and optimize performance.",
  "Data Structures": "I use data structures to organize data efficiently for fast access and modification.",
  "Problem Solving": "I practice problem solving to break down complex challenges into logical solutions.",
  "Dynamic Programming": "I use dynamic programming to optimize problems by reusing subproblem results.",
  "Data Structures and applications":
    "I apply data structures to real-world problems and practical scenarios.",
}

/* =========================
   SKILL CATEGORIES
========================= */
const skillCategories = [
  {
    name: "Frontend Development",
    icon: Layout,
    description: "Building beautiful and responsive user interfaces",
    skills: [
      "HTML/CSS",
      "JavaScript",
      "Bootstrap",
      "Tailwind CSS",
      "React",
      "Material UI",
      "Next.js",
      "TypeScript",
      "Parallax",
      "Particle.js",
    ],
  },
  {
    name: "Backend Development",
    icon: Server,
    description: "Creating robust server-side applications",
    skills: ["Node.js", "Express", "REST APIs","socket.io"],
  },
  {
    name: "Database",
    icon: Database,
    description: "Managing and optimizing data storage",
    skills: ["MongoDB", "MySQL", "Supabase"],
  },
  {
    name: "DevOps & Tools",
    icon: Globe,
    description: "Deploying and managing applications efficiently",
    skills: ["Git", "Github", "Vercel", "Render", "Linux", "Figma", "Notion"],
  },
  {
    name: "Competitive Programming",
    icon: Code2,
    description: "Solving algorithmic challenges and data structure problems",
    skills: [
      "C",
      "C++",
      "Java",
      "Algorithms",
      "Data Structures",
      "Problem Solving",
      "Dynamic Programming",
      "Data Structures and applications",
    ],
  },
]

export default function SkillsPage() {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen relative overflow-hidden gradient-bg">
        <div className="fixed inset-0 grid-overlay pointer-events-none" />
        <div className="floating-orb" />
        <div className="floating-orb-2" />

        <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white tracking-tight">
              Aryan Pande
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/skills" className="nav-pill !bg-white/20 !text-white">Skills</Link>
              <Link href="/projects" className="nav-pill">Projects</Link>
              <Link href="/stats" className="nav-pill">Stats</Link>
              <Link href="/resume" className="nav-pill">Resume</Link>
              <Link href="/about" className="nav-pill">About Me</Link>
            </div>
          </div>
        </nav>

        <main className="relative z-10 container mx-auto px-6 pt-32 pb-20 page-content">
          <Tooltip>
            <TooltipTrigger asChild>
              <h1 className="text-5xl font-bold mb-4 text-center text-white animated-gradient">
                Technical Skills
              </h1>
            </TooltipTrigger>
            <TooltipContent className="enhanced-tooltip">
              <p className="font-semibold">My Expertise</p>
              <p className="text-xs opacity-80">Here's what I bring to the table</p>
            </TooltipContent>
          </Tooltip>

          <p className="text-white/70 text-center mb-16 text-lg">
            My expertise across different domains of software development
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skillCategories.map((category, index) => (
              <Tooltip key={category.name}>
                <TooltipTrigger asChild>
                  <div
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden group page-content"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                    }}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <category.icon className="w-5 h-5 text-accent" />
                        </div>
                        <h3 className="text-xl font-semibold text-white group-hover:text-accent transition-colors duration-300">{category.name}</h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <Tooltip key={skill}>
                            <TooltipTrigger asChild>
                              <span className="px-3 py-1 bg-white/10 text-white/90 rounded-full text-sm hover:bg-accent hover:text-white transition-all duration-300 cursor-pointer hover:scale-105">
                                {skill}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent className="enhanced-tooltip max-w-xs">
                              <p className="font-semibold">{skill}</p>
                              <p className="text-xs opacity-80">{skillTooltips[skill] || `I have experience with ${skill}`}</p>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                      </div>
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="enhanced-tooltip">
                  <p className="font-semibold">{category.name}</p>
                  <p className="text-xs opacity-80">{category.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}



///////////////////////////////////////////////////////////////////////////////////////////////////////
// "use client"

// import Link from "next/link"
// import { Code2, Database, Globe, Layout, Server } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

// const skillCategories = [
//   {
//     name: "Frontend Development",
//     icon: Layout,
//     description: "Building beautiful and responsive user interfaces",
//     skills: [
//       "HTML/CSS",
//       "JavaScript",
//       "Bootstrap",
//       "Tailwind CSS",
//       "React",
//       "Material UI",
//       "Next.js",
//       "TypeScript",
//       "Parallax",
//       "Particle.js",
//     ],
//   },
//   {
//     name: "Backend Development",
//     icon: Server,
//     description: "Creating robust server-side applications",
//     skills: ["Node.js", "Express", "REST APIs"],
//   },
//   {
//     name: "Database",
//     icon: Database,
//     description: "Managing and optimizing data storage",
//     skills: ["MongoDB", "MySQL", "Supabase"],
//   },
//   {
//     name: "DevOps & Tools",
//     icon: Globe,
//     description: "Deploying and managing applications efficiently",
//     skills: ["Git", "Github", "Vercel", "Render", "Linux", "Figma", "Notion"],
//   },
//   {
//     name: "Competitive Programming",
//     icon: Code2,
//     description: "Solving algorithmic challenges and data structure problems",
//     skills: [
//       "C",
//       "C++",
//       "Java",
//       "Algorithms",
//       "Data Structures",
//       "Problem Solving",
//       "Dynamic Programming",
//       "Data Structures and applications",
//     ],
//   },
// ]

// export default function SkillsPage() {
//   return (
//     <TooltipProvider delayDuration={200}>
//       <div className="min-h-screen relative overflow-hidden gradient-bg">
//         <div className="fixed inset-0 grid-overlay pointer-events-none" />
//         <div className="floating-orb" />
//         <div className="floating-orb-2" />

//         <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
//           <div className="max-w-7xl mx-auto flex items-center justify-between">
//             <Link
//               href="/"
//               className="text-2xl font-bold text-white tracking-tight hover:text-white/90 transition-colors"
//             >
//               -------
//             </Link>
//             <div className="flex items-center gap-4">
//               <Link href="/skills" className="nav-pill !bg-white/20 !text-white">
//                 Skills
//               </Link>
//               <Link href="/projects" className="nav-pill">
//                 Projects
//               </Link>
//               <Link href="/stats" className="nav-pill">
//                 Stats
//               </Link>
//               <Link href="/resume" className="nav-pill">
//                 Resume
//               </Link>
//               <Link href="/about" className="nav-pill">
//                 About Me
//               </Link>
//             </div>
//           </div>
//         </nav>

//         <main className="relative z-10 container mx-auto px-6 pt-32 pb-20">
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <h1 className="text-5xl font-bold mb-4 text-center text-white">Technical Skills</h1>
//             </TooltipTrigger>
//             <TooltipContent className="modern-tooltip">
//               <p>Here's what I bring to the table</p>
//             </TooltipContent>
//           </Tooltip>

//           <p className="text-white/70 text-center mb-16 text-lg">
//             My expertise across different domains of software development
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
//             {skillCategories.map((category) => (
//               <Tooltip key={category.name}>
//                 <TooltipTrigger asChild>
//                   <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer">
//                     <div className="flex items-center gap-3 mb-4">
//                       <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
//                         <category.icon className="w-5 h-5 text-accent" />
//                       </div>
//                       <h3 className="text-xl font-semibold text-white">{category.name}</h3>
//                     </div>
//                     <div className="flex flex-wrap gap-2">
//                       {category.skills.map((skill) => (
//                         <Tooltip key={skill}>
//                           <TooltipTrigger asChild>
//                             <span className="px-3 py-1 bg-white/10 text-white/90 rounded-full text-sm hover:bg-accent hover:text-white transition-colors cursor-pointer">
//                               {skill}
//                             </span>
//                           </TooltipTrigger>
//                           <TooltipContent className="modern-tooltip">
//                             <p>I have experience with {skill}</p>
//                           </TooltipContent>
//                         </Tooltip>
//                       ))}
//                     </div>
//                   </div>
//                 </TooltipTrigger>
//                 <TooltipContent className="modern-tooltip">
//                   <p>{category.description}</p>
//                 </TooltipContent>
//               </Tooltip>
//             ))}
//           </div>
//         </main>
//       </div>
//     </TooltipProvider>
//   )
// }
