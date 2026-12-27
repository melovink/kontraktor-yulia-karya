import type { Metadata } from "next";
import { PhotoGrid } from "../_components/photo-grid";
import { PageHeading } from "../_components/sections";
import { galleryPhotos } from "../_components/site-content";

export const metadata: Metadata = { title: "Galeri" };

export default function GalleryPage() {
  return (
    <>
      <PageHeading title="Galeri">Foto ilustrasi pekerjaan konstruksi dan hasil bangunan. Pilih foto untuk melihat keterangannya.</PageHeading>
      <section className="site-shell section-space" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="sr-only">Daftar foto ilustrasi</h2>
        <PhotoGrid items={galleryPhotos} variant="gallery" />
      </section>
    </>
  );
}
