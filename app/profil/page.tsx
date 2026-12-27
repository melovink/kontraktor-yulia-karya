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
      <div className="site-shell section-space profile-layout">
        <section className="profile-panel profile-about" aria-labelledby="about-title">
          <h2 id="about-title">Tentang Kami</h2>
          <p>CV Yulia Karya melayani {company.areas}. Kami berpengalaman mengerjakan pembangunan rumah tinggal dan vila, renovasi, pembuatan dak, pagar, kanopi, serta perbaikan bangunan.</p>
        </section>
        <div className="profile-principles">
          <section className="profile-panel profile-vision" aria-labelledby="vision-title">
            <h2 id="vision-title">Visi</h2>
            <p>Menjadi mitra kontraktor terpercaya di Bali dengan pengerjaan yang rapi, material berkualitas, dan harga yang transparan.</p>
          </section>
          <section className="profile-panel profile-mission" aria-labelledby="mission-title">
            <h2 id="mission-title">Misi</h2>
            <ul className="mission-list">
              {commitments.map((commitment) => (
                <li key={commitment}><Icon name="check" size={19} /> <span>{commitment}</span></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <div className="site-shell before-footer"><ProjectInquiry /></div>
    </>
  );
}
