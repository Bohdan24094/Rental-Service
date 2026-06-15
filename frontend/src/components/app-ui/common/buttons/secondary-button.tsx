import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export default function SecondaryButton({
  fill,
  active,
  children,
  className,
  ...rest
}: {
  fill?: boolean | undefined;
  active?: boolean | undefined;
  children?: ReactNode | ReactNode[];
  className?: ButtonProps["className"];
} & ButtonProps) {
  return (
    <Button
      className={cn(
        "group relative overflow-hidden rounded-full bg-gradient-to-t from-[22.63%] to-[128.05%] transition-all *:z-10 md:h-9 md:text-xs lg:h-10 lg:text-sm",
        active && "from-secondary-foreground to-secondary-background",
        !active && "from-button to-button",
        className,
      )}
      {...rest}
    >
      <div
        className={cn(
          "absolute left-0 top-0 !z-0 h-full w-full bg-gradient-to-t opacity-0 transition-all duration-300 group-hover:opacity-100",
          active &&
            "from-secondary-foreground from-[-20%] to-secondary-background to-[80%]",
          !active && "from-gray-400 from-[-40%] to-button to-[80%]",
        )}
      />
      <span
        className={cn(
          "flex items-center justify-center gap-2 !text-secondary",
          active && "!text-white [&_*]:!fill-white",
          fill && "[&_*]:!fill-secondary",
        )}
      >
        {children}
      </span>
    </Button>
  );
}
