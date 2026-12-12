"use client";

import { useEffect } from "react";
import { initLenisWithGsap } from "@/animations/gsap";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const cleanup = initLenisWithGsap();
    return () => cleanup();
  }, []);

  return <>{children}</>;
}
