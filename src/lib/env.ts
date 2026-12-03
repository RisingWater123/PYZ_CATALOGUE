export type PublicEnvironment = { supabaseUrl?: string; supabasePublishableKey?: string };
type EnvironmentSource = Record<string, string | undefined>;

export function readPublicEnvironment(source: EnvironmentSource): PublicEnvironment {
  const url = source.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = source.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url && !key) return {};
  if (!url || !key)
    throw new Error("Set both public Supabase environment variables or leave both unset.");

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must be a valid absolute URL.");
  }
  if (parsedUrl.protocol !== "https:" && parsedUrl.hostname !== "localhost")
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must use HTTPS outside localhost.");
  return { supabaseUrl: parsedUrl.toString(), supabasePublishableKey: key };
}

export function getPublicEnvironment(): PublicEnvironment {
  return readPublicEnvironment(process.env);
}
