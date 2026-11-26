"use client";

import { type ComponentProps, useId, useState } from "react";

import { Button } from "@/src/components/ui/button";
import { EyeIcon, EyeSlashIcon } from "@/src/components/ui/heroicons";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/lib/utils";

type TextFieldProps = ComponentProps<typeof Input> & {
  label: string;
  fieldClassName?: string;
  labelClassName?: string;
  toggleClassName?: string;
};

const toggleIconStyle =
  "col-start-1 row-start-1 size-6 motion-safe:transition-[opacity,scale] motion-safe:duration-200 motion-safe:ease-out";

export function TextField({
  label,
  id,
  type = "text",
  className,
  fieldClassName,
  labelClassName,
  toggleClassName,
  disabled,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div
      data-slot="text-field"
      className={cn("grid min-w-0 gap-2", fieldClassName)}
    >
      <label
        htmlFor={inputId}
        className={cn("text-sm font-medium", labelClassName)}
      >
        {label}
      </label>
      <div className="relative min-w-0">
        <Input
          {...props}
          id={inputId}
          type={isPassword && visible ? "text" : type}
          disabled={disabled}
          className={cn(className, isPassword && "pr-14")}
        />
        {isPassword && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={visible ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
            aria-controls={inputId}
            disabled={disabled}
            onClick={() => setVisible((current) => !current)}
            className={cn(
              "absolute inset-y-0 right-1 grid h-auto w-11 place-items-center text-muted-foreground focus-visible:ring-offset-0",
              toggleClassName,
            )}
          >
            <EyeIcon
              className={cn(
                toggleIconStyle,
                visible && "opacity-0 motion-safe:scale-90",
              )}
            />
            <EyeSlashIcon
              className={cn(
                toggleIconStyle,
                !visible && "opacity-0 motion-safe:scale-90",
              )}
            />
          </Button>
        )}
      </div>
    </div>
  );
}
