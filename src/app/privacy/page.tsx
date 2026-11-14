import { PageHeading } from "@/components/page-heading";
export const metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="Privacy"
        title="Your information, treated with care."
        text="How this website handles your property enquiries and submissions."
      />
      <article className="section legal">
        <h2>Information you share</h2>
        <p>
          Enquiry forms request your name, phone, optional email, property
          requirements, and consent to contact you. Seller submissions also
          collect property details, a private address, and any photographs you
          choose to upload.
        </p>
        <h2>How information is used</h2>
        <p>
          Varnikha Properties uses your information to respond to enquiries,
          review property submissions, coordinate site visits, and discuss your
          property needs. Authorized administrators can access private
          submissions. Your phone, email, and exact seller address are not
          published in property listings.
        </p>
        <h2>Photographs and publication</h2>
        <p>
          Seller photographs remain in private storage until an administrator
          selects them for publication. Submit only photos you are authorized to
          share. Do not upload identity, financial, or ownership documents.
          Property publication requires administrator approval.
        </p>
        <h2>Demo mode</h2>
        <p>
          Without a configured backend, forms validate your input but do not
          send or save it. Example listings are not verified or offered for
          sale. Saved-property IDs are stored only in your browser and can be
          removed using each property’s heart button or by clearing browser
          storage.
        </p>
        <h2>Service providers</h2>
        <p>
          When enabled, Supabase provides secure data storage and
          authentication. Property photography is loaded from Unsplash. WhatsApp
          links open a separate service subject to its own privacy policy.
          Opening WhatsApp does not submit the website’s enquiry form.
        </p>
        <h2>Your choices</h2>
        <p>
          You can request access, correction, or deletion of your submitted
          information through the official contact channel once configured.
          Retention and business contact details must be confirmed by the
          operator before public launch.
        </p>
      </article>
    </>
  );
}
