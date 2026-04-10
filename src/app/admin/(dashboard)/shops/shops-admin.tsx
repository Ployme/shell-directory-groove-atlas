"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  genreLabel,
  regionLabel,
  type Genre,
  type Region,
  type Shop,
} from "@/lib/types";
import { deleteShopAction, toggleFeaturedAction } from "./actions";

export function ShopsAdmin({ shops }: { shops: Shop[] }) {
  const router = useRouter();
  const [region, setRegion] = useState<string>("all");
  const [genre, setGenre] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [confirmDelete, setConfirmDelete] = useState<Shop | null>(null);
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return shops.filter((s) => {
      if (region !== "all" && s.region !== region) return false;
      if (genre !== "all" && !s.genres.includes(genre as Genre)) return false;
      if (q) {
        const hay = `${s.name} ${s.tagline} ${s.address.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [shops, region, genre, search]);

  function goEdit(id: string) {
    router.push(`/admin/shops/${id}/edit`);
  }

  function toggleFeatured(id: string) {
    startTransition(async () => {
      try {
        await toggleFeaturedAction(id);
        toast.success("Featured flag updated");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not update");
      }
    });
  }

  function handleDelete(shop: Shop) {
    startTransition(async () => {
      try {
        await deleteShopAction(shop.id);
        toast.success(`${shop.name} deleted`);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not delete");
      } finally {
        setConfirmDelete(null);
      }
    });
  }

  return (
    <>
      <header className="flex items-center justify-between">
        <div>
          <h1
            className="text-[28px] tracking-tight text-[var(--ink)]"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontWeight: 800,
            }}
          >
            Shops
          </h1>
          <p className="mt-1 text-[13px] text-[var(--warm-grey)]">
            Every shop in the directory.
          </p>
        </div>
        <Link
          href="/admin/shops/new/edit"
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold"
        >
          <Plus className="h-4 w-4" />
          Add shop
        </Link>
      </header>

      <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label className="text-[11px] uppercase tracking-[0.14em] text-[var(--warm-grey)]">
              Region
            </Label>
            <Select
              value={region}
              onValueChange={(v) => setRegion(v ?? "all")}
            >
              <SelectTrigger className="h-9 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All regions</SelectItem>
                {(Object.keys(REGION_LABELS) as Region[]).map((r) => (
                  <SelectItem key={r} value={r}>
                    {REGION_LABELS[r]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-[11px] uppercase tracking-[0.14em] text-[var(--warm-grey)]">
              Genre
            </Label>
            <Select value={genre} onValueChange={(v) => setGenre(v ?? "all")}>
              <SelectTrigger className="h-9 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All genres</SelectItem>
                {(Object.keys(GENRE_LABELS) as Genre[]).map((g) => (
                  <SelectItem key={g} value={g}>
                    {GENRE_LABELS[g]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="search"
              className="text-[11px] uppercase tracking-[0.14em] text-[var(--warm-grey)]"
            >
              Search
            </Label>
            <Input
              id="search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name, city, tagline…"
              className="h-9"
            />
          </div>
        </div>
      </div>

      <p className="text-[12px] text-[var(--warm-grey)] tabular-nums">
        {filtered.length} {filtered.length === 1 ? "shop" : "shops"}
      </p>

      <div className="rounded-sm border border-[var(--sand)] bg-[var(--cream)] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Genres</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead>Claimed</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-[14px] text-[var(--warm-grey)] py-12"
                >
                  No shops match these filters.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((s) => (
              <TableRow
                key={s.id}
                onClick={() => goEdit(s.id)}
                className="cursor-pointer hover:bg-[var(--sand)]/30"
              >
                <TableCell>
                  <div className="text-[13px] font-semibold text-[var(--ink)]">
                    {s.name}
                  </div>
                  <div className="text-[11px] text-[var(--warm-grey)] italic max-w-md truncate">
                    {s.tagline}
                  </div>
                </TableCell>
                <TableCell className="text-[13px] text-[var(--ink)]">
                  {regionLabel(s.region)}
                </TableCell>
                <TableCell className="text-[12px] text-[var(--warm-grey)]">
                  {s.genres.slice(0, 3).map(genreLabel).join(", ")}
                  {s.genres.length > 3 && (
                    <span className="ml-1 text-[var(--warm-grey)]">
                      +{s.genres.length - 3}
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  {s.featured ? (
                    <span className="inline-block h-2 w-2 rounded-full bg-[var(--mustard)]" />
                  ) : (
                    <span className="text-[var(--warm-grey)]/40">—</span>
                  )}
                </TableCell>
                <TableCell>
                  {s.claimed ? (
                    <span className="inline-block h-2 w-2 rounded-full bg-[var(--oxblood)]" />
                  ) : (
                    <span className="text-[var(--warm-grey)]/40">—</span>
                  )}
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <button
                          type="button"
                          aria-label="Actions"
                          className="h-8 w-8 inline-flex items-center justify-center rounded-sm text-[var(--warm-grey)] hover:bg-[var(--sand)]"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      }
                    />
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem
                        render={
                          <Link href={`/admin/shops/${s.id}/edit`}>Edit</Link>
                        }
                      />
                      <DropdownMenuItem
                        disabled={pending}
                        onClick={() => toggleFeatured(s.id)}
                      >
                        {s.featured ? "Unfeature" : "Feature"}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => setConfirmDelete(s)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog
        open={confirmDelete !== null}
        onOpenChange={(o) => !o && setConfirmDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {confirmDelete?.name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This removes the shop from the directory immediately. Claims
              referencing this shop will remain on file.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Back</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={pending}
              onClick={() => confirmDelete && handleDelete(confirmDelete)}
            >
              {pending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
