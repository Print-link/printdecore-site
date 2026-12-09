/**
 * ControlStrip
 *
 * The colour bar printed along the edge of a press sheet, used here as the
 * divider between the hero and the rest of the page.
 */

const INKS = ["#009FE3", "#E6007E", "#FBBD23", "#141A26"];
const TINTS = [1, 0.75, 0.5, 0.25];

export function ControlStrip({ className = "" }: { className?: string }) {
  const cells: { color: string; opacity: number }[] = [];
  for (let r = 0; r < 4; r++) {
    for (const ink of INKS) {
      for (const t of TINTS) cells.push({ color: ink, opacity: t });
    }
  }

  return (
    <div
      aria-hidden
      className={`flex h-3 w-full overflow-hidden ${className}`}
    >
      {cells.map((c, i) => (
        <span
          key={i}
          className="h-full flex-1"
          style={{ backgroundColor: c.color, opacity: c.opacity }}
        />
      ))}
    </div>
  );
}
