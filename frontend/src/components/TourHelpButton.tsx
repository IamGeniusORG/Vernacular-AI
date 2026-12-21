"use client";

import React from "react";
import { HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TOUR_UI_LABELS } from "@/lib/tourSteps";

interface TourHelpButtonProps {
  compact?: boolean;
  className?: string;
}

export const REPLAY_TOUR_EVENT = "vernacular:replay-tour";

export default function TourHelpButton({ compact = false, className = "" }: TourHelpButtonProps) {
  const { activeLanguage } = useLanguage();
  const label = TOUR_UI_LABELS[activeLanguage]?.guide || "Guide";

  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(REPLAY_TOUR_EVENT));
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center gap-1 rounded-full border border-stone-200/90 bg-white/85 hover:bg-white text-neutral-700 hover:text-neutral-950 transition shadow-2xs active:scale-95 cursor-pointer shrink-0 ${
        compact ? "w-7 h-7 p-0" : "px-2.5 py-1.5 text-xs font-semibold"
      } ${className}`}
    >
      <HelpCircle size={compact ? 14 : 15} className="text-[#C85A32] shrink-0" />
      {!compact && <span className="hidden sm:inline">{label}</span>}
    </button>
  );
}
