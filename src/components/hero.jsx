import { useState } from "react";
import heroImg from "../assets/heroimg.png";
import logoImg from "../assets/Logo2.png";
import { Calendar, Users, Sparkles } from "lucide-react";
import SocialCards from "./SocialCards";
import ShowcaseSlider from "./ShowCaseSlider";
import TestimonialSlider from "./Partner";

// foto untuk card about
import foto1 from "../assets/assetService/1.jpg";
import foto2 from "../assets/assetService/2.jpg";
import foto3 from "../assets/assetService/3.jpg";
import CatalogSlider from "./CatalogSlider";

// foto untuk card catalog
import fotoc1 from "../assets/assetCatalog/1.jpg";
import fotoc2 from "../assets/assetCatalog/2.jpg";
import fotoc3 from "../assets/assetCatalog/3.jpg";
import fotoc4 from "../assets/assetCatalog/4.jpg";
import fotoc5 from "../assets/assetCatalog/5.jpg";
import fotoc6 from "../assets/assetCatalog/6.jpg";
import fotoc7 from "../assets/assetCatalog/7.jpg";
import fotoc8 from "../assets/assetCatalog/8.jpg";
import fotoc9 from "../assets/assetCatalog/9.jpg";
import fotoc10 from "../assets/assetCatalog/10.jpg";
import fotoc11 from "../assets/assetCatalog/11.jpg";
import fotoc12 from "../assets/assetCatalog/12.jpg";
import fotoc13 from "../assets/assetCatalog/13.jpg";
import fotoc14 from "../assets/assetCatalog/14.jpg";

// foto untuk showcase
import fotos1 from "../assets/assetRealty/1.jpg";
import fotos2 from "../assets/assetRealty/2.jpg";
import fotos3 from "../assets/assetRealty/3.jpg";

// foto untuk partner
import fotop1 from "../assets/assetPartner/1.png";
import fotop2 from "../assets/assetPartner/Logo (1).png";
import fotop3 from "../assets/assetPartner/Logo (2).png";
import fotop4 from "../assets/assetPartner/Logo (3).png";
import fotop5 from "../assets/assetPartner/Logo (4).png";
import fotop6 from "../assets/assetPartner/Logo (5).png";
import fotop7 from "../assets/assetPartner/Logo (6).png";
import fotop8 from "../assets/assetPartner/Logo (7).png";
import fotop9 from "../assets/assetPartner/Logo (8).png";
import fotop10 from "../assets/assetPartner/Logo (9).png";
import fotop11 from "../assets/assetPartner/Logo (10).png";
import fotop12 from "../assets/assetPartner/Logo (11).png";
import fotop13 from "../assets/assetPartner/Logo (12).png";
import fotop14 from "../assets/assetPartner/Logo (13).png";

const GALERY_CARDS = [
  {
    imgUrl: foto1,
    title: "DEKORASI DALAM GEDUNG",
    subtitle:
      "Dekorasi di sebuah venue bisa menjadi tempat terbaik untuk melakukan prosesi pernikahan selain tempat yang memadai, dekorasi dan acara pun akan terkesan lebih rapih dan tertata walaupun dengan waktu yg terbatas",
    ctaText: "Lihat Galeri",
    linkUrl:
      "https://drive.google.com/drive/folders/19Mlfa9FcbQaANIgVA7o6CCzGiR2SMdBr",
  },
  {
    imgUrl: foto2,
    title: "DEKORASI PADA TENDA",
    subtitle:
      "Dekorasi pada tenda menjadi sarana alternatif untuk para calon pengantin, selain waktu / durasi yang panjang, dekorasi pada tenda pun akan selalu kami maksimalkan agar sesuai dengan wedding dream kalian.",
    ctaText: "Lihat Galeri",
    linkUrl:
      "https://drive.google.com/drive/folders/17UhyJGH06cFStST2MfMMWKs96fjGBSux",
  },
  {
    imgUrl: foto3,
    title: "MAKE UP ARTIST & ATTIRE",
    subtitle:
      "Ketika akan melangsungkan pernikahan, kamu pasti ingin tampil prima dan cantik jelita. Untuk menunjang harapan itu, kamu harus menemukan make up artist (MUA) yang tepat yang bisa merias wajahmu dengan ayu dan sesuai dengan bentuk wajah dan warna kulit",
    ctaText: "Lihat Galeri",
    linkUrl:
      "https://drive.google.com/drive/folders/1XVZograp_YcKxEzEhiDT9g3yLOrB4aQH",
  },
];

