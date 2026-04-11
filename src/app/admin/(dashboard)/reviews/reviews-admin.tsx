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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/directory/star-rating";
import type { ShopReview, Shop } from "@/lib/types";
import {
  approveReviewAction,
  flagReviewAction,
  rejectReviewAction,
  unapproveReviewAction,
} from "./actions";

type Status = ShopReview["status"];

interface Props {
  reviews: ShopReview[];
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

export function ReviewsAdmin({ reviews, shops }: Props) {
  const shopsById = useMemo(
    () => new Map(shops.map((s) => [s.id, s])),
    [shops]
  );
  const [pending, startTransition] = useTransition();
  const [rejecting, setRejecting] = useState<ShopReview | null>(null);
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");

  const grouped = useMemo(() => {
    const sortDesc = (a: ShopReview, b: ShopReview) =>
      b.createdAt.localeCompare(a.createdAt);
    return {
      pending: reviews.filter((r) => r.status === "pending").sort(sortDesc),
      approved: reviews.filter((r) => r.status === "approved").sort(sortDesc),
      rejected: reviews.filter((r) => r.status === "rejected").sort(sortDesc),
      flagged: reviews.filter((r) => r.status === "flagged").sort(sortDesc),
    };
  }, [reviews]);

  function approve(review: ShopReview) {
    startTransition(async () => {
      try {
        await approveReviewAction(review.id);
        toast.success("Review approved.");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not approve");
      }
    });
  }

  function flag(review: ShopReview) {
    startTransition(async () => {
      try {
        await flagReviewAction(review.id);
        toast.success("Flagged for follow-up.");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not flag");
      }
    });
  }

  function unapprove(review: ShopReview) {
    startTransition(async () => {
      try {
        await unapproveReviewAction(review.id);
        toast.success("Review moved back to pending.");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not un-approve");
      }
    });
  }

  function openReject(review: ShopReview) {
    setRejecting(review);
    setReason("");
    setNotes("");
  }

  function confirmReject() {
    if (!rejecting) return;
    const review = rejecting;
    startTransition(async () => {
      try {
        await rejectReviewAction(review.id, reason, notes);
        toast.success("Review rejected.");
        setRejecting(null);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not reject");
      }
    });
  }

  function ReviewCard({ review }: { review: ShopReview }) {
    const shop = shopsById.get(review.shopId);
    return (
      <article
        className={`rounded-sm border p-4 bg-[var(--cream)] ${
          review.status === "flagged"
            ? "border-amber-500"
            : "border-[var(--sand)]"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {shop ? (
              <Link
                href={`/shops/${shop.slug}`}
                className="text-[18px] tracking-tight text-[var(--ink)] hover:text-[var(--oxblood)]"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                  fontWeight: 700,
                }}
              >
                {shop.name}
              </Link>
            ) : (
              <span className="text-[18px] text-[var(--warm-grey)]">
                (shop removed)
              </span>
            )}
            <div className="mt-1.5">
              <StarRating value={review.rating} size={14} />
            </div>
          </div>
          <span className="text-[11px] text-[var(--warm-grey)] tabular-nums shrink-0">
            {formatDate(review.createdAt)}
          </span>
        </div>

        <h4 className="mt-3 text-[15px] font-semibold text-[var(--ink)]">
          {review.title}
        </h4>
        <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink)] whitespace-pre-line">
          {review.body}
        </p>

        <div className="mt-3 text-[12px] text-[var(--warm-grey)]">
          <span className="font-semibold text-[var(--ink)]">
            {review.reviewerName}
          </span>{" "}
          · <span>{review.reviewerEmail}</span>
          {review.visitedAt && <span> · visited {review.visitedAt}</span>}
        </div>

        {review.status === "rejected" && review.moderatorReason && (
          <p className="mt-3 text-[12px] text-[var(--warm-grey)] italic">
            Reason: {review.moderatorReason}
          </p>
        )}
        {review.adminNotes && (
          <p className="mt-1 text-[12px] text-[var(--warm-grey)] italic">
            Notes: {review.adminNotes}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2 justify-end">
          {review.status === "pending" && (
            <>
              <button
                type="button"
                disabled={pending}
                onClick={() => flag(review)}
                className="h-9 px-3 rounded-sm border border-amber-500 bg-[var(--cream)] text-[12px] font-semibold text-amber-700 hover:bg-amber-50 disabled:opacity-50"
              >
                Flag for follow-up
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => openReject(review)}
                className="h-9 px-3 rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[12px] font-semibold text-[var(--oxblood)] hover:bg-[var(--sand)] disabled:opacity-50"
              >
                Reject
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => approve(review)}
                className="h-9 px-4 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[12px] font-semibold disabled:opacity-60"
              >
                Approve
              </button>
            </>
          )}
          {review.status === "approved" && (
            <button
              type="button"
              disabled={pending}
              onClick={() => unapprove(review)}
              className="h-9 px-3 rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[12px] font-semibold text-[var(--ink)] hover:bg-[var(--sand)] disabled:opacity-50"
            >
              Un-approve
            </button>
          )}
          {review.status === "flagged" && (
            <>
              <button
                type="button"
                disabled={pending}
                onClick={() => openReject(review)}
                className="h-9 px-3 rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[12px] font-semibold text-[var(--oxblood)] hover:bg-[var(--sand)] disabled:opacity-50"
              >
                Reject
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => approve(review)}
                className="h-9 px-4 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[12px] font-semibold disabled:opacity-60"
              >
                Approve
              </button>
            </>
          )}
        </div>
      </article>
    );
  }

  function TabPanel({ list }: { list: ShopReview[] }) {
    if (list.length === 0) {
      return (
        <p className="py-12 text-center text-[14px] text-[var(--warm-grey)]">
          Nothing here.
        </p>
      );
    }
    return (
      <div className="space-y-3">
        {list.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
    );
  }

  function tabLabel(label: string, count: number) {
    return (
      <>
        {label}{" "}
        <span className="ml-1.5 tabular-nums text-[var(--warm-grey)]">
          ({count})
        </span>
      </>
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
          Reviews
        </h1>
        <p className="mt-1 text-[13px] text-[var(--warm-grey)]">
          Moderate visitor reviews before they appear publicly.
        </p>
      </header>

      <Tabs defaultValue={"pending" as Status}>
        <TabsList>
          <TabsTrigger value="pending">
            {tabLabel("Pending", grouped.pending.length)}
          </TabsTrigger>
          <TabsTrigger value="approved">
            {tabLabel("Approved", grouped.approved.length)}
          </TabsTrigger>
          <TabsTrigger value="rejected">
            {tabLabel("Rejected", grouped.rejected.length)}
          </TabsTrigger>
          <TabsTrigger value="flagged">
            {tabLabel("Flagged", grouped.flagged.length)}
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
        <TabsContent value="flagged" className="mt-6">
          <TabPanel list={grouped.flagged} />
        </TabsContent>
      </Tabs>

      <Dialog
        open={rejecting !== null}
        onOpenChange={(o) => {
          if (!o) setRejecting(null);
        }}
      >
        <DialogContent className="sm:max-w-md bg-[var(--cream)]">
          <DialogHeader>
            <DialogTitle
              className="text-[20px] text-[var(--ink)]"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontWeight: 700,
              }}
            >
              Reject this review
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="reject-reason">Reason (optional)</Label>
              <Textarea
                id="reject-reason"
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Off-topic, spam, abusive…"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reject-notes">Internal notes (optional)</Label>
              <Textarea
                id="reject-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Anything for the next moderator to know."
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRejecting(null)}
                className="h-10 px-4 rounded-sm border border-[var(--sand)] text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--sand)]/40"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={confirmReject}
                className="h-10 px-4 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold disabled:opacity-60"
              >
                {pending ? "Rejecting…" : "Reject review"}
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
