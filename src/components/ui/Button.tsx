
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "accent" | "outline";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-secondary",

  accent:
    "bg-accent text-secondary hover:brightness-95",

  outline:
    "border border-primary text-primary hover:bg-primary hover:text-white",
};

export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        inline-flex min-h-11 items-center justify-center
        gap-2 rounded-full px-6 py-3
        text-sm font-semibold
        transition-colors
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
