import type { Metadata } from "next";
import { PageHeading, ProjectGrid, ProjectInquiry } from "../_components/sections";
import { projects } from "../_components/site-content";

export const metadata: Metadata = { title: "Portofolio" };

export default function PortfolioPage() {
  return (
    <>
      <PageHeading title="Portofolio">
        Contoh proyek pembangunan, renovasi, dan perbaikan bangunan kami di Bali.
      </PageHeading>
      <section className="site-shell section-space" aria-labelledby="all-projects">
        <h2 id="all-projects" className="sr-only">Contoh proyek CV Yulia Karya</h2>
        <ProjectGrid items={projects} />
      </section>
      <div className="site-shell before-footer"><ProjectInquiry /></div>
    </>
  );
}
