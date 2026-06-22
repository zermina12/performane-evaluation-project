import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Client } from "@gradio/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Users, Sparkles, TrendingUp } from "lucide-react";
import { SiteNav } from "@/components/site-nav";

export const Route = createFileRoute("/employee")({
  head: () => ({
    meta: [
      { title: "Employee Performance Classifier — HR Dashboard" },
      {
        name: "description",
        content:
          "HR-focused tool to classify employee performance using an AI model. Enter productivity, engagement and collaboration metrics for instant insights.",
      },
      { property: "og:title", content: "Employee Performance Classifier" },
      {
        property: "og:description",
        content: "AI-powered HR tool to classify employee performance.",
      },
    ],
  }),
  component: EmployeePage,
});

type FormState = {
  tasks: number;
  quality: number;
  client_sat: number;
  hours: number;
  deadlines: number;
  meetings: number;
  collab: number;
  punctuality: number;
  training: number;
  engagement: number;
  peer: number;
  initiative: number;
  followup: number;
};

const initialState: FormState = {
  tasks: 20,
  quality: 7,
  client_sat: 80,
  hours: 40,
  deadlines: 8,
  meetings: 10,
  collab: 7,
  punctuality: 8,
  training: 5,
  engagement: 7,
  peer: 7,
  initiative: 7,
  followup: 7,
};

function SliderField({
  label,
  value,
  onChange,
  min = 1,
  max = 10,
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
      <Slider value={[value]} min={min} max={max} step={1} onValueChange={(v) => onChange(v[0])} />
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <Input
        type="number"
        value={value}
        min={min}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

type Confidence = { label: string | number | null; confidence: number | null };
type PredictionResult = {
  label: string | number | null;
  confidences?: Confidence[] | null;
};

function EmployeePage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handlePredict() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const client = await Client.connect(
        "blackoeoiekeikkkeke/employee-performance-classifier",
      );
      const response = await client.predict("/predict", { ...form });
      const data = response.data as unknown;
      const payload = Array.isArray(data) ? data[0] : data;
      setResult(payload as PredictionResult);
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
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <header className="mb-10 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
            <Users className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            Employee Performance Classifier
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            HR dashboard powered by AI. Enter productivity, engagement and collaboration metrics to
            classify employee performance.
          </p>
        </header>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Employee Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <section className="space-y-5 rounded-lg border bg-muted/30 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Productivity
              </h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <NumberField
                  label="Tasks Completed"
                  value={form.tasks}
                  onChange={(v) => update("tasks", v)}
                />
                <NumberField
                  label="Hours Worked"
                  value={form.hours}
                  onChange={(v) => update("hours", v)}
                />
                <NumberField
                  label="Meetings Attended"
                  value={form.meetings}
                  onChange={(v) => update("meetings", v)}
                />
                <NumberField
                  label="Training Hours"
                  value={form.training}
                  onChange={(v) => update("training", v)}
                />
              </div>
            </section>

            <section className="space-y-5 rounded-lg border bg-muted/30 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Quality & Client
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <SliderField
                  label="Task Quality"
                  value={form.quality}
                  onChange={(v) => update("quality", v)}
                />
                <SliderField
                  label="Client Satisfaction"
                  value={form.client_sat}
                  onChange={(v) => update("client_sat", v)}
                  min={0}
                  max={100}
                  unit="%"
                />
                <SliderField
                  label="Deadlines Met"
                  value={form.deadlines}
                  onChange={(v) => update("deadlines", v)}
                />
                <SliderField
                  label="Punctuality"
                  value={form.punctuality}
                  onChange={(v) => update("punctuality", v)}
                />
              </div>
            </section>

            <section className="space-y-5 rounded-lg border bg-muted/30 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Behavior & Engagement
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <SliderField
                  label="Collaboration Score"
                  value={form.collab}
                  onChange={(v) => update("collab", v)}
                />
                <SliderField
                  label="Engagement"
                  value={form.engagement}
                  onChange={(v) => update("engagement", v)}
                />
                <SliderField
                  label="Peer Interaction"
                  value={form.peer}
                  onChange={(v) => update("peer", v)}
                />
                <SliderField
                  label="Initiative"
                  value={form.initiative}
                  onChange={(v) => update("initiative", v)}
                />
                <SliderField
                  label="Followup Score"
                  value={form.followup}
                  onChange={(v) => update("followup", v)}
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
                  Classifying...
                </>
              ) : (
                "Classify Performance"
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
                  <p className="text-sm uppercase tracking-wide text-destructive">Error</p>
                  <p className="mt-2 text-lg font-semibold">{error}</p>
                </div>
              )}
              {!loading && result && (
                <div className="space-y-6">
                  <div>
                    <p className="text-sm uppercase tracking-widest text-muted-foreground">
                      Performance Class
                    </p>
                    <p className="mt-4 break-words text-5xl font-black text-primary sm:text-7xl">
                      {String(result.label ?? "—")}
                    </p>
                  </div>
                  {result.confidences && result.confidences.length > 0 && (
                    <div className="mx-auto max-w-md space-y-3 text-left">
                      <p className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                        <TrendingUp className="h-4 w-4" /> Confidence breakdown
                      </p>
                      {result.confidences.map((c) => {
                        const pct = Math.round((c.confidence ?? 0) * 100);
                        return (
                          <div key={String(c.label)} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">{String(c.label)}</span>
                              <span className="tabular-nums text-muted-foreground">{pct}%</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-muted">
                              <div
                                className="h-full rounded-full bg-primary transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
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
