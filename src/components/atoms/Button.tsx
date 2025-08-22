import { memo, type ReactNode, type MouseEvent } from "react";

interface ButtonProps {
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Button atom component
 */
export const Button = memo<ButtonProps>(
  ({ onClick, children, className = "", disabled = false, ariaLabel }) => {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`border-none bg-transparent cursor-pointer focus:outline-none ${className}`}
        aria-label={ariaLabel}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
