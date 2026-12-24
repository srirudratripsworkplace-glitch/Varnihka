"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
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
  Building,
} from "lucide-react";
import { photo, categories } from "@/lib/data";
import { SearchWidget, Featured, Under99Properties, BuilderProjects } from "./properties";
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
          src={photo("photo-1600596542815-ffad4c1539a9", 2400)}
          alt="Modern luxury villa with a landscaped garden"
          fill
          priority
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-shade" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1>Find Your Perfect<br />Project in Hyderabad</h1>
          <p>Explore villas, apartments and open plots all in one place.</p>
        </motion.div>
        <div className="hero-search"><SearchWidget /></div>
      </section>
      <section className="trust-strip reference-trust" aria-label="Why choose Varnika">
        <span><ShieldCheck /><b>100+ Projects<small>Across Hyderabad</small></b></span>
        <span><Handshake /><b>Verified Listings<small>Trusted information</small></b></span>
        <span><MapPin /><b>Easy Search<small>By Location &amp; Budget</small></b></span>
        <span><MessagesSquare /><b>Expert Support<small>Always here</small></b></span>
      </section>
      <section className="reference-categories">
        <div className="section-heading">
          <div><span className="eyebrow">FIND YOUR KIND OF PLACE</span><h2>Explore by category</h2></div>
          <Link className="link-arrow" href="/properties/">View all <ArrowUpRight size={17}/></Link>
        </div>
        <div className="reference-category-grid">
          {[
            ["Villas", "Luxury living", "photo-1600596542815-ffad4c1539a9"],
            ["Apartments", "Modern homes", "photo-1545324418-cc1a3fa10c00"],
            ["Open Plots", "Build your future", "photo-1500382017468-9049fed747ef"],
            ["Independent Houses", "Room to call your own", "photo-1600047509807-ba8f99d2cdde"],
          ].map(([name, subtitle, image]) => <Link key={name} href={`/properties/?type=${encodeURIComponent(name)}`} className="reference-category" style={{backgroundImage:`linear-gradient(0deg,rgba(9,22,35,.78),transparent 70%),url(${photo(image,900)})`}}><Building size={20}/><span><strong>{name}</strong><small>{subtitle}</small></span><ArrowUpRight size={18}/></Link>)}
        </div>
      </section>
      <section className="expanded-category-section">
        <div className="section-heading"><div><span className="eyebrow">YOUR VISION, YOUR SPACE</span><h2>Every kind of <em>possibility.</em></h2><p>Explore independent homes and spaces built for business.</p></div></div>
        <div className="expanded-category-grid">
          {[["Independent Houses", "A place that feels like your own", "photo-1600047509807-ba8f99d2cdde"], ["Commercial Properties", "The right address for what’s next", "photo-1486406146926-c627a92ad1ab"]].map(([title, subtitle, image]) => {
            return <Link key={title} href={`/properties/?type=${encodeURIComponent(title)}`} className="expanded-category-card" style={{ backgroundImage: `linear-gradient(90deg,rgba(10,24,31,.82),rgba(10,24,31,.05)),url(${photo(image, 1100)})` }}><span>{title === "Independent Houses" ? <House size={22}/> : <Building2 size={22}/>} {title}</span><strong>{subtitle}</strong><i>Explore properties <ArrowUpRight size={17}/></i></Link>;
          })}
        </div>
      </section>
      <section className="reference-locations">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE HYDERABAD</span><h2>Popular locations</h2></div></div>
        <div className="location-pills">{["Kollur","Tellapur","Mokila","Kokapet","Ameenpur","Shankarpally","Patancheru","Maheshwaram"].map((place)=><Link key={place} href={`/properties/?location=${encodeURIComponent(place)}`}>{place}</Link>)}</div>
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
