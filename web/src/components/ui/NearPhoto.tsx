"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** A decorative photo that is asked for only just before it scrolls into view. Browsers start "lazy" ones much earlier, and on a slow phone that holds up the first screen. */
export function NearPhoto({ src, width, height, className }: { src: string; width: number; height: number; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "350px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className={`${className} overflow-hidden`} style={{ aspectRatio: `${width} / ${height}` }}>
      {near && <Image src={src} alt="" width={width} height={height} unoptimized className="size-full" />}
    </span>
  );
}