const GALERY_ALL = [
  // slide 1 gallery gedung
  {
    imgUrl: fotoc1,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Pintu Masuk Gedung • Flower Arch",
    title: "Gapura Bunga Pastel",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/19Mlfa9FcbQaANIgVA7o6CCzGiR2SMdBr",
  },
  {
    imgUrl: fotoc2,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Main Stage Gedung • Karpet Merah",
    title: "Pelaminan Putih Klasik",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/19Mlfa9FcbQaANIgVA7o6CCzGiR2SMdBr",
  },
  {
    imgUrl: fotoc3,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Lorong Masuk Gedung • Standing Lamp",
    title: "Royal Entrance Aisle",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/19Mlfa9FcbQaANIgVA7o6CCzGiR2SMdBr",
  },
  {
    imgUrl: fotoc4,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Aula Gedung • Hanging Floral",
    title: "Sakral Putih Melati",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/19Mlfa9FcbQaANIgVA7o6CCzGiR2SMdBr",
  },
  {
    imgUrl: fotoc5,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Panggung Pelaminan • Candle Lighting",
    title: "White & Sage Pelaminan",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/19Mlfa9FcbQaANIgVA7o6CCzGiR2SMdBr",
  },
  {
    imgUrl: fotoc6,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Area Akad Gedung • Gold Frame",
    title: "Akad Nikah Pilar Klasik",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/19Mlfa9FcbQaANIgVA7o6CCzGiR2SMdBr",
  },
  // slide 2 gallery tenda
  {
    imgUrl: fotoc6,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Area Penyambutan Tenda • Welcome Arch",
    title: "Gerbang Tamu Putih Klasik",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/17UhyJGH06cFStST2MfMMWKs96fjGBSux",
  },
  {
    imgUrl: fotoc7,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Lorong Tenda • Plafon Kain Serut ",
    title: "Kirab Tenda Serut Pastel ",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/17UhyJGH06cFStST2MfMMWKs96fjGBSux",
  },
  {
    imgUrl: fotoc8,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Pelaminan Tenda VIP • Pastel Floral",
    title: "Pelaminan Peach & Cream",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/17UhyJGH06cFStST2MfMMWKs96fjGBSux",
  },
  {
    imgUrl: fotoc9,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Panggung Tenda • Monochrome Theme",
    title: "Pelaminan Hitam Putih Elegan",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/17UhyJGH06cFStST2MfMMWKs96fjGBSux",
  },
  {
    imgUrl: fotoc10,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Full Set Tenda • Chandelier & Butterfly",
    title: "Royal Black & White Tenda",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/17UhyJGH06cFStST2MfMMWKs96fjGBSux",
  },
  {
    imgUrl: fotoc11,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Set Kursi Pelaminan • Warm Bulb",
    title: "Modern Garden Tenda",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/17UhyJGH06cFStST2MfMMWKs96fjGBSux",
  },
  // slide 3 make up artist
  {
    imgUrl: fotoc12,
    badgeLeft: "MUA & ATTIRE",
    badgeRight: "",
    location: "Rias Hijab Modern • Soft Glam & Pearl Veil",
    title: "Hijab Bridal Soft Pastel",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/1XVZograp_YcKxEzEhiDT9g3yLOrB4aQH",
  },
  {
    imgUrl: fotoc13,
    badgeLeft: "MUA & ATTIRE",
    badgeRight: "",
    location: "Rias Adat Sunda • Siger Emas & Ronce Melati",
    title: "Sunda Siger Klasik Gold",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/1XVZograp_YcKxEzEhiDT9g3yLOrB4aQH",
  },
  {
    imgUrl: fotoc14,
    badgeLeft: "MUA & ATTIRE",
    badgeRight: "",
    location: "Rias Adat Nusantara • Mahkota & Kebaya Navy",
    title: "Royal Nusantara Maroon Gold",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "https://drive.google.com/drive/folders/1XVZograp_YcKxEzEhiDT9g3yLOrB4aQH",
  },
];

const SHOWCASE_DATA = [
  {
    imgUrl: fotos1,
    title: "MASTER OF CEREMONY",
    description: "Available : Akad / Lamaran | Resepsi | Sungkeman.",
    ctaText: "Lihat Paket",
    linkUrl: "#galeri-gedung",
  },
  {
    imgUrl: fotos2,
    title: "Make up artist & attire",
    description:
      "Available : Akad / Lamaran | Wedding | Prawedding | Graduation.",
    ctaText: "Lihat Paket",
    linkUrl: "#galeri-tenda",
  },
  {
    imgUrl: fotos3,
    title: "Photographer",
    description:
      "Avaiable : Studio Photo | Akad  / Lamaran | Wedding | Prawedding",
    ctaText: "Lihat Koleksi",
    linkUrl: "#mua-attire",
  },
];

