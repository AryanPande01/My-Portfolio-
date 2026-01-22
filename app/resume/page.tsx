"use client"

import Link from "next/link"
import { Briefcase, Download, GraduationCap, Mail, MapPin, Phone } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

export default function ResumePage() {
  const handleDownloadPDF = () => {
    window.print()
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen relative overflow-hidden gradient-bg">
        <div className="fixed inset-0 grid-overlay pointer-events-none" />
        <div className="floating-orb" />
        <div className="floating-orb-2" />

        <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 print:hidden">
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
              <Link href="/resume" className="nav-pill !bg-white/20 !text-white">
                Resume
              </Link>
              <Link href="/about" className="nav-pill">
                About Me
              </Link>
            </div>
          </div>
        </nav>

        <main className="relative z-10 container mx-auto px-6 pt-32 pb-20 max-w-4xl">
          <div className="flex items-center justify-between mb-8 print:hidden">
            <div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <h1 className="text-5xl font-bold mb-4 text-white">Resume</h1>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>My professional journey</p>
                </TooltipContent>
              </Tooltip>
              <p className="text-white/70 text-lg">Professional experience and qualifications</p>
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-full font-medium card-hover hover:bg-accent/90 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </TooltipTrigger>
              <TooltipContent className="modern-tooltip">
                <p>Download my resume as a PDF</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8 card-hover cursor-pointer print:bg-white print:text-black">
                <h2 className="text-2xl font-bold mb-4 text-white print:text-black">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent" />
                    <span className="text-sm text-white/90 print:text-black">aryanpande01@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent" />
                    <span className="text-sm text-white/90 print:text-black">+91 9860827832</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="text-sm text-white/90 print:text-black">Nagpur, India</span>
                  </div>
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent className="modern-tooltip">
              <p>How to reach me</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8 card-hover cursor-pointer print:bg-white print:text-black">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="w-6 h-6 text-accent" />
                  <h2 className="text-2xl font-bold text-white print:text-black">Education</h2>
                </div>
                <div className="space-y-4">
                  <br></br>
                  <div>
                    <h3 className="text-xl font-semibold text-white print:text-black">
                      Bachelor of Technology in Computer Science
                    </h3>
                    <p className="text-accent">Indian Institute of Information Technology, Nagpur</p>
                    <p className="text-sm text-white/70 print:text-gray-600">2024 - 2028 | CGPA: 8.75/10</p>
                  </div>
                </div>
                <br></br>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white print:text-black">
                      Class 12th , CBSE
                    </h3>
                    <p className="text-accent">Prerna International School,Nagpur </p>
                    <p className="text-sm text-white/70 print:text-gray-600">2022 - 2024 | Percentage:94.4%</p>
                  </div>
                </div>

            <br></br>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white print:text-black">
                      Class 10th ,CBSE
                    </h3>
                    <p className="text-accent">School Of Scholars ,Nagpur </p>
                    <p className="text-sm text-white/70 print:text-gray-600">2012 - 2022 | Percentage:96.9%</p>
                  </div>
                </div>

              </div>
            </TooltipTrigger>

            
            
            <TooltipContent className="modern-tooltip">
              <p>My academic background and achievements</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8 card-hover cursor-pointer print:bg-white print:text-black">
                <div className="flex items-center gap-3 mb-4">
                  <Briefcase className="w-6 h-6 text-accent" />
                  <h2 className="text-2xl font-bold text-white print:text-black">Experience</h2>
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white print:text-black">Web Developer</h3>
                    <p className="text-accent mb-2">Tantra Fiesta , (Technical fest of IIIT N)</p>
                    <p className="text-sm text-white/70 mb-3 print:text-gray-600">Augest 2025 - Oct 2025</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-white/70 print:text-gray-700">
                      <li>-----------------------------------------------</li>
                      <li>----------------------------------------------</li>
                      <li>----------------------------------------------</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white print:text-black">Web Devloper and Senior Cordinator</h3>
                    <p className="text-accent mb-2">Esummit 2026 ,Ecell ,IIIT N</p>
                    <p className="text-sm text-white/70 mb-3 print:text-gray-600">October 2025 - January 2026</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-white/70 print:text-gray-700">
                      <li>-----------------------------------------------</li>
                      <li>----------------------------------------------</li>
                      <li>----------------------------------------------</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white print:text-black">Senior Devloper</h3>
                    <p className="text-accent mb-2">CRISPR club,IIIT N</p>
                    <p className="text-sm text-white/70 mb-3 print:text-gray-600">Augest 2025 - Present</p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-white/70 print:text-gray-700">
                      <li>-----------------------------------------------</li>
                      <li>----------------------------------------------</li>
                      <li>----------------------------------------------</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent className="modern-tooltip">
              <p>Where I've worked and what I've accomplished</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer print:bg-white print:text-black">
                <h2 className="text-2xl font-bold mb-4 text-white print:text-black">Certifications</h2>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-white print:text-black">The MERN Full stack Guide</p>
                      <p className="text-sm text-white/70 print:text-gray-600">Udemy</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-white print:text-black">
                       Web 3 and Blockchain
                      </p>
                      <p className="text-sm text-white/70 print:text-gray-600">Indian Institute Of Information Technology,Sri City</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-white print:text-black">Software Engineer</p>
                      <p className="text-sm text-white/70 print:text-gray-600">HackerRank</p>
                    </div>
                  </li>

                </ul>
              </div>
            </TooltipTrigger>
            <TooltipContent className="modern-tooltip">
              <p>Professional certifications and credentials</p>
            </TooltipContent>
          </Tooltip>
        </main>
      </div>
    </TooltipProvider>
  )
}
