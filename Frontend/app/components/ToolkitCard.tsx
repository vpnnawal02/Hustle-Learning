import Link from "next/link";
import type { ToolkitResource } from "./toolkit";

export default function ToolkitCard({
  resource,
  featured = false,
}: {
  resource: ToolkitResource;
  featured?: boolean;
}) {
  const Icon = resource.icon;
  if (featured) {
    return (
      <article className="flex h-full min-w-0 flex-col rounded-lg bg-accent p-5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-brand-navy text-white">
          <Icon size={20} strokeWidth={2} aria-hidden="true" />
        </span>
        <h3 className="mt-3 text-base font-bold text-brand-navy">
          {resource.title}
        </h3>
        <p className="mt-1 text-sm leading-[1.55] text-brand-navy/75">
          {resource.description}
        </p>
        <div className="mt-auto pt-4">
          <Link
            href="/subscribe"
            aria-label={`Get access to ${resource.title}`}
            className="inline-flex h-11 w-full items-center justify-center rounded bg-brand-navy px-6 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] active:opacity-80"
          >
            Get Access
          </Link>
        </div>
      </article>
    );
  }
  return (
    <article className="flex h-full min-w-0 flex-col rounded-lg border border-border bg-surface p-5">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-brand-navy text-brand-white">
        <Icon size={20} strokeWidth={2} aria-hidden="true" />
      </span>
      <h3 className="mt-3 text-base font-bold text-text-primary">
        {resource.title}
      </h3>
      <p className="mt-1 text-sm leading-[1.55] text-text-secondary">
        {resource.description}
      </p>
      <div className="mt-auto pt-4">
        <Link
          href="/subscribe"
          aria-label={`Get access to ${resource.title}`}
          className="inline-flex h-11 w-full items-center justify-center rounded bg-accent px-6 text-sm font-semibold text-on-accent transition-all duration-200 hover:bg-accent-hover hover:shadow-[0_10px_24px_rgba(255,205,69,0.45)] active:scale-[0.98] active:bg-accent-pressed"
        >
          Get Access
        </Link>
      </div>
    </article>
  );
}
