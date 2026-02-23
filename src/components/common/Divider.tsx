import React from "react";

interface DividerProps {
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ className = "" }) => {
  return (
    <hr className={["h-px my-8 bg-gray-300 border-0", className].join(" ")} />
  );
};

export default Divider;
