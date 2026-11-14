"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  ArrowUpRight,
  Heart,
  Expand,
  BedDouble,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { properties, categories, money, type Property } from "@/lib/data";
import { supabase, configured } from "@/lib/supabase";
export function useListings() {
  const [data, setData] = useState<Property[]>(configured ? [] : properties);
  const [loading, setLoading] = useState(configured);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!supabase) return;
    supabase
      .from("properties")
      .select("*")
      .eq("published", true)
      .then(({ data, error }) => {
        if (error)
          setError("Properties could not be loaded. Please try again later.");
        else setData(data || []);
        setLoading(false);
      });
  }, []);
  return { data, loading, error };
}
export function PropertyCard({ p }: { p: Property }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    setSaved(
      JSON.parse(localStorage.getItem("vp-saved") || "[]").includes(p.id),
    );
  }, [p.id]);
  function toggle() {
    const ids: string[] = JSON.parse(localStorage.getItem("vp-saved") || "[]");
    localStorage.setItem(
      "vp-saved",
      JSON.stringify(saved ? ids.filter((id) => id !== p.id) : [...ids, p.id]),
    );
    setSaved(!saved);
  }
  return (
    <article className="property-card">
      <div className="card-image">
        <Link href={p.demo ? `/properties/${p.id}/` : `/property/?id=${p.id}`}>
          <Image
            src={p.image}
            alt={`${p.type} in ${p.locality}`}
            fill
            sizes="(max-width: 700px) 100vw, 33vw"
          />
        </Link>
        <span className="card-badge">
          {p.demo ? "DEMO PROPERTY" : p.status}
        </span>
        <button
          className={`save ${saved ? "saved" : ""}`}
          onClick={toggle}
          aria-label={saved ? "Remove from saved properties" : "Save property"}
          aria-pressed={saved}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
        {p.featured && <span className="featured-badge">CURATED PICK</span>}
      </div>
      <div className="card-body">
        <div className="card-top">
          <span>{p.type}</span>
          <strong>{money(p.price)}</strong>
        </div>
        <Link href={p.demo ? `/properties/${p.id}/` : `/property/?id=${p.id}`}>
          <h3>{p.title}</h3>
        </Link>
        <p className="location">
          <MapPin size={14} />
          {p.locality}, {p.city}
        </p>
        <div className="card-bottom">
          <span>
            <Expand size={15} />
            {p.area.toLocaleString("en-IN")} {p.unit}
          </span>
          {p.beds > 0 && (
            <span>
              <BedDouble size={16} />
              {p.beds} Beds
            </span>
          )}
          <Link
            href={p.demo ? `/properties/${p.id}/` : `/property/?id=${p.id}`}
            aria-label={`View ${p.title}`}
          >
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}
export function SearchWidget() {
  return (
    <form className="search-widget" action="/properties/">
      <div className="search-tab">
        Find your place <span>BUY</span>
      </div>
      <div className="search-fields">
        <label>
          <span>
            <MapPin size={14} /> LOCATION
          </span>
          <input name="location" placeholder="City, locality or state" />
        </label>
        <label>
          <span>PROPERTY TYPE</span>
          <select name="type">
            <option value="">All property types</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          <span>YOUR BUDGET</span>
          <select name="max">
            <option value="">Any budget</option>
            <option value="5000000">Up to ₹50 Lac</option>
            <option value="10000000">Up to ₹1 Cr</option>
            <option value="30000000">Up to ₹3 Cr</option>
            <option value="50000000">Up to ₹5 Cr</option>
          </select>
        </label>
        <button className="button button-gold">
          <Search size={17} /> Find properties
        </button>
      </div>
    </form>
  );
}
export function Featured() {
  const { data, loading, error } = useListings();
  return (
    <>
      {loading ? (
        <p>Loading properties…</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : data.length ? (
        <div className="property-grid">
          {[...data]
            .sort((a, b) => Number(b.featured) - Number(a.featured))
            .slice(0, 3)
            .map((p) => (
              <PropertyCard key={p.id} p={p} />
            ))}
        </div>
      ) : (
        <div className="empty">
          New possibilities are on their way.{" "}
          <Link href="/buy/">Share your requirements →</Link>
        </div>
      )}
    </>
  );
}
export function Listings() {
  const { data, loading, error } = useListings();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [beds, setBeds] = useState("");
  const [status, setStatus] = useState("");
  const [area, setArea] = useState("");
  const [unit, setUnit] = useState("sq ft");
  const [sort, setSort] = useState("newest");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setLocation(q.get("location") || "");
    setType(q.get("type") || "");
    setMax(q.get("max") || "");
    setSavedIds(JSON.parse(localStorage.getItem("vp-saved") || "[]"));
  }, []);
  const filtered = data
    .filter(
      (p) =>
        (!location ||
          `${p.locality} ${p.city} ${p.district || ""} ${p.state}`
            .toLowerCase()
            .includes(location.toLowerCase())) &&
        (!type || p.type === type) &&
        (!min || p.price >= +min) &&
        (!max || p.price <= +max) &&
        (!beds || p.beds >= +beds) &&
        (!status || p.status === status) &&
        (!area || (p.unit === unit && p.area >= +area)) &&
        (!savedOnly || savedIds.includes(p.id)),
    )
    .sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
          ? b.price - a.price
          : new Date(b.created_at || 0).getTime() -
              new Date(a.created_at || 0).getTime() || b.id.localeCompare(a.id),
    );
  return (
    <section className="section listing-section">
      <div className="demo-note">
        {configured
          ? "Browse published properties. Enquire for current availability."
          : "DEMO COLLECTION · Illustrative listings only. Prices and availability are examples."}
      </div>
      <div className="filter-layout">
        <aside className="filters">
          <h3>
            <SlidersHorizontal size={18} /> Refine your search
          </h3>
          <label>
            Location
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, locality, district, state"
            />
          </label>
          <label>
            Property type
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All properties</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div className="field-pair">
            <label>
              Min. price (₹)
              <input
                type="number"
                min="0"
                value={min}
                onChange={(e) => setMin(e.target.value)}
              />
            </label>
            <label>
              Max. price (₹)
              <input
                type="number"
                min="0"
                value={max}
                onChange={(e) => setMax(e.target.value)}
              />
            </label>
          </div>
          <label>
            Bedrooms
            <select value={beds} onChange={(e) => setBeds(e.target.value)}>
              <option value="">Any</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option value={n} key={n}>
                  {n}+ bedrooms
                </option>
              ))}
            </select>
          </label>
          <div className="field-pair">
            <label>
              Min. area
              <input
                type="number"
                min="0"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />
            </label>
            <label>
              Unit
              <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                {["sq ft", "sq yd", "cents", "acres"].map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              <option>Available</option>
              <option>Sold</option>
            </select>
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={savedOnly}
              onChange={(e) => {
                setSavedIds(
                  JSON.parse(localStorage.getItem("vp-saved") || "[]"),
                );
                setSavedOnly(e.target.checked);
              }}
            />{" "}
            Saved properties only
          </label>
          <button
            className="text-button"
            onClick={() => {
              setLocation("");
              setType("");
              setMin("");
              setMax("");
              setBeds("");
              setArea("");
              setStatus("");
              setSavedOnly(false);
            }}
          >
            <X size={14} /> Clear filters
          </button>
        </aside>
        <div>
          <div className="results-toolbar">
            <p>
              <strong>{filtered.length}</strong> possibilities to explore
            </p>
            <label className="sort-label">
              Sort by{" "}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest first</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
          {loading ? (
            <p>Loading properties…</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : filtered.length ? (
            <div className="property-grid results-grid">
              {filtered.map((p) => (
                <PropertyCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <Search size={32} />
              <h3>No properties match just yet.</h3>
              <p>Try a different location or share what you’re looking for.</p>
              <Link className="button button-gold" href="/buy/">
                Tell us your requirements
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
