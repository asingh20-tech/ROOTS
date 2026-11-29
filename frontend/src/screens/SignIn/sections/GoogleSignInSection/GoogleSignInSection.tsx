import { useEffect, useRef, useState } from "react";
import { BACKEND_ORIGIN } from "../../../../services/api";
import {
  GOOGLE_LOGIN_SUCCESS,
  GOOGLE_LOGIN_URL,
  fetchCurrentUser,
} from "../../../../services/auth";

const familyNodes = [
  {
    label: "Family",
    className:
      "left-[210px] flex flex-col w-[126px] h-[50px] items-center justify-center gap-1.5 absolute top-0",
  },
  {
    label: "Family",
    className:
      "left-0 flex flex-col w-[126px] h-[50px] items-center justify-center gap-1.5 absolute top-0",
  },
];

const authenticationProviders = [
  {
    name: "Continue with Google",
    href: GOOGLE_LOGIN_URL,
    logo: "/img/provider-logo-2.svg",
    className: "bg-roots-forest border-roots-forest text-[color:var(--on-accent,rgb(var(--roots-paper)))]",
  },
];

const POPUP_WIDTH = 500;
const POPUP_HEIGHT = 650;
// How often to ask Django whether the popup has finished signing in, and for
// how long before giving up.
export const SESSION_POLL_MS = 1500;
const SESSION_POLL_TIMEOUT_MS = 5 * 60 * 1000;

// Opens Django's Google OAuth login centred over the current window.
const openCenteredPopup = (url: string): Window | null => {
  const left = Math.round(
    window.screenX + (window.outerWidth - POPUP_WIDTH) / 2,
  );
  const top = Math.round(
    window.screenY + (window.outerHeight - POPUP_HEIGHT) / 2,
  );
  return window.open(
    url,
    "GoogleLogin",
    `width=${POPUP_WIDTH},height=${POPUP_HEIGHT},left=${left},top=${top}`,
  );
};

type SignInStatus = "idle" | "waiting" | "verifying" | "error";

type GoogleSignInSectionProps = {
  // Called once Django has a session for this browser. Re-reads /api/me/ and
  // navigates on; resolves to false when the session could not be verified.
  onSignedIn: () => Promise<boolean>;
};

