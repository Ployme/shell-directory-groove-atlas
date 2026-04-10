export default async function StaffShopEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <h1
        className="text-[32px] tracking-tight text-[var(--ink)]"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 800 }}
      >
        Edit shop {id}
      </h1>
      <p className="mt-2 text-[14px] text-[var(--warm-grey)]">
        Edit name, address, hours, genres, vibes, blurb, and editorial flags.
      </p>
    </div>
  );
}
