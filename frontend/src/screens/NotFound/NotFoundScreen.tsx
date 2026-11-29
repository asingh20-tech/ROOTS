import { Link } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle";

// Any URL React Router doesn't know. Django serves this page with HTTP 404
// (roots/urls.py), so crawlers and monitors see the right status too.
export const NotFoundScreen = (): JSX.Element => {
  usePageTitle("Page Not Found — Roots");

  return (
    <main className="flex min-h-screen min-h-[100dvh] w-full flex-col items-center justify-center bg-roots-canvas px-4 py-12 text-center font-body text-roots-ink">
      <img
        className="h-24 w-28 object-cover sm:h-32 sm:w-36"
        src="/img/roots-tree-emblem-1.png"
        alt=""
      />
      <p className="mt-6 font-display text-[72px] leading-none tracking-[6px] text-roots-forest sm:text-[96px]">
        404
      </p>
      <h1 className="mt-4 font-display text-[28px] leading-tight text-roots-ink sm:text-[36px]">
        This Branch Doesn&apos;t Exist
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-roots-muted sm:text-base">
        The page you are looking for may have been moved, removed, or never existed.
      </p>
      <Link className="roots-btn roots-btn-primary mt-8 h-12 px-6 text-[16px]" to="/">
        Return Home
      </Link>
    </main>
  );
};
