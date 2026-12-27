import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import { company, projects, whatsappUrl } from "./site-content";
import type { Service, StockPhoto } from "./site-content";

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
      {items.map(({ icon, title, description }) => (
        <article key={title} className="service-card">
          <span className="service-icon"><Icon name={icon} size={26} /></span>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}

export function PhotoFigure({ photo, title }: { photo: StockPhoto; title?: string }) {
  return (
    <figure>
      <div className="stock-photo-frame">
        <Image src={photo.src} alt={photo.alt} fill unoptimized referrerPolicy="no-referrer" />
      </div>
      <figcaption className="stock-photo-caption">
        {title && <strong>{title}</strong>}
        <a href={photo.source} aria-label={`Sumber foto ilustrasi: ${photo.alt}`}>Foto ilustrasi</a>
      </figcaption>
    </figure>
  );
}

export function ProjectGrid({ items }: { items: typeof projects }) {
  return (
    <div className="project-grid">
      {items.map(({ title, category, location, photo }) => (
        <article key={title} className="project-card">
          <PhotoFigure photo={photo} />
          <div className="project-info">
            <p className="project-category">{category}</p>
            <h3>{title}</h3>
            {location && <p className="project-location"><Icon name="map-pin" size={15} /> {location}</p>}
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
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <span>© {company.name}</span>
        <span>Kontraktor &amp; Renovasi Bangunan di Bali</span>
        <Link href="/kontak" className="text-link">Kontak <Icon name="arrow-up-right" size={15} /></Link>
      </div>
    </footer>
  );
}
