import { Link, createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { FORMAT_OPTIONS, TIMING_RULES, formatUsd } from "@/content/rules";
import {
  submitOrder,
  validateCoupon,
  type CouponResult,
  type SubmitOrderResult,
} from "@/lib/api";
import { useCart } from "@/lib/cart-context";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Crafty Aura" },
      {
        name: "description",
        content: "Review your custom coloring book order and check out.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Other"] as const;

interface FormState {
  email: string;
  fullName: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  orderNotes: string;
}

const EMPTY_FORM: FormState = {
  email: "",
  fullName: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "United States",
  orderNotes: "",
};

type Errors = Partial<Record<keyof FormState | "consent", string>>;

function getFormatLabel(formatId: string): string {
  return FORMAT_OPTIONS.find((item) => item.id === formatId)?.label ?? formatId;
}

const inputClass =
  "mt-1 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1 text-xs font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function CheckoutPage() {
  const { items, subtotalUsd, clearCart, updateQuantity, removeItem } = useCart();
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [consent, setConsent] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<CouponResult | null>(null);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitOrderResult | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const needsShipping = items.some((item) => item.formatId !== "digital");
  const discountUsd = coupon?.valid
    ? Number(((subtotalUsd * coupon.percentOff) / 100).toFixed(2))
    : 0;
  const totalUsd = Number(Math.max(0, subtotalUsd - discountUsd).toFixed(2));

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    const check = await validateCoupon(couponInput);
    setCoupon(check.valid ? check : null);
    setCouponMessage(
      check.valid
        ? `Code ${check.code} applied: ${check.percentOff}% off.`
        : "That code isn't valid.",
    );
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (needsShipping) {
      if (!form.address1.trim()) next.address1 = "Enter your street address.";
      if (!form.city.trim()) next.city = "Enter your city.";
      if (!form.postalCode.trim()) next.postalCode = "Enter your postal code.";
    }
    if (!consent) next.consent = "Please confirm this before placing your order.";
    return next;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (submitting || items.length === 0) return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      // DEMO: no payment is taken and nothing is stored.
      // Replace submitOrder() in src/lib/api.ts with the WooCommerce checkout call later.
      const response = await submitOrder({
        items: items.map(({ id: _id, ...lineItem }) => lineItem),
        consentConfirmed: true,
      });
      setResult(response);
      clearCart();
    } finally {
      setSubmitting(false);
    }
  }

  if (!mounted) {
    return <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6" aria-busy="true" />;
  }

  if (result) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <CheckCircle2 className="mx-auto h-10 w-10 text-foreground" aria-hidden="true" />
        <h1 className="mt-4 font-display text-3xl font-bold text-foreground">
          Demo order received
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {result.message} No payment was taken. This is a demo checkout.
        </p>
        <p className="mt-2 text-sm font-semibold text-foreground">
          Reference: {result.referenceId}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full border-2 border-foreground bg-primary px-6 py-3 font-display text-base font-semibold text-primary-foreground"
        >
          Back to home
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground" aria-hidden="true" />
        <h1 className="mt-4 font-display text-3xl font-bold text-foreground">
          Your basket is empty
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Build a custom coloring book first, then come back to check out.
        </p>
        <Link
          to="/occasions"
          className="mt-6 inline-flex rounded-full border-2 border-foreground bg-primary px-6 py-3 font-display text-base font-semibold text-primary-foreground"
        >
          Browse occasions
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">Checkout</h1>
      <p className="mt-2 rounded-xl border border-dashed border-border bg-surface-cream px-4 py-2 text-xs text-muted-foreground">
        Demo checkout: no payment is taken and no order is placed yet. Real payment arrives when
        the store is connected.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <fieldset className="space-y-4">
            <legend className="font-display text-xl font-bold text-foreground">Contact</legend>
            <Field id="email" label="Email" error={errors.email}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field id="fullName" label="Full name" error={errors.fullName}>
              <input
                id="fullName"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => setField("fullName", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field id="phone" label="Phone (optional)">
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                className={inputClass}
              />
            </Field>
          </fieldset>

          {needsShipping ? (
            <fieldset className="space-y-4">
              <legend className="font-display text-xl font-bold text-foreground">
                Shipping address
              </legend>
              <Field id="country" label="Country">
                <select
                  id="country"
                  value={form.country}
                  onChange={(e) => setField("country", e.target.value)}
                  className={inputClass}
                >
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="address1" label="Street address" error={errors.address1}>
                <input
                  id="address1"
                  autoComplete="address-line1"
                  value={form.address1}
                  onChange={(e) => setField("address1", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field id="address2" label="Apartment, suite, etc. (optional)">
                <input
                  id="address2"
                  autoComplete="address-line2"
                  value={form.address2}
                  onChange={(e) => setField("address2", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field id="city" label="City" error={errors.city}>
                  <input
                    id="city"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => setField("city", e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="region" label="State / region">
                  <input
                    id="region"
                    autoComplete="address-level1"
                    value={form.region}
                    onChange={(e) => setField("region", e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="postalCode" label="Postal code" error={errors.postalCode}>
                  <input
                    id="postalCode"
                    autoComplete="postal-code"
                    value={form.postalCode}
                    onChange={(e) => setField("postalCode", e.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>
            </fieldset>
          ) : (
            <p className="rounded-xl border border-border bg-surface-cream px-4 py-3 text-sm text-foreground">
              Your order is digital only, so no shipping address is needed. Your PDF is sent by
              email after you approve your proof.
            </p>
          )}

          <Field id="orderNotes" label="Order notes (optional)">
            <textarea
              id="orderNotes"
              rows={3}
              value={form.orderNotes}
              onChange={(e) => setField("orderNotes", e.target.value)}
              className={inputClass}
            />
          </Field>

          <div className="rounded-2xl border border-border bg-surface-cream p-4">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-foreground">
              <Checkbox
                checked={consent}
                onCheckedChange={(value) => setConsent(value === true)}
                className="mt-0.5"
              />
              <span>
                I own or have permission to use every uploaded photo. If a child appears in a
                photo, I am their parent or legal guardian. I understand copyrighted characters
                can't be used, and that custom orders can't be cancelled once work begins.
              </span>
            </label>
            {errors.consent && (
              <p role="alert" className="mt-2 text-xs font-semibold text-destructive">
                {errors.consent}
              </p>
            )}
          </div>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-6">
          <h2 className="font-display text-xl font-bold text-foreground">Order summary</h2>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id} className="border-b border-border pb-3 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">{item.productName}</p>
                    <p className="text-xs text-muted-foreground">
                      {getFormatLabel(item.formatId)} · {item.pages}{" "}
                      {item.pages === 1 ? "page" : "pages"}
                    </p>
                    {item.coverTitle && (
                      <p className="text-xs text-foreground">Cover: {item.coverTitle}</p>
                    )}
                  </div>
                  <p className="font-semibold text-foreground">
                    {formatUsd(Number((item.unitPriceUsd * item.quantity).toFixed(2)))}
                  </p>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-muted-foreground">
                    Qty
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, Number(e.target.value) || 1)}
                      className="w-16 rounded-lg border border-border bg-background px-2 py-1 text-foreground"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="font-semibold text-foreground underline underline-offset-4"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div>
            <label htmlFor="coupon" className="text-sm font-semibold text-foreground">
              Coupon code
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id="coupon"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="rounded-xl border-2 border-foreground px-4 text-sm font-semibold text-foreground"
              >
                Apply
              </button>
            </div>
            {couponMessage && (
              <p role="status" className="mt-1 text-xs text-muted-foreground">
                {couponMessage}
              </p>
            )}
          </div>

          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="font-semibold text-foreground">{formatUsd(subtotalUsd)}</dd>
            </div>
            {discountUsd > 0 && (
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Discount</dt>
                <dd className="font-semibold text-foreground">-{formatUsd(discountUsd)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping and tax</dt>
              <dd className="text-xs text-muted-foreground">Calculated when store is connected</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <dt className="font-semibold text-foreground">Total</dt>
              <dd className="font-display text-lg font-bold text-foreground">
                {formatUsd(totalUsd)}
              </dd>
            </div>
          </dl>
          <p className="text-xs text-muted-foreground">
            Design proof ready within {TIMING_RULES.proofWindow}. {TIMING_RULES.deliveryNotice}.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full border-2 border-foreground bg-primary px-6 py-3.5 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {submitting ? "Placing demo order..." : `Place demo order — ${formatUsd(totalUsd)}`}
          </button>
        </aside>
      </form>
    </section>
  );
}
