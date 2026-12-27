import Image from "next/image";
import type { StockPhoto as StockPhotoData } from "./site-content";

export function StockPhoto({ photo }: { photo: StockPhotoData }) {
  return <Image src={photo.src} alt={photo.alt} fill unoptimized referrerPolicy="no-referrer" />;
}
