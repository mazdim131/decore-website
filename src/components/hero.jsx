import { useState } from "react";
import heroImg from "../assets/heroimg.jpg";
import { Calendar, Users, Sparkles } from "lucide-react";
import SocialCards from "./SocialCards";
import ShowcaseSlider from "./ShowCaseSlider";
import TestimonialSlider from "./Partner";

// foto untuk card about
import CatalogSlider from "./CatalogSlider";

const GALERY_CARDS = [
  {
    imgUrl: heroImg,
    title: "DEKORASI DALAM GEDUNG",
    subtitle:
      "Dekorasi di sebuah venue bisa menjadi tempat terbaik untuk melakukan prosesi pernikahan selain tempat yang memadai, dekorasi dan acara pun akan terkesan lebih rapih dan tertata walaupun dengan waktu yg terbatas",
    ctaText: "Lihat Galeri",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    title: "DEKORASI PADA TENDA",
    subtitle:
      "Dekorasi pada tenda menjadi sarana alternatif untuk para calon pengantin, selain waktu / durasi yang panjang, dekorasi pada tenda pun akan selalu kami maksimalkan agar sesuai dengan wedding dream kalian.",
    ctaText: "Lihat Galeri",
    linkUrl:
      "",
  },
  {
    imgUrl: heroImg,
    title: "MAKE UP ARTIST & ATTIRE",
    subtitle:
      "Ketika akan melangsungkan pernikahan, kamu pasti ingin tampil prima dan cantik jelita. Untuk menunjang harapan itu, kamu harus menemukan make up artist (MUA) yang tepat yang bisa merias wajahmu dengan ayu dan sesuai dengan bentuk wajah dan warna kulit",
    ctaText: "Lihat Galeri",
    linkUrl:
      "",
  },
];

