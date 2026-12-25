"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Handshake,
  MessagesSquare,
  LandPlot,
  House,
  Building2,
  Check,
  ChevronRight,
  Building,
} from "lucide-react";
import { SearchWidget, Featured, Under99Properties, BuilderProjects, useListings } from "./properties";
export function ContactCTA() {
  return (
    <section className="contact-cta">
      <div>
        <span className="eyebrow">THE NEXT CHAPTER IS YOURS</span>
        <h2>
          A property decision.
          <br />A personal partnership.
        </h2>
        <p>Buying, selling, or simply exploring? Let’s start a conversation.</p>
      </div>
      <Link href="/contact/" className="button button-gold">
        Let’s talk property <ArrowUpRight size={18} />
      </Link>
    </section>
  );
}
export default function Home() {
  const { data: listings } = useListings({ limit: "100" });
  const heroProperty = listings.find((item) => item.featured) || listings[0];
  const categories = [...new Map(listings.map((item) => [item.type, item])).values()];
  const locations = [...new Set(listings.map((item) => item.locality).filter(Boolean))].slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="hero-photo" role="img" aria-label="Varnika property community" style={{ position: "absolute", inset: 0, backgroundImage: "url('/home-hero.svg')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="hero-shade" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1>{heroProperty ? `Find your next project in ${heroProperty.city}` : "Find your next property"}</h1>
          <p>{heroProperty ? `Explore ${heroProperty.type.toLowerCase()} and more in ${heroProperty.city}.` : "Published projects and property images added by the admin team will appear here."}</p>
        </motion.div>
        <div className="hero-search"><SearchWidget /></div>
      </section>
      <section className="trust-strip reference-trust" aria-label="Why choose Varnika">
        <span><ShieldCheck /><b>Published projects<small>Added from admin</small></b></span>
        <span><Handshake /><b>Admin managed<small>Current property information</small></b></span>
        <span><MapPin /><b>Easy Search<small>By Location &amp; Budget</small></b></span>
        <span><MessagesSquare /><b>Expert Support<small>Always here</small></b></span>
      </section>
      <section className="reference-categories">
        <div className="section-heading">
          <div><span className="eyebrow">FIND YOUR KIND OF PLACE</span><h2>Explore by category</h2></div>
          <Link className="link-arrow" href="/properties/">View all <ArrowUpRight size={17}/></Link>
        </div>
        <div className="reference-category-grid">
          {categories.length ? categories.map((property, index) => { const Icon = [Building, House, Building2, LandPlot][index % 4]; return <Link key={property.type} href={`/properties/?type=${encodeURIComponent(property.type)}`} className="reference-category" style={property.image ? {backgroundImage:`linear-gradient(0deg,rgba(9,22,35,.78),transparent 70%),url(${JSON.stringify(property.image)})`} : undefined}><Icon size={20}/><span><strong>{property.type}</strong><small>{property.locality}, {property.city}</small></span><ArrowUpRight size={18}/></Link>; }) : <p className="empty">Property categories and photos will appear after projects are published in the admin panel.</p>}
        </div>
      </section>
      <section className="reference-locations">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE BY LOCATION</span><h2>Popular locations</h2></div></div>
        <div className="location-pills">{locations.map((place)=><Link key={place} href={`/properties/?location=${encodeURIComponent(place)}`}>{place}</Link>)}</div>
      </section>
      <section className="section under-99-home-section">
        <div className="section-heading"><div><span className="eyebrow">SMARTER STARTS</span><h2>Projects under ₹99 lakhs</h2><p>Explore homes and plots within reach.</p></div><Link className="link-arrow" href="/under-99-lakhs/">View all <ArrowUpRight size={18}/></Link></div>
        <Under99Properties compact />
      </section>
      <section className="section featured-section">
        <div className="section-heading">
          <div><span className="eyebrow">JUST ADDED TO VARNIKHA</span><h2>Recently added projects</h2><p>Explore the latest published listings.</p></div>
          <Link className="link-arrow" href="/properties/">View all projects <ArrowUpRight size={18} /></Link>
        </div>
        <Featured />
      </section>
      <BuilderProjects />
      <section className="builder-cta"><div><span className="eyebrow">FOR BUILDERS &amp; DEVELOPERS</span><h2>Are you a builder or developer?</h2><p>Showcase your project to Hyderabad property buyers.</p></div><Link href="/sell/?view=register" className="button button-gold">List your project <ArrowUpRight size={17}/></Link></section>
      {false && <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">THOUGHTFUL POSSIBILITIES</span><h2>Under ₹99 lakhs.</h2><p>Published listings refreshed from the property database.</p></div>
          <Link className="link-arrow" href="/under-99-lakhs/">View all <ArrowUpRight size={18} /></Link>
        </div>
      </section>}
      <section className="category-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR VISION, YOUR SPACE</span>
            <h2>
              Every kind of <em>possibility.</em>
            </h2>
          </div>
          <p>
            From the land you dream of
            <br />
            to the home you come back to.
          </p>
        </div>
        <div className="category-grid">
          {categories.map((property, i) => {
            const Icon = [LandPlot, House, Building2][i % 3];
            return (
              <Link href={`/properties/?type=${encodeURIComponent(property.type)}`} key={property.type}>
                <Icon size={29} strokeWidth={1.2} />
                <span>{property.type}</span>
                <ArrowUpRight size={15} />
              </Link>
            );
          })}
        </div>
      </section>
      <section className="section about-home">
        <div className="about-visual">
          <div className="about-home-photo" role="img" aria-label="A home surrounded by a garden" style={{ backgroundImage: "url('/promise-visual.svg')" }} />
          <div className="image-seal">
            <ShieldCheck size={29} />
            <span>
              Built on trust.
              <br />
              <strong>Centered on you.</strong>
            </span>
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow">THE VARNIKHA PROMISE</span>
          <h2>
            More than property.
            <br />
            <em>A relationship of trust.</em>
          </h2>
          <p>
            A property is more than a piece of land or a set of walls. It’s a
            dream, an investment, a new beginning. We’re here to help you take
            that step with clarity and confidence.
          </p>
          <div className="promise-list">
            {[
              [
                "Trusted guidance",
                "Thoughtful support for decisions that matter.",
              ],
              [
                "Wide property selection",
                "Homes, plots, and land to match your vision.",
              ],
              [
                "A personal approach",
                "We listen first. Your priorities guide our search.",
              ],
              [
                "Transparent communication",
                "Clear conversations, from first enquiry to next steps.",
              ],
            ].map(([a, b]) => (
              <div key={a}>
                <Check size={17} />
                <span>
                  <strong>{a}</strong>
                  <small>{b}</small>
                </span>
              </div>
            ))}
          </div>
          <Link className="link-arrow" href="/about/">
            Get to know Varnika <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="journey-section">
        <div className="center-heading">
          <span className="eyebrow">SIMPLER STEPS. GREATER CONFIDENCE.</span>
          <h2>
            Your journey, <em>thoughtfully guided.</em>
          </h2>
        </div>
        <div className="steps">
          {[
            [
              "Find your possibility",
              "Explore properties or tell us what you’re looking to sell.",
            ],
            [
              "Let’s connect",
              "Share your needs. We’ll help you explore the next step.",
            ],
            [
              "Experience the place",
              "Connect with our team to arrange a property visit.",
            ],
            [
              "Begin your next chapter",
              "Move forward with personal guidance and clear communication.",
            ],
          ].map(([title, desc], i) => (
            <div key={title}>
              <span className="step-number">0{i + 1}</span>
              <ChevronRight size={17} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
        <div className="journey-actions">
          <Link href="/buy/" className="button button-gold">
            Buy a property <ArrowUpRight size={17} />
          </Link>
          <Link href="/sell/" className="button button-outline">
            Sell your property <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section testimonials">
        <span className="eyebrow">REAL RELATIONSHIPS, SHARED STORIES</span>
        <h2>
          Trust is earned.
          <br />
          <em>One conversation at a time.</em>
        </h2>
        <p>
          Our client stories will live here as our community grows.
          <br />
          No invented reviews. Just a commitment to your property journey.
        </p>
        <span className="placeholder-tag">
          CLIENT TESTIMONIALS · AWAITING REAL REVIEWS
        </span>
      </section>
      <ContactCTA />
    </>
  );
}
