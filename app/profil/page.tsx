import type { Metadata } from "next";
import { Icon } from "../_components/icon";
import { PageHeading, ProjectInquiry } from "../_components/sections";
import { company } from "../_components/site-content";

export const metadata: Metadata = { title: "Profil" };

const commitments = [
  "Menggunakan material berkualitas sesuai spesifikasi proyek.",
  "Menyelesaikan proyek sesuai waktu yang disepakati.",
  "Menyusun RAB yang jelas dan transparan untuk klien.",
  "Memberikan garansi untuk setiap pekerjaan yang diselesaikan.",
];

export default function ProfilePage() {
  return (
    <>
      <PageHeading title="Profil CV Yulia Karya">
        Perusahaan jasa kontraktor dan renovasi bangunan yang berbasis di Bali.
      </PageHeading>
      <div className="site-shell section-space detail-layout">
        <div className="profile-main">
          <section className="copy-section" aria-labelledby="about-title">
            <h2 id="about-title">Tentang Kami</h2>
            <p>CV Yulia Karya melayani {company.areas}. Kami berpengalaman mengerjakan pembangunan rumah tinggal dan vila, renovasi, pembuatan dak, pagar, kanopi, serta perbaikan bangunan.</p>
          </section>
          <section className="copy-section" aria-labelledby="vision-title">
            <h2 id="vision-title">Visi</h2>
            <p>Menjadi mitra kontraktor terpercaya di Bali dengan pengerjaan yang rapi, material berkualitas, dan harga yang transparan.</p>
          </section>
          <section className="copy-section" aria-labelledby="mission-title">
            <h2 id="mission-title">Misi</h2>
            <ul className="mission-list">
              {commitments.map((commitment) => (
                <li key={commitment}><Icon name="check" size={19} /> <span>{commitment}</span></li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="promotion profile-promotion" aria-labelledby="promo-title">
          <Icon name="gift" size={29} />
          <div>
            <h2 id="promo-title">Gratis 1 unit AC</h2>
            <p>Promo untuk setiap proyek pembangunan dari nol hingga finishing.</p>
          </div>
        </aside>
      </div>
      <div className="site-shell before-footer"><ProjectInquiry /></div>
    </>
  );
}
