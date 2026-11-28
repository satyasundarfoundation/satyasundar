
"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export default function CountUp({
  value,
  duration = 1800,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: CountUpProps) {
  const elementRef = useRef<HTMLSpanElement>(null);

  const [count, setCount] = useState(value);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      duration <= 0 ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    let animationFrame: number;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;

      const progress = Math.min(elapsed / duration, 1);

      // Start quickly and gradually slow down.
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(
        progress === 1 ? value : value * easedProgress
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        setCount(0);

        animationFrame = requestAnimationFrame(animate);

        // Run the animation only once.
        observer.disconnect();
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value, duration]);

  const formatNumber = (number: number) =>
    number.toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  return (
    <span
      ref={elementRef}
      className={`tabular-nums ${className}`}
    >
      <span className="sr-only">
        {prefix}
        {formatNumber(value)}
        {suffix}
      </span>

      <span aria-hidden="true">
        {prefix}
        {formatNumber(count)}
        {suffix}
      </span>
    </span>
  );
}
