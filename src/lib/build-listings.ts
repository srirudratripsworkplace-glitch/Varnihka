import { createClient } from "@supabase/supabase-js";
import { properties, type Property } from "./data";
export async function buildListings(): Promise<Property[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return properties;
  const client = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await client
    .from("properties")
    .select("*")
    .eq("published", true);
  if (error)
    throw new Error(
      "Unable to generate published property metadata. Check Supabase configuration.",
    );
  return data || [];
}
