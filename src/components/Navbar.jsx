import { useState } from "react";
import Button from "./Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollKeBooking = () => {
    setIsOpen(false); 
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-4 z-50 px-4">
      <nav className="max-w-7xl mx-auto bg-white rounded-full shadow-lg border border-stone-200/80 pl-4 pr-3 py-2 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#A84A39] to-[#E07A5F] shrink-0"></div>
          <span className="font-bold text-stone-800 text-sm">
            Pendopo Tentrem
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-700">
          <a href="#tentang" className="hover:text-[#527553] transition">
            Tentang
          </a>
          <a href="#galeri" className="hover:text-[#527553] transition">
            Galeri
          </a>
          <a href="#fasilitas" className="hover:text-[#527553] transition">
            Fasilitas
          </a>
          <a href="#lokasi" className="hover:text-[#527553] transition">
            Lokasi
          </a>
        </div>

        <div className="hidden md:block">
          <Button
            title="Cek Tanggal"
            variant="normal"
            onClick={scrollKeBooking}
          />
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-stone-700 hover:bg-stone-100 transition cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 bg-white rounded-3xl shadow-xl border border-stone-200/80 p-5 flex flex-col gap-4">
          <a
            href="#tentang"
            onClick={() => setIsOpen(false)}
            className="text-sm font-medium text-stone-700 hover:text-[#527553] px-2 py-1"
          >
            Tentang
          </a>
          <a
            href="#galeri"
            onClick={() => setIsOpen(false)}
            className="text-sm font-medium text-stone-700 hover:text-[#527553] px-2 py-1"
          >
            Galeri
          </a>
          <a
            href="#fasilitas"
            onClick={() => setIsOpen(false)}
            className="text-sm font-medium text-stone-700 hover:text-[#527553] px-2 py-1"
          >
            Fasilitas
          </a>
          <a
            href="#lokasi"
            onClick={() => setIsOpen(false)}
            className="text-sm font-medium text-stone-700 hover:text-[#527553] px-2 py-1"
          >
            Lokasi
          </a>

          <hr className="border-stone-200" />

          <Button
            title="Cek Tanggal"
            variant="normal"
            onClick={scrollKeBooking}
          />
        </div>
      )}
    </header>
  );
}
