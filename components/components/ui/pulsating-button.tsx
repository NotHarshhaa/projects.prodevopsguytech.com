import React from "react";
import { Slot } from "radix-ui";
import { cn } from "@/components/lib/utils";

interface PulsatingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pulseColor?: string;
  duration?: string;
  asChild?: boolean;
}

export const PulsatingButton = React.forwardRef<
  HTMLButtonElement,
  PulsatingButtonProps
>(
  (
    {
      className,
      children,
      pulseColor = "rgba(43, 89, 209, 0.4)",
      duration = "1.5s",
      asChild = false,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot.Root : "button";

    return (
      <div
        className="relative inline-flex"
        style={
          {
            "--pulse-color": pulseColor,
            "--duration": duration,
          } as React.CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse rounded-pill bg-[var(--pulse-color)]"
        />
        <Comp
          ref={ref}
          className={cn(
            "relative z-10 inline-flex cursor-pointer items-center justify-center rounded-pill bg-lake-blue px-6 py-3 text-center text-sm font-medium uppercase tracking-tight text-white transition-colors hover:bg-lake-blue/90",
            className,
          )}
          {...props}
        >
          {children}
        </Comp>
      </div>
    );
  },
);

PulsatingButton.displayName = "PulsatingButton";
