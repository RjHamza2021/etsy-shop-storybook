import type { FormatId, PageCount } from "@/content/rules";

/**
 * Demo-only draft storage: saved in this browser's localStorage so a customer can come back later.
 * The live version will save drafts on the server (via the WordPress plugin) so the link works anywhere.
 */
export interface DraftPhoto {
  id: string;
  name: string;
  sizeBytes: number;
  dataUrl: string;
}

export interface BookDraft {
  id: string;
  slug: string;
  formatId: FormatId;
  pages: PageCount;
  photos: DraftPhoto[];
  coverTitle: string;
  coverMessage: string;
  coverPhotoIds?: string[];
  pageNotes: string;
  customPrompt?: string;
  consentConfirmed: boolean;
  quantity: number;
  step: 1 | 2 | 3;
  updatedAt: string;
}

const KEY = "crafty-aura-drafts-v1";

function readAll(): BookDraft[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as BookDraft[]) : [];
  } catch {
    return [];
  }
}

export function listDrafts(): BookDraft[] {
  return readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getDraft(id: string): BookDraft | undefined {
  return readAll().find((draft) => draft.id === id);
}

export function saveDraft(draft: BookDraft): boolean {
  try {
    const others = readAll().filter((item) => item.id !== draft.id);
    window.localStorage.setItem(KEY, JSON.stringify([draft, ...others]));
    return true;
  } catch {
    return false; // storage full or blocked
  }
}

export function deleteDraft(id: string): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(readAll().filter((d) => d.id !== id)));
  } catch {
    // ignore
  }
}

export function newDraftId(): string {
  return Math.random().toString(36).slice(2, 10);
}

/** Shrinks a photo so ten of them fit in browser storage. */
export async function photoToDataUrl(src: string, maxSide = 900): Promise<string> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) return src;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}
