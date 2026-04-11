import Link from "next/link";
import { BadgeCheck, Mail } from "lucide-react";
import { requireStaffSession } from "@/lib/auth/session";
import {
  claimsProvider,
  shopsProvider,
  statsProvider,
  submissionsProvider,
} from "@/lib/providers";
import { StatusBadge } from "@/components/staff/status-badge";
import { StarRating } from "@/components/directory/star-rating";
import { regionLabel } from "@/lib/types";

function greeting(): string {
  const hour = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "numeric",
    hour12: false,
  })
    .formatToParts(new Date())
    .find((p) => p.type === "hour");
  const h = hour ? Number(hour.value) : 9;
  if (h < 12) return "Morning";
  if (h < 18) return "Afternoon";
  return "Evening";
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

interface ActivityItem {
  kind: "claim" | "submission";
  createdAt: string;
  id: string;
  status: "pending" | "approved" | "rejected";
  line: string;
  href: string;
}

export default async function DashboardPage() {
  const [session, claims, submissions, shops, stats] = await Promise.all([
    requireStaffSession(),
    claimsProvider.list(),
    submissionsProvider.list(),
    shopsProvider.list(),
    statsProvider.list(),
  ]);

  const statsByShop = new Map(stats.map((s) => [s.shopId, s]));
  const viewsThisMonth = stats.reduce((sum, s) => sum + s.viewsThisMonth, 0);
  const mostViewed = [...shops]
    .map((shop) => ({ shop, stats: statsByShop.get(shop.id) }))
    .filter((x) => (x.stats?.viewsThisWeek ?? 0) > 0)
    .sort(
      (a, b) => (b.stats?.viewsThisWeek ?? 0) - (a.stats?.viewsThisWeek ?? 0)
    )
    .slice(0, 5);

  const firstName = session.name.split(" ")[0] ?? session.name;
  const shopsById = new Map(shops.map((s) => [s.id, s]));

  const pendingClaims = claims.filter((c) => c.status === "pending").length;
  const pendingSubmissions = submissions.filter((s) => s.status === "pending")
    .length;
  const claimedShops = shops.filter((s) => s.claimed).length;
  const totalShops = shops.length;

  const activity: ActivityItem[] = [
    ...claims.map<ActivityItem>((c) => {
      const shop = shopsById.get(c.shopId);
      return {
        kind: "claim",
        id: c.id,
        createdAt: c.createdAt,
        status: c.status,
        line: `${c.claimantName} claimed ${shop?.name ?? "an unknown shop"}`,
        href: "/admin/claims",
      };
    }),
    ...submissions.map<ActivityItem>((s) => ({
      kind: "submission",
      id: s.id,
      createdAt: s.createdAt,
      status: s.status,
      line: `New submission: ${s.shopName} in ${s.city}`,
      href: "/admin/submissions",
    })),
  ]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 10);

  return (
    <div className="space-y-10 max-w-6xl">
      <header>
        <h1
          className="text-[32px] tracking-tight text-[var(--ink)]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          {greeting()}, {firstName}
        </h1>
        <p className="mt-1 text-[14px] text-[var(--warm-grey)]">
          {new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/London",
            weekday: "long",
            day: "numeric",
            month: "long",
          }).format(new Date())}
        </p>
      </header>

      {/* Stat cards */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          label="Pending claims"
          value={pendingClaims}
          tone={pendingClaims > 0 ? "warn" : "muted"}
        />
        <StatCard
          label="Pending submissions"
          value={pendingSubmissions}
          tone={pendingSubmissions > 0 ? "warn" : "muted"}
        />
        <StatCard label="Claimed shops" value={claimedShops} />
        <StatCard label="Total shops" value={totalShops} />
        <StatCard label="Views this month" value={viewsThisMonth} />
      </section>

      {/* Recent activity */}
      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
          Recent activity
        </h2>
        {activity.length === 0 ? (
          <p className="mt-4 text-[14px] text-[var(--warm-grey)]">
            Nothing to review yet.
          </p>
        ) : (
          <ul className="mt-4 rounded-sm border border-[var(--sand)] bg-[var(--cream)] divide-y divide-[var(--sand)]">
            {activity.map((item) => {
              const Icon = item.kind === "claim" ? BadgeCheck : Mail;
              return (
                <li key={`${item.kind}-${item.id}`}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-[var(--sand)]/40 transition-colors"
                  >
                    <Icon className="h-4 w-4 text-[var(--warm-grey)] shrink-0" />
                    <span className="flex-1 min-w-0 text-[14px] text-[var(--ink)] truncate">
                      {item.line}
                    </span>
                    <StatusBadge status={item.status} />
                    <span className="text-[11px] text-[var(--warm-grey)] tabular-nums w-16 text-right">
                      {formatDate(item.createdAt)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Most viewed this week */}
      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--warm-grey)]">
          Most viewed shops this week
        </h2>
        {mostViewed.length === 0 ? (
          <p className="mt-4 text-[14px] text-[var(--warm-grey)]">
            No views recorded this week yet.
          </p>
        ) : (
          <ul className="mt-4 rounded-sm border border-[var(--sand)] bg-[var(--cream)] divide-y divide-[var(--sand)]">
            {mostViewed.map(({ shop, stats }) => (
              <li key={shop.id}>
                <Link
                  href={`/admin/shops/${shop.id}/analytics`}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-[var(--sand)]/40 transition-colors"
                >
                  <span
                    className="flex-1 min-w-0 text-[14px] text-[var(--ink)] truncate"
                    style={{
                      fontFamily: "var(--font-display), Georgia, serif",
                      fontWeight: 700,
                    }}
                  >
                    {shop.name}
                  </span>
                  <span className="text-[12px] text-[var(--warm-grey)] w-28 truncate">
                    {regionLabel(shop.region)}
                  </span>
                  <span className="flex items-center gap-1 w-24">
                    {stats && stats.reviewCount > 0 ? (
                      <>
                        <StarRating value={stats.averageRating} size={12} />
                        <span className="text-[11px] text-[var(--warm-grey)] tabular-nums">
                          {stats.averageRating.toFixed(1)}
                        </span>
                      </>
                    ) : (
                      <span className="text-[11px] text-[var(--warm-grey)]">
                        no reviews
                      </span>
                    )}
                  </span>
                  <span className="text-[14px] tabular-nums text-[var(--ink)] font-semibold w-12 text-right">
                    {stats?.viewsThisWeek ?? 0}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?: "default" | "muted" | "warn";
}) {
  return (
    <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
        {label}
      </p>
      <p
        className="mt-3 text-[36px] leading-none tabular-nums"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
          color:
            tone === "warn"
              ? "var(--oxblood)"
              : tone === "muted" && value === 0
              ? "var(--warm-grey)"
              : "var(--ink)",
        }}
      >
        {value}
      </p>
    </div>
  );
}
