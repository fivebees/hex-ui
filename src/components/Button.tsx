import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "hyperlink"
  | "tertiary"
  | "tag"
  | "arrow-left"
  | "arrow-right";

export type ButtonTone = "full" | "lime" | "purple" | "success" | "danger" | "muted";
export type ButtonSize = "desktop" | "mobile";
export type ButtonMotion = "none" | "emphasized";
export type TagTrend = "up" | "down";

type ButtonSharedProps = {
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  motion?: ButtonMotion;
  size?: ButtonSize;
  tone?: ButtonTone;
  trend?: TagTrend;
  variant?: ButtonVariant;
};

export type ButtonProps = ButtonSharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonSharedProps> & {
    href?: undefined;
  };

export type ButtonLinkProps = ButtonSharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonSharedProps> & {
    href: string;
  };

const toneVars: Record<ButtonTone, { bg: string; fg: string; soft: string }> = {
  full: {
    bg: "var(--primary)",
    fg: "var(--primary-foreground)",
    soft: "color-mix(in srgb, var(--primary) 12%, transparent)",
  },
  lime: {
    bg: "var(--primary)",
    fg: "var(--primary-foreground)",
    soft: "color-mix(in srgb, var(--primary) 12%, transparent)",
  },
  purple: {
    bg: "var(--accent)",
    fg: "var(--accent-foreground)",
    soft: "color-mix(in srgb, var(--accent) 12%, transparent)",
  },
  success: {
    bg: "var(--success)",
    fg: "white",
    soft: "color-mix(in srgb, var(--success) 12%, transparent)",
  },
  danger: {
    bg: "var(--danger)",
    fg: "white",
    soft: "color-mix(in srgb, var(--danger) 12%, transparent)",
  },
  muted: {
    bg: "var(--muted)",
    fg: "var(--muted-foreground)",
    soft: "color-mix(in srgb, var(--muted-foreground) 12%, transparent)",
  },
};

const variantNodeIds: Record<ButtonVariant, string> = {
  primary: "175:3875",
  secondary: "175:3900",
  hyperlink: "175:3940",
  tertiary: "175:3924",
  tag: "175:43182",
  "arrow-left": "606:412114",
  "arrow-right": "606:412102",
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function ArrowIcon({ direction = "right" }: { direction?: "right" | "left" | "up" | "down" }) {
  const rotation = {
    right: "",
    left: "rotate-180",
    up: "-rotate-45",
    down: "rotate-45",
  }[direction];

  return (
    <svg
      aria-hidden="true"
      className={cx("size-[14px] shrink-0 transition-transform duration-300 ease-out", rotation)}
      fill="none"
      viewBox="0 0 14 14"
    >
      <path d="M2.75 7h8.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      <path d="m7.75 3.5 3.5 3.5-3.5 3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

export function Button({
  children = "Button",
  className,
  disabled = false,
  href,
  motion = "none",
  size = "desktop",
  tone = "full",
  trend,
  variant = "primary",
  ...props
}: ButtonProps | ButtonLinkProps) {
  const colors = toneVars[tone];
  const isIconOnly = variant === "tertiary" || variant === "arrow-left" || variant === "arrow-right";
  const isTag = variant === "tag";
  const isLink = variant === "hyperlink";
  const compact = size === "mobile";
  const iconDirection = variant === "arrow-left" ? "left" : trend ?? "right";
  const iconSize = compact ? "size-7" : "size-8";
  const textSize = compact ? "text-xs" : "text-sm";

  const sharedClasses = cx(
    "group/button relative inline-flex items-center justify-center whitespace-nowrap font-medium leading-[1.2]",
    "outline-none transition-[background-color,border-color,color,gap,box-shadow,opacity,transform] duration-300 ease-out",
    "focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
    "active:scale-[0.98]",
    disabled && "pointer-events-none opacity-45",
    motion === "emphasized" && "hover:-translate-y-0.5 hover:shadow-lg",
    textSize,
    className,
  );

  const visualStyle = (() => {
    if (isLink) {
      return {
        color: colors.bg,
      };
    }

    if (isTag) {
      return {
        backgroundColor: trend ? colors.soft : motion === "emphasized" ? colors.bg : "var(--muted)",
        borderColor: trend ? colors.bg : motion === "emphasized" ? colors.bg : "transparent",
        color: trend ? colors.bg : motion === "emphasized" ? colors.fg : "var(--foreground)",
      };
    }

    if (variant === "secondary") {
      return {
        backgroundColor: "transparent",
        borderColor: "currentColor",
        color: colors.bg,
      };
    }

    if (isIconOnly) {
      return {
        backgroundColor: disabled ? "var(--muted)" : motion === "emphasized" ? "var(--foreground)" : colors.bg,
        color: disabled ? "var(--muted-foreground)" : motion === "emphasized" ? "var(--background)" : colors.fg,
      };
    }

    return {
      backgroundColor: disabled ? "var(--muted)" : colors.bg,
      color: disabled ? "var(--muted-foreground)" : colors.fg,
    };
  })();

  const content = (
    <>
      {!isIconOnly ? <span className="relative z-10">{children}</span> : null}
      {isTag && trend ? <ArrowIcon direction={iconDirection as "up" | "down"} /> : null}
      {!isTag && !isLink && !isIconOnly ? (
        <span
          className={cx(
            "relative z-10 flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out",
            iconSize,
            motion === "emphasized" && "group-hover/button:translate-x-1",
          )}
          style={{
            backgroundColor: variant === "secondary" ? colors.bg : "var(--foreground)",
            color: variant === "secondary" ? colors.fg : "var(--background)",
          }}
        >
          <ArrowIcon />
        </span>
      ) : null}
      {isLink ? (
        <span className={cx("transition-transform duration-300 ease-out", motion === "emphasized" && "group-hover/button:translate-x-1")}>
          <ArrowIcon />
        </span>
      ) : null}
      {isIconOnly ? <ArrowIcon direction={iconDirection as "left" | "right"} /> : null}
    </>
  );

  const classes = cx(
    sharedClasses,
    isIconOnly && cx("rounded-2xl", iconSize),
    isTag && "gap-1.5 rounded-md border px-3 py-1.5",
    isLink && cx("gap-2 py-1.5", motion === "emphasized" && "hover:gap-3"),
    !isTag && !isLink && !isIconOnly && cx("rounded-full border", compact ? "gap-2 py-1.5 pl-5 pr-2" : "gap-2.5 py-1.5 pl-6 pr-3", motion === "emphasized" && "hover:gap-4"),
    variant === "secondary" && "border",
  );

  if (href) {
    return (
      <a
        aria-disabled={disabled || undefined}
        className={classes}
        data-figma-node-id={variantNodeIds[variant]}
        data-motion={motion}
        data-state={disabled ? "inactive" : "default"}
        data-variant={variant}
        href={disabled ? undefined : href}
        style={visualStyle}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={classes}
      data-figma-node-id={variantNodeIds[variant]}
      data-motion={motion}
      data-state={disabled ? "inactive" : "default"}
      data-variant={variant}
      disabled={disabled}
      style={visualStyle}
      type="button"
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
