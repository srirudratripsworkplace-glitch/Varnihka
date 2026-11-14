import { createClient } from "@supabase/supabase-js";
export const configured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
export const supabase = configured
  ? createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    )
  : null;
export const business = {
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+917207887445",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "",
  whatsapp: process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "917207887445",
};
export function whatsapp(message: string) {
  return business.whatsapp
    ? `https://wa.me/${business.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    : "/contact/?channel=whatsapp";
}
