"use client";

import { useEffect, useState } from "react";

const OFFICE_TIME_ZONE = "Asia/Karachi";

const timeIn = (timeZone?: string) =>
  new Date()
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone })
    .toLowerCase();

/** The visitor's time and ours, from the browser's own clock. Empty until mounted. */
export default function LocalTimes() {
  const [times, setTimes] = useState<{ visitor: string; office: string } | null>(null);

  useEffect(() => {
    const tick = () => setTimes({ visitor: timeIn(), office: timeIn(OFFICE_TIME_ZONE) });
    tick();
    const timer = setInterval(tick, 10_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="mt-4 min-h-[3.3em] max-w-[30em] text-[16px] leading-[1.65] text-[#b8c6c5] tabular-nums">
      {times &&
        (times.visitor === times.office
          ? `It’s ${times.office} for both of us. We’re in Hyderabad, Pakistan.`
          : `It’s ${times.visitor} for you and ${times.office} for us in Hyderabad, Pakistan. We’ll agree a call time that works for both.`)}
    </p>
  );
}
