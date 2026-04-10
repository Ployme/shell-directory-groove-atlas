export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1
        className="text-[40px] tracking-tight text-[var(--ink)]"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 800 }}
      >
        About
      </h1>
      <p className="mt-3 text-[var(--warm-grey)]">
        Why we built Groove Atlas, who we are, and how we pick the shops.
      </p>
    </section>
  );
}
