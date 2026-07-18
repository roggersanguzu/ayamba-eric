export default function MoonLoader({ title, message, compact = false }: { title: string; message: string; compact?: boolean }) {
  return <section className={`moon-loading ${compact ? "moon-loading-compact" : ""}`} role="status" aria-live="polite">
    <div className="moon-loader-visual" aria-hidden="true">
      <span className="moon-star star-a"/><span className="moon-star star-b"/><span className="moon-star star-c"/>
      <div className="moon-orbit-ring"><i/></div>
      <div className="moon-halo"/>
      <div className="moon-disc"><span/></div>
    </div>
    <div className="moon-loading-copy"><span className="section-index">PLEASE HOLD</span><h1>{title}</h1><p>{message}</p><div className="moon-loading-dots" aria-hidden="true"><i/><i/><i/></div></div>
  </section>;
}
