import { PublicHeader } from "@/components/public/header";
import { PublicFooter } from "@/components/public/footer";
import { Toaster } from "@/components/ui/sonner";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--cream)]">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
      <Toaster />
    </div>
  );
}
