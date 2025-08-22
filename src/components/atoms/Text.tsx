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
      "text-white font-clash text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold tracking-wider uppercase whitespace-nowrap",
    subtitle:
      "text-white font-clash text-[clamp(1.2rem,2.2vw,1.8rem)] font-semibold tracking-wider uppercase whitespace-nowrap ml-8",
    description:
      "text-white font-archivo text-[clamp(0.8rem,1.5vw,0.95rem)] font-light ml-4",
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
});

Text.displayName = "Text";
