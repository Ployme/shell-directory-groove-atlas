import { requireCurator } from "@/lib/auth/session";
import { shopsProvider } from "@/lib/providers";
import { SettingsForms } from "./settings-forms";

const SECTIONS = [
  { id: "directory", label: "Directory" },
  { id: "team", label: "Editorial team" },
  { id: "categories", label: "Categories" },
  { id: "notifications", label: "Notifications" },
  { id: "billing", label: "Billing" },
] as const;

export default async function StaffSettingsPage() {
  await requireCurator();
  const shops = await shopsProvider.list();

  return (
    <div className="space-y-6 max-w-6xl">
      <header>
        <h1
          className="text-[28px] tracking-tight text-[var(--ink)]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Settings
        </h1>
      </header>

      <div className="rounded-sm border border-[var(--mustard)]/40 bg-[var(--mustard)]/10 px-3 py-2 text-[12px] text-[var(--ink)]">
        Demo settings — changes are not saved in this reference.
      </div>

      <div className="grid gap-8 lg:grid-cols-[200px_1fr]">
        <nav className="lg:sticky lg:top-6 lg:self-start">
          <ul className="space-y-1">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="block px-3 py-2 rounded-sm text-[14px] text-[var(--warm-grey)] hover:bg-[var(--sand)] hover:text-[var(--ink)] transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6 min-w-0">
          <SettingsForms activeShops={shops.length} />
        </div>
      </div>
    </div>
  );
}
