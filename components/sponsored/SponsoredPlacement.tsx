import Link from "next/link";

export type SponsoredPlacementProps = {
  name: string;
  logoSrc: string;
  tagline: string;
  description?: string;
  reviewHref: string;
  visitUrl: string;
  /** Small uppercase label, e.g. "Featured Restaurant Software". */
  heading?: string;
  badgeLabel?: string;
  disclosure?: string;
  /** Set false to keep the config without rendering the banner. */
  enabled?: boolean;
};

const DEFAULT_DISCLOSURE =
  "Paid promotional placement. Editorial rankings and reviews remain independent.";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-3.5 text-sm font-semibold shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d4db3] focus-visible:ring-offset-2 sm:min-h-9 sm:px-3";

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M8 5H5.5A1.5 1.5 0 0 0 4 6.5v8A1.5 1.5 0 0 0 5.5 16h8a1.5 1.5 0 0 0 1.5-1.5V12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.5 4H16v5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 4 9 11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Compact paid placement. Renders only when explicitly enabled with a name, review, and visit URL. */
export function SponsoredPlacement({
  name,
  logoSrc,
  tagline,
  description,
  reviewHref,
  visitUrl,
  heading = "Featured software",
  badgeLabel = "Sponsored",
  disclosure = DEFAULT_DISCLOSURE,
  enabled = true,
}: SponsoredPlacementProps) {
  if (!enabled || name === "" || reviewHref === "" || visitUrl === "") return null;

  return (
    <aside
      aria-label={`${badgeLabel}: ${name}`}
      className="rounded-lg border border-[#c4b0e8] bg-[#f4effb] px-3 py-3.5 sm:px-4 sm:py-4"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[#6d4db3]">{heading}</p>
        <span className="shrink-0 rounded-md border border-[#6d4db3]/45 bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#6d4db3]">
          {badgeLabel}
        </span>
      </div>
      <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
          {/* Logo files are served from /public, same as the other roundup cards. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt=""
            className="h-10 w-10 shrink-0 rounded-md object-contain sm:h-12 sm:w-12"
          />
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold leading-tight text-brand">{name}</p>
            <p className="text-sm leading-snug text-brand">{tagline}</p>
            {description != null && description !== "" && (
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:shrink-0">
          <Link href={reviewHref} className={`${buttonClass} bg-[#6d4db3] text-white hover:bg-[#5c3f9c]`}>
            Read our review
          </Link>
          <a
            href={visitUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className={`${buttonClass} border border-[#6d4db3] bg-white text-[#6d4db3] hover:bg-[#f4effb]`}
          >
            Visit {name}
            <ExternalLinkIcon />
          </a>
        </div>
      </div>
      <p className="mt-2.5 text-[11px] leading-snug text-muted-foreground">{disclosure}</p>
    </aside>
  );
}
