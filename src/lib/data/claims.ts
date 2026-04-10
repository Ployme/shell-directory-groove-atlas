import type { Claim } from "@/lib/types";

// 5 claim records — 2 pending, 2 approved, 1 rejected.
// Each references a real shop id from shops.ts.

export const CLAIMS: Claim[] = [
  {
    id: "clm-0001",
    shopId: "shop-001", // Foxtrot Records
    claimantName: "Owen Faulkner",
    claimantEmail: "owen@foxtrotrecords.example.co.uk",
    claimantRole: "Owner",
    message:
      "Just to confirm we're the original owners — happy to verify with a domain email or a photo of the front of the shop with today's date.",
    status: "approved",
    createdAt: "2025-11-04T10:22:00.000Z",
  },
  {
    id: "clm-0002",
    shopId: "shop-007", // Three Stylus
    claimantName: "Niamh Brennan",
    claimantEmail: "niamh@threestylus.example.co.uk",
    claimantRole: "Co-owner",
    message:
      "One of the three. Owen and Jacob are aware. Want to update the opening hours — we've started doing Tuesdays.",
    status: "approved",
    createdAt: "2026-01-18T16:45:00.000Z",
  },
  {
    id: "clm-0003",
    shopId: "shop-012", // King Power Vinyl
    claimantName: "Asha Maguire",
    claimantEmail: "asha.maguire@gmail.com",
    claimantRole: "Co-owner",
    message:
      "We opened last year and would love to take over the listing. Can send a photo of our business registration if helpful.",
    status: "pending",
    createdAt: "2026-03-22T09:14:00.000Z",
  },
  {
    id: "clm-0004",
    shopId: "shop-020", // Mumbles Music
    claimantName: "Rhys Llewelyn",
    claimantEmail: "rhys@mumblesmusic.example.co.uk",
    claimantRole: "Owner",
    status: "pending",
    createdAt: "2026-04-02T11:30:00.000Z",
  },
  {
    id: "clm-0005",
    shopId: "shop-002", // Aural Pleasure
    claimantName: "Anonymous",
    claimantEmail: "noreply@temporary.example",
    claimantRole: "Customer",
    message:
      "I've been going for years and would like to update the listing on the owner's behalf.",
    status: "rejected",
    createdAt: "2025-12-09T14:00:00.000Z",
  },
];
