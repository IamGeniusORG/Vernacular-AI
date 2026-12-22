"use client";

import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";

const GITHUB_REPO = "IamGeniusORG/Vernacular-AI";
const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
const CACHE_KEY = "vernacular_github_stars_count";

interface GitHubStarButtonProps {
  compact?: boolean;
  className?: string;
}

export default function GitHubStarButton({
  compact = false,
  className = "",
}: GitHubStarButtonProps) {
  const [stars, setStars] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached !== null) {
        const parsed = Number(cached);
        if (!Number.isNaN(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.stargazers_count !== "number") return;
        setStars(data.stargazers_count);
        try {
          sessionStorage.setItem(CACHE_KEY, String(data.stargazers_count));
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // fail silently if offline or rate-limited
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Star Vernacular AI on GitHub"
      title="Star us on GitHub"
      className={`group inline-flex items-center rounded-lg border border-stone-200/90 bg-white/95 hover:bg-stone-50 text-neutral-800 shadow-2xs transition-all active:scale-95 shrink-0 select-none ${
        compact ? "h-8 px-2 text-xs gap-1.5" : "h-9 px-2.5 sm:px-3 text-xs font-semibold gap-2"
      } ${className}`}
    >
      <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-800">
        <Star
          size={14}
          className="text-neutral-600 group-hover:text-amber-500 group-hover:fill-amber-400 transition-colors shrink-0"
        />
        <span>Star</span>
      </span>
      <span className="h-3.5 w-px bg-stone-200 shrink-0" aria-hidden="true" />
      <span className="font-bold tabular-nums text-neutral-700">
        {stars !== null ? stars.toLocaleString() : "0"}
      </span>
    </a>
  );
}
