import Image from "next/image";
import Link from "next/link";
import { Icon } from "./_components/icon";
import { ProjectGrid, ProjectInquiry, ServiceGrid } from "./_components/sections";
import { company, projects, services, whatsappUrl } from "./_components/site-content";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="site-shell hero-shell">
          <div className="hero-copy">
            <p className="hero-kicker">Kontraktor &amp; Renovasi di Bali</p>
            <h1 id="hero-title">Membangun &amp; Merenovasi Bangunan <span>Berkualitas di Bali</span></h1>
            <p className="hero-description">
              Kami melayani pembangunan dari nol hingga finishing, dak, pagar, kanopi, renovasi rumah, dan perbaikan bangunan.
            </p>
            <div className="hero-actions">
              <a className="button button-accent" href={whatsappUrl()}>
                Minta Penawaran Gratis <Icon name="arrow-up-right" size={18} />
              </a>
              <Link className="button button-outline" href="/portofolio">
                Lihat Portofolio <Icon name="arrow-right" size={18} />
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src="/images/hero-konstruksi.png"
            alt="Dua pekerja memeriksa gambar konstruksi di lokasi pembangunan"
            fill
            unoptimized
            fetchPriority="high"
            loading="eager"
          />
        </div>
      </section>

      <section className="highlights" aria-label="Area layanan dan komitmen kami">
        <div className="site-shell highlights-grid">
          <div className="highlight">
            <Icon name="map-pin" size={24} />
            <div><strong>Area Layanan</strong><p>{company.areas}</p></div>
          </div>
          <div className="highlight">
            <Icon name="clipboard-list" size={24} />
            <div><strong>RAB Transparan</strong><p>Rincian biaya yang jelas sebelum pekerjaan dimulai</p></div>
          </div>
          <div className="highlight">
            <Icon name="shield-check" size={24} />
            <div><strong>Garansi Pekerjaan</strong><p>Garansi untuk setiap pekerjaan yang diselesaikan</p></div>
          </div>
        </div>
      </section>

      <section className="site-shell section-space" aria-labelledby="services-heading">
        <div className="section-heading">
          <h2 id="services-heading">Layanan Kami</h2>
          <p>Jasa konstruksi dan renovasi untuk rumah, vila, dan bangunan komersial.</p>
        </div>
        <ServiceGrid items={[services.construction, services.renovation, services.fences]} />
        <Link className="text-link section-link" href="/layanan">Lihat semua layanan <Icon name="arrow-right" size={18} /></Link>
      </section>

      <section className="profile-preview" aria-labelledby="profile-heading">
        <div className="site-shell section-space profile-preview-layout">
          <div className="section-heading">
            <h2 id="profile-heading">CV Yulia Karya</h2>
            <p>Kontraktor berbasis di Tabanan yang menggunakan material premium dan tenaga berpengalaman untuk pekerjaan struktur, renovasi, dan finishing di Bali.</p>
            <Link className="text-link section-link" href="/profil">Kenali kami <Icon name="arrow-right" size={18} /></Link>
          </div>
          <div className="promotion">
            <Icon name="gift" size={26} />
            <div><h3>Gratis 1 unit AC</h3><p>Untuk setiap proyek pembangunan dari nol hingga finishing.</p></div>
          </div>
        </div>
      </section>

      <section className="site-shell section-space" aria-labelledby="projects-heading">
        <div className="section-heading">
          <h2 id="projects-heading">Contoh Proyek Kami</h2>
        </div>
        <ProjectGrid items={projects.slice(0, 2)} />
        <Link className="text-link section-link" href="/portofolio">Lihat portofolio <Icon name="arrow-right" size={18} /></Link>
      </section>

      <div className="site-shell before-footer"><ProjectInquiry /></div>
    </>
  );
}
