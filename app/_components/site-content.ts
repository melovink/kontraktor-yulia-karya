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

export type StockPhoto = { src: string; alt: string; source: string };

export type PhotoEntry = {
  title: string;
  description: string;
  photo: StockPhoto;
  category?: string;
  location?: string | null;
};

function pexelsPhoto(id: number, slug: string, alt: string): StockPhoto {
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`,
    alt,
    source: `https://www.pexels.com/photo/${slug}-${id}/`,
  };
}

const photos = {
  foundation: pexelsPhoto(14546924, "construction-workers-building-concrete-columns", "Pekerja menyiapkan fondasi dengan tulangan baja dan penyangga kayu"),
  gate: pexelsPhoto(14355575, "black-metal-gate-outside-of-a-family-house", "Pagar besi hitam di depan rumah dengan tanaman di sekelilingnya"),
  roof: pexelsPhoto(9431615, "handyman-putting-roof-tiles-on-roof", "Pekerja memasang penutup atap di atas bangunan"),
  renovation: pexelsPhoto(11427524, "man-doing-construction-work-inside-house", "Pekerja memasang panel dinding di dalam rumah"),
  tiling: pexelsPhoto(29181494, "construction-worker-laying-tile-in-renovation-project", "Tukang memasang keramik lantai di dalam bangunan"),
  waterproofing: {
    src: "https://cdn.pixabay.com/photo/2022/10/09/07/22/waterproofing-7508368_1280.jpg",
    alt: "Pekerja menyemprot permukaan atap datar dengan selang bertekanan",
    source: "https://pixabay.com/photos/waterproofing-workers-7508368/",
  },
  panel: pexelsPhoto(9679179, "a-man-working-on-the-circuit-breaker-switch", "Teknisi bekerja pada panel pemutus arus di dalam ruangan"),
  terrace: pexelsPhoto(20608916, "plants-and-tree-on-house-terrace", "Teras rumah dengan pergola kayu dan tanaman"),
};

export const services = {
  construction: {
    icon: "hard-hat",
    title: "Pembangunan dari Nol",
    description: "Pembangunan hingga finishing, mencakup fondasi cakar ayam, dak beton, struktur bangunan, dan pekerjaan akhir.",
    photo: photos.foundation,
  },
  fences: {
    icon: "brick-wall",
    title: "Pagar & Tembok",
    description: "Pembuatan pagar dan tembok dari bata ringan, besi, kayu gelam, bambu, dan material lain sesuai kebutuhan.",
    photo: photos.gate,
  },
  canopies: {
    icon: "warehouse",
    title: "Kanopi, Tangga & Atap",
    description: "Pembuatan kanopi, tangga putar besi, atap baja ringan, serta pekerjaan pemasangan kaca.",
    photo: photos.roof,
  },
  renovation: {
    icon: "house",
    title: "Renovasi Bangunan",
    description: "Renovasi rumah, kos-kosan, rumah BTN, apartemen, vila, dan hotel, termasuk perbaikan bangunan.",
    photo: photos.renovation,
  },
  tiling: {
    icon: "layers",
    title: "Keramik & Granit",
    description: "Pemasangan keramik dan granit untuk lantai dan dinding.",
    photo: photos.tiling,
  },
  waterproofing: {
    icon: "droplets",
    title: "Waterproofing & Kebocoran",
    description: "Pelapisan kedap air dan perbaikan kebocoran pada dak, talang, serta bagian bangunan lainnya.",
    photo: photos.waterproofing,
  },
  electrical: {
    icon: "zap",
    title: "Instalasi Listrik",
    description: "Pemasangan instalasi listrik untuk proyek pembangunan dan renovasi bangunan.",
    photo: photos.panel,
  },
} satisfies Record<string, { icon: IconName; title: string; description: string; photo: StockPhoto }>;

export type Service = (typeof services)[keyof typeof services];

