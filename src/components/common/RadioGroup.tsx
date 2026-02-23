import React from "react";
import RadioCard from "./RadioCard";

interface RadioOption {
  id: string;
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  spacing?: "none" | "sm" | "md" | "lg";
}

const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  className = "",
  spacing = "md",
}) => {
  const spacingClasses = {
    none: "",
    sm: "space-y-1",
    md: "space-y-2",
    lg: "space-y-4",
  };

  return (
    <div className={`${spacingClasses[spacing]} ${className}`}>
      {options.map((option) => (
        <RadioCard
          key={option.id}
          name={name}
          value={option.value}
          label={option.label}
          checked={value === option.value}
          disabled={option.disabled}
          onChange={onChange}
        />
      ))}
    </div>
  );
};

export default RadioGroup;
