import { PageHeading } from "@/components/page-heading";
import { EnquiryForm } from "@/components/enquiry-form";
export const metadata = { title: "Sell Your Property" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="Sell your property"
        title="Your property. Its next possibility."
        text="Connect your property with its next chapter. We’ll help you get started."
      />
      <section className="section form-layout">
        <aside>
          <span className="eyebrow">LET’S MAKE THE RIGHT CONNECTION</span>
          <h2>
            A thoughtful approach
            <br />
            to selling.
          </h2>
          <p>
            From residential plots to agricultural land, homes to commercial
            spaces — share what makes your property special.
          </p>
          <ol className="selling-steps">
            <li>Tell us about your property</li>
            <li>Our team reviews your submission</li>
            <li>Approved properties can be published</li>
            <li>Connect with potential buyers</li>
          </ol>
          <div className="aside-note">
            Private by default.
            <br />
            <strong>Reviewed before publication.</strong>
          </div>
        </aside>
        <EnquiryForm mode="Sell" />
      </section>
    </>
  );
}
