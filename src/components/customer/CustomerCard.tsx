import React from "react";
import Avatar from "../common/Avatar";

interface CustomerCardProps {
  name: string;
  role: string;
  imageUrl?: string;
  avatarColor?: "blue" | "green" | "red" | "purple" | "orange" | "gray";
  avatarSize?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
}

const CustomerCard: React.FC<CustomerCardProps> = ({
  name,
  role,
  imageUrl,
  avatarColor = "blue",
  avatarSize = "lg",
  onClick,
  className = "",
}) => {
  return (
    <div
      className={[
        "flex items-center gap-4 py-3 px-2",
        onClick ? "cursor-pointer hover:bg-gray-50 rounded-lg" : "",
        className,
      ].join(" ")}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <Avatar
        name={name}
        imageUrl={imageUrl}
        color={avatarColor}
        size={avatarSize}
      />

      <div className="flex flex-col">
        <span className="text-base font-medium text-gray-900">{name}</span>
        <span className="text-sm text-gray-400">{role}</span>
      </div>
    </div>
  );
};

export default CustomerCard;
