"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import favorites from "@/lib/mutation/favorites";
import { cn } from "@/lib/utils";
import ellipses from "@/svg/ellipses.svg";
import HeartIcon from "@/svg/heart";
import { ListingReturnProps } from "@/types/api";
import { useQueryClient } from "@tanstack/react-query";
import {
  DoorClosed,
  Dumbbell,
  ImageOff,
  LucideParkingSquare,
  MapPin,
  PawPrint,
  RefreshCw,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import CardSettings from "./card-settings";
import ScrollChevron from "./scroll-chevrons";

export default function ListningCard({
  props,
  saved = false,
  variant = "base",
  ...rest
}: {
  saved?: boolean;
  props: ListingReturnProps;
  variant?: "base" | "simplified" | undefined;
} & React.HTMLAttributes<HTMLDivElement>) {
  const queryClient = useQueryClient();
  const [current, setCurrent] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  const router = useRouter();
  const [isSaved, setIsSaved] = useState(saved);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const { favoritesAdd, favoritesRemove } = favorites({
    addOpt: { onSuccess: () => setIsSaved(true) },
    removeOpt: { onSuccess: () => setIsSaved(false) },
  });

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const handleSave = async () => {
    if (!favoritesAdd.isPending && !favoritesRemove.isPending) {
      if (!isSaved) favoritesAdd.mutate(props?.listingId);
      else favoritesRemove.mutate(props?.listingId);
    }
  };

  return (
    <Card
      {...rest}
      className={cn(
        "relative flex h-fit w-full flex-col gap-2 overflow-hidden rounded-3xl",
        variant === "simplified" && "",
        variant === "base" &&
          "border-none shadow-[3px_7px_14px_0px_rgba(3,_80,_167,_0.1)] transition duration-300",
      )}
    >
      <CardHeader className="relative m-[2px] flex flex-col p-0">
        <Carousel
          setApi={setApi}
          opts={{ loop: true }}
          className="overflow-hidden rounded-[22px] bg-gray-100 *:aspect-[90/55]"
        >
          <ScrollChevron api={api}>
            <CarouselContent className="m-0 h-full w-full *:p-0">
              {Boolean(props.photosUrls.length) ? (
                props.photosUrls.map((url) => (
                  <CarouselItem
                    key={url.toString()}
                    className="bg-cover"
                    style={{
                      backgroundImage: `url(${new URL(`http://localhost:5054${url}`)})`,
                    }}
                  />
                ))
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <ImageOff size={48} className="stroke-[1.7] text-gray-400" />
                </div>
              )}
            </CarouselContent>
          </ScrollChevron>
        </Carousel>

        <Button
          onClick={() => setIsSettingsOpen(true)}
          className="absolute left-0 top-0 z-10 !m-1.5 h-7 w-7 rounded-full !bg-white p-1.5 opacity-75 transition-all duration-300 hover:opacity-100"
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
          className="absolute right-0 top-0 z-10 !m-1.5 h-7 w-7 rounded-full !bg-white p-1.5 opacity-75 transition-all duration-300 hover:opacity-100"
        >
          {favoritesAdd.isPending || favoritesRemove.isPending ? (
            <RefreshCw className="animate-spin stroke-primary" />
          ) : (
            <HeartIcon primary_fill={isSaved ? "#E43B34" : "#ACACAC"} />
          )}
        </Button>

        <div className="absolute bottom-1 left-1 z-10 flex items-center gap-2 rounded-full bg-white px-[10px] md:h-8 lg:h-10">
          <Dumbbell className="md:size-[18px] lg:size-5" />
          <span className="rounded-full border-2 border-muted-text opacity-60" />
          <PawPrint className="md:size-[18px] lg:size-5" />
          <span className="rounded-full border-2 border-muted-text opacity-60" />
          <DoorClosed className="md:size-[18px] lg:size-5" />
          <span className="rounded-full border-2 border-muted-text opacity-60" />
          <LucideParkingSquare className="md:size-[18px] lg:size-5" />
        </div>
      </CardHeader>

      <CardContent className="flex grow cursor-pointer flex-col justify-between gap-2 px-6 pb-3 pt-0">
        <div className="z-10 !m-0 flex h-1 flex-row gap-1">
          {props.photosUrls &&
            props.photosUrls.length > 1 &&
            props.photosUrls.map((_, index) => (
              <button
                key={`scroll-slider-${index}`}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "h-full w-full rounded-full bg-[#D9D9D9] transition duration-300",
                  current === index && "bg-primary",
                )}
              />
            ))}
        </div>

        <div
          className="flex flex-col"
          onClick={() => {
            router.push(`/listning/${props.listingId}`);
          }}
        >
          <div className="flex justify-between">
            <div className="flex flex-col items-end">
              <b className="leading-8 text-primary md:text-xl lg:text-2xl">
                {props?.price}₪
                <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                  /month
                </span>
              </b>
            </div>
          </div>

          <h1 className="font-[600] leading-[0.8] md:mb-1 md:text-sm lg:mb-2 lg:text-base">
            {`${props?.numberOfRooms} rms, ${props?.areaM2}m², ${props?.floor} floor.`}
          </h1>

          <span className="flex items-start gap-0.5 text-ellipsis text-nowrap font-[400] text-muted-text md:text-xs lg:text-sm">
            <MapPin size={18} className="-translate-y-0.5" />
            <span>{props?.location}</span>
            {/* Tel-Aviv, Dizengoff 1 */}
          </span>
        </div>
      </CardContent>

      <CardSettings
        props={props}
        isSettingsOpen={isSettingsOpen}
        setIsSettingsOpen={setIsSettingsOpen}
      />
    </Card>
  );
}
