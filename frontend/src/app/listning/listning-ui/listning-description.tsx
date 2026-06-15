import Badge from "@/components/app-ui/common/badges/badge";
import { cn } from "@/lib/utils";
import area from "@/svg/area.svg";
import bed from "@/svg/bed.svg";
import car from "@/svg/car.svg";
import stairs from "@/svg/stairs.svg";
import { ListingReturnProps } from "@/types/api";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";
import SharePopoverButton from "./share-popover-button";

export default function ListningDescription({
  props,
  isCardOpen,
  setIsCardOpen,
}: {
  isCardOpen: boolean;
  props: ListingReturnProps;
  setIsCardOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="flex flex-col pr-6 pt-6 md:gap-4 lg:gap-5">
      <div className="flex flex-col gap-1">
        <span className="flex items-center justify-between">
          <h1 className="font-[600] md:text-base lg:text-lg">
            The title of the listing
          </h1>
          <SharePopoverButton props={props} />
        </span>

        <span className="font-400 flex items-center gap-1.5 text-muted-text md:text-xs lg:text-sm">
          <MapPin size={17} className="md:w-[15px] lg:w-[17px]" />
          <span>{props?.location}</span>
        </span>
      </div>

      {!isCardOpen ? (
        <div className="flex flex-wrap gap-2 *:*:md:text-xs *:*:lg:text-sm">
          <Badge>
            <Image src={bed} className="md:scale-90 lg:scale-100" alt="" />
            <span className="md:hidden xl:block">
              {props?.numberOfRooms} Rooms
            </span>
            <span className="md:block xl:hidden">{props?.numberOfRooms}</span>
          </Badge>
          <Badge>
            <Image src={car} className="md:scale-90 lg:scale-100" alt="" />
            <span className="md:hidden xl:block">1 Parking</span>
            <span className="md:block xl:hidden">1</span>
          </Badge>
          <Badge>
            <Image src={stairs} className="md:scale-90 lg:scale-100" alt="" />
            <span className="md:hidden xl:block">{props?.floor} Floor</span>
            <span className="md:block xl:hidden">{props?.floor}</span>
          </Badge>
          <Badge>
            <Image src={area} className="md:scale-90 lg:scale-100" alt="" />
            <span className="md:hidden xl:block">
              {props?.areaM2}m<sup>2</sup> Area
            </span>
            <span className="md:block xl:hidden">
              {props?.areaM2}m<sup>2</sup>
            </span>
          </Badge>
        </div>
      ) : null}
      <div className="flex flex-col items-start overflow-hidden">
        <p
          className={cn(
            "font-[400] text-muted-text transition-all will-change-[-webkit-line-clamp] md:text-[13px] lg:text-sm",
            isCardOpen
              ? "md:line-clamp-[14] lg:line-clamp-[15]"
              : "md:line-clamp-[8] lg:line-clamp-[10]",
          )}
        >
          {props?.description}
        </p>
        {!isCardOpen ? (
          <button
            onClick={() => setIsCardOpen((current) => !current)}
            className="font-[500] text-primary underline transition hover:text-blue-700 md:text-[13px] lg:text-sm"
          >
            Show more
          </button>
        ) : null}
      </div>
    </div>
  );
}
