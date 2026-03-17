"use client"

import { useState } from "react"
import { CATEGORIES, SCORE_OPTIONS, calculateScore } from "@/lib/assessment-data"
import { Button } from "@workspace/ui/components/button"
import { ResultCard } from "./result-card"
import {
  BarChart3, Link2, ShieldCheck, RefreshCw,
  Scale, TrendingUp, Cpu, CheckCircle2, ChevronRight, ChevronLeft, Lock,
} from "lucide-react"

const CATEGORY_ICONS = [BarChart3, Link2, ShieldCheck, RefreshCw, Scale, TrendingUp, Cpu, Lock]

const SCORE_COLORS = [
  "hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 data-[active=true]:border-emerald-500 data-[active=true]:bg-emerald-50 data-[active=true]:text-emerald-800 dark:data-[active=true]:bg-emerald-950/40 dark:data-[active=true]:text-emerald-300",
  "hover:border-lime-400 hover:bg-lime-50 dark:hover:bg-lime-950/30 data-[active=true]:border-lime-500 data-[active=true]:bg-lime-50 data-[active=true]:text-lime-800 dark:data-[active=true]:bg-lime-950/40 dark:data-[active=true]:text-lime-300",
  "hover:border-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-950/30 data-[active=true]:border-yellow-500 data-[active=true]:bg-yellow-50 data-[active=true]:text-yellow-800 dark:data-[active=true]:bg-yellow-950/40 dark:data-[active=true]:text-yellow-300",
  "hover:border-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 data-[active=true]:border-orange-500 data-[active=true]:bg-orange-50 data-[active=true]:text-orange-800 dark:data-[active=true]:bg-orange-950/40 dark:data-[active=true]:text-orange-300",
  "hover:border-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 data-[active=true]:border-red-500 data-[active=true]:bg-red-50 data-[active=true]:text-red-800 dark:data-[active=true]:bg-red-950/40 dark:data-[active=true]:text-red-300",
]

