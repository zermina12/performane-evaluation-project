import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Client } from "@gradio/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, GraduationCap, Sparkles } from "lucide-react";
import { SiteNav } from "@/components/site-nav";

export const Route = createFileRoute("/student")({
  head: () => ({
    meta: [
      { title: "Student Grade Predictor" },
      {
        name: "description",
        content:
          "Predict student grades instantly using an AI model. Enter academic and lifestyle factors to get a smart prediction.",
      },
      { property: "og:title", content: "Student Grade Predictor" },
      {
        property: "og:description",
        content: "AI-powered student grade prediction tool.",
      },
    ],
  }),
  component: Index,
});

type FormState = {
  age: number;
  gender: string;
  department: string;
  attendance: number;
  studyHours: number;
  projectsScore: number;
  extracurricular: string;
  internet: string;
  parentEducation: string;
  familyIncome: string;
  midterm: number;
  final: number;
  assignments: number;
  quizzes: number;
  participation: number;
  sleepHours: number;
};

const initialState: FormState = {
  age: 20,
  gender: "Male",
  department: "CS",
  attendance: 85,
  studyHours: 15,
  projectsScore: 75,
  extracurricular: "Yes",
  internet: "Yes",
  parentEducation: "Bachelor's",
  familyIncome: "Medium",
  midterm: 70,
  final: 75,
  assignments: 80,
  quizzes: 78,
  participation: 70,
  sleepHours: 7,
};

function SliderField({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  unit = "",
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  unit?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">{label}</Label>
        <span className="text-sm font-semibold text-primary tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={1}
        onValueChange={(v) => onChange(v[0])}
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <Input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function Index() {
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handlePredict() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const client = await Client.connect(
        "blackoeoiekeikkkeke/student-grade-predictor",
      );
      const response = await client.predict("/predict_grade", {
        age: form.age,
        gender: form.gender,
        department: form.department,
        attendance: form.attendance,
        study_hours: form.studyHours,
        projects: form.projectsScore,
        extracurricular: form.extracurricular,
        internet: form.internet,
        parent_edu: form.parentEducation,
        family_inc: form.familyIncome,
        midterm: form.midterm,
        final: form.final,
        assignments: form.assignments,
        quizzes: form.quizzes,
        participation: form.participation,
        sleep: form.sleepHours,
      });
      const data = response.data as unknown;
      const text = Array.isArray(data)
        ? String(data[0])
        : typeof data === "string"
          ? data
          : JSON.stringify(data);
      setResult(text);
    } catch (e) {
      console.error(e);
      setError(
        e instanceof Error
          ? e.message
          : "Failed to reach the prediction service. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <SiteNav />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
        <header className="mb-10 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
            <GraduationCap className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            Student Grade Predictor
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Enter the student's profile and academic scores to predict their
            final grade using an AI model.
          </p>
        </header>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Student Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <NumberField
                label="Age"
                value={form.age}
                onChange={(v) => update("age", v)}
                min={10}
                max={100}
              />
              <SelectField
                label="Gender"
                value={form.gender}
                onChange={(v) => update("gender", v)}
                options={["Male", "Female"]}
              />
              <SelectField
                label="Department"
                value={form.department}
                onChange={(v) => update("department", v)}
                options={["CS", "Engineering", "Mathematics"]}
              />
              <NumberField
                label="Study Hours per Week"
                value={form.studyHours}
                onChange={(v) => update("studyHours", v)}
                min={0}
                max={100}
              />
              <NumberField
                label="Sleep Hours per Night"
                value={form.sleepHours}
                onChange={(v) => update("sleepHours", v)}
                min={0}
                max={24}
              />
              <SelectField
                label="Extracurricular Activities"
                value={form.extracurricular}
                onChange={(v) => update("extracurricular", v)}
                options={["Yes", "No"]}
              />
              <SelectField
                label="Internet Access"
                value={form.internet}
                onChange={(v) => update("internet", v)}
                options={["Yes", "No"]}
              />
              <SelectField
                label="Parent Education Level"
                value={form.parentEducation}
                onChange={(v) => update("parentEducation", v)}
                options={[
                  "High School",
                  "Some College",
                  "Bachelor's",
                  "Master's",
                ]}
              />
              <SelectField
                label="Family Income Level"
                value={form.familyIncome}
                onChange={(v) => update("familyIncome", v)}
                options={["Low", "Medium", "High"]}
              />
            </section>

            <section className="space-y-5 rounded-lg border bg-muted/30 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Performance Metrics
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <SliderField
                  label="Attendance"
                  value={form.attendance}
                  onChange={(v) => update("attendance", v)}
                  unit="%"
                />
                <SliderField
                  label="Projects Score"
                  value={form.projectsScore}
                  onChange={(v) => update("projectsScore", v)}
                />
                <SliderField
                  label="Midterm Score"
                  value={form.midterm}
                  onChange={(v) => update("midterm", v)}
                />
                <SliderField
                  label="Final Score"
                  value={form.final}
                  onChange={(v) => update("final", v)}
                />
                <SliderField
                  label="Assignments Avg"
                  value={form.assignments}
                  onChange={(v) => update("assignments", v)}
                />
                <SliderField
                  label="Quizzes Avg"
                  value={form.quizzes}
                  onChange={(v) => update("quizzes", v)}
                />
                <SliderField
                  label="Participation Score"
                  value={form.participation}
                  onChange={(v) => update("participation", v)}
                />
              </div>
            </section>

            <Button
              onClick={handlePredict}
              disabled={loading}
              size="lg"
              className="w-full text-base font-semibold"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Predicting...
                </>
              ) : (
                "Predict Grade"
              )}
            </Button>
          </CardContent>
        </Card>

        {(loading || result || error) && (
          <Card className="mt-8 border-2 border-primary/30 shadow-2xl">
            <CardContent className="p-8 text-center sm:p-12">
              {loading && (
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="text-lg font-medium text-muted-foreground">
                    Contacting AI model...
                  </p>
                </div>
              )}
              {!loading && error && (
                <div>
                  <p className="text-sm uppercase tracking-wide text-destructive">
                    Error
                  </p>
                  <p className="mt-2 text-lg font-semibold">{error}</p>
                </div>
              )}
              {!loading && result && (() => {
                const g = result.trim().toUpperCase();
                const tier = g.startsWith("A")
                  ? { msg: "Outstanding performance", tone: "text-emerald-500" }
                  : g.startsWith("B")
                    ? { msg: "Strong performance", tone: "text-sky-500" }
                    : g.startsWith("C")
                      ? { msg: "Average — room to grow", tone: "text-amber-500" }
                      : g.startsWith("D")
                        ? { msg: "Below average — needs support", tone: "text-orange-500" }
                        : g.startsWith("F")
                          ? { msg: "At risk — intervention recommended", tone: "text-destructive" }
                          : { msg: "Prediction complete", tone: "text-primary" };
                return (
                  <div className="space-y-4">
                    <p className="text-sm uppercase tracking-widest text-muted-foreground">
                      Predicted Grade
                    </p>
                    <div className={`mx-auto grid h-32 w-32 place-items-center rounded-full border-4 border-current ${tier.tone} sm:h-40 sm:w-40`}>
                      <span className="text-6xl font-black sm:text-7xl">{result}</span>
                    </div>
                    <p className={`text-lg font-semibold ${tier.tone}`}>{tier.msg}</p>
                  </div>
                );
              })()}
            </CardContent>
          </Card>
        )}

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Powered by Hugging Face Spaces
        </p>
      </div>
    </div>
  );
}
