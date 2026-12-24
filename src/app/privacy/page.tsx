import { PageHeading } from "@/components/page-heading";
import { business } from "@/lib/business";
export const metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="Privacy"
        title="Your details. Your conversation."
        text="How Varnika Properties handles your enquiry and contact details."
      />
      <article className="section legal">
        <h2>Enquiry storage</h2>
        <p>
          Details submitted through the enquiry form are sent securely to
          Varnika Properties and stored so the team can respond. The site does
          not store them in browser storage or create customer accounts.
        </p>
        <h2>You choose when to send</h2>
        <p>
          After submitting an enquiry, you may open WhatsApp with a prepared
          message. Review it and tap Send there. Opening WhatsApp does not
          confirm that a message was sent or received.
        </p>
        <h2>Property photographs</h2>
        <p>
          Seller submissions are reviewed by Varnika Properties. Listing photos
          are uploaded by authorized administrators and checked by the server.
        </p>
        <h2>Property inspiration and shortlists</h2>
        <p>
          Public listings are maintained by Varnika Properties and appear after
          publication. Shortlists remain in page memory and disappear when you
          refresh or leave.
        </p>
        <h2>Website hosting and external services</h2>
        <p>
          The website host may process ordinary technical request information to
          deliver pages. Property photography loads from Unsplash and fonts from
          Google Fonts. No enquiry values are included in those image or font
          requests. Clicking a WhatsApp, maps, phone, or email link opens the
          relevant service.
        </p>
        <h2>Contact us</h2>
        <p>
          For questions about information you choose to share with Varnika
          Properties, call{" "}
          <a href={`tel:${business.phone}`}>{business.phone}</a> or contact the
          same number through WhatsApp.
        </p>
      </article>
    </>
  );
}
