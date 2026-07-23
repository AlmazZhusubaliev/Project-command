"use client"

import { useState } from "react"
import { collegesData, type College } from "@/lib/colleges"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { PopularColleges } from "@/components/popular-colleges"
import { CollegeDirectory } from "@/components/college-directory"
import { CollegeModal } from "@/components/college-modal"
import { QuizModal } from "@/components/quiz-modal"
import { TeamSection } from "@/components/team-section"
import { Footer } from "@/components/footer"

type PendingFilter = {
  nonce: number
  search?: string
  directions?: string[]
}

export default function Page() {
  const [selected, setSelected] = useState<College | null>(null)
  const [quizOpen, setQuizOpen] = useState(false)
  const [pending, setPending] = useState<PendingFilter>({ nonce: 0 })

  const scrollToCatalog = () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSearch = (q: string) => {
    setPending({ nonce: Date.now(), search: q })
    scrollToCatalog()
  }

  const handleQuizResult = (directions: string[]) => {
    setPending({ nonce: Date.now(), directions })
    scrollToCatalog()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onOpenQuiz={() => setQuizOpen(true)} />

      <main>
        <Hero
          onSearch={handleSearch}
          onOpenCatalog={scrollToCatalog}
          onOpenQuiz={() => setQuizOpen(true)}
          collegeCount={collegesData.length}
        />
        <Features />
        <PopularColleges colleges={collegesData} onSelect={setSelected} />
        <CollegeDirectory colleges={collegesData} pending={pending} onSelect={setSelected} />
        <TeamSection />
      </main>

      <Footer />

      <CollegeModal college={selected} onClose={() => setSelected(null)} />
      <QuizModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onSeeColleges={handleQuizResult}
      />
    </div>
  )
}
