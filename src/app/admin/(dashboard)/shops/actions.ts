"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { shopsProvider } from "@/lib/providers";
import type {
  Genre,
  OpeningDay,
  Region,
  Shop,
  Vibe,
} from "@/lib/types";

function revalidateAll() {
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/shops");
  revalidatePath("/shops");
  revalidatePath("/shops/[slug]", "page");
  revalidatePath("/regions/[slug]", "page");
  revalidatePath("/genres/[slug]", "page");
  revalidatePath("/");
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export interface ShopFormInput {
  name: string;
  slug: string;
  region: Region;
  line1: string;
  line2: string;
  city: string;
  postcode: string;
  phone: string;
  website: string;
  yearOpened: string;
  tagline: string;
  blurb: string;
  genres: Genre[];
  vibes: Vibe[];
  openingHours: OpeningDay[];
  featured: boolean;
  claimed: boolean;
}

function validate(input: ShopFormInput): string | null {
  if (!input.name.trim()) return "Name is required.";
  if (!input.slug.trim()) return "Slug is required.";
  if (!input.line1.trim()) return "Address line 1 is required.";
  if (!input.city.trim()) return "City is required.";
  if (!input.postcode.trim()) return "Postcode is required.";
  if (!input.tagline.trim()) return "Tagline is required.";
  if (input.blurb.trim().length < 50)
    return "Blurb needs to be a bit longer — this is an editorial directory.";
  return null;
}

type ShopPayload = Omit<Shop, "id" | "latitude" | "longitude">;

function buildPayload(input: ShopFormInput): ShopPayload {
  return {
    slug: input.slug.trim(),
    name: input.name.trim(),
    region: input.region,
    address: {
      line1: input.line1.trim(),
      line2: input.line2.trim() || undefined,
      city: input.city.trim(),
      postcode: input.postcode.trim(),
    },
    phone: input.phone.trim() || undefined,
    website: input.website.trim() || undefined,
    yearOpened: input.yearOpened.trim()
      ? Number(input.yearOpened)
      : undefined,
    tagline: input.tagline.trim(),
    blurb: input.blurb.trim(),
    genres: input.genres,
    vibes: input.vibes,
    openingHours: input.openingHours,
    featured: input.featured,
    claimed: input.claimed,
  };
}

// Default coordinates for newly-created shops: somewhere central in the UK.
// Real coordinates can be filled in later (Phase 7 will add a map picker).
const DEFAULT_COORDS = { latitude: 54.0, longitude: -2.5 };

export async function createShopAction(input: ShopFormInput) {
  const err = validate(input);
  if (err) throw new Error(err);
  // Fill slug from name if blank
  if (!input.slug.trim()) input.slug = slugify(input.name);
  await shopsProvider.create({ ...buildPayload(input), ...DEFAULT_COORDS });
  revalidateAll();
  redirect("/admin/shops");
}

export async function updateShopAction(id: string, input: ShopFormInput) {
  const err = validate(input);
  if (err) throw new Error(err);
  // Existing lat/lng is preserved because we pass a partial that omits them.
  const updated = await shopsProvider.update(id, buildPayload(input));
  if (!updated) throw new Error("Shop not found.");
  revalidateAll();
  redirect("/admin/shops");
}

export async function deleteShopAction(id: string) {
  const ok = await shopsProvider.delete(id);
  if (!ok) throw new Error("Shop not found.");
  revalidateAll();
  redirect("/admin/shops");
}

export async function toggleFeaturedAction(id: string) {
  const shop = await shopsProvider.get(id);
  if (!shop) throw new Error("Shop not found.");
  await shopsProvider.update(id, { featured: !shop.featured });
  revalidateAll();
}
