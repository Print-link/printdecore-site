/**
 * PressHeadline
 *
 * The page's one orchestrated moment: the headline arrives as three
 * mis-registered process plates (cyan, magenta, yellow) that slide into
 * register, then the black plate prints over them. It is what a press
 * operator watches happen on every job.
 */

import { motion, useReducedMotion } from "framer-motion";

interface PressHeadlineProps {
  lines: string[];
  className?: string;
}

const PLATES = [
  { color: "#009FE3", x: -14, y: -8 },
  { color: "#E6007E", x: 16, y: 6 },
  { color: "#FBBD23", x: -6, y: 14 },
];

const EASE = [0.2, 0.8, 0.2, 1] as const;

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </>
  );
}

export function PressHeadline({ lines, className = "" }: PressHeadlineProps) {
  const reduce = useReducedMotion();
  const text = lines.join(" ");

  if (reduce) {
    return (
      <h1 className={`type-display text-ink ${className}`}>
        <Lines lines={lines} />
      </h1>
    );
  }

  return (
    <h1 className={`type-display relative ${className}`}>
      <span className="sr-only">{text}</span>
      {PLATES.map((plate, i) => (
        <motion.span
          key={plate.color}
          aria-hidden
          className="pointer-events-none absolute inset-0 select-none"
          style={{ color: plate.color, mixBlendMode: "multiply" }}
          initial={{ x: plate.x, y: plate.y, opacity: 1 }}
          animate={{ x: 0, y: 0, opacity: 0 }}
          transition={{
            x: { duration: 1.1, ease: EASE, delay: 0.2 + i * 0.06 },
            y: { duration: 1.1, ease: EASE, delay: 0.2 + i * 0.06 },
            opacity: { duration: 0.4, delay: 1.35 },
          }}
        >
          <Lines lines={lines} />
        </motion.span>
      ))}
      <motion.span
        aria-hidden
        className="relative block text-ink"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 1.05 }}
      >
        <Lines lines={lines} />
      </motion.span>
    </h1>
  );
}
