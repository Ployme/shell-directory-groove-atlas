export default async function GenrePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1
        className="text-[40px] tracking-tight text-[var(--ink)]"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 800 }}
      >
        Genre: {slug}
      </h1>
      <p className="mt-3 text-[var(--warm-grey)]">
        Shops that lean into {slug}.
      </p>
    </section>
  );
}
