export type Property = {
  id: string;
  title: string;
  locality: string;
  city: string;
  state: string;
  district?: string;
  created_at?: string;
  type: string;
  price: number;
  area: number;
  unit: string;
  beds: number;
  image: string;
  featured: boolean;
  status: string;
  description: string;
  amenities: string[];
  demo?: boolean;
  builder?: { name: string; company: string; tagline?: string; description?: string; website?: string; logo?: string };
};
export function money(n: number) {
  const rupee = String.fromCharCode(8377);
  return n >= 10000000
    ? `${rupee}${(n / 10000000).toFixed(2).replace(/0$/, "")} Cr`
    : n >= 100000
      ? `${rupee}${(n / 100000).toFixed(0)} Lac`
      : `${rupee}${n.toLocaleString("en-IN")}`;
}
