import { useEffect, useState, type ReactNode } from "react";
import { Avatar, type AvatarProps } from "@mantine/core";
import { IconUser } from "@tabler/icons-react";

interface UserAvatarProps extends Omit<AvatarProps, "children" | "name"> {
  name?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
  fallbackIcon?: ReactNode;
}

const getInitials = (value?: string | null) => {
  if (!value) return "";

  return value
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export function UserAvatar({
  name,
  email,
  avatarUrl,
  fallbackIcon = <IconUser size={16} />,
  ...props
}: UserAvatarProps) {
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [avatarUrl]);

  const fallbackText = getInitials(name || email);

  return (
    <Avatar
      {...props}
      src={hasImageError ? undefined : (avatarUrl || undefined)}
      imageProps={{
        referrerPolicy: "no-referrer",
        onError: () => setHasImageError(true),
      }}
    >
      {fallbackText || fallbackIcon}
    </Avatar>
  );
}
