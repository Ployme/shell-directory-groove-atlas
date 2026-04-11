"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/directory/star-rating";
import type { ShopReview } from "@/lib/types";
import { submitReviewAction } from "./actions";

interface Props {
  shopId: string;
  shopName: string;
  reviews: ShopReview[];
}

const PAGE_SIZE = 5;

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function formatVisitDate(value: string): string {
  // Accept YYYY-MM or YYYY-MM-DD
  const [y, m] = value.split("-");
  if (!y || !m) return value;
  const d = new Date(Number(y), Number(m) - 1, 1);
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(d);
}

export function ReviewsBlock({ shopId, shopName, reviews }: Props) {
  const [pageCount, setPageCount] = useState(1);
  const visible = reviews.slice(0, pageCount * PAGE_SIZE);

  const total = reviews.length;
  const average =
    total === 0
      ? 0
      : Math.round(
          (reviews.reduce((sum, r) => sum + r.rating, 0) / total) * 10
        ) / 10;

  return (
    <section className="mt-20 pt-12 border-t border-[var(--sand)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
            Reviews
          </p>
          <h2
            className="mt-2 text-[28px] tracking-tight text-[var(--ink)]"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontWeight: 800,
            }}
          >
            What visitors say
          </h2>
        </div>
        <ReviewDialog shopId={shopId} shopName={shopName} />
      </div>

      <div className="mt-8 rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6 flex flex-wrap items-center gap-6">
        {total === 0 ? (
          <p className="text-[14px] text-[var(--warm-grey)]">
            No reviews yet — be the first to share your visit.
          </p>
        ) : (
          <>
            <div>
              <p
                className="text-[48px] leading-none text-[var(--ink)] tabular-nums"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                  fontWeight: 800,
                }}
              >
                {average.toFixed(1)}
              </p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-[var(--warm-grey)]">
                out of 5
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <StarRating value={average} size={20} />
              <p className="text-[13px] text-[var(--warm-grey)]">
                based on {total} {total === 1 ? "review" : "reviews"}
              </p>
            </div>
          </>
        )}
      </div>

      {visible.length > 0 && (
        <ul className="mt-8 space-y-5">
          {visible.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </ul>
      )}

      {visible.length < total && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setPageCount((c) => c + 1)}
            className="h-10 px-5 rounded-sm border border-[var(--oxblood)] text-[var(--oxblood)] hover:bg-[var(--oxblood)]/5 text-[13px] font-semibold"
          >
            Load more reviews
          </button>
        </div>
      )}
    </section>
  );
}

function ReviewCard({ review }: { review: ShopReview }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <li className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-5">
      <StarRating value={review.rating} size={16} />
      <h3
        className="mt-3 text-[18px] text-[var(--ink)] leading-tight"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 500,
        }}
      >
        {review.title}
      </h3>
      <p
        className={`mt-2 text-[15px] leading-relaxed text-[var(--ink)] ${
          expanded ? "" : "line-clamp-4"
        }`}
      >
        {review.body}
      </p>
      {!expanded && review.body.length > 200 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-2 text-[13px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
        >
          Read more →
        </button>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="text-[13px] text-[var(--warm-grey)]">
          {review.reviewerName}
        </p>
        <span className="text-[var(--warm-grey)]/60" aria-hidden>
          ·
        </span>
        <p className="text-[12px] text-[var(--warm-grey)]">
          {review.visitedAt && (
            <>Visited {formatVisitDate(review.visitedAt)} · </>
          )}
          Reviewed {formatDate(review.createdAt)}
        </p>
      </div>
    </li>
  );
}

function ReviewDialog({ shopId, shopName }: { shopId: string; shopName: string }) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [visitedAt, setVisitedAt] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pending, startTransition] = useTransition();

  function reset() {
    setRating(0);
    setHoverRating(0);
    setTitle("");
    setBody("");
    setVisitedAt("");
    setName("");
    setEmail("");
  }

  function submit() {
    startTransition(async () => {
      const result = await submitReviewAction({
        shopId,
        reviewerName: name,
        reviewerEmail: email,
        rating,
        title,
        body,
        visitedAt: visitedAt || undefined,
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success("Thanks — your review will appear after moderation.");
      reset();
      setOpen(false);
    });
  }

  const displayRating = hoverRating || rating;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="h-11 px-5 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold"
          >
            Leave a review
          </button>
        }
      />
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto bg-[var(--cream)]">
        <DialogHeader>
          <DialogTitle
            className="text-[22px] text-[var(--ink)]"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontWeight: 700,
            }}
          >
            Review {shopName}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Your rating</Label>
            <div
              className="flex gap-1"
              onMouseLeave={() => setHoverRating(0)}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${i} star${i === 1 ? "" : "s"}`}
                  onMouseEnter={() => setHoverRating(i)}
                  onClick={() => setRating(i)}
                  className="p-1"
                >
                  <Star
                    width={28}
                    height={28}
                    strokeWidth={1.5}
                    className={
                      i <= displayRating
                        ? "fill-[var(--oxblood)] text-[var(--oxblood)]"
                        : "fill-[var(--sand)] text-[var(--sand)]"
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rev-title">Title</Label>
            <Input
              id="rev-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={80}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rev-body">Your review</Label>
            <Textarea
              id="rev-body"
              rows={6}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              minLength={50}
              maxLength={1000}
              required
            />
            <p className="text-[11px] text-[var(--warm-grey)] tabular-nums">
              {body.length}/1000
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rev-visit">When did you visit? (optional)</Label>
            <Input
              id="rev-visit"
              type="month"
              value={visitedAt}
              onChange={(e) => setVisitedAt(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rev-name">Your name</Label>
            <Input
              id="rev-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rev-email">Your email</Label>
            <Input
              id="rev-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <p className="text-[11px] text-[var(--warm-grey)]">
              We&rsquo;ll only use this if we need to verify your review. It&rsquo;s
              never displayed publicly.
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-10 px-4 rounded-sm border border-[var(--sand)] text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--sand)]/40"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="h-10 px-5 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold disabled:opacity-60"
            >
              {pending ? "Submitting…" : "Submit review"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
