/** Lightweight streamed fallback while a CORE route is resolving or compiling. */
export default function CoreLoading() {
  return (
    <div className="core-loading" role="status" aria-live="polite">
      <span className="core-loading__brand"><i aria-hidden="true">K</i><span>KAFRIADA <small>CORE</small></span></span>
      <span className="core-loading__message">Opening your sports workspace…</span>
      <span className="core-loading__hero" aria-hidden="true" />
      <span className="core-loading__row" aria-hidden="true"><i /><i /><i /></span>
      <span className="core-loading__card" aria-hidden="true" />
      <span className="core-loading__card core-loading__card--short" aria-hidden="true" />
      <span className="sr-only">Loading KAFRIADA CORE</span>
    </div>
  );
}
