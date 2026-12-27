import type { Metadata } from "next";
import { PageHeading, ProjectInquiry, ServiceGrid } from "../_components/sections";
import { services } from "../_components/site-content";

export const metadata: Metadata = { title: "Layanan" };

export default function ServicesPage() {
  return (
    <>
      <PageHeading title="Layanan Kami">
        Jasa pembangunan dari nol hingga finishing, renovasi, dan perbaikan bangunan di Bali.
      </PageHeading>
      <section className="site-shell section-space" aria-labelledby="all-services">
        <h2 id="all-services" className="sr-only">Daftar layanan konstruksi dan renovasi</h2>
        <ServiceGrid items={Object.values(services)} />
      </section>
      <div className="site-shell before-footer"><ProjectInquiry /></div>
    </>
  );
}
