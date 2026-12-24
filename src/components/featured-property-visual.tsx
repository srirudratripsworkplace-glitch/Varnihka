"use client";

import { useListings } from "./properties";

export function FeaturedPropertyVisual() {
  const { data } = useListings({ featured: "1", limit: "1" });
  const property = data[0];
  return (
    <div className="about-visual">
      {property?.image && <div className="about-home-photo" role="img" aria-label={property.title} style={{ backgroundImage: `url(${JSON.stringify(property.image)})` }} />}
    </div>
  );
}
