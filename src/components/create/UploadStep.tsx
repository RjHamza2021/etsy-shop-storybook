import { ArrowRight } from "lucide-react";

import { BuilderStepDetails } from "@/components/builder/BuilderStepDetails";
import { BuilderStepUpload } from "@/components/builder/BuilderStepUpload";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CUSTOM_OCCASION_SLUG } from "@/content/occasion-prompts";
import { PRODUCTS } from "@/content/products";
import {
  FORMAT_OPTIONS,
  PAGE_COUNTS,
  TIMING_RULES,
  formatUsd,
  getAllowedPagesForFormat,
  type FormatId,
  type PageCount,
} from "@/content/rules";
import { getUnitPriceForSelection, type UploadedPhoto } from "@/lib/builder-validation";

interface UploadStepProps {
  selectedSlug: string;
  onSelectSlug: (slug: string) => void;
  customPrompt: string;
  onCustomPromptChange: (prompt: string) => void;
  isSinglePage: boolean;
  formatId: FormatId;
  onSelectFormat: (id: FormatId) => void;
  pages: PageCount;
  onSelectPages: (pages: PageCount) => void;
  photos: readonly UploadedPhoto[];
  maxPhotos: number;
  uploadErrors: readonly string[];
  onAddPhotos: (files: File[], errors: string[]) => void;
  onRemovePhoto: (id: string) => void;
  coverTitle: string;
  coverMessage: string;
  pageNotes: string;
  consentConfirmed: boolean;
  detailsError: string | null;
  onCoverTitleChange: (value: string) => void;
  onCoverMessageChange: (value: string) => void;
  onPageNotesChange: (value: string) => void;
  onConsentChange: (checked: boolean) => void;
  unitPriceUsd: number;
  formatLabel: string;
  onCreatePreview: () => void;
}

function SectionHeading({
  number,
  title,
  hint,
}: {
  number: number;
  title: string;
  hint?: string | undefined;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-primary font-display text-sm font-bold text-primary-foreground">
        {number}
      </span>
      <div>
        <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
        {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      </div>
    </div>
  );
}

export function UploadStep(props: UploadStepProps) {
  const { selectedSlug, isSinglePage, formatId, pages, photos, unitPriceUsd, formatLabel } = props;
  const allowedPages = getAllowedPagesForFormat(formatId);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border bg-card p-5 sm:p-7">
        <SectionHeading
          number={1}
          title="Choose an occasion"
          hint="The occasion decides the scenes our AI uses on your pages."
        />
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => {
            const selected = product.slug === selectedSlug;
            return (
              <button
                key={product.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => props.onSelectSlug(product.slug)}
                className={`rounded-2xl border-2 px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  selected
                    ? "border-foreground bg-surface-cream"
                    : "border-border bg-background hover:border-foreground/50"
                }`}
              >
                <p className="text-[11px] font-semibold text-muted-foreground">
                  {product.audience}
                </p>
                <p className="font-display text-sm font-semibold text-foreground">{product.name}</p>
              </button>
            );
          })}
          <Button
            type="button"
            variant="outline"
            aria-pressed={selectedSlug === CUSTOM_OCCASION_SLUG}
            onClick={() => props.onSelectSlug(CUSTOM_OCCASION_SLUG)}
            className={`h-auto min-h-16 whitespace-normal border-2 px-4 py-3 text-left font-display ${
              selectedSlug === CUSTOM_OCCASION_SLUG
                ? "border-foreground bg-surface-cream"
                : "border-border bg-background"
            }`}
          >
            · Add your own prompt/occasion
          </Button>
        </div>
        {selectedSlug === CUSTOM_OCCASION_SLUG && (
          <div className="mt-5 space-y-2">
            <label
              htmlFor="custom-occasion-prompt"
              className="text-sm font-semibold text-foreground"
            >
              Your occasion prompt
            </label>
            <Textarea
              id="custom-occasion-prompt"
              value={props.customPrompt}
              onChange={(event) => props.onCustomPromptChange(event.target.value)}
              placeholder="A graduation celebration with a cap, diploma, and flowers…"
              className="min-h-28 bg-background"
              required
            />
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-border bg-card p-5 sm:p-7">
        <SectionHeading
          number={2}
          title="Order type and pages"
          hint={isSinglePage ? "Single pages are delivered as a digital PDF." : undefined}
        />
        {isSinglePage ? (
          <p className="rounded-2xl border-2 border-foreground bg-surface-cream p-4 text-sm font-semibold text-foreground">
            Single Coloring Page · Digital File · 1 page · {formatUsd(unitPriceUsd)}
          </p>
        ) : (
          <div className="space-y-5">
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-foreground">Order type</legend>
              <div className="grid gap-3 md:grid-cols-3">
                {FORMAT_OPTIONS.map((option) => {
                  const selected = option.id === formatId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => props.onSelectFormat(option.id)}
                      className={`rounded-2xl border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                        selected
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
                        {formatUsd(getUnitPriceForSelection(false, option.id, PAGE_COUNTS[0]!))} –{" "}
                        {formatUsd(
                          getUnitPriceForSelection(
                            false,
                            option.id,
                            PAGE_COUNTS[PAGE_COUNTS.length - 1]!,
                          ),
                        )}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-foreground">
                Number of pages
              </legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {allowedPages.map((count) => {
                  const selected = count === pages;
                  return (
                    <button
                      key={count}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => props.onSelectPages(count)}
                      className={`rounded-2xl border-2 px-4 py-3 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                        selected
                          ? "border-foreground bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:border-foreground/50"
                      }`}
                    >
                      <p className="font-display text-lg font-bold">{count} pages</p>
                      <p className="text-xs font-semibold">
                        {formatUsd(getUnitPriceForSelection(false, formatId, count))}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-border bg-card p-5 sm:p-7">
        <SectionHeading number={3} title="Add personalisation" />
        <div className="space-y-8">
          <BuilderStepUpload
            photos={photos}
            maxPhotos={props.maxPhotos}
            errors={props.uploadErrors}
            onAddPhotos={props.onAddPhotos}
            onRemovePhoto={props.onRemovePhoto}
          />
          <BuilderStepDetails
            coverTitle={props.coverTitle}
            coverMessage={props.coverMessage}
            pageNotes={props.pageNotes}
            consentConfirmed={props.consentConfirmed}
            error={props.detailsError}
            onCoverTitleChange={props.onCoverTitleChange}
            onCoverMessageChange={props.onCoverMessageChange}
            onPageNotesChange={props.onPageNotesChange}
            onConsentChange={props.onConsentChange}
          />
        </div>
      </section>

      <section className="rounded-3xl border-2 border-foreground bg-surface-cream p-5 text-center sm:p-7">
        <p className="text-sm font-semibold text-muted-foreground">Pricing (placeholder)</p>
        <p className="mt-1 text-sm text-foreground">
          {formatLabel} · {isSinglePage ? 1 : pages} {isSinglePage ? "page" : "pages"}
        </p>
        <p className="mt-1 font-display text-3xl font-bold text-foreground">
          {formatUsd(unitPriceUsd)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Shipping is added at checkout. Proof ready within {TIMING_RULES.proofWindow}.
        </p>
        <button
          type="button"
          onClick={props.onCreatePreview}
          className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-primary px-8 py-3.5 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Create preview <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
