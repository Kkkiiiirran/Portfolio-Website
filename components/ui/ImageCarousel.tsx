"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageCarouselProps {
  images: string[];
  alt: string;
}

export default function ImageCarousel({ images, alt }: ImageCarouselProps) {
  const slides = images.length > 0 ? images : [];
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (dir: -1 | 1) => {
      if (slides.length === 0) return;
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [slides.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    setIndex(0);
  }, [slides.join("|")]);

  if (slides.length === 0) {
    return (
      <div className="aspect-video rounded-2xl border border-border bg-gradient-to-br from-accent/20 to-purple-600/20 flex items-center justify-center">
        <span className="text-text-secondary text-sm">No screenshots yet</span>
      </div>
    );
  }

  return (
    <div className="relative group">
      <div
        className="relative aspect-video rounded-2xl border border-border overflow-hidden bg-card-hover touch-pan-y"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current == null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) < 40) return;
          go(dx < 0 ? 1 : -1);
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[index]}
            className="absolute inset-0"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            <Image
              src={slides[index]}
              alt={`${alt} — screenshot ${index + 1}`}
              fill
              className="object-contain bg-black/40"
              sizes="100vw"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors opacity-80 group-hover:opacity-100"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors opacity-80 group-hover:opacity-100"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/55 text-white text-xs font-medium">
          {index + 1} / {slides.length}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="flex justify-center gap-2 mt-4" role="tablist" aria-label="Screenshot slides">
          {slides.map((src, i) => (
            <button
              key={src + i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to screenshot ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-accent" : "w-2.5 bg-border hover:bg-text-secondary"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
