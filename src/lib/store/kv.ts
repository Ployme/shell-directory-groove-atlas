import "server-only";

// Shared KV client + namespacing helper for the Groove Atlas stores.
//
// All keys are prefixed with `${NAMESPACE}:` so multiple Ployme shells can
// share one Upstash database without colliding. NAMESPACE defaults to
// 'groove' and can be overridden with KV_NAMESPACE in the environment.

export const NAMESPACE = process.env.KV_NAMESPACE ?? "groove";

console.log("[store] active namespace:", NAMESPACE);

let kvClient: import("@upstash/redis").Redis | null = null;
let kvChecked = false;

export function getKV() {
  if (kvChecked) return kvClient;
  kvChecked = true;

  const redisUrl =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const redisToken =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

  if (redisUrl && redisToken) {
    console.log(
      "[store] using KV naming:",
      process.env.UPSTASH_REDIS_REST_URL ? "upstash" : "kv"
    );
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { Redis } = require("@upstash/redis") as typeof import("@upstash/redis");
    kvClient = new Redis({ url: redisUrl, token: redisToken });
  } else {
    console.warn(
      "WARN: KV not configured, using in-memory store. Data will not persist across serverless instances."
    );
  }

  return kvClient;
}

export function namespaced(key: string): string {
  return `${NAMESPACE}:${key}`;
}
