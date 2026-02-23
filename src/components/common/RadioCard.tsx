import React from "react";

interface RadioCardProps {
  label: string;
  value: string;
  name: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

const RadioCard: React.FC<RadioCardProps> = ({
  label,
  value,
  name,
  checked = false,
  onChange,
  disabled = false,
}) => {
  const cardClasses: string = [
    "flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer",
    "transition-colors duration-200 select-none",
    checked ? "bg-blue-50" : "bg-white",
    disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-50/50",
  ].join(" ");

  return (
    <label className={cardClasses}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="sr-only peer"
      />

      <span
        className={[
          "relative flex items-center justify-center",
          "h-5 w-5 shrink-0 rounded-full border-2",
          "transition-all duration-200",
          checked ? "border-blue-600 bg-white" : "border-gray-300 bg-white",
        ].join(" ")}
      >
        <span
          className={[
            "absolute h-2.5 w-2.5 rounded-full bg-blue-600",
            "transition-transform duration-200",
            checked ? "scale-100" : "scale-0",
          ].join(" ")}
        />
      </span>

      <span
        className={[
          "text-base font-medium",
          checked ? "text-gray-900" : "text-gray-700",
        ].join(" ")}
      >
        {label}
      </span>
    </label>
  );
};

export default RadioCard;
