import Link from "next/link";
import { notFound } from "next/navigation";
import {
  reviewsProvider,
  shopsProvider,
  statsProvider,
} from "@/lib/providers";
import { StarRating } from "@/components/directory/star-rating";
import { regionLabel } from "@/lib/types";

function formatDate(iso: string): string {
  if (!iso) return "Never";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export default async function StaffShopAnalyticsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const shop = await shopsProvider.get(id);
  if (!shop) notFound();

  // Make sure derived stats are fresh on this view (cheap — single shop).
  await statsProvider.refreshDerivedStats(shop.id);
  const [stats, reviews] = await Promise.all([
    statsProvider.get(shop.id),
    reviewsProvider.getByShopId(shop.id),
  ]);

  const approvedReviews = reviews
    .filter((r) => r.status === "approved")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const totalViews = stats?.totalViews ?? 0;
  const viewsThisMonth = stats?.viewsThisMonth ?? 0;
  const viewsThisWeek = stats?.viewsThisWeek ?? 0;
  const lastViewedAt = stats?.lastViewedAt ?? "";
  const reviewCount = stats?.reviewCount ?? approvedReviews.length;
  const averageRating = stats?.averageRating ?? 0;

  return (
    <div className="space-y-10 max-w-5xl">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/shops"
            className="text-[12px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
          >
            ← All shops
          </Link>
          <h1
            className="mt-2 text-[28px] tracking-tight text-[var(--ink)]"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontWeight: 800,
            }}
          >
            {shop.name}
          </h1>
          <p className="mt-1 text-[13px] text-[var(--warm-grey)]">
            {shop.address.city} · {regionLabel(shop.region)}
          </p>
        </div>
        <Link
          href={`/admin/shops/${shop.id}/edit`}
          className="h-9 px-3 inline-flex items-center rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--sand)]/40"
        >
          Edit shop
        </Link>
      </header>

      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
          Visits
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <BigStat label="Total views" value={totalViews} />
          <BigStat label="Views this month" value={viewsThisMonth} />
          <BigStat label="Views this week" value={viewsThisWeek} />
        </div>
        <p className="mt-3 text-[12px] text-[var(--warm-grey)]">
          Last viewed: {formatDate(lastViewedAt)}
        </p>
      </section>

      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
          Reviews
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <BigStat label="Approved reviews" value={reviewCount} />
          <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
              Average rating
            </p>
            <p
              className="mt-3 text-[36px] leading-none tabular-nums text-[var(--ink)]"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontWeight: 800,
              }}
            >
              {reviewCount === 0 ? "—" : averageRating.toFixed(1)}
            </p>
            {reviewCount > 0 && (
              <div className="mt-2">
                <StarRating value={averageRating} size={16} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
          Approved reviews
        </h2>
        {approvedReviews.length === 0 ? (
          <p className="mt-4 text-[14px] text-[var(--warm-grey)]">
            No approved reviews yet.
          </p>
        ) : (
          <div className="mt-4 rounded-sm border border-[var(--sand)] bg-[var(--cream)] overflow-hidden">
            <table className="w-full text-[13px]">
              <thead className="bg-[var(--sand)]/40 text-left text-[11px] uppercase tracking-[0.14em] text-[var(--warm-grey)]">
                <tr>
                  <th className="px-4 py-2.5">Rating</th>
                  <th className="px-4 py-2.5">Title</th>
                  <th className="px-4 py-2.5">Reviewer</th>
                  <th className="px-4 py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--sand)]">
                {approvedReviews.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-2.5">
                      <StarRating value={r.rating} size={12} />
                    </td>
                    <td className="px-4 py-2.5 text-[var(--ink)]">{r.title}</td>
                    <td className="px-4 py-2.5 text-[var(--warm-grey)]">
                      {r.reviewerName}
                    </td>
                    <td className="px-4 py-2.5 text-[var(--warm-grey)] tabular-nums">
                      {formatDate(r.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function BigStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
        {label}
      </p>
      <p
        className="mt-3 text-[36px] leading-none tabular-nums text-[var(--ink)]"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        {value}
      </p>
    </div>
  );
}