export const projects = [
  {
    title: "Pembuatan Dak Beton + Tangga Putar",
    category: "Pekerjaan struktur",
    location: "Tabanan",
    description: "Contoh penambahan dak beton untuk area jemur di lantai atas. Tangga putar besi direncanakan di sisi bangunan agar akses baru tetap hemat ruang.",
    photo: pexelsPhoto(37121406, "construction-workers-pouring-concrete-on-job-site", "Pekerja menuang dan meratakan beton di lokasi pembangunan"),
  },
  {
    title: "Pagar Bata Ringan dengan Cat Tekstur",
    category: "Pagar & tembok",
    location: "Badung",
    description: "Contoh pembuatan pagar depan dari bata ringan dengan lapisan cat tekstur. Akses kendaraan dan pejalan kaki dipisahkan agar halaman depan lebih mudah digunakan.",
    photo: pexelsPhoto(12276522, "a-man-constructing-a-hallow-blacks-wall", "Tukang menyusun blok beton untuk dinding luar"),
  },
  {
    title: "Perbaikan Talang & Waterproofing",
    category: "Perbaikan bangunan",
    location: "Denpasar",
    description: "Contoh perbaikan kebocoran pada sambungan talang dan permukaan dak. Lingkup pekerjaan meliputi pemeriksaan aliran air dan pelapisan ulang area yang sering tergenang.",
    photo: photos.waterproofing,
  },
  {
    title: "Renovasi Rumah Tinggal",
    category: "Renovasi",
    location: null,
    description: "Contoh renovasi bertahap pada ruang keluarga dan dapur. Lantai diganti, dinding diperbaiki, dan titik lampu ditata ulang sesuai penggunaan setiap ruang.",
    photo: photos.tiling,
  },
  {
    title: "Pembangunan Rumah Dua Lantai",
    category: "Pembangunan baru",
    location: "Kediri, Tabanan",
    description: "Contoh pembangunan rumah di lahan yang belum terbangun. Ruang keluarga berada di lantai dasar, sedangkan kamar tidur di lantai atas mendapat bukaan untuk cahaya dan ventilasi.",
    photo: photos.foundation,
  },
  {
    title: "Kanopi & Peneduh Teras",
    category: "Kanopi & atap",
    location: "Mengwi, Badung",
    description: "Contoh penataan teras belakang dengan peneduh dan area duduk. Rangka peneduh disesuaikan dengan bukaan pintu dan jalur menuju taman.",
    photo: photos.terrace,
  },
  {
    title: "Penataan Area Luar Vila",
    category: "Renovasi vila",
    location: "Kerobokan, Badung",
    description: "Contoh pembaruan teras dan jalur taman pada vila tropis. Akses dari ruang keluarga ke halaman dibuat lebih lapang, dengan area duduk di dekat taman.",
    photo: pexelsPhoto(8085351, "modern-garden-and-house", "Eksterior vila dengan taman tropis dan kolam refleksi"),
  },
  {
    title: "Pembaruan Panel Listrik Ruko",
    category: "Instalasi listrik",
    location: "Denpasar",
    description: "Contoh pembaruan instalasi listrik untuk ruko. Panel dan jalur kabel ditata ulang agar titik lampu dan stopkontak tiap ruang lebih mudah diperiksa.",
    photo: photos.panel,
  },
] satisfies PhotoEntry[];

export const galleryPhotos = [
  {
    title: "Tangga Putar",
    description: "Ilustrasi tangga putar di sisi bangunan. Bentuknya memberi akses ke lantai atas dengan jejak yang ringkas di halaman.",
    photo: pexelsPhoto(11208170, "spiral-staircase-near-concrete-building", "Tangga putar di sisi dinding beton"),
  },
  {
    title: "Pembesian",
    description: "Ilustrasi tahap persiapan tulangan sebelum pengecoran. Pekerja merakit rangka baja pada area yang akan membentuk struktur beton.",
    photo: pexelsPhoto(35049145, "construction-workers-reinforcing-steel-bars-on-site", "Dua pekerja memasang tulangan baja"),
  },
  {
    title: "Pekerjaan Lapangan",
    description: "Ilustrasi kegiatan di lokasi konstruksi. Area kerja, penyimpanan material, dan jalur peralatan diatur agar setiap tahap bisa berjalan berurutan.",
    photo: pexelsPhoto(14590528, "workers-at-construction-site", "Pekerja dan peralatan di lokasi konstruksi di Jawa Barat"),
  },
  {
    title: "Vila di Bali",
    description: "Ilustrasi hubungan ruang dalam dan area kolam pada vila tropis. Bukaan lebar menghadap teras dan tanaman di sekitar kolam.",
    photo: pexelsPhoto(33709939, "modern-bali-villa-with-private-pool-and-tropical-design", "Vila modern dengan kolam renang dan tanaman tropis di Bali"),
  },
  {
    title: "Pemasangan Keramik Fasad",
    description: "Ilustrasi pemasangan keramik pada dinding luar. Susunan nat yang konsisten membantu menjaga garis fasad tetap rapi.",
    photo: pexelsPhoto(20381405, "man-lays-tiles-on-a-building", "Pekerja memasang keramik pada fasad bangunan"),
  },
  {
    title: "Pagar Besi Minimalis",
    description: "Contoh tampilan gerbang besi dengan garis sederhana. Rangka berpadu dengan dinding beton dan bukaan masuk yang lebar.",
    photo: pexelsPhoto(2457833, "closed-black-gate", "Gerbang besi hitam dengan garis vertikal di depan bangunan"),
  },
  {
    title: "Pekerjaan Penutup Atap",
    description: "Ilustrasi pemasangan penutup atap dari sudut halaman. Foto memperlihatkan bidang atap yang dikerjakan sebelum tahap pemeriksaan akhir.",
    photo: pexelsPhoto(15964928, "low-angle-shot-of-builders-fixing-a-tiled-roof-against-blue-sky", "Pekerja di atas atap genteng dengan latar langit biru"),
  },
  {
    title: "Interior Vila",
    description: "Referensi ruang keluarga dengan pencahayaan alami dan material bernuansa kayu. Pilihan warna netral menyatukan lantai, dinding, dan furnitur.",
    photo: pexelsPhoto(28256945, "living-room", "Ruang keluarga vila dengan material alami dan interior bernuansa netral"),
  },
  {
    title: "Pengecatan Interior",
    description: "Ilustrasi pekerjaan finishing dinding setelah permukaan dipersiapkan. Pengecatan akhir membantu menyeragamkan tampilan ruang yang direnovasi.",
    photo: pexelsPhoto(5493654, "construction-workers-renovating-a-house", "Pekerja menggunakan rol untuk mengecat dinding interior"),
  },
  {
    title: "Pemeriksaan Panel Listrik",
    description: "Ilustrasi pemeriksaan panel dan sambungan di ruang utilitas. Pengecekan dilakukan sebelum instalasi digunakan kembali.",
    photo: pexelsPhoto(10871585, "electricians-at-work", "Dua teknisi memeriksa panel listrik di dalam ruangan"),
  },
] satisfies PhotoEntry[];
