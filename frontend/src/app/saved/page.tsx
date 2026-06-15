"use client";
import FavoritesNav from "@/components/app-ui/common/boards/nav-ui/favorites-nav";
import DarkButton from "@/components/app-ui/common/buttons/dark-button";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import ListningCard from "@/components/app-ui/common/listning/listning-card";
import { FavoritesPlaceholder } from "@/components/app-ui/common/placeholders/favorites-placeholder";
import chunkArray from "@/lib/func/chunk-array";
import DynamicResizeRows from "@/lib/func/dynamic-resize-rows";
import useResize from "@/lib/hooks/useResize";
import createListingSavedInfiniteQueryOptions from "@/lib/queries/createListingSavedInfiniteQueryOptions";
import { cn } from "@/lib/utils";
import FavoritesEmpty from "@/svg/FavoritesEmpty.svg";
import pin from "@/svg/map-pin.svg";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Search } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { PropagateLoader } from "react-spinners";

export default function Saved() {
  const router = useRouter();
  const { width } = useResize();
  const pathname = usePathname();
  const scrollArea = useRef<HTMLDivElement>(null);
  const virtualizerContainer = useRef<HTMLDivElement>(null);

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery(createListingSavedInfiniteQueryOptions(12));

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

  return (
    <div
      ref={scrollArea}
      className="relative flex h-full w-full gap-[35px] overflow-y-scroll rounded-tl-4xl !pb-2 will-change-scroll"
    >
      <div
        className={cn(
          "flex h-full grow flex-col gap-6",
          !(extendedList.length > 1) && "!h-full",
        )}
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        <FavoritesNav />

        <section
          className={cn(
            "relative z-0 flex h-full grow",
            !(extendedList.length > 1) &&
              "flex !h-full grow items-center justify-center",
          )}
          ref={virtualizerContainer}
          style={{ height: `${virtualizer.getTotalSize()}px` }}
        >
          {extendedList.length > 1 ? (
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
                            saved={true}
                            props={subItem}
                            key={subItem.listingId}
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
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-8 pb-10">
              <Image src={FavoritesEmpty} alt="" />
              <p className="text-muted-text md:text-sm lg:text-base">
                You don&apos;t have any liked ads yet. Want to find some?
              </p>
              <span className="flex gap-4 *:w-[179px]">
                <DarkButton onClick={() => router.push("/search/map")}>
                  <Image
                    alt=""
                    src={pin}
                    className="object-cover md:h-3 md:w-2.5 lg:h-3.5 lg:w-3"
                  />
                  <span className="font-[400] text-white md:text-xs lg:text-sm">
                    Search on map
                  </span>
                </DarkButton>
                <PrimaryButton onClick={() => router.push("/search/list")}>
                  <Search className="md:!size-3.5 lg:!size-4" /> Search
                </PrimaryButton>
              </span>
            </div>
          )}
        </section>
      </div>

      <FavoritesPlaceholder />
    </div>
  );
}
