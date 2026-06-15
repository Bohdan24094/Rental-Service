import { infiniteQueryOptions } from "@tanstack/react-query";
import { UUID } from "crypto";
import getListings from "@/lib/actions/listing/get-listings";
import { ListingProps } from "@/types/api";

interface ListingPropsReturnType extends ListingProps {
  listingId: UUID;
}

export default function createListingInfiniteGetQueryOptions({
  name,
  search,
  limit = 12,
}: {
  name: string;
  limit: number;
  search?: string;
}) {
  return infiniteQueryOptions<ListingPropsReturnType[]>({
    queryKey: [name],
    queryFn: async ({ pageParam = 0 }) =>
      getListings({ page: pageParam as number, limit: limit, search: search }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < limit) return undefined;
      return allPages.length;
    },
  });
}
