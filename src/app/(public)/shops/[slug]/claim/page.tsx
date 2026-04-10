import Link from "next/link";
import { notFound } from "next/navigation";
import { shopsProvider } from "@/lib/providers";
import { ClaimShopForm } from "./claim-form";

export default async function ClaimShopPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = await shopsProvider.getBySlug(slug);
  if (!shop) notFound();

  return (
    <div className="max-w-xl mx-auto px-6 pt-12 pb-24">
      <Link
        href={`/shops/${shop.slug}`}
        className="text-[13px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
      >
        ← Back to {shop.name}
      </Link>

      <div className="mt-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
          Claim listing
        </p>
        <h1
          className="mt-3 text-[40px] md:text-[48px] tracking-tight text-[var(--ink)] leading-[1.02]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Is &lsquo;{shop.name}&rsquo; your shop?
        </h1>
        <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink)]">
          Claim this listing to manage the information directly. Once
          verified, you can update hours, add photos, and respond to
          submissions.
        </p>
      </div>

      {shop.claimed ? (
        <div className="mt-10 rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6">
          <p className="text-[15px] leading-relaxed text-[var(--ink)]">
            This listing is already claimed. If you believe this is in
            error, email{" "}
            <a
              href="mailto:hello@groovealtlas.co"
              className="text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
            >
              hello@groovealtlas.co
            </a>
            .
          </p>
        </div>
      ) : (
        <ClaimShopForm shopId={shop.id} />
      )}
    </div>
  );
}
