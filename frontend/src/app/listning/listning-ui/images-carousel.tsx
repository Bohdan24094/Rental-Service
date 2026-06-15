"use client";
import CardSettings from "@/components/app-ui/common/listning/card-settings";
import ScrollChevron from "@/components/app-ui/common/listning/scroll-chevrons";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { user } from "@/lib/actions/fun";
import { Agent } from "@/lib/enums/Agent";
import { cn } from "@/lib/utils";
import ellipses from "@/svg/ellipses.svg";
import HeartIcon from "@/svg/heart";
import { ListingReturnProps } from "@/types/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UUID } from "crypto";
import { ImageOff, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ImagesCarousel({
  props,
  saved,
}: {
  saved: boolean;
  props: ListingReturnProps;
}) {
  const queryClient = useQueryClient();
  const [current, setCurrent] = useState(0);
  const [api, setApi] = useState<CarouselApi>();
  const [isSaved, setIsSaved] = useState(saved);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const favoritesMutationAdd = useMutation({
    mutationFn: async (id: UUID) => user.addFromFavorites(id), // твоя функция мутации
    onSuccess: () => {
      // После успешной мутации — сбросить кэш и заново вызвать useQuery
      queryClient.refetchQueries({ queryKey: ["saved-ids"] });
      queryClient.invalidateQueries({ queryKey: ["saved"] });
      setIsSaved(true);
    },
  });

  const favoritesMutationRemove = useMutation({
    mutationFn: async (id: UUID) => user.removeFromFavorites(id), // твоя функция мутации
    onSuccess: () => {
      // После успешной мутации — сбросить кэш и заново вызвать useQuery
      queryClient.refetchQueries({ queryKey: ["saved-ids"] });
      queryClient.invalidateQueries({ queryKey: ["saved"] });
      setIsSaved(false);
    },
  });

  const handleSave = async () => {
    if (
      props &&
      !favoritesMutationAdd.isPending &&
      !favoritesMutationRemove.isPending
    ) {
      if (!isSaved) favoritesMutationAdd.mutate(props.listingId);
      else favoritesMutationRemove.mutate(props.listingId);
    }
  };

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-button">
      <Carousel
        setApi={setApi}
        opts={{ loop: true }}
        className="relative overflow-hidden rounded-t-[22px] bg-gray-50 *:aspect-[89/86]"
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

      <div className="absolute z-10 !m-0 flex h-1 w-full -translate-y-2 flex-row gap-1 px-2">
        {props.photosUrls &&
          props.photosUrls.length > 1 &&
          props.photosUrls.map((_, index) => (
            <button
              key={`scroll-slider-${index}`}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "h-full w-full rounded-full bg-white transition duration-300",
                current === index && "bg-primary",
              )}
            />
          ))}
      </div>
      <Button
        onClick={() => setIsSettingsOpen(true)}
        className="absolute left-0 top-0 z-10 !m-2 h-7 w-7 rounded-full !bg-white p-1.5 opacity-75 transition-all duration-300 hover:opacity-100"
      >
        <Image
          src={ellipses}
          width={0}
          height={0}
          className="object-cover"
          alt=""
        />
      </Button>

      <Button
        onClick={handleSave}
        className="absolute right-0 top-0 z-10 !m-2 h-7 w-7 rounded-full !bg-white p-1.5 opacity-75 transition-all duration-300 hover:opacity-100"
      >
        {favoritesMutationAdd.isPending || favoritesMutationRemove.isPending ? (
          <RefreshCw className="animate-spin stroke-primary" />
        ) : (
          <HeartIcon primary_fill={isSaved ? "#E43B34" : "#ACACAC"} />
        )}
      </Button>

      <CardSettings
        props={props}
        isSettingsOpen={isSettingsOpen}
        setIsSettingsOpen={setIsSettingsOpen}
      />

      <div className="w-full bg-button py-1 text-center text-sm font-[400] capitalize">
        {props && Agent[props.agentsInvolved].toString().replaceAll("-", " ")}
      </div>
      <div className="flex flex-col gap-2 rounded-b-[22px] p-4">
        <div className="flex items-baseline justify-between">
          <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
            Deposit:
          </span>
          <b className="font-[600] md:text-base lg:text-lg">
            {props && props.deposit ? Math.round(props.deposit) + "₪" : "—"}
          </b>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-[600] text-muted-text md:text-sm lg:text-base">
            Rental price:
          </span>
          <b className="font-[600] text-primary md:text-xl lg:text-2xl">
            {props && props.price ? Math.round(props.price) + "₪" : "—"}
          </b>
        </div>
      </div>
    </div>
  );
}
