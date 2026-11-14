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
            <li>Review your details</li>
            <li>Continue directly in WhatsApp</li>
            <li>Attach photos and discuss the next step</li>
          </ol>
          <div className="aside-note">
            Your property. Your conversation.
            <br />
            <strong>Direct to WhatsApp.</strong>
          </div>
        </aside>
        <EnquiryForm mode="Sell" />
      </section>
    </>
  );
}
