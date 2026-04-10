import { shopsProvider } from "@/lib/providers";
import { ShopsAdmin } from "./shops-admin";

export default async function StaffShopsPage() {
  const shops = await shopsProvider.list();

  return (
    <div className="space-y-6 max-w-6xl">
      <ShopsAdmin shops={shops} />
    </div>
  );
}
