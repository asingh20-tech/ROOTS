// Landing page content below the hero (SRS 1.1-1.3, 3.1). Every feature
// listed here exists in the app today; keep it that way when editing copy.
import {
  Check,
  GitBranch,
  HeartHandshake,
  Images,
  KeyRound,
  LockKeyhole,
  Network,
  Search,
  ShieldCheck,
  TreeDeciduous,
  UserRound,
  UsersRound,
  ZoomIn,
  type LucideIcon,
} from "lucide-react";
import { MouseEvent, ReactNode } from "react";

const SectionHeading = ({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow: string;
  children: ReactNode;
}) => (
  <div className="mx-auto mb-10 flex max-w-[640px] flex-col items-center text-center sm:mb-12">
    <p className="roots-label text-roots-gold">{eyebrow}</p>
    <h2
      id={id}
      className="mt-3 text-balance font-display text-[30px] leading-[1.18] text-roots-ink sm:text-[38px]"
    >
      {children}
    </h2>
    <span aria-hidden="true" className="mt-5 h-px w-12 bg-roots-gold/60" />
  </div>
);

const sectionClass = "px-6 py-16 sm:px-10 sm:py-20 lg:py-24";
const containerClass = "mx-auto w-full max-w-[1160px]";
const cardClass = "rounded-lg border border-roots-line bg-roots-paper";
const iconBadgeClass =
  "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-roots-forest/10 text-roots-forest";

const features: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: TreeDeciduous,
    title: "Build Your Family Tree",
    text: "Create an interactive family tree that connects family members across multiple generations.",
  },
  {
    icon: Network,
    title: "Explore Family Connections",
    text: "Visualize parents, children, spouses, siblings, and adoptive relationships while representing diverse family structures.",
  },
  {
    icon: Images,
    title: "Preserve Family Memories",
    text: "Keep meaningful photographs, historical documents, and important family records connected to individual family member profiles.",
  },
  {
    icon: UsersRound,
    title: "Collaborate with Your Family",
    text: "Invite relatives through shareable invitation links and allow them to suggest additions, updates, relationships, and historical records.",
  },
  {
    icon: Search,
    title: "Find Family Members",
    text: "Quickly locate family members by searching their first or last names within any family tree you have access to.",
  },
  {
    icon: ZoomIn,
    title: "Explore Across Generations",
    text: "Navigate your family history through interactive zooming, panning, and individual member profiles.",
  },
  {
    icon: HeartHandshake,
    title: "Celebrate Every Family Structure",
    text: "Represent different family structures, including adoption, same-sex marriages, and family members with different surnames.",
  },
  {
    icon: LockKeyhole,
    title: "Keep Your Family History Private",
    text: "Maintain control over who can access your family tree through Tree Owner and Collaborator permissions.",
  },
];

const steps = [
  {
    title: "Create Your Family Tree",
    text: "Give your family tree a name and begin documenting your family's history.",
  },
  {
    title: "Add Family Members",
    text: "Add family members, establish relationships, and preserve important information and historical records.",
  },
  {
    title: "Invite Your Relatives",
    text: "Generate a shareable invitation link so relatives can join your family tree as Collaborators.",
  },
  {
    title: "Grow Together",
    text: "Review suggested changes, approve contributions, and continue expanding your family's history across generations.",
  },
];

const roles: Array<{ icon: LucideIcon; title: string; summary: string; abilities: string[] }> = [
  {
    icon: KeyRound,
    title: "Tree Owner",
    summary: "Creates the tree and decides what becomes part of it.",
    abilities: [
      "Create and manage family trees.",
      "Add, edit, and delete family members.",
      "Manage family relationships.",
      "Attach historical records and documents.",
      "Generate and revoke invitation links.",
      "Review, approve, or reject suggested changes.",
    ],
  },
  {
    icon: UsersRound,
    title: "Collaborator",
    summary: "A relative who joins by invitation and contributes suggestions.",
    abilities: [
      "Join family trees through invitation links.",
      "View family trees and family member profiles.",
      "Suggest new family members.",
      "Suggest updates to existing members.",
      "Suggest family relationships.",
      "Suggest historical documents and media.",
    ],
  },
];

