"use client";
import Image from "next/image";
import basemap from "@/images/basemap.png";
import pin from "@/svg/map-pin.svg";
import DarkButton from "../buttons/dark-button";
import { useRouter } from "next/navigation";

export function MainpagePlaceholder() {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-10 flex min-w-[302px] max-w-[302px] grow flex-col rounded-3xl bg-white p-1 shadow-[_0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),_0px_246px_99px_0px_rgba(0,_0,_0,_0.01)]">
      <div className="group/map relative flex justify-center overflow-hidden rounded-[20px]">
        <Image
          alt=""
          src={basemap}
          className="object-cover transition-all duration-300 group-hover/map:scale-110"
        />
        <DarkButton
          className="absolute bottom-[26px] pr-6"
          onClick={() => router.push("/search/map")}
        >
          <Image
            alt=""
            src={pin}
            className="object-cover md:h-3 md:w-2.5 lg:h-3.5 lg:w-3"
          />
          <span className="font-[400] text-white md:text-xs lg:text-sm">
            Interactive map view
          </span>
        </DarkButton>
      </div>
      <div className="flex grow flex-col gap-4 p-4">
        <div className="flex h-full w-full items-center justify-center rounded-[16px] bg-[#ECECEC]"></div>
        <div className="flex h-full w-full gap-4 *:h-full *:w-full *:rounded-[16px] *:bg-[#ECECEC]">
          <div></div>
          <div></div>
        </div>
        <div className="flex h-full w-full items-center justify-center rounded-[16px] bg-[#ECECEC]"></div>
      </div>
    </div>
  );
}
