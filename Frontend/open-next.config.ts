import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Content changes ship with redeploys, so the site is effectively static:
// prerendered routes are served from Workers Static Assets and time-based
// revalidation is intentionally unsupported (no R2/queue/tag-cache needed).
// If on-demand or time-based revalidation is ever required, swap this for
// r2-incremental-cache + do-queue per https://opennext.js.org/cloudflare/caching
// (cache interception must stay off: it does not work with PPR).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
