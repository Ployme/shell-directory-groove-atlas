import "server-only";

import type { Claim } from "@/lib/types";
import type { DataProvider } from "./types";
import * as store from "@/lib/store/claims-store";

class KvClaimsProvider implements DataProvider<Claim> {
  readonly name = "kv-claims";
  list = store.getAllClaims;
  get = store.getClaimById;
  create = store.createClaim;
  update = store.updateClaim;
  delete = store.deleteClaim;
}

export const claimsProvider: DataProvider<Claim> = new KvClaimsProvider();
