import {
  COVER_TEXT_MAX_LENGTH,
  PHOTO_UPLOAD_RULES,
  calculateBookTotalUsd,
  calculateBookUnitPriceUsd,
  calculateSinglePageTotalUsd,
  SINGLE_COLORING_PAGE_PRICE_USD,
  type FormatId,
  type PageCount,
} from "@/content/rules";

export interface UploadedPhoto {
  id: string;
  name: string;
  sizeBytes: number;
  previewUrl: string;
}

export interface FileValidationInput {
  name: string;
  type: string;
  size: number;
}

export interface PhotoValidationResult<T extends FileValidationInput> {
  accepted: T[];
  errors: string[];
}

export function validatePhotoFiles<T extends FileValidationInput>(
  incoming: readonly T[],
  existingCount: number,
  maxPhotos: number = PHOTO_UPLOAD_RULES.maxPhotos,
): PhotoValidationResult<T> {
  const accepted: T[] = [];
  const errors: string[] = [];
  const allowedTypes: readonly string[] = PHOTO_UPLOAD_RULES.acceptedMimeTypes;

  let remainingSlots = Math.max(0, maxPhotos - existingCount);

  for (const file of incoming) {
    if (!allowedTypes.includes(file.type)) {
      errors.push(
        `"${file.name}" is not a supported image. Please upload ${PHOTO_UPLOAD_RULES.acceptedLabel}.`,
      );
      continue;
    }

    if (file.size > PHOTO_UPLOAD_RULES.maxFileSizeBytes) {
      errors.push(
        `"${file.name}" is larger than ${PHOTO_UPLOAD_RULES.maxFileSizeMb} MB. Please choose a smaller file.`,
      );
      continue;
    }

    if (remainingSlots <= 0) {
      errors.push(
        `You can upload up to ${maxPhotos} ${maxPhotos === 1 ? "photo" : "photos"} for this selection.`,
      );
      break;
    }

    accepted.push(file);
    remainingSlots -= 1;
  }

  return { accepted, errors };
}

export function getUnitPriceForSelection(
  isSinglePage: boolean,
  formatId: FormatId,
  pages: PageCount,
): number {
  return isSinglePage
    ? SINGLE_COLORING_PAGE_PRICE_USD
    : calculateBookUnitPriceUsd(formatId, pages);
}

export function getTotalPriceForSelection(
  isSinglePage: boolean,
  formatId: FormatId,
  pages: PageCount,
  quantity: number,
): number {
  return isSinglePage
    ? calculateSinglePageTotalUsd(quantity)
    : calculateBookTotalUsd(formatId, pages, quantity);
}

export function validateStepDetails(params: {
  coverTitle: string;
  coverMessage: string;
  consentConfirmed: boolean;
}): string | null {
  if (params.coverTitle.length > COVER_TEXT_MAX_LENGTH) {
    return `Cover title must be ${COVER_TEXT_MAX_LENGTH} characters or fewer.`;
  }
  if (params.coverMessage.length > COVER_TEXT_MAX_LENGTH) {
    return `Cover message must be ${COVER_TEXT_MAX_LENGTH} characters or fewer.`;
  }
  if (!params.consentConfirmed) {
    return "Please confirm that you have permission to use these photos before continuing.";
  }
  return null;
}