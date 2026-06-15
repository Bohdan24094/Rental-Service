import ShowSimilar from "@/lib/func/show-similar";
import { cn } from "@/lib/utils";
import eye from "@/svg/eye.svg";
import report from "@/svg/report.svg";
import share from "@/svg/share.svg";
import x from "@/svg/x.svg";
import { ListingReturnProps } from "@/types/api";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";
import SharePopover from "./share-popover";

export default function CardSettings({
  props,
  isSettingsOpen,
  setIsSettingsOpen,
}: {
  isSettingsOpen: boolean;
  props: ListingReturnProps;
  setIsSettingsOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const router = useRouter();
  const [showSharePopover, setShowSharePopover] = useState(false);

  const capitalize = (obj: Record<string, any>) => {
    if (!obj) {
      return;
    }
    Object.keys(obj).forEach((key) => {
      var value = obj[key];
      if (typeof value === "object" && value !== null) {
        capitalize(value);
      }
      var Key = key[0].toUpperCase() + key.substr(1);
      delete obj[key];
      obj[Key] = value;
    });
  };

  const close = () => {
    setIsSettingsOpen(false);
    setShowSharePopover(false);
  };

  return (
    <div
      inert={!isSettingsOpen}
      className={cn(
        "pointer-events-none absolute top-0 z-10 flex h-0 w-0 flex-col overflow-hidden bg-white/0 transition-all duration-500 will-change-[height_width_background-color]",
        isSettingsOpen && "pointer-events-auto h-full w-full bg-white",
      )}
    >
      <div
        className={cn(
          "flex h-[45px] justify-end bg-white opacity-0 transition-all duration-300 will-change-[opacity]",
          isSettingsOpen && "opacity-100",
          showSharePopover && "h-0 opacity-0",
        )}
      >
        <button onClick={close} className="p-4">
          <Image
            src={x}
            width={0}
            height={0}
            className="object-cover md:scale-75 lg:scale-[.85]"
            alt=""
          />
        </button>
      </div>
      <div
        className={cn(
          "flex grow flex-col opacity-0 transition-all duration-300 will-change-[opacity] *:flex *:h-[50px] *:cursor-pointer *:items-center *:gap-4 *:text-nowrap *:border-b *:border-[#DFDFDD]/0 *:bg-white/0 *:px-3.5 *:py-3.5 *:font-[400] *:transition-all *:duration-300 *:will-change-[border-color_background-color] hover:*:brightness-95 md:*:text-xs lg:*:text-sm md:[&>img]:*:scale-90 lg:[&>img]:*:scale-100",
          isSettingsOpen && "opacity-100 *:border-[#DFDFDD]/100 *:bg-white/100",
        )}
      >
        {/* <span>
        <Image src={copy} width={0} height={0} className="object-cover" alt="" />
        Copy listing link
      </span> */}
        <button
          onClick={() => {
            const searchUrl = ShowSimilar({ props: props });
            router.push(searchUrl);
          }}
          className={cn(
            "border-y",
            showSharePopover &&
              "!h-0 overflow-hidden !border-0 !py-0 opacity-0",
          )}
        >
          <Image
            src={eye}
            width={0}
            height={0}
            className="object-cover"
            alt=""
          />
          Show similar listings
        </button>
        <button
          onClick={() => setShowSharePopover(!showSharePopover)}
          className="group flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <Image
              src={share}
              width={0}
              height={0}
              className="object-cover"
              alt=""
            />
            <span>Share</span>
          </div>
          <ChevronDown
            size={18}
            className={cn(
              "stroke-[#A3B2C4] transition-all group-hover:stroke-muted-text",
              showSharePopover && "rotate-180",
            )}
          />
        </button>
        <SharePopover
          open={showSharePopover}
          close={setShowSharePopover}
          props={props}
        />

        {/* <span
          className={cn(
            showSharePopover &&
              "!h-0 overflow-hidden !border-0 !py-0 opacity-0",
          )}
        >
          <Image
            src={hide}
            width={0}
            height={0}
            className="object-cover"
            alt=""
          />
          Hide
        </span> */}

        <span
          className={cn(
            "border-none",
            showSharePopover &&
              "!h-0 overflow-hidden !border-0 !py-0 opacity-0",
          )}
        >
          <Image
            src={report}
            width={0}
            height={0}
            className="object-cover"
            alt=""
          />
          Report
        </span>
      </div>
    </div>
  );
}
