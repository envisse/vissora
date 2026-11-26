import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { ArrowPathIcon } from "@/src/components/ui/heroicons";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:opacity-85 disabled:pointer-events-none disabled:opacity-50 motion-safe:transition-[background-color,border-color,color,box-shadow,opacity,translate] motion-safe:duration-200 motion-safe:ease-out",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md active:shadow-sm motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0",
        outline:
          "border border-input bg-background hover:border-ring/40 hover:bg-accent hover:text-accent-foreground hover:shadow-sm active:shadow-none motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:text-primary/75 hover:underline",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-9 px-3",
        lg: "h-11 px-6",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    loading?: boolean;
    loadingText?: string;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  loadingText,
  children,
  disabled,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";
  const isLoading = !asChild && loading;

  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={isLoading ? true : disabled}
      aria-busy={isLoading ? true : ariaBusy}
      {...props}
    >
      {isLoading ? (
        <>
          <ArrowPathIcon className="size-4 shrink-0 motion-safe:animate-spin" />
          {loadingText ?? children}
        </>
      ) : (
        children
      )}
    </Component>
  );
}
