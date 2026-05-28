import { cn } from "@repo/utils";
import { ReactNode } from "react";
import { Pressable, Text } from "@/tw";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  textClassName?: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  onPress?: () => void;
}

function getVariantClassName(variant: ButtonVariant): string {
  switch (variant) {
    case "primary":
      return "bg-foreground";
    case "secondary":
      return "border border-black/8 bg-transparent dark:border-white/[0.145]";
  }
}

function getVariantTextClassName(variant: ButtonVariant): string {
  switch (variant) {
    case "primary":
      return "text-background";
    case "secondary":
      return "text-foreground";
  }
}

export const Button = ({
  children,
  className,
  textClassName,
  variant = "primary",
  disabled = false,
  onPress,
}: ButtonProps) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      className={cn(
        "flex h-12 items-center justify-center rounded-full px-5",
        getVariantClassName(variant),
        disabled && "opacity-50",
        className,
      )}
      disabled={disabled}
      onPress={onPress}
    >
      <Text
        className={cn(
          "font-sans text-base font-medium",
          getVariantTextClassName(variant),
          textClassName,
        )}
      >
        {children}
      </Text>
    </Pressable>
  );
};
