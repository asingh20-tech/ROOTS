import { ReactNode, useState } from "react";
import { FamilyMember } from "../../services/trees";

type MemberPhotoProps = {
  member: Pick<FamilyMember, "photo_url" | "version">;
  className: string;
  alt: string;
  // Shown when there is no photo or it fails to load (e.g. a file lost
  // before persistent storage), instead of the browser's broken-image icon.
  fallback: ReactNode;
};

// A member's protected photo with an initials fallback. The photo URL stays
// the same when a photo is replaced, but the member's version changes, so a
// new upload remounts the image and gets one fresh try; a failed attempt is
// remembered so it never retries in a loop.
export const MemberPhoto = ({ member, className, alt, fallback }: MemberPhotoProps): JSX.Element => {
  const [failed, setFailed] = useState<string | null>(null);
  const attempt = member.photo_url ? `${member.photo_url}#${member.version}` : null;

  if (!attempt || failed === attempt) return <>{fallback}</>;
  return (
    <img
      key={attempt}
      className={className}
      alt={alt}
      draggable={false}
      src={member.photo_url ?? undefined}
      onError={() => setFailed(attempt)}
    />
  );
};
