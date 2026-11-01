import { redirect } from "next/navigation";
import AdminLogin from "@/components/admin-login";
import { isAdmin } from "@/lib/auth";

export const metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return <AdminLogin />;
}
