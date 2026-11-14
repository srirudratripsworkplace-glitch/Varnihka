import { PageHeading } from "@/components/page-heading";
import { business } from "@/lib/business";
export const metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="Privacy"
        title="Your details. Your conversation."
        text="A direct connection to Varnikha Properties through WhatsApp."
      />
      <article className="section legal">
        <h2>No website enquiry database</h2>
        <p>
          Enquiry details are used in your browser to prepare a WhatsApp
          message. This website does not send your form details to a database,
          save them in browser storage, create an account, or upload files. Form
          details remain in the current page until you leave or refresh it.
        </p>
        <h2>You choose when to send</h2>
        <p>
          Continuing opens WhatsApp with your prepared message. Review it and
          tap Send there. Opening WhatsApp does not confirm that a message was
          sent or received. WhatsApp is a separate service and handles the
          information you choose to send according to its own privacy policy.
        </p>
        <h2>Property photographs</h2>
        <p>
          There are no property file uploads on this website. Attach any photos
          directly in the WhatsApp chat. Share only images you are authorized to
          send, and avoid sending sensitive personal or ownership documents.
        </p>
        <h2>Property inspiration and shortlists</h2>
        <p>
          Illustrative properties show the types of spaces you can discuss with
          us. Photography, locations, and prices are examples, not verified
          offers for sale. Your property shortlist exists only in memory during
          this visit and disappears when you refresh or leave. The website does
          not save shortlist IDs in local storage or cookies.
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
          For questions about information you choose to share with Varnikha
          Properties, call{" "}
          <a href={`tel:${business.phone}`}>{business.phone}</a> or contact the
          same number through WhatsApp.
        </p>
      </article>
    </>
  );
}
