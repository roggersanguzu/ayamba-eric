"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "@/components/icons";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="route-state"><section className="route-state-card" aria-labelledby="error-title" aria-live="polite">
    <div className="route-state-mark" aria-hidden="true">!</div>
    <span className="section-index">TEMPORARY INTERRUPTION</span>
    <h1 id="error-title">The portfolio could not finish loading.</h1>
    <p>Your information is safe. Retry the request, or return to the portfolio and continue from there.</p>
    <div className="route-state-actions"><button className="button" onClick={reset}>Try again <RotateCcw size={18}/></button><Link className="admin-ghost" href="/">Return home</Link></div>
    {error.digest && <small className="error-reference">Reference: {error.digest}</small>}
  </section></main>;
}
