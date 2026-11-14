"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Handshake,
  MessagesSquare,
  LandPlot,
  Trees,
  House,
  Building2,
  Warehouse,
  Check,
  ChevronRight,
} from "lucide-react";
import { heroImage, photo, categories } from "@/lib/data";
import { SearchWidget, Featured } from "./properties";
const categoryIcons = [
  LandPlot,
  Trees,
  LandPlot,
  House,
  House,
  Building2,
  Warehouse,
];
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
  return (
    <>
      <section className="hero">
        <Image
          src={heroImage}
          alt="Contemporary home surrounded by landscaped greenery and a peaceful outdoor terrace"
          fill
          priority
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-shade" />
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow hero-eyebrow">
            <i /> A PLACE FOR EVERY POSSIBILITY
          </span>
          <h1>
            Your Property.
            <br />
            Our <em>Priority.</em>
          </h1>
          <p>
            Discover exceptional plots, lands, homes and
            <br className="desktop-break" /> investment opportunities with
            Varnikha Properties.
          </p>
          <div className="hero-actions">
            <Link href="/properties/" className="button button-gold">
              Explore properties <ArrowUpRight size={18} />
            </Link>
            <Link className="hero-secondary" href="/sell/">
              Sell your property <ArrowRight size={18} />
            </Link>
          </div>
          <div className="hero-caption">
            <span className="caption-line" />
            Thoughtfully chosen. Personally guided.
          </div>
        </motion.div>
        <div className="hero-location">
          <MapPin size={16} />
          <span>
            Spaces that inspire.<small>Possibilities across India.</small>
          </span>
        </div>
        <div className="hero-index">
          <span>01</span>
          <i />
          03
        </div>
      </section>
      <section className="discovery-band" aria-label="Find your property">
        <div className="search-container">
          <SearchWidget />
        </div>
        <section className="trust-strip">
          <span>
            <ShieldCheck />
            Guidance you can trust
          </span>
          <i />
          <span>
            <MapPin />
            Possibilities across India
          </span>
          <i />
          <span>
            <Handshake />
            Personal support, every step
          </span>
          <i />
          <span>
            <MessagesSquare />
            Clear, honest conversations
          </span>
        </section>
      </section>
      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXCEPTIONAL SPACES. NEW BEGINNINGS.</span>
            <h2>
              Find a place that <em>feels right.</em>
            </h2>
            <p>A thoughtful selection of homes, land, and possibilities.</p>
          </div>
          <Link className="link-arrow" href="/properties/">
            View all properties <ArrowUpRight size={18} />
          </Link>
        </div>
        <Featured />
        <p className="collection-note">
          Explore property inspiration · Illustrative examples. Ask us about
          current listings.
        </p>
      </section>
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
          {categories.map((c, i) => {
            const Icon = categoryIcons[i];
            return (
              <Link href={`/properties/?type=${encodeURIComponent(c)}`} key={c}>
                <Icon size={29} strokeWidth={1.2} />
                <span>{c}</span>
                <ArrowUpRight size={15} />
              </Link>
            );
          })}
        </div>
      </section>
      <section className="section about-home">
        <div className="about-visual">
          <Image
            src={photo("photo-1600210492486-724fe5c67fb0")}
            alt="Refined living room with natural light and warm neutral textures"
            fill
            sizes="(max-width:700px) 100vw,50vw"
          />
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
            Get to know Varnikha <ArrowUpRight size={18} />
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