export function AssessmentForm() {
  const [appName, setAppName] = useState("")
  const [scores, setScores] = useState<Record<string, number>>({})
  const [result, setResult] = useState<ReturnType<typeof calculateScore> | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [activeCategory, setActiveCategory] = useState(0)

  const isResultStep = activeCategory === CATEGORIES.length

  const totalParams = CATEGORIES.reduce((a, c) => a + c.parameters.length, 0)
  const filledParams = Object.keys(scores).length
  const progressPct = Math.round((filledParams / totalParams) * 100)
  const allFilled = filledParams === totalParams && appName.trim() !== ""

  const catFilledCount = (catId: string) => {
    const cat = CATEGORIES.find((c) => c.id === catId)!
    return cat.parameters.filter((p) => scores[p.id] !== undefined).length
  }
  const catDone = (catId: string) => {
    const cat = CATEGORIES.find((c) => c.id === catId)!
    return cat.parameters.every((p) => scores[p.id] !== undefined)
  }

  function handleScore(paramId: string, value: number) {
    setScores((prev) => ({ ...prev, [paramId]: value }))
    setSubmitted(false)
    setResult(null)
  }

  function handleSubmit() {
    if (!allFilled) return
    const res = calculateScore(scores)
    setResult(res)
    setSubmitted(true)
    setActiveCategory(CATEGORIES.length) // go to step 9
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function handleReset() {
    setAppName(""); setScores({}); setResult(null); setSubmitted(false); setActiveCategory(0)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const currentCat = CATEGORIES[activeCategory] ?? CATEGORIES[0]!

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">

      {/* ── SIDEBAR ── */}
      <aside className="lg:w-72 shrink-0 space-y-4">

        {/* App Name */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <label className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            Nama Aplikasi
          </label>
          <input
            type="text"
            value={appName}
            onChange={(e) => { setAppName(e.target.value); setSubmitted(false); setResult(null) }}
            placeholder="Core Banking System"
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-all"
          />
        </div>

        {/* Progress */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Progress</span>
            <span className="text-sm font-bold text-primary">{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-violet-500 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">{filledParams} / {totalParams} parameter diisi</p>
        </div>

        {/* Category Nav */}
        <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="border-b border-border px-4 py-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Kategori</span>
          </div>
          <nav className="divide-y divide-border/60">
            {CATEGORIES.map((cat, idx) => {
              const done = catDone(cat.id)
              const filled = catFilledCount(cat.id)
              const active = activeCategory === idx
              const Icon = CATEGORY_ICONS[idx]!
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(idx)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all border-l-2 ${
                    active
                      ? "bg-primary/5 border-l-primary"
                      : "hover:bg-muted/40 border-l-transparent"
                  }`}
                >
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold leading-tight truncate ${active ? "text-foreground" : "text-muted-foreground"}`}>
                      {cat.label.split("–").pop()?.trim() ?? cat.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{filled}/{cat.parameters.length} · {(cat.weight * 100).toFixed(0)}%</p>
                  </div>
                  {done
                    ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    : <span className="shrink-0 flex h-4 w-4 items-center justify-center rounded-full bg-muted text-[9px] font-bold text-muted-foreground">{idx + 1}</span>
                  }
                </button>
              )
            })}
            {/* Step 8: Hasil */}
            <button
              onClick={() => { if (submitted && result) setActiveCategory(CATEGORIES.length) }}
              disabled={!submitted || !result}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all border-l-2 ${
                isResultStep
                  ? "bg-primary/5 border-l-primary"
                  : submitted && result
                  ? "hover:bg-muted/40 border-l-transparent"
                  : "opacity-40 cursor-not-allowed border-l-transparent"
              }`}
            >
              <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                isResultStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>
                <CheckCircle2 className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-semibold leading-tight truncate ${isResultStep ? "text-foreground" : "text-muted-foreground"}`}>
                  Hasil Penilaian
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Step 9</p>
              </div>
              {submitted && result
                ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                : <span className="shrink-0 flex h-4 w-4 items-center justify-center rounded-full bg-muted text-[9px] font-bold text-muted-foreground">9</span>
              }
            </button>
          </nav>
        </div>

        {/* Submit */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm space-y-3">
          <p className="text-xs text-muted-foreground leading-relaxed">
            {allFilled
              ? "✅ Semua parameter sudah diisi."
              : appName.trim() === ""
              ? "Isi nama aplikasi terlebih dahulu."
              : `${totalParams - filledParams} parameter belum diisi.`}
          </p>
          <Button onClick={handleSubmit} disabled={!allFilled} className="w-full" size="sm">
            Hitung Kritikalitas
          </Button>
          <Button variant="outline" onClick={handleReset} className="w-full" size="sm">
            Reset Form
          </Button>
        </div>
      </aside>

      {/* ── MAIN PANEL ── */}
      <div className="flex-1 min-w-0 space-y-6">
        {isResultStep && result ? (
          <ResultCard appName={appName} result={result} scores={scores} />
        ) : (
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">

          {/* Category Header */}
          <div className="flex items-center gap-4 border-b border-border bg-gradient-to-r from-primary/5 to-violet-500/5 px-6 py-5">
            {(() => {
              const Icon = CATEGORY_ICONS[activeCategory]!
              return (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
              )
            })()}
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-bold text-foreground leading-tight">{currentCat.label}</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Bobot <span className="font-semibold text-primary">{(currentCat.weight * 100).toFixed(0)}%</span>
                &nbsp;·&nbsp;
                {catFilledCount(currentCat.id)} dari {currentCat.parameters.length} parameter diisi
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Kategori</span>
              <p className="text-xl font-black text-foreground leading-none mt-0.5">
                {activeCategory + 1}<span className="text-muted-foreground font-normal text-sm">/{CATEGORIES.length}</span>
              </p>
            </div>
          </div>

          {/* Parameters */}
          <div className="divide-y divide-border/60">
            {currentCat.parameters.map((param, pIdx) => {
              const val = scores[param.id]
              return (
                <div key={param.id} className="px-6 py-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                      {pIdx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground leading-snug">{param.label}</p>
                      {val !== undefined && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          Dipilih: <span className="font-semibold text-foreground">{param.scoreLabels[val - 1]}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-5 gap-2 pl-9">
                    {SCORE_OPTIONS.map((opt, sIdx) => {
                      const isActive = val === opt.value
                      return (
                        <button
                          key={opt.value}
                          data-active={isActive}
                          onClick={() => handleScore(param.id, opt.value)}
                          className={`flex flex-col items-center gap-1.5 rounded-xl border px-1.5 py-3 text-center transition-all duration-150 ${
                            isActive ? "shadow-sm scale-[1.03]" : "border-border bg-background text-muted-foreground"
                          } ${SCORE_COLORS[sIdx]}`}
                        >
                          <span className="text-base font-black leading-none">{opt.value}</span>
                          <span className="text-[9px] leading-tight font-medium line-clamp-3 w-full">
                            {param.scoreLabels[sIdx]}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Nav Footer */}
          <div className="flex items-center justify-between border-t border-border bg-muted/10 px-6 py-4">
            <Button
              variant="outline" size="sm"
              onClick={() => setActiveCategory((p) => Math.max(0, p - 1))}
              disabled={activeCategory === 0}
            >
              <ChevronLeft className="h-3.5 w-3.5 mr-1" /> Sebelumnya
            </Button>
            <div className="flex gap-1.5 items-center">
              {CATEGORIES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveCategory(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeCategory
                      ? "w-6 bg-primary"
                      : catDone(CATEGORIES[i]!.id)
                      ? "w-3 bg-emerald-400"
                      : "w-3 bg-muted-foreground/30"
                  }`}
                />
              ))}
              {/* dot step 8 */}
              <button
                onClick={() => { if (submitted && result) setActiveCategory(CATEGORIES.length) }}
                disabled={!submitted || !result}
                className={`h-1.5 rounded-full transition-all ${
                  isResultStep ? "w-6 bg-primary" : submitted && result ? "w-3 bg-emerald-400" : "w-3 bg-muted-foreground/30"
                }`}
              />
            </div>
            {activeCategory < CATEGORIES.length - 1 ? (
              <Button size="sm" onClick={() => setActiveCategory((p) => Math.min(CATEGORIES.length - 1, p + 1))}>
                Selanjutnya <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            ) : (
              <Button size="sm" onClick={handleSubmit} disabled={!allFilled}>
                Hitung <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  )
}
