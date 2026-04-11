"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  GENRE_LABELS,
  REGION_LABELS,
  VIBE_LABELS,
  type Genre,
  type OpeningDay,
  type Region,
  type Shop,
  type Vibe,
} from "@/lib/types";
import {
  createShopAction,
  deleteShopAction,
  updateShopAction,
} from "../../actions";

interface Props {
  mode: { kind: "create" } | { kind: "edit"; shop: Shop };
}

const DAYS: { key: OpeningDay["day"]; label: string }[] = [
  { key: "mon", label: "Monday" },
  { key: "tue", label: "Tuesday" },
  { key: "wed", label: "Wednesday" },
  { key: "thu", label: "Thursday" },
  { key: "fri", label: "Friday" },
  { key: "sat", label: "Saturday" },
  { key: "sun", label: "Sunday" },
];

interface DayState {
  enabled: boolean;
  open: string;
  close: string;
}

function initialDayState(hours: OpeningDay[]): Record<string, DayState> {
  const map: Record<string, DayState> = {};
  for (const { key } of DAYS) {
    const w = hours.find((h) => h.day === key);
    if (w && w.open && w.close) {
      map[key] = { enabled: true, open: w.open, close: w.close };
    } else {
      map[key] = { enabled: false, open: "10:00", close: "18:00" };
    }
  }
  return map;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ShopEditor({ mode }: Props) {
  const editing = mode.kind === "edit" ? mode.shop : null;

  const [name, setName] = useState(editing?.name ?? "");
  const [slug, setSlug] = useState(editing?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!editing);
  const [region, setRegion] = useState<Region>(editing?.region ?? "london");
  const [line1, setLine1] = useState(editing?.address.line1 ?? "");
  const [line2, setLine2] = useState(editing?.address.line2 ?? "");
  const [city, setCity] = useState(editing?.address.city ?? "");
  const [postcode, setPostcode] = useState(editing?.address.postcode ?? "");
  const [phone, setPhone] = useState(editing?.phone ?? "");
  const [website, setWebsite] = useState(editing?.website ?? "");
  const [yearOpened, setYearOpened] = useState(
    editing?.yearOpened ? String(editing.yearOpened) : ""
  );
  const [tagline, setTagline] = useState(editing?.tagline ?? "");
  const [blurb, setBlurb] = useState(editing?.blurb ?? "");
  const [genres, setGenres] = useState<Genre[]>(editing?.genres ?? []);
  const [vibes, setVibes] = useState<Vibe[]>(editing?.vibes ?? []);
  const [days, setDays] = useState(() =>
    initialDayState(editing?.openingHours ?? [])
  );
  const [featured, setFeatured] = useState<boolean>(
    editing?.featured ?? false
  );
  const [claimed, setClaimed] = useState<boolean>(editing?.claimed ?? false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleNameChange(v: string) {
    setName(v);
    if (!slugTouched) setSlug(slugify(v));
  }

  function toggleGenre(g: Genre) {
    setGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    );
  }
  function toggleVibe(v: Vibe) {
    setVibes((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );
  }
  function setDay(key: OpeningDay["day"], patch: Partial<DayState>) {
    setDays((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  }

  function buildHours(): OpeningDay[] {
    return DAYS.map((d) => {
      const state = days[d.key];
      return state.enabled
        ? { day: d.key, open: state.open, close: state.close }
        : { day: d.key, open: null, close: null };
    });
  }

  function save() {
    const input = {
      name,
      slug: slug || slugify(name),
      region,
      line1,
      line2,
      city,
      postcode,
      phone,
      website,
      yearOpened,
      tagline,
      blurb,
      genres,
      vibes,
      openingHours: buildHours(),
      featured,
      claimed,
    };
    startTransition(async () => {
      try {
        if (mode.kind === "create") {
          await createShopAction(input);
          toast.success("Shop created");
        } else {
          await updateShopAction(mode.shop.id, input);
          toast.success("Shop updated");
        }
      } catch (e) {
        // `redirect()` throws — that's the success path, so only report
        // if we got something else.
        const msg = e instanceof Error ? e.message : "Could not save";
        if (!/NEXT_REDIRECT/.test(msg)) {
          toast.error(msg);
        }
      }
    });
  }

  function handleDelete() {
    if (mode.kind !== "edit") return;
    startTransition(async () => {
      try {
        await deleteShopAction(mode.shop.id);
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Could not delete";
        if (!/NEXT_REDIRECT/.test(msg)) {
          toast.error(msg);
        }
      } finally {
        setConfirmDelete(false);
      }
    });
  }

  const title = mode.kind === "create" ? "New shop" : editing?.name;

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href="/admin/shops"
        className="text-[13px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
      >
        ← All shops
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1
            className="text-[28px] tracking-tight text-[var(--ink)]"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontWeight: 800,
            }}
          >
            {title}
          </h1>
          <p className="mt-1 text-[13px] text-[var(--warm-grey)]">
            {mode.kind === "create"
              ? "Add a new shop to the directory."
              : "Edit this shop's listing."}
          </p>
        </div>
        {mode.kind === "edit" && (
          <Link
            href={`/admin/shops/${mode.shop.id}/analytics`}
            className="h-9 px-3 inline-flex items-center rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--sand)]/40"
          >
            View analytics
          </Link>
        )}
      </header>

      <section className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6 space-y-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
          Basic info
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
              }}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Region</Label>
            <Select
              value={region}
              onValueChange={(v) => setRegion((v as Region) ?? "london")}
            >
              <SelectTrigger className="h-9 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(REGION_LABELS) as Region[]).map((r) => (
                  <SelectItem key={r} value={r}>
                    {REGION_LABELS[r]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="yearOpened">Year opened</Label>
            <Input
              id="yearOpened"
              type="number"
              inputMode="numeric"
              min="1900"
              max={new Date().getFullYear()}
              value={yearOpened}
              onChange={(e) => setYearOpened(e.target.value)}
              className="tabular-nums"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="line1">Address line 1</Label>
          <Input
            id="line1"
            value={line1}
            onChange={(e) => setLine1(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="line2">Address line 2</Label>
          <Input
            id="line2"
            value={line2}
            onChange={(e) => setLine2(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="postcode">Postcode</Label>
            <Input
              id="postcode"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://"
            />
          </div>
        </div>
      </section>

      <section className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6 space-y-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
          Editorial
        </h2>
        <div className="space-y-1.5">
          <Label htmlFor="tagline">Tagline</Label>
          <Input
            id="tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="One-line editorial hook"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="blurb">Blurb</Label>
          <Textarea
            id="blurb"
            rows={10}
            value={blurb}
            onChange={(e) => setBlurb(e.target.value)}
            placeholder="Two or three paragraphs in editorial voice."
          />
        </div>
      </section>

      <section className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6 space-y-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
          Genres
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {(Object.keys(GENRE_LABELS) as Genre[]).map((g) => (
            <label
              key={g}
              className="flex items-center gap-2 text-[13px] text-[var(--ink)]"
            >
              <Checkbox
                checked={genres.includes(g)}
                onCheckedChange={() => toggleGenre(g)}
              />
              <span>{GENRE_LABELS[g]}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6 space-y-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
          Vibes
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {(Object.keys(VIBE_LABELS) as Vibe[]).map((v) => (
            <label
              key={v}
              className="flex items-center gap-2 text-[13px] text-[var(--ink)]"
            >
              <Checkbox
                checked={vibes.includes(v)}
                onCheckedChange={() => toggleVibe(v)}
              />
              <span>{VIBE_LABELS[v]}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6 space-y-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
          Opening hours
        </h2>
        <div className="rounded-sm border border-[var(--sand)] divide-y divide-[var(--sand)]">
          {DAYS.map((d) => {
            const state = days[d.key];
            return (
              <div
                key={d.key}
                className="flex items-center justify-between gap-3 px-3 py-2"
              >
                <div className="flex items-center gap-3 min-w-[140px]">
                  <Switch
                    checked={state.enabled}
                    onCheckedChange={(v) => setDay(d.key, { enabled: v })}
                  />
                  <span className="text-[13px] text-[var(--ink)]">
                    {d.label}
                  </span>
                </div>
                {state.enabled ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="time"
                      value={state.open}
                      onChange={(e) =>
                        setDay(d.key, { open: e.target.value })
                      }
                      className="h-8 w-[110px] tabular-nums"
                    />
                    <span className="text-[12px] text-[var(--warm-grey)]">
                      to
                    </span>
                    <Input
                      type="time"
                      value={state.close}
                      onChange={(e) =>
                        setDay(d.key, { close: e.target.value })
                      }
                      className="h-8 w-[110px] tabular-nums"
                    />
                  </div>
                ) : (
                  <span className="text-[12px] text-[var(--warm-grey)]">
                    Closed
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6 space-y-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--warm-grey)]">
          Flags
        </h2>
        <label className="flex items-center justify-between rounded-sm border border-[var(--sand)] px-4 py-3">
          <div>
            <div className="text-[13px] font-semibold text-[var(--ink)]">
              Featured
            </div>
            <div className="text-[11px] text-[var(--warm-grey)]">
              Featured shops show up on the home page.
            </div>
          </div>
          <Switch checked={featured} onCheckedChange={setFeatured} />
        </label>
        <label className="flex items-center justify-between rounded-sm border border-[var(--sand)] px-4 py-3">
          <div>
            <div className="text-[13px] font-semibold text-[var(--ink)]">
              Claimed
            </div>
            <div className="text-[11px] text-[var(--warm-grey)]">
              An owner has verified the listing.
            </div>
          </div>
          <Switch checked={claimed} onCheckedChange={setClaimed} />
        </label>
      </section>

      <div className="flex items-center justify-between pt-2">
        {mode.kind === "edit" ? (
          <button
            type="button"
            disabled={pending}
            onClick={() => setConfirmDelete(true)}
            className="text-[13px] font-semibold text-[var(--oxblood)] hover:underline disabled:opacity-50"
          >
            Delete shop
          </button>
        ) : (
          <span />
        )}
        <div className="flex gap-2">
          <Link
            href="/admin/shops"
            className="inline-flex items-center justify-center h-10 px-4 rounded-sm border border-[var(--sand)] bg-[var(--cream)] text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--sand)]"
          >
            Cancel
          </Link>
          <button
            type="button"
            disabled={pending}
            onClick={save}
            className="inline-flex items-center justify-center h-10 px-5 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save shop"}
          </button>
        </div>
      </div>

      <AlertDialog
        open={confirmDelete}
        onOpenChange={(o) => !o && setConfirmDelete(false)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {editing?.name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              The shop disappears from the directory immediately. Any claims
              referencing it stay on file.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Back</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={pending}
              onClick={handleDelete}
            >
              {pending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
