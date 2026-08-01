import BrandedLoader from "@/components/branded-loader";

export default function AdminLoading() {
  return <main className="branded-loading-page" aria-busy="true"><BrandedLoader compact/></main>;
}
