"use client";
import StandartNav from "@/components/app-ui/common/boards/nav-ui/standart-nav";
import { MainpageCarousel } from "@/components/app-ui/common/carousels/mainpage-carousel";
import ListningCard from "@/components/app-ui/common/listning/listning-card";
import { MainpagePlaceholder } from "@/components/app-ui/common/placeholders/mainpage-placeholder";
import { user } from "@/lib/actions/fun";
import chunkArray from "@/lib/func/chunk-array";
import DynamicResizeRows from "@/lib/func/dynamic-resize-rows";
import useResize from "@/lib/hooks/useResize";
import createListingInfiniteGetQueryOptions from "@/lib/queries/createListingInfiniteGetQueryOptions";
import { cn } from "@/lib/utils";
import { ListingReturnProps } from "@/types/api";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { UUID } from "crypto";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { PropagateLoader } from "react-spinners";

export default function Main() {
  const { width } = useResize();
  const pathname = usePathname();
  const scrollArea = useRef<HTMLDivElement>(null);
  const virtualizerContainer = useRef<HTMLDivElement>(null);

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery(
      createListingInfiniteGetQueryOptions({ name: "listings", limit: 12 }),
    );

  const liked = useQuery({
    queryKey: ["saved-ids"],
    queryFn: async () => await user.getSavedIds(),
    placeholderData: [],
  });

  const chunkSize = useMemo(() => {
    if (width >= 1536) return 4; // Desktop XL
    if (width >= 1280) return 3; // Desktop L
    if (width >= 1000) return 2; // Desktop M
    return 1; // Mobile
  }, [width]);

  const extendedList = useMemo(() => {
    return [
      { type: "carousel", data: [{}] }, // index 0
      { type: "header", data: [{}] }, // index 1
      ...chunkArray(
        data?.pages.flatMap((page: any[]) => page) || [],
        chunkSize,
      ).map((item) => ({ type: "card", data: item })), // index 2+
      { type: "loader", data: [{}] }, // index 1
    ];
  }, [data, chunkSize]);

  const virtualizer = useVirtualizer({
    overscan: 2,
    horizontal: false,
    count: extendedList.length ?? 0,
    getScrollElement: () => scrollArea.current,
    estimateSize: (index) => {
      switch (extendedList[index].type) {
        case "carousel":
          return 329;
        case "header":
          return 112.79;
        case "loader":
          return 31;
        default:
          return 324;
      }
    },
  });

  const virtualItem = virtualizer.getVirtualItems();

  useLayoutEffect(() => {
    DynamicResizeRows(virtualizer, virtualizerContainer, virtualItem);
  }, [virtualItem, width, pathname]);

  // useScrollProgress(virtualizer, scrollMarkKey);

  useEffect(() => {
    const lastItem = virtualItem[virtualItem.length - 1];
    if (!hasNextPage || isFetchingNextPage || !lastItem) return;
    if (lastItem.index >= extendedList.length - 1) fetchNextPage();
  }, [
    virtualItem,
    hasNextPage,
    extendedList,
    fetchNextPage,
    isFetchingNextPage,
  ]);

  return (
    <div
      ref={scrollArea}
      className="relative flex h-full min-h-full w-full gap-8 overflow-hidden overflow-y-scroll rounded-tl-4xl !pb-2 will-change-scroll"
    >
      <section
        className={cn(
          "relative z-0 flex h-full grow",
          !extendedList.length && "flex grow items-center justify-center",
        )}
        ref={virtualizerContainer}
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        <div
          className="pointer-events-none absolute left-0 top-[329px] z-10 flex w-full"
          style={{ height: `${virtualizer.getTotalSize() - 329}px` }}
        >
          <StandartNav className="pointer-events-auto sticky top-0 h-fit" />
        </div>

        {virtualizer.getVirtualItems().map((virtualItem) => {
          const item = extendedList?.[virtualItem.index];
          if (!item.data.length) return null;
          return (
            <div
              key={virtualItem.index}
              className={cn(
                "absolute w-full will-change-[height,_transform]",
                item.type === "loader" && !hasNextPage && "hidden",
                item.type === "carousel" && "z-20",
              )}
              data-index={virtualItem.index}
              style={{
                transform: `translateY(${virtualItem.start}px)`,
                height: `${virtualItem.size}px`,
              }}
            >
              {item.type === "carousel" && <MainpageCarousel />}
              {item.type === "header" && <div className="h-[89px]" />}
              {item.type === "card" && (
                <div className="grid grid-cols-3 gap-6 mdl:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                  {item.data.map((subItem: ListingReturnProps, subIndex) => (
                    <ListningCard
                      key={subIndex}
                      props={subItem}
                      saved={Boolean(
                        (liked.data as Array<UUID>).find(
                          (id) => id === subItem.listingId,
                        ),
                      )}
                    />
                  ))}
                </div>
              )}
              {item.type === "loader" && (
                <>
                  {hasNextPage ? (
                    <div className="my-auto flex w-full items-center">
                      <div className="flex w-[calc(100%-16px)] items-center justify-center">
                        <PropagateLoader color="#088bf7" />
                      </div>
                    </div>
                  ) : null}
                </>
              )}
            </div>
          );
        })}
      </section>

      <MainpagePlaceholder />
    </div>
  );
}
