import { useEffect, useRef, useState } from "react";
import { Check, Loader2, RotateCcw } from "lucide-react";

import sampleAfter from "@/assets/sample-after.png";
import sampleBefore from "@/assets/sample-before.png";
import { Progress } from "@/components/ui/progress";
import { AI_DEMO_DURATION_MS, JOURNEY_STAGES, TEAM_CHECKLIST } from "@/content/demo";
import { BOOK_SPECS, TIMING_RULES } from "@/content/rules";

/**
 * Demo-only walkthrough of the full order journey.
 * Everything is simulated in the browser; no photos leave the page.
 */
export function OrderJourneyDemo() {
  const [stageIndex, setStageIndex] = useState(0);
  const [aiProgress, setAiProgress] = useState(0);
  const [approved, setApproved] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stage = JOURNEY_STAGES[stageIndex] ?? JOURNEY_STAGES[0]!;
  const aiDone = aiProgress >= 100;
  const isLast = stageIndex === JOURNEY_STAGES.length - 1;
  const canGoNext =
    !isLast && !(stage.id === "ai" && !aiDone) && !(stage.id === "approve" && !approved);

  useEffect(() => {
    if (timer.current) clearInterval(timer.current);
    if (stage.id !== "ai" || aiProgress >= 100) return;
    const started = Date.now() - (aiProgress / 100) * AI_DEMO_DURATION_MS;
    timer.current = setInterval(() => {
      const next = Math.min(100, ((Date.now() - started) / AI_DEMO_DURATION_MS) * 100);
      setAiProgress(next);
      if (next >= 100 && timer.current) clearInterval(timer.current);
    }, 80);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [stage.id, aiProgress >= 100]); // eslint-disable-line react-hooks/exhaustive-deps

  const restart = () => {
    setStageIndex(0);
    setAiProgress(0);
    setApproved(false);
  };

  return (
    <section aria-labelledby="journey-heading" className="bg-surface-cream py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Interactive demo
          </p>
          <h2
            id="journey-heading"
            className="mt-1 font-display text-3xl font-bold text-foreground sm:text-4xl"
          >
            See how your book is made
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Click through the journey from photo to finished book. This is a simulation; no photos
            are uploaded.
          </p>
        </div>

        <ol className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Order steps">
          {JOURNEY_STAGES.map((item, index) => {
            const done = index < stageIndex;
            const current = index === stageIndex;
            return (
              <li key={item.id}>
                <span
                  aria-current={current ? "step" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold sm:text-sm ${
                    current
                      ? "border-2 border-foreground bg-primary text-primary-foreground"
                      : done
                        ? "border-border bg-card text-foreground"
                        : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
                  <span>{item.label}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mx-auto mt-8 max-w-4xl rounded-3xl border-2 border-foreground bg-card p-5 sm:p-8">
          <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
            {stage.title}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{stage.description}</p>

          <div className="mt-6 min-h-[18rem]" aria-live="polite">
            {stage.id === "upload" && (
              <div className="grid items-center gap-5 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-2xl border border-border">
                  <img
                    src={sampleBefore}
                    alt="Sample photo of a smiling child with a golden retriever puppy"
                    className="aspect-[4/5] max-h-72 w-full object-cover"
                  />
                </figure>
                <ul className="space-y-2 text-sm text-foreground">
                  <li>1 of 10 photos added</li>
                  <li>Cover: “Happy 4th Birthday, Lisa!”</li>
                  <li>Consent to use these photos confirmed</li>
                </ul>
              </div>
            )}

            {stage.id === "ai" && (
              <div className="grid items-center gap-5 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-2xl border border-border">
                  <img
                    src={sampleBefore}
                    alt="Original sample photo"
                    className="aspect-[4/5] max-h-72 w-full object-cover"
                  />
                </figure>
                <div>
                  {aiDone ? (
                    <figure className="overflow-hidden rounded-2xl border-2 border-foreground">
                      <img
                        src={sampleAfter}
                        alt="Generated black-and-white coloring page of the child and puppy"
                        className="aspect-[4/5] max-h-72 w-full object-cover"
                      />
                    </figure>
                  ) : (
                    <div className="flex aspect-[4/5] max-h-72 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-surface-cream px-6">
                      <Loader2
                        className="h-6 w-6 animate-spin text-foreground"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-semibold text-foreground">
                        Creating your coloring page…
                      </p>
                      <Progress
                        value={aiProgress}
                        className="w-full"
                        aria-label="AI creation progress"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {stage.id === "check" && (
              <ul className="mx-auto max-w-md space-y-3">
                {TEAM_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-foreground bg-primary text-primary-foreground">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {stage.id === "approve" && (
              <div className="grid items-center gap-5 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-2xl border-2 border-foreground">
                  <img
                    src={sampleAfter}
                    alt="Proof page for approval"
                    className="aspect-[4/5] max-h-72 w-full object-cover"
                  />
                </figure>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Proof ready within {TIMING_RULES.proofWindow}.
                  </p>
                  {approved ? (
                    <p className="inline-flex items-center gap-2 font-display font-semibold text-foreground">
                      <Check className="h-4 w-4" aria-hidden="true" /> Proof approved
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setApproved(true)}
                        className="rounded-full border-2 border-foreground bg-primary px-5 py-2.5 font-display text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        Approve proof
                      </button>
                      <button
                        type="button"
                        disabled
                        className="rounded-full border border-border px-5 py-2.5 font-display text-sm font-semibold text-muted-foreground"
                      >
                        Request a change
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {stage.id === "print" && (
              <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface-cream p-5">
                  <h4 className="font-display font-semibold text-foreground">Digital PDF</h4>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Final {BOOK_SPECS.resolutionLabel} PDF sent to you after approval.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-surface-cream p-5">
                  <h4 className="font-display font-semibold text-foreground">Printed book</h4>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Printed on {BOOK_SPECS.sizeLabel} and delivered in about{" "}
                    {TIMING_RULES.printedDeliveryWindow}.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Restart
            </button>
            {!isLast && (
              <button
                type="button"
                disabled={!canGoNext}
                onClick={() => setStageIndex((i) => i + 1)}
                className="rounded-full border-2 border-foreground bg-primary px-6 py-2.5 font-display text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Next step
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
