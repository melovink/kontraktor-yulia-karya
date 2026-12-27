import type { Metadata } from "next";
import { Icon } from "../_components/icon";
import { PageHeading } from "../_components/sections";
import { company, whatsappUrl } from "../_components/site-content";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Kontak" };

export default function ContactPage() {
  return (
    <>
      <PageHeading title="Kontak">
        Hubungi kami untuk mendapatkan RAB dan penawaran gratis untuk proyek Anda.
      </PageHeading>
      <div className="site-shell section-space contact-layout">
        <section className="contact-details" aria-labelledby="contact-company">
          <h2 id="contact-company">{company.name}</h2>
          <address>
            <div className="contact-item">
              <Icon name="map-pin" size={22} />
              <div><h3>Alamat</h3><p>{company.address}</p></div>
            </div>
            <div className="contact-item">
              <Icon name="message-circle" size={22} />
              <div><h3>WhatsApp</h3><a href={whatsappUrl()}>{company.phone}</a></div>
            </div>
            <div className="contact-item">
              <Icon name="mail" size={22} />
              <div><h3>Email</h3><a href={`mailto:${company.email}`}>{company.email}</a></div>
            </div>
          </address>
        </section>
        <ContactForm />
      </div>
    </>
  );
}
