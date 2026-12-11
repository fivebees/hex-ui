import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "hyperlink"
  | "tertiary"
  | "tag"
  | "tagline"
  | "arrow-left"
  | "arrow-right";

export type ButtonTone = "full" | "lime" | "purple" | "success" | "danger" | "muted";
export type ButtonSize = "desktop" | "mobile";
export type ButtonMotion = "none" | "emphasized";
/** Trend chips: colors are fixed (data), not theme tokens. */
export type TagTrend = "up" | "down" | "neutral";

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

/** Solver/report data semantics — not palette-driven. */
const tagTrendDataStyle: Record<TagTrend, { bg: string; border: string; fg: string }> = {
  up: {
    bg: "color-mix(in srgb, rgb(34 197 94) 16%, transparent)",
    border: "rgb(22 163 74)",
    fg: "rgb(21 128 61)",
  },
  down: {
    bg: "color-mix(in srgb, rgb(239 68 68) 14%, transparent)",
    border: "rgb(220 38 38)",
    fg: "rgb(185 28 28)",
  },
  neutral: {
    bg: "color-mix(in srgb, rgb(163 163 163) 22%, transparent)",
    border: "rgb(163 163 163)",
    fg: "rgb(82 82 82)",
  },
};

const variantNodeIds: Record<ButtonVariant, string> = {
  primary: "175:3875",
  secondary: "175:3900",
  hyperlink: "175:3940",
  tertiary: "175:3924",
  tag: "175:43182",
  tagline: "175:43182",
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
    up: "-rotate-90",
    down: "rotate-90",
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

function TrendFlatIcon() {
  return (
    <svg aria-hidden="true" className="size-[14px] shrink-0" fill="none" viewBox="0 0 14 14">
      <path d="M2.5 7h9" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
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
  const isTagline = variant === "tagline";
  const isLink = variant === "hyperlink";
  const compact = size === "mobile";
  const iconDirection = variant === "arrow-left" ? "left" : "right";
  const tagData = isTag && trend ? tagTrendDataStyle[trend] : null;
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

    if (isTagline) {
      return {
        backgroundColor: "color-mix(in srgb, var(--foreground) 6%, transparent)",
        borderColor: "color-mix(in srgb, var(--foreground) 14%, transparent)",
        color: "var(--muted-foreground)",
      };
    }

    if (isTag && tagData) {
      return {
        backgroundColor: tagData.bg,
        borderColor: tagData.border,
        color: tagData.fg,
      };
    }

    if (isTag) {
      return {
        backgroundColor: motion === "emphasized" ? colors.bg : "var(--muted)",
        borderColor: motion === "emphasized" ? colors.bg : "transparent",
        color: motion === "emphasized" ? colors.fg : "var(--foreground)",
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
      {isTag && trend === "up" ? <ArrowIcon direction="up" /> : null}
      {isTag && trend === "down" ? <ArrowIcon direction="down" /> : null}
      {isTag && trend === "neutral" ? <TrendFlatIcon /> : null}
      {!isTag && !isTagline && !isLink && !isIconOnly ? (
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
    (isTag || isTagline) && "gap-1.5 rounded-md border px-3 py-1.5",
    isLink && cx("gap-2 py-1.5", motion === "emphasized" && "hover:gap-3"),
    !isTag && !isTagline && !isLink && !isIconOnly && cx("rounded-full border", compact ? "gap-2 py-1.5 pl-5 pr-2" : "gap-2.5 py-1.5 pl-6 pr-3", motion === "emphasized" && "hover:gap-4"),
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
        data-trend={tagData ? trend : undefined}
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
      data-trend={tagData ? trend : undefined}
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
