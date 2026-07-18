import MoonLoader from "@/components/moon-loader";

export default function AdminLoading() {
  return <main className="admin-page admin-moon-loading" aria-busy="true"><MoonLoader compact title="Opening the content studio" message="Synchronizing your secure portfolio workspace."/></main>;
}
