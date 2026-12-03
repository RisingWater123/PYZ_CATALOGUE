import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getAdminAccess() {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") {
    return { status: "unauthenticated" as const };
  }

  const { data: mapping, error: mappingError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (mappingError || !mapping) {
    return { status: "unauthorized" as const };
  }

  return { status: "authorized" as const, userId };
}
