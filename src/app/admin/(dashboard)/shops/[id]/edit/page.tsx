import { notFound } from "next/navigation";
import { shopsProvider } from "@/lib/providers";
import { ShopEditor } from "./shop-editor";

export default async function StaffShopEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === "new") {
    return <ShopEditor mode={{ kind: "create" }} />;
  }
  const shop = await shopsProvider.get(id);
  if (!shop) notFound();
  return <ShopEditor mode={{ kind: "edit", shop }} />;
}
