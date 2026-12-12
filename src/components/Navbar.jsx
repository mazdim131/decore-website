import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Partner", href: "#partner" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F3EFEA]/95 backdrop-blur-sm border-b border-stone-200/50">
      {/* Baris Utama Navbar */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 py-4 lg:py-5">
        {/* 1. Brand / Logo Teks */}
        <a
          href="#home"
          className="shrink-0 text-xl sm:text-2xl font-serif font-bold tracking-tight text-stone-900"
        >
          Zahra Dekorasi
        </a>

        {/* 2. Menu Desktop (Muncul mulai layar lg agar 5 link tetap lega) */}
        <ul className="hidden lg:flex items-center gap-8 text-base font-medium text-stone-700">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover:text-[#B8934A] transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 3. Tombol CTA Desktop */}
        <a
          href="#booking"
          className="hidden lg:inline-block rounded-full bg-[#B8934A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a17f3c]"
        >
          Booking Sekarang
        </a>

        {/* 4. Tombol Hamburger (Aktif di HP & Tablet) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden rounded-full p-2 text-stone-800 hover:bg-black/5 transition cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* 5. Dropdown Menu Mobile (Melayang di atas konten tanpa mendorong Hero) */}
      {isOpen && (
        <div className="lg:hidden absolute inset-x-4 top-full mt-2 rounded-3xl bg-[#F5F0E6] p-6 shadow-xl border border-stone-200/80">
          <ul className="flex flex-col gap-4 text-base font-medium text-stone-800">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-1 hover:text-[#B8934A] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <hr className="my-4 border-stone-300/60" />

          <a
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="block w-full rounded-full bg-[#B8934A] py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-[#a17f3c] transition"
          >
            Booking Sekarang
          </a>
        </div>
      )}
    </header>
  );
}
