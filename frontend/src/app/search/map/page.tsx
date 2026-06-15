"use client";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import ListningCard from "@/components/app-ui/common/listning/listning-card";
import MapOverlay from "@/components/app-ui/common/map/map-overlay";
import ListningCardDemo from "@/images/listning-card-demo.png";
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
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PropagateLoader, PuffLoader } from "react-spinners";

export default function SearchMap() {
  const router = useRouter();
  const { width } = useResize();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const scrollArea = useRef<HTMLDivElement>(null);
  const virtualizerContainer = useRef<HTMLDivElement>(null);
  const [searchParamsName, setSearchParamsName] = useState(
    `search-listings-map-${searchParams.toString()}`,
  );
  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } =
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
    if (width >= 1536) return 2; // Desktop XL
    if (width >= 1280) return 2; // Desktop L
    if (width >= 1000) return 1; // Desktop M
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
    <div className="grid w-full grid-rows-1 gap-6 rounded-tl-4xl !pb-0 md:grid-cols-[.4fr_.6fr] lg:grid-cols-[1fr_1fr]">
      <MapOverlay />

      <div className="flex flex-col gap-4">
        <div className="flex w-full items-center justify-between rounded-3xl bg-white p-6 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),0px_62px_62px_0px_rgba(0,_0,_0,_0.04),0px_139px_83px_0px_rgba(0,_0,_0,_0.03)]">
          <span className="flex flex-col gap-0.5">
            <b className="font-[600] text-secondary md:text-base lg:text-lg">
              Apartment
            </b>
            <span className="text-xs font-[400] text-muted-text">
              Sublet, Tel Aviv
            </span>
          </span>
          <SecondaryButton
            className="rounded-lg"
            onClick={() =>
              router.push(`/search/list?${searchParams.toString()}`)
            }
          >
            Show as a list
          </SecondaryButton>
        </div>

        <div className="relative h-full w-full overflow-hidden rounded-t-3xl bg-white shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),0px_62px_62px_0px_rgba(0,_0,_0,_0.04),0px_139px_83px_0px_rgba(0,_0,_0,_0.03)]">
          <span className="pointer-events-none absolute left-0 top-0 z-10 h-12 w-full bg-gradient-to-b from-white/10 from-[0%] to-transparent to-[100%]" />
          <section
            ref={scrollArea}
            className="relative m-6 mb-0 h-full w-[calc(100%-48x)] overflow-y-scroll rounded-t-2xl pb-6"
          >
            <div
              ref={virtualizerContainer}
              style={{ height: `${virtualizer.getTotalSize()}px` }}
              className="grid h-fit min-h-full w-full gap-6 pb-6"
            >
              {!Boolean(data) && (
                <div className="flex h-full w-full items-center justify-center">
                  <PuffLoader size={200} color="#088bf7" />{" "}
                  {/* --primary color*/}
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
                          <div className="grid grid-cols-2 gap-6 mdl:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-2">
                            {item.data.map((subItem) => (
                              <ListningCard
                                props={subItem}
                                variant="simplified"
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
            </div>
          </section>
          <span className="pointer-events-none absolute bottom-0 left-0 z-10 h-12 w-full bg-gradient-to-t from-black/10 from-[0%] to-transparent to-[100%]" />
        </div>
      </div>

      <Image
        className="absolute right-0 top-0 -z-10 h-full w-full object-cover"
        src={ListningCardDemo}
        height={0}
        width={0}
        alt=""
      />
    </div>
  );
}
