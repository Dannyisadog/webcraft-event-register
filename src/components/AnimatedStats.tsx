"use client";

import { useEffect, useState } from "react";
import { stats } from "@/data/siteData";

export default function AnimatedStats() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    let frame = 0;
    const totalFrames = 45;

    const timer = window.setInterval(() => {
      frame += 1;
      setCounts(
        stats.map((item) =>
          Math.min(item.value, Math.round((item.value * frame) / totalFrames)),
        ),
      );

      if (frame >= totalFrames) {
        window.clearInterval(timer);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      {stats.map((item, index) => (
        <div key={item.label} className="rounded-xl bg-white/10 p-3">
          <p className="font-heading text-2xl font-semibold">
            {counts[index].toLocaleString()}
          </p>
          <p className="text-xs text-white/80">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
