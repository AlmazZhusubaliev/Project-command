"use client"

import { useState } from "react"
import { Sparkles, ArrowRight, ArrowLeft, RotateCcw, PartyPopper } from "lucide-react"
import { Modal } from "./modal"
import { quizQuestions, calculateResult, type Direction } from "@/lib/quiz"

type Props = {
  open: boolean
  onClose: () => void
  onSeeColleges: (directions: string[]) => void
}

export function QuizModal({ open, onClose, onSeeColleges }: Props) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<(Direction[] | null)[]>(
    Array(quizQuestions.length).fill(null),
  )
  const [finished, setFinished] = useState(false)

  const total = quizQuestions.length
  const current = quizQuestions[step]
  const progress = finished ? 100 : Math.round((step / total) * 100)

  const result = finished
    ? calculateResult(answers.filter(Boolean) as Direction[][])
    : []

  const choose = (dirs: Direction[]) => {
    const next = [...answers]
    next[step] = dirs
    setAnswers(next)
    if (step < total - 1) {
      setStep(step + 1)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setStep(0)
    setAnswers(Array(total).fill(null))
    setFinished(false)
  }

  const handleClose = () => {
    onClose()
    // сброс с небольшой задержкой не нужен — сбрасываем сразу
    restart()
  }

  return (
    <Modal open={open} onClose={handleClose} labelledBy="quiz-title" className="max-w-xl">
      <div className="p-6 sm:p-7">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-semibold">Профориентационный тест</span>
        </div>

        {/* Progress */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-success transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {!finished ? (
          <div className="mt-6">
            <p className="text-xs font-medium text-muted-foreground">
              Вопрос {step + 1} из {total}
            </p>
            <h2 id="quiz-title" className="mt-2 text-balance font-heading text-xl font-bold text-foreground">
              {current.question}
            </h2>

            <div className="mt-5 flex flex-col gap-2.5">
              {current.options.map((opt) => {
                const selected =
                  answers[step] &&
                  JSON.stringify(answers[step]) === JSON.stringify(opt.directions)
                return (
                  <button
                    key={opt.label}
                    onClick={() => choose(opt.directions)}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                      selected
                        ? "border-primary bg-accent text-foreground"
                        : "border-border bg-card text-foreground hover:border-primary hover:bg-accent"
                    }`}
                  >
                    {opt.label}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                )
              })}
            </div>

            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Назад
              </button>
            )}
          </div>
        ) : (
          <div className="mt-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/15 text-success">
              <PartyPopper className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 id="quiz-title" className="mt-4 font-heading text-2xl font-bold text-foreground">
              Тест пройден!
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              На основе твоих ответов тебе подойдут направления:
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {result.map((d) => (
                <span
                  key={d}
                  className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  {d}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  onSeeColleges(result)
                  handleClose()
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-success px-5 py-3 text-sm font-semibold text-success-foreground transition-all hover:brightness-95"
              >
                Посмотреть подходящие колледжи Бишкека
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                onClick={restart}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Пройти заново
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}