// Our Team, in display order. To add a photo later, drop it in static/img and
// set `photo` (plus `photoPosition` / `photoZoom` to frame the face); the circle
// keeps the same size with or without one.
const team: Array<{
  name: string;
  role: string;
  linkedin?: string;
  photo?: string;
  photoPosition?: string;
  photoZoom?: number;
}> = [
  {
    name: "Aditya Raj Singh",
    role: "Project Lead & Full-Stack Engineer",
    linkedin: "https://www.linkedin.com/in/adityarajsingh06/",
    photo: "/img/adi-bg.png",
    photoPosition: "50% 0%",
    photoZoom: 1.50,
  },
  {
    name: "Brayden Smith",
    role: "Full Stack Engineer",
    linkedin: "https://www.linkedin.com/in/brayden-smith-3703793b0/",
    photo: "/img/brayden-bg.png",
    photoPosition: "50% 40%",
  },
  { name: "Karen Veeraswamy", role: "Frontend Developer" ,
    photo: "/img/karen-bg.png",
    photoPosition: "50% 40%",
  },
  {
    name: "Ben Chauder",
    role: "Testing & Deployment",
    linkedin: "https://www.linkedin.com/in/benchauder/",
    photo: "/img/ben-bg.png",
    photoPosition: "50% 40%",
  },
];

// Lucide has no brand icons, so the LinkedIn mark is drawn inline.
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

type LandingInfoSectionsProps = {
  onCreateTree: (event: MouseEvent<HTMLButtonElement>) => void;
};

