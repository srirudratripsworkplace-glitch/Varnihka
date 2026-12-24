export const categories = [
  "Residential Land",
  "Agricultural Land",
  "Open Plots",
  "Independent Houses",
  "Apartments",
  "Commercial Properties",
  "Other",
];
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
export const photo = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
export const heroImage = photo("photo-1600585154340-be6161a56a0c", 2400);
export const properties: Property[] = [
  [
    "VP-1001",
    "A quieter kind of luxury",
    "Kokapet",
    "Hyderabad",
    "Telangana",
    "Villas",
    48500000,
    4200,
    "sq ft",
    4,
    "photo-1600596542815-ffad4c1539a9",
  ],
  [
    "VP-1002",
    "Room to build your tomorrow",
    "Shankarpally",
    "Hyderabad",
    "Telangana",
    "Residential Plots",
    7200000,
    2400,
    "sq ft",
    0,
    "photo-1500382017468-9049fed747ef",
  ],
  [
    "VP-1003",
    "Above the everyday",
    "Whitefield",
    "Bengaluru",
    "Karnataka",
    "Flats & Apartments",
    14500000,
    1850,
    "sq ft",
    3,
    "photo-1600607687939-ce8a6c25118c",
  ],
  [
    "VP-1004",
    "Your own green escape",
    "Pollachi",
    "Coimbatore",
    "Tamil Nadu",
    "Agricultural Land",
    12500000,
    3.5,
    "acres",
    0,
    "photo-1472396961693-142e6e269027",
  ],
  [
    "VP-1005",
    "A place to put down roots",
    "ECR",
    "Chennai",
    "Tamil Nadu",
    "Independent Houses",
    22500000,
    2850,
    "sq ft",
    4,
    "photo-1600047509807-ba8f99d2cdde",
  ],
  [
    "VP-1006",
    "Space for your next chapter",
    "Gachibowli",
    "Hyderabad",
    "Telangana",
    "Commercial Properties",
    18000000,
    2100,
    "sq ft",
    0,
    "photo-1497366754035-f200968a6e72",
  ],
  [
    "VP-1007",
    "An open canvas of possibility",
    "Devanahalli",
    "Bengaluru",
    "Karnataka",
    "Open Land",
    9500000,
    1,
    "acres",
    0,
    "photo-1470770841072-f978cf4d019e",
  ],
  [
    "VP-1008",
    "Life, beautifully elevated",
    "Baner",
    "Pune",
    "Maharashtra",
    "Flats & Apartments",
    11500000,
    1450,
    "sq ft",
    3,
    "photo-1600210492486-724fe5c67fb0",
  ],
  [
    "VP-1009",
    "A home with a different pace",
    "Kompally",
    "Hyderabad",
    "Telangana",
    "Villas",
    29500000,
    3200,
    "sq ft",
    4,
    "photo-1613977257363-707ba9348227",
  ],
].map((r, i) => ({
  id: r[0] as string,
  title: r[1] as string,
  locality: r[2] as string,
  city: r[3] as string,
  state: r[4] as string,
  type: r[5] as string,
  price: r[6] as number,
  area: r[7] as number,
  unit: r[8] as string,
  beds: r[9] as number,
  image: photo(r[10] as string),
  featured: i < 3,
  status: "Available",
  demo: true,
  description:
    "An illustrative property created to help you explore the Varnikha experience. Thoughtfully located with space to make your own. Contact our team to discuss your requirements and discover real opportunities. This is property inspiration, not a verified property offered for sale.",
  amenities: [
    "Road access",
    "Well-connected locality",
    "Site visit on request",
    "Location guidance",
  ],
}));
export function money(n: number) {
  const rupee = String.fromCharCode(8377);
  return n >= 10000000
    ? `${rupee}${(n / 10000000).toFixed(2).replace(/0$/, "")} Cr`
    : n >= 100000
      ? `${rupee}${(n / 100000).toFixed(0)} Lac`
      : `${rupee}${n.toLocaleString("en-IN")}`;
}
function legacyMoney(n: number) {
  return n >= 10000000
    ? `₹${(n / 10000000).toFixed(2).replace(/0$/, "")} Cr`
    : n >= 100000
      ? `₹${(n / 100000).toFixed(0)} Lac`
      : `₹${n.toLocaleString("en-IN")}`;
}
void legacyMoney;
