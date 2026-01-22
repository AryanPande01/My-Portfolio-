"use client"

import Link from "next/link"
import { Heart, Code2, Rocket, Target } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

export default function AboutPage() {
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
              <Link href="/projects" className="nav-pill">
                Projects
              </Link>
              <Link href="/stats" className="nav-pill">
                Stats
              </Link>
              <Link href="/resume" className="nav-pill">
                Resume
              </Link>
              <Link href="/about" className="nav-pill !bg-white/20 !text-white">
                About Me
              </Link>
            </div>
          </div>
        </nav>

        <main className="relative z-10 container mx-auto px-6 pt-32 pb-20 max-w-4xl page-content">
          <Tooltip>
            <TooltipTrigger asChild>
              <h1 className="text-5xl font-bold mb-4 text-center text-white animated-gradient">About Me</h1>
            </TooltipTrigger>
            <TooltipContent className="enhanced-tooltip">
              <p className="font-semibold">Get to Know Me</p>
              <p className="text-xs opacity-80">Learn more about my background and interests</p>
            </TooltipContent>
          </Tooltip>

          <p className="text-white/70 text-center mb-16 text-lg">My story, passions, and what drives me</p>

          <div className="space-y-6">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden group page-content">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Heart className="w-5 h-5 text-accent" />
                      </div>
                      <h2 className="text-2xl font-bold text-white group-hover:text-accent transition-colors duration-300">Who I Am</h2>
                    </div>
                    <p className="text-white/80 leading-relaxed">
                      I'm a passionate Computer Science Engineer with a love for building innovative solutions. From
                    crafting beautiful user interfaces to solving complex algorithmic challenges, I thrive on turning
                    ideas into reality through code. My journey in tech has been driven by curiosity and a constant
                    desire to learn and grow.
                    </p>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent className="enhanced-tooltip">
                <p className="font-semibold">My Background</p>
                <p className="text-xs opacity-80">My background and identity</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden group page-content" style={{ animationDelay: "0.15s" }}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Code2 className="w-5 h-5 text-accent" />
                      </div>
                      <h2 className="text-2xl font-bold text-white group-hover:text-accent transition-colors duration-300">What I Love</h2>
                    </div>
                    <p className="text-white/80 leading-relaxed mb-3">
                      I'm deeply passionate about full-stack development and competitive programming. There's something
                    incredibly satisfying about building a complete application from scratch and seeing users interact
                    with it. When I'm not developing, you'll find me:
                    </p>
                    <ul className="space-y-2 text-white/80">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                        <span>Solving algorithmic challenges on LeetCode and CodeChef</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                        <span>Exploring new technologies and frameworks</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                        <span>Contributing to open-source projects</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                        <span>Learning about system design and software architecture</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent className="enhanced-tooltip">
                <p className="font-semibold">My Interests</p>
                <p className="text-xs opacity-80">My interests and hobbies</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden group page-content" style={{ animationDelay: "0.3s" }}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Rocket className="w-5 h-5 text-accent" />
                      </div>
                      <h2 className="text-2xl font-bold text-white group-hover:text-accent transition-colors duration-300">My Journey</h2>
                    </div>
                    <p className="text-white/80 leading-relaxed">
                      ////
                    </p>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent className="enhanced-tooltip">
                <p className="font-semibold">My Path</p>
                <p className="text-xs opacity-80">How I got here</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden group page-content" style={{ animationDelay: "0.45s" }}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Target className="w-5 h-5 text-accent" />
                      </div>
                      <h2 className="text-2xl font-bold text-white group-hover:text-accent transition-colors duration-300">Looking Ahead</h2>
                    </div>
                    <p className="text-white/80 leading-relaxed">
                      I'm currently seeking opportunities where I can contribute to meaningful projects and continue
                    growing as a developer. My goal is to work with talented teams on challenging problems that have
                    real-world impact. I'm particularly interested in roles that involve full-stack development, system
                    design, and working with cutting-edge technologies. I believe in writing code that not only works
                    but is also elegant, efficient, and maintainable.
                    </p>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent className="enhanced-tooltip">
                <p className="font-semibold">My Goals</p>
                <p className="text-xs opacity-80">My aspirations and goals</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}
