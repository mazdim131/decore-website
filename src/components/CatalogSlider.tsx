import { useState, useRef } from "react";

export interface CatalogItem {
    id?: string | number;
    imgUrl: string;
    badgeLeft?: string;   // Contoh: "GALLERY GEDUNG" / "GALERI TENDA"
    badgeRight?: string;  // Contoh: "500 - 1000 Tamu" / "Full Set"
    location?: string;    // Contoh: "Main Stage Gedung • Karpet Merah"
    title: string;        // Contoh: "Pelaminan Putih Klasik"
    rating?: string;      // Contoh: "4.9/5 (120 Klien)"
    price?: string;       // Contoh: "Rp 25 Jt"
    priceUnit?: string;   // Contoh: "/paket"
    linkUrl?: string;
}

interface CatalogSliderProps {
    headingTitle?: string;
    headingItalic?: string;
    headingRest?: string;
    description?: string;
    items: CatalogItem[];
}

export default function CatalogSlider({
    headingTitle = "Temukan Konsep",
    headingItalic = "Dekorasi",
    headingRest = "Impian Pernikahanmu",
    description = "Pilihan paket dekorasi pelaminan, akad nikah, hingga resepsi gedung yang dirancang khusus dengan detail estetika terbaik dari Zahra Dekorasi.",
    items = [],
}: CatalogSliderProps) {
    const sliderRef = useRef<HTMLDivElement>(null);
    const [activePage, setActivePage] = useState(0);

    // Kelompokkan item menjadi 6 kartu per halaman (3 kolom x 2 baris di desktop)
    const ITEMS_PER_SLIDE = 6;
    const slides: CatalogItem[][] = [];
    for (let i = 0; i < items.length; i += ITEMS_PER_SLIDE) {
        slides.push(items.slice(i, i + ITEMS_PER_SLIDE));
    }

    const totalPages = slides.length;

    const goToSlide = (pageIndex: number) => {
        const container = sliderRef.current;
        if (!container) return;
        const clampedIndex = Math.max(0, Math.min(pageIndex, totalPages - 1));
        const slideWidth = container.clientWidth;
        container.scrollTo({
            left: clampedIndex * slideWidth,
            behavior: "smooth",
        });
        setActivePage(clampedIndex);
    };

    const handleScroll = () => {
        const container = sliderRef.current;
        if (!container || container.clientWidth === 0) return;
        const currentIndex = Math.round(
            container.scrollLeft / container.clientWidth
        );
        if (currentIndex !== activePage) {
            setActivePage(currentIndex);
        }
    };

    if (!items.length) return null;

    return (
        <section
            id="galeri"
            className="w-full bg-[#F3EFEA] py-16 md:py-24 px-4 sm:px-8 lg:px-14 text-stone-900"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header Editorial (Judul Serif Kiri & Deskripsi Kanan) */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-[1.15] tracking-tight text-stone-900 max-w-xl">
                        {headingTitle}{" "}
                        <span className="italic font-normal text-[#8E6D2F]">
                            {headingItalic}
                        </span>{" "}
                        {headingRest}
                    </h2>

                    <div className="flex flex-col items-start md:items-end gap-4 max-w-sm">
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed md:text-right">
                            {description}
                        </p>

                        {/* Navigasi Panah Slider (Muncul jika item > 6) */}
                        {totalPages > 1 && (
                            <div className="flex items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => goToSlide(activePage - 1)}
                                    disabled={activePage === 0}
                                    aria-label="Sebelumnya"
                                    className="w-10 h-10 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-800 hover:border-[#B8934A] hover:bg-[#B8934A] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 cursor-pointer shadow-xs"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M15 19l-7-7 7-7"
                                        />
                                    </svg>
                                </button>

                                <span className="text-xs font-medium text-stone-500 px-1">
                                    {activePage + 1} / {totalPages}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => goToSlide(activePage + 1)}
                                    disabled={activePage === totalPages - 1}
                                    aria-label="Berikutnya"
                                    className="w-10 h-10 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-800 hover:border-[#B8934A] hover:bg-[#B8934A] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 cursor-pointer shadow-xs"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M9 5l7 7-7 7"
                                        />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Wadah Slider Horizontal dengan items-start agar tinggi slide menyesuaikan isinya */}
                <div
                    ref={sliderRef}
                    onScroll={handleScroll}
                    data-lenis-prevent
                    className="flex items-start overflow-x-auto snap-x snap-mandatory scroll-smooth gap-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {slides.map((group, slideIdx) => (
                        <div
                            key={slideIdx}
                            className="w-full shrink-0 snap-start grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 content-start gap-6"
                        >
                            {group.map((item, cardIdx) => {
                                const CardWrapper = item.linkUrl ? "a" : "div";
                                const linkProps = item.linkUrl
                                    ? {
                                        href: item.linkUrl,
                                        target: item.linkUrl.startsWith("http")
                                            ? "_blank"
                                            : "_self",
                                        rel: "noopener noreferrer",
                                    }
                                    : {};

                                return (
                                    <CardWrapper
                                        key={item.id ?? `${slideIdx}-${cardIdx}`}
                                        {...linkProps}
                                        className="group self-start bg-white rounded-[24px] p-3.5 shadow-sm hover:shadow-xl border border-stone-200/60 transition-all duration-300 flex flex-col cursor-pointer"
                                    >
                                        {/* Bagian Atas: Foto + Dual Pill Badges */}
                                        <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-stone-100">
                                            <img
                                                src={item.imgUrl}
                                                alt={item.title}
                                                loading="lazy"
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />

                                            {/* Badge Kiri (Putih Solid) & Kanan (Glassmorphism) */}
                                            <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
                                                {item.badgeLeft ? (
                                                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[11px] font-medium text-stone-800 shadow-xs">
                                                        {item.badgeLeft}
                                                    </span>
                                                ) : (
                                                    <span />
                                                )}

                                                {item.badgeRight && (
                                                    <span className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/25 text-[11px] font-medium text-white">
                                                        {item.badgeRight}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Bagian Tengah: Sub-label Lokasi/Tema + Judul Serif + Tombol Panah Diagonal */}
                                        <div className="px-2 pt-4 pb-3 flex items-center justify-between gap-3">
                                            <div className="min-w-0">
                                                {item.location && (
                                                    <p className="text-xs text-stone-500 truncate">
                                                        {item.location}
                                                    </p>
                                                )}
                                                <h3 className="mt-0.5 text-lg sm:text-xl font-serif font-medium text-stone-900 truncate group-hover:text-[#9E7B38] transition-colors">
                                                    {item.title}
                                                </h3>
                                            </div>

                                            {/* Tombol Lingkaran Panah Diagonal ↗ */}
                                            <div className="w-10 h-10 shrink-0 rounded-full border border-stone-200 flex items-center justify-center text-stone-700 group-hover:bg-stone-900 group-hover:border-stone-900 group-hover:text-white transition-all duration-300">
                                                <svg
                                                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M7 17L17 7M7 7h10v10"
                                                    />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Garis Pemisah Tipis + Footer Rating & Harga */}
                                        {(item.rating || item.price) && (
                                            <div className="px-2 pt-3 pb-1 border-t border-stone-100 flex items-center justify-between gap-2">
                                                {item.rating ? (
                                                    <div className="flex items-center gap-1.5 text-xs font-medium text-stone-700">
                                                        <span className="text-amber-500 text-sm">★</span>
                                                        <span>{item.rating}</span>
                                                    </div>
                                                ) : (
                                                    <span />
                                                )}

                                                {item.price && (
                                                    <div className="text-right">
                                                        <span className="text-base sm:text-lg font-bold text-stone-900">
                                                            {item.price}
                                                        </span>
                                                        {item.priceUnit && (
                                                            <span className="text-[11px] text-stone-400 ml-0.5">
                                                                {item.priceUnit}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </CardWrapper>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Dot Indicator Bawah (Muncul jika > 6 foto) */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-6">
                        {slides.map((_, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => goToSlide(idx)}
                                aria-label={`Halaman ${idx + 1}`}
                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${activePage === idx
                                        ? "w-7 bg-[#B8934A]"
                                        : "w-2 bg-stone-300 hover:bg-stone-400"
                                    }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}