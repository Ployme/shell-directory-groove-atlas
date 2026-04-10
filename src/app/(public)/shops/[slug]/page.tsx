export default async function ShopDetailPage({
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
        Shop: {slug}
      </h1>
      <p className="mt-3 text-[var(--warm-grey)]">
        Detail page for the &ldquo;{slug}&rdquo; record shop.
      </p>
    </section>
  );
}
