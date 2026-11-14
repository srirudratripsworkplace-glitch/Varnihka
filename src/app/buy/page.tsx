import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { EnquiryForm } from "@/components/enquiry-form";
export const metadata = { title: "Buy a Property" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="Buy a property"
        title="Let’s find your kind of place."
        text="A home to grow into. Land to build on. An investment in your future."
      />
      <section className="section form-layout">
        <aside>
          <span className="eyebrow">A SEARCH THAT STARTS WITH YOU</span>
          <h2>
            Your vision.
            <br />
            Our starting point.
          </h2>
          <p>
            Tell us where you want to be, what matters to you, and the budget
            you have in mind.
          </p>
          <p>
            Our team can help you explore suitable opportunities and plan your
            next steps.
          </p>
          <Link className="link-arrow" href="/properties/">
            Browse properties first ↗
          </Link>
          <div className="aside-note">
            Across India.
            <br />
            <strong>Always personal.</strong>
          </div>
        </aside>
        <EnquiryForm mode="Buy" />
      </section>
    </>
  );
}
