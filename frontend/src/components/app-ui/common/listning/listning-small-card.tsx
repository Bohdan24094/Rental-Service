"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CarouselApi } from "@/components/ui/carousel";
import test from "@/images/test-delete-it-latter.png";
import { cn } from "@/lib/utils";
import ellipses from "@/svg/ellipses.svg";
import HeartIcon from "@/svg/heart";
import { ListingReturnProps } from "@/types/api";
import { ImageOff, MapPin, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import CardSettings from "./card-settings";
import favorites from "@/lib/mutation/favorites";

export default function ListningSmallCard({
  props,
  variant = "base",
}: {
  props: ListingReturnProps;
  variant?: "base" | "simplified" | undefined;
}) {
  const [current, setCurrent] = useState(0);

  const router = useRouter();
  const [isSaved, setIsSaved] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const { favoritesAdd, favoritesRemove } = favorites({
    addOpt: { onSuccess: () => setIsSaved(true) },
    removeOpt: { onSuccess: () => setIsSaved(false) },
  });

  const handleSave = async () => {
    if (!favoritesAdd.isPending && !favoritesRemove.isPending) {
      if (!isSaved) favoritesAdd.mutate(props?.listingId);
      else favoritesRemove.mutate(props?.listingId);
    }
  };

  return (
    <Card
      style={{
        backgroundSize: "cover",
        backgroundImage: `url(http://localhost:5054${props.photosUrls[current] || ""})`,
      }}
      onClick={() =>
        setCurrent((current) =>
          current < props.photosUrls.length - 1 ? current + 1 : 0,
        )
      }
      className={cn(
        "relative flex h-full w-[340px] cursor-pointer flex-col gap-2 overflow-hidden rounded-3xl bg-gray-100 bg-center transition-all duration-500",
        // variant === "simplified" && "",
        variant === "base" &&
          "shadow-[3px_2px_8px_0px_rgba(3,_80,_167,_0.07),_12px_7px_14px_0px_rgba(3,_80,_167,_0.06),_28px_15px_19px_0px_rgba(3,_80,_167,_0.05),_49px_27px_22px_0px_rgba(3,_80,_167,_0.01)] transition duration-300",
      )}
    >
      <CardContent className="z-10 flex grow flex-col justify-end gap-3 p-3 pt-0">
        <Button
          onClick={() => setIsSettingsOpen(true)}
          className="absolute left-0 top-0 z-10 !m-3 h-7 w-7 rounded-full !bg-white p-1.5 opacity-75 transition-all duration-300 hover:opacity-100"
        >
          <Image
            alt=""
            width={0}
            height={0}
            src={ellipses}
            className="object-cover"
          />
        </Button>

        <Button
          onClick={handleSave}
          className="absolute right-0 top-0 z-10 !m-3 h-7 w-7 rounded-full !bg-white p-1.5 opacity-75 transition-all duration-300 hover:opacity-100"
        >
          {favoritesAdd.isPending || favoritesRemove.isPending ? (
            <RefreshCw className="animate-spin stroke-primary" />
          ) : (
            <HeartIcon primary_fill={isSaved ? "#E43B34" : "#ACACAC"} />
          )}
        </Button>

        <div
          onClick={(event) => {
            router.push(`/listning/${props.listingId}`);
            event.stopPropagation();
          }}
          className="flex flex-col rounded-2xl bg-white p-4"
        >
          <div className="flex items-center justify-between *:flex *:w-fit *:items-center *:gap-2 *:font-[400] *:text-muted-text">
            <div className="flex flex-col items-end">
              <b className="leading-8 text-primary md:text-lg lg:text-xl">
                {props?.price}₪
                <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                  /month
                </span>
              </b>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <h1 className="flex items-center gap-4 md:text-sm lg:text-base">
              <span className="text-nowrap font-[600]">
                {`${props?.numberOfRooms} rms, ${props?.areaM2}m², ${props?.floor} floor.`}
              </span>
            </h1>
          </div>
        </div>
      </CardContent>

      {!Boolean(props.photosUrls.length) ? (
        <div className="absolute left-0 top-0 z-0 flex h-full w-full items-center justify-center">
          <ImageOff size={64} className="stroke-[1.6] text-gray-400" />
        </div>
      ) : null}

      <CardSettings
        props={props}
        isSettingsOpen={isSettingsOpen}
        setIsSettingsOpen={setIsSettingsOpen}
      />
    </Card>
  );
}
