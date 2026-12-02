import { FAQS, type FaqItem } from "@/content/faqs";
import { POLICIES, type PolicyDocument, type PolicySlug } from "@/content/policies";
import { PRODUCTS, type ProductOccasion } from "@/content/products";
import type { FormatId, PageCount } from "@/content/rules";

export interface OrderLineItem {
  productSlug: string;
  productName: string;
  formatId: FormatId;
  pages: PageCount | 1;
  quantity: number;
  unitPriceUsd: number;
  coverTitle: string;
  coverMessage: string;
  pageNotes: string;
  photoCount: number;
}

export interface SubmitOrderPayload {
  items: readonly OrderLineItem[];
  consentConfirmed: boolean;
}

export interface SubmitOrderResult {
  status: "coming_soon";
  message: string;
  referenceId: string;
}

/**
 * Local data adapter for Crafty Aura.
 * Replace these functions with WordPress / WooCommerce REST calls when ready.
 */
export async function getProducts(): Promise<readonly ProductOccasion[]> {
  return PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<ProductOccasion | undefined> {
  return PRODUCTS.find((item) => item.slug === slug);
}

export async function getFaqs(): Promise<readonly FaqItem[]> {
  return FAQS;
}

export async function getPolicies(): Promise<readonly PolicyDocument[]> {
  return POLICIES;
}

export async function getPolicyBySlug(slug: string): Promise<PolicyDocument | undefined> {
  return POLICIES.find((item) => item.slug === (slug as PolicySlug));
}

export async function submitOrder(payload: SubmitOrderPayload): Promise<SubmitOrderResult> {
  const itemCount = payload.items.reduce((sum, item) => sum + item.quantity, 0);
  return {
    status: "coming_soon",
    message: `Checkout coming soon (${itemCount} ${itemCount === 1 ? "item" : "items"} ready).`,
    referenceId: `DRAFT-${Date.now()}`,
  };
}