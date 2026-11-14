import { properties, type Property } from "./data";
export async function buildListings(): Promise<Property[]> {
  return properties;
}
