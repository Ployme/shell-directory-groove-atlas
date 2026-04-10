"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  GENRE_LABELS,
  REGION_LABELS,
  VIBE_LABELS,
  type Genre,
  type Region,
  type Vibe,
} from "@/lib/types";
import { demoSaveAction } from "./actions";

interface Props {
  activeShops: number;
}

const TEAM = [
  { name: "Jemima Whitcombe", role: "Editor" },
  { name: "Finn Ó Conchobhair", role: "Scotland & North" },
  { name: "Priya Bannerjee", role: "Reviews & research" },
];

export function SettingsForms({ activeShops }: Props) {
  return (
    <>
      <Section id="directory" title="Directory">
        <DirectoryForm />
      </Section>
      <Section id="team" title="Editorial team">
        <ul className="space-y-3">
          {TEAM.map((t) => (
            <li
              key={t.name}
              className="flex items-center justify-between rounded-sm border border-[var(--sand)] px-3 py-2"
            >
              <span className="text-[14px] text-[var(--ink)] font-semibold">
                {t.name}
              </span>
              <span className="text-[12px] text-[var(--warm-grey)]">
                {t.role}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12px] text-[var(--warm-grey)]">
          Team editing is not yet implemented in this reference shell.
        </p>
      </Section>
      <Section id="categories" title="Categories">
        <CategoriesSection />
      </Section>
      <Section id="notifications" title="Notifications">
        <NotificationsForm />
      </Section>
      <Section id="billing" title="Billing">
        <dl className="space-y-3 text-[14px]">
          <Row label="Plan" value="Editorial" />
          <Row label="Active shops" value={`${activeShops}`} />
          <Row label="Renewal" value="not applicable in this demo" />
        </dl>
      </Section>
    </>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6"
    >
      <h2
        className="text-[20px] tracking-tight text-[var(--ink)]"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function useDemoSave() {
  const [pending, startTransition] = useTransition();
  const save = () => {
    startTransition(async () => {
      const result = await demoSaveAction();
      if (result.success) toast.success("Saved (demo)");
    });
  };
  return { pending, save };
}

function SaveButton({
  pending,
  onClick,
}: {
  pending: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={pending}
      onClick={onClick}
      className="h-9 px-4 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold disabled:opacity-60"
    >
      {pending ? "Saving…" : "Save"}
    </button>
  );
}

function DirectoryForm() {
  const [name, setName] = useState("Groove Atlas");
  const [tagline, setTagline] = useState("The record shops worth the detour.");
  const [meta, setMeta] = useState(
    "A hand-picked directory of the best independent record shops across the UK."
  );
  const [contact, setContact] = useState("hello@groovealtlas.co");
  const { pending, save } = useDemoSave();

  return (
    <div className="space-y-4">
      <Field label="Name">
        <Input value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label="Tagline">
        <Input value={tagline} onChange={(e) => setTagline(e.target.value)} />
      </Field>
      <Field label="About-page meta description">
        <Textarea
          rows={3}
          value={meta}
          onChange={(e) => setMeta(e.target.value)}
        />
      </Field>
      <Field label="Curator contact">
        <Input
          type="email"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
      </Field>
      <div className="pt-2 flex justify-end">
        <SaveButton pending={pending} onClick={save} />
      </div>
    </div>
  );
}

function CategoriesSection() {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--warm-grey)]">
          Regions
        </h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {(Object.keys(REGION_LABELS) as Region[]).map((r) => (
            <li
              key={r}
              className="inline-flex items-center rounded-sm bg-[var(--sand)] text-[var(--ink)] text-[12px] font-medium px-2.5 py-1"
            >
              {REGION_LABELS[r]}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--warm-grey)]">
          Genres
        </h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {(Object.keys(GENRE_LABELS) as Genre[]).map((g) => (
            <li
              key={g}
              className="inline-flex items-center rounded-sm bg-[var(--sand)] text-[var(--ink)] text-[12px] font-medium px-2.5 py-1"
            >
              {GENRE_LABELS[g]}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--warm-grey)]">
          Vibes
        </h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {(Object.keys(VIBE_LABELS) as Vibe[]).map((v) => (
            <li
              key={v}
              className="inline-flex items-center rounded-sm bg-[var(--sand)] text-[var(--ink)] text-[12px] font-medium px-2.5 py-1"
            >
              {VIBE_LABELS[v]}
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        disabled
        className="h-9 px-3 rounded-sm border border-dashed border-[var(--sand)] bg-[var(--cream)] text-[12px] text-[var(--warm-grey)] cursor-not-allowed"
      >
        Add category (coming soon)
      </button>
    </div>
  );
}

function NotificationsForm() {
  const [newSubmissions, setNewSubmissions] = useState(true);
  const [newClaims, setNewClaims] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [monthlyReport, setMonthlyReport] = useState(true);
  const { pending, save } = useDemoSave();

  return (
    <div className="space-y-3">
      <Toggle
        label="New submissions"
        description="Email whenever a reader submits a shop."
        checked={newSubmissions}
        onChange={setNewSubmissions}
      />
      <Toggle
        label="New claims"
        description="Email whenever an owner requests a claim."
        checked={newClaims}
        onChange={setNewClaims}
      />
      <Toggle
        label="Weekly digest"
        description="Monday morning round-up for the whole team."
        checked={weeklyDigest}
        onChange={setWeeklyDigest}
      />
      <Toggle
        label="Monthly report"
        description="Editorial metrics at the start of each month."
        checked={monthlyReport}
        onChange={setMonthlyReport}
      />
      <div className="pt-2 flex justify-end">
        <SaveButton pending={pending} onClick={save} />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <dt className="w-36 text-[var(--warm-grey)]">{label}</dt>
      <dd className="text-[var(--ink)] tabular-nums">{value}</dd>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-sm border border-[var(--sand)] px-3 py-2">
      <div>
        <div className="text-[13px] font-semibold text-[var(--ink)]">
          {label}
        </div>
        <div className="text-[11px] text-[var(--warm-grey)]">{description}</div>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
