import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return <main className="route-state"><section className="route-state-card" aria-labelledby="not-found-title">
    <div className="route-state-mark" aria-hidden="true">404</div>
    <span className="section-index">PAGE NOT FOUND</span>
    <h1 id="not-found-title">This route does not lead anywhere.</h1>
    <p>The page may have moved, or the address may be incomplete. The portfolio and selected work are still available from the main page.</p>
    <div className="route-state-actions"><Link className="button" href="/">Return to portfolio <ArrowRight size={18}/></Link><Link className="admin-ghost" href="/#projects">View selected work</Link></div>
  </section></main>;
}
