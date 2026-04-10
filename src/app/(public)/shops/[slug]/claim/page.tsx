export default async function ClaimShopPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <section className="max-w-2xl mx-auto px-6 py-16">
      <h1
        className="text-[36px] tracking-tight text-[var(--ink)]"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 800 }}
      >
        Claim {slug}
      </h1>
      <p className="mt-3 text-[var(--warm-grey)]">
        If you own or manage this shop, claim the listing to update its
        details.
      </p>
    </section>
  );
}
