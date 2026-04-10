// Shared status badge for claims and submissions. Same colour map used on
// the dashboard, claim cards, and submission cards.

type Status = "pending" | "approved" | "rejected";

const TONE: Record<Status, { bg: string; fg: string; label: string }> = {
  pending: { bg: "#D9A44122", fg: "#7A5020", label: "Pending" },
  approved: { bg: "#3C5A3C22", fg: "#264026", label: "Approved" },
  rejected: { bg: "#8B1E2F22", fg: "#6B1723", label: "Rejected" },
};

export function StatusBadge({ status }: { status: Status }) {
  const t = TONE[status];
  return (
    <span
      className="inline-flex items-center rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap"
      style={{ background: t.bg, color: t.fg }}
    >
      {t.label}
    </span>
  );
}
