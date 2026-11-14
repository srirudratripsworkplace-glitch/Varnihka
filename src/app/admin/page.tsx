import { whatsapp } from "@/lib/business";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
export const metadata = {
  title: "Admin Portal",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <section className="section">
      <div className="admin-notice">
        <span className="eyebrow">DIRECT CONVERSATIONS</span>
        <h2>Enquiries go straight to WhatsApp.</h2>
        <p>
          This website does not use an enquiry database, account system, or
          admin dashboard. Contact Varnikha Properties directly.
        </p>
        <a
          className="button button-whatsapp"
          href={whatsapp(
            "Hello Varnikha Properties, I would like to discuss a property.",
          )}
        >
          <WhatsAppIcon size={21} />
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
