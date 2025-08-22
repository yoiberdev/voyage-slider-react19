import { memo } from "react";

interface IconProps {
  type: "chevron-left" | "chevron-right";
  className?: string;
}

/**
 * Icon atom component
 */
export const Icon = memo<IconProps>(({ type, className = "" }) => {
  const paths = {
    "chevron-left": "M15 18l-6-6 6-6",
    "chevron-right": "M9 18l6-6-6-6",
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[type]} />
    </svg>
  );
});

Icon.displayName = "Icon";
