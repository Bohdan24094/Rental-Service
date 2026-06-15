"use client";

import FAQsIcon from "@/svg/FAQs";
import HeartIcon from "@/svg/heart";
import HomeIcon from "@/svg/home";
import SettingsIcon from "@/svg/settings";
import { usePathname } from "next/navigation";
import AccountPopover from "./account-popover";
import CustomLinkItem from "./custom-link-item";

const LeftNavArea = ({
  pageSize,
}: {
  pageSize: { width: number; height: number };
}) => {
  const path = usePathname();
  const isThisPage = (pathname: string): boolean => path === pathname;

  return (
    <div className="absolute z-40 flex h-full bg-transparent">
      <nav className="z-30 flex h-full w-20 flex-col items-center justify-center overflow-hidden rounded-b-4xl py-32">
        <div className="flex flex-col gap-5">
          <CustomLinkItem
            link={"/main"}
            Icon={HomeIcon}
            secondary="#A3B2C4"
            isActive={isThisPage("/main")}
            className="*:!mb-[2.5px] *:!mr-[1px]"
          />
          {/* <CustomLinkItem
            link={"/chats"}
            Icon={ChatIcon}
            secondary_active="#A3B2C4"
            isActive={isThisPage("/chats")}
          /> */}
          <CustomLinkItem
            link={"/saved"}
            Icon={HeartIcon}
            secondary="#A3B2C4"
            isActive={isThisPage("/saved")}
            className="*:!mt-[3px]"
          />
          <CustomLinkItem
            link={"/FAQs"}
            Icon={FAQsIcon}
            secondary_active="#A3B2C4"
            isActive={isThisPage("/FAQs")}
          />
          <CustomLinkItem
            link={"/settings"}
            Icon={SettingsIcon}
            secondary_active="#A3B2C4"
            isActive={isThisPage("/settings")}
          />
        </div>

        <AccountPopover />
      </nav>

      <svg
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${pageSize.width} ${pageSize.height}`}
        className="pointer-events-none absolute left-0 top-0 z-10 h-full w-screen"
      >
        <g filter="url(#a)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d={`M85 101.327V${pageSize.height - 40}c0 17.673-14.327 32-32 32H37c-17.673 0-32-14.327-32-32V38.946C5 21.303 19.357 7 37 7h48Z`}
            fill="#fff"
          />
        </g>
        <defs>
          <filter
            id="a"
            x="0"
            y="0"
            width={pageSize.width}
            height={pageSize.height}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feOffset dx="3" dy="2" />
            <feGaussianBlur stdDeviation="4" />
            <feColorMatrix values="0 0 0 0 0.0117647 0 0 0 0 0.313726 0 0 0 0 0.654902 0 0 0 0.1 0" />
            <feBlend
              in2="BackgroundImageFix"
              result="effect1_dropShadow_854_5601"
            />
            <feColorMatrix
              in="SourceAlpha"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dx="12" dy="7" />
            <feGaussianBlur stdDeviation="7" />
            <feColorMatrix values="0 0 0 0 0.0117647 0 0 0 0 0.313726 0 0 0 0 0.654902 0 0 0 0.09 0" />
            <feBlend
              in2="effect1_dropShadow_854_5601"
              result="effect2_dropShadow_854_5601"
            />
            <feColorMatrix
              in="SourceAlpha"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dx="28" dy="15" />
            <feGaussianBlur stdDeviation="9.5" />
            <feColorMatrix values="0 0 0 0 0.0117647 0 0 0 0 0.313726 0 0 0 0 0.654902 0 0 0 0.05 0" />
            <feBlend
              in2="effect2_dropShadow_854_5601"
              result="effect3_dropShadow_854_5601"
            />
            <feColorMatrix
              in="SourceAlpha"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dx="49" dy="27" />
            <feGaussianBlur stdDeviation="11" />
            <feColorMatrix values="0 0 0 0 0.0117647 0 0 0 0 0.313726 0 0 0 0 0.654902 0 0 0 0.01 0" />
            <feBlend
              in2="effect3_dropShadow_854_5601"
              result="effect4_dropShadow_854_5601"
            />
            <feBlend
              in="SourceGraphic"
              in2="effect4_dropShadow_854_5601"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

export default LeftNavArea;
