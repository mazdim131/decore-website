import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

export interface CardItem {
  imgUrl: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  alt?: string;
  linkUrl?: string;
}

interface SocialCardsProps {
  cards: CardItem[];
}

const MAX_VISIBLE = 7;
const HALF = 3;
const MAX_SUBTITLE_CHARS = 65;

const FAN_POSITIONS = [
  { rot: -21, scale: 0.7756, x: -30, y: 7.3, zIndex: 1 },
  { rot: -14, scale: 0.8498, x: -22, y: 4.0, zIndex: 2 },
  { rot: -7, scale: 0.9346, x: -11, y: 1.3, zIndex: 3 },
  { rot: 0, scale: 1.0, x: 0, y: 0.0, zIndex: 10 },
  { rot: 7, scale: 0.9346, x: 11, y: 1.3, zIndex: 3 },
  { rot: 14, scale: 0.8498, x: 22, y: 4.0, zIndex: 2 },
  { rot: 21, scale: 0.7756, x: 30, y: 7.3, zIndex: 1 },
];

function getResponsiveMultiplier(width: number) {
  if (width < 480) return 0.35;
  if (width < 640) return 0.45;
  if (width < 768) return 0.6;
  if (width < 1024) return 0.8;
  return 1.0;
}

function getHeightMultiplier(width: number) {
  let idealPx: number;
  if (width < 480) idealPx = 22 * 16;
  else if (width < 640) idealPx = 26 * 16;
  else if (width < 768) idealPx = 28 * 16;
  else if (width < 1024) idealPx = 34 * 16;
  else idealPx = 38 * 16;

  const available = window.innerHeight * 0.7;
  if (available >= idealPx) return 1;
  return available / idealPx;
}

function getSlotConfig(totalCards: number, slot: number) {
  if (totalCards >= MAX_VISIBLE) return FAN_POSITIONS[slot];
  if (totalCards === 3) {
    const threePositions = [
      { rot: -10, scale: 0.94, x: -20, y: 1.5, zIndex: 5 },
      { rot: 0, scale: 1.0, x: 0, y: 0, zIndex: 10 },
      { rot: 10, scale: 0.94, x: 20, y: 1.5, zIndex: 5 },
    ];
    return threePositions[slot];
  }
  const center = totalCards >> 1;
  const distance = totalCards > 1 ? (slot - center) / center : 0;
  const absDistance = Math.abs(distance);
  return {
    rot: distance * 21,
    scale: 1.0 - 0.2244 * absDistance * absDistance,
    x: distance * 34,
    y: absDistance * absDistance * 7.3,
    zIndex: 10 - Math.abs(slot - center),
  };
}

const ARROW_CLASSES =
  "relative flex items-center justify-center rounded-full border-[1.5px] border-stone-900/15 bg-white/80 backdrop-blur-md text-stone-700 cursor-pointer shrink-0 z-30 outline-none shadow-md hover:border-[#B8934A] hover:text-[#B8934A] active:scale-95 transition-all duration-300";

const CARD_BASE_CLASSES =
  "fan-card absolute w-48 h-72 sm:w-56 sm:h-80 md:w-68 md:h-[400px] lg:w-76 lg:h-[440px] rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-stone-100 select-none";

