import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-pill border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-2 focus-visible:ring-ring active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 uppercase tracking-tight",
  {
    variants: {
      variant: {
        default: "bg-lake-blue text-parchment hover:bg-lake-blue/90",
        primary: "bg-lake-blue text-parchment hover:bg-lake-blue/90",
        secondary: "bg-off-black text-parchment hover:bg-off-black/90",
        outline:
          "border-off-black bg-transparent text-off-black hover:bg-off-black hover:text-parchment",
        ghost:
          "bg-transparent text-off-black hover:bg-ash/30",
        destructive:
          "bg-crimson text-parchment hover:bg-crimson/90",
        link: "text-lake-blue underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-12 gap-2 px-8 py-4",
        sm: "h-9 gap-1.5 px-4 py-2 text-xs",
        lg: "h-14 gap-2 px-10 py-5 text-base",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
