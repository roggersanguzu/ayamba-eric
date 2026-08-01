import BrandedLoader from "@/components/branded-loader";

export default function Loading() {
  return <main className="branded-loading-page" aria-busy="true"><BrandedLoader/></main>;
}
