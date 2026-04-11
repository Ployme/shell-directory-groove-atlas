import { shopsProvider } from "@/lib/providers";
import { SavedShopsView } from "./saved-view";

export const metadata = {
  title: "Saved · Groove Atlas",
  description: "The shops you've bookmarked.",
};

export default async function SavedPage() {
  const shops = await shopsProvider.list();
  return (
    <div className="max-w-6xl mx-auto px-6 pt-12 pb-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--mustard)]">
        Your saved shops
      </p>
      <h1
        className="mt-3 text-[44px] md:text-[48px] tracking-tight text-[var(--ink)] leading-[1.05]"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        The shops you&rsquo;ve bookmarked
      </h1>

      <SavedShopsView shops={shops} />
    </div>
  );
}
