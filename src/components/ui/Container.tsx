import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
};

export function Container({
  children,
  className = "",
  size = "default",
}: ContainerProps) {
  const maxWidthClass =
    size === "wide"
      ? "max-w-[1440px]"
      : size === "narrow"
        ? "max-w-[960px]"
        : "max-w-[1320px]";

  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-14 ${maxWidthClass} ${className}`}
    >
      {children}
    </div>
  );
}
