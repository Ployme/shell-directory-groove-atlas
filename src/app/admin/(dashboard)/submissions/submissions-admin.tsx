"use client";

import { useMemo, useTransition } from "react";
import { toast } from "sonner";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { StatusBadge } from "@/components/staff/status-badge";
import type { Submission } from "@/lib/types";
import {
  approveSubmissionAction,
  rejectSubmissionAction,
} from "./actions";

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function SubmissionsAdmin({
  submissions,
}: {
  submissions: Submission[];
}) {
  const [pending, startTransition] = useTransition();

  const grouped = useMemo(
    () => ({
      pending: submissions
        .filter((s) => s.status === "pending")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      approved: submissions
        .filter((s) => s.status === "approved")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      rejected: submissions
        .filter((s) => s.status === "rejected")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    }),
    [submissions]
  );

  function approve(s: Submission) {
    startTransition(async () => {
      try {
        await approveSubmissionAction(s.id);
        toast.success("Submission approved.");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not approve");
      }
    });
  }
  function reject(s: Submission) {
    startTransition(async () => {
      try {
        await rejectSubmissionAction(s.id);
        toast.success("Submission rejected.");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not reject");
      }
    });
  }

  function Card({ submission }: { submission: Submission }) {
    return (
      <article className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2
              className="text-[20px] tracking-tight text-[var(--ink)]"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontWeight: 700,
              }}
            >
              {submission.shopName}
            </h2>
            <p className="text-[13px] text-[var(--warm-grey)]">
              {submission.city}
            </p>
            <p className="mt-2 text-[12px] text-[var(--warm-grey)]">
              Submitted by{" "}
              <span className="text-[var(--ink)] font-semibold">
                {submission.submitterName}
              </span>{" "}
              · {submission.submitterEmail}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <StatusBadge status={submission.status} />
            <span className="text-[11px] text-[var(--warm-grey)] tabular-nums">
              {formatDate(submission.createdAt)}
            </span>
          </div>
        </div>

        <blockquote className="mt-4 rounded-sm bg-[var(--sand)]/50 p-3 text-[13px] leading-relaxed text-[var(--ink)]">
          &ldquo;{submission.whyWorthIt}&rdquo;
        </blockquote>

        {submission.status === "pending" && (
          <div className="mt-4 flex gap-2 justify-end">
            <button
              type="button"
              disabled={pending}
              onClick={() => reject(submission)}
              className="h-9 px-3 rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[13px] font-semibold text-[var(--oxblood)] hover:bg-[var(--sand)] disabled:opacity-50"
            >
              Reject
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => approve(submission)}
              className="h-9 px-4 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold disabled:opacity-60"
            >
              Approve
            </button>
          </div>
        )}
      </article>
    );
  }

  function TabPanel({ list }: { list: Submission[] }) {
    if (list.length === 0) {
      return (
        <p className="py-12 text-center text-[14px] text-[var(--warm-grey)]">
          Nothing here.
        </p>
      );
    }
    return (
      <div className="space-y-3">
        {list.map((s) => (
          <Card key={s.id} submission={s} />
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
          Submissions
        </h1>
        <p className="mt-1 text-[13px] text-[var(--warm-grey)]">
          Shops readers think we should be writing about.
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
