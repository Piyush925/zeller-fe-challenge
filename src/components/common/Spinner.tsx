import React from "react";

const SIZES: Record<string, string> = {
  xs: "h-4 w-4 border-2",
  sm: "h-6 w-6 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
  xl: "h-16 w-16 border-4",
};

interface SpinnerProps {
  size?: keyof typeof SIZES;
  label?: string;
  showLabel?: boolean;
  className?: string;
}

const Spinner: React.FC<SpinnerProps> = ({
  size = "md",
  label = "Loading...",
  showLabel = false,
  className = "",
}) => {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center gap-2 ${className}`}
      role="status"
      aria-label={label}
    >
      {/* Spinning circle */}
      <div
        className={[
          "rounded-full animate-spin border-blue-200 border-t-blue-600",
          SIZES[size],
        ].join(" ")}
      />

      {showLabel && (
        <span className="text-sm font-medium text-blue-600">{label}</span>
      )}

      {!showLabel && <span className="sr-only">{label}</span>}
    </div>
  );
};

export default Spinner;
