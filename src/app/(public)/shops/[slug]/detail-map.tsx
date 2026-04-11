"use client";

import { ShopMap } from "@/components/directory/shop-map";

interface Props {
  latitude: number;
  longitude: number;
  shopName: string;
}

export function ShopDetailMap({ latitude, longitude, shopName }: Props) {
  return (
    <div className="mt-4">
      <ShopMap
        points={[
          {
            id: "self",
            slug: "",
            name: shopName,
            tagline: "",
            latitude,
            longitude,
            featured: false,
            genres: [],
          },
        ]}
        center={[latitude, longitude]}
        zoom={16}
        height={220}
        scrollWheelZoom={false}
        showAttribution={true}
      />
    </div>
  );
}
