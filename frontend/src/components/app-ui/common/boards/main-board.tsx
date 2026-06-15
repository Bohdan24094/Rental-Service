"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ListningCard from "../listning/listning-card";
import { PropagateLoader } from "react-spinners";
import { UUID } from "crypto";
import { ListingReturnProps } from "@/types/api";

export function MainBoard({
  items,
  isEnd,
}: {
  items: (ListingReturnProps & { listingId: UUID })[];
  isEnd: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col overscroll-auto pb-2",
        !items.length && "grow",
      )}
    >
      <div className="sticky top-0 z-10 w-full">
        <div className="absolute left-0 h-[88.8px] w-full rounded-3xl bg-white/100 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),0_-60px_12px_50px_#f5f5f5]" />
      </div>

      <div className="sticky top-0 z-20 mb-6 flex items-center justify-between rounded-3xl bg-white/100 p-6 transition-all">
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

      <section
        className={cn(!items.length && "flex grow items-center justify-center")}
      >
        <div
          className={cn(
            "grid grid-cols-1 gap-6 pb-2 mdl:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
            !items.length && "flex grow items-center justify-center",
          )}
        >
          {items.map((item: ListingProps & { listingId: UUID }, index: any) => (
            <ListningCard key={`listning-card-${index}`} props={item} />
          ))}
          {!isEnd ? (
            <div className="col-start-1 mb-6 flex w-full items-center mdl:col-end-3 lg:col-end-3 xl:col-end-4 2xl:col-end-5">
              <div className="flex w-[calc(100%-16px)] items-center justify-center">
                <PropagateLoader color="#088bf7" />
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
