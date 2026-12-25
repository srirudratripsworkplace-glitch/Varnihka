"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Check, Share2, ArrowUpRight } from "lucide-react";
import { money, type Property } from "@/lib/data";
import { apiUrl, whatsapp } from "@/lib/business";
import { PropertyCard, useListings } from "./properties";
import { EnquiryForm } from "./enquiry-form";
import { WhatsAppIcon } from "./whatsapp-icon";
import { useBusinessSettings } from "@/lib/use-business-settings";
export function PropertyDetail({ initialId }: { initialId?: string }) {
  const [p, setP] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [images, setImages] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [shared, setShared] = useState("");
  const settings = useBusinessSettings();
  const { data: related } = useListings({ limit: "4" });
  useEffect(() => {
    const routeId = initialId === "__property-details-require-api-routing__"
      ? decodeURIComponent(window.location.pathname.replace(/\/+$/, "").split("/").pop() || "")
      : initialId;
    const id = routeId || new URLSearchParams(window.location.search).get("id");
    if (!id) {
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    fetch(apiUrl(`/properties/${encodeURIComponent(id)}`), { signal: controller.signal })
      .then(async (response) => {
        let payload: { data?: Record<string, unknown>; error?: string };
        try { payload = await response.json(); }
        catch { throw new Error("The property service is not available yet."); }
        if (!response.ok) throw new Error(payload.error || "Property not found");
        const row = payload.data as Record<string, unknown>;
        const imageList = typeof row.images === "string" ? JSON.parse(row.images) : row.images;
        const amenityList = typeof row.amenities === "string" ? JSON.parse(row.amenities) : row.amenities;
        const item: Property = {
          id: String(row.property_reference || row.id), title: String(row.title), locality: String(row.locality), city: String(row.city), state: String(row.state), district: String(row.district || ""),
          created_at: String(row.created_at || ""), type: String(row.property_type), price: Number(row.price), area: Number(row.land_area || 0), unit: String(row.area_unit || ""), beds: Number(row.bedrooms || 0), image: String(row.image || "/property-placeholder.svg"), featured: Boolean(Number(row.is_featured)), status: row.status === "Published" ? "Available" : String(row.status), description: String(row.description || ""), amenities: Array.isArray(amenityList) ? amenityList.map(String) : [],
          demo: String(row.launch_status || "").toLowerCase() === "demo",
          builder: row.builder_company_name ? { name:String(row.builder_name||""),company:String(row.builder_company_name),tagline:String(row.builder_tagline||""),description:String(row.builder_description||""),website:String(row.builder_website_url||""),logo:String(row.builder_logo_path||"") } : undefined,
        };
        setP(item); setImages(Array.isArray(imageList) && imageList.length ? imageList.map(String) : [item.image]);
      })
      .catch((reason: Error) => { if (reason.name !== "AbortError") setP(null); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [initialId]);
  useEffect(() => {
    if (p) document.title = `${p.title} | Landcart — Varnika Properties`;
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
      {p.demo && <div className="demo-note">CLIENT PREVIEW · Sample property, pricing, availability and imagery for presentation only.</div>}
      <div className="detail-gallery">
        <Image
          src={images[active] || p.image}
          alt={`${p.title}, view ${active + 1}`}
          fill
          priority
          sizes="100vw"
          onError={(event) => { event.currentTarget.src = "/property-placeholder.svg"; }}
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
            <Image src={img} alt="" fill sizes="90px" onError={(event) => { event.currentTarget.src = "/property-placeholder.svg"; }} />
          </button>
        ))}
      </div>
      <div className="detail-layout">
        <div>
          <span className="eyebrow">
            {p.type.toUpperCase()} · {p.id} ·{" "}
            {p.status.toUpperCase()}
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
                settings.whatsapp,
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
          <nav className="project-tabs" aria-label="Project details"><a href="#overview">Overview</a><a href="#amenities">Amenities</a><a href="#location">Location</a><a href="#builder">Builder details</a><a href="#faqs">FAQs</a></nav>
          <h3 id="overview">About this property</h3>
          <p className="detail-description">{p.description}</p>
          <h3 id="amenities">Features & amenities</h3>
          <div className="detail-amenities">
            {p.amenities.map((a) => (
              <span key={a}>
                <Check size={16} />
                {a}
              </span>
            ))}
          </div>
          <h3 id="location">Location & surroundings</h3>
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
          <h3 id="builder">Builder details</h3><div className="builder-profile-inline"><div className="builder-avatar">{p.builder?.company.slice(0,1)||"V"}</div><div><strong>{p.builder?.company||"Varnika Properties"}</strong><p>{p.builder?.tagline||"Project information and developer details"}</p><small>{p.builder?.name}{p.builder?.website?` · ${p.builder.website}`:""}</small></div></div><p className="detail-description">{p.builder?.description||"Contact Varnika Properties for verified project and developer information."}</p>
          <h3 id="faqs">Frequently asked questions</h3><details className="project-faq"><summary>Can I arrange a site visit?</summary><p>Yes. Use the request site visit button and our team will coordinate a convenient time.</p></details><details className="project-faq"><summary>How do I get more project information?</summary><p>Send an enquiry and our team will share current availability and details.</p></details>
        </div>
        <EnquiryForm
          mode="Buy"
          compact
          property={{ id: p.id, title: p.title }}
        />
      </div>
      {
        <div style={{ marginTop: 65 }}>
          <div className="section-heading">
            <h2>More possibilities.</h2>
            <Link className="link-arrow" href="/properties/">
              View all properties ↗
            </Link>
          </div>
          <div className="property-grid">
            {related
              .filter((x) => x.id !== p.id)
              .slice(0, 3)
              .map((x) => (
                <PropertyCard key={x.id} p={x} />
              ))}
          </div>
        </div>
      }
    </section>
  );
}
