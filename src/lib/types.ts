// Domain types for Groove Atlas — a hand-picked directory of UK
// independent record shops.
//
// Editorial-first: shops have an opinionated tagline + a real prose
// blurb, not auto-generated descriptions. Anything that displays to a
// reader should respect that voice.

export type Region =
  | "london"
  | "southeast"
  | "southwest"
  | "midlands"
  | "north"
  | "scotland"
  | "wales"
  | "east";

export const REGION_LABELS: Record<Region, string> = {
  london: "London",
  southeast: "Southeast",
  southwest: "Southwest",
  midlands: "Midlands",
  north: "North",
  scotland: "Scotland",
  wales: "Wales",
  east: "East",
};

export type Genre =
  | "jazz"
  | "soul"
  | "reggae"
  | "techno"
  | "house"
  | "indie"
  | "rock"
  | "hip-hop"
  | "electronic"
  | "classical"
  | "folk"
  | "punk"
  | "experimental";

export const GENRE_LABELS: Record<Genre, string> = {
  jazz: "Jazz",
  soul: "Soul",
  reggae: "Reggae",
  techno: "Techno",
  house: "House",
  indie: "Indie",
  rock: "Rock",
  "hip-hop": "Hip-Hop",
  electronic: "Electronic",
  classical: "Classical",
  folk: "Folk",
  punk: "Punk",
  experimental: "Experimental",
};

export type Vibe =
  | "coffee"
  | "listening-booths"
  | "in-store-events"
  | "used-focus"
  | "new-focus"
  | "vinyl-only"
  | "cds-too"
  | "rare-finds"
  | "beginner-friendly"
  | "specialist";

export const VIBE_LABELS: Record<Vibe, string> = {
  coffee: "Coffee",
  "listening-booths": "Listening booths",
  "in-store-events": "In-store events",
  "used-focus": "Used-focus",
  "new-focus": "New-focus",
  "vinyl-only": "Vinyl only",
  "cds-too": "CDs too",
  "rare-finds": "Rare finds",
  "beginner-friendly": "Beginner-friendly",
  specialist: "Specialist",
};

export interface ShopAddress {
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
}

export interface OpeningDay {
  day: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
  open: string | null; // "10:00" or null if closed
  close: string | null;
}

export interface Shop {
  id: string;
  slug: string;
  name: string;
  region: Region;
  address: ShopAddress;
  phone?: string;
  website?: string;
  openingHours: OpeningDay[];
  genres: Genre[];
  vibes: Vibe[];
  tagline: string;
  blurb: string;
  yearOpened?: number;
  featured: boolean;
  claimed: boolean;
  latitude: number;
  longitude: number;
}

export interface ShopReview {
  id: string;
  shopId: string;
  reviewerName: string;
  reviewerEmail: string; // stored for moderation but never displayed
  rating: number; // 1-5
  title: string;
  body: string;
  visitedAt?: string; // optional "when did you visit"
  status: "pending" | "approved" | "rejected" | "flagged";
  createdAt: string;
  moderatedAt?: string;
  moderatedBy?: string; // staff user id
  moderatorReason?: string;
  adminNotes?: string;
}

export interface ShopStats {
  shopId: string;
  totalViews: number;
  viewsThisMonth: number;
  viewsThisWeek: number;
  lastViewedAt: string;
  reviewCount: number; // denormalized for dashboard display
  averageRating: number; // denormalized, 0 if no reviews
}

export interface Claim {
  id: string;
  shopId: string;
  claimantName: string;
  claimantEmail: string;
  claimantRole: string; // "Owner", "Manager", etc.
  message?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface Submission {
  id: string;
  shopName: string;
  city: string;
  submitterName: string;
  submitterEmail: string;
  whyWorthIt: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

// ── Display helpers ──────────────────────────────────────────────────

export function regionLabel(r: Region): string {
  return REGION_LABELS[r];
}

export function genreLabel(g: Genre): string {
  return GENRE_LABELS[g];
}

export function vibeLabel(v: Vibe): string {
  return VIBE_LABELS[v];
}

const DAY_ORDER: OpeningDay["day"][] = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
];

const DAY_SHORT: Record<OpeningDay["day"], string> = {
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
  sun: "Sun",
};

/**
 * Collapse consecutive equal-hours days into runs:
 *   [{ mon, 10-18 }, { tue, 10-18 }, …, { fri, 10-18 }, { sat, 9-19 }, { sun, null }]
 *   → "Mon–Fri 10:00–18:00, Sat 09:00–19:00, Sun closed"
 *
 * Same shape as Keel's hours summariser. The directory uses it on shop
 * cards and on the detail page.
 */
export function formatOpeningHours(hours: OpeningDay[]): string {
  if (hours.length === 0) return "Hours unknown";
  const sorted = [...hours].sort(
    (a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day)
  );

  interface Run {
    days: OpeningDay["day"][];
    open: string | null;
    close: string | null;
  }
  const runs: Run[] = [];
  for (const h of sorted) {
    const last = runs[runs.length - 1];
    if (last && last.open === h.open && last.close === h.close) {
      last.days.push(h.day);
    } else {
      runs.push({ days: [h.day], open: h.open, close: h.close });
    }
  }

  return runs
    .map((r) => {
      const label =
        r.days.length === 1
          ? DAY_SHORT[r.days[0]]
          : `${DAY_SHORT[r.days[0]]}–${DAY_SHORT[r.days[r.days.length - 1]]}`;
      const range =
        r.open && r.close ? `${r.open}–${r.close}` : "closed";
      return `${label} ${range}`;
    })
    .join(", ");
}
