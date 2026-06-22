import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Brain,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PeopleIQ — AI HR Intelligence Suite" },
      {
        name: "description",
        content:
          "PeopleIQ is an AI-powered HR intelligence suite. Classify employee performance and predict student grades in seconds.",
      },
      { property: "og:title", content: "PeopleIQ — AI HR Intelligence Suite" },
      {
        property: "og:description",
        content:
          "Classify employee performance and predict student grades with AI.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div
          className="absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, hsl(var(--foreground)/0.15) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI-powered HR intelligence
            </div>
            <h1 className="text-balance text-4xl font-black tracking-tight sm:text-6xl">
              Make smarter people decisions with{" "}
              <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
                PeopleIQ
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
              A modern HR command center that classifies employee performance
              and predicts student grades in seconds — backed by machine
              learning models tuned for real-world signal.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/employee">
                  <Users className="mr-1" />
                  Employee Performance
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
              >
                <Link to="/student">
                  <GraduationCap className="mr-1" />
                  Student Grade Prediction
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" /> Privacy-first
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-primary" /> Instant predictions
              </span>
              <span className="flex items-center gap-1.5">
                <Brain className="h-4 w-4 text-primary" /> ML-backed scoring
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">Pick a module</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Two specialized tools, one unified HR cockpit.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            to="/employee"
            className="group relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-card to-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl"
          >
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Employee Performance</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              HR-grade classifier evaluating productivity, quality, engagement
              and collaboration across 13 weighted signals.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {[
                "Tasks, hours & deadline adherence",
                "Client satisfaction & quality",
                "Engagement, peer & initiative",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Open module
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link
            to="/student"
            className="group relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/5 via-card to-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl"
          >
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-foreground text-background shadow-lg">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Student Grade Predictor</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Predict final grades from academic and lifestyle factors —
              attendance, study hours, sleep, scores and family context.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {[
                "Midterm, finals, quizzes & projects",
                "Attendance & participation",
                "Lifestyle & background factors",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">
              Open module
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid gap-4 rounded-2xl border bg-card p-6 sm:grid-cols-3 sm:p-8">
          {[
            { icon: Brain, label: "ML models", value: "2" },
            { icon: BarChart3, label: "Input signals", value: "29+" },
            { icon: Zap, label: "Avg. response", value: "<2s" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-muted-foreground">
          PeopleIQ · Powered by Hugging Face Spaces
        </div>
      </footer>
    </div>
  );
}
