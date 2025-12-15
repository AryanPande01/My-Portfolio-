"use client"

import Link from "next/link"
import { Award, Code2, GitBranch, Trophy, Zap } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

const stats = [
  { label: "LeetCode Problems", value: "140", icon: Code2 },
  { label: "LeetCode Rating", value: "1521", icon: Trophy },
  { label: "CodeChef Rating", value: "1173", icon: Trophy },
  { label: "GitHub Repositories", value: "24", icon: GitBranch },
  { label: "Total Contributions", value: "135", icon: Zap },
  { label: "Open Source PRs", value: "8", icon: Award },
]

const platformStats = [
  {
    platform: "LeetCode",
    rating: "----- (1521)",
    problems: "140+ solved",
    badges: ["50 Days Badge"],
  },
  {
    platform: "CodeChef",
    rating: "1★ (1173)",
    problems: "300+ solved",
    badges: ["Division 4"],
  },
  {
    platform: "GitHub",
    rating: "----",
    problems: "135 contributions",
    badges: ["Pull Shark"],
  },
  {
    platform: "HackerRank",
    rating: "----",
    problems: "---",
    badges: ["software Engineer"],
  },
]

export default function StatsPage() {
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
              <Link href="/stats" className="nav-pill !bg-white/20 !text-white">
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

        <main className="relative z-10 container mx-auto px-6 pt-32 pb-20">
          <Tooltip>
            <TooltipTrigger asChild>
              <h1 className="text-5xl font-bold mb-4 text-center text-white">Statistics</h1>
            </TooltipTrigger>
            <TooltipContent className="modern-tooltip">
              <p>My coding journey, quantified</p>
            </TooltipContent>
          </Tooltip>

          <p className="text-white/70 text-center mb-16 text-lg">My coding journey in numbers</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto mb-16">
            {stats.map((stat) => (
              <Tooltip key={stat.label}>
                <TooltipTrigger asChild>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center card-hover cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                      <stat.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="text-3xl font-bold mb-1 text-white">{stat.value}</div>
                    <div className="text-xs text-white/70">{stat.label}</div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>
                    I've achieved {stat.value} {stat.label.toLowerCase()}
                  </p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {platformStats.map((platform) => (
              <Tooltip key={platform.platform}>
                <TooltipTrigger asChild>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer">
                    <h3 className="text-2xl font-bold mb-2 text-white">{platform.platform}</h3>
                    <div className="text-accent font-semibold mb-1">{platform.rating}</div>
                    <div className="text-white/70 mb-4">{platform.problems}</div>
                    <div className="flex flex-wrap gap-2">
                      {platform.badges.map((badge) => (
                        <Tooltip key={badge}>
                          <TooltipTrigger asChild>
                            <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm cursor-pointer hover:bg-accent hover:text-white transition-colors">
                              {badge}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent className="modern-tooltip">
                            <p>Earned badge: {badge}</p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="modern-tooltip">
                  <p>My journey on {platform.platform}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}