const TESTIMONI_ZAHRA = [
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop2,
    quote:
      "Merancang konsep, menyusun rundown, hingga mengoordinasikan seluruh kebutuhan vendor di lapangan agar calon pengantin dan keluarga dapat menikmati momen bahagia dengan tenang tanpa rasa khawatir .",
    name: "Menikahimu.id",
    location: "Planner • Orginizer • Tools",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: logoImg,
    quote:
      "Spesialis tata ruang dan dekorasi pernikahan berkonsep modern maupun klasik untuk venue gedung hingga tenda outdoor, terintegrasi penuh dengan layanan wedding planner profesional.",
    name: "Zahra Dekorasi",
    location: "Details-Concept • Wedding Decoration",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop3,
    quote:
      "Menghadirkan sentuhan riasan wajah yang flawless, elegan, dan tahan lama untuk momen pernikahan, lamaran, wisuda, hingga berbagai acara spesial di area Bogor dan Sukabumi.",
    name: "Ijonk Pamungkas",
    location: "MUA • Bogor • Sukabumi",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop4,
    quote:
      "Menghadirkan sentuhan Natural Fresh Makeup yang lembut, anggun, dan memancarkan pesona alami untuk momen pernikahan, lamaran, hingga wisuda di area Jabodetabek.",
    name: "Intan Wedding",
    location: "Professional MUA • Natural Fresh Makeup",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop5,
    quote:
      "Pelayanan tim sangat ramah dan tepat waktu dari loading dekorasi sampai acara selesai. Terima kasih sudah mewujudkan akad nikah yang sakral dan hangat.",
    name: "DSA Putra Fotogragi",
    location: "Photography • Videography",
  },

  {
    bgImgUrl: fotop1,
    avatarUrl: fotop6,
    quote:
      "Menyediakan layanan tata rias wajah, hijab styling, dan hair do profesional untuk pernikahan maupun berbagai acara spesial di area Caringin, Bogor, Jabodetabek.",
    name: "Jari Jemari Azka",
    location: "MUA • Hijab • Hair",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop7,
    quote:
      "Partner musik pernikahan dan event yang menyuguhkan aransemen lagu romantis hingga meriah, didukung sistem audio profesional untuk kenyamanan seluruh tamu undangan.",
    name: "BSWE Music",
    location: "Music • Wedding • Event",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop8,
    quote:
      "Menghadirkan layanan fotografi, videografi, serta studio foto profesional untuk mengabadikan momen pernikahan, prewedding, lamaran, hingga wisuda dengan visual yang tajam dan penuh cerita.",
    name: "POSMED Photography",
    location: "Prewedding • Engagement • Family • Graduation • Wedding",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop9,
    quote:
      "Menghadirkan layanan pernikahan terpadu mulai dari perencanaan wedding organizer, tata rias pengantin (MUA), hingga dekorasi elegan untuk mewujudkan pesta impian yang berkesan.",
    name: "Yulianita Wedding Organizer",
    location: "MUA • Decoration • Entrepreneur",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop10,
    quote:
      "Menghadirkan hiburan musik live dan penampilan band profesional yang menghidupkan suasana pesta pernikahan maupun berbagai acara spesial di area Sukabumi, Jabodetabek, Cianjur, hingga Bandung.",
    name: "Happy Project",
    location: "Musician • Band",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop11,
    quote:
      "Memandu seluruh rangkaian prosesi akad nikah, sungkeman, lamaran, hingga resepsi dengan pembawaan yang hangat, khidmat, dan tertata rapi agar acara berkesan bagi kedua mempelai dan tamu undangan.",
    name: "Fikriyah Wulan Sari",
    location: "Master Of Ceremony",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop12,
    quote:
      "Menghadirkan layanan fotografi dan videografi profesional untuk mengabadikan pernikahan adat Batak maupun Nasional, sesi prewedding, lamaran, hingga prosesi martumpol di area Bogor dan sekitarnya.",
    name: "Dreamers Storie",
    location: "Photography • Videography",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop13,
    quote:
      "Makeup Artist bersertifikat yang menghadirkan layanan riasan pengantin, paket pernikahan lengkap, hingga tata rias lamaran dan wisuda dengan hasil anggun yang memancarkan pesona terbaik di hari istimewa Anda.",
    name: "Febbynar",
    location: "Pro • MUA",
  },
  {
    bgImgUrl: fotop1,
    avatarUrl: fotop14,
    quote:
      "Fotografer pernikahan dan prewedding berbasis di Sukabumi yang mengabadikan setiap momen emosional, detail sakral, dan kisah cinta pasangan dalam bidikan artistik yang abadi.",
    name: "Artina Photo",
    location: "Wedding • Photografer",
  },
];

