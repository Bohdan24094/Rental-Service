import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import graphs from "@/svg/graphs.svg";
import { ListingReturnProps } from "@/types/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UUID } from "crypto";
import { MapPin, PackagePlus, Pencil, RefreshCw, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import SecondaryButton from "../buttons/secondary-button";
import WrongButton from "../buttons/wrong-button";
import { listing } from "@/lib/actions/fun";

export default function MyListingCard({
  props,
  currentStatus,
  desiredStatus,
}: {
  currentStatus: 0 | 1 | 2;
  desiredStatus: 0 | 1 | 2;
  props: ListingReturnProps;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const patchStatus = useMutation({
    mutationFn: async (id: UUID) =>
      listing.statusUpdate({
        id: id,
        currentStatus: currentStatus,
        desiredStatus: desiredStatus,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`my-query-${currentStatus}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`my-query-${desiredStatus}`],
      });
    },
  });

  const deleteListning = useMutation({
    mutationFn: async (id: UUID) =>
      listing.remove({
        id: id,
        currentStatus: currentStatus,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`my-query-${currentStatus}`],
      });
    },
  });

  const EditSearchParams = new URLSearchParams({
    listingId: props.listingId.toString(),
    status: props.status.toString(),
  });

  return (
    <Card className="flex flex-row rounded-3xl border-none shadow-[0px_62px_62px_0px_#0000000A] md:h-[120px] md:gap-4 lg:h-[135px] lg:gap-6">
      <CardHeader className="max-w-[220px] cursor-pointer p-1 pr-0 md:min-w-[180px] lg:min-w-[220px]">
        <div
          className="h-full w-full rounded-[20px] bg-cover"
          style={{
            backgroundImage: `url(http://localhost:5054/${props.photosUrls.at(0)})`,
          }}
        />
      </CardHeader>
      <CardContent className="min-w-[198px] px-0 py-6">
        <div
          className="flex cursor-pointer flex-col"
          onClick={() => router.push(`/listning/${props.listingId}`)}
        >
          <div className="flex justify-between">
            <div className="flex flex-col items-end">
              <b className="leading-8 text-primary md:text-xl lg:text-2xl">
                {props.price}₪
                <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                  /month
                </span>
              </b>
            </div>
          </div>

          <h1 className="font-[600] leading-[0.8] md:mb-2 md:text-sm lg:mb-3 lg:text-base">
            {`${props.numberOfRooms}rms, ${props.areaM2}m², ${props.floor}/${props.totalFloors} floor.`}
          </h1>

          <span className="flex items-center gap-0.5 text-ellipsis text-nowrap font-[400] text-muted-text md:text-xs lg:text-sm">
            <MapPin size={18} /> {props.location}
          </span>
        </div>
      </CardContent>
      <CardFooter className="ml-auto flex flex-col items-end p-0">
        <div className="flex gap-2 p-4">
          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild>
                <SecondaryButton
                  onClick={() =>
                    props &&
                    router.push(
                      `/create-listing?${EditSearchParams.toString()}`,
                    )
                  }
                  className="md:size-8 lg:size-9"
                >
                  <Pencil
                    fill="black"
                    className="stroke-button md:!size-3.5 lg:!size-4"
                  />
                </SecondaryButton>
              </TooltipTrigger>
              <TooltipContent>
                <p>Edit</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild>
                <SecondaryButton
                  onClick={() => props && patchStatus.mutate(props.listingId)}
                  className="md:size-8 lg:size-9"
                >
                  {patchStatus.isPending ? (
                    <RefreshCw className="animate-spin stroke-primary" />
                  ) : (
                    <PackagePlus className="md:!size-3.5 lg:!size-4" />
                  )}
                </SecondaryButton>
              </TooltipTrigger>
              <TooltipContent>
                <p>{currentStatus === 0 ? "Archive" : "Unarchive"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild>
                <WrongButton
                  onClick={() =>
                    props && deleteListning.mutate(props.listingId)
                  }
                  className="min-w-fit px-2 md:size-8 lg:size-9"
                >
                  {deleteListning.isPending ? (
                    <RefreshCw className="animate-spin stroke-primary" />
                  ) : (
                    <Trash2 className="md:!size-3.5 lg:!size-4" />
                  )}
                </WrongButton>
              </TooltipTrigger>
              <TooltipContent>
                <p>Delete</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <Image src={graphs} className="grow object-contain" alt="" />
      </CardFooter>
    </Card>
  );
}
