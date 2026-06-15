import { ListingProps } from "@/types/api";
import { infiniteQueryOptions } from "@tanstack/react-query";
import { UUID } from "crypto";
import getSaved from "@/lib/actions/user/get-saved";

interface ListingPropsReturnType extends ListingProps {
  listingId: UUID;
}

export default function createListingSavedInfiniteQueryOptions(limit = 12) {
  return infiniteQueryOptions<ListingPropsReturnType[]>({
    queryKey: ["saved"],
    queryFn: async ({ pageParam = 0 }) =>
      getSaved({ page: pageParam as number, limit: limit }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < limit) return undefined;
      return allPages.length;
    },
  });
}
