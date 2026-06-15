import { cn } from "@/lib/utils";
import {
  FacebookShareButton,
  InstapaperShareButton,
  TelegramShareButton,
  WhatsappShareButton,
} from "next-share";

import facebook from "@/svg/facebook-logo.svg";
import instagram from "@/svg/instagram-logo.svg";
import telegram from "@/svg/telegram.svg";
import whatsapp from "@/svg/whatsapp.svg";
import { ListingReturnProps } from "@/types/api";
import Image from "next/image";
import { Dispatch, HTMLAttributes, SetStateAction } from "react";

export default function SharePopover({
  open,
  props,
  close,
  className,
  ...rest
}: {
  open: boolean;
  props: ListingReturnProps;
  close?: Dispatch<SetStateAction<boolean>>;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      inert={!open}
      className={cn(
        "!grid !h-[0%] !cursor-default grid-cols-2 !gap-2 overflow-hidden border-none !py-0 opacity-0 !brightness-100",
        "w-full *:flex *:h-full *:items-center *:justify-center *:overflow-hidden *:rounded-md *:shadow-[0_0_5px_5px_rgba(0,_0,_0,_0.05)] [&_img]:*:focus-visible:*:opacity-100 [&_img]:*:focus-visible:*:invert",
        "[&>:nth-child(1)]:rounded-tl-2xl focus-visible:[&>:nth-child(1)]:!bg-green-400",
        "[&>:nth-child(2)]:rounded-tr-2xl focus-visible:[&>:nth-child(2)]:!bg-blue-500",
        "[&>:nth-child(3)]:rounded-bl-2xl focus-visible:[&>:nth-child(3)]:!bg-sky-400",
        "[&>:nth-child(4)]:rounded-br-2xl focus-visible:[&>:nth-child(4)]:!bg-rose-500",
        open && "!h-[100%] border-y !py-3.5 opacity-100",
        !open && "pointer-events-none",
        className,
      )}
      {...rest}
    >
      <WhatsappShareButton
        onClick={() => close && close(false)}
        url={`${window.location.origin}/listning/${props.listingId}`}
        title={`${props?.numberOfRooms} rms, ${props?.areaM2}m², ${props?.floor} floor. - Check out this listing!`}
      >
        <div className="flex h-full w-full items-center justify-center transition-all duration-300 hover:bg-green-400 [&_img]:hover:opacity-100 [&_img]:hover:invert">
          <Image
            alt=""
            src={whatsapp}
            className="h-8 opacity-50 transition-all duration-300"
          />
        </div>
      </WhatsappShareButton>

      <FacebookShareButton
        onClick={() => close && close(false)}
        url={`${window.location.origin}/listning/${props.listingId}`}
        title={`${props?.numberOfRooms} rms, ${props?.areaM2}m², ${props?.floor} floor. - Check out this listing!`}
        hashtag={"#shutafim"}
      >
        <div className="flex h-full w-full items-center justify-center transition-all duration-300 hover:bg-blue-500 [&_img]:hover:opacity-100 [&_img]:hover:invert">
          <Image
            alt=""
            src={facebook}
            className="h-8 opacity-50 transition-all duration-300"
          />
        </div>
      </FacebookShareButton>
      <TelegramShareButton
        onClick={() => close && close(false)}
        url={`${window.location.origin}/listning/${props.listingId}`}
        title={`${props?.numberOfRooms} rms, ${props?.areaM2}m², ${props?.floor} floor. - Check out this listing!`}
      >
        <div className="flex h-full w-full items-center justify-center transition-all duration-300 hover:bg-sky-400 [&_img]:hover:opacity-100 [&_img]:hover:invert">
          <Image
            alt=""
            src={telegram}
            className="h-8 opacity-50 transition-all duration-300"
          />
        </div>
      </TelegramShareButton>
      <InstapaperShareButton
        onClick={() => close && close(false)}
        url={`${window.location.origin}/listning/${props.listingId}`}
        title={`${props?.numberOfRooms} rms, ${props?.areaM2}m², ${props?.floor} floor. - Check out this listing!`}
      >
        <div className="flex h-full w-full items-center justify-center transition-all duration-300 hover:bg-rose-500 [&_img]:hover:opacity-100 [&_img]:hover:invert">
          <Image
            alt=""
            src={instagram}
            className="h-8 opacity-50 transition-all duration-300"
          />
        </div>
      </InstapaperShareButton>
    </div>
  );
}
