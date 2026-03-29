import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { WaitlistModal } from "./WaitlistModal";

interface RegisterDropdownProps {
  countryLocale: string;
}

/**
 * Register Dropdown Component
 * Similar to Bolt's Register dropdown with options for different user types
 */
export function RegisterDropdown({ countryLocale }: RegisterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showWaitlist, setShowWaitlist] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleOptionClick = (path: string) => {
    if (path === "/waitlist") {
      setIsOpen(false);
      setShowWaitlist(true);
      return;
    } else if (path === "/") {
      setIsOpen(false);
    }
    navigate(`/${countryLocale}${path}`);
  };

  const registerOptions = [
    {
      id: "print-agent",
      icon: "person",
      title: "Become a Print Agent",
      description:
        "Join our network and earn money by connecting customers with print services",
      path: "/vendors",
    },
    // {
    // 	id: "courier",
    // 	icon: "local_shipping",
    // 	title: "Become a Courier",
    // 	description:
    // 		"Deliver prints and packages. Flexible hours, competitive pay",
    // 	path: "/vendors?register=courier",
    // },
    {
      id: "join-waitlist",
      icon: "notification_add",
      title: "Join Waitlist",
      description:
        "Be the first to know when we launch. Sign up for early access",
      path: "/waitlist",
    },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center bg-gray-900 dark:bg-gray-800 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800 dark:hover:bg-gray-700 active:scale-95"
        aria-label="Register"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Register
        <span
          className="material-symbols-outlined text-[16px] ml-2 transition-transform"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          expand_more
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#181611] border border-gray-200 dark:border-gray-700 z-50 overflow-hidden">
          <div className="p-2">
            {registerOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleOptionClick(option.path)}
                className="w-full flex items-start gap-4 px-4 py-4 rounded-lg text-left transition-all hover:bg-gray-50 dark:hover:bg-[#2a2418] group"
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors">
                    <span className="material-symbols-outlined text-primary text-2xl">
                      {option.icon}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                    {option.title}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {option.description}
                  </div>
                </div>
                <div className="flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-gray-400 text-[20px]">
                    arrow_forward
                  </span>
                </div>
              </button>
            ))}
          </div>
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
