import { SubmitShopForm } from "./submit-form";

export default function SubmitPage() {
  return (
    <div className="max-w-xl mx-auto px-6 pt-16 pb-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
        Suggest a shop
      </p>
      <h1
        className="mt-3 text-[40px] md:text-[48px] tracking-tight text-[var(--ink)] leading-[1.02]"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        Know a shop we should know about?
      </h1>
      <p className="mt-6 text-[17px] leading-relaxed text-[var(--ink)]">
        We visit every shop before we list it. Tell us what you know and
        we&apos;ll check it out next time we&apos;re in the area.
      </p>

      <SubmitShopForm />

      <p className="mt-6 text-[13px] text-[var(--warm-grey)] leading-relaxed">
        We read every submission. If we think a shop fits, we&apos;ll
        visit and write it up properly. If not, we&apos;ll reply to let
        you know why.
      </p>
    </div>
  );
}
