"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { StatusBadge } from "@/components/staff/status-badge";
import type { Claim, Shop } from "@/lib/types";
import { approveClaimAction, rejectClaimAction } from "./actions";

interface Props {
  claims: Claim[];
  shops: Shop[];
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function ClaimsAdmin({ claims, shops }: Props) {
  const shopsById = useMemo(() => new Map(shops.map((s) => [s.id, s])), [
    shops,
  ]);
  const [pending, startTransition] = useTransition();

  const grouped = useMemo(() => {
    return {
      pending: claims
        .filter((c) => c.status === "pending")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      approved: claims
        .filter((c) => c.status === "approved")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      rejected: claims
        .filter((c) => c.status === "rejected")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    };
  }, [claims]);

  function approve(claim: Claim) {
    startTransition(async () => {
      try {
        await approveClaimAction(claim.id);
        toast.success("Claim approved — shop marked as claimed.");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not approve");
      }
    });
  }
  function reject(claim: Claim) {
    startTransition(async () => {
      try {
        await rejectClaimAction(claim.id);
        toast.success("Claim rejected.");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not reject");
      }
    });
  }

  function ClaimCard({ claim }: { claim: Claim }) {
    const shop = shopsById.get(claim.shopId);
    return (
      <article className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {shop ? (
              <Link
                href={`/shops/${shop.slug}`}
                className="text-[20px] tracking-tight text-[var(--ink)] hover:text-[var(--oxblood)]"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                  fontWeight: 700,
                }}
              >
                {shop.name}
              </Link>
            ) : (
              <span
                className="text-[20px] tracking-tight text-[var(--warm-grey)]"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                  fontWeight: 700,
                }}
              >
                (shop removed)
              </span>
            )}
            <p className="mt-1 text-[13px] text-[var(--ink)]">
              <span className="font-semibold">{claim.claimantName}</span>{" "}
              <span className="text-[var(--warm-grey)]">
                · {claim.claimantRole}
              </span>
            </p>
            <p className="text-[12px] text-[var(--warm-grey)]">
              {claim.claimantEmail}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <StatusBadge status={claim.status} />
            <span className="text-[11px] text-[var(--warm-grey)] tabular-nums">
              {formatDate(claim.createdAt)}
            </span>
          </div>
        </div>

        {claim.message && (
          <blockquote className="mt-4 rounded-sm bg-[var(--sand)]/50 p-3 text-[13px] leading-relaxed text-[var(--ink)]">
            &ldquo;{claim.message}&rdquo;
          </blockquote>
        )}

        {claim.status === "pending" && (
          <div className="mt-4 flex gap-2 justify-end">
            <button
              type="button"
              disabled={pending}
              onClick={() => reject(claim)}
              className="h-9 px-3 rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[13px] font-semibold text-[var(--oxblood)] hover:bg-[var(--sand)] disabled:opacity-50"
            >
              Reject
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => approve(claim)}
              className="h-9 px-4 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold disabled:opacity-60"
            >
              Approve
            </button>
          </div>
        )}
      </article>
    );
  }

  function TabPanel({ list }: { list: Claim[] }) {
    if (list.length === 0) {
      return (
        <p className="py-12 text-center text-[14px] text-[var(--warm-grey)]">
          Nothing here.
        </p>
      );
    }
    return (
      <div className="space-y-3">
        {list.map((c) => (
          <ClaimCard key={c.id} claim={c} />
        ))}
      </div>
    );
  }

  return (
    <>
      <header>
        <h1
          className="text-[28px] tracking-tight text-[var(--ink)]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Claims
        </h1>
        <p className="mt-1 text-[13px] text-[var(--warm-grey)]">
          Verify shop owners.
        </p>
      </header>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending{" "}
            <span className="ml-1.5 tabular-nums text-[var(--warm-grey)]">
              ({grouped.pending.length})
            </span>
          </TabsTrigger>
          <TabsTrigger value="approved">
            Approved{" "}
            <span className="ml-1.5 tabular-nums text-[var(--warm-grey)]">
              ({grouped.approved.length})
            </span>
          </TabsTrigger>
          <TabsTrigger value="rejected">
            Rejected{" "}
            <span className="ml-1.5 tabular-nums text-[var(--warm-grey)]">
              ({grouped.rejected.length})
            </span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="mt-6">
          <TabPanel list={grouped.pending} />
        </TabsContent>
        <TabsContent value="approved" className="mt-6">
          <TabPanel list={grouped.approved} />
        </TabsContent>
        <TabsContent value="rejected" className="mt-6">
          <TabPanel list={grouped.rejected} />
        </TabsContent>
      </Tabs>
    </>
  );
}
