import { cn } from "@/lib/utils";
import Link from "next/link";
import { CSSProperties } from "react";

export default function CustomLinkItem({
  secondary_active = "white",
  primary_active = "white",
  secondary = "#54697D",
  primary = "#A3B2C4",
  isActive = false,
  Icon,
  link,
  ...rest
}: {
  link: string;
  isActive?: boolean | undefined;
  primary?: string | undefined;
  secondary?: string | undefined;
  primary_active?: string | undefined;
  secondary_active?: CSSProperties["fill"] | undefined;
  Icon: ({
    primary_fill,
    secondary_fill,
  }: {
    primary_fill?: string | undefined;
    secondary_fill?: string | undefined;
  }) => JSX.Element;
} & React.HTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link href={link} className="group relative ml-[5px] flex items-center">
      <div
        className={cn(
          "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white transition-all duration-300 *:z-10",
          isActive &&
            "bg-gradient-to-b from-primary from-[60.85%] to-primary-background to-[213.41%]",
          rest.className && rest.className,
        )}
      >
        <div
          className={cn(
            "absolute !z-0 h-full w-full bg-gradient-to-b from-slate-200 from-[60.85%] to-slate-400 to-[213.41%] opacity-0",
            !isActive &&
              "group-hover:opacity-100 group-hover:transition-all group-hover:duration-300",
          )}
        />
        <Icon
          primary_fill={isActive ? primary_active : primary}
          secondary_fill={isActive ? secondary_active : secondary}
        />
      </div>
      <span
        className={cn(
          "absolute -left-full -z-10 h-9 w-12 cursor-pointer bg-white *:pointer-events-none",
          !isActive &&
            "group-hover:bg-slate-300 group-hover:transition-all group-hover:duration-300",
          isActive && "bg-primary-background transition-none",
        )}
      >
        <span className="absolute bottom-7 left-[14px] size-10 rounded-full bg-white" />
        <span className="absolute left-[14px] top-7 size-10 rounded-full bg-white" />
      </span>
    </Link>
  );
}
