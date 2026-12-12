import { useState, useRef, useEffect } from "react";

export interface TestimonialItem {
    id?: string | number;
    bgImgUrl: string;      // Foto dekorasi pernikahan (latar utama & thumbnail pill)
    avatarUrl: string;     // Foto profil klien / pasangan
    quote: string;         // Teks testimoni klien
    name: string;          // Nama pengantin / klien
    location: string;      // Lokasi / paket acara (mis. "Gedung Graha Saba • Bogor")
}

interface TestimonialSliderProps {
    headingTop?: string;
    headingBottom?: string;
    subheading?: string;
    items: TestimonialItem[];
}

export default function TestimonialSlider({
    headingTop = "Every",
    headingBottom = "Journey Has a Story to Tell",
    subheading = "Setiap pernikahan memiliki cerita istimewa. Dengarkan kisah para pasangan yang telah mempercayakan hari bahagianya bersama Zahra Dekorasi.",
    items = [],
}: TestimonialSliderProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const pillContainerRef = useRef<HTMLDivElement>(null);
    const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const touchStartX = useRef<number | null>(null);

    const total = items.length;

    const goTo = (index: number) => {
        if (!total) return;
        const next = ((index % total) + total) % total;
        setActiveIndex(next);
    };

    // Otomatis menggeser deretan pill di bawah agar item aktif selalu terlihat di tengah
    useEffect(() => {
        const container = pillContainerRef.current;
        const activePill = pillRefs.current[activeIndex];
        if (!container || !activePill) return;

        const scrollLeft =
            activePill.offsetLeft -
            container.clientWidth / 2 +
            activePill.clientWidth / 2;

        container.scrollTo({
            left: scrollLeft,
            behavior: "smooth",
        });
    }, [activeIndex]);

    // Dukungan swipe geser di layar sentuh pada area utama
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            goTo(diff > 0 ? activeIndex + 1 : activeIndex - 1);
        }
        touchStartX.current = null;
    };

    if (!total) return null;
    const activeItem = items[activeIndex];

    return (
        <section className="w-full bg-[#F3EFEA] py-16 md:py-24 px-4 sm:px-8 lg:px-14 text-stone-900 select-none">
            <div className="max-w-6xl mx-auto">
                {/* Header Editorial Tengah */}
                <div className="text-center max-w-xl mx-auto mb-10 md:mb-12">
                    <h2 className="text-3xl sm:text-5xl font-serif text-stone-900 leading-[1.12] tracking-tight">
                        <span className="block italic font-normal">{headingTop}</span>
                        <span className="block">{headingBottom}</span>
                    </h2>
                    <p className="mt-3.5 text-xs sm:text-sm text-stone-600 leading-relaxed max-w-md mx-auto">
                        {subheading}
                    </p>
                </div>

                {/* Wadah Utama Hero Image + Center Cutout Card */}
                <div
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    className="relative w-full h-[460px] sm:h-[520px] md:h-[560px] rounded-[28px] overflow-hidden shadow-lg bg-stone-900"
                >
                    {/* Layer 1: Background Image Full (Sedikit Blur di Pinggir) */}
                    {items.map((item, idx) => (
                        <img
                            key={item.id ?? idx}
                            src={item.bgImgUrl}
                            alt={item.location}
                            className={`absolute inset-0 w-full h-full object-cover scale-105 blur-[2px] brightness-90 transition-opacity duration-700 ${idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                                }`}
                        />
                    ))}

                    {/* Overlay Gradien Halus */}
                    <div className="absolute inset-0 bg-black/15" />

                    {/* Tombol Panah Kiri (Glassmorphism) */}
                    <button
                        type="button"
                        onClick={() => goTo(activeIndex - 1)}
                        aria-label="Testimoni Sebelumnya"
                        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/25 hover:bg-white/40 backdrop-blur-md border border-white/40 flex items-center justify-center text-white transition-all duration-200 cursor-pointer"
                    >
                        <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                    </button>

                    {/* Tombol Panah Kanan (Putih Solid seperti referensi) */}
                    <button
                        type="button"
                        onClick={() => goTo(activeIndex + 1)}
                        aria-label="Testimoni Berikutnya"
                        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-stone-100 shadow-md flex items-center justify-center text-stone-900 transition-all duration-200 cursor-pointer"
                    >
                        <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>

                    {/* Kartu Tengah (Bingkai Foto Jernih di Atas + Kotak Testimoni Putih di Bawah) */}
                    <div className="relative z-20 h-full flex items-center justify-center px-12 sm:px-20">
                        <div className="w-full max-w-[330px] sm:max-w-[370px] rounded-[24px] overflow-hidden shadow-2xl border-[3px] border-white bg-white transition-all duration-500">
                            {/* Jendela Atas: Menampilkan Foto Dekorasi Tajam di Dalam Bingkai */}
                            <div className="relative w-full h-44 sm:h-52 overflow-hidden bg-stone-200">
                                <img
                                    src={activeItem.bgImgUrl}
                                    alt={activeItem.name}
                                    className="w-full h-full object-cover transition-transform duration-700 scale-100"
                                />
                            </div>

                            {/* Bagian Bawah Kartu: Teks Kutipan + Profil + Dots */}
                            <div className="bg-white p-5 sm:p-6">
                                <p className="text-xs sm:text-[13px] text-stone-700 leading-relaxed">
                                    {activeItem.quote}
                                </p>

                                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                                    {/* Avatar + Nama + Lokasi */}
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <img
                                            src={activeItem.avatarUrl}
                                            alt={activeItem.name}
                                            className="w-9 h-9 rounded-full object-cover shrink-0 border border-stone-200"
                                        />
                                        <div className="min-w-0">
                                            <h4 className="text-xs sm:text-sm font-serif font-semibold text-stone-900 truncate">
                                                {activeItem.name}
                                            </h4>
                                            <p className="text-[11px] text-stone-500 truncate">
                                                {activeItem.location}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Pagination Dots di Kanan Bawah Kartu */}
                                    <div className="flex items-center gap-1 shrink-0">
                                        {items.map((_, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => goTo(idx)}
                                                aria-label={`Slide ${idx + 1}`}
                                                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                                                        ? "w-4 bg-stone-900"
                                                        : "w-1.5 bg-stone-300 hover:bg-stone-400"
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Baris Pill Navigasi Klien di Bawah (Bisa Digeser & Diklik) */}
                <div
                    ref={pillContainerRef}
                    className="mt-5 flex items-center gap-3 overflow-x-auto scroll-smooth py-2 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {items.map((item, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={item.id ?? idx}
                                ref={(el) => {
                                    pillRefs.current[idx] = el;
                                }}
                                type="button"
                                onClick={() => goTo(idx)}
                                className={`shrink-0 flex items-center gap-3 rounded-full p-1.5 pr-5 transition-all duration-300 cursor-pointer text-left border ${isActive
                                        ? "bg-white border-stone-300 shadow-md scale-[1.02]"
                                        : "bg-white/65 hover:bg-white border-transparent opacity-75 hover:opacity-100"
                                    }`}
                            >
                                {/* Dual Lingkaran: Avatar Klien + Thumbnail Foto Dekorasi */}
                                <div className="flex items-center -space-x-2 shrink-0">
                                    <img
                                        src={item.avatarUrl}
                                        alt={item.name}
                                        className="w-9 h-9 rounded-full object-cover border-2 border-white relative z-10"
                                    />
                                    <img
                                        src={item.bgImgUrl}
                                        alt={item.location}
                                        className="w-9 h-9 rounded-full object-cover border-2 border-white"
                                    />
                                </div>

                                {/* Nama & Lokasi */}
                                <div className="min-w-0">
                                    <p className="text-xs font-serif font-semibold text-stone-900 truncate max-w-[130px]">
                                        {item.name}
                                    </p>
                                    <p className="text-[10px] text-stone-500 truncate max-w-[130px]">
                                        {item.location}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}