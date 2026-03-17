import { AssessmentForm } from "@/components/assessment-form"
import { ShieldCheck } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <ShieldCheck className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">CriticalityAssess</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[11px] font-medium text-muted-foreground">ISO 22301 · ISO/IEC 27001</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-border bg-card">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-violet-500/6 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-indigo-500/5 blur-2xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-16 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary">ISO 22301 &amp; ISO/IEC 27001</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
            Application Criticality
            <span className="block bg-gradient-to-r from-primary via-violet-500 to-indigo-500 bg-clip-text text-transparent">
              Assessment
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground leading-relaxed">
            Penilaian tingkat kritikalitas aplikasi perbankan berdasarkan{" "}
            <span className="font-semibold text-foreground">32 parameter</span> dalam{" "}
            <span className="font-semibold text-foreground">8 kategori risiko</span>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["Business Impact", "CIA Triad", "BCP / DR", "Regulasi", "Volume Transaksi", "Risiko Teknologi", "Cybersecurity"].map((t) => (
              <span key={t} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground shadow-sm">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-10">
        <AssessmentForm />
      </div>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Application Criticality Assessment Tool · ISO 22301 &amp; ISO/IEC 27001
      </footer>
    </div>
  )
}
