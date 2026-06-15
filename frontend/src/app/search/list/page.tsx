"use client";
import SearchListNav from "@/components/app-ui/common/boards/nav-ui/search-list-nav";
import ListningCard from "@/components/app-ui/common/listning/listning-card";
import { SearchpagePlaceholder } from "@/components/app-ui/common/placeholders/searchpage-placeholder";
import { user } from "@/lib/actions/fun";

import chunkArray from "@/lib/func/chunk-array";
import DynamicResizeRows from "@/lib/func/dynamic-resize-rows";
import useResize from "@/lib/hooks/useResize";
import createListingInfiniteGetQueryOptions from "@/lib/queries/createListingInfiniteGetQueryOptions";
import { cn } from "@/lib/utils";
import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { UUID } from "crypto";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PropagateLoader, PuffLoader } from "react-spinners";

export default function SearchList() {
  const { width } = useResize();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const scrollArea = useRef<HTMLDivElement>(null);
  const virtualizerContainer = useRef<HTMLDivElement>(null);
  const [searchParamsName, setSearchParamsName] = useState(
    `search-listings-list-${searchParams.toString()}`,
  );

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } =
    useInfiniteQuery(
      createListingInfiniteGetQueryOptions({
        limit: 12,
        search: window.location.search,
        name: searchParamsName,
      }),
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
      ...chunkArray(
        data?.pages.flatMap((page: any[]) => page) || [],
        chunkSize,
      ).map((item) => ({ type: "card", data: item })), // index 2+
      { type: "loader", data: [{}] }, // index 1
    ];
  }, [data, chunkSize]);

  const virtualizer = useVirtualizer({
    overscan: 5,
    horizontal: false,
    count: extendedList.length ?? 0,
    getScrollElement: () => scrollArea.current,
    estimateSize: (index) => {
      switch (extendedList[index].type) {
        case "card":
          return 324;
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

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: [searchParamsName] });
    setSearchParamsName(`search-listings-${searchParams.toString()}`);
  }, [searchParams]);

  return (
    <div
      ref={scrollArea}
      className="relative flex h-full w-full gap-[35px] overflow-y-scroll rounded-tl-4xl !pb-2 will-change-scroll"
    >
      <div
        className="flex h-fit min-h-full grow flex-col gap-6"
        style={data && { height: `${virtualizer.getTotalSize()}px` }}
      >
        <SearchListNav />

        <section
          ref={virtualizerContainer}
          className={cn(
            "relative z-0 flex h-full grow",
            !(extendedList.length > 1) &&
              "flex !h-full grow items-center justify-center",
          )}
          style={{ height: `${virtualizer.getTotalSize()}px` }}
        >
          {!Boolean(data) && (
            <div className="flex h-full w-full items-center justify-center">
              <PuffLoader size={200} color="#088bf7" /> {/* --primary color*/}
            </div>
          )}
          {extendedList.length > 1 && (
            <>
              {virtualizer.getVirtualItems().map((virtualItem) => {
                const item = extendedList[virtualItem.index];
                if (!item.data.length) return null;
                return (
                  <div
                    key={virtualItem.index}
                    className={cn(
                      "absolute w-full transition-all will-change-transform",
                      item.type === "loader" && !hasNextPage && "hidden",
                    )}
                    data-index={virtualItem.index}
                    style={{
                      transform: `translateY(${virtualItem.start}px)`,
                      height: `${virtualItem.size}px`,
                    }}
                  >
                    {item.type === "card" && (
                      <div className="grid grid-cols-3 gap-6 mdl:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                        {item.data.map((subItem) => (
                          <ListningCard
                            props={subItem}
                            key={subItem.listingId}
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
            </>
          )}
        </section>
      </div>
      <SearchpagePlaceholder />
    </div>
  );
}
