import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export default function PrimaryButton({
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
        "group relative min-w-[158px] overflow-hidden rounded-full bg-gradient-to-b from-primary from-[60.85%] to-primary-background to-[213.41%] pr-6 *:z-10 md:h-9 md:text-xs lg:h-10 lg:text-sm",
        className,
      )}
      {...rest}
    >
      <div className="absolute left-0 top-0 !z-0 h-full w-full bg-gradient-to-b from-primary from-[0%] to-primary-background to-[100%] opacity-0 transition-all duration-300 group-hover:opacity-100" />
      <span className="flex items-center justify-center gap-2 text-white">
        {children}
      </span>
    </Button>
  );
}
