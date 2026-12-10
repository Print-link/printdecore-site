/**
 * Motion primitives shared by the site.
 *
 * Reveal: content rises a little and comes into focus as it enters view.
 * Words: a headline whose words rise out of a mask one after another.
 * Both play once and are skipped for reduced motion.
 */

import type { ElementType, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "p";
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    const Plain = as as ElementType;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}

interface WordsProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view */
  immediate?: boolean;
}

export function Words({
  text,
  as = "h2",
  className,
  delay = 0,
  immediate = false,
}: WordsProps) {
  const reduce = useReducedMotion();
  const Tag = as as ElementType;
  if (reduce) return <Tag className={className}>{text}</Tag>;

  const words = text.split(" ");
  const trigger = immediate
    ? { animate: "show" as const }
    : {
        whileInView: "show" as const,
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      };

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden
        className="inline"
        initial="hide"
        {...trigger}
        transition={{ staggerChildren: 0.07, delayChildren: delay }}
      >
        {words.map((w, i) => (
          <span key={`${w}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
              <motion.span
                className="inline-block"
                variants={{
                  hide: { y: "105%" },
                  show: { y: "0%", transition: { duration: 0.85, ease: EASE_OUT } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
