"use client"

import Link from "next/link"
import { ExternalLink, Github } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

const projects = [
  {
    title: "Movie Recommendation System",
    description:
      "A full-stack web application that delivers personalized movie and web-series recommendations based on user preferences such as genre, language, and content type. The platform features secure user authentication, recommendation history tracking, and detailed content information including cast, runtime, and streaming availability. Built with React, Node.js, Express, and MongoDB, and deployed using Vercel and Render, the project demonstrates real-world full-stack development, API integration, and scalable backend design..",
    tech: ["MongoDB", "Express.js", "React.Js","VITE", "Node.Js", "Tailwind CSS","JWT Token"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "eXpense Tracker website",
    description: "A full-stack Expense Tracker website that helps users record, track, and analyze their daily income and expenses. The application provides a clean, intuitive interface to add transactions, view balances, and analyze spending patterns over time, with persistent data storage using a backend server. ",
    tech: ["React.js","JavaScript","CSS","VITE","Context API","Node.js","Express.js","RESTful APIs","MongoDB"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Web Messenging App",
    description: "A full-stack real-time web messaging application that enables users to communicate instantly through a clean and responsive interface. The application is built using a modular client-server architecture with real-time communication powered by sockets, ensuring fast and reliable message delivery.",
    tech: ["Socket.IO","React.js","JavaScript","Context API","CSS","Node.js","Express.js","RESTful APIs","MongoDB"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Food Ordering App",
    description: "FoodMate is a console-based food ordering and delivery system built using C++ and object-oriented programming principles.  The project simulates a real-world food delivery platform where customers can browse restaurants, filter menus, place orders, apply offers, make payments, chat with delivery partners, and rate their experience.It features multiple user roles (Customer, Restaurant Owner, Delivery Partner), dynamic order tracking, loyalty rewards, promo codes, payment abstraction, and rating systems.  The project demonstrates strong use of OOP concepts such as abstraction, inheritance, polymorphism, and encapsulation, along with effective use of STL containers and system-level design.",
    tech: ["Cpp","OOPs","STL","Data Structures"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Your Places",
    description: "A MERN app which trackes the places you have visited, you can add the user along with the places where he or she has visited",
    tech: ["MongoDB", "Express.js", "React.Js","VITE", "Node.Js", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Music Playlist Manager",
    description: "A console-based Music Playlist Manager built using Doubly Linked Lists, designed to simulate the core functionality of a real music player.The application allows users to dynamically manage a playlist by adding songs, navigating forward and backward between tracks, and playing the currently selected song.The project focuses on data structure fundamentals, demonstrating efficient traversal in both directions using previous and next pointers. It highlights strong understanding of linked list operations, memory management, and pointer manipulation, with implementations written in C, C++, and Java to showcase language-level differences and versatility.",
    tech: ["C","Cpp","Java","Data Structures","Data Strucutres And Application"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Generative AI Chat Bot",
    description: "A Generative AI–powered chatbot built using TypeScript and Node.js, designed to handle natural language conversations through a clean and scalable backend architecture. The project focuses on integrating AI-driven responses while maintaining strong type safety, modular design, and maintainable code structure.The chatbot processes user inputs, communicates with a GenAI model to generate intelligent responses, and returns contextual replies in real time. TypeScript ensures reliability and clarity across the codebase, making the system easy to extend with features such as conversation memory, API integrations, or deployment-ready endpoints.",
    tech: ["Typescript","API","TSX"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "🔗 URL Shortener (Node.js, Express, MVC Architecture)",
    description: "A URL Shortener backend application built using Node.js and Express, designed with a clean MVC architecture for scalability and maintainability. The project allows users to generate short, shareable URLs that redirect to original long URLs while tracking usage securely.The application is structured with controllers, routes, models, services, and middlewares, showcasing real-world backend design practices. It includes user authentication, protected routes, and database integration for persistent URL storage.",
    tech: ["JavaScript","EJS"],
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "chat-app-with-game",
    description: "A real-time chat application integrated with a Tic-Tac-Toe game, built using React for the frontend and Node.js for the backend. The project combines interactive gameplay with live messaging, allowing users to communicate while playing the game in the same interface.The frontend is structured with reusable React components such as Board, Square, and ChatBox, demonstrating effective component-based architecture and state management. The backend server handles communication and game-related logic, enabling smooth interaction between players.",
    tech: ["Socket.IO","React.js","JavaScript","Context API","CSS","Node.js","Express.js","RESTful APIs"],
    github: "https://github.com",
    demo: "https://demo.com",
  }
]

export default function ProjectsPage() {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen relative overflow-hidden gradient-bg">
        <div className="fixed inset-0 grid-overlay pointer-events-none" />
        <div className="floating-orb" />
        <div className="floating-orb-2" />

        <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link
              href="/"
              className="text-2xl font-bold text-white tracking-tight hover:text-white/90 transition-colors"
            >
              Aryan Pande
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/skills" className="nav-pill">
                Skills
              </Link>
              <Link href="/projects" className="nav-pill !bg-white/20 !text-white">
                Projects
              </Link>
              <Link href="/stats" className="nav-pill">
                Stats
              </Link>
              <Link href="/resume" className="nav-pill">
                Resume
              </Link>
              <Link href="/about" className="nav-pill">
                About Me
              </Link>
            </div>
          </div>
        </nav>

        <main className="relative z-10 container mx-auto px-6 pt-32 pb-20 page-content">
          <Tooltip>
            <TooltipTrigger asChild>
              <h1 className="text-5xl font-bold mb-4 text-center text-white animated-gradient">Projects</h1>
            </TooltipTrigger>
            <TooltipContent className="enhanced-tooltip">
              <p className="font-semibold">My Work</p>
              <p className="text-xs opacity-80">Check out what I've built</p>
            </TooltipContent>
          </Tooltip>

          <p className="text-white/70 text-center mb-16 text-lg">A showcase of my work and the problems I've solved</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <Tooltip key={project.title}>
                <TooltipTrigger asChild>
                  <div
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover relative overflow-hidden group page-content"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                    }}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                    <div className="relative z-10">
                      <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-white/70 text-sm mb-4 leading-relaxed">{project.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech) => (
                          <Tooltip key={tech}>
                            <TooltipTrigger asChild>
                              <span className="px-2 py-1 bg-white/10 text-white/90 rounded text-xs cursor-pointer hover:bg-accent hover:text-white transition-all duration-300 hover:scale-105">
                                {tech}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent className="enhanced-tooltip">
                              <p className="font-semibold">Technology</p>
                              <p className="text-xs opacity-80">Built with {tech}</p>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-sm text-white/70 hover:text-accent transition-all duration-300 hover:scale-105"
                            >
                              <Github className="w-4 h-4" />
                              Code
                            </a>
                          </TooltipTrigger>
                          <TooltipContent className="enhanced-tooltip">
                            <p className="font-semibold">Source Code</p>
                            <p className="text-xs opacity-80">View the source code on GitHub</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-sm text-white/70 hover:text-accent transition-all duration-300 hover:scale-105"
                            >
                              <ExternalLink className="w-4 h-4" />
                              Demo
                            </a>
                          </TooltipTrigger>
                          <TooltipContent className="enhanced-tooltip">
                            <p className="font-semibold">Live Demo</p>
                            <p className="text-xs opacity-80">See the live demo</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="enhanced-tooltip">
                  <p className="font-semibold">Project Details</p>
                  <p className="text-xs opacity-80">Click to explore {project.title}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}
