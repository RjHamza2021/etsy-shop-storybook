import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { BuilderStepDetails } from "@/components/builder/BuilderStepDetails";
import { BuilderStepSummary } from "@/components/builder/BuilderStepSummary";
import { BuilderStepUpload } from "@/components/builder/BuilderStepUpload";
import { PRODUCTS } from "@/content/products";
import {
  BOOK_SPECS,
  FORMAT_OPTIONS,
  PHOTO_UPLOAD_RULES,
  TIMING_RULES,
  formatUsd,
  getAllowedPagesForFormat,
  type FormatId,
  type PageCount,
} from "@/content/rules";
import {
  getTotalPriceForSelection,
  getUnitPriceForSelection,
  validateStepDetails,
  type UploadedPhoto,
} from "@/lib/builder-validation";
import { useCart } from "@/lib/cart-context";

const STEP_LABELS = [
  "Theme",
  "Format & Pages",
  "Upload Photos",
  "Cover & Notes",
  "Review",
] as const;

type StepNumber = 1 | 2 | 3 | 4 | 5;

export const Route = createFileRoute("/create")({
  validateSearch: (search: Record<string, unknown>): { theme?: string } => {
    if (typeof search["theme"] === "string" && search["theme"].length > 0) {
      return { theme: search["theme"] };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Create Your Book — Crafty Aura" },
      {
        name: "description",
        content: "Build your personalised digital or printed coloring book step by step.",
      },
      { property: "og:title", content: "Create Your Book — Crafty Aura" },
      {
        property: "og:description",
        content: "Build your personalised digital or printed coloring book step by step.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreateBookPage,
});

function CreateBookPage() {
  const { theme } = Route.useSearch();
  const { addItem } = useCart();

  const initialSlug = useMemo(() => {
    if (theme && PRODUCTS.some((p) => p.slug === theme)) {
      return theme;
    }
    return PRODUCTS[0]?.slug ?? "birthday";
  }, [theme]);

  const [step, setStep] = useState<StepNumber>(1);
  const [selectedSlug, setSelectedSlug] = useState<string>(initialSlug);
  const [formatId, setFormatId] = useState<FormatId>("digital");
  const [pages, setPages] = useState<PageCount>(12);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [coverTitle, setCoverTitle] = useState("");
  const [coverMessage, setCoverMessage] = useState("");
  const [pageNotes, setPageNotes] = useState("");
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const photosRef = useRef<UploadedPhoto[]>([]);
  photosRef.current = photos;

  useEffect(() => {
    return () => {
      for (const photo of photosRef.current) {
        URL.revokeObjectURL(photo.previewUrl);
      }
    };
  }, []);

  useEffect(() => {
    if (theme && PRODUCTS.some((p) => p.slug === theme)) {
      setSelectedSlug(theme);
    }
  }, [theme]);

  const selectedProduct =
    PRODUCTS.find((p) => p.slug === selectedSlug) ?? PRODUCTS[0]!;
  const isSinglePage = Boolean(selectedProduct.isSinglePage);
  const maxPhotos = isSinglePage ? 1 : PHOTO_UPLOAD_RULES.maxPhotos;
  const allowedPages = getAllowedPagesForFormat(formatId);
  const activeFormat =
    FORMAT_OPTIONS.find((item) => item.id === (isSinglePage ? "digital" : formatId)) ??
    FORMAT_OPTIONS[0]!;

  const unitPriceUsd = getUnitPriceForSelection(isSinglePage, formatId, pages);
  const totalPriceUsd = getTotalPriceForSelection(isSinglePage, formatId, pages, quantity);

  function handleSelectTheme(slug: string) {
    setSelectedSlug(slug);
    const nextProduct = PRODUCTS.find((p) => p.slug === slug);
    if (nextProduct?.isSinglePage && photos.length > 1) {
      const kept = photos.slice(0, 1);
      for (const extra of photos.slice(1)) {
        URL.revokeObjectURL(extra.previewUrl);
      }
      setPhotos(kept);
    }
  }

  function handleSelectFormat(nextFormat: FormatId) {
    setFormatId(nextFormat);
    const nextAllowed = getAllowedPagesForFormat(nextFormat);
    if (!nextAllowed.includes(pages) && nextAllowed[0]) {
      setPages(nextAllowed[0]);
    }
  }

  function handleAddPhotos(acceptedFiles: File[], errors: string[]) {
    setUploadErrors(errors);
    if (acceptedFiles.length === 0) return;
    const nextPhotos: UploadedPhoto[] = acceptedFiles.map((file) => ({
      id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      sizeBytes: file.size,
      previewUrl: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...nextPhotos]);
  }

  function handleRemovePhoto(id: string) {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
    setUploadErrors([]);
  }

  function handleNextStep() {
    if (step === 3 && photos.length === 0) {
      setUploadErrors(["Please upload at least 1 photo to continue."]);
      return;
    }
    if (step === 4) {
      const error = validateStepDetails({ coverTitle, coverMessage, consentConfirmed });
      if (error) {
        setDetailsError(error);
        return;
      }
      setDetailsError(null);
    }
    if (step < 5) {
      setStep((prev) => (prev + 1) as StepNumber);
    }
  }

  function handleAddToCart() {
    addItem({
      productSlug: selectedProduct.slug,
      productName: selectedProduct.name,
      formatId: isSinglePage ? "digital" : formatId,
      pages: isSinglePage ? 1 : pages,
      quantity,
      unitPriceUsd,
      coverTitle: coverTitle.trim(),
      coverMessage: coverMessage.trim(),
      pageNotes: pageNotes.trim(),
      photoCount: photos.length,
    });
  }

  return (
    <section className="bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Create Your Book
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {BOOK_SPECS.sizeLabel} · {BOOK_SPECS.resolutionLabel} · Proof ready in{" "}
              {TIMING_RULES.proofWindow}
            </p>
          </div>
          <div className="rounded-2xl border-2 border-foreground bg-surface-cream px-4 py-2.5 text-left sm:text-right">
            <p className="text-xs font-semibold text-muted-foreground">Live price (placeholder)</p>
            <p className="font-display text-xl font-bold text-foreground">
              {formatUsd(step === 5 ? totalPriceUsd : unitPriceUsd)}
            </p>
          </div>
        </div>

        {/* Stepper */}
        <nav aria-label="Builder steps" className="mt-6">
          <ol className="grid grid-cols-5 gap-2">
            {STEP_LABELS.map((label, idx) => {
              const stepNum = (idx + 1) as StepNumber;
              const isCurrent = step === stepNum;
              const isCompleted = step > stepNum;
              return (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => {
                      if (stepNum < step) setStep(stepNum);
                    }}
                    disabled={stepNum > step}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`flex w-full flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-colors ${
                      isCurrent
                        ? "border-foreground bg-primary text-primary-foreground"
                        : isCompleted
                          ? "border-border bg-surface-cream text-foreground hover:border-foreground"
                          : "border-border bg-card text-muted-foreground opacity-70"
                    }`}
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs font-bold">
                      {isCompleted ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : stepNum}
                    </span>
                    <span className="hidden text-xs font-semibold sm:inline">{label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Active Step Body */}
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Step 1: Choose a theme or occasion
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  We offer personalised coloring books for both kids and adults.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PRODUCTS.map((product) => {
                  const isSelected = product.slug === selectedProduct.slug;
                  return (
                    <button
                      key={product.slug}
                      type="button"
                      onClick={() => handleSelectTheme(product.slug)}
                      aria-pressed={isSelected}
                      className={`flex flex-col justify-between rounded-2xl border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                        isSelected
                          ? "border-foreground bg-surface-cream"
                          : "border-border bg-background hover:border-foreground/50"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">
                          {product.audience}
                        </p>
                        <p className="mt-1 font-display text-base font-semibold text-foreground">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {product.shortDescription}
                        </p>
                      </div>
                      <p className="mt-3 text-xs font-bold text-foreground">
                        From {formatUsd(product.startingPriceUsd)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Step 2: Choose format &amp; pages
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {isSinglePage
                    ? "Single Coloring Page is delivered as a print-ready US Letter (8.5 × 11 in) 300 DPI digital PDF."
                    : "Pick digital PDF or printed binding, then select your page count."}
                </p>
              </div>

              {isSinglePage ? (
                <div className="rounded-2xl border-2 border-foreground bg-surface-cream p-5">
                  <p className="font-display text-lg font-semibold text-foreground">
                    Single Coloring Page — Digital File (1 page)
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {BOOK_SPECS.sizeLabel} · {BOOK_SPECS.resolutionLabel} ·{" "}
                    {formatUsd(unitPriceUsd)} (placeholder price)
                  </p>
                </div>
              ) : (
                <>
                  <fieldset className="space-y-3">
                    <legend className="text-sm font-semibold text-foreground">Format</legend>
                    <div className="grid gap-3 md:grid-cols-3">
                      {FORMAT_OPTIONS.map((option) => {
                        const isSelected = option.id === formatId;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectFormat(option.id)}
                            aria-pressed={isSelected}
                            className={`rounded-2xl border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                              isSelected
                                ? "border-foreground bg-surface-cream"
                                : "border-border bg-background hover:border-foreground/50"
                            }`}
                          >
                            <p className="font-display text-base font-semibold text-foreground">
                              {option.label}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {option.description}
                            </p>
                            <p className="mt-3 text-xs font-bold text-foreground">
                              {option.addOnUsd === 0
                                ? "Base price"
                                : `+${formatUsd(option.addOnUsd)}`}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset className="space-y-3">
                    <legend className="text-sm font-semibold text-foreground">
                      Number of pages
                    </legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {allowedPages.map((count) => {
                        const isSelected = count === pages;
                        const price = getUnitPriceForSelection(false, formatId, count);
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setPages(count)}
                            aria-pressed={isSelected}
                            className={`rounded-2xl border-2 px-4 py-3 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                              isSelected
                                ? "border-foreground bg-primary text-primary-foreground"
                                : "border-border bg-background text-foreground hover:border-foreground/50"
                            }`}
                          >
                            <p className="font-display text-lg font-bold">{count} pages</p>
                            <p className="mt-0.5 text-xs font-semibold">{formatUsd(price)}</p>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </>
              )}
            </div>
          )}

          {step === 3 && (
            <BuilderStepUpload
              photos={photos}
              maxPhotos={maxPhotos}
              errors={uploadErrors}
              onAddPhotos={handleAddPhotos}
              onRemovePhoto={handleRemovePhoto}
            />
          )}

          {step === 4 && (
            <BuilderStepDetails
              coverTitle={coverTitle}
              coverMessage={coverMessage}
              pageNotes={pageNotes}
              consentConfirmed={consentConfirmed}
              error={detailsError}
              onCoverTitleChange={setCoverTitle}
              onCoverMessageChange={setCoverMessage}
              onPageNotesChange={setPageNotes}
              onConsentChange={(checked) => {
                setConsentConfirmed(checked);
                if (checked) setDetailsError(null);
              }}
            />
          )}

          {step === 5 && (
            <BuilderStepSummary
              productName={selectedProduct.name}
              formatLabel={activeFormat.label}
              pages={isSinglePage ? 1 : pages}
              photos={photos}
              coverTitle={coverTitle}
              coverMessage={coverMessage}
              pageNotes={pageNotes}
              quantity={quantity}
              unitPriceUsd={unitPriceUsd}
              totalPriceUsd={totalPriceUsd}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
            />
          )}

          {/* Step Controls */}
          <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
            <button
              type="button"
              onClick={() => setStep((prev) => Math.max(1, prev - 1) as StepNumber)}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>

            {step < 5 && (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-primary px-6 py-2.5 font-display text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Required visible notes */}
        <div className="mt-6 rounded-2xl border border-border bg-surface-cream p-5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          <p className="font-semibold text-foreground">Important notes before ordering:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Line drawings are simplified by nature and may not capture every facial detail. For
              personal use only.
            </li>
            <li>No licensed characters (Disney, Marvel, etc.).</li>
            <li>
              {TIMING_RULES.deliveryNotice}. Printed books dispatch from the{" "}
              {TIMING_RULES.dispatchOrigin}.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}