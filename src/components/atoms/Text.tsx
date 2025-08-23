import { memo, type ReactNode } from "react";

interface TextProps {
  variant: "title" | "subtitle" | "description";
  children: ReactNode;
  className?: string;
}

/**
 * Text atom component with predefined variants
 */
export const Text = memo<TextProps>(({ variant, children, className = "" }) => {
  const baseClasses = "block transition-all duration-[800ms] ease-out";

  const variantClasses = {
    title:
      "text-white font-clash text-[min(3cqw,2.4rem)] font-extrabold tracking-[0.2cqw] uppercase whitespace-nowrap",
    subtitle:
      "text-white font-clash text-[min(2.2cqw,1.8rem)] font-semibold tracking-[0.2cqw] uppercase whitespace-nowrap ml-[2cqw]",
    description:
      "text-white font-archivo text-[min(1.5cqw,0.95rem)] font-light ml-[1cqw]",
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
});

Text.displayName = "Text";