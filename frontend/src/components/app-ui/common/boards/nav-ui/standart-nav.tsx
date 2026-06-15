import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export default function StandartNav({
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn("left-0 top-0 flex h-fit w-full", rest.className)}
    >
      <div className="absolute h-[88.8px] w-full rounded-3xl bg-white/100 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),0_-60px_12px_50px_#f5f5f5]" />

      <div className="z-10 flex w-full items-center justify-between rounded-3xl bg-white/100 p-6 transition-all">
        <p className={"flex items-end gap-2"}>
          <b className="font-[600] text-[#08162B] mdl:text-[24px] lg:text-[27.2px]">
            All Listings
          </b>
          <span className="flex h-[35px] items-center text-xs text-muted-text mdl:translate-y-2 lg:translate-y-1">
            (5243 item)
          </span>
        </p>

        <div
          className={cn(
            "*:rounded-full mdl:*:font-[500]",
            "mdl:*:text-xs",
            "lg:*:text-[14px]",
          )}
        >
          <Button
            className={cn(
              "bg-white text-primary shadow-[0px_0px_1px_0px_rgba(0,_0,_0,_0.1),_0px_2px_2px_0px_rgba(0,_0,_0,_0.09),_0px_4px_2px_0px_rgba(0,_0,_0,_0.05)] hover:!bg-white",
            )}
          >
            Most Viewed
          </Button>
          <Button className="bg-transparent text-secondary underline-offset-2">
            Newest
          </Button>
          <Button className="bg-transparent text-secondary">Nearest</Button>
        </div>
      </div>
    </div>
  );
}
