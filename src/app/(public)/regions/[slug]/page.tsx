import Link from "next/link";
import { notFound } from "next/navigation";
import { shopsProvider } from "@/lib/providers";
import {
  REGION_LABELS,
  regionLabel,
  type Region,
} from "@/lib/types";
import { ShopCard } from "@/components/directory/shop-card";

// A short editorial line for each region — these are the kind of one-
// liners a magazine would sub over a city guide. Deliberately not
// generated from a template.
const REGION_NOTES: Record<Region, string> = {
  london:
    "More independent record shops per capita than anywhere else in the UK. Here are the ones we'd send a friend to.",
  southeast:
    "Coastal and cathedral towns with a surprisingly deep bench — Brighton's the loud one, but the quieter shops reward the detour.",
  southwest:
    "Bristol carries most of the weight, but Bath, Exeter and the edges of Devon have a long, serious record-shop tradition worth trailing.",
  midlands:
    "Birmingham, Nottingham and Leicester all have something to say. Vinyl Dispatch alone is worth the train fare.",
  north:
    "Manchester and Liverpool are the obvious stops. Newcastle's dance scene and the wider northern soul archive are the unexpected ones.",
  scotland:
    "Edinburgh for jazz and rare groove, Glasgow for the harder end of dance music, and Aberdeen's quiet folk wall for everyone else.",
  wales:
    "Welsh-language sections in Cardiff and Aberystwyth are some of the most considered curation in the country. Don't skip them.",
  east:
    "Norwich, Cambridge and Leigh-on-Sea — three completely different shops, one good reason each to plan a day around them.",
};

export default async function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = slug as Region;
  if (!REGION_LABELS[region]) notFound();

  const shops = (await shopsProvider.list()).filter((s) => s.region === region);

  return (
    <div className="max-w-6xl mx-auto px-6 pt-12 pb-24">
      <Link
        href="/"
        className="text-[13px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
      >
        ← All regions
      </Link>

      <header className="mt-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
          Region
        </p>
        <h1
          className="mt-3 text-[52px] md:text-[64px] tracking-tight text-[var(--ink)] leading-[0.98]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          {regionLabel(region)}
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--warm-grey)]">
          <span className="text-[var(--ink)] font-semibold">
            {shops.length} {shops.length === 1 ? "shop" : "shops"} in{" "}
            {regionLabel(region)}.
          </span>{" "}
          {REGION_NOTES[region]}
        </p>
      </header>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {shops.map((s) => (
          <ShopCard key={s.id} shop={s} />
        ))}
      </div>
    </div>
  );
}
