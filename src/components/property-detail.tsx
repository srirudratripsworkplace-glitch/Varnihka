"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Check, Share2, ArrowUpRight } from "lucide-react";
import { properties, photo, money, type Property } from "@/lib/data";
import { supabase, configured, whatsapp } from "@/lib/supabase";
import { PropertyCard } from "./properties";
import { EnquiryForm } from "./enquiry-form";
import { WhatsAppIcon } from "./whatsapp-icon";
export function PropertyDetail({ initialId }: { initialId?: string }) {
  const [p, setP] = useState<Property | null>(
    initialId ? properties.find((p) => p.id === initialId) || null : null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [shared, setShared] = useState("");
  useEffect(() => {
    const id =
      initialId || new URLSearchParams(window.location.search).get("id");
    if (!id) {
      setLoading(false);
      return;
    }
    if (!supabase) {
      const item = properties.find((p) => p.id === id) || null;
      setP(item);
      if (item)
        setImages([
          item.image,
          photo("photo-1600210492486-724fe5c67fb0"),
          photo("photo-1600607687939-ce8a6c25118c"),
        ]);
      setLoading(false);
      return;
    }
    Promise.all([
      supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .eq("published", true)
        .maybeSingle(),
      supabase
        .from("property_images")
        .select("url")
        .eq("property_id", id)
        .order("position"),
    ]).then(([a, b]) => {
      if (a.error)
        setError("We could not load this property. Please try again.");
      else {
        setP(a.data);
        setImages(
          [a.data?.image, ...(b.data || []).map((x) => x.url)].filter(Boolean),
        );
      }
      setLoading(false);
    });
  }, [initialId]);
  useEffect(() => {
    if (p) document.title = `${p.title} | Varnikha Properties`;
  }, [p]);
  async function share() {
    try {
      if (navigator.share)
        await navigator.share({ title: p?.title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setShared("Link copied");
      }
    } catch {
      setShared("Copy the page address from your browser to share.");
    }
  }
  if (loading) return <div className="section">Loading property details…</div>;
  if (error)
    return (
      <div className="section" role="alert">
        {error}
      </div>
    );
  if (!p)
    return (
      <div className="section empty">
        <h2>This property could not be found.</h2>
        <Link className="button button-gold" href="/properties/">
          Explore properties
        </Link>
      </div>
    );
  return (
    <section className="section">
      <div className="breadcrumb">
        <Link href="/">Home</Link> / <Link href="/properties/">Properties</Link>{" "}
        / {p.id}
      </div>
      {p.demo && (
        <div className="demo-note">
          DEMO PROPERTY · Illustrative images and details. This is not a
          verified listing or an offer for sale. Gallery images are visual
          examples.
        </div>
      )}
      <div className="detail-gallery">
        <Image
          src={images[active] || p.image}
          alt={`${p.title}, view ${active + 1}`}
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="gallery-thumbs">
        {images.map((img, i) => (
          <button
            key={`${img}${i}`}
            onClick={() => setActive(i)}
            className={active === i ? "selected" : ""}
            aria-label={`View image ${i + 1}`}
          >
            <Image src={img} alt="" fill sizes="90px" />
          </button>
        ))}
      </div>
      <div className="detail-layout">
        <div>
          <span className="eyebrow">
            {p.type.toUpperCase()} · {p.id} · {p.status.toUpperCase()}
          </span>
          <h1 className="detail-title">{p.title}</h1>
          <p className="location">
            <MapPin size={15} />
            {p.locality}, {p.city}, {p.state}
          </p>
          <strong className="detail-price">{money(p.price)}</strong>
          <div className="detail-specs">
            <span>
              {p.area.toLocaleString("en-IN")} {p.unit}
            </span>
            {p.beds > 0 && <span>{p.beds} bedrooms</span>}
            <span>{p.type}</span>
          </div>
          <div className="detail-actions">
            <a
              className="button button-gold"
              href={whatsapp(
                `Hello, I am interested in ${p.title} (${p.id}). Please share more details.`,
              )}
            >
              <WhatsAppIcon size={19} /> WhatsApp enquiry
            </a>
            <Link
              className="button button-outline"
              href={`/contact/?kind=Site+Visit&id=${p.id}`}
            >
              Request site visit <ArrowUpRight size={15} />
            </Link>
            <button className="button button-outline" onClick={share}>
              <Share2 size={15} /> Share
            </button>
          </div>
          {shared && <p role="status">{shared}</p>}
          <h3>About this property</h3>
          <p className="detail-description">{p.description}</p>
          <h3>Features & amenities</h3>
          <div className="detail-amenities">
            {p.amenities.map((a) => (
              <span key={a}>
                <Check size={16} />
                {a}
              </span>
            ))}
          </div>
          <h3>Location & surroundings</h3>
          <p className="detail-description">
            Public location: {p.locality}, {p.city}. Ask our team about nearby
            landmarks, connectivity, and current site visit arrangements. Exact
            private addresses are not displayed.
          </p>
          <a
            className="link-arrow"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.locality} ${p.city} ${p.state}`)}`}
            target="_blank"
            rel="noreferrer"
          >
            Explore the locality on Google Maps <ArrowUpRight size={16} />
          </a>
        </div>
        <EnquiryForm mode="Buy" compact />
      </div>
      {!configured && (
        <div style={{ marginTop: 65 }}>
          <div className="section-heading">
            <h2>More possibilities.</h2>
            <Link className="link-arrow" href="/properties/">
              View all properties ↗
            </Link>
          </div>
          <div className="property-grid">
            {properties
              .filter((x) => x.id !== p.id)
              .slice(0, 3)
              .map((x) => (
                <PropertyCard key={x.id} p={x} />
              ))}
          </div>
        </div>
      )}
    </section>
  );
}
