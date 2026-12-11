/** Calls the existing Supabase Edge Functions (apply-submit) used by the Lovable site. Public URL and anon key only. */
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(URL_ && KEY);

export async function invokeFunction<T>(name: string, body: unknown): Promise<{ data: T | null; error: string | null }> {
  if (!URL_ || !KEY) return { data: null, error: "The application is temporarily unavailable. Please try again soon." };
  try {
    const res = await fetch(`${URL_.replace(/\/$/, "")}/functions/v1/${name}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}` },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => null)) as (T & { error?: string }) | null;
    if (!res.ok) return { data: null, error: json && typeof json.error === "string" ? json.error : null };
    return { data: json, error: null };
  } catch {
    return { data: null, error: null };
  }
}
