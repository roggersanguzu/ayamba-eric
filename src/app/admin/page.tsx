import { redirect } from "next/navigation";
import AdminDashboard from "@/components/admin-dashboard";
import { isAdmin } from "@/lib/auth";
import { getSiteData } from "@/lib/site-data";

export const metadata = { title: "Content studio", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const data = await getSiteData();
  return <AdminDashboard initialData={data}/>;
}
