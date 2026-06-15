// import { ListingProps } from "@/types/api";
// import { infiniteQueryOptions } from "@tanstack/react-query";
// import { UUID } from "crypto";
// import { listing } from "@/lib/actions/fun";

// interface ListingPropsReturnType extends ListingProps {
//   listingId: UUID;
// }

// export default function createUserListingsInfiniteQueryOptions(limit = 12) {
//   return infiniteQueryOptions<ListingPropsReturnType[]>({
//     queryKey: ["my-listnings"],
//     queryFn: async ({ pageParam = 0 }) =>
//       listing.getMyListings({ page: pageParam as number, limit: limit }),
//     initialPageParam: 0,
//     getNextPageParam: (lastPage, allPages) => {
//       if (lastPage.length < limit) return undefined;
//       return allPages.length;
//     },
//   });
// }
