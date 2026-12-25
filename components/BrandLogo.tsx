import { useId } from "react";

interface BrandLogoProps {
  variant?: "light" | "dark" | "mark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

const MARK_DIMENSIONS = {
  sm: "h-9 w-9",
  md: "h-10 w-10 sm:h-11 sm:w-11",
  lg: "h-12 w-12 sm:h-14 sm:w-14",
} as const;

const WORDMARK_CLASSES = {
  sm: "text-[17px] sm:text-[18px]",
  md: "text-[19px] sm:text-[20px]",
  lg: "text-[21px] sm:text-[23px]",
} as const;

export function BrandLogo({
  variant = "light",
  size = "md",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const badgeGradId = `${uid}-badge`;
  const waveGradId = `${uid}-wave`;
  const isDarkSurface = variant === "dark";

  const markSvg = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${MARK_DIMENSIONS[size]} shrink-0`}
    >
      <defs>
        <linearGradient
          id={badgeGradId}
          x1="6"
          y1="6"
          x2="58"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={isDarkSurface ? "#1D2432" : "#11141B"} />
          <stop offset="100%" stopColor={isDarkSurface ? "#283347" : "#1F2736"} />
        </linearGradient>
        <linearGradient
          id={waveGradId}
          x1="16"
          y1="39"
          x2="48"
          y2="21"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* Brushed obsidian graphite badge */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        fill={`url(#${badgeGradId})`}
      />
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        rx="11.5"
        stroke="#FFFFFF"
        strokeOpacity={isDarkSurface ? "0.18" : "0.12"}
        strokeWidth="1"
      />

      {/* Precision notched smart-ticket silhouette */}
      <path
        d="M17 22C17 19.7909 18.7909 18 21 18H43C45.2091 18 47 19.7909 47 22V28.2C44.9013 28.2 43.2 29.9013 43.2 32C43.2 34.0987 44.9013 35.8 47 35.8V42C47 44.2091 45.2091 46 43 46H21C18.7909 46 17 44.2091 17 42V35.8C19.0987 35.8 20.8 34.0987 20.8 32C20.8 29.9013 19.0987 28.2 17 28.2V22Z"
        fill="#FFFFFF"
        fillOpacity={isDarkSurface ? "0.1" : "0.08"}
        stroke="#FFFFFF"
        strokeOpacity={isDarkSurface ? "0.28" : "0.22"}
        strokeWidth="1.2"
      />

      {/* Sharp Metro M monogram + surgical electric-blue wave */}
      <path
        d="M20.5 39.5V27.5C20.5 26.2 22 25.5 23 26.3L32 34L41 26.3C42 25.5 43.5 26.2 43.5 27.5V39.5"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 24.5C28.8 22.1 35.2 22.1 38 24.5"
        stroke={`url(#${waveGradId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );

  if (variant === "mark") {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        {markSvg}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {markSvg}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display tracking-[-0.03em] whitespace-nowrap ${WORDMARK_CLASSES[size]}`}
        >
          <span
            className={`font-bold ${
              isDarkSurface ? "text-white" : "text-[#11141B]"
            }`}
          >
            Smart Metro{" "}
          </span>
          <span
            className={`font-semibold ${
              isDarkSurface ? "text-[#60A5FA]" : "text-[#2563EB]"
            }`}
          >
            Tech
          </span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap ${
              isDarkSurface ? "text-[#9CA8B8]" : "text-[#4B5565]"
            }`}
          >
            Where Innovation Defies Limits
          </span>
        )}
      </span>
    </span>
  );
}
