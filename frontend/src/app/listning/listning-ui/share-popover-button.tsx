import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import SharePopover from "@/components/app-ui/common/listning/share-popover";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import share2 from "@/svg/share2.svg";
import { ListingReturnProps } from "@/types/api";
import Image from "next/image";

export default function SharePopoverButton({
  props,
}: {
  props: ListingReturnProps;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <SecondaryButton className="rounded-full bg-button pb-[7px] pl-[7px] pr-[9px] pt-2 md:!h-8 md:!min-w-8 lg:!h-9 lg:!min-w-9">
          <Image
            alt=""
            src={share2}
            className="md:h-3.5 md:w-3.5 lg:h-4 lg:w-4"
          />
        </SecondaryButton>
      </PopoverTrigger>
      <PopoverContent
        className="aspect-square w-48 rounded-3xl p-0"
        align="end"
      >
        <SharePopover open props={props} className="!p-2.5" />
      </PopoverContent>
    </Popover>
  );
}
