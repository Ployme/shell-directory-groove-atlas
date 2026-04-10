import { submissionsProvider } from "@/lib/providers";
import { SubmissionsAdmin } from "./submissions-admin";

export default async function StaffSubmissionsPage() {
  const submissions = await submissionsProvider.list();
  return (
    <div className="space-y-6 max-w-4xl">
      <SubmissionsAdmin submissions={submissions} />
    </div>
  );
}
