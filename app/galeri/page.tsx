import type { Metadata } from "next";
import { PageHeading, PhotoFigure } from "../_components/sections";
import { galleryPhotos } from "../_components/site-content";

export const metadata: Metadata = { title: "Galeri" };

export default function GalleryPage() {
  return (
    <>
      <PageHeading title="Galeri">Foto ilustrasi pekerjaan konstruksi dan hasil bangunan.</PageHeading>
      <div className="site-shell section-space gallery-grid">
        {galleryPhotos.map(({ photo, title }) => (
          <PhotoFigure key={title} photo={photo} title={title} />
        ))}
      </div>
    </>
  );
}
