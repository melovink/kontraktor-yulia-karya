import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import { company, whatsappUrl } from "./site-content";
import type { Service } from "./site-content";
import { StockPhoto } from "./stock-photo";

export function PageHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="page-heading">
      <div className="site-shell">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </div>
  );
}

export function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <div className="service-grid">
      {items.map(({ icon, title, description, photo }) => (
        <article key={title} className="service-card">
          <div className="stock-photo-frame"><StockPhoto photo={photo} /></div>
          <div className="service-card-content">
            <span className="service-icon"><Icon name={icon} size={26} /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            <a className="stock-photo-source" href={photo.source} aria-label={`Sumber foto ilustrasi untuk ${title}`}>
              Foto ilustrasi
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProjectInquiry() {
  return (
    <aside className="inquiry" aria-labelledby="inquiry-title">
      <div>
        <h2 id="inquiry-title">Punya rencana proyek?</h2>
        <p>Ceritakan kebutuhan Anda untuk mendapatkan RAB dan penawaran gratis.</p>
      </div>
      <a className="button button-accent" href={whatsappUrl()}>
        Hubungi via WhatsApp <Icon name="arrow-up-right" size={18} />
      </a>
    </aside>
  );
}

export function SiteFooter() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.address)}`;

  return (
    <footer className="site-footer">
      <div className="site-shell">
        <div className="footer-main">
          <div className="footer-company">
            <Link href="/" className="brand footer-brand">
              <span className="brand-icon"><Icon name="hard-hat" size={26} /></span>
              <span className="brand-copy">
                <strong>{company.name}</strong>
                <span>Kontraktor &amp; Renovasi Bangunan di Bali</span>
              </span>
            </Link>
            <p>Melayani {company.areas}.</p>
          </div>

          <div>
            <h2 className="footer-heading">Hubungi Kami</h2>
            <address className="footer-contact">
              <a className="footer-contact-item" href={whatsappUrl()}>
                <Icon name="message-circle" />
                <span><strong>WhatsApp</strong><span>{company.phone}</span></span>
              </a>
              <a className="footer-contact-item" href={`mailto:${company.email}`}>
                <Icon name="mail" />
                <span><strong>Email</strong><span>{company.email}</span></span>
              </a>
            </address>
          </div>

          <div>
            <h2 className="footer-heading">Lokasi</h2>
            <address className="footer-contact-item">
              <Icon name="map-pin" />
              <div>
                <p>{company.address}</p>
                <a href={directionsUrl} className="text-link footer-directions">
                  Petunjuk Arah <Icon name="arrow-up-right" size={16} />
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <small>© {company.name}</small>
          <Link href="/kontak" className="text-link">Halaman Kontak <Icon name="arrow-up-right" size={15} /></Link>
        </div>
      </div>
    </footer>
  );
}
