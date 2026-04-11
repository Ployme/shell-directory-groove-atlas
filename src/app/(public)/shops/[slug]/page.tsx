import Link from "next/link";
import { notFound } from "next/navigation";
import { reviewsProvider, shopsProvider } from "@/lib/providers";
import {
  formatOpeningHours,
  genreLabel,
  regionLabel,
  vibeLabel,
} from "@/lib/types";
import { ShopImage } from "@/components/directory/shop-image";
import { ShopCard } from "@/components/directory/shop-card";
import { ReviewsBlock } from "./reviews/reviews-block";
import { ShopDetailMap } from "./detail-map";
import { ShopViewTracker } from "./view-tracker";

export default async function ShopDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = await shopsProvider.getBySlug(slug);
  if (!shop) notFound();

  const [all, reviews] = await Promise.all([
    shopsProvider.list(),
    reviewsProvider.getByShopId(shop.id),
  ]);
  const approvedReviews = reviews
    .filter((r) => r.status === "approved")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  // Related: up to 3 shops that either share the region or share at
  // least one genre. Prefer same-region matches first.
  const related = all
    .filter((s) => s.id !== shop.id)
    .map((s) => {
      let score = 0;
      if (s.region === shop.region) score += 3;
      const sharedGenres = s.genres.filter((g) => shop.genres.includes(g));
      score += sharedGenres.length;
      return { shop: s, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.shop);

  const paragraphs = shop.blurb.split(/\n\s*\n/);
  const a = shop.address;

  return (
    <article>
      <ShopViewTracker shopId={shop.id} />
      {/* Hero band */}
      <section className="relative">
        <ShopImage id={shop.id} name={shop.name} size="hero" className="h-[300px] md:h-[400px]" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-6xl mx-auto w-full px-6 text-center md:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--mustard)]">
              {regionLabel(shop.region)}
            </p>
            <h1
              className="mt-3 text-[44px] md:text-[64px] tracking-tight text-[var(--cream)] leading-[1.02] max-w-4xl"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontWeight: 900,
                textShadow: "0 2px 12px rgba(0,0,0,0.45)",
              }}
            >
              {shop.name}
            </h1>
            <p
              className="mt-4 text-[16px] md:text-[18px] italic text-[var(--cream)]/90 max-w-2xl"
              style={{ textShadow: "0 1px 6px rgba(0,0,0,0.45)" }}
            >
              {shop.tagline}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-10 pb-24">
        <Link
          href="/shops"
          className="text-[13px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
        >
          ← All shops
        </Link>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">
          {/* Main column */}
          <div>
            <p className="text-[13px] text-[var(--warm-grey)] flex flex-wrap items-center gap-2">
              <span>{a.city}</span>
              {shop.yearOpened && (
                <>
                  <span aria-hidden>·</span>
                  <span>Opened {shop.yearOpened}</span>
                </>
              )}
              {shop.claimed && (
                <>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center rounded-sm bg-[var(--mustard)]/20 text-[var(--ink)] text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5">
                    Claimed
                  </span>
                </>
              )}
            </p>

            <section className="mt-10">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                About
              </h2>
              <div className="mt-4 space-y-5 text-[17px] leading-relaxed text-[var(--ink)] max-w-2xl">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                Genres
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {shop.genres.map((g) => (
                  <li
                    key={g}
                    className="inline-flex items-center rounded-sm bg-[var(--sand)] text-[var(--ink)] text-[12px] font-semibold uppercase tracking-wider px-2.5 py-1"
                  >
                    {genreLabel(g)}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                Vibes
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {shop.vibes.map((v) => (
                  <li
                    key={v}
                    className="inline-flex items-center rounded-sm border border-[var(--sand)] text-[var(--ink)] text-[12px] font-medium px-2.5 py-1"
                  >
                    {vibeLabel(v)}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                Opening hours
              </h2>
              <p className="mt-3 text-[14px] text-[var(--ink)] tabular-nums">
                {formatOpeningHours(shop.openingHours)}
              </p>
            </section>

            <section className="mt-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                Address
              </h2>
              <address className="mt-3 not-italic text-[14px] leading-relaxed text-[var(--ink)]">
                {a.line1}
                {a.line2 ? (
                  <>
                    <br />
                    {a.line2}
                  </>
                ) : null}
                <br />
                {a.city}
                <br />
                {a.postcode}
              </address>
            </section>

            {shop.phone && (
              <section className="mt-8">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                  Phone
                </h2>
                <p className="mt-3 text-[14px]">
                  <a
                    href={`tel:${shop.phone.replace(/\s+/g, "")}`}
                    className="text-[var(--oxblood)] hover:text-[var(--oxblood-dark)] tabular-nums"
                  >
                    {shop.phone}
                  </a>
                </p>
              </section>
            )}

            {shop.website && (
              <section className="mt-8">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                  Website
                </h2>
                <p className="mt-3 text-[14px]">
                  <a
                    href={shop.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--oxblood)] hover:text-[var(--oxblood-dark)] break-all"
                  >
                    {shop.website.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-[88px] lg:self-start space-y-6">
            <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                Visit
              </h3>
              <ShopDetailMap
                latitude={shop.latitude}
                longitude={shop.longitude}
                shopName={shop.name}
              />
              <p className="mt-4 text-[13px] leading-relaxed text-[var(--ink)]">
                {a.line1}
                {a.line2 ? (
                  <>
                    <br />
                    {a.line2}
                  </>
                ) : null}
                <br />
                {a.city}, {a.postcode}
              </p>
              <a
                href={`https://www.openstreetmap.org/directions?from=&to=${shop.latitude}%2C${shop.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center h-10 rounded-sm border border-[var(--oxblood)] text-[var(--oxblood)] hover:bg-[var(--oxblood)]/5 text-[13px] font-semibold"
              >
                Get directions →
              </a>
            </div>

            <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                Is this your shop?
              </h3>
              {shop.claimed ? (
                <p className="mt-3 text-[13px] text-[var(--warm-grey)] leading-relaxed">
                  This listing is claimed and maintained by the shop.
                </p>
              ) : (
                <Link
                  href={`/shops/${shop.slug}/claim`}
                  className="mt-3 inline-block text-[14px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
                >
                  Claim this listing →
                </Link>
              )}
            </div>

            <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
                Share
              </h3>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Copy link"
                  className="h-8 px-3 rounded-sm border border-[var(--sand)] text-[12px] font-medium text-[var(--ink)] hover:bg-[var(--sand)]/40"
                >
                  Copy link
                </button>
                <button
                  type="button"
                  aria-label="Share on social"
                  className="h-8 w-8 rounded-sm border border-[var(--sand)] text-[var(--ink)] hover:bg-[var(--sand)]/40 flex items-center justify-center text-[13px]"
                >
                  ↗
                </button>
              </div>
            </div>
          </aside>
        </div>

        <ReviewsBlock
          shopId={shop.id}
          shopName={shop.name}
          reviews={approvedReviews}
        />

        {/* Related shops */}
        {related.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[var(--sand)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
              Also worth a detour
            </p>
            <h2
              className="mt-2 text-[28px] tracking-tight text-[var(--ink)]"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontWeight: 800,
              }}
            >
              Similar shops in the directory
            </h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {related.map((s) => (
                <ShopCard key={s.id} shop={s} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
