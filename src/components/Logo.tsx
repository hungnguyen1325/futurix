import { useId } from "react";

export interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 28, text: "text-base" },
  md: { icon: 34, text: "text-xl" },
  lg: { icon: 42, text: "text-2xl" },
} as const;

export function LogoMark({
  size = 34,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const primaryGradId = `futurix-primary-${uid}`;
  const accentGradId = `futurix-accent-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={primaryGradId}
          x1="6"
          y1="6"
          x2="28"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
        <linearGradient
          id={accentGradId}
          x1="15"
          y1="16"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>

      {/* Subtle architectural frame */}
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="9"
        className="fill-indigo-50/80 stroke-indigo-200/80 dark:fill-indigo-950/60 dark:stroke-indigo-800/70"
        strokeWidth="1.2"
      />

      {/* Primary F pillar & cantilevered upper wing */}
      <path
        d="M8.5 9.5C8.5 8.67157 9.17157 8 10 8H27.5L23.6 13.5H14V28L8.5 24.4V9.5Z"
        fill={`url(#${primaryGradId})`}
      />

      {/* Kinetic middle blade */}
      <path
        d="M16.2 16.2H24.8L21.3 21.2H16.2V16.2Z"
        fill={`url(#${accentGradId})`}
      />

      {/* AI / Future forward spark node */}
      <path
        d="M25 22.5L26.35 25.15L29 26.5L26.35 27.85L25 30.5L23.65 27.85L21 26.5L23.65 25.15L25 22.5Z"
        fill={`url(#${accentGradId})`}
      />
    </svg>
  );
}

export default function Logo({
  size = "md",
  showText = true,
  className = "",
}: LogoProps) {
  const { icon, text } = SIZE_MAP[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <LogoMark size={icon} className="shrink-0" />
      {showText && (
        <span
          className={`${text} font-bold tracking-tight text-zinc-950 dark:text-zinc-50`}
        >
          Futur
          <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
            ix
          </span>
        </span>
      )}
    </span>
  );
}
