import { PublicHeader } from "@/components/public/header";
import { PublicFooter } from "@/components/public/footer";
import { Toaster } from "@/components/ui/sonner";
import { SavedShopsProvider } from "@/components/directory/saved-shops-context";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SavedShopsProvider>
      <div className="min-h-dvh flex flex-col bg-[var(--cream)]">
        <PublicHeader />
        <main className="flex-1">{children}</main>
        <PublicFooter />
        <Toaster />
      </div>
    </SavedShopsProvider>
  );
}
