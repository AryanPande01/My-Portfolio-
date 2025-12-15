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

        <main className="relative z-10 container mx-auto px-6 pt-32 pb-20 max-w-4xl">
          <Tooltip>
            <TooltipTrigger asChild>
              <h1 className="text-5xl font-bold mb-4 text-center text-white">About Me</h1>
            </TooltipTrigger>
            <TooltipContent className="modern-tooltip">
              <p>Get to know me better</p>
            </TooltipContent>
          </Tooltip>

          <p className="text-white/70 text-center mb-16 text-lg">My story, passions, and what drives me</p>

          <div className="space-y-6">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Who I Am</h2>
                  </div>
                  <p className="text-white/80 leading-relaxed">
                    I'm a passionate Computer Science Engineer with a love for building innovative solutions. From
                    crafting beautiful user interfaces to solving complex algorithmic challenges, I thrive on turning
                    ideas into reality through code. My journey in tech has been driven by curiosity and a constant
                    desire to learn and grow.
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent className="modern-tooltip">
                <p>My background and identity</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <Code2 className="w-5 h-5 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">What I Love</h2>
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
              </TooltipTrigger>
              <TooltipContent className="modern-tooltip">
                <p>My interests and hobbies</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">My Journey</h2>
                  </div>
                  <p className="text-white/80 leading-relaxed">
                    ////
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent className="modern-tooltip">
                <p>How I got here</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <Target className="w-5 h-5 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Looking Ahead</h2>
                  </div>
                  <p className="text-white/80 leading-relaxed">
                    I'm currently seeking opportunities where I can contribute to meaningful projects and continue
                    growing as a developer. My goal is to work with talented teams on challenging problems that have
                    real-world impact. I'm particularly interested in roles that involve full-stack development, system
                    design, and working with cutting-edge technologies. I believe in writing code that not only works
                    but is also elegant, efficient, and maintainable.
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent className="modern-tooltip">
                <p>My aspirations and goals</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}
