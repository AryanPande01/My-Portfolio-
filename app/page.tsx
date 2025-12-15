"use client"

import { useState, useEffect } from "react"
import { Github, Linkedin, Mail, Code2, BarChart3, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

const roles = ["computer science engineer", "full stack developer", "competitive programmer", "software developer"]

export default function Home() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [showContactModal, setShowContactModal] = useState(false)

  useEffect(() => {
    if (isPaused) {
      const timer = setTimeout(() => setIsPaused(false), 2000)
      return () => clearTimeout(timer)
    }

    const currentRole = roles[currentRoleIndex]
    const speed = isDeleting ? 50 : 100

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        setIsPaused(true)
        setIsDeleting(true)
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false)
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
      } else {
        const nextText = isDeleting
          ? currentRole.substring(0, displayedText.length - 1)
          : currentRole.substring(0, displayedText.length + 1)
        setDisplayedText(nextText)
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, isPaused, currentRoleIndex])

  const [stars, setStars] = useState<Array<{ left: string; top: string; delay: string }>>([])

  useEffect(() => {
    const newStars = Array.from({ length: 50 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
    }))
    setStars(newStars)
  }, [])

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen relative overflow-hidden gradient-bg">
        <div className="fixed inset-0 grid-overlay pointer-events-none" />
        <div className="floating-orb" />
        <div className="floating-orb-2" />

        <div className="stars pointer-events-none">
          {stars.map((star, i) => (
            <div
              key={i}
              className="star"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>

        <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
          <nav className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="text-2xl font-bold text-white tracking-tight">Aryan Pande</div>

            <div className="flex items-center gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/skills" className="nav-pill">
                    Skills
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>Explore my technical expertise and abilities</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/projects" className="nav-pill">
                    Projects
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>View the projects I've built and contributed to</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/stats" className="nav-pill">
                    Stats
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>Check out my coding statistics and achievements</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/resume" className="nav-pill">
                    Resume
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>Download or view my professional resume</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/about" className="nav-pill">
                    About Me
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>Learn more about my background and interests</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </nav>
        </header>

        <main className="relative z-10 min-h-screen flex items-center justify-center px-8">
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 fade-in">
              <Tooltip>
                <TooltipTrigger asChild>
                  <p className="text-white/70 text-xl tracking-wide fade-in cursor-default">Hello there</p>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>Welcome to my portfolio! Let me introduce myself</p>
                </TooltipContent>
              </Tooltip>

              <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight fade-in-up">
                I Am <span className="hero-gradient">Aryan Pande</span>
              </h1>

              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="h-20 flex items-center fade-in-delayed cursor-default">
                    <p className="text-3xl md:text-4xl font-light text-white/90">
                      A{" "}
                      <span className="text-accent font-medium">
                        {displayedText}
                        <span className="inline-block w-0.5 h-9 bg-accent ml-1 cursor-blink align-middle" />
                      </span>
                    </p>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>I wear many hats in the tech world</p>
                </TooltipContent>
              </Tooltip>

              <div className="flex flex-wrap gap-4 pt-4 fade-in-delayed">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="/resume" className="cta-button cta-button-primary">
                      My Resume
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent className="modern-tooltip">
                    <p>View my professional experience and qualifications</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <button onClick={() => setShowContactModal(true)} className="cta-button cta-button-secondary">
                      Contact Me
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="modern-tooltip">
                    <p>Get in touch with me for opportunities</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>

            <div className="space-y-6 fade-in-delayed">
              <Tooltip>
                <TooltipTrigger asChild>
                  <h2 className="text-2xl font-semibold text-white/90 mb-8 cursor-default">
                    These are my contact links
                  </h2>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>Connect with me on various platforms</p>
                </TooltipContent>
              </Tooltip>

              <div className="space-y-4">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://github.com/AryanPande01"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-badge group flex w-full"
                    >
                      <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>GitHub</span>
                      <span className="ml-auto text-white/50 group-hover:text-white/80 transition-colors">→</span>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="modern-tooltip">
                    <p className="font-medium">This is my GitHub profile</p>
                    <p className="text-xs opacity-80">Have a look at my repositories and open-source contributions</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://www.linkedin.com/in/aryan-pande-a19329341/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-badge group flex w-full"
                    >
                      <Linkedin className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>LinkedIn</span>
                      <span className="ml-auto text-white/50 group-hover:text-white/80 transition-colors">→</span>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="modern-tooltip">
                    <p className="font-medium">This is my LinkedIn profile</p>
                    <p className="text-xs opacity-80">Let's connect professionally and network together</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href="mailto:aryanpande01@gmail.com" className="contact-badge group flex w-full">
                      <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>Email</span>
                      <span className="ml-auto text-white/50 group-hover:text-white/80 transition-colors">→</span>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="modern-tooltip">
                    <p className="font-medium">Send me an email</p>
                    <p className="text-xs opacity-80">Drop me a message at aryan.pande@example.com</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://leetcode.com/u/RulYAEqmTw/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-badge group flex w-full"
                    >
                      <Code2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>LeetCode</span>
                      <span className="ml-auto text-white/50 group-hover:text-white/80 transition-colors">→</span>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="modern-tooltip">
                    <p className="font-medium">Visit my LeetCode profile</p>
                    <p className="text-xs opacity-80">Check out my problem-solving skills and coding challenges</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://www.codechef.com/users/ideal_apes_12"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-badge group flex w-full"
                    >
                      <BarChart3 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>CodeChef</span>
                      <span className="ml-auto text-white/50 group-hover:text-white/80 transition-colors">→</span>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="left" className="modern-tooltip">
                    <p className="font-medium">See my CodeChef profile</p>
                    <p className="text-xs opacity-80">View my competitive programming journey and contest ratings</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </div>
        </main>
        
        {showContactModal && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
    onClick={() => setShowContactModal(false)}
  >
    <div
      className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-black/10 animate-in fade-in zoom-in duration-300"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-3xl font-bold text-zinc-900">
          Contact Information
        </h2>
        <button
          onClick={() => setShowContactModal(false)}
          className="text-zinc-500 hover:text-zinc-900 transition-colors text-2xl leading-none"
        >
          ×
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-100 hover:bg-zinc-200 transition-colors">
          <Mail className="w-5 h-5 mt-1 text-zinc-600" />
          <div>
            <p className="font-semibold text-zinc-900">Email</p>
            <a
              href="mailto:aryan.pande@example.com"
              className="text-zinc-600 hover:text-zinc-900 text-sm"
            >
              aryanpande01@gmail.com
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-100 hover:bg-zinc-200 transition-colors">
          <Phone className="w-5 h-5 mt-1 text-zinc-600" />
          <div>
            <p className="font-semibold text-zinc-900">Phone</p>
            <a
              href="tel:+9860827832"
              className="text-zinc-600 hover:text-zinc-900 text-sm"
            >
              +91 9860827832
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-100 hover:bg-zinc-200 transition-colors">
          <MapPin className="w-5 h-5 mt-1 text-zinc-600" />
          <div>
            <p className="font-semibold text-zinc-900">Location</p>
            <p className="text-zinc-600 text-sm">
              Available for remote opportunities
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-100 hover:bg-zinc-200 transition-colors">
          <Github className="w-5 h-5 mt-1 text-zinc-600" />
          <div>
            <p className="font-semibold text-zinc-900">GitHub</p>
            <a
              href="https://github.com/AryanPande01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 hover:text-zinc-900 text-sm"
            >
              github.com/aryanpande
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-100 hover:bg-zinc-200 transition-colors">
          <Linkedin className="w-5 h-5 mt-1 text-zinc-600" />
          <div>
            <p className="font-semibold text-zinc-900">LinkedIn</p>
            <a
              href="https://www.linkedin.com/in/aryan-pande-a19329341/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 hover:text-zinc-900 text-sm"
            >
              linkedin.com/in/aryanpande
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-zinc-200">
        <p className="text-center text-sm text-zinc-500">
          Feel free to reach out for collaborations or opportunities!
        </p>
      </div>
    </div>
  </div>
)}

        {/* {showContactModal && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={() => setShowContactModal(false)}
          >
            <div
              className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-md rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-white/20 transform transition-all scale-100 animate-in fade-in zoom-in duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold text-background">Contact Information</h2>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="text-background/60 hover:text-background transition-colors text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/5 hover:bg-background/10 transition-colors">
                  <Mail className="w-5 h-5 mt-1 text-background/70" />
                  <div>
                    <p className="font-semibold text-background">Email</p>
                    <a
                      href="mailto:aryan.pande@example.com"
                      className="text-background/70 hover:text-background text-sm"
                    >
                      aryan.pande@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/5 hover:bg-background/10 transition-colors">
                  <Phone className="w-5 h-5 mt-1 text-background/70" />
                  <div>
                    <p className="font-semibold text-background">Phone</p>
                    <a href="tel:+1234567890" className="text-background/70 hover:text-background text-sm">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/5 hover:bg-background/10 transition-colors">
                  <MapPin className="w-5 h-5 mt-1 text-background/70" />
                  <div>
                    <p className="font-semibold text-background">Location</p>
                    <p className="text-background/70 text-sm">Available for remote opportunities</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/5 hover:bg-background/10 transition-colors">
                  <Github className="w-5 h-5 mt-1 text-background/70" />
                  <div>
                    <p className="font-semibold text-background">GitHub</p>
                    <a
                      href="https://github.com/aryanpande"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-background/70 hover:text-background text-sm"
                    >
                      github.com/aryanpande
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-background/5 hover:bg-background/10 transition-colors">
                  <Linkedin className="w-5 h-5 mt-1 text-background/70" />
                  <div>
                    <p className="font-semibold text-background">LinkedIn</p>
                    <a
                      href="https://linkedin.com/in/aryanpande"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-background/70 hover:text-background text-sm"
                    >
                      linkedin.com/in/aryanpande
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-background/10">
                <p className="text-center text-sm text-background/60">
                  Feel free to reach out for collaborations or opportunities!
                </p>
              </div>
            </div>
          </div>
        )} */}
      </div>
    </TooltipProvider>
  )
}
