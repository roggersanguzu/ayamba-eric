import MoonLoader from "@/components/moon-loader";

export default function Loading() {
  return <main className="route-state moon-route-state" aria-busy="true"><MoonLoader title="Preparing the experience" message="Bringing the portfolio, selected work, and product systems into view."/></main>;
}
