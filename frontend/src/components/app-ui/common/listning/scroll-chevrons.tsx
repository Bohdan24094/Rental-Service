import { CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReactNode } from "react";

export default function ScrollChevron({
  children,
  api,
}: {
  children: ReactNode;
  api: CarouselApi | undefined;
}) {
  return (
    <>
      {api?.canScrollPrev() && (
        <button
          onClick={() => api?.scrollPrev()}
          className={cn(
            "absolute left-0 top-0 z-10 flex h-full w-1/3 cursor-pointer items-center justify-center bg-gradient-to-r from-black/50 to-transparent opacity-0 transition-all hover:opacity-100",
            !api?.canScrollPrev() && "hidden",
          )}
        >
          <ChevronLeft
            className="mr-4 rounded-full bg-white/40 stroke-white pr-0.5"
            size={35}
          />
        </button>
      )}
      {children}
      {api?.canScrollNext() && (
        <button
          onClick={() => api?.scrollNext()}
          className={cn(
            "absolute right-0 top-0 z-10 flex h-full w-1/3 cursor-pointer items-center justify-center bg-gradient-to-l from-black/50 to-transparent opacity-0 transition-all hover:opacity-100",
            !api?.canScrollNext() && "hidden",
          )}
        >
          <ChevronRight
            className="ml-4 rounded-full bg-white/40 stroke-white pl-0.5"
            size={35}
          />
        </button>
      )}
    </>
  );
}
