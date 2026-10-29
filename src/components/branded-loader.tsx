import Image from "next/image";

export default function BrandedLoader({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <section
      className={`branded-loading ${compact ? "is-compact" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="branded-spinner" aria-hidden="true">
        <span className="spinner-ring ring-outer" />
        <span className="spinner-ring ring-inner" />
        <div className="spinner-photo">
          <Image
            src="/images/eric-head.webp"
            alt=""
            fill
            priority
            sizes="140px"
          />
        </div>
        <i className="spinner-dot" />
      </div>
      <div className="branded-loading-copy">
        <b>Eric Ayamba</b>
        <span>Loading portfolio</span>
      </div>
    </section>
  );
}
