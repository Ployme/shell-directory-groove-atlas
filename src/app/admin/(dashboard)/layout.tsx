import { requireStaffSession } from "@/lib/auth/session";
import { StaffSidebar } from "@/components/staff/sidebar";
import { StaffTopbar } from "@/components/staff/topbar";
import { Toaster } from "@/components/ui/sonner";

export default async function StaffDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireStaffSession();

  return (
    <div className="flex h-dvh bg-[var(--cream)]">
      <StaffSidebar
        name={session.name}
        email={session.email}
        role={session.role}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <StaffTopbar />
        <main className="flex-1 overflow-y-auto bg-[var(--sand)]/30 p-6">
          {children}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
