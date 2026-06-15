"use client";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import {
  StepItem,
  StepperApi,
  StepProps,
} from "@/components/app-ui/common/stepper/stepper";
import rental from "@/images/rental.png";
import sublet from "@/images/sublet.png";
import { cn } from "@/lib/utils";
import { ListingFormContext } from "@/context/create-listing-form-context";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { useStore } from "@/lib/store";

export default function FirstStep({ defaultProps }: StepProps) {
  const router = useRouter();
  const { setSettingsPage } = useStore();
  const stpperApi = useContext(StepperApi);
  const [rentalType, setRentalType] = useState("rental");
  const { setValue, UpdateDefultValues } = useContext(ListingFormContext);

  return (
    <StepItem className="relative grid h-full grid-cols-2 grid-rows-[1fr,89px] gap-8 *:relative *:flex *:cursor-pointer *:overflow-hidden *:rounded-3xl *:bg-white *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D,0px_139px_83px_0px_#00000008,0px_246px_99px_0px_#00000003]">
      <div
        onClick={() => {
          setRentalType("rental");
          setValue("rentalType", "rental");
        }}
        className="relative flex flex-col justify-end overflow-hidden rounded-3xl"
      >
        <Image
          alt=""
          src={rental}
          layout="fill"
          objectFit="cover"
          className="absolute"
        />

        <div
          className={cn(
            "absolute flex w-full flex-col justify-start rounded-3xl bg-black/50 backdrop-blur-sm transition-all duration-300 md:h-[80px] lg:h-[90px]",
            rentalType === "rental" && "md:h-full lg:h-full",
          )}
        >
          <div
            className={cn(
              "z-10 flex items-center justify-between rounded-2xl transition-all duration-300 md:p-5 lg:p-6",
              rentalType === "rental" && "m-6 bg-white pl-6 text-black md:p-3",
            )}
          >
            <span
              className={cn(
                "font-[600] text-white transition-all duration-300 md:text-2xl lg:text-3xl",
                rentalType === "rental" && "text-black",
              )}
            >
              Rental
            </span>
            <PrimaryButton
              onClick={() => {
                stpperApi.Next();
                UpdateDefultValues();
              }}
              className={cn(
                "pointer-events-none pl-2 pr-4 opacity-0 transition-all duration-300 *:w-full md:h-9 md:min-w-[128px] lg:h-10 lg:min-w-[158px]",
                rentalType === "rental" && "pointer-events-auto opacity-100",
              )}
            >
              <span className="flex w-full items-center justify-center">
                Continue
                <ChevronRight className="absolute right-2 !w-6 md:!h-5 lg:!h-6" />
              </span>
            </PrimaryButton>
          </div>

          <span className="px-6 text-left font-[300] tracking-wider text-white md:text-sm md:leading-[22px] lg:text-base lg:leading-[26px]">
            Ready to list your property? Begin by providing essential details to
            get your space noticed. Start with the basics: location, property
            type, and rental terms. This information helps match your listing
            with the right renters from the very beginning. Let’s get started!
          </span>
        </div>
      </div>
      <div
        onClick={() => {
          setRentalType("sublet");
          setValue("rentalType", "sublet");
        }}
        className="relative flex flex-col justify-end overflow-hidden rounded-3xl"
      >
        <Image
          alt=""
          src={sublet}
          layout="fill"
          objectFit="cover"
          className="absolute"
        />
        <div
          className={cn(
            "absolute flex w-full flex-col justify-start rounded-3xl bg-black/50 backdrop-blur-sm transition-all duration-300 md:h-[80px] lg:h-[90px]",
            rentalType === "sublet" && "md:h-full lg:h-full",
          )}
        >
          <div
            className={cn(
              "z-10 flex items-center justify-between rounded-2xl transition-all duration-300 md:p-5 lg:p-6",
              rentalType === "sublet" && "m-6 bg-white pl-6 text-black md:p-3",
            )}
          >
            <span
              className={cn(
                "font-[600] text-white transition-all duration-300 md:text-2xl lg:text-3xl",
                rentalType === "sublet" && "text-black",
              )}
            >
              Sublet+
            </span>
            <PrimaryButton
              onClick={() => {
                stpperApi.Next();
                UpdateDefultValues();
              }}
              className={cn(
                "pointer-events-none pl-2 pr-4 opacity-0 transition-all duration-300 *:w-full md:h-9 md:min-w-[128px] lg:h-10 lg:min-w-[158px]",
                rentalType === "sublet" && "pointer-events-auto opacity-100",
              )}
            >
              <span className="flex w-full items-center justify-center">
                Continue
                <ChevronRight className="absolute right-2 !w-6 md:!h-5 lg:!h-6" />
              </span>
            </PrimaryButton>
          </div>

          <span className="px-6 text-left font-[300] tracking-wider text-white md:text-sm md:leading-[22px] lg:text-base">
            Need to sublet your place? Start here to make your space available
            temporarily. Share the essentials: location, duration, and terms, so
            potential renters know what to expect. Perfect for short-term stays
            or seasonal leases—let’s connect you with someone looking for just
            the right fit!
          </span>
        </div>
      </div>
      <div className="col-start-1 col-end-3 flex h-full flex-row items-center gap-6 px-8 py-6">
        <SecondaryButton
          className="flex w-fit"
          onClick={() => {
            setSettingsPage("my-listings");
            router.push("/settings");
          }}
        >
          <ChevronLeft /> My listing
        </SecondaryButton>
        <h2>To manage your listings, go back to the page</h2>
      </div>
    </StepItem>
  );
}
