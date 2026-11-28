import { Eye, GitBranch } from "lucide-react";
import { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { GenerativeTree } from "../../../../components/ui/generative-tree";

type LandingHeroSectionProps = {
  onCreateTree: (event: MouseEvent<HTMLButtonElement>) => void;
};

// Each tree fills its own box and stays centred in it, so the box decides
// where the tree sits. Boxes hug the outer edges and are never wider than a
// tree of their height needs (~0.9x), so a wider screen or browser zoom
// moves nothing toward the centre. Below lg they form a band under the
// buttons; from lg they sit in the gutters beside the 640px text column, so
// the interactive trees never sit over the text or buttons.
const treeBoxClass =
  "absolute bottom-0 h-44 w-[min(50%,158px)] sm:h-56 sm:w-[min(50%,202px)] lg:h-full lg:w-[min(calc((100%-640px)/2),560px)]";

export const LandingHeroSection = ({ onCreateTree }: LandingHeroSectionProps): JSX.Element => (
  <section
    aria-labelledby="landing-heading"
    className="relative isolate flex items-center justify-center overflow-hidden px-6 pb-[200px] pt-14 sm:px-10 sm:pb-[256px] sm:pt-20 lg:min-h-[clamp(520px,72vh,680px)] lg:py-20"
  >
    <div aria-hidden="true" className={`${treeBoxClass} left-0`}>
      <GenerativeTree speed={0.8} particleAmount={0.45} />
    </div>
    <div aria-hidden="true" className={`${treeBoxClass} right-0`}>
      <GenerativeTree speed={0.95} particleAmount={0.45} />
    </div>

    <div className="relative z-10 flex w-full max-w-[640px] flex-col items-center text-center">
      <span
        aria-hidden="true"
        className="roots-enter mb-7 h-px w-12 bg-roots-gold/70"
        style={{ animationDelay: "0ms" }}
      />
      <h2
        id="landing-heading"
        className="roots-enter text-balance font-display text-[36px] leading-[1.12] tracking-[-0.01em] text-roots-ink sm:text-[48px] lg:text-[56px]"
        style={{ animationDelay: "40ms" }}
      >
        Every Family Has a Story. Let Yours Grow.
      </h2>
      <p
        className="roots-enter mt-6 max-w-[580px] text-pretty text-[16px] leading-[1.7] text-roots-muted sm:text-[17px]"
        style={{ animationDelay: "90ms" }}
      >
        Roots brings generations together in one shared space. Build your family
        tree, explore meaningful connections, preserve precious memories, and
        collaborate with the people who make your family unique.
      </p>
      <div
        className="roots-enter mt-10 flex w-full max-w-[360px] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4"
        style={{ animationDelay: "140ms" }}
      >
        <button
          type="button"
          onClick={onCreateTree}
          aria-haspopup="dialog"
          className="roots-btn roots-btn-primary h-[52px] gap-2.5 px-8 text-[17px] sm:min-w-[200px]"
        >
          <GitBranch size={18} strokeWidth={1.7} aria-hidden="true" />
          Create Tree
        </button>
        <Link
          to="/my-trees"
          className="roots-btn roots-btn-secondary h-[52px] gap-2.5 px-8 text-[17px] sm:min-w-[200px]"
        >
          <Eye size={18} strokeWidth={1.7} aria-hidden="true" />
          View Tree
        </Link>
      </div>
    </div>
  </section>
);
