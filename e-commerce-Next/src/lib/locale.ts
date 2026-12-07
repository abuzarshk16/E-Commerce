export type Locale = "en";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getLocalizedField(obj: any, field: string, locale: Locale): string {
  const localized = obj[`${locale}_${field}`];
  if (typeof localized === "string" && localized.trim()) return localized;
  const en = obj[`en_${field}`];
  if (typeof en === "string") return en;
  return "";
}

export function parseImageURLs(product: {
  imageURLs?: string;
  images?: string[];
}): string[] {
  try {
    const parsed = JSON.parse(product.imageURLs || "[]");
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed
        .filter((image): image is string => typeof image === "string")
        .map((image) => getStorefrontImageUrl(image));
    }
  } catch {}
  if (Array.isArray(product.images) && product.images.length > 0)
    return product.images.map((image) => getStorefrontImageUrl(image));
  return ["/placeholder.svg"];
}

export const localeFlags: Record<Locale, string> = {
  en: "EN",
};

export const localeNames: Record<Locale, string> = {
  en: "English",
};

export const dir = (_locale: string): "ltr" | "rtl" => "ltr";

const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3007/v1"
).replace(/\/v1\/?$/, "");

export function getStorefrontImageUrl(imageURL?: string | null): string {
  if (!imageURL) return "";
  try {
    const url = new URL(imageURL, API_ORIGIN);
    if (url.pathname.startsWith("/uploads/")) {
      return `${url.pathname}${url.search}`;
    }
  } catch {
    return imageURL;
  }
  return imageURL;
}

export function useFormatPrice(locale: string): (price: number) => string {
  const intlLocale = "en-PK";
  const currency = "PKR";
  return (price: number) =>
    new Intl.NumberFormat(intlLocale, {
      style: "currency",
      currency,
    }).format(price);
}
