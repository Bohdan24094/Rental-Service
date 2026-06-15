import { cn } from "@/lib/utils";
import { HTMLProps, ReactNode } from "react";

export default function Badge({
  children,
  count,
  ...rest
}: {
  children: ReactNode | ReactNode[];
  count?: number | undefined;
} & HTMLProps<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "flex w-fit items-center gap-2 rounded-lg bg-button px-[10px] py-1 font-[400] text-muted-text md:text-xs lg:text-sm",
        rest.className,
      )}
    >
      {Boolean(count) ? (
        <span className="flex items-center justify-center rounded-full bg-white font-[500] sm:text-[11px] md:size-4 lg:size-5 lg:text-xs">
          {count}
        </span>
      ) : null}

      {children}
    </span>
  );
}
