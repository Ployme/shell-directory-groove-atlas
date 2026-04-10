export default function DashboardPage() {
  return (
    <div>
      <h1
        className="text-[32px] tracking-tight text-[var(--ink)]"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 800 }}
      >
        Dashboard
      </h1>
      <p className="mt-2 text-[14px] text-[var(--warm-grey)]">
        Editorial overview — pending claims, new submissions, recently
        edited shops.
      </p>
    </div>
  );
}
