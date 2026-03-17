"use client"

import { CATEGORIES, calculateScore } from "@/lib/assessment-data"
import { Button } from "@workspace/ui/components/button"
import {
  BarChart3, Link2, ShieldCheck, RefreshCw,
  Scale, TrendingUp, Cpu, Download, Award, Lock,
} from "lucide-react"

type Props = {
  appName: string
  result: ReturnType<typeof calculateScore>
  scores: Record<string, number>
}

const CATEGORY_ICONS = [BarChart3, Link2, ShieldCheck, RefreshCw, Scale, TrendingUp, Cpu, Lock]

type LevelStyle = { badge: string; bar: string; scoreColor: string; heroBg: string }

const LEVEL_STYLES: Record<string, LevelStyle> = {
  "Low":                { badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300", bar: "bg-emerald-500", scoreColor: "text-emerald-600 dark:text-emerald-400", heroBg: "from-emerald-500/10" },
  "Low to Medium":      { badge: "bg-lime-100 text-lime-800 dark:bg-lime-900/40 dark:text-lime-300",             bar: "bg-lime-500",    scoreColor: "text-lime-600 dark:text-lime-400",          heroBg: "from-lime-500/10" },
  "Medium":             { badge: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",     bar: "bg-yellow-500",  scoreColor: "text-yellow-600 dark:text-yellow-400",      heroBg: "from-yellow-500/10" },
  "Medium to High":     { badge: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",     bar: "bg-orange-400",  scoreColor: "text-orange-600 dark:text-orange-400",      heroBg: "from-orange-500/10" },
  "High":               { badge: "bg-orange-200 text-orange-900 dark:bg-orange-900/40 dark:text-orange-200",     bar: "bg-orange-500",  scoreColor: "text-orange-700 dark:text-orange-300",      heroBg: "from-orange-600/10" },
  "High to Critical":   { badge: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",                 bar: "bg-red-400",     scoreColor: "text-red-600 dark:text-red-400",            heroBg: "from-red-500/10" },
  "Critical":           { badge: "bg-red-200 text-red-900 dark:bg-red-900/50 dark:text-red-200",                 bar: "bg-red-600",     scoreColor: "text-red-700 dark:text-red-300",            heroBg: "from-red-600/10" },
  "Extremely Critical": { badge: "bg-red-300 text-red-950 dark:bg-red-800/60 dark:text-red-100",                 bar: "bg-red-700",     scoreColor: "text-red-800 dark:text-red-200",            heroBg: "from-red-700/10" },
}

export function ResultCard({ appName, result, scores }: Props) {
  const { categoryScores, finalScore, criticalityLevel } = result
  const style = LEVEL_STYLES[criticalityLevel.label] ?? LEVEL_STYLES["Critical"]!
  const scorePct = ((finalScore - 1) / 4) * 100
  const circumference = 2 * Math.PI * 50

  async function handleDownload() {
    const { jsPDF } = await import("jspdf")
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
    const pageW = doc.internal.pageSize.getWidth()
    const margin = 20
    let y = 20

    doc.setFillColor(15, 23, 42)
    doc.rect(0, 0, pageW, 32, "F")
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(15)
    doc.setFont("helvetica", "bold")
    doc.text("Application Criticality Assessment", margin, 14)
    doc.setFontSize(8)
    doc.setFont("helvetica", "normal")
    doc.setTextColor(148, 163, 184)
    doc.text("ISO 22301 & ISO/IEC 27001", margin, 22)
    doc.text(
      `Tanggal: ${new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}`,
      pageW - margin, 22, { align: "right" }
    )

    y = 44
    doc.setTextColor(15, 23, 42)
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("Nama Aplikasi", margin, y)
    doc.setFont("helvetica", "normal")
    doc.text(appName, margin + 36, y)
    y += 8
    doc.setFont("helvetica", "bold")
    doc.text("Final Score", margin, y)
    doc.setFont("helvetica", "normal")
    doc.text(`${finalScore.toFixed(2)} / 5.00`, margin + 36, y)
    y += 8
    doc.setFont("helvetica", "bold")
    doc.text("Tingkat Kritikalitas", margin, y)
    doc.setFont("helvetica", "normal")
    doc.text(criticalityLevel.label, margin + 36, y)
    y += 10
    doc.setDrawColor(226, 232, 240)
    doc.line(margin, y, pageW - margin, y)
    y += 8

    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("Skor per Kategori", margin, y)
    y += 6

    const colW: [number, number, number] = [105, 25, 25]
    const headers: [string, string, string] = ["Kategori", "Skor", "Bobot"]
    doc.setFillColor(241, 245, 249)
    doc.rect(margin, y, pageW - margin * 2, 7, "F")
    doc.setFontSize(8.5)
    doc.setFont("helvetica", "bold")
    doc.text(headers[0], margin + 2, y + 5)
    doc.text(headers[1], margin + colW[0] + 2, y + 5)
    doc.text(headers[2], margin + colW[0] + colW[1] + 2, y + 5)
    y += 7

    doc.setFont("helvetica", "normal")
    for (const cat of CATEGORIES) {
      const score = categoryScores[cat.id] ?? 0
      doc.text(cat.label, margin + 2, y + 5, { maxWidth: colW[0] - 4 })
      doc.text(score.toFixed(2), margin + colW[0] + 2, y + 5)
      doc.text(`${(cat.weight * 100).toFixed(0)}%`, margin + colW[0] + colW[1] + 2, y + 5)
      doc.setDrawColor(226, 232, 240)
      doc.line(margin, y + 7, pageW - margin, y + 7)
      y += 8
    }

    y += 8
    doc.setDrawColor(226, 232, 240)
    doc.line(margin, y, pageW - margin, y)
    y += 8

    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("Detail Penilaian Parameter", margin, y)
    y += 6

    for (const cat of CATEGORIES) {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(8.5)
      doc.setFont("helvetica", "bold")
      doc.setFillColor(241, 245, 249)
      doc.rect(margin, y, pageW - margin * 2, 6, "F")
      doc.text(cat.label, margin + 2, y + 4.5)
      y += 7
      doc.setFont("helvetica", "normal")
      for (const param of cat.parameters) {
        if (y > 270) { doc.addPage(); y = 20 }
        const scoreVal = scores[param.id] ?? 0
        const scoreLabel = param.scoreLabels[scoreVal - 1] ?? "-"
        doc.text(`• ${param.label}`, margin + 3, y + 4, { maxWidth: 130 })
        doc.text(`${scoreVal} – ${scoreLabel}`, pageW - margin - 2, y + 4, { align: "right", maxWidth: 55 })
        y += 7
      }
      y += 2
    }

    doc.setFontSize(7.5)
    doc.setTextColor(148, 163, 184)
    doc.text("Generated by Application Criticality Assessment Tool", pageW / 2, 290, { align: "center" })
    doc.save(`Criticality_Assessment_${appName.replace(/\s+/g, "_")}.pdf`)
  }

  return (
    <div className="rounded-2xl border border-border bg-card shadow-lg overflow-hidden">
      {/* Hero Score */}
      <div className={`relative bg-gradient-to-br ${style.heroBg} to-transparent border-b border-border px-8 py-10`}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Score Ring */}
          <div className="relative shrink-0">
            <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/40" />
              <circle
                cx="60" cy="60" r="50" fill="none"
                stroke="currentColor" strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - scorePct / 100)}
                className={`${style.scoreColor} transition-all duration-1000`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-black tabular-nums leading-none ${style.scoreColor}`}>{finalScore.toFixed(2)}</span>
              <span className="text-[10px] text-muted-foreground mt-0.5">/ 5.00</span>
            </div>
          </div>
          {/* Info */}
          <div className="text-center sm:text-left space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Hasil Penilaian</p>
            <h2 className="text-2xl font-black text-foreground leading-tight">{appName}</h2>
            <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${style.badge}`}>
              <Award className="h-3.5 w-3.5" />
              {criticalityLevel.label}
            </div>
            <p className="text-xs text-muted-foreground">Berdasarkan 32 parameter · ISO 22301 &amp; ISO/IEC 27001</p>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="px-6 py-6 space-y-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Breakdown per Kategori</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {CATEGORIES.map((cat, idx) => {
            const score = categoryScores[cat.id] ?? 0
            const pct = ((score - 1) / 4) * 100
            const weightedScore = score * cat.weight
            const Icon = CATEGORY_ICONS[idx]!
            return (
              <div key={cat.id} className="rounded-xl border border-border bg-muted/20 p-4 space-y-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-xs font-semibold text-foreground leading-tight flex-1 min-w-0 truncate">
                    {cat.label.split("–").pop()?.trim() ?? cat.label}
                  </p>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <span className="text-2xl font-black text-foreground tabular-nums">{score.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground ml-1">/5</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground">Bobot {(cat.weight * 100).toFixed(0)}%</p>
                    <p className="text-xs font-semibold text-primary">+{weightedScore.toFixed(2)}</p>
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${style.bar} transition-all duration-700`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Download */}
      <div className="border-t border-border bg-muted/10 px-6 py-4 flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">Laporan lengkap tersedia dalam format PDF</p>
        <Button onClick={handleDownload} size="sm">
          <Download className="h-3.5 w-3.5 mr-1.5" /> Download PDF
        </Button>
      </div>
    </div>
  )
}
