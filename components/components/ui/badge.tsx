import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-tag border border-transparent px-3 py-0.5 text-xs font-medium whitespace-nowrap transition-all uppercase tracking-tight focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "bg-lake-blue text-white",
        primary: "bg-lake-blue text-white",
        secondary: "bg-periwinkle-mist/40 text-off-black border border-ash/40",
        outline:
          "border border-ash bg-transparent text-graphite",
        destructive:
          "bg-crimson/15 text-crimson border border-crimson/30",
        ghost:
          "bg-transparent text-graphite",
        success: "bg-mint/20 text-off-black border border-mint/40 dark:text-mint",
        accent: "bg-lake-blue/10 text-lake-blue border border-lake-blue/25",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
)

function Badge({
  className,
  variant = "outline",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
