import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BellRing, ChevronDown, Store } from "lucide-react";
import { WaitlistModal } from "./WaitlistModal";

interface RegisterDropdownProps {
  countryLocale: string;
  /** Open the menu above the button (used at the bottom of the mobile sheet) */
  placement?: "down" | "up";
  /** Stretch the button to the container width */
  block?: boolean;
}

/**
 * Register menu: one entry per audience, like Bolt's "Sign up" menu.
 */
export function RegisterDropdown({
  countryLocale,
  placement = "down",
  block = false,
}: RegisterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showWaitlist, setShowWaitlist] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  const options = [
    {
      id: "join-waitlist",
      Icon: BellRing,
      title: "Order prints",
      description: "Join the waitlist and get early access when we open in your city.",
      onSelect: () => {
        setIsOpen(false);
        setShowWaitlist(true);
      },
    },
    {
      id: "print-agent",
      Icon: Store,
      title: "Sell as a print shop",
      description: "List your shop, set your own prices and receive orders nearby.",
      onSelect: () => {
        setIsOpen(false);
        navigate(`/${countryLocale}/vendors`);
      },
    },
  ];

  return (
    <div className={`relative ${block ? "w-full" : ""}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`btn btn-ink !py-2.5 !px-5 ${block ? "w-full !py-4" : ""}`}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        Register
        <ChevronDown
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className={`absolute right-0 z-50 w-[min(22rem,calc(100vw-2.5rem))] rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(20,26,38,0.35)] ring-1 ring-stock-deep ${
            placement === "up" ? "bottom-full mb-3" : "top-full mt-3"
          }`}
        >
          {options.map(({ id, Icon, title, description, onSelect }) => (
            <button
              key={id}
              role="menuitem"
              onClick={onSelect}
              className="flex w-full items-start gap-4 rounded-xl p-4 text-left transition-colors hover:bg-stock"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary text-ink">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{title}</span>
                <span className="mt-0.5 block text-sm leading-snug text-ink-muted">
                  {description}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
      <WaitlistModal
        isOpen={showWaitlist}
        onClose={() => setShowWaitlist(false)}
        country={countryLocale.toUpperCase()}
      />
    </div>
  );
}
