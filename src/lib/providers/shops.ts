import "server-only";

import type { Shop } from "@/lib/types";
import type { QueryableDataProvider } from "./types";
import * as store from "@/lib/store/shops-store";

export type ShopsQuery = store.ShopsQuery;

class KvShopsProvider implements QueryableDataProvider<Shop, ShopsQuery> {
  readonly name = "kv-shops";
  list = store.getAllShops;
  get = store.getShopById;
  /** Resolve a shop by URL slug. */
  getBySlug = store.getShopBySlug;
  create = store.createShop;
  update = store.updateShop;
  delete = store.deleteShop;
  query = store.queryShops;
}

export const shopsProvider: QueryableDataProvider<Shop, ShopsQuery> & {
  getBySlug: typeof store.getShopBySlug;
} = new KvShopsProvider();