export default function SocialCards({ cards = [] }: SocialCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const directionRef = useRef<"left" | "right" | null>(null);
  const prevVisible = useRef<Set<number>>(new Set());

  const totalCards = cards.length;
  const needsPagination = totalCards > MAX_VISIBLE;
  const [centerIndex, setCenterIndex] = useState(
    needsPagination ? HALF : totalCards >> 1
  );
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const getVisibleMap = useCallback(
    (center: number) => {
      const map = new Map<number, number>();
      if (!needsPagination) {
        cards.forEach((_, i) => map.set(i, i));
        return map;
      }
      for (let slot = 0; slot < MAX_VISIBLE; slot++) {
        map.set(
          (((center + slot - HALF) % totalCards) + totalCards) % totalCards,
          slot
        );
      }
      return map;
    },
    [totalCards, needsPagination, cards]
  );

  const cycle = useCallback(
    (direction: "left" | "right") => {
      if (isAnimating.current || !needsPagination) return;
      isAnimating.current = true;
      directionRef.current = direction;
      setExpandedIndex(null);
      setCenterIndex((prev) =>
        direction === "right"
          ? (prev + 1) % totalCards
          : (prev - 1 + totalCards) % totalCards
      );
    },
    [totalCards, needsPagination]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(
      container.querySelectorAll<HTMLElement>(".fan-card")
    );
    if (!cardElements.length) return;

    const visibleMap = getVisibleMap(centerIndex);
    const previouslyVisible = prevVisible.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    const multiplier = getResponsiveMultiplier(window.innerWidth);
    const hMult = getHeightMultiplier(window.innerWidth);
    const slotCount = needsPagination ? MAX_VISIBLE : totalCards;
    const config = (slot: number) => getSlotConfig(slotCount, slot);

    const ctx = gsap.context(() => {
      if (isFirstMount) isAnimating.current = true;

      let completedCount = 0;
      const visibleCount = visibleMap.size;
      const onCardDone = () => {
        if (++completedCount >= visibleCount) {
          isAnimating.current = false;
          hasEntered.current = true;
        }
      };

      cardElements.forEach((card, cardIndex) => {
        const slot = visibleMap.get(cardIndex);
        const wasVisible = previouslyVisible.has(cardIndex);

        if (slot !== undefined) {
          const { x, y, rot, scale, zIndex } = config(slot);
          const target = {
            x: `${x * multiplier}rem`,
            y: `${y * hMult}rem`,
            rotation: rot,
            scale,
            opacity: 1,
            zIndex,
          };

          if (isFirstMount) {
            gsap.fromTo(
              card,
              {
                x: 0,
                y: `${6 * hMult}rem`,
                rotation: 0,
                scale: 0.85,
                opacity: 0,
              },
              {
                ...target,
                duration: 0.45,
                ease: "power3.out",
                delay: slot * 0.03,
                onComplete: onCardDone,
              }
            );
          } else if (!wasVisible) {
            const enterX = direction === "right" ? 40 : -40;
            gsap.fromTo(
              card,
              {
                x: `${enterX}rem`,
                y: `${y * hMult}rem`,
                rotation: direction === "right" ? 30 : -30,
                scale: 0.5,
                opacity: 0,
              },
              {
                ...target,
                duration: 0.6,
                ease: "power2.out",
                onComplete: onCardDone,
              }
            );
          } else {
            gsap.to(card, {
              ...target,
              duration: 0.5,
              ease: "power2.out",
              onComplete: onCardDone,
            });
          }
        } else if (wasVisible) {
          const exitX = direction === "right" ? -40 : 40;
          gsap.to(card, {
            x: `${exitX}rem`,
            opacity: 0,
            scale: 0.5,
            rotation: direction === "right" ? -30 : 30,
            duration: 0.4,
            ease: "power2.in",
            zIndex: 0,
          });
        } else {
          gsap.set(card, { opacity: 0, scale: 0.3, x: 0, y: 0, zIndex: 0 });
        }
      });

      prevVisible.current = new Set(visibleMap.keys());
    }, container);

    // Hover interactions
    const visibleEntries: { el: HTMLElement; slot: number }[] = [];
    cardElements.forEach((el, i) => {
      const slot = visibleMap.get(i);
      if (slot !== undefined) visibleEntries.push({ el, slot });
    });
    visibleEntries.sort((a, b) => a.slot - b.slot);

    let activeSlot: number | null = null;
    let leaveTimer: ReturnType<typeof setTimeout> | null = null;
    const centerSlot = visibleEntries.length >> 1;

    const updateHoverLayout = (hoveredSlot: number | null) => {
      const mult = getResponsiveMultiplier(window.innerWidth);
      const hM = getHeightMultiplier(window.innerWidth);

      visibleEntries.forEach(({ el, slot }) => {
        const base = config(slot);
        let targetX = base.x * mult;
        let targetY = base.y * hM;
        let targetRot = base.rot;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.02;

          if (slot === hoveredSlot) {
            targetY -= 2.5 * hM;
            targetScale *= 1.08;
          } else {
            const normalized =
              centerSlot > 0 ? (slot - centerSlot) / centerSlot : 0;
            const pushStrength =
              8 *
              (1 - Math.abs(normalized)) *
              (1 + 0.2 * Math.max(0, 3 - distance));

            if (slot < hoveredSlot) {
              targetX -= pushStrength * mult;
              targetRot -= 3 / (distance + 1);
            } else {
              targetX += pushStrength * mult;
              targetRot += 3 / (distance + 1);
            }

            if (slot === visibleEntries.length - 1 && hoveredSlot < centerSlot)
              targetY -= 1 * hM;
            if (slot === 0 && hoveredSlot > centerSlot) targetY -= 1 * hM;
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.02;
        }

        gsap.to(el, {
          x: `${targetX}rem`,
          y: `${targetY}rem`,
          rotation: targetRot,
          scale: targetScale,
          duration: 0.25,
          delay: 0,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.set(el, { zIndex: slot === hoveredSlot ? 20 : base.zIndex });
      });
    };

    const enterHandlers = visibleEntries.map(({ el, slot }) => {
      const handler = () => {
        if (isAnimating.current) return;
        if (leaveTimer) {
          clearTimeout(leaveTimer);
          leaveTimer = null;
        }
        if (activeSlot !== slot) {
          activeSlot = slot;
          updateHoverLayout(slot);
        }
      };
      el.addEventListener("mouseenter", handler);
      return { el, handler };
    });

    const onMouseLeave = () => {
      if (isAnimating.current) return;
      activeSlot = null;
      setExpandedIndex(null);
      updateHoverLayout(null);
    };
    container.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => {
      if (!isAnimating.current) updateHoverLayout(activeSlot);
    };
    window.addEventListener("resize", onResize);

    return () => {
      ctx.revert();
      enterHandlers.forEach(({ el, handler }) =>
        el.removeEventListener("mouseenter", handler)
      );
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [centerIndex, totalCards, getVisibleMap, needsPagination]);

  if (!totalCards) return null;

  const chevron = (direction: "left" | "right") => (
    <svg
      className="relative z-[2] w-4 h-4 md:w-5 md:h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline
        points={direction === "left" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"}
      />
    </svg>
  );

  return (
    <section className="flex flex-col items-center w-full py-10 lg:py-16 px-4 md:px-8 relative z-20 overflow-x-clip">
      <div className="flex items-center justify-center w-full max-w-[90rem]">
        <div
          ref={containerRef}
          className="fan-layout flex relative justify-center items-center w-full max-w-[80rem] h-[360px] sm:h-[420px] md:h-[500px] lg:h-[560px]"
        >
          {cards.map((card, index) => {
            const isExpanded = expandedIndex === index;
            const isLongSubtitle =
              Boolean(card.subtitle) &&
              card.subtitle!.length > MAX_SUBTITLE_CHARS;

            const expandedClasses = isExpanded
              ? "!h-[420px] sm:!h-[460px] md:!h-[520px] lg:!h-[560px] !z-40 shadow-2xl transition-[height] duration-200"
              : "transition-[height] duration-200";

            const content = (
              <div className="relative w-full h-full overflow-hidden group">
                <img
                  src={card.imgUrl}
                  loading="lazy"
                  alt={card.alt || card.title || `Galeri Dekorasi ${index + 1}`}
                  className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-500 group-hover:scale-105"
                />

                {card.title && (
                  <div
                    className={`absolute inset-0 z-20 flex flex-col justify-end p-4 md:p-6 text-left transition-colors duration-300 ${isExpanded
                      ? "bg-gradient-to-t from-black/95 via-black/80 to-black/30"
                      : "bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                      }`}
                  >
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-tight">
                      {card.title}
                    </h3>

                    {card.subtitle && (
                      <div className="mt-1.5">
                        <p
                          className={`text-xs md:text-sm text-white/90 leading-relaxed ${isExpanded ? "max-h-44 overflow-y-auto pr-1" : ""
                            }`}
                        >
                          {isExpanded || !isLongSubtitle
                            ? card.subtitle
                            : `${card.subtitle.slice(0, MAX_SUBTITLE_CHARS)}...`}
                        </p>

                        {isLongSubtitle && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setExpandedIndex(isExpanded ? null : index);
                            }}
                            className="mt-1.5 inline-block text-[11px] md:text-xs font-semibold text-[#E8C882] hover:text-white underline-offset-2 hover:underline cursor-pointer"
                          >
                            {isExpanded ? "Tutup" : "Lihat selengkapnya"}
                          </button>
                        )}
                      </div>
                    )}

                    <div className="mt-3 md:mt-4 flex items-center justify-between rounded-xl bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-2 md:px-4 md:py-2.5 text-xs md:text-sm font-semibold text-white transition-colors group-hover:bg-[#B8934A] group-hover:border-[#B8934A]">
                      <span>{card.ctaText || "Lihat Detail"}</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );

            return card.linkUrl ? (
              <a
                key={index}
                href={card.linkUrl}
                target={card.linkUrl.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className={`${CARD_BASE_CLASSES} ${expandedClasses} block cursor-pointer`}
              >
                {content}
              </a>
            ) : (
              <div
                key={index}
                className={`${CARD_BASE_CLASSES} ${expandedClasses}`}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>

      {needsPagination && (
        <div className="flex items-center justify-center gap-4 mt-4 md:mt-6 z-30">
          <button
            type="button"
            className={`${ARROW_CLASSES} w-10 h-10 md:w-12 md:h-12`}
            onClick={() => cycle("left")}
            aria-label="Previous"
          >
            {chevron("left")}
          </button>
          <div className="flex items-center gap-2">
            {cards.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === centerIndex
                  ? "bg-[#B8934A] scale-[1.3]"
                  : "bg-stone-900/20"
                  }`}
              />
            ))}
          </div>
          <button
            type="button"
            className={`${ARROW_CLASSES} w-10 h-10 md:w-12 md:h-12`}
            onClick={() => cycle("right")}
            aria-label="Next"
          >
            {chevron("right")}
          </button>
        </div>
      )}
    </section>
  );
}