import React from "react";
import RadioCard from "./RadioCard";

interface RadioOption {
  label: string;
  value: string;
}

interface RadioCardGroupProps {
  options: RadioOption[];
  name: string;
  selectedValue: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

const RadioCardGroup: React.FC<RadioCardGroupProps> = ({
  options,
  name,
  selectedValue,
  onChange,
  disabled = false,
  className = "",
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    onChange(e.target.value);
  };

  return (
    <div
      className={`flex flex-col gap-2 ${className}`}
      role="radiogroup"
      aria-label={name}
    >
      {options.map((option) => (
        <RadioCard
          key={option.value}
          label={option.label}
          value={option.value}
          name={name}
          checked={selectedValue === option.value}
          onChange={handleChange}
          disabled={disabled}
        />
      ))}
    </div>
  );
};

export default RadioCardGroup;
