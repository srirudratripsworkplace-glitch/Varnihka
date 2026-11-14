import Image from "next/image";
import { PageHeading } from "@/components/page-heading";
import { ContactCTA } from "@/components/home";
import { photo } from "@/lib/data";
export const metadata = { title: "About Us" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="About Varnikha"
        title="Building trust. Creating futures."
        text="We believe every property journey deserves a personal approach."
      />
      <section className="section about-home">
        <div className="about-visual">
          <Image
            src={photo("photo-1600210492486-724fe5c67fb0")}
            alt="Welcoming contemporary living space"
            fill
            sizes="50vw"
          />
        </div>
        <div className="about-copy">
          <span className="eyebrow">OUR PURPOSE</span>
          <h2>
            Property decisions.
            <br />
            <em>Human connections.</em>
          </h2>
          <p>
            Varnikha Properties helps buyers, sellers, landowners, and property
            investors explore opportunities across India. Our scope spans
            residential plots, open and agricultural land, houses, villas,
            apartments, and commercial properties.
          </p>
          <p>
            Our mission is straightforward: to make the property journey
            clearer, more personal, and grounded in transparent communication.
          </p>
          <p>
            We begin by listening. Your requirements, your priorities, and your
            plans shape the conversation — whether you are looking for a home,
            exploring land, or preparing to sell.
          </p>
        </div>
      </section>
      <section className="category-section">
        <span className="eyebrow">WHAT GUIDES US</span>
        <h2>
          Clarity. Care. <em>Connection.</em>
        </h2>
        <div className="values-grid">
          {[
            [
              "For buyers",
              "A search shaped around your location, budget, and aspirations.",
            ],
            [
              "For sellers",
              "A considered review and a clear path toward presenting your property.",
            ],
            [
              "For landowners",
              "Support to explore the possibilities of your land.",
            ],
            [
              "For investors",
              "Conversations grounded in your goals and property requirements.",
            ],
          ].map(([a, b]) => (
            <div key={a}>
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
