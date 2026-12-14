import { useUserAvatar } from "../context/UserAvatarContext";

type AvatarSize = "sm" | "md" | "lg" | "xl";

interface ProfileAvatarProps {
  name: string;
  size?: AvatarSize;
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: "w-8 h-8 text-xs",
  md: "w-12 h-12 text-sm",
  lg: "w-16 h-16 text-base",
  xl: "w-20 h-20 text-lg",
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase();
}

export default function ProfileAvatar({
  name,
  size = "md",
  className = "",
  imageClassName = "",
  fallbackClassName = "",
}: ProfileAvatarProps) {
  const { avatarUrl } = useUserAvatar();
  const initials = getInitials(name);
  const sizeClass = SIZE_CLASSES[size];

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={`${sizeClass} rounded-full object-cover ${className} ${imageClassName}`.trim()}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center bg-gradient-to-br from-[#7c3aed] via-[#8b5cf6] to-[#a855f7] text-white font-bold tracking-wide ${className} ${fallbackClassName}`.trim()}
      aria-label={`${name} initials`}
    >
      {initials}
    </div>
  );
}
