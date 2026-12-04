import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { CheckoutStep } from "@/components/create/CheckoutStep";
import { PreviewStep } from "@/components/create/PreviewStep";
import { UploadStep } from "@/components/create/UploadStep";
import { PRODUCTS } from "@/content/products";
import { CUSTOM_OCCASION_NAME, CUSTOM_OCCASION_SLUG } from "@/content/occasion-prompts";
import {
  BOOK_SPECS,
  FORMAT_OPTIONS,
  PHOTO_UPLOAD_RULES,
  TIMING_RULES,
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
import { deleteDraft, getDraft, newDraftId, photoToDataUrl, saveDraft } from "@/lib/drafts";

const STEP_LABELS = ["Upload", "Preview", "Checkout"] as const;

type StepNumber = 1 | 2 | 3;

export const Route = createFileRoute("/create")({
  validateSearch: (search: Record<string, unknown>): { theme?: string; draft?: string } => {
    const result: { theme?: string; draft?: string } = {};
    if (typeof search["theme"] === "string" && search["theme"].length > 0) {
      result.theme = search["theme"];
    }
    if (typeof search["draft"] === "string" && search["draft"].length > 0) {
      result.draft = search["draft"];
    }
    return result;
  },
  head: () => ({
    meta: [
      { title: "Create Your Book — Crafty Aura" },
      {
        name: "description",
        content:
          "Upload your photos, preview your pages and order a personalised digital or printed coloring book.",
      },
      { property: "og:title", content: "Create Your Book — Crafty Aura" },
      {
        property: "og:description",
        content:
          "Upload your photos, preview your pages and order a personalised digital or printed coloring book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreateBookPage,
});

function CreateBookPage() {
  const { theme, draft } = Route.useSearch();
  const { addItem } = useCart();

  const initialSlug = useMemo(() => {
    if (theme && (theme === CUSTOM_OCCASION_SLUG || PRODUCTS.some((p) => p.slug === theme))) {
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
  const [coverPhotoIds, setCoverPhotoIds] = useState<string[]>([]);
  const [coverMessage, setCoverMessage] = useState("");
  const [pageNotes, setPageNotes] = useState("");
  const [customPrompt, setCustomPrompt] = useState("");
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

  const draftIdRef = useRef<string | null>(null);
  const orderedRef = useRef(false);
  const [draftId, setDraftId] = useState<string | null>(null);
  const dataUrlCache = useRef<Map<string, string>>(new Map());

  // Restore a saved draft when the page opens with ?draft=...
  useEffect(() => {
    if (!draft) return;
    const saved = getDraft(draft);
    if (!saved) return;
    draftIdRef.current = saved.id;
    setDraftId(saved.id);
    setSelectedSlug(saved.slug);
    setFormatId(saved.formatId);
    setPages(saved.pages);
    setPhotos(
      saved.photos.map((photo) => {
        dataUrlCache.current.set(photo.id, photo.dataUrl);
        return {
          id: photo.id,
          name: photo.name,
          sizeBytes: photo.sizeBytes,
          previewUrl: photo.dataUrl,
        };
      }),
    );
    setCoverTitle(saved.coverTitle);
    setCoverPhotoIds(saved.coverPhotoIds ?? []);
    setCoverMessage(saved.coverMessage);
    setPageNotes(saved.pageNotes);
    setCustomPrompt(saved.customPrompt ?? "");
    setConsentConfirmed(saved.consentConfirmed);
    setQuantity(saved.quantity);
    setStep(saved.photos.length > 0 ? saved.step : 1);
  }, [draft]);

  // Autosave a draft (this browser only) whenever the customer has photos
  useEffect(() => {
    if (photos.length === 0 || orderedRef.current) return;
    const timer = setTimeout(() => {
      void (async () => {
        const id = draftIdRef.current ?? newDraftId();
        const saved = await Promise.all(
          photos.map(async (photo) => {
            let dataUrl = dataUrlCache.current.get(photo.id);
            if (!dataUrl) {
              dataUrl = await photoToDataUrl(photo.previewUrl);
              dataUrlCache.current.set(photo.id, dataUrl);
            }
            return { id: photo.id, name: photo.name, sizeBytes: photo.sizeBytes, dataUrl };
          }),
        );
        const ok = saveDraft({
          id,
          slug: selectedSlug,
          formatId,
          pages,
          photos: saved,
          coverTitle,
          coverMessage,
          coverPhotoIds,
          pageNotes,
          customPrompt,
          consentConfirmed,
          quantity,
          step,
          updatedAt: new Date().toISOString(),
        });
        if (ok && draftIdRef.current !== id) {
          draftIdRef.current = id;
          setDraftId(id);
        }
      })();
    }, 800);
    return () => clearTimeout(timer);
  }, [
    photos,
    selectedSlug,
    formatId,
    pages,
    coverTitle,
    coverMessage,
    coverPhotoIds,
    pageNotes,
    customPrompt,
    consentConfirmed,
    quantity,
    step,
  ]);

  useEffect(() => {
    if (theme && (theme === CUSTOM_OCCASION_SLUG || PRODUCTS.some((p) => p.slug === theme))) {
      setSelectedSlug(theme);
    }
  }, [theme]);

  const selectedProduct =
    selectedSlug === CUSTOM_OCCASION_SLUG
      ? { slug: CUSTOM_OCCASION_SLUG, name: CUSTOM_OCCASION_NAME, isSinglePage: false }
      : (PRODUCTS.find((p) => p.slug === selectedSlug) ??
        PRODUCTS[0] ?? { slug: "birthday", name: "Birthday", isSinglePage: false });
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

  function handleCreatePreview() {
    if (selectedSlug === CUSTOM_OCCASION_SLUG && !customPrompt.trim()) {
      setDetailsError("Please enter your occasion prompt before continuing.");
      return;
    }
    if (photos.length === 0) {
      setUploadErrors(["Please upload at least 1 photo to continue."]);
      return;
    }
    const error = validateStepDetails({ coverTitle, coverMessage, consentConfirmed });
    if (error) {
      setDetailsError(error);
      return;
    }
    setDetailsError(null);
    setUploadErrors([]);
    if (!coverTitle.trim()) {
      setCoverTitle(`${selectedProduct.name} Coloring Book`);
    }
    setStep(2);
    window.scrollTo({ top: 0 });
  }

  function goTo(next: StepNumber) {
    setStep(next);
    window.scrollTo({ top: 0 });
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
      pageNotes: [
        selectedSlug === CUSTOM_OCCASION_SLUG
          ? `Custom occasion prompt: ${customPrompt.trim()}`
          : "",
        pageNotes.trim(),
      ]
        .filter(Boolean)
        .join("\n"),
      photoCount: photos.length,
    });
    if (draftIdRef.current) {
      orderedRef.current = true;
      deleteDraft(draftIdRef.current);
    }
  }

  const pageCount = isSinglePage ? 1 : pages;
  const coverUrls = (() => {
    const chosen = coverPhotoIds
      .map((id) => photos.find((photo) => photo.id === id)?.previewUrl)
      .filter((url): url is string => Boolean(url));
    if (chosen.length > 0) return chosen;
    const first = photos[0]?.previewUrl;
    return first ? [first] : [];
  })();

  return (
    <section className="bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Create your coloring book
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {BOOK_SPECS.sizeLabel} · {BOOK_SPECS.resolutionLabel} · Proof ready in{" "}
            {TIMING_RULES.proofWindow}
          </p>
        </div>

        {/* 3-step progress */}
        <nav aria-label="Order steps" className="mx-auto mt-8 max-w-xl">
          <ol className="flex items-start">
            {STEP_LABELS.map((label, idx) => {
              const stepNum = (idx + 1) as StepNumber;
              const isCurrent = step === stepNum;
              const isDone = step > stepNum;
              return (
                <li key={label} className="relative flex flex-1 flex-col items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={`absolute right-1/2 top-4 h-0.5 w-full ${
                        step >= stepNum ? "bg-foreground" : "bg-border"
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    disabled={stepNum >= step}
                    onClick={() => goTo(stepNum)}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 font-display text-sm font-bold ${
                      isCurrent || isDone
                        ? "border-foreground bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {isDone ? <Check className="h-4 w-4" aria-hidden="true" /> : stepNum}
                  </button>
                  <span className="mt-1.5 text-xs font-semibold text-foreground">{label}</span>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-8">
          {step === 1 && (
            <UploadStep
              selectedSlug={selectedProduct.slug}
              onSelectSlug={handleSelectTheme}
              customPrompt={customPrompt}
              onCustomPromptChange={(value) => {
                setCustomPrompt(value);
                setDetailsError(null);
              }}
              isSinglePage={isSinglePage}
              formatId={formatId}
              onSelectFormat={handleSelectFormat}
              pages={pages}
              onSelectPages={setPages}
              photos={photos}
              maxPhotos={maxPhotos}
              uploadErrors={uploadErrors}
              onAddPhotos={handleAddPhotos}
              onRemovePhoto={handleRemovePhoto}
              coverTitle={coverTitle}
              coverMessage={coverMessage}
              pageNotes={pageNotes}
              consentConfirmed={consentConfirmed}
              detailsError={detailsError}
              onCoverTitleChange={setCoverTitle}
              onCoverMessageChange={setCoverMessage}
              onPageNotesChange={setPageNotes}
              onConsentChange={(checked) => {
                setConsentConfirmed(checked);
                if (checked) setDetailsError(null);
              }}
              unitPriceUsd={unitPriceUsd}
              formatLabel={activeFormat.label}
              onCreatePreview={handleCreatePreview}
            />
          )}

          {step === 2 && (
            <div className="rounded-3xl border border-border bg-card p-5 sm:p-8">
              <PreviewStep
                occasionSlug={selectedProduct.slug}
                occasionName={selectedProduct.name}
                photos={photos}
                pageCount={pageCount}
                coverTitle={coverTitle}
                coverMessage={coverMessage}
                coverPhotoIds={coverPhotoIds}
                onCoverTitleChange={setCoverTitle}
                onCoverPhotosChange={setCoverPhotoIds}
                pageNotes={pageNotes}
                customPrompt={customPrompt}
                maxPhotos={maxPhotos}
                draftId={draftId}
                onAddPhotos={handleAddPhotos}
                onBack={() => goTo(1)}
                onContinue={() => goTo(3)}
              />
            </div>
          )}

          {step === 3 && (
            <div className="rounded-3xl border border-border bg-card p-5 sm:p-8">
              <CheckoutStep
                occasionName={selectedProduct.name}
                formatLabel={activeFormat.label}
                isDigital={activeFormat.id === "digital"}
                pages={pageCount}
                quantity={quantity}
                unitPriceUsd={unitPriceUsd}
                totalPriceUsd={totalPriceUsd}
                coverPhotoUrls={coverUrls}
                coverTitle={coverTitle}
                coverMessage={coverMessage}
                onQuantityChange={setQuantity}
                onBack={() => goTo(2)}
                onAddToCart={handleAddToCart}
              />
            </div>
          )}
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
