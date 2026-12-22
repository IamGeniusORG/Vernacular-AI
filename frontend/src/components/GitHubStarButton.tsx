"use client";

import React from "react";
import { Star } from "lucide-react";

const GITHUB_URL = "https://github.com/IamGeniusORG/Vernacular-AI";

interface GitHubStarButtonProps {
  compact?: boolean;
  className?: string;
}

export default function GitHubStarButton({
  compact = false,
  className = "",
}: GitHubStarButtonProps) {
  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Star Vernacular AI on GitHub"
      title="Star us on GitHub"
      className={`group inline-flex items-center justify-center rounded-full border border-stone-200/90 bg-white/90 hover:bg-white hover:border-stone-300 text-neutral-800 shadow-sm transition-all active:scale-95 shrink-0 select-none ${
        compact ? "px-3 py-1.5 text-xs gap-1.5" : "px-3.5 py-2 text-xs sm:text-sm gap-1.5"
      } font-semibold ${className}`}
    >
      <Star
        size={compact ? 13 : 14}
        className="text-neutral-600 group-hover:text-amber-500 group-hover:fill-amber-400 transition-colors shrink-0"
      />
      <span>Star</span>
    </a>
  );
}