// Two ways to learn the popup finished, because Django's SecurityMiddleware
// sends Cross-Origin-Opener-Policy: same-origin. The popup (:8000) and this
// page (:5173) are different origins, so the browser severs window.opener and
// popup-complete's postMessage usually never arrives (popup.closed also reads
// true immediately). So we:
//   1. accept GOOGLE_LOGIN_SUCCESS from BACKEND_ORIGIN when it does arrive;
//   2. poll GET /api/me/ and re-check on window focus. The session cookie is
//      host-scoped, so it is visible here as soon as Google's callback lands.
export const GoogleSignInSection = ({
  onSignedIn,
}: GoogleSignInSectionProps): JSX.Element => {
  const [status, setStatus] = useState<SignInStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const popupRef = useRef<Window | null>(null);
  const cleanupRef = useRef<() => void>(() => undefined);

  useEffect(() => () => cleanupRef.current(), []);

  const startGoogleSignIn = (url: string) => {
    // A second click while waiting focuses the popup that's already open.
    if (status === "waiting" && popupRef.current && !popupRef.current.closed) {
      popupRef.current.focus();
      return;
    }
    cleanupRef.current();

    const popup = openCenteredPopup(url);
    if (!popup) {
      setStatus("error");
      setErrorMessage("Please allow pop-ups for Roots to sign in with Google.");
      return;
    }
    popupRef.current = popup;
    setStatus("waiting");
    setErrorMessage("");

    let finished = false;
    let checking = false;

    const finish = async () => {
      if (finished) return;
      finished = true;
      cleanup();
      setStatus("verifying");
      const verified = await onSignedIn();
      if (!verified) {
        setStatus("error");
        setErrorMessage("We couldn't verify your sign-in. Please try again.");
      }
    };

    const checkSession = async () => {
      if (finished || checking) return;
      checking = true;
      try {
        if (await fetchCurrentUser()) await finish();
      } catch {
        // Server briefly unreachable: keep waiting.
      } finally {
        checking = false;
      }
    };

    const handleMessage = (event: MessageEvent) => {
      // Only trust Django's popup-complete page, from the popup we opened.
      if (event.origin !== BACKEND_ORIGIN) return;
      if (event.source !== popup) return;
      if (event.data?.type !== GOOGLE_LOGIN_SUCCESS) return;
      void finish();
    };

    const handleFocus = () => void checkSession();
    const poll = window.setInterval(() => void checkSession(), SESSION_POLL_MS);
    const timeout = window.setTimeout(() => {
      cleanup();
      setStatus((current) => (current === "waiting" ? "idle" : current));
    }, SESSION_POLL_TIMEOUT_MS);

    const cleanup = () => {
      window.removeEventListener("message", handleMessage);
      window.removeEventListener("focus", handleFocus);
      window.clearInterval(poll);
      window.clearTimeout(timeout);
      popupRef.current = null;
      cleanupRef.current = () => undefined;
    };
    cleanupRef.current = cleanup;
    window.addEventListener("message", handleMessage);
    window.addEventListener("focus", handleFocus);
  };

  return (
    <section className="flex w-full flex-col max-lg:flex-1 lg:min-h-[764px] lg:flex-row lg:items-start">
      <aside className="hidden w-[480px] min-h-[764px] shrink-0 flex-col items-start gap-8 pt-[58px] pb-12 px-12 relative self-stretch bg-roots-surface border-r [border-right-style:solid] border-roots-line lg:flex">
        <header className="flex flex-col items-start gap-5 relative self-stretch w-full flex-[0_0_auto]">
          <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#6f6550] text-[11px] tracking-[2.00px] leading-[normal] whitespace-nowrap">
            CONNECTED BY FAMILY
          </div>
          <h1 className="relative self-stretch [font-family:'Lora',Helvetica] font-normal text-roots-ink text-4xl tracking-[0] leading-[46.8px]">
            Every story begins
            <br />
            with a root.
          </h1>
          <p className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#6f6550] text-[15px] tracking-[0] leading-[25.5px]">
            A place to trace your connections, bring generations together, and
            begin your family tree.
          </p>
        </header>
        <div
          aria-hidden="true"
          className="relative self-stretch w-full h-px bg-roots-line"
        />
        <div className="flex flex-col items-center gap-[22px] relative self-stretch w-full flex-[0_0_auto]">
          <div
            className="relative w-[336px] h-[218px]"
            aria-label="Family tree illustration"
          >
            <div className="flex flex-col w-[126px] h-[78px] items-center justify-center gap-1.5 absolute top-[137px] left-[105px] bg-[color:var(--hover,rgb(var(--roots-paper)))] rounded-lg overflow-hidden border border-solid border-roots-forest">
              <div className="[font-family:'Lora',Helvetica] text-roots-ink text-xl relative w-fit font-normal tracking-[0] leading-[normal]">
                You
              </div>
              <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#6f6550] text-[10px] tracking-[1.50px] leading-[normal] whitespace-nowrap">
                THE ROOT
              </div>
            </div>
            {familyNodes.map((node) => (
              <div
                key={`${node.label}-${node.className}`}
                className={`${node.className} bg-[color:var(--hover,rgb(var(--roots-paper)))] rounded-lg overflow-hidden border border-solid border-roots-line`}
              >
                <div className="[font-family:'Lora',Helvetica] font-normal text-roots-ink text-base tracking-[0] leading-[normal]">
                  {node.label}
                </div>
              </div>
            ))}

            <div
              aria-hidden="true"
              className="absolute top-[46px] left-[62px] w-[212px] h-[91px] bg-[color:var(--tree-connector,rgb(var(--roots-line)))] [mask-image:url('/img/branches-1.svg')] [-webkit-mask-image:url('/img/branches-1.svg')]"
            />
          </div>
          <p className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#6f6550] text-xs text-center tracking-[0.30px] leading-[normal]">
            One connection at a time.
          </p>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-5 py-5 sm:p-6 lg:min-h-[764px] xl:p-20">
        <div className="flex w-full max-w-[440px] flex-col items-start gap-4 [@media(min-height:720px)]:gap-8 lg:gap-8">
          <header className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto] [@media(min-height:720px)]:gap-4 lg:gap-4">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-roots-forest text-[11px] tracking-[2.00px] leading-[normal] whitespace-nowrap">
              SIGN IN / SIGN UP
            </div>
            <h2 className="relative self-stretch [font-family:'Lora',Helvetica] font-normal text-roots-ink text-3xl tracking-[0] lg:text-4xl lg:leading-[45px]">
              Welcome to Roots
            </h2>
            <p className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#6f6550] text-[15px] tracking-[0] leading-[25.5px]">
              Begin your family tree or pick up where you left off. Choose an
              option below to continue.
            </p>
          </header>
          <div className="w-full">
            <nav
              aria-label="Authentication providers"
              className="flex w-full flex-col gap-3.5"
            >
              {authenticationProviders.map((provider) => (
                <button
                  key={provider.name}
                  type="button"
                  className={`relative flex min-h-[58px] w-full items-center justify-center gap-3 rounded-md border border-solid px-4 py-3 focus-visible:ring-2 focus-visible:ring-roots-forest focus-visible:ring-offset-2 focus-visible:ring-offset-roots-canvas lg:h-[58px] lg:p-0 ${provider.className}`}
                  onClick={() => startGoogleSignIn(provider.href)}
                  disabled={status === "verifying"}
                  aria-label={provider.name}
                >
                  <span
                    aria-hidden="true"
                    className="h-[22px] w-[22px] shrink-0 bg-current lg:absolute lg:left-5 lg:top-[18px]"
                    style={{ maskImage: `url(${provider.logo})`, WebkitMaskImage: `url(${provider.logo})` }}
                  />
                  <span className="[font-family:'Inter',Helvetica] font-medium text-[15px] tracking-[0.20px] leading-[normal]">
                    {provider.name}
                  </span>
                </button>
              ))}
            </nav>
            <p
              role={status === "error" ? "alert" : "status"}
              className={`mt-3 [font-family:'Inter',Helvetica] text-[13px] leading-[20px] max-lg:empty:mt-0 lg:mt-8 lg:min-h-[20px] ${
                status === "error" ? "text-roots-error" : "text-[#6f6550]"
              }`}
            >
              {status === "waiting" && "Finish signing in with Google in the pop-up window."}
              {status === "verifying" && "Signing you in…"}
              {status === "error" && errorMessage}
            </p>
          </div>
          <div className="gap-4 self-stretch w-full flex flex-col items-start relative flex-[0_0_auto] [@media(min-height:720px)]:gap-5 lg:gap-5">
            <p className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#6f6550] text-[13px] tracking-[0] leading-[22.1px]">
              New here? These options create your account. Already have an
              account? Use the same provider to sign in.
            </p>
            <div className="flex items-center gap-[9px] relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative w-[15px] h-[15px] shrink-0" aria-hidden="true">
                <img
                  className="absolute w-[92.50%] h-[96.67%] top-[3.33%] left-[7.50%]"
                  alt=""
                  src="/img/vector-7.svg"
                />
              </div>
              <p className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-roots-forest text-xs tracking-[0] leading-[normal]">
                No separate Roots password to remember.
              </p>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="relative self-stretch w-full h-px bg-roots-line"
          />
        </div>
      </div>
    </section>
  );
};
