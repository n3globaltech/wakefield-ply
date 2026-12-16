import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light" | "link";
type ButtonSize = "md" | "sm" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-wakefield-green text-pure-white border border-wakefield-green hover:bg-deep-forest hover:border-deep-forest hover:-translate-y-0.5",
  secondary:
    "bg-pure-white text-ink border border-border-stone hover:bg-pale-sage/50 hover:border-wakefield-green",
  outline:
    "bg-transparent text-ink border border-ink/25 hover:border-wakefield-green hover:bg-pale-sage/40",
  "outline-light":
    "bg-transparent text-pure-white border border-pure-white/40 hover:bg-pure-white hover:text-ink hover:border-pure-white",
  link: "bg-transparent text-wakefield-green border-transparent px-0 hover:text-deep-forest underline-offset-4 hover:underline",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-4 text-[14px]",
  md: "min-h-[48px] px-6 text-[14px] sm:text-[15px]",
  lg: "min-h-[54px] px-7 text-[15px]",
};

function stripOwnProps<T extends Record<string, unknown>>(obj: T, keys: string[]) {
  const copy = { ...obj };
  for (const key of keys) {
    delete copy[key];
  }
  return copy;
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    children,
    className = "",
  } = props;

  const baseClass =
    "group inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wakefield-green disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none";

  const combinedClass = `${baseClass} ${
    variant === "link" ? "min-h-[44px]" : sizeClasses[size]
  } ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (typeof props.href === "string") {
    const anchorProps = stripOwnProps(props, [
      "href",
      "external",
      "variant",
      "size",
      "withArrow",
      "className",
      "children",
    ]) as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={props.href} className={combinedClass} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = stripOwnProps(props, [
    "href",
    "variant",
    "size",
    "withArrow",
    "className",
    "children",
  ]) as Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

  return (
    <button className={combinedClass} {...buttonProps}>
      {content}
    </button>
  );
}
