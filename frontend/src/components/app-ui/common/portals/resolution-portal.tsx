"use client";
import useResize from "@/lib/hooks/useResize";
import { cn } from "@/lib/utils";
import { HeartCrack } from "lucide-react";

export default function ResolutionPortal() {
  const { onResolution, isFullScreen } = useResize();

  return (
    <div
      className={cn(
        "invisible absolute left-0 top-0 z-50 flex h-screen w-screen items-center justify-center bg-white",
        !onResolution && "visible",
      )}
    >
      <div className="flex max-w-sm flex-col items-center gap-4">
        <HeartCrack className="size-32 stroke-[1]" />
        <b>Our team apologizes.</b>
        <p className="text-center">
          {isFullScreen
            ? !onResolution
              ? `The website does not currently support this resolution. Rotate the
          screen or open the website on wider screen device.`
              : ""
            : !onResolution
              ? "The website does not currently support this resolution. Try open it in full screen."
              : ""}
        </p>
      </div>
    </div>
  );
}
