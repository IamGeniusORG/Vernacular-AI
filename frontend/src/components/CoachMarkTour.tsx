"use client";

import React, { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import {
  getTourRouteKey,
  TOUR_STEPS_BY_ROUTE,
  TOUR_UI_LABELS,
  TourStep,
} from "@/lib/tourSteps";
import { REPLAY_TOUR_EVENT } from "@/components/TourHelpButton";

interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const CUTOUT_PADDING = 7;
const CUTOUT_RADIUS = 12;
const TOOLTIP_MAX_WIDTH = 310;
const VIEWPORT_MARGIN = 12;

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function isElementVisible(el: Element | null): el is HTMLElement {
  if (!el || !(el instanceof HTMLElement)) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
    return false;
  }
  return true;
}

export default function CoachMarkTour() {
  const pathname = usePathname();
  const { activeLanguage } = useLanguage();

  const isMounted = useIsClient();
  const [isOpen, setIsOpen] = useState(false);
  const [activeRouteKey, setActiveRouteKey] = useState<string | null>(null);
  const [visibleSteps, setVisibleSteps] = useState<TourStep[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<HighlightRect | null>(null);
  const [tooltipSize, setTooltipSize] = useState<{ width: number; height: number }>({
    width: 300,
    height: 170,
  });

  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const activeElementRef = useRef<HTMLElement | null>(null);

  const routeKey = getTourRouteKey(pathname);
  const labels = TOUR_UI_LABELS[activeLanguage] || TOUR_UI_LABELS.en;
  const currentStep = visibleSteps[stepIndex] || null;

  const collectVisibleSteps = useCallback((key: NonNullable<typeof routeKey>): TourStep[] => {
    const candidates = TOUR_STEPS_BY_ROUTE[key] || [];
    return candidates.filter((step) => {
      const el = document.querySelector(step.selector);
      return isElementVisible(el);
    });
  }, []);

  const markRouteSeen = useCallback((key: NonNullable<typeof routeKey>) => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(`vernacular_tour_seen_${key}`, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  const closeTour = useCallback(() => {
    setIsOpen(false);
    setTargetRect(null);
    activeElementRef.current = null;
    if (routeKey) {
      markRouteSeen(routeKey);
    }
  }, [routeKey, markRouteSeen]);

  const startTour = useCallback(
    (force = false) => {
      if (!routeKey || typeof window === "undefined") return;

      if (!force) {
        try {
          const alreadySeen = localStorage.getItem(`vernacular_tour_seen_${routeKey}`);
          if (alreadySeen === "1") return;
        } catch {
          // ignore
        }
      }

      const steps = collectVisibleSteps(routeKey);
      if (steps.length === 0) return;

      setActiveRouteKey(routeKey);
      setVisibleSteps(steps);
      setStepIndex(0);
      setIsOpen(true);
    },
    [routeKey, collectVisibleSteps]
  );

  // Auto-trigger on first visit to each route (600ms after hydration/render)
  useEffect(() => {
    if (!isMounted || !routeKey) return;

    const timer = setTimeout(() => {
      startTour(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [isMounted, routeKey, startTour]);

  // Listen for manual replay trigger from "?" Guide button
  useEffect(() => {
    if (!isMounted) return;
    const handleReplay = () => {
      startTour(true);
    };
    window.addEventListener(REPLAY_TOUR_EVENT, handleReplay);
    return () => window.removeEventListener(REPLAY_TOUR_EVENT, handleReplay);
  }, [isMounted, startTour]);

  // Measure target rect & keep synced via scroll, resize, and ResizeObserver
  const updateTargetRect = useCallback(() => {
    if (!isOpen || !currentStep) return;

    const el = document.querySelector(currentStep.selector);
    if (!isElementVisible(el)) {
      // Target disappeared (e.g., viewport resized or tab changed); skip gracefully
      if (stepIndex < visibleSteps.length - 1) {
        setStepIndex((i) => i + 1);
      } else {
        closeTour();
      }
      return;
    }

    activeElementRef.current = el;
    const rect = el.getBoundingClientRect();
    setTargetRect({
      top: Math.max(4, rect.top - CUTOUT_PADDING),
      left: Math.max(4, rect.left - CUTOUT_PADDING),
      width: rect.width + CUTOUT_PADDING * 2,
      height: rect.height + CUTOUT_PADDING * 2,
    });
  }, [isOpen, currentStep, stepIndex, visibleSteps.length, closeTour]);

  // Smooth scroll target into view when step changes
  useEffect(() => {
    if (!isOpen || !currentStep || activeRouteKey !== routeKey) return;

    const el = document.querySelector(currentStep.selector);
    if (isElementVisible(el)) {
      activeElementRef.current = el;
      try {
        el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
      } catch {
        el.scrollIntoView();
      }
    }

    const rafId = window.requestAnimationFrame(updateTargetRect);
    const settleTimer = setTimeout(updateTargetRect, 340);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
    };
  }, [isOpen, currentStep, activeRouteKey, routeKey, updateTargetRect]);

  // Track window resize, scroll, and element resize
  useEffect(() => {
    if (!isOpen) return;

    const handleReposition = () => updateTargetRect();
    window.addEventListener("resize", handleReposition, { passive: true });
    window.addEventListener("scroll", handleReposition, { passive: true, capture: true });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && activeElementRef.current) {
      observer = new ResizeObserver(handleReposition);
      observer.observe(activeElementRef.current);
      if (tooltipRef.current) {
        observer.observe(tooltipRef.current);
      }
    }

    return () => {
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, { capture: true });
      observer?.disconnect();
    };
  }, [isOpen, stepIndex, updateTargetRect]);

  // Measure tooltip card dimensions for collision detection
  useEffect(() => {
    if (!isOpen || !tooltipRef.current) return;
    const rect = tooltipRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setTooltipSize({ width: rect.width, height: rect.height });
    }
  }, [isOpen, stepIndex, activeLanguage]);

  const handleNext = useCallback(() => {
    if (stepIndex < visibleSteps.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      closeTour();
    }
  }, [stepIndex, visibleSteps.length, closeTour]);

  const handleBack = useCallback(() => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  }, [stepIndex]);

  // Keyboard support: Escape to dismiss, ArrowRight / Enter to advance
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeTour();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        // Do not hijack Enter if user is interacting with the language toggle itself
        if (currentStep?.allowTargetClick && document.activeElement && activeElementRef.current?.contains(document.activeElement)) {
          return;
        }
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleBack();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentStep, closeTour, handleNext, handleBack]);

  if (!isMounted || !isOpen || activeRouteKey !== routeKey || !currentStep || !targetRect) {
    return null;
  }

  const vw = typeof window !== "undefined" ? window.innerWidth : 375;
  const vh = typeof window !== "undefined" ? window.innerHeight : 812;
  const cardWidth = Math.min(TOOLTIP_MAX_WIDTH, vw - VIEWPORT_MARGIN * 2);
  const cardHeight = tooltipSize.height || 170;
  const gap = 12;

  // Compute collision-safe tooltip position
  const spaceBelow = vh - (targetRect.top + targetRect.height);
  const spaceAbove = targetRect.top;
  const preferred = currentStep.placement || "auto";

  let top: number;

  const canFitBelow = spaceBelow >= cardHeight + gap + VIEWPORT_MARGIN;
  const canFitAbove = spaceAbove >= cardHeight + gap + VIEWPORT_MARGIN;

  if (preferred === "top" && canFitAbove) {
    top = targetRect.top - cardHeight - gap;
  } else if (preferred === "bottom" && canFitBelow) {
    top = targetRect.top + targetRect.height + gap;
  } else if (canFitBelow) {
    top = targetRect.top + targetRect.height + gap;
  } else if (canFitAbove) {
    top = targetRect.top - cardHeight - gap;
  } else {
    // Fallback: place in whichever vertical half has more space, clamped safely
    top =
      spaceBelow >= spaceAbove
        ? Math.min(vh - cardHeight - VIEWPORT_MARGIN, targetRect.top + targetRect.height + gap)
        : Math.max(VIEWPORT_MARGIN, targetRect.top - cardHeight - gap);
  }

  // Center horizontally relative to spotlighted target, then clamp within viewport
  const idealLeft = targetRect.left + targetRect.width / 2 - cardWidth / 2;
  const left = Math.max(VIEWPORT_MARGIN, Math.min(vw - cardWidth - VIEWPORT_MARGIN, idealLeft));
  top = Math.max(VIEWPORT_MARGIN, Math.min(vh - cardHeight - VIEWPORT_MARGIN, top));

  const isLastStep = stepIndex === visibleSteps.length - 1;
  const titleText = currentStep.title[activeLanguage] || currentStep.title.en;
  const descText = currentStep.description[activeLanguage] || currentStep.description.en;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] select-none"
      role="dialog"
      aria-modal="true"
      aria-label={titleText}
    >
      {/* Click blockers: prevent accidental background clicks (allow target clicks when allowTargetClick is true) */}
      {currentStep.allowTargetClick ? (
        <>
          <div
            className="fixed left-0 right-0 top-0 bg-transparent"
            style={{ height: Math.max(0, targetRect.top) }}
            onClick={(e) => e.stopPropagation()}
          />
          <div
            className="fixed left-0 right-0 bottom-0 bg-transparent"
            style={{ top: targetRect.top + targetRect.height }}
            onClick={(e) => e.stopPropagation()}
          />
          <div
            className="fixed left-0 bg-transparent"
            style={{
              top: targetRect.top,
              height: targetRect.height,
              width: Math.max(0, targetRect.left),
            }}
            onClick={(e) => e.stopPropagation()}
          />
          <div
            className="fixed right-0 bg-transparent"
            style={{
              top: targetRect.top,
              height: targetRect.height,
              left: targetRect.left + targetRect.width,
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </>
      ) : (
        <div
          className="fixed inset-0 bg-transparent"
          onClick={(e) => e.stopPropagation()}
        />
      )}

      {/* Full-Screen Dimmed Backdrop with SVG Mask Cutout */}
      <svg
        className="fixed inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <mask id="vernacular-coach-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <rect
              x={targetRect.left}
              y={targetRect.top}
              width={targetRect.width}
              height={targetRect.height}
              rx={CUTOUT_RADIUS}
              ry={CUTOUT_RADIUS}
              fill="black"
              style={{ transition: "all 260ms cubic-bezier(0.22, 1, 0.36, 1)" }}
            />
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(0, 0, 0, 0.58)"
          mask="url(#vernacular-coach-mask)"
        />
      </svg>

      {/* Crisp White Border & Subtle Glow around Spotlighted Element */}
      <div
        className="fixed pointer-events-none rounded-[12px] border border-white/85 shadow-[0_0_24px_rgba(255,255,255,0.28)]"
        style={{
          top: targetRect.top,
          left: targetRect.left,
          width: targetRect.width,
          height: targetRect.height,
          transition: "all 260ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />

      {/* Dark Tooltip Card */}
      <div
        ref={tooltipRef}
        className="fixed z-[210] bg-[#18181B] border border-white/10 rounded-xl shadow-2xl p-4 text-left"
        style={{
          top,
          left,
          width: cardWidth,
          maxWidth: TOOLTIP_MAX_WIDTH,
          transition: "top 240ms cubic-bezier(0.22, 1, 0.36, 1), left 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <h3 className="text-sm font-semibold text-white leading-snug mb-1.5">
          {titleText}
        </h3>
        <p className="text-xs text-zinc-400 leading-relaxed mb-4">
          {descText}
        </p>

        {/* Footer Controls */}
        <div className="flex items-center justify-between gap-2 pt-1">
          {/* Left: Step Indicator Dots */}
          <div className="flex items-center gap-1.5" aria-label={`Step ${stepIndex + 1} of ${visibleSteps.length}`}>
            {visibleSteps.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === stepIndex ? "w-3.5 bg-white" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>

          {/* Right: Skip, Back (step 2+), and Primary White Action */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={closeTour}
              className="text-xs font-medium text-zinc-400 hover:text-white transition px-1.5 py-1 cursor-pointer"
            >
              {labels.skip}
            </button>

            {stepIndex > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="text-xs font-medium text-zinc-300 hover:text-white transition px-1.5 py-1 cursor-pointer"
              >
                {labels.back}
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="bg-white hover:bg-zinc-100 active:scale-95 text-zinc-950 font-semibold text-xs px-3.5 py-1.5 rounded-md transition shadow-sm cursor-pointer"
            >
              {isLastStep ? labels.done : labels.next}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
