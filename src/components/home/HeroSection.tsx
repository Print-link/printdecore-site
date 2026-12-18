/**
 * Hero
 *
 * Desktop (1280px and up, where the wall sits beside the words) gets the
 * tilted video wall; phones and tablets get one full-bleed background reel.
 */

import { useEffect, useState } from "react";
import { HeroVideo, type HeroSectionProps } from "./HeroVideo";
import { HeroWall } from "./HeroWall";

const DESKTOP = "(min-width: 1280px)";

function useDesktop() {
  const [on, setOn] = useState(() => typeof window !== "undefined" && window.matchMedia(DESKTOP).matches);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const change = () => setOn(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  return on;
}

export function HeroSection(props: HeroSectionProps) {
  return useDesktop() ? <HeroWall {...props} /> : <HeroVideo {...props} />;
}
