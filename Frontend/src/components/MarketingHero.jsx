import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "../data/carouselData";

export default function MarketingHero() {
  const baseCards = heroSlides.slice(0, 8); // Base 8 slides
  // Duplicate array multiple times to create a virtually infinite seamless loop
  const cards = Array(20).fill(baseCards).flat();
  const quickStats = [
    { label: "Issue", value: "21" },
    { label: "Partners", value: "100+" },
    { label: "Years", value: "20+" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play interval
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 4000); // changes every 4 seconds
    return () => clearInterval(interval);
  }, [cards.length]);

  return (
    <div className="relative w-full min-h-screen bg-transparent flex items-center pt-24 pb-12 overflow-hidden font-sans">
      
      <div className="w-full max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* Left Column - Dynamic Text and CTA */}
        <div className="lg:col-span-5 flex flex-col z-10 pt-10 lg:pt-0 min-h-[350px] justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-3 rounded-full border border-[#b08b5d]/30 bg-[#0d0d0d]/75 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#dcb789] shadow-[0_12px_30px_rgba(0,0,0,0.28)] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#b08b5d] shadow-[0_0_12px_rgba(176,139,93,0.8)]"></span>
            University Media Platform
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
                {cards[activeIndex].title}
              </h1>
              <p className="mt-6 text-[#b8c5d6] text-lg md:text-xl max-w-xl leading-relaxed">
                {cards[activeIndex].subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Action Buttons & Controls */}
          <div className="mt-10 flex flex-col items-start gap-6">
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#time-line"
                className="inline-flex min-w-[190px] items-center justify-center rounded-xl bg-[#b08b5d] px-10 py-3.5 font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dcb789] hover:shadow-[0_16px_30px_rgba(176,139,93,0.28)]"
              >
                Explore Events
              </a>
              <a
                href="#contact"
                className="inline-flex min-w-[190px] items-center justify-center rounded-xl border border-[#b08b5d]/45 bg-transparent px-10 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dcb789] hover:bg-[#977244]/18"
              >
                Partner With Us
              </a>
            </div>

            <div className="grid w-full max-w-[540px] grid-cols-3 gap-3">
              {quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/8 bg-[#111111]/78 px-4 py-4 shadow-[0_12px_30px_rgba(0,0,0,0.22)] backdrop-blur-md"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8f96a3]">{stat.label}</p>
                  <p className="mt-2 text-2xl font-extrabold text-white">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length)}
                className="p-3 rounded-full bg-[#0d0d0d] border border-[#b08b5d] hover:bg-[#1a1a1a] hover:border-[#dcb789] text-white transition-all shadow-[0_0_18px_rgba(176,139,93,0.18)]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveIndex((prev) => (prev + 1) % cards.length)}
                className="p-3 rounded-full bg-[#0d0d0d] border border-[#b08b5d] hover:bg-[#1a1a1a] hover:border-[#dcb789] text-white transition-all shadow-[0_0_18px_rgba(176,139,93,0.18)]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - State-Driven Carousel with Blurry Edges */}
        <div className="lg:col-span-7 w-full relative z-10 flex items-center mt-12 lg:mt-0">
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/6 bg-[radial-gradient(circle_at_top,rgba(220,183,137,0.12),transparent_48%)]"></div>

          {/* Mask container to blur left and right edges */}
          <div
            className="w-full overflow-hidden rounded-[2rem] border border-[#b08b5d]/15 bg-[#0d0d0d]/48 py-16 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-[10px]"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
              maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
            }}
          >
            <motion.div
              className="flex items-center"
              style={{ paddingLeft: '50%' }} // Center of the container
              animate={{ x: -(activeIndex * 200 + 220) }} // 160px inactive width + 40px gap = 200px step. 220px is half of active 440px width.
              transition={{ type: "spring", stiffness: 70, damping: 20, mass: 1 }}
            >
              {cards.map((card, index) => {
                const isActive = index === activeIndex;

                return (
                  <motion.div
                    key={index}
                    className="mx-[20px] flex flex-shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/8 bg-transparent"
                    animate={{
                      width: isActive ? 440 : 160,
                      height: isActive ? 380 : 220,
                      opacity: isActive ? 1 : 0.3,
                      filter: isActive ? "blur(0px)" : "blur(3px)"
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    onClick={() => setActiveIndex(index)}
                  >
                    <div className="relative w-full h-full bg-transparent flex items-center justify-center">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full rounded-[1.5rem] object-cover shadow-2xl"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"></div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

        </div>

      </div>
    </div>
  );
}
