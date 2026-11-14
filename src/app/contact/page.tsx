import { PageHeading } from "@/components/page-heading";
import { EnquiryForm } from "@/components/enquiry-form";
import { business, whatsapp } from "@/lib/supabase";
import { Phone, Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
export const metadata = { title: "Contact Us" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="Contact"
        title="Good things start with a conversation."
        text="Buying, selling, or exploring what’s possible. We’re here to help."
      />
      <section className="section form-layout">
        <aside>
          <span className="eyebrow">LET’S CONNECT</span>
          <h2>
            Your questions.
            <br />
            Our attention.
          </h2>
          <p>
            Share a little about your property plans and how you’d like us to
            reach you.
          </p>
          <div className="contact-methods">
            {business.phone ? (
              <a href={`tel:${business.phone}`}>
                <Phone />
                Call us<span>{business.phone}</span>
              </a>
            ) : (
              <div>
                <Phone />
                Phone<span>Official number to be added</span>
              </div>
            )}
            {business.email ? (
              <a href={`mailto:${business.email}`}>
                <Mail />
                Email us<span>{business.email}</span>
              </a>
            ) : (
              <div>
                <Mail />
                Email<span>Official email to be added</span>
              </div>
            )}
            {business.whatsapp ? (
              <a
                href={whatsapp(
                  "Hello Varnikha Properties, I would like to know more.",
                )}
              >
                <WhatsAppIcon />
                WhatsApp<span>Start a conversation ↗</span>
              </a>
            ) : (
              <div>
                <WhatsAppIcon />
                WhatsApp<span>Business number not yet configured</span>
              </div>
            )}
            <div>
              <MapPin />
              Where we work<span>Property opportunities across India</span>
            </div>
          </div>
        </aside>
        <EnquiryForm />
      </section>
    </>
  );
}
