import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Runtime env that works everywhere the API routes run:
 * - Cloudflare Workers → dashboard vars/secrets via the request context
 * - `next dev` / `next start` → `.env*` files via process.env
 */
function workerEnv(): Record<string, string | undefined> {
  try {
    const ctx = getCloudflareContext();
    if (ctx?.env && typeof ctx.env === "object") {
      return ctx.env as Record<string, string | undefined>;
    }
  } catch {
    // No Workers context (local Node runtime) — fall through to process.env.
  }
  return {};
}

export function envVar(name: string): string | undefined {
  return workerEnv()[name] ?? process.env[name];
}
