import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";

import { ThemeToggle } from "../ui/theme-toggle";

type AppHeaderProps = {
  // Highlights "My Trees" on the dashboard and inside a tree.
  current?: "my-trees";
};

const navLinkClass =
  "inline-flex flex-col items-start justify-center relative self-stretch flex-[0_0_auto] border-b-[3px] [border-bottom-style:solid] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-roots-forest";
// Same tokens as the landing and sign-in headers (tailwind.config.js roots-*),
// so light and dark mode match across every page.
const navTextClass = "relative w-fit font-body font-semibold text-sm leading-[normal]";

// App header for signed-in screens (My Trees, tree workspace, invitations).
export const AppHeader = ({ current }: AppHeaderProps): JSX.Element => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const initials =
    `${user?.first_name?.charAt(0) ?? ""}${user?.last_name?.charAt(0) ?? ""}`.toUpperCase() ||
    user?.email?.charAt(0).toUpperCase() ||
    "?";

  const handleSignOut = async () => {
    setIsAccountMenuOpen(false);
    // Leave the protected page first: once the session is cleared the route
    // guard would unmount this header and send the user to /sign-in instead.
    navigate("/", { replace: true });
    await signOut();
  };
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const accountButtonRef = useRef<HTMLButtonElement>(null);
  const signOutItemRef = useRef<HTMLButtonElement>(null);

  // Keyboard users land on the menu's only item; Escape returns them to the button.
  useEffect(() => {
    if (isAccountMenuOpen) signOutItemRef.current?.focus();
  }, [isAccountMenuOpen]);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent): void => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setIsAccountMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape" && accountMenuRef.current?.contains(document.activeElement)) {
        accountButtonRef.current?.focus();
      }
      if (event.key === "Escape") {
        setIsAccountMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleDocumentClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="flex h-[76px] items-center gap-5 px-4 py-0 relative self-stretch w-full bg-roots-surface border-b-2 [border-bottom-style:solid] border-roots-line sm:px-9 lg:gap-[60px]">
      <Link
        className="inline-flex items-center gap-[9px] relative flex-[0_0_auto] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-roots-forest"
        to="/"
        aria-label="Roots home"
      >
        <img
          className="relative w-[46px] h-[37px] sm:w-[57px] sm:h-[46px]"
          alt=""
          src="/img/tree-logo-2.png"
        />
        <span className="relative hidden w-fit font-display font-normal text-roots-forest text-[32px] tracking-[-0.32px] leading-[normal] sm:inline">
          Roots
        </span>
      </Link>
      <nav
        className="flex items-center gap-6 relative flex-1 self-stretch grow sm:gap-8"
        aria-label="Primary navigation"
      >
        <Link className={`${navLinkClass} border-transparent`} to="/">
          <span className={`${navTextClass} text-roots-muted hover:text-roots-forest`}>
            Home
          </span>
        </Link>
        <Link
          className={`${navLinkClass} ${current === "my-trees" ? "border-roots-forest" : "border-transparent"}`}
          to="/my-trees"
          aria-current={current === "my-trees" ? "page" : undefined}
        >
          <span
            className={`${navTextClass} ${
              current === "my-trees" ? "text-roots-forest" : "text-roots-muted hover:text-roots-forest"
            }`}
          >
            My Trees
          </span>
        </Link>
      </nav>
      <div
        className={`inline-flex items-center relative flex-[0_0_auto] ${current ? "gap-2 sm:gap-[22px]" : "gap-[22px]"}`}
        ref={accountMenuRef}
      >
        {current === "my-trees" && <ThemeToggle />}
        <div className="inline-flex items-center gap-2.5 relative flex-[0_0_auto]">
          <button
            ref={accountButtonRef}
            className="roots-btn h-11 gap-2.5 relative flex-[0_0_auto] cursor-pointer border border-roots-faint bg-roots-paper px-2 hover:border-roots-forest/60 sm:px-3"
            type="button"
            aria-label={`My Account${user?.email ? ` (${user.email})` : ""}`}
            aria-haspopup="menu"
            aria-expanded={isAccountMenuOpen}
            aria-controls="account-menu"
            onClick={() => setIsAccountMenuOpen((isOpen) => !isOpen)}
          >
            <span
              className="flex w-[34px] h-[34px] items-center justify-center relative bg-roots-surface rounded-[100px] overflow-hidden"
              aria-hidden="true"
            >
              <span className="relative w-fit font-body font-semibold text-roots-forest text-xs tracking-[0] leading-[normal]">
                {initials}
              </span>
            </span>
            <span className="relative hidden w-fit font-body font-normal text-roots-ink text-[13px] tracking-[0] leading-[normal] sm:inline">
              My Account
            </span>
            <span className="relative w-3.5 h-3.5" aria-hidden="true">
              <img
                className="absolute w-[80.71%] h-[68.21%] top-[31.79%] left-[19.29%]"
                alt=""
                src="/img/vector-36.svg"
              />
            </span>
          </button>
          {isAccountMenuOpen && (
            <div
              id="account-menu"
              className="absolute right-0 top-[50px] z-10 min-w-[150px] rounded-md border border-roots-line bg-roots-paper py-1 shadow-md"
              role="menu"
              aria-label="My Account"
            >
              <button
                ref={signOutItemRef}
                className="block w-full cursor-pointer px-4 py-2 text-left font-body text-[13px] text-roots-ink hover:bg-roots-surface focus-visible:bg-roots-surface focus-visible:outline-none"
                type="button"
                role="menuitem"
                onClick={() => void handleSignOut()}
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