export const LandingInfoSections = ({ onCreateTree }: LandingInfoSectionsProps): JSX.Element => (
  <>
    <section aria-labelledby="about-heading" className={`${sectionClass} border-y border-roots-line bg-roots-surface/60`}>
      <div className="mx-auto max-w-[760px] text-center">
        <SectionHeading id="about-heading" eyebrow="About Roots">
          Connecting Generations, Preserving Memories
        </SectionHeading>
        <div className="space-y-5 text-pretty text-[16px] leading-[1.8] text-roots-muted sm:text-[17px]">
          <p>
            Every family has a unique history filled with meaningful relationships,
            unforgettable moments, and stories worth preserving. Roots provides a
            digital home for your family's history, allowing you to document
            connections, preserve important memories, and build a family tree that
            can continue growing across generations.
          </p>
          <p>
            Whether you are beginning with your immediate family or documenting
            generations of ancestors, Roots helps bring your family's story together
            in one place.
          </p>
        </div>
      </div>
    </section>

    <section aria-labelledby="features-heading" className={sectionClass}>
      <div className={containerClass}>
        <SectionHeading id="features-heading" eyebrow="Features">
          Discover What You Can Do with Roots
        </SectionHeading>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className={`${cardClass} flex flex-col gap-4 p-6 transition-colors duration-200 hover:border-roots-forest/40`}
            >
              <span className={iconBadgeClass}>
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="font-display text-[19px] leading-snug text-roots-ink">{title}</h3>
              <p className="text-[15px] leading-[1.65] text-roots-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="steps-heading" className={`${sectionClass} border-y border-roots-line bg-roots-surface/60`}>
      <div className={containerClass}>
        <SectionHeading id="steps-heading" eyebrow="How It Works">
          Your Family Journey Starts Here
        </SectionHeading>
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex flex-col">
              <div className="flex items-center gap-4">
                <span className="font-display text-[40px] leading-none text-roots-gold" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-roots-line" />
              </div>
              <h3 className="mt-5 font-display text-[20px] leading-snug text-roots-ink">
                <span className="sr-only">Step {index + 1}: </span>
                {title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-roots-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section aria-labelledby="roles-heading" className={sectionClass}>
      <div className="mx-auto w-full max-w-[960px]">
        <SectionHeading id="roles-heading" eyebrow="Collaboration">
          One Family. A Shared History.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2">
          {roles.map(({ icon: Icon, title, summary, abilities }) => (
            <article key={title} className={`${cardClass} p-6 sm:p-8`}>
              <div className="flex items-center gap-4">
                <span className={iconBadgeClass}>
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[22px] leading-tight text-roots-ink">{title}</h3>
                  <p className="mt-1 text-[14px] leading-snug text-roots-muted">{summary}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3 border-t border-roots-line pt-6">
                {abilities.map((ability) => (
                  <li key={ability} className="flex gap-3 text-[15px] leading-[1.55] text-roots-ink">
                    <Check size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-roots-forest" aria-hidden="true" />
                    {ability}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 flex max-w-[720px] items-start gap-3 rounded-lg border border-roots-gold/40 bg-roots-gold/10 px-5 py-4 text-[15px] leading-[1.6] text-roots-ink">
          <ShieldCheck size={20} strokeWidth={1.6} className="mt-0.5 shrink-0 text-roots-gold" aria-hidden="true" />
          <span>
            Collaborators cannot change the family tree directly. Every addition or
            update they propose waits for the Tree Owner to approve it.
          </span>
        </p>
      </div>
    </section>

    <section aria-labelledby="privacy-heading" className={`${sectionClass} border-y border-roots-line bg-roots-surface/60`}>
      <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
        <span className={`${iconBadgeClass} mb-6 h-14 w-14`}>
          <LockKeyhole size={24} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 id="privacy-heading" className="text-balance font-display text-[30px] leading-[1.18] text-roots-ink sm:text-[38px]">
          Your Family History Belongs to You
        </h2>
        <p className="mt-5 text-pretty text-[16px] leading-[1.8] text-roots-muted sm:text-[17px]">
          Family history is personal. Roots is designed to keep family tree
          information accessible only to Tree Owners and authorized Collaborators.
          Tree Owners maintain control over their family trees, while invited
          relatives can contribute through a suggestion-based collaboration process.
        </p>
      </div>
    </section>

    <section aria-labelledby="team-heading" className={sectionClass}>
      <div className={containerClass}>
        <SectionHeading id="team-heading" eyebrow="The People Behind Roots">
          Our Team
        </SectionHeading>
        <p className="-mt-4 mb-10 text-center text-[16px] leading-[1.7] text-roots-muted sm:-mt-6 sm:mb-12 sm:text-[17px]">
          Four developers. One shared vision.
        </p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(({ name, role, linkedin, photo, photoPosition, photoZoom }) => (
            <li key={name} className={`${cardClass} flex flex-col items-center px-6 py-8 text-center`}>
              <span className="relative grid h-32 w-32 place-items-center overflow-hidden rounded-full border border-roots-line bg-roots-surface text-roots-muted">
                {photo ? (
                  <img
                    src={photo}
                    alt={name}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      objectPosition: photoPosition ?? "50% 50%",
                      // Zoom in around the face (upper middle of the circle).
                      transform: photoZoom ? `scale(${photoZoom})` : undefined,
                      transformOrigin: "50% 35%",
                    }}
                  />
                ) : (
                  <UserRound size={44} strokeWidth={1.4} aria-label={`${name} (photo coming soon)`} />
                )}
              </span>
              <h3 className="mt-5 font-display text-[20px] leading-snug text-roots-ink">{name}</h3>
              <p className="mt-1.5 text-[14px] leading-snug text-roots-muted">{role}</p>
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} on LinkedIn (opens in a new tab)`}
                  className="roots-press mt-4 grid h-9 w-9 place-items-center rounded-full text-roots-forest hover:bg-roots-forest/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-roots-forest"
                >
                  <LinkedInIcon />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="cta-heading" className={`${sectionClass} border-t border-roots-line bg-roots-surface/60`}>
      <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
        <span aria-hidden="true" className="mb-7 h-px w-12 bg-roots-gold/70" />
        <h2 id="cta-heading" className="text-balance font-display text-[32px] leading-[1.15] text-roots-ink sm:text-[44px]">
          Preserve Today. Remember Tomorrow.
        </h2>
        <p className="mt-5 text-pretty text-[16px] leading-[1.7] text-roots-muted sm:text-[17px]">
          Start building a family history that future generations can explore,
          contribute to, and cherish.
        </p>
        <button
          type="button"
          onClick={onCreateTree}
          aria-haspopup="dialog"
          className="roots-btn roots-btn-primary mt-9 h-[52px] w-full max-w-[360px] gap-2.5 px-8 text-[17px] sm:w-auto"
        >
          <GitBranch size={18} strokeWidth={1.7} aria-hidden="true" />
          Create Family Tree
        </button>
      </div>
    </section>

    <footer className="border-t border-roots-line bg-roots-surface px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <img src="/img/roots-tree-emblem-1.png" alt="" aria-hidden="true" className="h-14 w-auto shrink-0" />
        <div className="flex flex-col gap-1.5">
          <p className="font-display text-[22px] tracking-[5px] text-roots-ink">ROOTS</p>
          <p className="roots-label tracking-[2.5px]">Your Family Story Begins Here</p>
        </div>
        <p className="max-w-[440px] text-[14px] leading-[1.65] text-roots-muted sm:ml-auto sm:text-right">
          A shared, private home where families build their tree together,
          preserve the records that tell their story, and pass it on to the
          generations that follow.
        </p>
      </div>
      <nav
        aria-label="Resources"
        className="mx-auto mt-6 flex max-w-[1160px] flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] sm:justify-start"
      >
        <span className="roots-label tracking-[2.5px]">Resources</span>
        <a
          href="https://github.com/asingh20-tech/ROOTS/tree/main/frontend/static/licenses"
          target="_blank"
          rel="noopener noreferrer"
          className="text-roots-muted underline underline-offset-4 hover:text-roots-ink"
        >
          Licenses
        </a>
        <a
          href="https://github.com/asingh20-tech/ROOTS"
          target="_blank"
          rel="noopener noreferrer"
          className="text-roots-muted underline underline-offset-4 hover:text-roots-ink"
        >
          GitHub
        </a>
      </nav>
    </footer>
  </>
);
