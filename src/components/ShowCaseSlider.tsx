import { useState, useRef } from "react";

export interface ShowcaseItem {
    id?: string | number;
    imgUrl: string;
    title: string;
    description: string;
    ctaText?: string;
    linkUrl?: string;
}

interface ShowcaseSliderProps {
    badgeText?: string;
    heading?: string;
    subheading?: string;
    items: ShowcaseItem[];
}

export default function ShowcaseSlider({
    badgeText = "ZAHRA DEKORASI • SIGNATURE COLLECTION",
    heading = "The Standard.",
    subheading = "Kami tidak sekadar mengikuti tren; kami menghadirkan standar keindahan dan detail dekorasi pernikahan yang tak terlupakan.",
    items = [],
}: ShowcaseSliderProps) {
    const sliderRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScrollButtons = () => {
        const el = sliderRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    const scrollByCard = (direction: "left" | "right") => {
        const el = sliderRef.current;
        if (!el) return;
        const firstCard = el.querySelector<HTMLElement>("[data-showcase-card]");
        const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.8;

        el.scrollBy({
            left: direction === "right" ? step : -step,
            behavior: "smooth",
        });
    };

    if (!items.length) return null;

    return (
        <section className="w-full bg-light text-white py-20 md:py-28 px-4 sm:px-8 lg:px-14 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Bagian Header Tengah (Pola Gambar 1) */}
                <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
                    {/* Pill Badge Atas */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-medium tracking-[0.18em] uppercase text-zinc-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span>{badgeText}</span>
                    </div>

                    {/* Judul Besar dengan Gradasi Metalik */}
                    <h2 className="mt-6 text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-[#B8934A] from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.08]">
                        {heading}
                    </h2>

                    {/* Subjudul */}
                    <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                        {subheading}
                    </p>
                </div>

                {/* Baris Kontrol Navigasi Kanan Atas */}
                {/* <div className="mt-10 md:mt-12 mb-6 flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => scrollByCard("left")}
                        disabled={!canScrollLeft}
                        aria-label="Sebelumnya"
                        className="w-11 h-11 rounded-full bg-[#161618] border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/10 hover:text-white hover:border-white/25 disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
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
                    </button> */}

                    {/* <button
                        type="button"
                        onClick={() => scrollByCard("right")}
                        disabled={!canScrollRight}
                        aria-label="Berikutnya"
                        className="w-11 h-11 rounded-full bg-[#161618] border border-white/10 flex items-center justify-center text-zinc-300 hover:bg-white/10 hover:text-white hover:border-white/25 disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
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
                </div>*/}

                {/* Slider Horizontal Kartu (Desain Kartu Gambar 2) */}
                <div
                    ref={sliderRef}
                    onScroll={checkScrollButtons}
                    data-lenis-prevent
                    className="flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {items.map((item, index) => {
                        const CardWrapper = item.linkUrl ? "a" : "div";
                        const linkProps = item.linkUrl
                            ? {
                                href: item.linkUrl,
                                target: item.linkUrl.startsWith("http") ? "_blank" : "_self",
                                rel: "noopener noreferrer",
                            }
                            : {};

                        return (
                            <CardWrapper
                                key={item.id ?? index}
                                data-showcase-card
                                {...linkProps}
                                className="mt-5 group snap-start shrink-0 w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-[#f0f0f0] rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                            >
                                <div>
                                    {/* Gambar Penuh di Bagian Atas Kartu */}
                                    <div className="w-full aspect-[16/11] bg-[#1C1C1F] overflow-hidden">
                                        <img
                                            src={item.imgUrl}
                                            alt={item.title}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Konten Teks Kartu */}
                                    <div className="p-6 pb-4">
                                        <h3 className="text-lg sm:text-xl font-bold text-black tracking-tight group-hover:text-[#E5C17B] transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Tombol Teks + Panah di Bawah */}
                                {/* <div className="px-6 pb-6 pt-2">
                                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black group-hover:text-[#E5C17B] transition-colors">
                                        <span>{item.ctaText || "Lihat Detail"}</span>
                                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                                            →
                                        </span>
                                    </span>
                                </div> */}
                            </CardWrapper>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}