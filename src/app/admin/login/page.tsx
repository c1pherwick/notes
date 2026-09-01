import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/admin-login";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return <AdminLoginForm />;
}
