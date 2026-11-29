import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardWorkspace } from "./workspace";

export default async function Dashboard() {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login?next=/dashboard");
    return <DashboardWorkspace
      userId={user.id}
      displayName={String(user.user_metadata?.full_name || user.email || "Your workspace")}
    />;
  } catch {
    redirect("/login?next=/dashboard");
  }
}