export default function Hero() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [name, setName] = useState("");
  const [gedung, setGedung] = useState("Vila Utama");

  // Hitung selisih malam secara otomatis dari state tanggal
  const hitungMalam = () => {
    if (!checkIn || !checkOut) return 0;
    const tglMasuk = new Date(checkIn);
    const tglKeluar = new Date(checkOut);
    const selisihMs = tglKeluar - tglMasuk;
    const jumlahHari = Math.ceil(selisihMs / (1000 * 60 * 60 * 24));
    return jumlahHari > 0 ? jumlahHari : 0;
  };

  const malam = hitungMalam();
  const hargaPerMalam = 1500000;
  const totalHarga = malam * hargaPerMalam;

  const kirimWhatsApp = (e) => {
    e.preventDefault();
    const pesan = `Halo Kak, saya ${name} ingin cek ketersediaan: \n Gedung: ${gedung} \n dari tanggal: ${checkIn || "-"} \n sampai: ${checkOut || "-"} \n Total Sewa: ${malam} Hari, \n apakah tersedia?`;
    const url = `https://wa.me/6287861879979?text=${encodeURIComponent(pesan)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = url;
    }
  };

  return (
    <div>
      <section id="home" className="relative w-full overflow-x-clip">
        {/* 1. Lapisan Atas Krem dengan Lengkungan Landai di Bawah */}
        <div className="relative z-10 bg-[#F3EFEA] pt-10 md:pt-20 pb-20 md:pb-24 px-6 text-center rounded-b-[100%_60px] md:rounded-b-[100%_130px] shadow-sm">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-4xl md:text-6xl font-serif text-stone-900 leading-tight">
              <span className="italic font-normal block mb-1">
                Make Your Wedding
              </span>
              Dream Comes True
            </h1>
            <p className="mt-4 md:mt-5 text-xs sm:text-sm md:text-base text-stone-600 max-w-xl mx-auto leading-relaxed">
              Layanan dekorasi dan perencanaan pernikahan elegan yang dirancang
              khusus sesuai cerita dan impian hari bahagiamu.
            </p>
          </div>

          {/* Badge Lingkaran Logo di Garis Lengkungan Bawah */}
          <div className="absolute left-1/2 -bottom-10 md:-bottom-12 -translate-x-1/2 z-20 w-20 h-20 md:w-24 md:h-24 rounded-full bg-white p-1.5 shadow-md border border-stone-200/80 flex items-center justify-center">
            <img
              src={logoImg}
              alt="Logo Zahra Decor"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* 2. Lapisan Gambar Utama yang Ditarik Naik ke Belakang Lengkungan */}
        <div className="relative z-0 -mt-14 md:-mt-28 h-[380px] sm:h-[440px] md:h-[560px] w-full">
          <img
            src={heroImg}
            alt="Dekorasi Pernikahan Zahra Decor"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="relative z-10 -mt-20 md:-mt-32 bg-[#F3EFEA] pt-10 pb-24 px-4 rounded-t-[100%_70px] md:rounded-t-[100%_130px]">
        {/* 2. KARTU FORM MENGAMBANG (Ditarik naik lagi pakai -mt-28 / -mt-40 agar melayang di tengah batas foto) */}
        <div
          id="booking"
          className="relative z-20 -mt-24 md:-mt-36 max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-stone-100 p-6 md:p-8"
        >
          <form onSubmit={kirimWhatsApp} className="space-y-5">
            {/* Grid 2 Kolom Input (Persis seperti referensi: 2 atas, 2 bawah) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Input 1: Pilihan Area / Paket */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1.5">
                  Pilihan Gedung
                </label>
                <div className="flex items-center justify-between border border-stone-200 rounded-xl px-3.5 py-2.5 bg-stone-50/50">
                  <select
                    value={gedung}
                    onChange={(e) => setGedung(e.target.value)}
                    className="w-full bg-transparent text-sm text-stone-700 focus:outline-none"
                  >
                    <option value="">--- Pilih Gedung ---</option>
                    <option value="BK3D Cibadak">BK3D Cibadak</option>
                    <option value="Iscalton">Iscalton</option>
                    <option value="Lembur Kuring">Lembur Kuring</option>
                    <option value="Villa Cigadog">Villa Cigadog</option>
                    <option value="Villa Gallery">Villa Gallery</option>
                  </select>
                  <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 ml-2">
                    <Sparkles size={14} />
                  </span>
                </div>
              </div>

              {/* Input 2: Jumlah Tamu */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1.5">
                  Nama Lengkap
                </label>
                <div className="flex items-center justify-between border border-stone-200 rounded-xl px-3.5 py-2.5 bg-stone-50/50">
                  <input
                    type="text"
                    className="w-full bg-transparent text-sm text-stone-700 focus:outline-none"
                    value={name}
                    placeholder="Masukkan nama lengkap..."
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              {/* Input 3: Check In */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1.5">
                  Tanggal Resepsi (dimulai)
                </label>
                <div className="flex items-center justify-between border border-stone-200 rounded-xl px-3.5 py-2.5 bg-stone-50/50">
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-transparent text-sm text-stone-700 focus:outline-none"
                  />
                  <span className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 ml-2 pointer-events-none">
                    <Calendar size={14} />
                  </span>
                </div>
              </div>

              {/* Input 4: Check Out */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1.5">
                  Check Out (berakhir)
                </label>
                <div className="flex items-center justify-between border border-stone-200 rounded-xl px-3.5 py-2.5 bg-stone-50/50">
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-transparent text-sm text-stone-700 focus:outline-none"
                  />
                  <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 ml-2 pointer-events-none">
                    <Calendar size={14} />
                  </span>
                </div>
              </div>
            </div>

            {/* Info Ringkasan Harga Otomatis (Muncul jika tanggal valid dipilih) */}
            {malam > 0 && (
              <div className="bg-[#F3EFEA] px-4 py-2.5 rounded-xl text-xs text-stone-700">
                <div className="flex items-center justify-between">
                  <span>
                    Nama: <strong>{name}</strong>
                  </span>
                  <span>
                    Total Sewa: <strong>{malam} Hari</strong>
                  </span>
                  <span>
                    Gedung: <strong>{gedung}</strong>
                  </span>
                </div>
              </div>
            )}

            {/* Tombol Submit Kapsul Hitam Penuh (Persis seperti referensi) */}
            <button id="tentang"
              type="submit"
              className="w-full bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold tracking-wider uppercase py-3.5 rounded-full transition cursor-pointer"
            >
              Cek Ketersediaan via WhatsApp
            </button>
          </form>
        </div>

        {/* 3. TEKS HEADING & DESKRIPSI DI BAWAH KARTU ("The Stayra Approach" di referensi) */}
        <div
          className="max-w-2xl mx-auto text-center mt-16 md:mt-20 px-4"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-stone-900">
            Tentang <span className="italic font-normal">Zahra Dekorasi</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-stone-600 leading-relaxed">
            kami adalah sebuah layanan yang bergerak pada industri pernikahan
            dalam bidang dekorasi yang berdiri sejak tahun 2006 sampai saat ini
            kami berdiri mengikuti perkembangan dan juga selalu menjaga kualitas
            terhadap pelayanan kami.
          </p>
        </div>

        <SocialCards cards={GALERY_CARDS} />

        <main className="min-h-screen bg-[#F3EFEA]">
          <CatalogSlider items={GALERY_ALL} />
        </main>
      </section>

      <section id="layanan">
        <ShowcaseSlider
          badgeText="Our Realty Services"
          heading="Sempurnakan Momen Anda."
          subheading="Lebih dari sekadar dekorasi—kami menghadirkan tim profesional mulai dari Master of Ceremony, Make Up Artist & Busana, hingga Fotografer untuk hari bahagia Anda."
          items={SHOWCASE_DATA}
        />
      </section>

      <section className="min-h-screen bg-[#F3EFEA]" id="partner">
        <TestimonialSlider
          headingTop="Wedding "
          headingBottom="Partners & Vendors"
          subheading="Berbagai partner profesional yang siap melengkapi setiap detail momen spesial Anda bersama Zahra Dekorasi."
          items={TESTIMONI_ZAHRA}
        />
      </section>
    </div>
  );
}
