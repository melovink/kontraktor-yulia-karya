import type { IconName } from "./icon";

export const company = {
  name: "CV Yulia Karya",
  phone: "082266315178",
  email: "cvyuliakaryakontraktor@gmail.com",
  address: "Jl. Pantai Kedungu, Perumahan Taman Tirta, Banjar Antugan, Nyitdah, Kediri, Tabanan, Bali",
  areas: "Tabanan, Badung, Denpasar, dan sekitarnya",
};

export const whatsappBaseUrl = `https://wa.me/${company.phone.replace(/^0/, "62")}`;

export function whatsappUrl(message = "Halo CV Yulia Karya, saya ingin meminta RAB dan penawaran untuk proyek saya.") {
  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/profil", label: "Profil" },
  { href: "/layanan", label: "Layanan" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
] as const;

export const services = {
  construction: {
    icon: "hard-hat",
    title: "Pembangunan dari Nol",
    description: "Pembangunan hingga finishing, mencakup fondasi cakar ayam, dak beton, struktur bangunan, dan pekerjaan akhir.",
  },
  fences: {
    icon: "brick-wall",
    title: "Pagar & Tembok",
    description: "Pembuatan pagar dan tembok dari bata ringan, besi, kayu gelam, bambu, dan material lain sesuai kebutuhan.",
  },
  canopies: {
    icon: "warehouse",
    title: "Kanopi, Tangga & Atap",
    description: "Pembuatan kanopi, tangga putar besi, atap baja ringan, serta pekerjaan pemasangan kaca.",
  },
  renovation: {
    icon: "house",
    title: "Renovasi Bangunan",
    description: "Renovasi rumah, kos-kosan, rumah BTN, apartemen, vila, dan hotel, termasuk perbaikan bangunan.",
  },
  tiling: {
    icon: "layers",
    title: "Keramik & Granit",
    description: "Pemasangan keramik dan granit untuk lantai dan dinding.",
  },
  waterproofing: {
    icon: "droplets",
    title: "Waterproofing & Kebocoran",
    description: "Pelapisan kedap air dan perbaikan kebocoran pada dak, talang, serta bagian bangunan lainnya.",
  },
  electrical: {
    icon: "zap",
    title: "Instalasi Listrik",
    description: "Pemasangan instalasi listrik untuk proyek pembangunan dan renovasi bangunan.",
  },
} satisfies Record<string, { icon: IconName; title: string; description: string }>;

export type Service = (typeof services)[keyof typeof services];

export type StockPhoto = { src: string; alt: string; source: string };

function pexelsPhoto(id: number, slug: string, alt: string): StockPhoto {
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`,
    alt,
    source: `https://www.pexels.com/photo/${slug}-${id}/`,
  };
}

export const projects = [
  {
    title: "Pembuatan Dak Beton + Tangga Putar",
    category: "Pekerjaan struktur",
    location: "Tabanan",
    photo: pexelsPhoto(37121406, "construction-workers-pouring-concrete-on-job-site", "Pekerja menuang dan meratakan beton di lokasi pembangunan"),
  },
  {
    title: "Pagar Bata Ringan dengan Cat Tekstur",
    category: "Pagar & tembok",
    location: "Badung",
    photo: pexelsPhoto(12276522, "a-man-constructing-a-hallow-blacks-wall", "Tukang menyusun blok beton untuk dinding luar"),
  },
  {
    title: "Perbaikan Talang & Waterproofing",
    category: "Perbaikan bangunan",
    location: "Denpasar",
    photo: {
      src: "https://cdn.pixabay.com/photo/2022/10/09/07/22/waterproofing-7508368_1280.jpg",
      alt: "Pekerja menyemprot permukaan atap datar dengan selang bertekanan",
      source: "https://pixabay.com/photos/waterproofing-workers-7508368/",
    },
  },
  {
    title: "Renovasi Rumah Tinggal",
    category: "Renovasi",
    location: null,
    photo: pexelsPhoto(29181494, "construction-worker-laying-tile-in-renovation-project", "Tukang memasang keramik lantai di dalam bangunan"),
  },
];

export const galleryPhotos = [
  {
    title: "Tangga Putar",
    photo: pexelsPhoto(11208170, "spiral-staircase-near-concrete-building", "Tangga putar di sisi dinding beton"),
  },
  {
    title: "Pembesian",
    photo: pexelsPhoto(35049145, "construction-workers-reinforcing-steel-bars-on-site", "Dua pekerja memasang tulangan baja"),
  },
  {
    title: "Pekerjaan Lapangan",
    photo: pexelsPhoto(14590528, "workers-at-construction-site", "Pekerja dan peralatan di lokasi konstruksi di Jawa Barat"),
  },
  {
    title: "Vila di Bali",
    photo: pexelsPhoto(33709939, "modern-bali-villa-with-private-pool-and-tropical-design", "Vila modern dengan kolam renang dan tanaman tropis di Bali"),
  },
];
