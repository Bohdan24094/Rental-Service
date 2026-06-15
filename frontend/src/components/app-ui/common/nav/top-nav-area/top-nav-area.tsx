import { Button } from "@/components/ui/button";
import AboutUsIcon from "@/svg/about-us.svg";
import ContactUsIcon from "@/svg/contact-us.svg";
import create_listing from "@/svg/create-listing.svg";
import OurFeatureIcon from "@/svg/our-features.svg";
import search from "@/svg/search.svg";
import settings_range from "@/svg/settings-range.svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PrimaryButton from "../../buttons/primary-button";
import SecondaryButton from "../../buttons/secondary-button";
import FiltersDialog from "./filters-dialog/filters-dialog";
import LanguagePicker from "./language-picker";
import { cn } from "@/lib/utils";

const HideFilterButton = ["/search/map"];

const TopNavArea = ({
  pageSize,
}: {
  pageSize: { width: number; height: number };
}) => {
  const pathname = usePathname();
  return (
    <div className="absolute z-40 flex w-full bg-transparent">
      <nav className="z-30 flex h-20 w-full grow items-center justify-between rounded-r-4xl pl-[116px] md:mt-[5px] lg:mt-[7px]">
        <div className="*:bg-secondary-button flex gap-4 *:rounded-full *:bg-gradient-to-t *:font-[400] *:text-button *:duration-300">
          {/* <DarkButton>
            <Image src={about_us} width={0} height={0} className='object-cover' alt="" />
            <span>About Us</span>
          </DarkButton> */}

          <Link href={"/about-us"} className="*:pr-6">
            <SecondaryButton active={pathname === "/about-us"}>
              <Image
                alt=""
                src={AboutUsIcon}
                className={cn(
                  "invert transition-all md:size-3.5 lg:size-4",
                  pathname === "/about-us" && "invert-0",
                )}
              />
              <span className="leading-4">About Us</span>
            </SecondaryButton>
          </Link>
          <Link href={"/our-features"} className="*:pr-6">
            <SecondaryButton active={pathname === "/our-features"}>
              <Image
                alt=""
                src={OurFeatureIcon}
                className={cn(
                  "invert-0 md:size-3.5 lg:size-4",
                  pathname === "/our-features" && "invert",
                )}
              />
              <span className="leading-4">Our Features</span>
            </SecondaryButton>
          </Link>
          <Link href={"/contact-us"} className="*:pr-6">
            <SecondaryButton active={pathname === "/contact-us"}>
              <Image
                alt=""
                src={ContactUsIcon}
                className={cn(
                  "invert-0 md:size-3.5 lg:size-4",
                  pathname === "/contact-us" && "invert",
                )}
              />
              <span className="leading-4">Contact Us</span>
            </SecondaryButton>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {!HideFilterButton.includes(pathname) ? (
            <FiltersDialog>
              <Button className="border-secondary-button justify-between rounded-full border bg-white text-[#ACACAC] transition-all hover:bg-transparent md:h-9 md:min-w-[138px] lg:h-10 lgx:min-w-[228px]">
                <div className="flex items-center gap-2">
                  <Image
                    width={0}
                    height={0}
                    src={search}
                    className="object-cover md:size-3.5 lg:size-[15px]"
                    alt=""
                  />
                  <span className="font-[300] md:hidden lgx:block">
                    Search apartments
                  </span>

                  <span className="font-[300] md:block md:text-xs lg:text-sm lgx:hidden">
                    Search
                  </span>
                </div>
                <Image
                  alt=""
                  width={0}
                  height={0}
                  src={settings_range}
                  className="object-cover md:size-3 lg:size-3.5"
                />
              </Button>
            </FiltersDialog>
          ) : null}
          <span className="bg-secondary-button h-[25px] w-[1px]" />

          <Link href={"/create-listing"}>
            <PrimaryButton className="md:min-w-0 lgx:min-w-[158px]">
              <Image
                src={create_listing}
                width={0}
                height={0}
                className="object-cover md:size-3.5 lg:size-[15px]"
                alt=""
              />
              <span className="font-[400] md:hidden lgx:block">
                Create listing
              </span>

              <span className="font-[400] md:block lgx:hidden">New</span>
            </PrimaryButton>
          </Link>
          <LanguagePicker />
        </div>
      </nav>

      <svg
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute left-[-1px] top-0 z-10 w-full"
        viewBox={`0 0 ${pageSize.width} ${pageSize.height}`}
      >
        <g filter="url(#b)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d={`M85 7h${pageSize.width - 123}c17.67 0 32 14.327 32 32v16c0 17.673-14.33 32-32 32H117c-17.673 0-32 14.327-32 32`}
            fill="#fff"
          />
        </g>
        <defs>
          <filter
            id="b"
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

export default TopNavArea;