const GALERY_ALL = [
  // slide 1 gallery gedung
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Pintu Masuk Gedung • Flower Arch",
    title: "Gapura Bunga Pastel",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Main Stage Gedung • Karpet Merah",
    title: "Pelaminan Putih Klasik",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Lorong Masuk Gedung • Standing Lamp",
    title: "Royal Entrance Aisle",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Aula Gedung • Hanging Floral",
    title: "Sakral Putih Melati",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Panggung Pelaminan • Candle Lighting",
    title: "White & Sage Pelaminan",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY GEDUNG",
    badgeRight: "",
    location: "Area Akad Gedung • Gold Frame",
    title: "Akad Nikah Pilar Klasik",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  // slide 2 gallery tenda
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Area Penyambutan Tenda • Welcome Arch",
    title: "Gerbang Tamu Putih Klasik",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Lorong Tenda • Plafon Kain Serut ",
    title: "Kirab Tenda Serut Pastel ",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Pelaminan Tenda VIP • Pastel Floral",
    title: "Pelaminan Peach & Cream",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Panggung Tenda • Monochrome Theme",
    title: "Pelaminan Hitam Putih Elegan",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Full Set Tenda • Chandelier & Butterfly",
    title: "Royal Black & White Tenda",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "GALLERY TENDA",
    badgeRight: "",
    location: "Set Kursi Pelaminan • Warm Bulb",
    title: "Modern Garden Tenda",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  // slide 3 make up artist
  {
    imgUrl: heroImg,
    badgeLeft: "MUA & ATTIRE",
    badgeRight: "",
    location: "Rias Hijab Modern • Soft Glam & Pearl Veil",
    title: "Hijab Bridal Soft Pastel",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "MUA & ATTIRE",
    badgeRight: "",
    location: "Rias Adat Sunda • Siger Emas & Ronce Melati",
    title: "Sunda Siger Klasik Gold",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
  {
    imgUrl: heroImg,
    badgeLeft: "MUA & ATTIRE",
    badgeRight: "",
    location: "Rias Adat Nusantara • Mahkota & Kebaya Navy",
    title: "Royal Nusantara Maroon Gold",
    rating: "",
    price: "",
    priceUnit: "",
    linkUrl: "",
  },
];

const SHOWCASE_DATA = [
  {
    imgUrl: heroImg,
    title: "MASTER OF CEREMONY",
    description: "Available : Akad / Lamaran | Resepsi | Sungkeman.",
    ctaText: "Lihat Paket",
    linkUrl: "#galeri-gedung",
  },
  {
    imgUrl: heroImg,
    title: "Make up artist & attire",
    description:
      "Available : Akad / Lamaran | Wedding | Prawedding | Graduation.",
    ctaText: "Lihat Paket",
    linkUrl: "#galeri-tenda",
  },
  {
    imgUrl: heroImg,
    title: "Photographer",
    description:
      "Avaiable : Studio Photo | Akad  / Lamaran | Wedding | Prawedding",
    ctaText: "Lihat Koleksi",
    linkUrl: "#mua-attire",
  },
];

const TESTIMONI_DECORE = [
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Merancang konsep, menyusun rundown, hingga mengoordinasikan seluruh kebutuhan vendor di lapangan agar calon pengantin dan keluarga dapat menikmati momen bahagia dengan tenang tanpa rasa khawatir .",
    name: "vendor 1",
    location: "Planner • Orginizer • Tools",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Spesialis tata ruang dan dekorasi pernikahan berkonsep modern maupun klasik untuk venue gedung hingga tenda outdoor, terintegrasi penuh dengan layanan wedding planner profesional.",
    name: "vendor 2",
    location: "Details-Concept • Wedding Decoration",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Menghadirkan sentuhan riasan wajah yang flawless, elegan, dan tahan lama untuk momen pernikahan, lamaran, wisuda, hingga berbagai acara spesial di area Bogor dan Sukabumi.",
    name: "vendor 3",
    location: "MUA • Bogor • Sukabumi",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Menghadirkan sentuhan Natural Fresh Makeup yang lembut, anggun, dan memancarkan pesona alami untuk momen pernikahan, lamaran, hingga wisuda di area Jabodetabek.",
    name: "vendor 4",
    location: "Professional MUA • Natural Fresh Makeup",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Pelayanan tim sangat ramah dan tepat waktu dari loading dekorasi sampai acara selesai. Terima kasih sudah mewujudkan akad nikah yang sakral dan hangat.",
    name: "vendor 5",
    location: "Photography • Videography",
  },

  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Menyediakan layanan tata rias wajah, hijab styling, dan hair do profesional untuk pernikahan maupun berbagai acara spesial di area Caringin, Bogor, Jabodetabek.",
    name: "vendor 6",
    location: "MUA • Hijab • Hair",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Partner musik pernikahan dan event yang menyuguhkan aransemen lagu romantis hingga meriah, didukung sistem audio profesional untuk kenyamanan seluruh tamu undangan.",
    name: "vendor 7",
    location: "Music • Wedding • Event",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Menghadirkan layanan heroImgafi, videografi, serta studio heroImgrofesional untuk mengabadikan momen pernikahan, prewedding, lamaran, hingga wisuda dengan visual yang tajam dan penuh cerita.",
    name: "vendor 8",
    location: "Prewedding • Engagement • Family • Graduation • Wedding",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Menghadirkan layanan pernikahan terpadu mulai dari perencanaan wedding organizer, tata rias pengantin (MUA), hingga dekorasi elegan untuk mewujudkan pesta impian yang berkesan.",
    name: "vendor 9",
    location: "MUA • Decoration • Entrepreneur",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Menghadirkan hiburan musik live dan penampilan band profesional yang menghidupkan suasana pesta pernikahan maupun berbagai acara spesial di area Sukabumi, Jabodetabek, Cianjur, hingga Bandung.",
    name: "vendor 10",
    location: "Musician • Band",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Memandu seluruh rangkaian prosesi akad nikah, sungkeman, lamaran, hingga resepsi dengan pembawaan yang hangat, khidmat, dan tertata rapi agar acara berkesan bagi kedua mempelai dan tamu undangan.",
    name: "vendor 11",
    location: "Master Of Ceremony",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Menghadirkan layanan heroImgafi dan videografi profesional untuk mengabadikan pernikahan adat Batak maupun Nasional, sesi prewedding, lamaran, hingga prosesi martumpol di area Bogor dan sekitarnya.",
    name: "vendor 12",
    location: "Photography • Videography",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Makeup Artist bersertifikat yang menghadirkan layanan riasan pengantin, paket pernikahan lengkap, hingga tata rias lamaran dan wisuda dengan hasil anggun yang memancarkan pesona terbaik di hari istimewa Anda.",
    name: "vendor 13",
    location: "Pro • MUA",
  },
  {
    bgImgUrl: heroImg,
    avatarUrl: heroImg,
    quote:
      "Foto pernikahan dan prewedding berbasis di Sukabumi yang mengabadikan setiap momen emosional, detail sakral, dan kisah cinta pasangan dalam bidikan artistik yang abadi.",
    name: "vendor 14",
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
    const url = `https://wa.me/6285710276264?text=${encodeURIComponent(pesan)}`;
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
            {/* <img
              src={logoImg}
              alt="Logo Zahra Decor"
              className="w-full h-full object-cover rounded-full"
            /> */}
            <h1>D</h1>
          </div>
        </div>

        {/* 2. Lapisan Gambar Utama yang Ditarik Naik ke Belakang Lengkungan */}
        <div className="relative z-0 -mt-14 md:-mt-28 h-[380px] sm:h-[440px] md:h-[560px] w-full">
          <img
            src={heroImg}
            alt="Dekorasi Pernikahan Decore"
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
                    <option value="Gedung 1">Gedung 1</option>
                    <option value="Gedung 2">Gedung 2</option>
                    <option value="Gedung 3">Gedung 3</option>
                    <option value="Gedung 4">Gedung 4</option>
                    <option value="Gedung 5">Gedung 5</option>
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
                  Tanggal Resepsi (berakhir)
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
            Tentang <span className="italic font-normal">Decore</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-stone-600 leading-relaxed">
            kami adalah sebuah layanan yang bergerak pada industri pernikahan
            dalam bidang dekorasi yang berdiri sejak tahun 2002 sampai saat ini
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
          items={TESTIMONI_DECORE}
        />
      </section>
    </div>
  );
}
