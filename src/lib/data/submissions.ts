import type { Submission } from "@/lib/types";

// 6 submissions for shops not yet in the directory.
// 4 pending, 1 approved, 1 rejected.

export const SUBMISSIONS: Submission[] = [
  {
    id: "sub-0001",
    shopName: "Stranger Sounds",
    city: "Sheffield",
    submitterName: "Toby Welbeck",
    submitterEmail: "toby.welbeck@gmail.com",
    whyWorthIt:
      "Brand new shop on Devonshire Street, run by ex-Warp staff. The selection of UK leftfield electronic and bass is genuinely the best in the north right now. Worth a write-up.",
    status: "pending",
    createdAt: "2026-03-29T08:14:00.000Z",
  },
  {
    id: "sub-0002",
    shopName: "Wax & Wane",
    city: "Bristol",
    submitterName: "Maria del Carmen",
    submitterEmail: "maria@delcarmen.example",
    whyWorthIt:
      "Bristol's only dedicated dub shop apart from the legendary Idle Hands. They've been on Stokes Croft for two years and the dubplates section alone justifies a visit.",
    status: "pending",
    createdAt: "2026-04-01T13:22:00.000Z",
  },
  {
    id: "sub-0003",
    shopName: "Tin Roof Records",
    city: "Belfast",
    submitterName: "Sean Conlon",
    submitterEmail: "sean.conlon@gmail.com",
    whyWorthIt:
      "We don't have any Northern Ireland shops yet. Tin Roof on Berry Street has been open since 2019 and is genuinely as good as any of the Glasgow shops you've already covered.",
    status: "pending",
    createdAt: "2026-04-04T19:00:00.000Z",
  },
  {
    id: "sub-0004",
    shopName: "Quaver",
    city: "York",
    submitterName: "Hannah Beckett",
    submitterEmail: "hannah@beckett.example",
    whyWorthIt:
      "Tiny shop in the snickelways. Mostly secondhand classical and folk. The owner is the unofficial York early-music expert.",
    status: "pending",
    createdAt: "2026-04-05T10:45:00.000Z",
  },
  {
    id: "sub-0005",
    shopName: "Soulside",
    city: "Leeds",
    submitterName: "Marcus O'Brien",
    submitterEmail: "marcus@soulside.example.co.uk",
    whyWorthIt:
      "Soul/rare groove specialist on Briggate. Eight years in. Run by people who used to DJ at the original Cooker nights.",
    status: "approved",
    createdAt: "2026-02-20T16:30:00.000Z",
  },
  {
    id: "sub-0006",
    shopName: "EveryBin Records",
    city: "Manchester",
    submitterName: "Anonymous Booster",
    submitterEmail: "promo@everybin.example",
    whyWorthIt:
      "We have 50,000 records and free shipping! Best prices guaranteed!! Please add us to your directory immediately!!!",
    status: "rejected",
    createdAt: "2026-01-30T22:00:00.000Z",
  },
];
