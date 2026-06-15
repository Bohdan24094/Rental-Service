import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export default function DarkButton({
  children,
  className,
  ...rest
}: {
  children?: ReactNode | ReactNode[];
  className?: ButtonProps["className"];
} & ButtonProps) {
  return (
    <Button
      className={cn(
        "group relative overflow-hidden rounded-full bg-gradient-to-t from-secondary-foreground from-[22.63%] to-secondary-background to-[128.05%] !text-white transition-all *:z-10 md:h-9 md:text-xs lg:h-10 lg:text-sm",
        className,
      )}
      {...rest}
    >
      <div className="absolute left-0 top-0 !z-0 h-full w-full bg-gradient-to-t from-secondary-foreground from-[-20%] to-secondary-background to-[80%] opacity-0 transition-all duration-300 group-hover:opacity-100" />
      <span className="flex items-center justify-center gap-2">{children}</span>
    </Button>
  );
}
