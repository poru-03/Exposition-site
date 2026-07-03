import React, {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const getInitials = (name, fallback) => {
  if (fallback) return fallback;
  if (!name) return "EX";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
};

const getOffsetDistance = (absOffset, viewport) => {
  if (absOffset === 0) return 0;

  const activeWidth = viewport.cardWidth;
  const nearWidth = viewport.cardWidth * viewport.sideScale;
  const farWidth = viewport.cardWidth * viewport.farScale;
  const gap = viewport.gap;

  if (absOffset === 1) {
    return (activeWidth + nearWidth) / 2 + gap;
  }

  if (absOffset === 2) {
    return (activeWidth + nearWidth) / 2 + gap + (nearWidth + farWidth) / 2 + gap;
  }

  return (
    (activeWidth + nearWidth) / 2 +
    gap +
    (nearWidth + farWidth) / 2 +
    gap +
    (absOffset - 2) * (farWidth + gap)
  );
};

const CircularGallery = forwardRef(function CircularGallery(
  { items, className, autoRotateSpeed = 4200, onActiveChange, ...props },
  ref
) {
  const titleId = useId();
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [bounds, setBounds] = useState({ width: 0 });

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setBounds({ width: entry.contentRect.width });
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!items.length) return undefined;
    if (onActiveChange) {
      onActiveChange(items[activeIndex], activeIndex);
    }
  }, [activeIndex, items, onActiveChange]);

  useEffect(() => {
    if (!items.length || isPaused) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, autoRotateSpeed);

    return () => window.clearInterval(interval);
  }, [autoRotateSpeed, isPaused, items.length]);

  useImperativeHandle(
    ref,
    () => ({
      next: () => setActiveIndex((prev) => (prev + 1) % items.length),
      prev: () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length),
    }),
    [items.length]
  );

  const viewport = useMemo(() => {
    const width = bounds.width || 1200;
    const isMobile = width < 640;
    const isTablet = width >= 640 && width < 1024;

    return {
      cardWidth: isMobile ? 188 : isTablet ? 228 : 264,
      cardHeight: isMobile ? 272 : isTablet ? 328 : 376,
      gap: isMobile ? 14 : isTablet ? 18 : 22,
      rotateY: isMobile ? 26 : 34,
      sideScale: isMobile ? 0.82 : 0.86,
      farScale: isMobile ? 0.68 : 0.72,
    };
  }, [bounds.width]);

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      {...props}
    >
      <style>
        {`
          @keyframes teamCardFlash {
            0% { transform: translateX(-155%) skewX(-18deg); opacity: 0; }
            18% { opacity: 0.18; }
            50% { opacity: 0.4; }
            82% { opacity: 0.18; }
            100% { transform: translateX(210%) skewX(-18deg); opacity: 0; }
          }
        `}
      </style>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0d0d0d] to-transparent md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0d0d0d] to-transparent md:w-40" />

      <div className="relative flex h-full items-center justify-center">
        {items.map((item, index) => {
          const rawOffset = index - activeIndex;
          const wrappedOffset =
            rawOffset > items.length / 2
              ? rawOffset - items.length
              : rawOffset < -items.length / 2
                ? rawOffset + items.length
                : rawOffset;

          const absOffset = Math.abs(wrappedOffset);
          const isActive = wrappedOffset === 0;
          const isNear = absOffset === 1;
          const isFar = absOffset === 2;
          const isVisible = absOffset <= 2;

          const translateX = Math.sign(wrappedOffset) * getOffsetDistance(absOffset, viewport);
          const rotateY = wrappedOffset * -viewport.rotateY;
          const scale = isActive
            ? 1
            : isNear
              ? viewport.sideScale
              : viewport.farScale;
          const opacity = isActive ? 1 : isNear ? 0.7 : isFar ? 0.36 : 0;
          const zIndex = 100 - absOffset;
          const imageErrored = Boolean(imageErrors[index]);

          return (
            <button
              key={`${item.name}-${index}`}
              type="button"
              aria-labelledby={`${titleId}-${index}`}
              className="absolute left-1/2 top-1/2 border-0 bg-transparent p-0 text-left"
              style={{
                width: `${viewport.cardWidth}px`,
                height: `${viewport.cardHeight}px`,
                marginLeft: `${viewport.cardWidth / -2}px`,
                marginTop: `${viewport.cardHeight / -2}px`,
                transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                transformStyle: "preserve-3d",
                opacity,
                zIndex,
                pointerEvents: isVisible ? "auto" : "none",
                transition:
                  "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
                filter: isActive ? "none" : "saturate(0.86) brightness(0.88)",
              }}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              <div
                className={cn(
                  "relative h-full w-full overflow-hidden rounded-[1.9rem] border bg-[#111111]/92 shadow-[0_28px_80px_rgba(0,0,0,0.42)] transition-all duration-500",
                  isActive
                    ? "border-[#dcb789]/40 shadow-[0_34px_90px_rgba(0,0,0,0.5),0_0_0_1px_rgba(220,183,137,0.12)]"
                    : "border-white/8"
                )}
              >
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
                    isActive ? "opacity-100" : "opacity-70"
                  )}
                >
                  <div
                    className="absolute inset-y-[-14%] left-[-42%] w-[48%] rounded-full bg-[linear-gradient(90deg,transparent,rgba(220,183,137,0.05),rgba(220,183,137,0.45),rgba(220,183,137,0.05),transparent)] blur-md"
                    style={{
                      animation: `teamCardFlash ${isActive ? 5.8 : 7.2}s linear infinite`,
                    }}
                  />
                  <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/6" />
                </div>

                {!imageErrored && item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={() =>
                      setImageErrors((prev) => ({
                        ...prev,
                        [index]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(160deg,#1c1c1c_0%,#0f0f0f_56%,#2b2014_100%)]">
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#dcb789]/10 to-transparent" />
                    <div className="flex h-full items-center justify-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#b08b5d]/35 bg-[#111111]/76 text-3xl font-extrabold tracking-[0.12em] text-[#dcb789] shadow-[0_0_30px_rgba(176,139,93,0.18)]">
                        {getInitials(item.name, item.fallback)}
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/16 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <div className="rounded-[1.4rem] border border-white/8 bg-black/48 px-4 py-3 text-white backdrop-blur-xl">
                    <h3
                      id={`${titleId}-${index}`}
                      className="text-[0.95rem] font-extrabold leading-tight md:text-base"
                    >
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#dcb789] md:text-sm">
                      {item.role}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={item.phone}
                        aria-label={`Call ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/6 text-[#b8c5d6] transition-all duration-300 hover:border-[#dcb789] hover:text-[#dcb789]"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </a>
                      <a
                        href={item.email}
                        aria-label={`Email ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/6 text-[#b8c5d6] transition-all duration-300 hover:border-[#dcb789] hover:text-[#dcb789]"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <path d="M22 6l-10 7L2 6" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});

export { CircularGallery };
