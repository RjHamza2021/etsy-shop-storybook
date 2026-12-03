import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Loader2, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { BookCover } from "@/components/create/BookCover";
import { Progress } from "@/components/ui/progress";
import { buildPagePlan } from "@/content/occasion-prompts";
import { TIMING_RULES } from "@/content/rules";
import { photoToLineArt } from "@/lib/line-art";
import type { UploadedPhoto } from "@/lib/builder-validation";

const GENERATION_MS = 3000;

interface PreviewStepProps {
  occasionSlug: string;
  occasionName: string;
  photos: readonly UploadedPhoto[];
  pageCount: number;
  coverTitle: string;
  coverMessage: string;
  pageNotes: string;
  onBack: () => void;
  onContinue: () => void;
}

export function PreviewStep({
  occasionSlug,
  occasionName,
  photos,
  pageCount,
  coverTitle,
  coverMessage,
  pageNotes,
  onBack,
  onContinue,
}: PreviewStepProps) {
  const [art, setArt] = useState<Record<string, string>>({});
  const [variants, setVariants] = useState<Record<number, number>>({});
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [busyPage, setBusyPage] = useState<number | null>(null);
  const [viewIndex, setViewIndex] = useState(0); // 0 = cover, 1..N pages, N+1 back cover
  const artRef = useRef(art);
  artRef.current = art;

  const plan = useMemo(
    () => buildPagePlan(occasionSlug, pageCount, photos.length, pageNotes),
    [occasionSlug, pageCount, photos.length, pageNotes],
  );
  const title = coverTitle.trim() || `${occasionName} Coloring Book`;
  const lastView = pageCount + 1;

  // Simulated AI generation: runs the line-art effect on every photo while a timer fills the bar.
  useEffect(() => {
    let cancelled = false;
    const started = Date.now();
    const tick = setInterval(() => {
      setProgress(Math.min(95, ((Date.now() - started) / GENERATION_MS) * 100));
    }, 80);

    Promise.all(
      photos.map(
        async (photo) => [`${photo.id}:0`, await photoToLineArt(photo.previewUrl, 0)] as const,
      ),
    )
      .then(async (entries) => {
        const wait = Math.max(0, GENERATION_MS - (Date.now() - started));
        await new Promise((resolve) => setTimeout(resolve, wait));
        if (cancelled) return;
        setArt(Object.fromEntries(entries));
        setProgress(100);
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setProgress(100);
          setReady(true);
        }
      });

    return () => {
      cancelled = true;
      clearInterval(tick);
    };
  }, [photos]);

  async function regeneratePage(pageIndex: number) {
    const plan0 = plan[pageIndex];
    const photo = plan0 ? photos[plan0.photoIndex] : undefined;
    if (!photo) return;
    const next = ((variants[pageIndex] ?? 0) + 1) % 3;
    const key = `${photo.id}:${next}`;
    setBusyPage(pageIndex);
    if (!artRef.current[key]) {
      const result = await photoToLineArt(photo.previewUrl, next);
      setArt((prev) => ({ ...prev, [key]: result }));
    } else {
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
    setVariants((prev) => ({ ...prev, [pageIndex]: next }));
    setBusyPage(null);
  }

  if (!ready) {
    return (
      <div className="flex min-h-[22rem] flex-col items-center justify-center gap-5 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-foreground" aria-hidden="true" />
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Creating your {occasionName.toLowerCase()} pages…
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Our AI is turning your photos into line art. This demo takes a few seconds.
          </p>
        </div>
        <Progress value={progress} className="w-full max-w-sm" aria-label="Creation progress" />
      </div>
    );
  }

  const pageIdx = viewIndex - 1;
  const current = viewIndex >= 1 && viewIndex <= pageCount ? plan[pageIdx] : undefined;
  const currentPhoto = current ? photos[current.photoIndex] : undefined;
  const currentArt =
    current && currentPhoto ? art[`${currentPhoto.id}:${variants[pageIdx] ?? 0}`] : undefined;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Preview your coloring book
        </h2>
        <p className="mx-auto mt-1.5 max-w-xl text-sm text-muted-foreground">
          Browse the pages of your book. Each page uses a scene from the {occasionName} theme.
        </p>
      </div>

      <div className="mx-auto w-full max-w-sm">
        <div className="relative aspect-[8.5/11] overflow-hidden rounded-2xl border-2 border-foreground bg-card shadow-sm">
          {viewIndex === 0 && (
            <BookCover photoUrl={photos[0]?.previewUrl} title={title} message={coverMessage} />
          )}
          {current && (
            <>
              {currentArt ? (
                <img
                  src={currentArt}
                  alt={`Page ${current.pageNumber}: ${current.scene}`}
                  className="h-full w-full object-contain"
                />
              ) : null}
              {busyPage === pageIdx && (
                <div className="absolute inset-0 flex items-center justify-center bg-card/80">
                  <Loader2 className="h-7 w-7 animate-spin text-foreground" aria-hidden="true" />
                </div>
              )}
            </>
          )}
          {viewIndex === lastView && (
            <div className="flex h-full items-center justify-center bg-surface-cream p-6 text-center">
              <p className="font-display text-lg font-semibold text-foreground">Crafty Aura</p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setViewIndex((i) => Math.max(0, i - 1))}
            disabled={viewIndex === 0}
            aria-label="Previous page"
            className="rounded-full border border-border bg-card p-2 text-foreground disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="min-w-28 text-center text-sm font-semibold text-foreground">
            {viewIndex === 0
              ? "Front cover"
              : viewIndex === lastView
                ? "Back cover"
                : `Page ${viewIndex} of ${pageCount}`}
          </p>
          <button
            type="button"
            onClick={() => setViewIndex((i) => Math.min(lastView, i + 1))}
            disabled={viewIndex === lastView}
            aria-label="Next page"
            className="rounded-full border border-border bg-card p-2 text-foreground disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {current && (
          <div className="mt-4 space-y-3 rounded-2xl border border-border bg-surface-cream p-4 text-sm">
            <p className="font-semibold text-foreground">Scene: {current.scene}</p>
            <button
              type="button"
              onClick={() => void regeneratePage(pageIdx)}
              disabled={busyPage !== null}
              className="inline-flex items-center gap-1.5 rounded-full border border-foreground bg-card px-4 py-1.5 font-display text-xs font-semibold text-foreground disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> Regenerate this page
            </button>
            <details className="text-xs text-muted-foreground">
              <summary className="cursor-pointer font-semibold text-foreground">
                AI prompt used for this page
              </summary>
              <p className="mt-2 leading-relaxed">{current.prompt}</p>
            </details>
          </div>
        )}
      </div>

      <ul
        className="mx-auto flex max-w-3xl gap-2 overflow-x-auto pb-2"
        aria-label="Page thumbnails"
      >
        {Array.from({ length: pageCount + 2 }, (_, index) => (
          <li key={index} className="shrink-0">
            <button
              type="button"
              onClick={() => setViewIndex(index)}
              aria-label={
                index === 0
                  ? "Go to front cover"
                  : index === lastView
                    ? "Go to back cover"
                    : `Go to page ${index}`
              }
              aria-current={viewIndex === index ? "true" : undefined}
              className={`flex h-14 w-11 items-center justify-center rounded-md border-2 bg-card text-[10px] font-semibold ${
                viewIndex === index ? "border-foreground" : "border-border text-muted-foreground"
              }`}
            >
              {index === 0 ? "Cover" : index === lastView ? "Back" : index}
            </button>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl border border-border bg-surface-cream p-5 text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">This is a demo preview.</p>
        <p className="mt-1 leading-relaxed">
          It uses a simple line-art effect on your own photos to show the flow. In the live version,
          each page is created by AI from the prompt shown above and checked by our team. You
          receive a design proof within {TIMING_RULES.proofWindow} and approve it before anything is
          finalised.
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Edit details
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-primary px-6 py-2.5 font-display text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Continue to checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
