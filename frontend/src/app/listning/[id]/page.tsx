"use client";
import DarkButton from "@/components/app-ui/common/buttons/dark-button";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import MapOverlay from "@/components/app-ui/common/map/map-overlay";
import ListningCardDemo from "@/images/listning-card-demo.png";
import { listing, user } from "@/lib/actions/fun";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { UUID } from "crypto";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PuffLoader } from "react-spinners";
import ImagesCarousel from "../listning-ui/images-carousel";
import ListningAccording from "../listning-ui/listning-according";
import ListningDescription from "../listning-ui/listning-description";
import RecommendationsCarousel from "../listning-ui/recommendations-carousel";

export default function Listing() {
  const { id }: { id: UUID } = useParams();
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [defaultAccording, setDefaultAccording] = useState<Array<string>>([]);

  const { data } = useQuery({
    queryKey: [`listning-${id}`],
    queryFn: async () => await listing.getListingById({ id: id, status: 0 }),
  });

  const liked = useQuery({
    queryKey: ["saved-ids"],
    queryFn: async () => await user.getSavedIds(),
    placeholderData: [],
  });

  useEffect(() => {
    isCardOpen
      ? setTimeout(() => setDefaultAccording(["about-apartment"]), 400)
      : setDefaultAccording([]);
  }, [isCardOpen]);

  return (
    <div
      className={cn(
        "grid w-full grid-rows-1 rounded-tl-4xl !pb-0 !pr-0 transition-all duration-300 will-change-[grid-template-columns_gap]",
        isCardOpen
          ? "grid-cols-[0%_100%] gap-0"
          : "grid-cols-[calc(50%-12px)_calc(50%-12px)] gap-6",
      )}
    >
      <MapOverlay isCardOpen={isCardOpen} />

      <section
        className={cn(
          "relative mb-8 grid max-h-full rounded-l-3xl bg-white shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),_0px_246px_99px_0px_rgba(0,_0,_0,_0.01)] transition-all duration-300 will-change-[grid-template-columns]",
          isCardOpen ? "grid-cols-[60%_40%]" : "grid-cols-[100%_0%]",
        )}
      >
        {Boolean(data) ? (
          <>
            <PrimaryButton
              onClick={() => setIsCardOpen((current) => !current)}
              className={cn(
                "absolute left-0 top-1/2 -translate-x-[61%] -translate-y-1/2 -rotate-90 px-5 transition-all will-change-[opacity]",
                isCardOpen && "pointer-events-none opacity-0",
              )}
            >
              Click to show more details
            </PrimaryButton>
            <div className="relative flex !max-w-full flex-col gap-4">
              <div
                className={cn(
                  "grid gap-6 overflow-hidden md:h-fit md:grid-cols-[224px_1fr] lg:grid-cols-[267px_1fr]",
                )}
              >
                <div className="flex h-fit flex-col gap-2 pl-6 pt-6">
                  <ImagesCarousel
                    props={data}
                    saved={Boolean(
                      (liked.data as Array<UUID>).find(
                        (id) => id === data?.listingId || 0,
                      ),
                    )}
                  />

                  <div className="flex gap-2 *:w-full *:min-w-[unset] *:px-0">
                    <DarkButton>Message</DarkButton>
                    <PrimaryButton>Contacts</PrimaryButton>
                  </div>
                </div>

                <ListningDescription
                  props={data}
                  isCardOpen={isCardOpen}
                  setIsCardOpen={setIsCardOpen}
                />
              </div>

              <RecommendationsCarousel props={data} />
            </div>

            <ListningAccording
              props={data}
              setIsCardOpen={setIsCardOpen}
              defaultAccording={defaultAccording}
              setDefaultAccording={setDefaultAccording}
            />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <PuffLoader size={200} color="#088bf7" />
          </div>
        )}
      </section>

      <Image
        className="absolute right-0 top-0 -z-10 h-full w-full object-cover"
        src={ListningCardDemo}
        height={0}
        width={0}
        alt=""
      />
    </div>
  );
}
