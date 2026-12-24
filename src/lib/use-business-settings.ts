"use client";
import { useEffect, useState } from "react";
import { apiUrl, business } from "./business";

type BusinessSettings = typeof business & { name: string; address: string; websiteName: string };
export function useBusinessSettings(): BusinessSettings {
  const [settings, setSettings] = useState<BusinessSettings>({ ...business, name: "Varnika Properties", address: "", websiteName: "Landcart" });
  useEffect(() => {
    fetch(apiUrl("/settings"))
      .then((r) => r.ok ? r.json() : Promise.reject())
      .then((r) => setSettings((old) => ({ ...old, phone: r.data.phone || old.phone, whatsapp: r.data.whatsapp || old.whatsapp, email: r.data.email || old.email, name: r.data.business_name || old.name, address: r.data.address || old.address, websiteName: r.data.website_name || old.websiteName })))
      .catch(() => undefined);
  }, []);
  return settings;
}
