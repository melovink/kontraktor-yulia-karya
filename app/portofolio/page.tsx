import type { Metadata } from "next";
import { PhotoGrid } from "../_components/photo-grid";
import { PageHeading, ProjectInquiry } from "../_components/sections";
import { projects } from "../_components/site-content";

export const metadata: Metadata = { title: "Portofolio" };

export default function PortfolioPage() {
  return (
    <>
      <PageHeading title="Portofolio">
        Contoh proyek pembangunan, renovasi, dan perbaikan bangunan di Bali. Pilih proyek untuk melihat detailnya.
      </PageHeading>
      <section className="site-shell section-space" aria-labelledby="all-projects">
        <h2 id="all-projects" className="sr-only">Daftar contoh proyek</h2>
        <PhotoGrid items={projects} variant="portfolio" />
      </section>
      <div className="site-shell before-footer"><ProjectInquiry /></div>
    </>
  );
}
