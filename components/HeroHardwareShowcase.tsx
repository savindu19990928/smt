"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BusFront, CarFront, Clock, Pause, Play, Ticket } from "lucide-react";
import { SERVICES, type ServiceId } from "@/lib/site-data";

function SolutionIcon({ id, className }: { id: ServiceId; className?: string }) {
  switch (id) {
    case "bus-ticketing":
      return <BusFront className={className} aria-hidden="true" />;
    case "time-keeping":
      return <Clock className={className} aria-hidden="true" />;
    case "carpark":
      return <CarFront className={className} aria-hidden="true" />;
    case "any-occasion":
      return <Ticket className={className} aria-hidden="true" />;
  }
}

export function HeroHardwareShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      const raf = window.requestAnimationFrame(() => setIsPaused(true));
      return () => window.cancelAnimationFrame(raf);
    }
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPaused(true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeService = SERVICES[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setIsPaused(true);
  };

  return (
    <div
      className="relative w-full min-w-0"
      aria-label="Smart Metro Tech equipment showcase"
    >
      <div className="overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white p-3 sm:p-4 shadow-[0_24px_60px_-32px_rgba(17,20,27,0.18)]">
        {/* Main Hardware Visual Frame */}
        <div
          role="tabpanel"
          aria-labelledby={`hero-tab-${activeService.id}`}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#F2F4F7]"
        >
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={service.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-500 ease-out ${isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
                  }`}
              >
                <div
                  key={isActive ? `kb-${service.id}` : `idle-${service.id}`}
                  className={
                    isActive
                      ? `relative h-full w-full smt-ken-burns ${isPaused ? "smt-paused" : ""}`
                      : "relative h-full w-full"
                  }
                >
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    priority={idx === 0}
                    unoptimized={service.imageSrc.endsWith(".svg")}
                    sizes="(max-width: 640px) 95vw, (max-width: 1024px) 90vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            );
          })}

          {/* Single sleek one-shot specular gleam played on each slide transition */}
          {!isPaused && (
            <div
              key={`gleam-${activeService.id}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent smt-slide-gleam"
            />
          )}

          {/* Crisp dark obsidian legibility scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#11141B]/84 via-[#11141B]/34 to-transparent"
          />

          {/* Top-left category tag */}
          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-2 rounded-lg border border-white/75 bg-white/94 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#11141B] backdrop-blur-sm">
            <span
              className={`inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] smt-dot-breathe ${isPaused ? "smt-paused" : ""
                }`}
              aria-hidden="true"
            />
            <span>{activeService.category}</span>
          </div>

          {/* Top-right Play / Pause control */}
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Resume showcase slideshow" : "Pause showcase slideshow"}
            aria-pressed={isPaused}
            className="absolute top-3 right-3 z-30 inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/75 bg-white/94 px-2.5 text-xs font-semibold text-[#11141B] backdrop-blur-sm transition-colors hover:bg-white"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>

          {/* Active hardware caption */}
          <div
            key={activeService.id}
            className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4 z-30 smt-slide-in"
          >
            <h2 className="text-lg sm:text-xl font-bold leading-tight tracking-[-0.02em] text-white">
              {activeService.title}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#DDE3EC] line-clamp-2">
              {activeService.tagline}
            </p>
          </div>
        </div>

        {/* Clean 4-segment indicator with subtle active fill */}
        <div aria-hidden="true" className="mt-3 grid grid-cols-4 gap-1.5">
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={service.id}
                className="h-0.5 overflow-hidden rounded-full bg-[#E2E6ED]"
              >
                {isActive && !isPaused && (
                  <div
                    key={`seg-${activeIndex}`}
                    className="h-full w-full bg-[#2563EB] smt-segment-fill"
                  />
                )}
                {isActive && isPaused && (
                  <div className="h-full w-full bg-[#2563EB]" />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile-first touch-friendly 4-solution switcher */}
        <div
          role="tablist"
          aria-label="Select a Smart Metro Tech solution"
          className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {SERVICES.map((service, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={service.id}
                id={`hero-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelect(idx)}
                className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-center text-xs font-semibold transition-colors duration-150 ${selected
                  ? "border-[#11141B] bg-[#11141B] text-white"
                  : "border-[#E2E6ED] bg-[#FAFAFB] text-[#4B5565] hover:border-[#BFC7D5] hover:bg-white hover:text-[#11141B]"
                  }`}
              >
                <SolutionIcon
                  id={service.id}
                  className={`h-3.5 w-3.5 shrink-0 ${selected ? "text-[#60A5FA]" : "text-[#5E697A]"
                    }`}
                />
                <span className="leading-tight">{service.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
