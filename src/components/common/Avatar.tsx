import React from "react";

// ✅ Static class map — Tailwind will see all complete strings
const BG_COLORS: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  red: "bg-red-50 text-red-600",
  purple: "bg-purple-50 text-purple-600",
  orange: "bg-orange-50 text-orange-600",
  gray: "bg-gray-100 text-gray-600",
};

const SIZES: Record<string, string> = {
  sm: "h-8 w-8 text-sm",
  md: "h-10 w-10 text-base",
  lg: "h-12 w-12 text-lg",
};

interface AvatarProps {
  name: string;
  imageUrl?: string;
  color?: keyof typeof BG_COLORS;
  size?: keyof typeof SIZES;
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  name,
  imageUrl,
  color = "blue",
  size = "lg",
  className = "",
}) => {
  const initial: string = name.charAt(0).toUpperCase();

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className={[
          "rounded-lg object-cover shrink-0",
          SIZES[size],
          className,
        ].join(" ")}
      />
    );
  }

  return (
    <div
      className={[
        "flex items-center justify-center rounded-lg font-semibold shrink-0",
        SIZES[size],
        BG_COLORS[color],
        className,
      ].join(" ")}
      aria-label={name}
    >
      {initial}
    </div>
  );
};

export default Avatar;
