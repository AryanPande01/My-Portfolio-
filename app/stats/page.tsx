"use client"

import Link from "next/link"
import { Award, Code2, GitBranch, Trophy, Zap, TrendingUp, Calendar, Target } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"

const stats = [
  { label: "LeetCode Problems", value: "153", icon: Code2 },
  { label: "LeetCode Rating", value: "1,554", icon: Trophy },
  { label: "CodeChef Rating", value: "1404", icon: Trophy },
  { label: "GitHub Repositories", value: "27", icon: GitBranch },
  { label: "Total Contributions", value: "109", icon: Zap },
  { label: "Open Source PRs", value: "8", icon: Award },
]

const platformStats = [
  {
    platform: "LeetCode",
    rating: "1,554",
    problems: "153",
    badges: ["50 days badge 2025 , 100 days badge 2025"],
    logo: "https://assets.leetcode.com/static_assets/public/images/LeetCode_logo_rvs.png",
  },
  {
    platform: "CodeChef",
    rating: "2★ Code ",
    problems: "30",
    badges: ["bronze contest badge"],
    logo: "https://cdn.codechef.com/sites/all/themes/abessive/logo.svg",
  },
  {
    platform: "GitHub",
    rating: "----",
    problems: "--- contributions",
    badges: ["pull shark"],
    logo: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
  },
  {
    platform: "HackerRank",
    rating: "----",
    problems: "---",
    badges: ["software engineer"],
    logo: "https://www.hackerrank.com/wp-content/uploads/2020/05/hackerrank_cursor-1.png",
  },
]

const contestStats = [
  {
    platform: "LeetCode",
    contests: "6 (4 rated + 2 unrated)",
    currentRating: "1554",
    maxRating: "1554",
    rank: "top 30.86%",
    logo: "https://assets.leetcode.com/static_assets/public/images/LeetCode_logo_rvs.png",
    color: "from-orange-500/20 to-orange-600/20",
    borderColor: "border-orange-500/30",
  },
  {
    platform: "CodeChef",
    contests: "7",
    currentRating: "1404",
    maxRating: "1440",
    rank: "----",
    logo: "https://cdn.codechef.com/sites/all/themes/abessive/logo.svg",
    color: "from-yellow-500/20 to-yellow-600/20",
    borderColor: "border-yellow-500/30",
  },
  {
    platform: "Codeforces",
    contests: "---",
    currentRating: "----",
    maxRating: "----",
    rank: "----",
    logo: "https://codeforces.org/s/0/favicon-32x32.png",
    color: "from-blue-500/20 to-blue-600/20",
    borderColor: "border-blue-500/30",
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

        <main className="relative z-10 container mx-auto px-6 pt-32 pb-20 page-content">
          <Tooltip>
            <TooltipTrigger asChild>
              <h1 className="text-5xl font-bold mb-4 text-center text-white animated-gradient">Statistics</h1>
            </TooltipTrigger>
            <TooltipContent className="enhanced-tooltip">
              <p className="font-semibold">My Journey</p>
              <p className="text-xs opacity-80">My coding journey, quantified</p>
            </TooltipContent>
          </Tooltip>

          <p className="text-white/70 text-center mb-16 text-lg">My coding journey in numbers</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto mb-16">
            {stats.map((stat) => (
              <Tooltip key={stat.label}>
                <TooltipTrigger asChild>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center card-hover cursor-pointer relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                        <stat.icon className="w-6 h-6 text-accent" />
                      </div>
                      <div className="text-3xl font-bold mb-1 text-white group-hover:text-accent transition-colors duration-300">{stat.value}</div>
                      <div className="text-xs text-white/70">{stat.label}</div>
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="enhanced-tooltip">
                  <p className="font-semibold">Achievement Unlocked</p>
                  <p className="text-xs opacity-80">
                    I've achieved {stat.value} {stat.label.toLowerCase()}
                  </p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            {platformStats.map((platform) => (
              <Tooltip key={platform.platform}>
                <TooltipTrigger asChild>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-4">
                        {platform.logo && (
                          <div className="w-12 h-12 rounded-lg bg-white/10 p-2 flex items-center justify-center backdrop-blur-sm border border-white/20">
                            <img
                              src={platform.logo}
                              alt={platform.platform}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.currentTarget.style.display = "none"
                              }}
                            />
                          </div>
                        )}
                        <h3 className="text-2xl font-bold text-white">{platform.platform}</h3>
                      </div>
                      <div className="text-accent font-semibold mb-1 text-lg">{platform.rating}</div>
                      <div className="text-white/70 mb-4">{platform.problems}</div>
                      <div className="flex flex-wrap gap-2">
                        {platform.badges.map((badge) => (
                          <Tooltip key={badge}>
                            <TooltipTrigger asChild>
                              <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm cursor-pointer hover:bg-accent hover:text-white transition-colors">
                                {badge}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent className="enhanced-tooltip">
                              <p className="font-semibold">Earned Badge</p>
                              <p className="text-xs opacity-80">{badge}</p>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                      </div>
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="enhanced-tooltip">
                  <p className="font-semibold">My Journey</p>
                  <p className="text-xs opacity-80">Check out my progress on {platform.platform}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          {/* Contest Section */}
          <div className="max-w-6xl mx-auto">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="text-center mb-12">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Target className="w-8 h-8 text-accent" />
                    <h2 className="text-4xl font-bold text-white">Contest Performance</h2>
                  </div>
                  <p className="text-white/70 text-lg">My competitive programming achievements</p>
                </div>
              </TooltipTrigger>
              <TooltipContent className="enhanced-tooltip">
                <p>Track my contest participation and ratings</p>
              </TooltipContent>
            </Tooltip>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {contestStats.map((contest) => (
                <Tooltip key={contest.platform}>
                  <TooltipTrigger asChild>
                    <div
                      className={`bg-gradient-to-br ${contest.color} backdrop-blur-md border ${contest.borderColor} rounded-xl p-6 card-hover cursor-pointer relative overflow-hidden group`}
                    >
                      <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                          {contest.logo && (
                            <div className="w-10 h-10 rounded-lg bg-white/10 p-2 flex items-center justify-center backdrop-blur-sm border border-white/20">
                              <img
                                src={contest.logo}
                                alt={contest.platform}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none"
                                }}
                              />
                            </div>
                          )}
                          <h3 className="text-xl font-bold text-white">{contest.platform}</h3>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-accent" />
                              <span className="text-white/70 text-sm">Contests</span>
                            </div>
                            <span className="text-white font-semibold">{contest.contests}</span>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-accent" />
                              <span className="text-white/70 text-sm">Current Rating</span>
                            </div>
                            <span className="text-white font-semibold">{contest.currentRating}</span>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                            <div className="flex items-center gap-2">
                              <Trophy className="w-4 h-4 text-accent" />
                              <span className="text-white/70 text-sm">Max Rating</span>
                            </div>
                            <span className="text-white font-semibold">{contest.maxRating}</span>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                            <div className="flex items-center gap-2">
                              <Target className="w-4 h-4 text-accent" />
                              <span className="text-white/70 text-sm">Best Rank</span>
                            </div>
                            <span className="text-white font-semibold">{contest.rank}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="enhanced-tooltip">
                    <p className="font-semibold">{contest.platform} Statistics</p>
                    <p className="text-xs opacity-80">View detailed contest performance</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  )
}
