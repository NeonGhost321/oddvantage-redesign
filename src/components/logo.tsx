import { asset } from "../lib/asset";

/**
 * ApolloT3ch Inc. parent-company mark: the uploaded handwritten wordmark
 * extracted to a transparent PNG (white script, alpha preserved).
 */
export function ApolloLogo({
  className,
  alt = "ApolloT3ch Inc.",
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={asset("apollot3ch-logo.png")}
      alt={alt}
      className={`apollo-logo-img ${className ?? ""}`}
      decoding="async"
    />
  );
}

/** Compact "An ApolloT3ch Inc. company" endorsement for navs and heroes. */
export function ParentBrandPill({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[var(--ms-color-bg-elevated)]/80 px-3.5 py-1.5 backdrop-blur-md ${className ?? ""}`}
    >
      <ApolloLogo alt="" className="h-[1.15rem] w-auto" />
      <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
      <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[var(--ms-color-fg-muted)] whitespace-nowrap">
        An ApolloT3ch Inc. company
      </span>
    </span>
  );
}
