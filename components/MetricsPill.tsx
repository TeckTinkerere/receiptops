"use client";

import { useEffect, useState } from "react";

export function MetricsPill({ label, value, suffix = "" }: { label: string; value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value === 0) {
      setDisplay(0);
      return;
    }

    let frame = 0;
    const totalFrames = 24;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 24);

    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <div className="rounded-lg border border-borderWarm bg-white px-4 py-3 shadow-sm">
      <div className="font-mono text-2xl font-semibold text-ink">
        {display}
        {suffix}
      </div>
      <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{label}</div>
    </div>
  );
}
