import { claimsProvider, shopsProvider } from "@/lib/providers";
import { ClaimsAdmin } from "./claims-admin";

export default async function StaffClaimsPage() {
  const [claims, shops] = await Promise.all([
    claimsProvider.list(),
    shopsProvider.list(),
  ]);

  return (
    <div className="space-y-6 max-w-4xl">
      <ClaimsAdmin claims={claims} shops={shops} />
    </div>
  );
}
