import { memo, type ReactNode } from "react";

interface TextProps {
  variant: "title" | "subtitle" | "description";
  children: ReactNode;
  className?: string;
}

/**
 * Text atom component with predefined variants matching original design
 */
export const Text = memo<TextProps>(({ variant, children, className = "" }) => {
  const baseClasses = "block transition-all duration-[800ms] ease-out";

  const variantClasses = {
    title:
      "text-white font-clash text-cqw-title font-extrabold tracking-cqw uppercase whitespace-nowrap",
    subtitle:
      "text-white font-clash text-cqw-subtitle font-semibold tracking-cqw uppercase whitespace-nowrap ml-cqw-subtitle",
    description:
      "text-white font-archivo text-cqw-description font-light ml-cqw-description",
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
});

Text.displayName = "Text";