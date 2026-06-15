import ListningSmallCard from "@/components/app-ui/common/listning/listning-small-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { listing } from "@/lib/actions/fun";
import ShowSimilar from "@/lib/func/show-similar";
import { ListingReturnProps } from "@/types/api";
import { useQuery } from "@tanstack/react-query";

export default function RecommendationsCarousel({
  props,
}: {
  props: ListingReturnProps;
}) {
  const { data } = useQuery({
    queryKey: [`similar-listings-${props.listingId}`],
    queryFn: async ({ pageParam = 0 }) =>
      listing.getListings({
        page: pageParam as number,
        limit: 12,
        search: ShowSimilar({ props: props }),
      }),
  });

  return (
    <div className="* flex max-w-full grow flex-col gap-2 overflow-hidden pb-6 pl-6">
      <div className="flex items-center justify-between gap-6 pr-6">
        <h1 className="text-xl font-[600]">Similar listings</h1>
        <span className="h-0.5 grow bg-button" />
      </div>
      <Carousel
        className="h-full w-full *:h-full"
        opts={{ dragFree: true, align: "start" }}
      >
        <CarouselContent className="h-full">
          {Boolean(data) &&
            data.map((props: ListingReturnProps, index: number) => (
              <CarouselItem className="basis-[364px]" key={index}>
                <ListningSmallCard props={props} variant="simplified" />
              </CarouselItem>
            ))}
        </CarouselContent>
        {/* <CarouselPrevious /> */}
        {/* <CarouselNext /> */}
      </Carousel>
    </div>
  );
}
