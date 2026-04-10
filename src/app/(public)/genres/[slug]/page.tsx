import Link from "next/link";
import { notFound } from "next/navigation";
import { shopsProvider } from "@/lib/providers";
import {
  GENRE_LABELS,
  genreLabel,
  type Genre,
} from "@/lib/types";
import { ShopCard } from "@/components/directory/shop-card";

// Editorial one-liner per genre. Written by hand, not templated.
const GENRE_NOTES: Record<Genre, string> = {
  jazz:
    "The genre with the deepest crate-digging tradition in the directory. These are the shops where the staff know the difference between a 1976 Japanese press and a 1991 Music Matters reissue.",
  soul:
    "From Northern Soul archives to modern soul reissues. If you're chasing originals, these are the shops that actually have them.",
  reggae:
    "Brixton, Bristol, Birmingham — serious reggae and dub shops are rarer than they should be. Here are the ones still worth the trip.",
  techno:
    "Where the UK's techno nerds pay their tithes. Mostly new 12-inches and specialist basements where the owner has opinions.",
  house:
    "Straight-line house shops are scarce. These are the places serious heads buy their records.",
  indie:
    "Friendly, broad, new-release-heavy. Good first-record-shop visits if you're new to vinyl.",
  rock:
    "Used-focus rock sections done properly — condition graded honestly, pressings explained, no attitude.",
  "hip-hop":
    "UK and US hip-hop, with a particular soft spot for the late-nineties CDs that never made it to vinyl.",
  electronic:
    "Broader than techno or house alone — experimental, ambient, IDM, and the things that don't fit anywhere else.",
  classical:
    "Proper classical shops are endangered. These ones still know their Hyperion catalogue from their ECM.",
  folk:
    "From Welsh traditional to Scottish folk to American imports. Specific, considered, quietly excellent.",
  punk:
    "Smaller than it used to be but still alive — mostly tied to indie sections, a handful of proper specialists.",
  experimental:
    "Free improv, ambient, drone, the harder listens. These shops are the reason they exist.",
};

export default async function GenrePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const genre = slug as Genre;
  if (!GENRE_LABELS[genre]) notFound();

  const shops = (await shopsProvider.list()).filter((s) =>
    s.genres.includes(genre)
  );

  return (
    <div className="max-w-6xl mx-auto px-6 pt-12 pb-24">
      <Link
        href="/"
        className="text-[13px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
      >
        ← All genres
      </Link>

      <header className="mt-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
          Genre
        </p>
        <h1
          className="mt-3 text-[52px] md:text-[64px] tracking-tight text-[var(--ink)] leading-[0.98]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          {genreLabel(genre)}
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--warm-grey)]">
          <span className="text-[var(--ink)] font-semibold">
            {shops.length} {shops.length === 1 ? "shop" : "shops"} leaning
            into {genreLabel(genre).toLowerCase()}.
          </span>{" "}
          {GENRE_NOTES[genre]}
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
